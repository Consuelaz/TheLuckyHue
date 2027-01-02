# Lucky Colors

**theluckyhue.com** — the home of **Lucky Colors**, an English-first, SEO-focused editorial site about **2027 lucky colors**, zodiac color palettes, Chinese zodiac traditions, and a lightweight, transparent **lucky color calculator**.

The product promise: show where each color recommendation comes from, label editorial choices as editorial, never claim a color will change someone's luck, and keep personal data out of the calculator.

---

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js **16.5.3** (App Router, Turbopack build, Server Components by default) |
| Output | **Static export** (`output: "export"`, `trailingSlash: true`) → `out/` with one `index.html` per route |
| UI | React **19.3.1**, TypeScript **5.9.3** (strict) |
| Styling | Tailwind CSS **4.3.5** (CSS-first `@theme` tokens in `src/app/globals.css`) |
| Fonts | `next/font/google` — Fraunces (display serif) + Inter (body sans), self-hosted by Next at build |
| Lint | ESLint **9** flat config + `eslint-config-next` 16 (core-web-vitals + TypeScript) |
| Tests | Vitest **5.1.2** (`src/**/*.test.ts`, node environment, `@/` alias via `vitest.config.mts`) |
| Data | Typed local content files in `src/content/` — no database, no CMS |
| Brand assets | `src/app/icon.svg`, per-page OG cards in `public/og/` (1200×630: 7 base pages, 12 sign guides in `public/og/zodiac/`, 12 animal guides in `public/og/chinese-zodiac/`), 12 zodiac illustrations in `public/illustrations/zodiac/` (WebP, 1024×1024: `aries.webp` … `pisces.webp`), fallback `src/app/opengraph-image.png` |
| Hosting | Anything that serves static files: CloudStudio sandbox, Vercel, Cloudflare Pages, OSS/CDN |

Runtime dependencies: Next.js, React and `qrcode-generator` (MIT, ~10KB gzip, client-side only — it draws the share-card QR locally so no share link is ever sent to a QR image service). Third-party scripts: the Google AdSense loader (publisher id `ca-pub-8403146902177842`, configured in `src/content/site.ts`), which ships in `<head>` of every page together with the `google-adsense-account` verification meta tag and `public/ads.txt`; and, when `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set at build time, the Google Analytics 4 loader plus its config snippet. Without that variable no analytics script is shipped. On Vercel, set it under Settings → Environment Variables and redeploy (it is inlined at build time).

---

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000

npm run lint       # eslint .
npm run typecheck  # tsc --noEmit
npm test           # vitest run (165 tests)
npm run build      # next build → static site in out/
npm run preview    # serve out/ locally at http://localhost:3000
npm run check      # lint + typecheck + test + build
```

Node 20.9+ is required (developed on Node 22).

### Environment variables

All are optional: the production domain and mailbox are built-in defaults. `NEXT_PUBLIC_GA_MEASUREMENT_ID` is read at build time and ships no analytics script when unset or malformed; setting it to an empty value also disables analytics.

| Variable | Purpose | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for canonical URLs, Open Graph, `sitemap.xml`, `robots.txt` | `https://theluckyhue.com` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Corrections address shown on `/about` and `/editorial-methodology` | `hello@theluckyhue.com` |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | GA4 measurement id; set in Vercel and redeploy to enable analytics | unset (no GA script) |

---

## Routes

All routes are prerendered to static HTML. URLs use a trailing slash (`/about/`), and canonicals, `og:url`, sitemap and breadcrumbs all use that same form.

| Route | Purpose |
| --- | --- |
| `/` | Value proposition, palette preview, guide links, quick FAQ |
| `/2027-lucky-colors/` | Annual SEO landing page: five-color reading of Ding Wei + editorial "Quiet Ochre" palette, applications, FAQ |
| `/2027-lucky-colors-by-zodiac/` | Method + limits, 12 editorial Western-zodiac palettes, each linking to its own guide |
| `/2027-lucky-colors-by-zodiac/<sign>/` | **12 sign guides** (`aries` … `pisces`): palette with reasoning, method note, four theme pairings with calculator deep links, sign copy, FAQs, links to the other 11 signs |
| `/2027-chinese-zodiac/` | Fire Goat year, Lunar New Year vs Li Chun boundary table, stem/branch explainer, the 12-animal grid, nearby years |
| `/2027-chinese-zodiac/<animal>/` | **12 animal guides** (`rat` … `pig`): branch color, 2027 year colors, 1930–2049 year table with stem–branch color pairs, cultural context, FAQs, links to all 12 animals |
| `/lucky-color-calculator/` | Static shell + client-side calculator with three modes (general, Western zodiac, Chinese zodiac) plus a standalone share-card studio section below the calculator (4 styles × 5 sizes incl. Wallpaper, PNG download/copy, QR + short link, social share intents); short share parameters (`?t=w&s=leo&th=love`, `?t=c&p=ding-wei&th=love`, `?t=g&th=love`) are read after hydration and legacy `tradition/sign/pillar/theme` links stay supported |
| `/about/` | Purpose, corrections policy, funding disclosure |
| `/editorial-methodology/` | Labeling rules, review process, calendar conventions, references, corrections |
| `/privacy/` | What is stored (almost nothing), calculator inputs, cookies and Google AdSense advertising |
| `/lucky-color-themes/` | Four editorial theme palettes (love, career, creativity, calm) with method, limits and links |
| `/lucky-color-themes/<theme>/` | **4 theme guides**: three-color palette with reasoning, accent explanation, 12 zodiac pairings with calculator deep links, FAQs |
| `/lucky-colors-by-birth-year/` | Birth-year lookup 1930–2035: 106 years in one table with animal, pillar, elements and colors; links to all 60 pillar guides |
| `/lucky-colors-by-birth-year/<pillar>/` | **60 sexagenary pillar guides** (`jia-zi` … `gui-hai`): element colors, birth-year spans (Lunar New Year dates), same-animal pillars, calculator preset, FAQs |
| `/sitemap.xml`, `/robots.txt`, `/icon.svg`, `/og/*.png`, `/illustrations/zodiac/*.webp`, `/ads.txt` | Static files served from `public/` or emitted at build |
| `404.html` | Helpful 404 for static hosts |

---

## Deployment

The build output is plain static files in `out/`. `output: "export"` means there is no Node server at runtime.

### 1. Deploy the files

```bash
npm run build        # produces out/
```

Upload `out/` to any static host. Two worked options:

- **Vercel** — import the repository (framework preset: Next.js; no env vars required) or run `npx vercel --prod`.
- **Aliyun OSS static website hosting** — upload `out/` to a bucket, enable static website hosting (index `index.html`, error `404.html`), then put CDN/HTTPS in front. Mainland-China buckets/CDN require ICP filing; Hong Kong or overseas regions do not.

### 2. Point theluckyhue.com at the host

The domain is registered with Aliyun (HiChina DNS: `dns25.hichina.com` / `dns26.hichina.com`). DNS must be edited in the Aliyun 云解析 DNS console — this cannot be done from the repository.

**If hosting on Vercel** (recommended, no ICP filing needed), add both domains in Vercel → Project → Settings → Domains, then add these records in Aliyun 云解析:

| 主机记录 | 类型 | 记录值 | TTL |
| --- | --- | --- | --- |
| `@` | A | `76.76.21.21` | 600 |
| `www` | CNAME | `cname.vercel-dns.com` | 600 |

Remove any default parking record on `@` / `www` first.

**If hosting on Aliyun OSS + CDN**, add the CNAME record that the CDN console gives you (for example `theluckyhue.com` → `theluckyhue.com.w.kunlunsl.com`), enable HTTPS with a certificate, and force HTTPS.

### 3. After DNS propagates

1. Confirm `https://theluckyhue.com/` loads with a valid certificate and `http://` and `www.` redirect to it.
2. Submit `https://theluckyhue.com/sitemap.xml` in Google Search Console (and Bing Webmaster Tools).
3. Security headers: `vercel.json` already sends `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` and `Permissions-Policy` on Vercel. On other hosts, add the same four in the CDN/static-host rules.

The `/about` and `/editorial-methodology` pages show `hello@theluckyhue.com` as the corrections address. Create that mailbox (or an alias/forwarder) at your registrar or mail provider.

---

## Screenshots

Captured from the production build with Chrome (desktop 1440×900, mobile 390×844):

| File | View |
| --- | --- |
| `docs/screenshots/home-desktop.png` | Homepage hero and 2027 palette preview |
| `docs/screenshots/home-mobile.png` | Homepage on mobile |
| `docs/screenshots/calculator-result-desktop.png` | Shared Leo · Love card (Western zodiac mode) |
| `docs/screenshots/calculator-result-chinese-desktop.png` | Shared Metal Horse · Love card (Chinese zodiac mode) |
| `docs/screenshots/calculator-result-mobile.png` | General Calm palette on mobile |
| `docs/screenshots/share-card-export-desktop.png` | Share card — Festive · Celestial Gold, 4:5 (Leo · Love) |
| `docs/screenshots/share-card-export-chinese.png` | Share card — Chinese mode (Metal Horse · Calm) with 干支 seal |
| `docs/screenshots/share-card-general-celestial.png` | Share card — General inspiration (Love palette) with three-dot mark |
| `docs/screenshots/share-card-style-ivory.png` | Share card style — Minimal · Gallery Ivory |
| `docs/screenshots/share-card-style-pastel.png` | Share card style — Cute · Starlit Pastel |
| `docs/screenshots/share-card-style-obsidian.png` | Share card style — Editorial · Obsidian Issue |
| `docs/screenshots/share-card-format-9x16.png` | Share card format — 9:16 Story (1080×1920) |
| `docs/screenshots/share-card-format-1x1.png` | Share card format — 1:1 Square (1080×1080) |
| `docs/screenshots/share-card-format-wide.png` | Share card format — 1.91:1 OG (1200×630) |
| `docs/screenshots/share-card-format-wallpaper.png` | Share card format — Wallpaper 9:16 Lock (1080×1920) |
| `docs/screenshots/share-card-studio-desktop.png` | Standalone share card studio section (desktop) |
| `docs/screenshots/share-card-mobile.png` | Share card studio on mobile |
| `docs/screenshots/chinese-zodiac-boundary-desktop.png` | 2027 Fire Goat facts and boundary section |
| `docs/screenshots/sign-leo-desktop.png` | Leo sign guide: header, short answer and palette cards |
| `docs/screenshots/sign-leo-mobile.png` | Leo sign guide on mobile |
| `docs/screenshots/animal-goat-desktop.png` | Goat animal guide: five-color palette section |
| `docs/screenshots/animal-goat-years-desktop.png` | Goat years 1930–2049 with stem–branch color pairs |
| `docs/screenshots/themes-hub-desktop.png` | Theme hub: method, limits and four palettes |
| `docs/screenshots/theme-love-desktop.png` | Love theme guide: header, short answer and palette cards |
| `docs/screenshots/theme-love-signs-desktop.png` | Love theme paired with all 12 zodiac signs |
| `docs/screenshots/birth-year-hub-desktop.png` | Birth-year lookup: method, five colors and table intro |
| `docs/screenshots/birth-year-table-desktop.png` | Birth-year lookup table (decade groups) |
| `docs/screenshots/pillar-geng-wu-desktop.png` | Metal Horse pillar guide (1990 / 1930) |
| `docs/screenshots/pillar-geng-wu-mobile.png` | Metal Horse pillar guide on mobile |

---

## Project layout

```
src/
  app/                     routes, layout, globals.css, sitemap.ts, robots.ts, icon.svg, opengraph-image.png
  components/              presentational + interactive components
    color-swatch.tsx       one color: swatch, name, HEX, meaning, usage tips
    color-palette.tsx      responsive grid of ColorSwatch
    zodiac-card.tsx        sign card linking to the sign guide and a preselected calculator result
    animal-card.tsx        Chinese animal card: order, branch element, branch color, guide link
    methodology-note.tsx   provenance badge, method text, review date, reference link
    entertainment-disclaimer.tsx
    calculator-form.tsx    "use client" form: validation, focus management, URL sync, shared-link hydration
    shareable-result-card.tsx  result summary card + jump link to the studio
    share-card-studio.tsx  "use client" standalone studio: 4 styles × 5 sizes, live canvas, PNG/copy, share row, QR
    related-guides.tsx, faq-section.tsx (native <details>), breadcrumbs.tsx, json-ld.tsx,
    site-header.tsx, site-footer.tsx
  content/                 editorial data, separate from UI
    types.ts               Color, Recommendation, ZodiacGuide, Theme, FaqItem…
    site.ts                brand, domain, navigation, disclaimers
    sources.ts             reference list with URLs + what each is used for
    recommendations.ts     2027 palettes (five-color + editorial), applications
    zodiac.ts              12 sign palettes, date ranges, elements
    sign-pages.ts          unique title/description/copy for the 12 sign guide pages + path helpers
    animal-pages.ts        unique title/description/copy for the 12 animal guide pages + path helpers
    themes.ts              love / career / creativity / calm palettes + accents
    theme-pages.ts         unique copy, meta, path and OG helpers for the 4 theme guides
    birth-year-pages.ts    pillar year lookup, base colors, pillar meta/title helpers, paths and OG
    five-elements.ts       the five-color (wuse) correspondences used by the Chinese zodiac mode
    faqs.ts                FAQ content per page
    content.test.ts        editorial data integrity tests
    pages.test.ts          detail-page copy, meta length/uniqueness, OG card files, sitemap coverage
    expansion.test.ts      theme + birth-year copy, 60-pillar coverage, meta limits, 66 OG cards
  lib/
    dates.ts               strict YYYY-MM-DD parsing, leap years, UTC helpers, formatting
    western-zodiac.ts      tropical zodiac boundary table + lookup
    chinese-new-year-dates.ts  Lunar New Year dates 1900–2100 (cross-validated, see Calendar conventions)
    chinese-zodiac.ts      sexagenary cycle (60 pillars), year lookup, animal-year lists, pillar slugs, date range
    calculator.ts          deterministic general / Western / Chinese resolver + share params
    share-card.ts          card styles/formats, short share URL, PNG filename, captions, labels, event params
    share-card-canvas.ts   Canvas 2D renderer: 4 styles × 4 formats, zodiac illustration, 干支/general emblem, QR
    qr.ts                  qrcode-generator wrapper (module matrix + SVG path); local QR, no network
    share-social.ts        WhatsApp / X / Facebook / Pinterest / Telegram / Email intent URLs
    events.ts              GA4 custom-event helper (calculator_start/result, share_link_copy, share_card_download, share_social_click)
    seo.ts                 absoluteUrl(), canonicalPath(), buildMetadata()
    jsonld.ts              WebSite, Organization, BreadcrumbList, Article, CollectionPage builders
    color.ts               hex parsing, luminance, contrast ratio
    *.test.ts              unit tests
public/og/                 per-page Open Graph cards (1200×630 PNG): 7 base + 2 hub cards + themes/ (4) + zodiac/ (12) + chinese-zodiac/ (12) + birth-year/ (60)
public/illustrations/zodiac/ 12 zodiac share-card illustrations (1024×1024 WebP, aries … pisces)
docs/screenshots/          reference screenshots (desktop + mobile)
```

---

## Content model and labeling

Every palette is a `Recommendation` carrying: `tradition`, `methodology`, `provenance`, `reviewedAt`, `colors[]`, `disclaimer`, and (where a factual claim is made) `sourceName` / `sourceUrl`.

Three provenance labels are rendered by `MethodologyNote`:

- **Traditional system · source cited** — e.g. the Chinese five-color (`wǔsè`) correspondences applied literally to the 2027 Ding Wei stem (Yin Fire → red) and branch (Earth → yellow). The palette adds ink black only as a balancing neutral and says so.
- **Editorial palette · element-inspired** — the 12 Western zodiac sign palettes. Two colors per sign chosen for its classical element and common color symbolism; no chart is cast.
- **Editorial inspiration · no tradition claimed** — "Quiet Ochre", a styling palette for 2027–2028.

Rules the content follows (and tests guard):

- No guaranteed outcomes, no medical / financial / legal advice.
- No fabricated sources, testimonials, ratings or search volumes.
- Editorial picks are never described as traditional or calculated.
- FAQ sections are real visible `<details>` content; **no `FAQPage` JSON-LD** is emitted.

### Calendar conventions

- **Lunar New Year table** covers **1900–2100** (`src/lib/chinese-new-year-dates.ts`, 201 dates). Validation: every date was generated with `lunar-javascript` and compared against a second independent lunisolar implementation (`solarlunar`) — the two agree on all 200 years from 1901 to 2100; 1900 is covered by `lunar-javascript` alone and matches the published historical date (January 31, 1900); every entry falls inside the published January 21 – February 20 window; and the 2020–2035 entries match the previously hand-checked table and published conversion tables (Hong Kong Observatory / Chinese New Year date lists). Anchor dates: 1984 = Feb 2, 2000 = Feb 5, 2024 = Feb 10, 2027 = **Saturday, February 6, 2027** (year ends January 25, 2028; 2028 starts January 26).
- **Stem and branch** are computed from the 60-year cycle anchored at 1984 = Jia-Zi, not hard-coded: `(year − 1984) mod 60`. 2027 → index 43 → 丁未 (Ding Wei) = Yin Fire stem over Earth Goat branch → "Fire Goat". The 60 pillars are addressable by slug (`ding-wei`, `geng-wu`), which is what shared Chinese-mode links carry.
- **Li Chun** falls on February 4, 2027, two days before Lunar New Year. The site states both boundaries and uses Lunar New Year as the default, so February 4–5, 2027 reads as Goat under a solar-term system and Horse under the lunar system. The calculator's Chinese mode always uses the Lunar New Year boundary and says so on every card.
- **Western zodiac** uses the commonly published tropical date table; boundary days can shift by a year's ephemeris, which every result card states.
- **Date range:** the Chinese converter accepts birth dates from **January 31, 1900 to December 31, 2099** (a zodiac year needs its own and the next year's Lunar New Year date). Dates outside the table return `null` and the UI shows a clear range message rather than guessing.

---

## Calculator

`calculateLuckyColors(input, { today })` is pure and deterministic, and runs entirely in the browser.

| Mode | Inputs | Result |
| --- | --- | --- |
| General inspiration | `theme` | The theme's 3-color editorial palette. Birth date, if typed, is ignored. |
| Western zodiac | `theme` + `birthDate` | Sign from the date table + the sign's 2 editorial colors + the theme accent = 3 colors. |
| Chinese zodiac | `theme` + `birthDate` | Zodiac year resolved at Lunar New Year → stem element color + branch element color (five-color correspondences) + theme accent = 3 colors. |

Validation: strict `YYYY-MM-DD`, real calendar dates (2027-02-29 rejected, 2028-02-29 accepted), years 1900–2100, no future birth dates, theme required, tradition must be `general`, `western` or `chinese`. Chinese mode additionally enforces the calendar range **1900-01-31 … 2099-12-31** with a specific error message outside it.

Privacy and sharing:

- The form has no server endpoint and nothing is stored; the date is used only in the browser tab.
- The share URL is short and lands directly on the calculator: `?t=w&s=leo&th=love` (Western), `?t=c&p=ding-wei&th=love` (Chinese) or `?t=g&th=love` (general), where `t` = tradition code (`w`/`c`/`g`), `s` = sign, `p` = pillar, `th` = theme. Legacy links using `tradition`, `sign`, `pillar` and `theme` keep resolving. A pillar repeats every 60 years, so it does not identify a birth year on its own. A birth date is never placed in the URL.
- Static export means a shared card is rebuilt in the browser from the query string: the HTML shell renders first (form + placeholder), then `useSyncExternalStore` reads `location.search` after hydration and shows the shared result with its theme preselected. Unknown or incomplete parameters produce the blank form, not a guess.
- `Copy share link` uses the async Clipboard API with an `execCommand` fallback and announces status via `role="status"`.
- **Share card studio** (standalone full-width section below the calculator grid, `#share-card-studio`, rendered only when a result exists): 4 visual styles (`celestial` Festive · Celestial Gold, `ivory` Minimal · Gallery Ivory, `pastel` Cute · Starlit Pastel, `obsidian` Editorial · Obsidian Issue) × 5 formats (`4x5` 4:5 Social 1080×1350, `9x16` 9:16 Story 1080×1920, `1x1` 1:1 Square 1080×1080, `wide` 1.91:1 OG 1200×630, `wallpaper` Wallpaper 9:16 Lock 1080×1920). Left column: the live preview `<canvas>` with a "Preview proof" line; right column: style tiles, format tiles, `Download PNG card`, `Copy image` and the share row. Standard cards carry "My Lucky Colors for 2027" (data-driven year), mode label, sign/animal heading, three swatches with names and HEX, "Editorial palette" vs "Traditional five-color correspondence", the entertainment caveat, `theluckyhue.com` and a QR code for the short share URL. Western cards embed the matching sign illustration (`public/illustrations/zodiac/<slug>.webp`); Chinese cards draw a 干支 seal; general cards draw a three-colour palette mark. The Wallpaper format drops the QR, title block and disclaimer for a lock-screen layout: a clear top 400px band for the clock, the artwork/token in the middle, then the subject heading, three palette dots and the brand line near the bottom. `Download PNG card` saves `theluckyhue-lucky-colors-2027-<mode>-<theme>-<subject>-<style>-<format>.png`; `Copy image` writes the PNG to the clipboard where supported. Helpers live in `src/lib/share-card.ts`, `src/lib/share-card-canvas.ts`, `src/lib/qr.ts`, `src/components/share-card-studio.tsx` and `src/components/qr-code.tsx`.
- **QR + social sharing**: the QR (page SVG + card pixels) is generated locally with `qrcode-generator` and encodes only the short share URL; the studio shows it in a "Scan on mobile" panel. The primary share row is WhatsApp, X, Facebook, Pinterest, Instagram, Copy Link and a `More` disclosure (Telegram, Email, Share via device) — no duplicate copy/share buttons. Intents (`src/lib/share-social.ts`) carry the same short link and public card text; Pinterest uses the sign's static OG PNG as preview. Instagram has no web share intent, so its button opens Instagram and downloads the current PNG.
- **GA4 custom events** (`src/lib/events.ts`): `calculator_start`, `calculator_result`, `share_link_copy`, `share_card_download` and `share_social_click` with strictly non-personal parameters (`mode`, `theme`, `sign`/`pillar`, `year`, plus `style`, `format`, `platform` where relevant). Events fire only when `window.gtag` exists (i.e. a valid measurement id is configured); no duplicate `page_view` is sent.

---

## SEO

- Unique `<title>` / meta description per page; root template `%s | Lucky Colors`, home uses an absolute title.
- Canonical URL on every page in trailing-slash form (`https://theluckyhue.com/about/`); the calculator canonical strips query parameters.
- Open Graph + Twitter (`summary_large_image`) with a **dedicated 1200×630 card per page** in `public/og/`: 7 base cards (`home.png`, `2027-lucky-colors.png`, `2027-lucky-colors-by-zodiac.png`, `2027-chinese-zodiac.png`, `lucky-color-calculator.png`, `about.png`, `editorial-methodology.png`), hub cards (`lucky-color-themes.png`, `lucky-colors-by-birth-year.png`), 4 cards in `public/og/themes/`, 12 sign cards in `public/og/zodiac/`, 12 animal cards in `public/og/chinese-zodiac/` and 60 pillar cards in `public/og/birth-year/`, with `src/app/opengraph-image.png` as the fallback. Cards are attached explicitly in `buildMetadata()` so page-level `openGraph` objects keep them.
- `sitemap.xml` lists all **98** indexable routes with trailing slashes (8 base pages + 2 new hubs + 4 theme guides + 12 sign guides + 12 animal guides + 60 pillar guides); `robots.txt` allows all, declares the host and points at the sitemap.
- JSON-LD: `WebSite` + `Organization` site-wide; `BreadcrumbList` on subpages (three levels on detail pages); `Article` on the 2027 guide, Chinese zodiac guide, 24 sign/animal guides, 4 theme guides and 60 pillar guides; `CollectionPage` + `ItemList` on the zodiac hub (12 sign URLs), the theme hub (4 theme URLs) and the birth-year hub (60 pillar URLs). No ratings, reviews, or hidden FAQ markup.
- Semantic HTML: one `<h1>` per page, landmark elements, descriptive internal links, `lang="en"`.
- All editorial content is server-rendered at build time; only the calculator's interactive result needs JavaScript.

---

## Accessibility

- Skip link to `<main id="main-content" tabindex="-1">` (focus lands on `<main>` after activation).
- Native radio inputs and labels, native `<details>` FAQ, real `<button>` elements.
- Visible `:focus-visible` outline on every interactive element (including the scrollable tables, which are focusable `role="region"` landmarks).
- Text tokens verified against WCAG AA in `src/lib/color.test.ts` (ink, ink-soft, muted, gold on ivory/card/parchment/gold-wash, badges, buttons, footer text, error text).
- Color swatches always show name + HEX as text; pale swatches get a ring border.
- `prefers-reduced-motion` disables smooth scrolling/transitions.
- Results move focus to the card and announce via `role="status"`; field errors use `role="alert"` and `aria-describedby`.

Verified with axe-core (wcag2a, wcag2aa, wcag21aa, best-practice): **0 violations** across the base pages at 1440×900, 390×844 and 320×640; across both zodiac/animal hubs plus all 24 sign/animal pages at 1440×900; and across the 2 new hubs, 4 theme pages and 60 pillar pages at 1440×900. Zero horizontal overflow on every checked page at 1440, 390 and 320.

---

## Testing

`npm test` runs 165 Vitest specs:

- `western-zodiac.test.ts` — every sign's first and last day, day before/after, Capricorn across New Year, leap day, full 2027–2028 day-by-day sweep (no skipped signs, all 12 present), content consistency.
- `chinese-zodiac.test.ts` — the 1900–2100 table (201 consecutive years, Jan 21–Feb 20 window, chronological, anchor dates), 2027 = 丁未 Fire Goat, the 2027, 2000 and 2028 Lunar New Year boundaries, a day-by-day sweep of five years against the documented range, all 60 pillars round-tripping through their slugs, impossible slugs rejected, out-of-range dates returning `null`.
- `calculator.test.ts` — general, Western and Chinese modes; sign boundaries and leap-day birthdays; all 12 × 4 Western combinations; all 60 Chinese pillars; Lunar New Year boundary cases (2027-02-05 vs 02-06, 2000-02-04 vs 02-05); the 1900-01-31…2099-12-31 range error; validation errors and future dates; short `t/s/p/th` share links through `resolveSharedSearch`, legacy long-link compatibility, round-trips for all three modes; no birth-date leakage.
- `dates.test.ts` — leap years (1900/2000/2024/2027), month lengths, malformed input, comparisons, formatting.
- `color.test.ts` — contrast tokens vs WCAG AA, hex parsing, luminance.
- `content.test.ts` — palette integrity, five-element colors, provenance labeling, review dates, source URLs, review-date sync between the site config and palette data.
- `expansion.test.ts` — theme copy coverage, uniqueness and length limits; accent-in-palette check; all 60 pillar pages cover 1930–2035 exactly once; 12 single-color pillars; unique pillar titles/descriptions; 66 OG cards for themes, hubs and pillars.
- `pages.test.ts` — every sign and animal has unique page copy, titles ≤ 52 characters and descriptions ≤ 158 characters; each animal's order matches its earthly branch; animal-year lists include 2027 only for Goat (丁未 Fire Goat); all 24 OG PNGs exist at 1200×630; the sitemap has 98 unique, absolute, trailing-slash URLs covering every page.
- `share-card.test.ts` — safe PNG filenames (including style/format), captions and short share URLs across all three modes, 4 styles × 4 formats metadata, illustration files exist for all 12 signs and none for other modes, labels, subject lines, and non-personal GA4 event parameters.
- `qr.test.ts` — deterministic QR matrices with finder patterns, matrix changes with payload, empty input rejected, SVG path stays inside the quiet-zone viewBox.
- `share-social.test.ts` — the six social intents encode only the short share URL, Pinterest uses the sign OG card (or calculator OG fallback), no personal data in intent URLs.
- `events.test.ts` — `trackEvent` is a no-op without `window.gtag` and forwards only supplied non-personal params.

Browser verification (Playwright + axe-core, Chrome) covers all routes at three viewports plus the calculator flows: hub → sign guide → calculator deep link (`Leo · Love` preselected), Chinese hub → animal guide, home → theme hub → Love guide → `Leo · Love` card, home → birth-year hub → 1990 row → Metal Horse guide → `Metal Horse · Calm` preset, same-animal pillar links,  empty submit validation and focus, Leo · Love result, copy share link, general mode date hiding, future date rejection, leap-day birthday, shared-link hydration with preselected theme, the Chinese mode flow (Metal Horse result, Lunar New Year boundary for 2000, out-of-range message, shared `ding-wei` link hydration), skip link focus, and zero horizontal overflow at 320px. The share-card studio is verified separately (`/tmp/verify-share-studio-v2.mjs`): the studio is a standalone full-width section outside the result card, the result card links to `#share-card-studio`, 4 styles produce 4 distinct previews, 5 formats resize the canvas (Wallpaper is 1080×1920 with a layout distinct from 9:16 Story), `More` reveals Telegram/Email/Share via device, exactly one Copy Link button, PNG downloads with style/format filenames and correct dimensions, QR carries the short URL, GA4 events without personal data, legacy long links, and 0 axe violations at 1440 and 390 (0 horizontal overflow at 390).

---

## Known limitations / next steps

- **Chinese mode is year-pillar only.** It resolves the zodiac year at Lunar New Year and applies the five-color correspondences of the year's stem and branch; it does not compute a day pillar, hour pillar or luck cycle, and it does not attempt BaZi. Days between Li Chun and Lunar New Year can be assigned to the previous year by solar-term systems, and every card states this.
- **Shared links need JavaScript** to render the result card, because the site is a static export. The editorial pages themselves do not.
- **Mailbox**: `hello@theluckyhue.com` is the configured corrections address; the mailbox itself has to be created with the mail provider.
- **Birth-year scope:** the lookup table and pillar pages cover 1930–2035 (106 zodiac years across all 60 pillars). Each pillar page notes the adjacent occurrences outside that window; extend `BIRTH_YEAR_RANGE` in `src/content/birth-year-pages.ts` and regenerate cards to widen it. 12 of the 60 pillars have stem and branch sharing one phase, so their five-color reading is a single color (the calculator still lists stem and branch separately plus the theme accent).
- **Share cards and QR:** the QR code (page + card) always encodes the production short URL from `siteConfig.url`, so it is shareable as soon as an image is exported. Instagram has no web share intent — its button downloads the PNG and opens instagram.com; Pinterest uses the sign's static OG PNG as its preview image because locally generated PNGs have no public URL.
- **OG cards are static PNGs** (`public/og/**/*.png`) rendered with system serif/sans fonts rather than the site's web fonts. Replace any file with a same-size (1200×630) PNG to refresh a card; `pages.test.ts` checks dimensions and existence.
- **Content review cadence**: palettes and pages carry `reviewedAt: 2026-12-31`; re-verify calendar dates and source URLs each year and update `REVIEWED_AT` in `src/content/recommendations.ts` and `lastReviewed` in `src/content/site.ts` (a test keeps the two in sync).
- **References** now mix encyclopedic and official sources (Encyclopaedia Britannica, Hong Kong Observatory conversion and solar-term tables, a Guangming report, Wikipedia). They are still general-audience references rather than primary scholarship; add academic or institutional sources if the site grows.
- **No editorial photography** yet beyond the OG cards and swatches.
