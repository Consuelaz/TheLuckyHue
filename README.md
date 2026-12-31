# The Lucky Hue

**theluckyhue.com** — an English-first, SEO-focused editorial site about **2027 lucky colors**, zodiac color palettes, Chinese zodiac traditions, and a lightweight, transparent **lucky color calculator**.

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
| Brand assets | `src/app/icon.svg` + static `src/app/opengraph-image.png` (1200×630) |
| Hosting | Anything that serves static files: CloudStudio sandbox, Vercel, Cloudflare Pages, OSS/CDN |

No runtime dependencies beyond Next.js and React. No analytics script is loaded.

---

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000

npm run lint       # eslint .
npm run typecheck  # tsc --noEmit
npm test           # vitest run (96 tests)
npm run build      # next build → static site in out/
npm run preview    # serve out/ locally at http://localhost:3000
npm run check      # lint + typecheck + test + build
```

Node 20.9+ is required (developed on Node 22).

### Environment variables

Both are optional: the production domain and mailbox are the built-in defaults. Set them only to override for a preview/staging origin.

| Variable | Purpose | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for canonical URLs, Open Graph, `sitemap.xml`, `robots.txt` | `https://theluckyhue.com` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Corrections address shown on `/about` and `/editorial-methodology` | `hello@theluckyhue.com` |

---

## Routes

All routes are prerendered to static HTML. URLs use a trailing slash (`/about/`), and canonicals, `og:url`, sitemap and breadcrumbs all use that same form.

| Route | Purpose |
| --- | --- |
| `/` | Value proposition, palette preview, guide links, quick FAQ |
| `/2027-lucky-colors/` | Annual SEO landing page: five-color reading of Ding Wei + editorial "Quiet Ochre" palette, applications, FAQ |
| `/2027-lucky-colors-by-zodiac/` | Method + limits, 12 editorial Western-zodiac palettes |
| `/2027-chinese-zodiac/` | Fire Goat year, Lunar New Year vs Li Chun boundary table, stem/branch explainer, nearby years |
| `/lucky-color-calculator/` | Static shell + client-side calculator; share parameters (`?tradition=western&sign=leo&theme=love`) are read in the browser after hydration |
| `/about/` | Purpose, corrections policy, funding disclosure |
| `/editorial-methodology/` | Labeling rules, review process, calendar conventions, references, corrections |
| `/sitemap.xml`, `/robots.txt`, `/opengraph-image.png`, `/icon.svg` | Generated at build |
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

## Project layout

```
src/
  app/                     routes, layout, globals.css, sitemap.ts, robots.ts, icon.svg, opengraph-image.png
  components/              presentational + interactive components
    color-swatch.tsx       one color: swatch, name, HEX, meaning, usage tips
    color-palette.tsx      responsive grid of ColorSwatch
    zodiac-card.tsx        sign card linking to a preselected calculator result
    methodology-note.tsx   provenance badge, method text, review date, reference link
    entertainment-disclaimer.tsx
    calculator-form.tsx    "use client" form: validation, focus management, URL sync, shared-link hydration
    shareable-result-card.tsx  "use client" result card with copy-link button
    related-guides.tsx, faq-section.tsx (native <details>), breadcrumbs.tsx, json-ld.tsx,
    site-header.tsx, site-footer.tsx
  content/                 editorial data, separate from UI
    types.ts               Color, Recommendation, ZodiacGuide, Theme, FaqItem…
    site.ts                brand, domain, navigation, disclaimers
    sources.ts             reference list with URLs + what each is used for
    recommendations.ts     2027 palettes (five-color + editorial), applications
    zodiac.ts              12 sign palettes, date ranges, elements
    themes.ts              love / career / creativity / calm palettes + accents
    faqs.ts                FAQ content per page
    content.test.ts        editorial data integrity tests
  lib/
    dates.ts               strict YYYY-MM-DD parsing, leap years, UTC helpers, formatting
    western-zodiac.ts      tropical zodiac boundary table + lookup
    chinese-zodiac.ts      Lunar New Year table 2020–2035, sexagenary cycle, year lookup
    calculator.ts          deterministic general / Western-zodiac resolver + share params
    seo.ts                 absoluteUrl(), canonicalPath(), buildMetadata()
    jsonld.ts              WebSite, Organization, BreadcrumbList, Article, CollectionPage builders
    color.ts               hex parsing, luminance, contrast ratio
    *.test.ts              unit tests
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

- **Lunar New Year table** covers 2020–2035 (`CHINESE_NEW_YEAR_DATES`), cross-checked against published conversion tables (Hong Kong Observatory / Chinese New Year date lists). 2027 = **Saturday, February 6, 2027**; year ends **January 25, 2028**; 2028 starts January 26.
- **Stem and branch** are computed from the 60-year cycle anchored at 1984 = Jia-Zi, not hard-coded: `(year − 1984) mod 60`. 2027 → index 43 → 丁未 (Ding Wei) = Yin Fire stem over Earth Goat branch → "Fire Goat".
- **Li Chun** falls on February 4, 2027, two days before Lunar New Year. The site states both boundaries and uses Lunar New Year as the default, so February 4–5, 2027 reads as Goat under a solar-term system and Horse under the lunar system.
- **Western zodiac** uses the commonly published tropical date table; boundary days can shift by a year's ephemeris, which every result card states.
- Dates outside the verified table return `null` rather than a guess.

---

## Calculator

`calculateLuckyColors(input, { today })` is pure and deterministic, and runs entirely in the browser.

| Mode | Inputs | Result |
| --- | --- | --- |
| General inspiration | `theme` | The theme's 3-color editorial palette. Birth date, if typed, is ignored. |
| Western zodiac | `theme` + `birthDate` | Sign from the date table + the sign's 2 editorial colors + the theme accent = 3 colors. |
| Chinese zodiac | — | Visible but **disabled** until a validated birth-date conversion exists. |

Validation: strict `YYYY-MM-DD`, real calendar dates (2027-02-29 rejected, 2028-02-29 accepted), years 1900–2099, no future birth dates, theme required, tradition must be `general` or `western`.

Privacy and sharing:

- The form has no server endpoint and nothing is stored; the date is used only in the browser tab.
- The share URL contains only `tradition`, `sign`, `theme` — e.g. `/lucky-color-calculator/?tradition=western&sign=leo&theme=love` — never a birth date.
- Static export means a shared card is rebuilt in the browser from the query string: the HTML shell renders first (form + placeholder), then `useSyncExternalStore` reads `location.search` after hydration and shows the shared result with its theme preselected. Unknown or incomplete parameters produce the blank form, not a guess.
- `Copy share link` uses the async Clipboard API with an `execCommand` fallback and announces status via `role="status"`.

---

## SEO

- Unique `<title>` / meta description per page; root template `%s | The Lucky Hue`, home uses an absolute title.
- Canonical URL on every page in trailing-slash form (`https://theluckyhue.com/about/`); the calculator canonical strips query parameters.
- Open Graph + Twitter (`summary_large_image`) pointing at `https://theluckyhue.com/opengraph-image.png`, attached explicitly in `buildMetadata()` so page-level `openGraph` objects keep it.
- `sitemap.xml` lists the 7 indexable routes with trailing slashes; `robots.txt` allows all, declares the host and points at the sitemap.
- JSON-LD: `WebSite` + `Organization` site-wide; `BreadcrumbList` on subpages; `Article` on the 2027 guide and Chinese zodiac guide; `CollectionPage` + `ItemList` on the zodiac guide. No ratings, reviews, or hidden FAQ markup.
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

Verified with axe-core (wcag2a, wcag2aa, wcag21aa, best-practice): **0 violations** across all 7 routes at 1440×900, 390×844 and 320×640 on the current build.

---

## Testing

`npm test` runs 96 Vitest specs:

- `western-zodiac.test.ts` — every sign's first and last day, day before/after, Capricorn across New Year, leap day, full 2027–2028 day-by-day sweep (no skipped signs, all 12 present), content consistency.
- `chinese-zodiac.test.ts` — table continuity, CNY window Jan 21–Feb 20, 2027 = 丁未 Fire Goat, Feb 5 vs Feb 6 boundary, Jan 2027 still Horse, 2028 switch, known years (2020 Metal Rat, 2024 Wood Dragon…), out-of-range returns `null`.
- `calculator.test.ts` — general mode, zodiac mode, boundaries, leap-day birthdays, all 12 × 4 combinations, validation errors, future dates, long-range share link round-trips, no birth-date leakage.
- `dates.test.ts` — leap years (1900/2000/2024/2027), month lengths, malformed input, comparisons, formatting.
- `color.test.ts` — contrast tokens vs WCAG AA, hex parsing, luminance.
- `content.test.ts` — palette integrity, provenance labeling, review dates, source URLs.

Browser verification (Playwright + axe-core, Chrome) covers all routes at three viewports plus the calculator flows: empty submit validation and focus, Leo · Love result, copy share link, general mode date hiding, future date rejection, leap-day birthday, shared-link hydration with preselected theme, skip link focus, and zero horizontal overflow at 320px.

---

## Known limitations / next steps

- **Chinese zodiac calculator mode** is disabled: the 2020–2035 Lunar New Year table is not a complete birth-date converter. Next step: add a documented, validated lunar conversion (or a full authoritative CNY table) plus tests before enabling it.
- **Shared links need JavaScript** to render the result card, because the site is a static export. The editorial pages themselves do not.
- **Mailbox**: `hello@theluckyhue.com` is the configured corrections address; the mailbox itself has to be created with the mail provider.
- **One site-wide OG image**; per-route images can be added later by placing route-level `opengraph-image.png` files.
- **Content review cadence**: palettes/copy carry `reviewedAt: 2026-12-31`; re-verify calendar dates and source URLs each year and update `REVIEWED_AT` in `src/content/recommendations.ts` (and `lastReviewed` in `src/content/site.ts`).
- **References** are general-audience (Wikipedia, Hong Kong Observatory tables, a Guangming report) rather than primary scholarship; strengthen with primary sources if the site grows.
- **No editorial photography** yet beyond the OG card and swatches.
