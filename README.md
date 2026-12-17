# Helioledger website

A static multi-page site, plus an in-browser demo that checks seven fictional solar sites in Nigeria against what their installers promised. There is no framework and there are no dependencies. The build needs Node 18 or later.

```
npm run build     # writes dist/ and runs QA checks (links, anchors, one h1 per page, no placeholder text)
npm run preview   # serves dist/ at http://localhost:4333 with clean URLs and the 404 page
```

## Where things live

| Path | What |
|---|---|
| `src/config.json` | **All company facts**: name, domain, email, founders, legal name, address and form endpoint. Blank fields are left off the site; nothing is filled in for them. A founder added here appears on the home page, the About page, the footer and the structured data. |
| `src/pages/*.mjs` | One file per route. The published industry figures and their sources are in `src/pages/shared.mjs`. |
| `src/lib.mjs` | The layout (head, SEO, JSON-LD, header, footer), icons, logo and product visuals. |
| `src/assets/js/model.js` | The sample data and calculations: a fictional business (Palmview Group) with seven sites (S1 to S7), one month (November 2026) of pre-set daily readings and weather, the proposals' promised output, PPA and lease terms, a battery test, the savings calculation (diesel and grid power avoided, less PPA or lease payments), the alert rules, evidence packs and the letter template. It is shared by the build (for the page visuals) and the demo. No portal is connected, no document is read and no AI runs. |
| `src/assets/js/demo.js` | The `/demo` app, with four views:<ul><li>sites (`#/sites`): all seven sites with status, plus settings (diesel price, grid tariff, alert line, weather-adjusted or proposal average)</li><li>one site (`#/site/S1` to `#/site/S7`): daily chart, promise vs actual, PPA or lease check, alerts (build an evidence pack, or dismiss with a reason) and the savings ledger</li><li>savings (`#/savings`): every site's savings against its proposal</li><li>evidence packs (`#/packs`): the documents and a drafted letter for each pack; mark as sent (nothing is sent), resolved or delete</li></ul>State is kept in `localStorage` under `helioledger-demo-v1`. |
| `src/assets/css/` | `site.css` (the design system) and `demo.css`. |
| `infra/contact-form/` | An optional AWS Lambda + Amazon SES handler for the contact form. |
| `tools/og.html` | The source for `og-image.png` (1200×630). |

## Routes

| Route | Anchors or parameters |
|---|---|
| `/` | `#team` |
| `/product/` | `#data-intake`, `#promise-vs-actual`, `#alerts`, `#savings-ledger`, `#claims` |
| `/how-it-works/` | |
| `/solutions/` | `#multi-site`, `#ppa-lease`, `#facility-managers`, `#lenders` |
| `/technology/` | |
| `/security/` | |
| `/pricing/` | |
| `/about/` | `#team` |
| `/demo/` | `#/sites`, `#/site/S1`…`#/site/S7`, `#/savings`, `#/packs` |
| `/contact/` | `?plan=site`, `onboarding`, `portfolio`, `pilot` or `other` |
| `/privacy/` | |
| `/terms/` | |
| `404.html` | |

## Rebuilding the share image

Open `tools/og.html` in a headless browser at 1200×630 and save a screenshot to `src/assets/img/og-image.png`. With Microsoft Edge on Windows:

```
msedge --headless=new --disable-gpu --hide-scrollbars --window-size=1200,630 --virtual-time-budget=4000 --screenshot=<full path>\src\assets\img\og-image.png file:///<full path>/tools/og.html
```

The figures on the card are those of the sample portfolio at the demo's default settings. If you change the sample data or prices in `model.js`, update the card too.

## Deploying

### Vercel

1. Import the repo. `vercel.json` already sets the build command (`node build.mjs`) and the output directory (`dist`), so there is nothing else to configure.
2. Under Project → Settings → Domains, add **both** `www.<domain>` and `<domain>`.
3. Wait until both show a valid certificate.

If your DNS is on Cloudflare, keep these records set to **DNS only** (grey cloud).

### AWS Amplify Hosting

- Build command: `node build.mjs`
- Output directory: `dist`
- Add a 404 rewrite: source `/<*>`, target `/404.html`, type 404.
