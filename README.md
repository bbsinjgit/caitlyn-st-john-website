# Caitlyn St John Psychotherapy

Plain HTML and CSS with no build step. Open `index.html` in a browser to preview.

## Pages

| File | Page |
|---|---|
| `index.html` | Home |
| `about.html` | About |
| `how-i-work.html` | How I work, and What I can help with |
| `services.html` | Walk & talk, Online, Bell tent |
| `fees.html` | Fees and practicalities, Getting started |
| `faq.html` | FAQ |
| `contact.html` | Contact |

The header and footer are repeated on every page, so a change to either (a new link, a new phone number) needs making in all seven files.

## Design

Uses a softened **Mustard, Olive & Rust** palette on a warm dusty-rust ground, with colour used thoughtfully so the site feels peaceful.

- Grounds: warm dusty rust `#E9D4C6` (main), parchment `#F7EEE4` (cards, quiet bands), walnut `#5A4334` (Ways to work with me, with parchment heading)
- Olive `#66664E`: approach-cards band, free first conversation and Fees "Getting started", always with parchment text
- Deep bands: walnut `#5A4334` (bell tent section on Services), dusty rust `#7F5545` (contact), footer olive-charcoal `#3D3D30`
- Mustard: golden mustard `#C8962E` for every arched and round photo frame, a short underline beneath each page title, the line under the header, a band above the footer, the "I also work with" tag outlines, rules and link underlines; deep mustard `#75540F` for mustard-coloured text and focus rings
- Fees cards: rust (£60), walnut (Free), olive (Where) and parchment (Who)
- Text: ink `#33332A`, body `#55534A`, muted olive `#5E5E46` for labels
- Buttons and links: dusty rust `#7F5545` (hover `#6E4A3C`); on olive bands, parchment buttons with rust text

Headings and the name in Marcellus, body text in Jost (both Google Fonts).

## Contact form

The form on `contact.html` posts to a small Cloudflare Worker at `https://api.caitlynstjohn.com` (code in `contact-worker/`). The Worker checks the visitor with Cloudflare Turnstile and a hidden spam-trap field, then emails the enquiry straight to Caitlyn with the enquirer as "reply to". Nothing is stored or logged, so no copy of an enquiry is kept anywhere but her inbox.

Her email address is deliberately not shown anywhere on the site. The inbox, and the Turnstile secret key, are set as secrets in Cloudflare rather than in this public repo.

Setup (done once):

1. The domain's DNS is on Cloudflare, with Email Routing enabled and her inbox verified as a destination address.
2. In `contact.html`, `TURNSTILE_SITE_KEY` is replaced with the Turnstile site key for caitlynstjohn.com.
3. From `contact-worker/`: `npx wrangler deploy`, then `npx wrangler secret put TO_ADDRESS` and `npx wrangler secret put TURNSTILE_SECRET`.

## Publishing with GitHub Pages

Settings → Pages → Source: "Deploy from a branch" → Branch: `main`, folder `/ (root)` → Save. The site appears at `https://<username>.github.io/<repo-name>/` within a minute or two, and a custom domain can be added on the same page.

## Still to fill in

- Turnstile site key: replace `TURNSTILE_SITE_KEY` (see Contact form above)
- Privacy policy: search for `[Privacy policy]` (footer of every page)
- Higher-resolution bell tent interior photo (`images/bell-tent-interior.jpg`)
