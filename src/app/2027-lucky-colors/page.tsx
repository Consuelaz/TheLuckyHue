import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, type Crumb } from "@/components/breadcrumbs";
import { ColorPalette } from "@/components/color-palette";
import { EntertainmentDisclaimer } from "@/components/entertainment-disclaimer";
import { FAQSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { MethodologyNote } from "@/components/methodology-note";
import { RelatedGuides } from "@/components/related-guides";
import { guide2027Faqs } from "@/content/faqs";
import {
  everydayApplications,
  editorialRecommendation,
  fiveColorRecommendation,
  REVIEWED_AT,
} from "@/content/recommendations";
import { formatLongDate } from "@/lib/dates";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

const PATH = "/2027-lucky-colors";
const TITLE = "2027 Lucky Colors: What Traditions Actually Say";
const DESCRIPTION =
  "What are the lucky colors for 2027? Compare the Chinese five-color reading of the Ding Wei year with an editorial palette — methods, sources and caveats included.";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  ogImage: "/og/2027-lucky-colors.png",
  type: "article",
  publishedTime: REVIEWED_AT,
  modifiedTime: REVIEWED_AT,
});

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "2027 Lucky Colors", path: PATH },
];

export default function LuckyColors2027Page() {
  return (
    <div className="container-page py-8 sm:py-12">
      <Breadcrumbs items={crumbs} />

      <header className="max-w-3xl">
        <p className="eyebrow">
          <span aria-hidden="true" className="h-px w-6 bg-gold-soft" />
          Annual guide · Reviewed {formatLongDate(REVIEWED_AT)}
        </p>
        <h1 className="mt-3 font-display text-4xl leading-[1.1] text-ink sm:text-5xl">
          2027 Lucky Colors: What the Traditions Actually Say
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
          Search for “lucky colors for 2027” and you will find a dozen different answers. That is not because one
          site is hiding the real list — it is because the answers come from different systems. Here are two of
          them, kept separate and labeled.
        </p>
      </header>

      {/* Quick answer */}
      <aside
        aria-label="Short answer"
        className="mt-8 max-w-3xl rounded-2xl border border-line border-l-4 border-l-gold bg-card p-5 sm:p-6"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-gold">Short answer</p>
        <p className="mt-2 text-base leading-relaxed text-ink">
          There is no single official set of 2027 lucky colors. Applied literally, the Chinese five-color system
          ties 2027 (Ding Wei, the Fire Goat year) to <strong className="font-semibold">red</strong> through its
          Fire stem and <strong className="font-semibold">yellow</strong> through its Earth branch. Our editors
          also publish <strong className="font-semibold">Quiet Ochre</strong>, a four-color styling palette that
          makes no traditional claim.
        </p>
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
          <a href="#five-color" className="link-inline">
            Jump to the five-color palette
          </a>
          <a href="#editorial" className="link-inline">
            Jump to the editorial palette
          </a>
        </p>
      </aside>

      {/* Why answers differ */}
      <section className="mt-12 max-w-3xl" aria-labelledby="why-differ">
        <h2 id="why-differ" className="font-display text-3xl leading-tight text-ink">
          Why “the lucky color for 2027” has more than one answer
        </h2>
        <div className="prose-editorial mt-4">
          <p>
            Color luck is a cultural tradition, not a measurement. Different traditions answer the question in
            different ways, and even within one tradition practitioners can disagree:
          </p>
          <ul>
            <li>
              <strong>Five-element readings (wuxing)</strong> look at the year’s heavenly stem and earthly branch
              and translate their elements into the traditional five colors. Some readers emphasize the stem,
              others the branch or the year’s animal.
            </li>
            <li>
              <strong>Feng Shui flying-star charts</strong> assign elements to directions and time periods and
              can produce different colors for the same year, depending on the school and the chart used.
            </li>
            <li>
              <strong>Zodiac color lists</strong> pair each sign or animal with colors for entertainment. These
              are modern editorial conventions rather than classical calculations.
            </li>
            <li>
              <strong>Editors and brands</strong> simply choose a palette for the year. That can be useful for
              styling, but it should be called inspiration, not tradition.
            </li>
          </ul>
          <p>
            We do not blend these into one supposedly authoritative list. Each palette below names its tradition,
            explains how it was selected, cites a reference where a factual claim is made, and carries a review
            date. Where a claim is our own editorial choice, we say so plainly.
          </p>
        </div>
      </section>

      {/* Five-color palette */}
      <section id="five-color" aria-labelledby="five-color-heading" className="mt-16 scroll-mt-28">
        <div className="max-w-3xl">
          <p className="eyebrow">Palette 1 · Traditional system</p>
          <h2 id="five-color-heading" className="mt-2 font-display text-3xl leading-tight text-ink sm:text-4xl">
            The five-color reading of Ding Wei
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-soft">
            The year 2027 is Ding Wei (丁未): a Yin Fire stem sitting on an Earth branch. In the Chinese five-color
            system, Fire is paired with red and Earth with yellow, which makes those the two colors associated
            with the year.
          </p>
        </div>

        <div className="mt-7">
          <ColorPalette
            colors={fiveColorRecommendation.colors}
            columns={3}
            title="Five-color palette for 2027"
            description="Red and yellow come from the year's stem and branch; ink black is included as a balancing neutral."
          />
        </div>

        <div className="mt-6 max-w-3xl">
          <MethodologyNote
            provenance={fiveColorRecommendation.provenance}
            title="How the five-color palette was chosen"
            reviewedAt={fiveColorRecommendation.reviewedAt}
            sourceName={fiveColorRecommendation.sourceName}
            sourceUrl={fiveColorRecommendation.sourceUrl}
            caveat={fiveColorRecommendation.disclaimer}
          >
            <p>{fiveColorRecommendation.methodology}</p>
          </MethodologyNote>
        </div>
      </section>

      {/* Editorial palette */}
      <section id="editorial" aria-labelledby="editorial-heading" className="mt-16 scroll-mt-28">
        <div className="max-w-3xl">
          <p className="eyebrow">Palette 2 · Editorial inspiration</p>
          <h2 id="editorial-heading" className="mt-2 font-display text-3xl leading-tight text-ink sm:text-4xl">
            Quiet Ochre: an editorial palette for 2027
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-soft">
            If you want a palette that works in clothing and interiors rather than a traditional frame, this is
            our editors’ pick: one warm ochre accent, a deep juniper counterweight, and two neutrals that hold
            everything together.
          </p>
        </div>

        <div className="mt-7">
          <ColorPalette
            colors={editorialRecommendation.colors}
            columns={4}
            title="Quiet Ochre palette"
            description="Chosen by our editors for styling. No classical text, element or chart is invoked."
          />
        </div>

        <div className="mt-6 max-w-3xl">
          <MethodologyNote
            provenance={editorialRecommendation.provenance}
            title="How the editorial palette was chosen"
            reviewedAt={editorialRecommendation.reviewedAt}
            sourceName="Editorial team of Lucky Colors"
            caveat={editorialRecommendation.disclaimer}
          >
            <p>{editorialRecommendation.methodology}</p>
          </MethodologyNote>
        </div>
      </section>

      {/* Calendar context */}
      <section className="mt-16" aria-labelledby="calendar-heading">
        <div className="max-w-3xl">
          <h2 id="calendar-heading" className="font-display text-3xl leading-tight text-ink">
            What 2027 is in the calendar
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-soft">
            Color traditions that refer to “the 2027 year” usually mean the lunisolar zodiac year, which does
            not start on January 1. These are the dates that matter.
          </p>
        </div>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { term: "Zodiac year", detail: "Ding Wei · Fire Goat" },
            { term: "Lunar New Year", detail: "Saturday, February 6, 2027" },
            { term: "Li Chun (start of spring)", detail: "February 4, 2027" },
            { term: "Zodiac year ends", detail: "January 25, 2028" },
          ].map((item) => (
            <div key={item.term} className="card-surface p-5">
              <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-gold">{item.term}</dt>
              <dd className="mt-2 font-display text-xl leading-snug text-ink">{item.detail}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-soft">
          Because Li Chun falls two days before Lunar New Year in 2027, some solar-term systems begin the Goat year
          on February 4 while lunar-calendar systems begin it on February 6.{" "}
          <Link href="/2027-chinese-zodiac" className="link-inline">
            Read the full 2027 Chinese zodiac guide
          </Link>{" "}
          for what that means for birthdays in early February.
        </p>
      </section>

      {/* Zodiac teaser */}
      <section className="mt-16" aria-labelledby="zodiac-teaser-heading">
        <div className="flex flex-col gap-5 rounded-[2rem] border border-line bg-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="max-w-2xl">
            <h2 id="zodiac-teaser-heading" className="font-display text-2xl leading-snug text-ink sm:text-3xl">
              Want colors for your zodiac sign instead?
            </h2>
            <p className="mt-2 text-base leading-relaxed text-ink-soft">
              We publish a two-color editorial palette for all 12 Western zodiac signs, with the date boundaries
              and limits spelled out. They are inspiration, not a classical calculation.
            </p>
          </div>
          <Link href="/2027-lucky-colors-by-zodiac" className="btn-secondary shrink-0 self-start sm:self-auto">
            See the 12 sign palettes
          </Link>
        </div>
      </section>

      {/* Everyday applications */}
      <section className="mt-16" aria-labelledby="applications-heading">
        <div className="max-w-3xl">
          <h2 id="applications-heading" className="font-display text-3xl leading-tight text-ink">
            Putting a 2027 color to use
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-soft">
            Low-stakes ways to try a palette. Treat these as styling prompts — start with one object rather than
            a whole room or wardrobe, and skip anything that costs more than you are happy to spend on a
            curiosity.
          </p>
        </div>
        <ul className="mt-7 grid list-none gap-4 p-0 md:grid-cols-2">
          {everydayApplications.map((area) => (
            <li key={area.area} className="card-surface p-5 sm:p-6">
              <h3 className="font-display text-xl leading-snug text-ink">{area.area}</h3>
              <p className="mt-1 text-sm font-medium text-gold">{area.summary}</p>
              <ul className="mt-3 list-none space-y-2 p-0 text-sm leading-relaxed text-ink-soft">
                {area.ideas.map((idea) => (
                  <li key={idea} className="flex gap-2.5">
                    <span aria-hidden="true" className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rounded-full bg-gold-soft" />
                    <span>{idea}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-12 max-w-3xl">
        <EntertainmentDisclaimer />
      </div>

      <FAQSection
        items={guide2027Faqs}
        heading="2027 lucky colors: common questions"
        id="guide-faq"
      />

      <RelatedGuides
        heading="Keep exploring"
        items={[
          {
            href: "/lucky-color-calculator",
            label: "Lucky Color Calculator",
            description: "Turn the 2027 palettes into a shareable card — general inspiration or Western zodiac mode.",
          },
          {
            href: "/2027-lucky-colors-by-zodiac",
            label: "2027 Colors by Zodiac Sign",
            description: "Twelve editorial palettes, each with the date range and element of its sign.",
          },
          {
            href: "/editorial-methodology",
            label: "Editorial Methodology",
            description: "The references we use, how traditions are labeled, and how corrections work.",
          },
        ]}
      />

      <JsonLd
        data={[
          breadcrumbJsonLd(crumbs.map((c) => ({ name: c.name, path: c.path }))),
          articleJsonLd({
            path: PATH,
            headline: TITLE,
            description: DESCRIPTION,
            datePublished: REVIEWED_AT,
            dateModified: REVIEWED_AT,
            section: "2027 color guides",
          }),
        ]}
      />
    </div>
  );
}
