import type { Metadata } from "next";
import Link from "next/link";
import { AnimalCard } from "@/components/animal-card";
import { Breadcrumbs, type Crumb } from "@/components/breadcrumbs";
import { EntertainmentDisclaimer } from "@/components/entertainment-disclaimer";
import { FAQSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { RelatedGuides } from "@/components/related-guides";
import { chineseAnimalPages } from "@/content/animal-pages";
import { chineseZodiacFaqs } from "@/content/faqs";
import { fiveColorRecommendation, REVIEWED_AT } from "@/content/recommendations";
import { sources } from "@/content/sources";
import { formatLongDate } from "@/lib/dates";
import { listChineseZodiacYears, zodiacYear2027 } from "@/lib/chinese-zodiac";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

const PATH = "/2027-chinese-zodiac";
const TITLE = "2027 Chinese Zodiac: Fire Goat & Start Date";
const DESCRIPTION =
  "2027 is the Year of the Goat — Ding Wei, a Fire Goat year. Lunar New Year falls on February 6, 2027; here is why Li Chun on February 4 gives a different boundary.";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  ogImage: "/og/2027-chinese-zodiac.png",
  type: "article",
  publishedTime: REVIEWED_AT,
  modifiedTime: REVIEWED_AT,
});

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "2027 Chinese Zodiac", path: PATH },
];

const boundaryRows = [
  {
    dates: "January 1 – February 3, 2027",
    lunar: "2026 Bing Wu · Fire Horse",
    lichun: "2026 Bing Wu · Fire Horse",
  },
  {
    dates: "February 4 – February 5, 2027",
    lunar: "2026 Bing Wu · Fire Horse",
    lichun: "2027 Ding Wei · Fire Goat",
  },
  {
    dates: "February 6 – December 31, 2027",
    lunar: "2027 Ding Wei · Fire Goat",
    lichun: "2027 Ding Wei · Fire Goat",
  },
];

const nearbyYears = listChineseZodiacYears(2024, 2031);

export default function ChineseZodiacPage() {
  const year = zodiacYear2027;

  return (
    <div className="container-page py-8 sm:py-12">
      <Breadcrumbs items={crumbs} />

      <header className="max-w-3xl">
        <p className="eyebrow">
          <span aria-hidden="true" className="h-px w-6 bg-gold-soft" />
          Calendar guide · Reviewed {formatLongDate(REVIEWED_AT)}
        </p>
        <h1 className="mt-3 font-display text-4xl leading-[1.1] text-ink sm:text-5xl">
          2027 Chinese Zodiac: The Fire Goat and When the Year Really Begins
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
          2027 is a Goat year — more precisely, Ding Wei (丁未), often called the Year of the Fire Goat. But the
          year does not begin on January 1, and two traditional boundary systems disagree about the first two days
          of February. Here is the calendar, plainly.
        </p>
      </header>

      {/* Quick facts */}
      <section aria-labelledby="facts-heading" className="mt-8">
        <h2 id="facts-heading" className="sr-only">
          2027 zodiac year at a glance
        </h2>
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { term: "Zodiac animal", detail: `${year.branch.hanzi} ${year.animal} — the eighth zodiac animal` },
            { term: "Stem and branch", detail: `${year.hanziName} · ${year.pinyinName}` },
            { term: "Year element", detail: `${year.polarity} ${year.element}, sitting on ${year.branch.element}` },
            { term: "Lunar New Year", detail: "Saturday, February 6, 2027" },
            { term: "Year ends", detail: "January 25, 2028 (day before Lunar New Year 2028)" },
            { term: "Also called", detail: `${year.englishName} · Year of the Goat` },
          ].map((item) => (
            <div key={item.term} className="card-surface p-5">
              <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-gold">{item.term}</dt>
              <dd className="mt-2 font-display text-xl leading-snug text-ink">{item.detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Boundary */}
      <section className="mt-16 max-w-3xl" aria-labelledby="boundary-heading">
        <h2 id="boundary-heading" className="font-display text-3xl leading-tight text-ink">
          Two boundaries, two answers
        </h2>
        <div className="prose-editorial mt-4">
          <p>
            The Chinese zodiac year is lunisolar: its months follow the Moon, but the calendar is kept in step
            with the seasons by solar terms. That design creates two reasonable ways to say when a zodiac year
            starts:
          </p>
          <ul>
            <li>
              <strong>Lunar New Year</strong> — the first day of the first lunar month. In 2027 this is
              Saturday, February 6. This is the popular, everyday boundary, and the one this site uses unless it
              says otherwise.
            </li>
            <li>
              <strong>Li Chun (立春)</strong> — “start of spring”, the solar term that falls on February 4 in
              2027. Some Chinese astrology and BaZi traditions treat Li Chun as the true start of the zodiac
              year.
            </li>
          </ul>
          <p>
            Because Li Chun lands two days before Lunar New Year in 2027, people born on February 4 or 5 get a
            different animal depending on the system. For the rest of the year the two systems agree.
          </p>
        </div>

        <div
          role="region"
          aria-label="Early 2027 zodiac boundary table, scrollable horizontally"
          tabIndex={0}
          className="mt-5 overflow-x-auto rounded-2xl border border-line bg-card"
        >
          <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
            <caption className="border-b border-line px-5 py-3 text-left text-sm font-semibold text-ink">
              Which zodiac year does each early-2027 date belong to?
            </caption>
            <thead>
              <tr className="text-xs uppercase tracking-[0.08em] text-ink-muted">
                <th scope="col" className="px-5 py-3 font-semibold">
                  Date in 2027
                </th>
                <th scope="col" className="px-5 py-3 font-semibold">
                  Lunar New Year reckoning
                </th>
                <th scope="col" className="px-5 py-3 font-semibold">
                  Li Chun (solar-term) reckoning
                </th>
              </tr>
            </thead>
            <tbody>
              {boundaryRows.map((row) => (
                <tr key={row.dates} className="border-t border-line align-top">
                  <th scope="row" className="px-5 py-3.5 font-medium text-ink">
                    {row.dates}
                  </th>
                  <td className="px-5 py-3.5 text-ink-soft">{row.lunar}</td>
                  <td className="px-5 py-3.5 text-ink-soft">{row.lichun}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">
          Sources: Lunar New Year dates follow the{" "}
          <a href={sources.hkoConversion.url} target="_blank" rel="noopener noreferrer" className="link-inline">
            Hong Kong Observatory conversion tables
            <span className="sr-only"> (opens in a new tab)</span>
          </a>{" "}
          and the published{" "}
          <a href={sources.chineseNewYear.url} target="_blank" rel="noopener noreferrer" className="link-inline">
            Lunar New Year date list
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          ; the 24 solar terms, including Li Chun (spring commences), are defined by the{" "}
          <a href={sources.hkoSolarTerms.url} target="_blank" rel="noopener noreferrer" className="link-inline">
            Hong Kong Observatory
            <span className="sr-only"> (opens in a new tab)</span>
          </a>{" "}
          and tabulated with dates in its{" "}
          <a href={sources.hkoSolarTermDates.url} target="_blank" rel="noopener noreferrer" className="link-inline">
            solar-term tables
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          ; the 2027 Li Chun date and the “year without Li Chun” pattern are covered in{" "}
          <a href={sources.gmwNoSpringYear.url} target="_blank" rel="noopener noreferrer" className="link-inline">
            this Guangming report
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          ; the{" "}
          <a href={sources.britannicaChineseZodiac.url} target="_blank" rel="noopener noreferrer" className="link-inline">
            Britannica entry on the Chinese zodiac
            <span className="sr-only"> (opens in a new tab)</span>
          </a>{" "}
          summarises the 12-animal and 60-year cycles.
        </p>
      </section>

      {/* Ding Wei */}
      <section className="mt-16 max-w-3xl" aria-labelledby="ding-wei-heading">
        <h2 id="ding-wei-heading" className="font-display text-3xl leading-tight text-ink">
          How 丁未 becomes “Fire Goat”
        </h2>
        <div className="prose-editorial mt-4">
          <p>
            Each Chinese year is named by pairing one of ten <strong>heavenly stems</strong> with one of twelve{" "}
            <strong>earthly branches</strong>. The branches carry the animal signs; the stems carry a polarity and
            one of the five elements. The pairing advances by one step each year, giving a 60-year cycle.
          </p>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {[
            { term: "Heavenly stem", detail: `${year.stem.hanzi} ${year.stem.pinyin}`, sub: `${year.stem.polarity} ${year.stem.element}` },
            { term: "Earthly branch", detail: `${year.branch.hanzi} ${year.branch.pinyin}`, sub: `${year.branch.animal} · ${year.branch.element}` },
            { term: "Year pillar", detail: year.hanziName, sub: `${year.pinyinName} · ${year.englishName}` },
          ].map((item) => (
            <div key={item.term} className="card-surface p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold">{item.term}</p>
              <p className="mt-2 font-display text-2xl leading-snug text-ink">{item.detail}</p>
              <p className="mt-1 text-sm text-ink-soft">{item.sub}</p>
            </div>
          ))}
        </div>
        <div className="prose-editorial mt-5">
          <p>
            Ding is the fourth stem: Yin Fire. Wei is the eighth branch: the Goat, and an Earth branch. By the
            usual convention the year is named after the stem’s element, so 丁未 becomes the Year of the Fire
            Goat — the {year.cycleIndex + 1}th position in the sexagenary cycle. The branch element (Earth) is
            still part of the picture, which matters on the{" "}
            <Link href="/2027-lucky-colors#five-color">2027 lucky colors page</Link>: Fire is paired with red and
            Earth with yellow, so a literal five-color reading of the year gives both.
          </p>
          <p>
            None of this determines a person’s personality, fortune or health. It is a naming system for years,
            and the color link is a later, loosely applied correspondence.
          </p>
        </div>
      </section>

      {/* Color callout */}
      <section aria-labelledby="color-heading" className="mt-12 max-w-3xl">
        <div className="rounded-2xl border border-line bg-parchment/70 p-5 sm:p-6">
          <h2 id="color-heading" className="font-display text-2xl leading-snug text-ink">
            The colors attached to 2027 in the five-color system
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            Red (Fire) and yellow (Earth), plus a balancing ink black. This is the same palette shown on the
            annual guide, where you can read its method and source in full.
          </p>
          <ul className="mt-4 flex list-none flex-wrap gap-3 p-0">
            {fiveColorRecommendation.colors.map((color) => (
              <li key={color.hex} className="flex items-center gap-2 rounded-full border border-line bg-card py-1.5 pl-1.5 pr-3.5">
                <span
                  aria-hidden="true"
                  className="block h-7 w-7 rounded-full ring-1 ring-inset ring-ink/15"
                  style={{ backgroundColor: color.hex }}
                />
                <span className="text-sm font-semibold text-ink">{color.name}</span>
                <span className="font-mono text-xs text-ink-muted">{color.hex}</span>
              </li>
            ))}
          </ul>
          <Link href="/2027-lucky-colors#five-color" className="link-inline mt-4 inline-block text-sm">
            See the 2027 five-color palette and its method
          </Link>
        </div>
      </section>

      {/* The 12 animals */}
      <section className="mt-16" aria-labelledby="animals-heading">
        <div className="max-w-3xl">
          <h2 id="animals-heading" className="font-display text-3xl leading-tight text-ink">
            The 12 animals in 2027
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-soft">
            Each animal has its own guide: its fixed branch color in the five-color system, its place in 2027 and
            the stem–branch colors of every recent and upcoming year it governs. The badge shows each animal&rsquo;s
            position in the cycle. Looking for a specific year of birth? The{" "}
            <Link href="/lucky-colors-by-birth-year" className="link-inline">
              birth-year lookup
            </Link>{" "}
            lists every year from 1930 to 2035 with its pillar and colors.
          </p>
        </div>
        <ul className="mt-6 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {chineseAnimalPages.map((page) => (
            <li key={page.slug} className="h-full min-w-0">
              <AnimalCard page={page} />
            </li>
          ))}
        </ul>
      </section>

      {/* Nearby years */}
      <section className="mt-16 max-w-4xl" aria-labelledby="nearby-heading">
        <h2 id="nearby-heading" className="font-display text-3xl leading-tight text-ink">
          Zodiac years around 2027
        </h2>
        <p className="mt-3 text-base leading-relaxed text-ink-soft">
          Each row shows the Gregorian year in which the zodiac year begins, the Lunar New Year date, and the
          stem-branch name. Dates come from the Lunar New Year table used across this site.
        </p>
        <div
          role="region"
          aria-label="Zodiac years 2024 to 2031, scrollable horizontally"
          tabIndex={0}
          className="mt-5 overflow-x-auto rounded-2xl border border-line bg-card"
        >
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <caption className="sr-only">
              Chinese zodiac years from 2024 to 2031 with Lunar New Year start dates
            </caption>
            <thead>
              <tr className="text-xs uppercase tracking-[0.08em] text-ink-muted">
                <th scope="col" className="px-5 py-3 font-semibold">
                  Year begins
                </th>
                <th scope="col" className="px-5 py-3 font-semibold">
                  Lunar New Year
                </th>
                <th scope="col" className="px-5 py-3 font-semibold">
                  Animal
                </th>
                <th scope="col" className="px-5 py-3 font-semibold">
                  Stem–branch
                </th>
                <th scope="col" className="px-5 py-3 font-semibold">
                  Element
                </th>
              </tr>
            </thead>
            <tbody>
              {nearbyYears.map((item) => {
                const isCurrent = item.gregorianYear === 2027;
                return (
                  <tr
                    key={item.gregorianYear}
                    className={`border-t border-line ${isCurrent ? "bg-gold-wash/50" : ""}`}
                  >
                    <th scope="row" className="px-5 py-3 font-medium text-ink">
                      {item.gregorianYear}
                      {isCurrent ? <span className="ml-2 text-xs font-semibold text-gold">this guide</span> : null}
                    </th>
                    <td className="px-5 py-3 text-ink-soft">{formatLongDate(item.startDate)}</td>
                    <td className="px-5 py-3 text-ink-soft">{item.animal}</td>
                    <td className="px-5 py-3 text-ink-soft">
                      {item.hanziName} · {item.pinyinName}
                    </td>
                    <td className="px-5 py-3 text-ink-soft">{item.englishName}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* In the calculator */}
      <section className="mt-16 max-w-3xl" aria-labelledby="conversion-heading">
        <h2 id="conversion-heading" className="font-display text-3xl leading-tight text-ink">
          Using the Chinese zodiac in the calculator
        </h2>
        <div className="prose-editorial mt-4">
          <p>
            Converting a birth date to a Chinese zodiac animal means resolving which zodiac year that exact date
            falls in — including the days before Lunar New Year. The{" "}
            <Link href="/lucky-color-calculator">lucky color calculator</Link> does this with a Lunar New Year
            table covering 1900 to 2100, so a date before the new year belongs to the previous animal: in 2027,
            February 5 is still a Fire Horse while February 6 is a Fire Goat.
          </p>
          <p>
            The calculator then applies the five-color pairings described above: the stem’s element gives one
            color, the branch’s element another, and the theme you choose adds a third. It is a literal reading
            of the five-color system, not a BaZi chart, and it uses the lunar boundary — so for the few days
            between Li Chun and Lunar New Year in some years, a solar-term system may name a different animal.
            Every result card says so.
          </p>
        </div>
      </section>

      {/* No Li Chun */}
      <section className="mt-16 max-w-3xl" aria-labelledby="lichun-heading">
        <h2 id="lichun-heading" className="font-display text-3xl leading-tight text-ink">
          What about the “year without Li Chun” (无春年)?
        </h2>
        <div className="prose-editorial mt-4">
          <p>
            In 2027, Li Chun falls on February 4, two days before Lunar New Year on February 6. The next Li Chun,
            on February 4, 2028, falls after the 2028 Lunar New Year on January 26. So the Ding Wei lunar year
            contains no Li Chun at all — a pattern that occurs every few years because a lunar year is a little
            shorter than the solar year.
          </p>
          <p>
            Some folk custom describes such years as inauspicious for weddings. Astronomers quoted by Chinese
            media note that the pattern is ordinary calendar arithmetic and has nothing to do with fortune or
            marriage. We mention it because you will see it in search results, not because it should influence
            any decision.
          </p>
        </div>
      </section>

      <div className="mt-12 max-w-3xl">
        <EntertainmentDisclaimer />
      </div>

      <FAQSection items={chineseZodiacFaqs} heading="2027 Chinese zodiac questions" id="chinese-zodiac-faq" />

      <RelatedGuides
        heading="Related guides"
        items={[
          {
            href: "/2027-lucky-colors",
            label: "2027 Lucky Colors",
            description: "How the five-color system reads Ding Wei, with HEX codes, sources and caveats.",
          },
          {
            href: "/2027-lucky-colors-by-zodiac",
            label: "Colors by Zodiac Sign",
            description: "Editorial palettes for the 12 Western zodiac signs.",
          },
          {
            href: "/lucky-color-calculator",
            label: "Lucky Color Calculator",
            description: "Resolve a birth date to its Chinese zodiac year, or build a card from a theme or Western sign.",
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
            section: "Chinese zodiac calendar",
          }),
        ]}
      />
    </div>
  );
}
