import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, type Crumb } from "@/components/breadcrumbs";
import { EntertainmentDisclaimer } from "@/components/entertainment-disclaimer";
import { FAQSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { RelatedGuides } from "@/components/related-guides";
import { ZodiacCard } from "@/components/zodiac-card";
import { zodiacFaqs } from "@/content/faqs";
import { zodiacSignPath } from "@/content/sign-pages";
import { REVIEWED_AT } from "@/content/recommendations";
import { sources } from "@/content/sources";
import { getZodiacRecommendation, zodiacGuides } from "@/content/zodiac";
import { formatLongDate } from "@/lib/dates";
import { breadcrumbJsonLd, collectionPageJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

const PATH = "/2027-lucky-colors-by-zodiac";
const TITLE = "2027 Lucky Colors by Zodiac Sign";
const DESCRIPTION =
  "Editorial lucky-color palettes for all 12 Western zodiac signs in 2027 — with sign date ranges, elements, and a plain explanation of what these colors are and are not.";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  ogImage: "/og/2027-lucky-colors-by-zodiac.png",
});

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "2027 Lucky Colors by Zodiac", path: PATH },
];

export default function ZodiacColorsPage() {
  return (
    <div className="container-page py-8 sm:py-12">
      <Breadcrumbs items={crumbs} />

      <header className="max-w-3xl">
        <p className="eyebrow">
          <span aria-hidden="true" className="h-px w-6 bg-gold-soft" />
          Sign guide · Reviewed {formatLongDate(REVIEWED_AT)}
        </p>
        <h1 className="mt-3 font-display text-4xl leading-[1.1] text-ink sm:text-5xl">
          2027 Lucky Colors by Zodiac Sign
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
          Two colors for each of the 12 Western zodiac signs, built from the sign’s classical element and common
          color symbolism. These are <strong className="font-semibold text-ink">editorial palettes</strong> — not
          the output of a chart, an ephemeris or a classical text.
        </p>
      </header>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <section aria-labelledby="method-heading" className="card-surface p-5 sm:p-6">
          <h2 id="method-heading" className="font-display text-2xl leading-snug text-ink">
            How these palettes were made
          </h2>
          <ul className="mt-3 list-none space-y-2.5 p-0 text-sm leading-relaxed text-ink-soft">
            <li className="flex gap-2.5">
              <span aria-hidden="true" className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rounded-full bg-gold-soft" />
              <span>
                Each sign is matched to its classical element — Fire, Earth, Air or Water — using the commonly
                published tropical zodiac table.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span aria-hidden="true" className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rounded-full bg-gold-soft" />
              <span>
                Our editors then chose two colors that fit the element and the sign’s usual symbolism: warm reds
                for Fire signs, moss and clay for Earth, clear blues and yellows for Air, soft water tones for
                Water.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span aria-hidden="true" className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rounded-full bg-gold-soft" />
              <span>
                Date ranges follow{" "}
                <a href={sources.astrologicalSign.url} target="_blank" rel="noopener noreferrer" className="link-inline">
                  the commonly published sign table
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                . Real boundaries can shift by a day between years, so cusp birthdays may differ by source.
              </span>
            </li>
          </ul>
        </section>

        <section aria-labelledby="limits-heading" className="rounded-2xl border border-line bg-parchment/70 p-5 sm:p-6">
          <h2 id="limits-heading" className="font-display text-2xl leading-snug text-ink">
            What these palettes are not
          </h2>
          <ul className="mt-3 list-none space-y-2.5 p-0 text-sm leading-relaxed text-ink-soft">
            <li className="flex gap-2.5">
              <span aria-hidden="true" className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
              <span>Not a classical calculation. There is no single ancient mapping from Western signs to colors.</span>
            </li>
            <li className="flex gap-2.5">
              <span aria-hidden="true" className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
              <span>Not a birth-chart reading — no planets, houses or rising signs are involved.</span>
            </li>
            <li className="flex gap-2.5">
              <span aria-hidden="true" className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
              <span>Not a prediction. Wearing a color does not change events, health or relationships.</span>
            </li>
          </ul>
        </section>
      </div>

      <section aria-labelledby="signs-heading" className="mt-14">
        <div className="max-w-3xl">
          <h2 id="signs-heading" className="font-display text-3xl leading-tight text-ink">
            The 12 sign palettes
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-soft">
            Each card opens that sign&rsquo;s own guide — the palette, the reasoning behind it and all four theme
            pairings — and also links to the calculator with the sign preselected.
          </p>
        </div>

        <ul className="mt-7 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {zodiacGuides.map((guide) => (
            <li key={guide.slug} className="h-full min-w-0">
              <ZodiacCard
                guide={guide}
                colors={getZodiacRecommendation(guide).colors}
                calculatorHref={`/lucky-color-calculator/?tradition=western&sign=${guide.slug}&theme=calm`}
              />
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 max-w-3xl" aria-labelledby="cusp-heading">
        <h2 id="cusp-heading" className="font-display text-2xl leading-snug text-ink">
          Born on a cusp date?
        </h2>
        <p className="mt-2 text-base leading-relaxed text-ink-soft">
          If your birthday falls on the first or last day listed for a sign, treat the result as approximate. The
          Sun changes signs at a slightly different time each year, and sources round those moments differently.
          The{" "}
          <Link href="/lucky-color-calculator" className="link-inline">
            calculator
          </Link>{" "}
          shows the date table it used and tells you the boundary rule right on the card.
        </p>
      </section>

      <div className="mt-10 max-w-3xl">
        <EntertainmentDisclaimer />
      </div>

      <FAQSection items={zodiacFaqs} heading="Zodiac color questions" id="zodiac-faq" />

      <RelatedGuides
        heading="Related guides"
        items={[
          {
            href: "/2027-lucky-colors",
            label: "2027 Lucky Colors",
            description: "The five-color year reading and the Quiet Ochre editorial palette, each with sources.",
          },
          {
            href: "/lucky-color-calculator",
            label: "Lucky Color Calculator",
            description: "Pick a sign or a theme and get a shareable three-color card.",
          },
          {
            href: "/2027-chinese-zodiac",
            label: "2027 Chinese Zodiac",
            description: "The Fire Goat year, Lunar New Year dates and the boundary problem explained.",
          },
        ]}
      />

      <JsonLd
        data={[
          breadcrumbJsonLd(crumbs.map((c) => ({ name: c.name, path: c.path }))),
          collectionPageJsonLd({
            path: PATH,
            name: TITLE,
            description: DESCRIPTION,
            items: zodiacGuides.map((guide) => ({
              name: `${guide.name} lucky colors for 2027`,
              path: zodiacSignPath(guide.slug),
            })),
          }),
        ]}
      />
    </div>
  );
}
