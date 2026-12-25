# Growstack AI — Landing Page

The marketing site for **Growstack AI**, an investment and venture-building platform that builds and backs specialised AI businesses forming one connected go-to-market stack.

Live preview: https://growstack-gtm-stack.vercel.app

## What's on the site

**Home (`index.html`, styles in `css/home.css`, script in `js/home.js`)** — its own LEGO-brick design, four frames:

1. **Neerja Bhatia** — hero with her brick portrait: helping B2B companies market and sell, and automating their go-to-market.
2. **Marketing & sales** — two brick cards: what we do for marketing and for sales.
3. **GTM automation** — Turgo, ChatGPT or Claude as three bricks on a baseplate, plus what runs on its own.
4. **Let's talk** — email, contact form, a link to the investor page, and the "growth stack" brick tower.

**Investors (`investors/index.html`, served at `/investors`)** — the original landing page: introduction, portfolio (four companies with their CEOs), ecosystem, investment vision and contact. Company detail views open from the portfolio (`/investors/#turgo`, `#b2bdata`, `#voicecab`, `#pipey`).

**Contact (`contact.html`)** — contact form and direct email.

**Top tabs on every page (`css/gsn.css`, `js/gsn.js`)** — Home, GTM readiness, Partners, Investors, Contact. The game is part of the Investors page (frame 02), not a tab. The current page is in ink; under 920px the tabs fold into a Menu button. The readiness and partners pages carry the same bar inline.

**GTM AI Automation Readiness (`readiness.html`)** — a self-check: 32 questions across eight programs (content, inbound, outbound, paid, voice, RevOps, marketing ops, sales ops), a readiness score, a heatmap of the answers, a diagnosis and a 30 to 90 day plan with the matching Growstack products. Answers stay in the visitor's browser (localStorage). Self-contained: its CSS and JavaScript are inline.

**Partners (`partners.html`)** — become a Growstack partner: commission rates, an earnings calculator, how Growstack helps, the four steps and an application form that opens a pre-filled email to sales@growstack.ai. Self-contained.

**Growstack Bricks (`investors/game.html`)** — the two-minute game, built into frame 02 of the investor page (right after the introduction, before the portfolio): the card plays it by itself as motion graphics (muted, looping, `?embed=show`), and "Play the game" opens it full-screen on the same page (`?embed=play`, `js/gamestage.js`). Not linked as a page of its own. Self-contained.

**Privacy policy (`privacy.html`)** — what the site collects and why: no cookies or trackers, forms that open the visitor's own email app, readiness answers kept in the browser, the services that receive technical data (Render, Google Fonts, Fontshare, jsDelivr) and how to ask for a copy or deletion (sales@growstack.ai). Linked from the Privacy policy button at the foot of every page (`.gs-privacy` in `css/gsn.css`).

**Search and AI answers** — every page has its own title, description, canonical link, Open Graph and X card (share images in `assets/img/og-*.jpg`) and schema.org JSON-LD (Organization, WebSite, WebPage, breadcrumbs; Service and Person on Home; WebApplication on GTM readiness; the portfolio as an ItemList on Investors; FAQPage where a page shows questions). `robots.txt` welcomes all crawlers, AI search and assistant crawlers included; `sitemap.xml` lists the six pages; `llms.txt` is a plain summary for AI tools; `favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `icon-*.png` and `site.webmanifest` give search results a real icon; `404.html` is the page-not-found page. The game file and `fonts.html` carry noindex.

## Tech

Plain HTML, CSS and JavaScript — no build step.

- Animation: [GSAP](https://gsap.com) + ScrollTrigger, smooth scrolling with [Lenis](https://lenis.darkroom.engineering) (loaded from a CDN).
- Fonts: General Sans (Fontshare), Instrument Serif and Inter (Google Fonts).
- Respects `prefers-reduced-motion`; the page stays fully readable if scripts fail to load.

## Project structure

```
index.html              Landing page
contact.html            Contact page (opens in a new tab)
css/styles.css          All styles
js/main.js              Motion, interactions, company detail view
js/companies.js         Portfolio company content (edit this to update copy, CEOs, team sizes, links)
js/contact.js           Contact form → pre-filled email
assets/img/             Photography, portraits, logos
```

## Run locally

Any static file server works, for example:

```bash
python3 -m http.server 5173
# then open http://127.0.0.1:5173/
```

## Updating company details

All portfolio company content lives in `js/companies.js` — category, headline, description, capabilities, CEO name/title/LinkedIn/photo, team size, website and accent colour.

## Deploy

Deployed as a static site on Vercel (`.vercelignore` excludes raw source photos):

```bash
npx vercel deploy --prod
```

## Credits

Company logos belong to their respective companies.
