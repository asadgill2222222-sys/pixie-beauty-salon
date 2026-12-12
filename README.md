# PIXIE Beauty Salon

This static website helps women plan a visit to PIXIE Beauty Salon in Al Taawun, Sharjah. It covers hair colour, toner, nail extensions and lashes, with booking links and directions on every page.

## Pages

| Page | File |
| --- | --- |
| Home | `index.html` |
| Services | `services.html` |
| Hair colour | `services/hair-colour.html` |
| Toner | `services/toner.html` |
| Nail extensions | `services/nail-extensions.html` |
| Lashes | `services/lashes.html` |
| How a visit works | `how-a-visit-works.html` |
| Planning your look | `planning-your-look.html` |
| Style inspiration | `style-inspiration.html` |
| About | `about.html` |
| FAQ & booking | `faq.html` |
| Contact | `contact.html` |

## Deploy on Vercel

Import the repository root and select **Other** as the framework preset. Leave the install and build commands empty. Serve the root directory (`.`) directly. The static files need no build step.

The site origin is `https://pixie-beauty-salon-sharjah.vercel.app`. The canonical path for Home is `/`. The other pages use their `.html` paths. The custom `404.html` works at any URL depth, uses `noindex` and stays out of the sitemap.

To change the domain, substitute the new HTTP or HTTPS origin in this command and run it from the repository root before redeploying.

```sh
node scripts/set-site-url.mjs https://real-domain
```

The script reads the current origin from the Home canonical link. It updates the HTML files in the root and `services/`, including `404.html`, along with `robots.txt`, `sitemap.xml` and this README. Relative links stay intact. Running it again with the same origin makes no changes.

## Mobile loading

- Supply responsive WebP variants with `srcset`, `sizes`, `width`, `height` and descriptive alt text. Keep the sharing preview at 1200×630 in `images/whatsapp-preview.jpg`.
- Match each photo hero to its responsive preload and set `fetchpriority="high"` on both. Load images below the hero with `loading="lazy"` and `decoding="async"`.
- Preload the self-hosted display and body WOFF2 fonts used above the fold before `site.css`. Both faces use `font-display: swap`. Load `site.js` with `defer`.

## Before sharing

The owner still needs to confirm **054 200 1556** for WhatsApp. The closing section shows the Google rating of **4.9** without a review count. Recheck it on the live Google listing before sharing the site.

The “Style inspiration” images show examples of colours, shapes and finishes. They do not represent the client’s work.

## Local checks

Use Node.js, Chrome, Python 3 and Hallmark. The local QA tools resolve their browser and Lighthouse dependencies through `qa/node_modules`. Run the following from the repository root.

```sh
node qa/sloplint.mjs
node qa/check.mjs
node qa/hero-contrast.mjs
node qa/hero-brightness.mjs
python3 qa/contrast.py
node qa/lh.mjs
```

The browser checks start and stop their own local servers. Lighthouse writes a mobile report for each of the 12 content pages in `lighthouse/` and a table in `lighthouse-summary.md`. The deployment excludes QA tools, reports, documentation and maintenance scripts.
