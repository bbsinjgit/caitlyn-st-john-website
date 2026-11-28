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

The form on `contact.html` sends enquiries through FormSubmit (formsubmit.app), because GitHub Pages can't send email itself. The free plan covers 1 form and 50 messages a month.

The form is set to **Don't store (forward only)**, so each enquiry is emailed to Caitlyn and then discarded: no copy is kept in FormSubmit. Her email address is deliberately not shown anywhere on the site.

Setup (done once):

1. Sign up at formsubmit.app with the inbox enquiries should go to, and create a form.
2. In the form's Settings → Retention, choose **Don't store (forward only)**. Add caitlynstjohn.com to the domain allowlist.
3. Copy the form ID (the part after `/f/` in its endpoint) and replace `YOUR_FORM_ID` in `contact.html` with it.
4. Send a test enquiry from the live site and check it arrives, and that pressing Reply goes to the sender.

## Publishing with GitHub Pages

Settings → Pages → Source: "Deploy from a branch" → Branch: `main`, folder `/ (root)` → Save. The site appears at `https://<username>.github.io/<repo-name>/` within a minute or two, and a custom domain can be added on the same page.

## Still to fill in

- Contact form ID: replace `YOUR_FORM_ID` (see Contact form above)
- Privacy policy: search for `[Privacy policy]` (footer of every page)
- Higher-resolution bell tent interior photo (`images/bell-tent-interior.jpg`)
