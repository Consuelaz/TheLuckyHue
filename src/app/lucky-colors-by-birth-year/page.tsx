import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, type Crumb } from "@/components/breadcrumbs";
import { chineseAnimalPages, chineseAnimalPath } from "@/content/animal-pages";
import { EntertainmentDisclaimer } from "@/components/entertainment-disclaimer";
import { FAQSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { RelatedGuides } from "@/components/related-guides";
import {
  BIRTH_YEAR_RANGE,
  pillarBaseColors,
  pillarPagePath,
} from "@/content/birth-year-pages";
import { FIVE_ELEMENT_COLORS, FIVE_ELEMENT_PALETTE } from "@/content/five-elements";
import { REVIEWED_AT } from "@/content/recommendations";
import type { FaqItem } from "@/content/types";
import { isLightColor } from "@/lib/color";
import { formatLongDate } from "@/lib/dates";
import { listChineseZodiacYears, SEXAGENARY_PILLARS } from "@/lib/chinese-zodiac";
import { breadcrumbJsonLd, collectionPageJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

const PATH = "/lucky-colors-by-birth-year";
const TITLE = "Lucky Colors by Birth Year: 1930–2035 Lookup";
const DESCRIPTION =
  "Look up any birth year from 1930 to 2035: its Chinese zodiac animal, stem–branch pillar and five-element lucky colors, with a guide for each of the 60 pillars.";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  ogImage: "/og/lucky-colors-by-birth-year.png",
});

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Lucky Colors by Birth Year", path: PATH },
];

const birthYears = listChineseZodiacYears(BIRTH_YEAR_RANGE.from, BIRTH_YEAR_RANGE.to);

/** Animal name -> animal guide path, for linking each table row. */
const animalPathByName = new Map(
  chineseAnimalPages.map((page) => [page.name, chineseAnimalPath(page.slug)] as const),
);

/** Group the lookup rows by decade for readable scan-able sections. */
const decades: Array<{ decade: number; years: typeof birthYears }> = [];
for (const item of birthYears) {
  const decade = Math.floor(item.gregorianYear / 10) * 10;
  const group = decades[decades.length - 1];
  if (group && group.decade === decade) group.years.push(item);
  else decades.push({ decade, years: [item] });
}

const faqs: FaqItem[] = [
  {
    question: "How do I find my lucky color from my birth year?",
    answer:
      "Look up your birth year in the table above: it gives the zodiac animal, the stem–branch pillar and the two five-element colors. If you were born in January or early February, check the Lunar New Year date for your year of birth first — before it, you belong to the previous year's pillar. The lucky color calculator resolves the exact date for you.",
  },
  {
    question: "Why do years 60 apart have the same colors?",
    answer:
      "Each Chinese year pairs one of ten heavenly stems with one of twelve earthly branches. The pairing advances by one step a year and repeats every 60 years, so 1930 and 1990 are both Geng Wu, the Metal Horse — and share the same colors. The pillar page for each combination lists all of its years within the 1930–2035 window.",
  },
  {
    question: "What are the five element colors?",
    answer:
      "Wood is qing (a blue-green that covers both green and blue), Fire is vermilion, Earth is yellow, Metal is white and Water is black. This site uses Bamboo Qing #3F7A5E, Vermilion #BF3B2B, Loess Yellow #D4A13C, Rice White #EFE8DA and Ink Black #232120, following the traditional five-color (wuse) correspondences.",
  },
  {
    question: "Is a birth-year color a prediction?",
    answer:
      "No. The colors here are a literal reading of the five-element correspondences for the year pillar only. No BaZi chart, day pillar, hour pillar or luck cycle is calculated, and no color is claimed to change money, health, relationships or events.",
  },
];

export default function BirthYearHubPage() {
  return (
    <div className="container-page py-8 sm:py-12">
      <Breadcrumbs items={crumbs} />

      <header className="max-w-3xl">
        <p className="eyebrow">
          <span aria-hidden="true" className="h-px w-6 bg-gold-soft" />
          Birth-year lookup · {BIRTH_YEAR_RANGE.from}–{BIRTH_YEAR_RANGE.to} · Reviewed{" "}
          {formatLongDate(REVIEWED_AT)}
        </p>
        <h1 className="mt-3 font-display text-4xl leading-[1.1] text-ink sm:text-5xl">
          Lucky Colors by Birth Year
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
          A birth year gives you more than an animal: in the Chinese calendar it also carries one of ten heavenly
          stems and one of twelve earthly branches. Each pairing — a <strong className="font-semibold text-ink">pillar</strong>{" "}
          — has its own five-element color reading. Find your year below to get its animal, pillar and colors.
        </p>
      </header>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <section aria-labelledby="method-heading" className="card-surface p-5 sm:p-6">
          <h2 id="method-heading" className="font-display text-2xl leading-snug text-ink">
            How the lookup works
          </h2>
          <ul className="mt-3 list-none space-y-2.5 p-0 text-sm leading-relaxed text-ink-soft">
            <li className="flex gap-2.5">
              <span aria-hidden="true" className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rounded-full bg-gold-soft" />
              <span>
                The year pillar pairs a heavenly stem with an earthly branch; its stem and branch each carry one of
                the five phases, and each phase has a traditional color.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span aria-hidden="true" className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rounded-full bg-gold-soft" />
              <span>
                The pattern repeats every 60 years, so each pillar guide covers every year in the 1930–2035 window
                that shares it — usually two years, 60 apart.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span aria-hidden="true" className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rounded-full bg-gold-soft" />
              <span>
                Zodiac years start at Lunar New Year (between January 21 and February 20), not on January 1. The{" "}
                <Link href="/lucky-color-calculator" className="link-inline">
                  calculator
                </Link>{" "}
                resolves the exact boundary date.
              </span>
            </li>
          </ul>
        </section>

        <section aria-labelledby="colors-heading" className="rounded-2xl border border-line bg-parchment/70 p-5 sm:p-6">
          <h2 id="colors-heading" className="font-display text-2xl leading-snug text-ink">
            The five colors
          </h2>
          <ul className="mt-4 grid list-none gap-3 p-0 sm:grid-cols-2">
            {FIVE_ELEMENT_PALETTE.map((color) => {
              const element = (Object.keys(FIVE_ELEMENT_COLORS) as Array<keyof typeof FIVE_ELEMENT_COLORS>).find(
                (key) => FIVE_ELEMENT_COLORS[key].hex === color.hex,
              );
              return (
                <li key={color.hex} className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className={`block h-8 w-8 shrink-0 rounded-lg ${isLightColor(color.hex) ? "ring-1 ring-inset ring-ink/20" : "ring-1 ring-inset ring-ink/5"}`}
                    style={{ backgroundColor: color.hex }}
                  />
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-ink">
                      {element} · {color.name}
                    </span>
                    <span className="block font-mono text-xs text-ink-muted">{color.hex}</span>
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-ink-soft">
            A pillar&rsquo;s reading uses the stem&rsquo;s element and the branch&rsquo;s element; when both are the
            same, the pair collapses to one color. It is a traditional correspondence, not a forecast.
          </p>
        </section>
      </div>

      {/* Lookup table */}
      <section className="mt-14" aria-labelledby="table-heading">
        <div className="max-w-3xl">
          <h2 id="table-heading" className="font-display text-3xl leading-tight text-ink">
            Birth years {BIRTH_YEAR_RANGE.from}–{BIRTH_YEAR_RANGE.to}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-soft">
            {birthYears.length} years, grouped by decade. Every row links to the guide for its pillar, which
            explains the colors and gives the exact Lunar New Year dates for each birth year.
          </p>
        </div>

        <div
          role="region"
          aria-label={`Birth year lookup from ${BIRTH_YEAR_RANGE.from} to ${BIRTH_YEAR_RANGE.to}, scrollable horizontally`}
          tabIndex={0}
          className="relative mt-5 overflow-x-auto rounded-2xl border border-line bg-card"
        >
          <table className="w-full min-w-[56rem] border-collapse text-left text-sm">
            <caption className="border-b border-line px-5 py-3 text-left text-sm font-semibold text-ink">
              Birth years, zodiac animals, stem–branch pillars and five-element color pairs
            </caption>
            <thead>
              <tr className="text-xs uppercase tracking-[0.08em] text-ink-muted">
                <th scope="col" className="px-5 py-3 font-semibold">
                  Birth year
                </th>
                <th scope="col" className="px-5 py-3 font-semibold">
                  Animal
                </th>
                <th scope="col" className="px-5 py-3 font-semibold">
                  Stem–branch
                </th>
                <th scope="col" className="px-5 py-3 font-semibold">
                  Elements (stem / branch)
                </th>
                <th scope="col" className="px-5 py-3 font-semibold">
                  Five-color pair
                </th>
                <th scope="col" className="px-5 py-3 font-semibold">
                  Pillar guide
                </th>
              </tr>
            </thead>
            {decades.map((group) => (
              <tbody key={group.decade}>
                <tr className="border-t border-line bg-parchment/60">
                  <th
                    scope="colgroup"
                    colSpan={6}
                    className="px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-gold"
                  >
                    {group.decade}s
                  </th>
                </tr>
                {group.years.map((item) => {
                  const colors = pillarBaseColors(item);
                  return (
                    <tr key={item.gregorianYear} className="border-t border-line align-top">
                      <th scope="row" className="px-5 py-3 font-medium text-ink">
                        {item.gregorianYear}
                      </th>
                      <td className="px-5 py-3">
                        <Link
                          href={animalPathByName.get(item.animal) ?? "/2027-chinese-zodiac"}
                          className="text-ink-soft underline decoration-line underline-offset-2 transition-colors hover:text-ink hover:decoration-gold"
                        >
                          {item.animal}
                        </Link>
                      </td>
                      <td className="whitespace-nowrap px-5 py-3 text-ink-soft">
                        {item.hanziName} · {item.pinyinName}
                      </td>
                      <td className="whitespace-nowrap px-5 py-3 text-ink-soft">
                        {item.stem.element} / {item.branch.element}
                      </td>
                      <td className="px-5 py-3">
                        <ul className="flex list-none flex-wrap gap-x-3 gap-y-1.5 p-0">
                          {colors.map((color) => (
                            <li key={color.hex} className="flex items-center gap-1.5 whitespace-nowrap text-ink-soft">
                              <span
                                aria-hidden="true"
                                className="block h-3.5 w-3.5 shrink-0 rounded-full ring-1 ring-inset ring-ink/15"
                                style={{ backgroundColor: color.hex }}
                              />
                              {color.name}
                            </li>
                          ))}
                        </ul>
                      </td>
                      <td className="whitespace-nowrap px-5 py-3">
                        <Link href={pillarPagePath(item.slug)} className="link-inline text-sm">
                          {item.englishName}
                          <span className="sr-only"> guide for {item.gregorianYear}</span>
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            ))}
          </table>
        </div>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-soft">
          Born in January or early February? Your zodiac year may be the previous row. For example, February 5,
          2027 still belongs to the Fire Horse year; February 6 starts the Fire Goat year. Enter a full birth date
          in the{" "}
          <Link href="/lucky-color-calculator" className="link-inline">
            lucky color calculator
          </Link>{" "}
          to resolve it exactly.
        </p>
      </section>

      <div className="mt-12 max-w-3xl">
        <EntertainmentDisclaimer />
      </div>

      <FAQSection items={faqs} heading="Birth-year color questions" id="birth-year-faq" />

      <RelatedGuides
        heading="Related guides"
        items={[
          {
            href: "/2027-chinese-zodiac",
            label: "2027 Chinese Zodiac",
            description: "The Fire Goat year, the Li Chun versus Lunar New Year boundary, and the 12 animal guides.",
          },
          {
            href: "/2027-lucky-colors",
            label: "2027 Lucky Colors",
            description: "The five-color reading of Ding Wei and our editorial Quiet Ochre palette, with sources.",
          },
          {
            href: "/lucky-color-calculator",
            label: "Lucky Color Calculator",
            description: "Resolve a full birth date into its pillar and add a theme accent for a shareable card.",
          },
        ]}
      />

      <JsonLd
        data={[
          breadcrumbJsonLd(crumbs.map((crumb) => ({ name: crumb.name, path: crumb.path }))),
          collectionPageJsonLd({
            path: PATH,
            name: TITLE,
            description: DESCRIPTION,
            items: SEXAGENARY_PILLARS.map((pillar) => ({
              name: `${pillar.englishName} lucky colors`,
              path: pillarPagePath(pillar.slug),
            })),
          }),
        ]}
      />
    </div>
  );
}
