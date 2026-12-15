# CLAUDE.md: Zentesting website (online, hidden from search)

**Status: online but HIDDEN from search engines (owner request, 2026-12-15).** To go public: remove the `noindex` meta in `index.html` and restore `robots.txt` to `Allow: /` with the Sitemap line. Was made public at https://nokulungah.github.io/zentesting-demo/ .
This is Zentesting's own public business site, not a prospect demo. The demo banner and
`noindex` were removed on going live; the "Honesty rules" below still apply in full.
When a custom domain is bought, update the canonical URL, `og:url`, `og:image`, the JSON-LD
business details in `index.html`, `robots.txt`, `sitemap.xml`, and the `<base href>` in
`404.html` (change it to `/`).

**Enquiry form (`enquire.html`, `privacy.html`, `js/enquire.js`): built but NOT switched on.**
To switch it on: put the Formspree form ID in place of `YOUR_FORM_ID`, have the privacy and
consent wording checked by a POPIA adviser, remove `noindex` from both pages, point the
"Start a project" buttons at `enquire.html`, and add both pages to `sitemap.xml`.
Until then the form shows the email and phone number instead of sending.

About section facts come from the owner's public QA portfolio; keep employer names off.

This repo started from the prospect-demo template. Read this file fully before making changes.

## Project facts (fill these in for each prospect)

- **Business name:** Zentesting (owner's own web studio; no public web presence found as of 2026-12-15)
- **Industry / what they do:** Website and web app design, development, testing/QA, hosting setup and care plans
- **Location / service area:** Durban, South Africa; serves customers anywhere
- **Phone / email to display:** dudahlongwa@live.com, 079 620 9605 (tel:+27796209605)
- **Brand colors:** No existing brand; derived palette: ink #0f1f2a, teal #0b7a66, mint accent #5fd3b4, light #f7faf9
- **Tone:** Calm, clear, trustworthy; plain language for non-technical startup founders. Do not mention AI tooling in site copy (owner's choice).
- **Key goal of the site:** Get startups and small businesses to pick a fixed-price package or book a free call
- **Open items:** package prices, turnaround times, contact details, real portfolio projects (with client permission). Note: "Zentester" is an existing AI testing product by Zencoder; check for name confusion before trademark/domain spend.

## Tech rules

- Plain **HTML, CSS and vanilla JavaScript only**. No frameworks, no npm, no build step.
  The site must work by opening `index.html` directly and on GitHub Pages as-is.
- All paths must be **relative** (`css/styles.css`, not `/css/styles.css`), because
  GitHub Pages serves project sites from a subfolder (`username.github.io/repo-name/`).
- Theme the site through the CSS custom properties at the top of `css/styles.css`
  (`--color-*`, `--font-*`). Don't hard-code colors elsewhere.
- Keep `.nojekyll` in the root so GitHub Pages serves files untouched.
- Images go in `assets/img/`. Use compressed `.webp` or `.jpg`, max ~300 KB each,
  and always set `width`, `height`, `alt` and `loading="lazy"` (except the hero image).
- No external dependencies except Google Fonts (already wired up in `index.html`).

## Design and quality bar

- **Mobile-first.** Check every section at 375px wide before calling it done.
- Accessible: semantic landmarks (`header`, `nav`, `main`, `footer`), one `h1`,
  logical heading order, visible focus states, color contrast at WCAG AA or better,
  and the mobile menu must work with keyboard and screen readers.
- Fast: no heavy animation libraries; respect `prefers-reduced-motion`.
- Make it look specific to this business. Avoid generic stock-template layouts:
  pick a layout, imagery style and typography that suit the brand.

## Honesty rules (important)

- This is a **demo**. Keep the "Concept preview" banner and the `noindex` meta tag
  and `robots.txt` until the client signs and the site goes live.
- **Never invent** reviews, testimonials, awards, prices, staff names, certifications
  or statistics. Use clearly marked placeholders (e.g. `[Customer review here]`) or
  only real, public information the business has published.
- Only use the business's logo or photos if they're publicly available and it's
  clear this is a concept for them; otherwise use neutral placeholder images.

## Contact form

The contact section uses `mailto:` and `tel:` links by default (no backend on
GitHub Pages). If a working form is wanted later, use a hosted form service
(e.g. Formspree or Netlify Forms) and note it in the README.

## Git workflow

- Commit in small, descriptive steps (e.g. "Add services section with 6 cards").
- Push to `main`; GitHub Pages deploys from `main` / root.
- Before pushing, re-check: relative paths, no console errors, mobile layout, banner present.

## Going live (when a client signs)

1. Remove the demo banner (`.demo-banner` in `index.html`).
2. Remove `<meta name="robots" content="noindex, nofollow">` and update `robots.txt`
   to allow crawling, and add a `sitemap.xml`.
3. Replace all placeholders with real, client-approved content.
4. Set the canonical URL, Open Graph tags and favicon for the real domain.
5. Move hosting if desired (Netlify / Vercel / Cloudflare Pages connect to this repo).
