// Contact form relay for caitlynstjohn.com
//
// Receives the enquiry form, checks it isn't spam, and emails it straight to
// Caitlyn. Nothing is stored or logged: the message exists only for the moment
// it takes to pass it on.
//
// Settings (in the Cloudflare dashboard, never in this file, as the repo is public):
//   TO_ADDRESS        secret  - the inbox enquiries go to (must be a verified
//                               Email Routing destination address)
//   TURNSTILE_SECRET  secret  - the Turnstile secret key
//   FROM_ADDRESS      var     - sender on the domain, e.g. website@caitlynstjohn.com
//   EMAIL             binding - send_email binding

const ALLOWED_ORIGINS = [
  'https://caitlynstjohn.com',
  'https://www.caitlynstjohn.com',
];

const LIMITS = { name: 100, email: 200, interest: 60, message: 5000 };

function cors(origin) {
  const allow = ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  return {
    'Access-Control-Allow-Origin': allow,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Accept',
    'Vary': 'Origin',
  };
}

function reply(status, body, origin) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...cors(origin) },
  });
}

// Strip line breaks from single-line fields so they can't inject headers.
const oneLine = (s) => String(s || '').replace(/[\r\n]+/g, ' ').trim();

async function turnstileOk(token, ip, secret) {
  if (!token) return false;
  const body = new FormData();
  body.append('secret', secret);
  body.append('response', token);
  if (ip) body.append('remoteip', ip);
  const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
  const data = await r.json();
  return data.success === true;
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(origin) });
    if (request.method !== 'POST') return reply(405, { success: false }, origin);
    if (!ALLOWED_ORIGINS.includes(origin)) return reply(403, { success: false }, origin);

    let form;
    try { form = await request.formData(); } catch { return reply(400, { success: false }, origin); }

    // Honeypot: real people never see or fill this field. Pretend success to bots.
    if (form.get('_gotcha')) return reply(200, { success: true }, origin);

    const ip = request.headers.get('CF-Connecting-IP');
    if (!(await turnstileOk(form.get('cf-turnstile-response'), ip, env.TURNSTILE_SECRET))) {
      return reply(400, { success: false, error: 'verification' }, origin);
    }

    const name = oneLine(form.get('name')).slice(0, LIMITS.name);
    const email = oneLine(form.get('email')).slice(0, LIMITS.email);
    const interest = oneLine(form.get('interest')).slice(0, LIMITS.interest) || 'Not sure yet';
    const message = String(form.get('message') || '').trim().slice(0, LIMITS.message);
    const consent = form.get('consent') === 'yes';

    if (!name || !message || !consent || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return reply(400, { success: false, error: 'invalid' }, origin);
    }

    const text = [
      `New enquiry from the caitlynstjohn.com contact form`,
      ``,
      `Name: ${name}`,
      `Email: ${email}`,
      `Interested in: ${interest}`,
      `Consent to reply: yes`,
      ``,
      `Message:`,
      message,
      ``,
      `--`,
      `Press Reply to answer ${name} directly. This message has not been stored anywhere else.`,
    ].join('\n');

    try {
      await env.EMAIL.send({
        from: { email: env.FROM_ADDRESS, name: 'caitlynstjohn.com' },
        to: env.TO_ADDRESS,
        replyTo: { email, name },
        subject: `New enquiry from ${name}`,
        text,
      });
    } catch (e) {
      // Log the error code only, never the message contents.
      console.error('send failed', e && e.code);
      return reply(502, { success: false }, origin);
    }

    return reply(200, { success: true }, origin);
  },
};
