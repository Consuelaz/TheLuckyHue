import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, type Crumb } from "@/components/breadcrumbs";
import { EntertainmentDisclaimer } from "@/components/entertainment-disclaimer";
import { JsonLd } from "@/components/json-ld";
import { siteConfig } from "@/content/site";
import { sources } from "@/content/sources";
import { formatLongDate } from "@/lib/dates";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

const PATH = "/editorial-methodology";

export const metadata: Metadata = buildMetadata({
  title: "Editorial Methodology and Sources",
  description:
    "How Lucky Colors selects palettes, labels traditions versus editorial choices, uses calendar tables, handles corrections, and keeps its calculator deterministic.",
  path: PATH,
  ogImage: "/og/editorial-methodology.png",
});

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Editorial Methodology", path: PATH },
];

const labels = [
  {
    name: "Traditional system · source cited",
    body: "The palette comes from a documented cultural or calendar system — for example the Chinese five-color correspondences applied to the 2027 Ding Wei stem and branch. The method is explained and a reference is linked.",
  },
  {
    name: "Editorial palette · element-inspired",
    body: "Two colors chosen by our editors for a Western zodiac sign, loosely guided by the sign's classical element and popular color symbolism. No chart or classical calculation is involved.",
  },
  {
    name: "Editorial inspiration · no tradition claimed",
    body: "A styling palette chosen for balance and wearability. Nothing traditional is invoked, and the page says so.",
  },
];

const reviewSteps = [
  "State the question a page is meant to answer, and answer it near the top.",
  "Choose the frame: a documented tradition, an editorial palette, or both shown side by side — never blended.",
  "Check every factual or calendar claim against the listed references, and write out the method in plain language.",
  "Record the review date on the palette and the page, and re-check dates and links when the content changes.",
  "State the limits: what the tradition does and does not claim, and what the page is not.",
  "Add an FAQ only when there is a real question a reader would ask, and never add hidden structured data for it.",
];

const notPublished = [
  "Guaranteed outcomes — no color is said to bring wealth, health, love or luck.",
  "Medical, financial or legal guidance, including any guidance derived from astrology or colors.",
  "Invented sources, experts, testimonials, ratings or search-volume figures.",
  "Daily horoscopes or AI-generated personalized fortune predictions.",
  "Full BaZi / Four Pillars charts — we do not implement a methodology we cannot validate.",
];

export default function MethodologyPage() {
  return (
    <div className="container-page py-8 sm:py-12">
      <Breadcrumbs items={crumbs} />

      <header className="max-w-3xl">
        <p className="eyebrow">
          <span aria-hidden="true" className="h-px w-6 bg-gold-soft" />
          Standards · Reviewed {formatLongDate(siteConfig.lastReviewed)}
        </p>
        <h1 className="mt-3 font-display text-4xl leading-[1.1] text-ink sm:text-5xl">Editorial Methodology</h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
          Color traditions are not experiments, and a website about them is not a laboratory. This page explains
          how we decide what to publish, how we label it, where our calendar numbers come from, and what we will
          not claim.
        </p>
      </header>

      {/* Labels */}
      <section className="mt-12" aria-labelledby="labels-heading">
        <div className="max-w-3xl">
          <h2 id="labels-heading" className="font-display text-3xl leading-tight text-ink">
            How every palette is labeled
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-soft">
            Each published recommendation carries one of three labels, a short explanation of how it was
            selected, a review date and a caveat that interpretations vary.
          </p>
        </div>
        <ul className="mt-6 grid list-none gap-4 p-0 md:grid-cols-3">
          {labels.map((label) => (
            <li key={label.name} className="card-surface p-5">
              <h3 className="font-display text-lg leading-snug text-ink">{label.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{label.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Review process */}
      <section className="mt-14 max-w-3xl" aria-labelledby="process-heading">
        <h2 id="process-heading" className="font-display text-3xl leading-tight text-ink">
          How pages are written and reviewed
        </h2>
        <ol className="mt-5 list-none space-y-3 p-0">
          {reviewSteps.map((step, index) => (
            <li key={step} className="flex gap-4 rounded-2xl border border-line bg-card p-4">
              <span className="font-mono text-sm font-semibold text-gold">{String(index + 1).padStart(2, "0")}</span>
              <span className="text-[0.95rem] leading-relaxed text-ink-soft">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Calendar conventions */}
      <section className="mt-14 max-w-3xl" aria-labelledby="calendar-heading">
        <h2 id="calendar-heading" className="font-display text-3xl leading-tight text-ink">
          Calendar conventions
        </h2>
        <div className="prose-editorial mt-4">
          <p>
            <strong>Western zodiac.</strong> The calculator uses the commonly published tropical date table
            (for example, Aries from March 21 to April 19). Sign boundaries can shift by a day between years
            because the Sun’s entry time varies, so boundary dates are shown as approximate. We validate dates
            strictly: 2027-02-29 is rejected, 2028-02-29 is accepted.
          </p>
          <p>
            <strong>Chinese zodiac.</strong> A zodiac year begins at Lunar New Year, which falls between January
            21 and February 20. The Lunar New Year table covers 1900–2100: every date from 1901 to 2100 was
            checked between two independent lunisolar implementations, the 2020–2035 entries also match
            published conversion tables, and every entry falls inside the January 21 – February 20 window. The
            stem and branch of each year are derived from the 60-year cycle rather than typed in by hand; 2027
            resolves to Ding Wei, a Fire Goat year. The calculator can convert birth dates from January 31,
            1900 to December 31, 2099.
          </p>
          <p>
            <strong>Li Chun.</strong> Some traditions begin the zodiac year at the solar term Li Chun. We state
            both boundaries where they differ — as they do in 2027, when Li Chun falls on February 4 and Lunar
            New Year on February 6 — and use Lunar New Year as the default.
          </p>
          <p>
            <strong>No BaZi, no flying stars.</strong> We do not calculate Four Pillars charts, flying-star
            charts or anything else we cannot validate. The calculator’s Chinese zodiac mode stops at the year
            pillar: it uses the stem and branch of the zodiac year plus a theme accent, and does not attempt a
            day pillar, hour pillar or luck cycle. The five-color pairing it applies is a literal reading of the
            published correspondences, stated on every card.
          </p>
        </div>
      </section>

      {/* Sources */}
      <section className="mt-14" aria-labelledby="sources-heading">
        <div className="max-w-3xl">
          <h2 id="sources-heading" className="font-display text-3xl leading-tight text-ink">
            References
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-soft">
            These are general-audience references rather than primary scholarship, and each entry says what it is
            used for. Where a claim rests on calendar calculation, the calculation is described above so it can
            be checked independently.
          </p>
        </div>
        <ol className="mt-6 grid list-none gap-4 p-0 md:grid-cols-2">
          {Object.values(sources).map((source) => (
            <li key={source.url} className="card-surface p-5">
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="link-inline text-[0.95rem] font-semibold"
              >
                {source.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{source.note}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Not published */}
      <section className="mt-14 max-w-3xl" aria-labelledby="not-published-heading">
        <h2 id="not-published-heading" className="font-display text-3xl leading-tight text-ink">
          What we do not publish
        </h2>
        <ul className="mt-4 list-none space-y-2.5 p-0 text-[0.95rem] leading-relaxed text-ink-soft">
          {notPublished.map((item) => (
            <li key={item} className="flex gap-2.5">
              <span aria-hidden="true" className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Calculator integrity */}
      <section className="mt-14 max-w-3xl" aria-labelledby="calculator-integrity-heading">
        <h2 id="calculator-integrity-heading" className="font-display text-3xl leading-tight text-ink">
          Calculator integrity and privacy
        </h2>
        <div className="prose-editorial mt-4">
          <p>
            The calculator is deterministic: the same inputs always produce the same card. It reads curated,
            versioned data from this repository, and the date and zodiac logic is covered by unit tests for
            boundary dates, leap years and invalid inputs.
          </p>
          <p>
            Your date of birth is processed only in your browser tab. It is not sent to a server, written to
            storage, logged, or added to the share link — the link carries only the tradition, sign and theme.
            We do not ask for your name, birth time or birthplace. See the{" "}
            <Link href="/lucky-color-calculator">calculator</Link> for the current notes on each mode.
          </p>
        </div>
      </section>

      {/* Corrections */}
      <section className="mt-14 max-w-3xl" aria-labelledby="corrections-heading">
        <h2 id="corrections-heading" className="font-display text-3xl leading-tight text-ink">
          Corrections policy
        </h2>
        <div className="prose-editorial mt-4">
          <p>
            Send corrections to{" "}
            <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a> with the page URL and a
            short description of the problem. When a correction is warranted we fix the page, update the review
            date on the affected palette and page, and note the change on the page if it affects how a palette
            should be read. Substantive disagreements about how a tradition is interpreted are labelled as
            interpretation rather than removed — the point is to show where sources differ, not to hide it.
          </p>
        </div>
      </section>

      <div className="mt-12 max-w-3xl">
        <EntertainmentDisclaimer />
      </div>

      <JsonLd data={breadcrumbJsonLd(crumbs.map((c) => ({ name: c.name, path: c.path })))} />
    </div>
  );
}
