import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AnimalCard } from "@/components/animal-card";
import { Breadcrumbs, type Crumb } from "@/components/breadcrumbs";
import { ColorPalette } from "@/components/color-palette";
import { EntertainmentDisclaimer } from "@/components/entertainment-disclaimer";
import { FAQSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { MethodologyNote } from "@/components/methodology-note";
import { RelatedGuides } from "@/components/related-guides";
import {
  CHINESE_ANIMAL_BASE_PATH,
  chineseAnimalOgImage,
  chineseAnimalPages,
  chineseAnimalPath,
  getChineseAnimalPage,
  type ChineseAnimalPageCopy,
} from "@/content/animal-pages";
import { FIVE_ELEMENT_COLORS } from "@/content/five-elements";
import { REVIEWED_AT } from "@/content/recommendations";
import { sources } from "@/content/sources";
import type { Color, FaqItem } from "@/content/types";
import { formatLongDate } from "@/lib/dates";
import {
  EARTHLY_BRANCHES,
  listChineseZodiacYearsForAnimal,
  zodiacYear2027,
  type ZodiacPillar,
} from "@/lib/chinese-zodiac";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

type Params = { animal: string };

/** Only the 12 generated animal slugs exist; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return chineseAnimalPages.map((page) => ({ animal: page.slug }));
}

function resolvePage(slug: string): ChineseAnimalPageCopy | null {
  return getChineseAnimalPage(slug) ?? null;
}

function dedupeColors(colors: Color[]): Color[] {
  const seen = new Set<string>();
  return colors.filter((color) => {
    if (seen.has(color.hex)) return false;
    seen.add(color.hex);
    return true;
  });
}

/** The two five-color colors of a stem-branch pillar (stem element first). */
function pillarColors(pillar: ZodiacPillar): Color[] {
  return dedupeColors([
    FIVE_ELEMENT_COLORS[pillar.stem.element],
    FIVE_ELEMENT_COLORS[pillar.branch.element],
  ]);
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { animal } = await params;
  const page = resolvePage(animal);
  if (!page) return {};

  return buildMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: chineseAnimalPath(page.slug),
    ogImage: chineseAnimalOgImage(page.slug),
    type: "article",
    publishedTime: REVIEWED_AT,
    modifiedTime: REVIEWED_AT,
  });
}

function buildFaqs(
  page: ChineseAnimalPageCopy,
  branch: (typeof EARTHLY_BRANCHES)[number],
  branchColor: Color,
  yearStemColor: Color,
): FaqItem[] {
  const isGoat = page.slug === "goat";

  const luckyColorAnswer = isGoat
    ? `In the five-color system the Goat's branch, Wei, is Earth and pairs with yellow (${branchColor.name} ${branchColor.hex}); the 2027 Ding stem adds Fire and red (${yearStemColor.name} ${yearStemColor.hex}). Read literally, the 2027 Fire Goat year is therefore red and yellow — a color correspondence, not a prediction.`
    : `The ${page.name}'s branch, ${branch.pinyin} (${branch.hanzi}), belongs to ${branch.element} and pairs with ${branchColor.name} (${branchColor.hex}). The red and yellow often shown for 2027 belong to the Fire Goat year, not to the ${page.name}; a ${page.name} birth year adds the color of its own heavenly stem.`;

  return [
    {
      question: `What is the lucky color for the ${page.name} in 2027?`,
      answer: luckyColorAnswer,
    },
    {
      question: `Why do ${page.name} colors depend on your birth year?`,
      answer: `Each zodiac year pairs an animal branch with one of ten heavenly stems, and the stems rotate through the five elements over the 60-year cycle — so one Rat year can be Wood, another Metal. A literal five-color reading uses both the stem's element and the branch's element, which is why the calculator asks for a date of birth. Dates before Lunar New Year count as the previous animal: February 5, 2027 is still a Fire Horse, while February 6 begins the Fire Goat year.`,
    },
    {
      question: "When does the 2027 Year of the Goat begin and end?",
      answer:
        "Lunar New Year is Saturday, February 6, 2027, and the zodiac year ends on January 25, 2028. Li Chun (start of spring) falls on February 4, 2027, so solar-term systems move the boundary two days earlier; this site uses Lunar New Year and says so on every result card.",
    },
    {
      question: `Is this a prediction for ${page.name} people in 2027?`,
      answer: `No. The colors are a literal reading of published five-color correspondences, offered for cultural exploration and styling. Nothing here forecasts money, health, relationships or events, and the year pillar is not a BaZi chart — no day pillar, hour pillar or luck cycle is calculated.`,
    },
  ];
}

export default async function ChineseAnimalPage({ params }: { params: Promise<Params> }) {
  const { animal } = await params;
  const page = resolvePage(animal);
  if (!page) notFound();

  const branch = EARTHLY_BRANCHES[page.order - 1];
  if (!branch) {
    throw new Error(`Animal "${page.slug}" has an out-of-range order (${page.order}).`);
  }

  const branchColor = FIVE_ELEMENT_COLORS[branch.element];
  const yearStemColor = FIVE_ELEMENT_COLORS[zodiacYear2027.stem.element];
  const yearBranchColor = FIVE_ELEMENT_COLORS[zodiacYear2027.branch.element];
  const palette = dedupeColors([branchColor, yearStemColor, yearBranchColor]);
  const years = listChineseZodiacYearsForAnimal(page.name, 1930, 2049);
  const isCurrentAnimalYear = page.name === zodiacYear2027.animal;

  const path = chineseAnimalPath(page.slug);
  const hubPath = CHINESE_ANIMAL_BASE_PATH;
  const faqs = buildFaqs(page, branch, branchColor, yearStemColor);

  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "2027 Chinese Zodiac", path: hubPath },
    { name: `${page.name} Lucky Colors`, path },
  ];

  return (
    <div className="container-page py-8 sm:py-12">
      <Breadcrumbs items={crumbs} />

      <header className="max-w-3xl">
        <p className="eyebrow">
          <span aria-hidden="true" className="h-px w-6 bg-gold-soft" />
          {page.order} of 12 · {branch.hanzi} {branch.pinyin} · {branch.element} branch · Reviewed{" "}
          {formatLongDate(REVIEWED_AT)}
        </p>
        <h1 className="mt-3 font-display text-4xl leading-[1.1] text-ink sm:text-5xl">
          {page.name} Lucky Colors for 2027
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">{page.lead}</p>
      </header>

      {/* Short answer */}
      <aside
        aria-label="Short answer"
        className="mt-8 max-w-3xl rounded-2xl border border-line border-l-4 border-l-gold bg-card p-5 sm:p-6"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-gold">Short answer</p>
        {isCurrentAnimalYear ? (
          <p className="mt-2 text-base leading-relaxed text-ink">
            2027 is Ding Wei, the Fire Goat year: the Fire stem pairs with{" "}
            <strong className="font-semibold">{yearStemColor.name}</strong>{" "}
            <span className="font-mono text-sm">{yearStemColor.hex}</span> and the Earth branch with{" "}
            <strong className="font-semibold">{branchColor.name}</strong>{" "}
            <span className="font-mono text-sm">{branchColor.hex}</span>.
          </p>
        ) : (
          <p className="mt-2 text-base leading-relaxed text-ink">
            The {page.name}&rsquo;s own branch color is{" "}
            <strong className="font-semibold">{branchColor.name}</strong>{" "}
            <span className="font-mono text-sm">{branchColor.hex}</span> ({branch.element}). 2027 is a Fire Goat
            year, so the red and yellow of the year belong to the Goat; a {page.name} birth year can add a
            different stem color.
          </p>
        )}
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
          <a href="#palette" className="link-inline">
            Jump to the palette
          </a>
          <a href="#years" className="link-inline">
            Jump to {page.name} years
          </a>
        </p>
      </aside>

      {/* Palette */}
      <section id="palette" aria-labelledby="palette-heading" className="mt-12 max-w-4xl scroll-mt-28">
        <div className="max-w-2xl">
          <h2 id="palette-heading" className="font-display text-3xl leading-tight text-ink">
            The {page.name} colors in the five-color system
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-soft">
            The swatches are the animal&rsquo;s fixed earthly-branch color plus the colors of the 2027 year — Fire
            from the stem and Earth from the branch — with any overlap shown once.
          </p>
        </div>
        <div className="mt-6">
          <ColorPalette colors={palette} columns={palette.length <= 2 ? 2 : 3} />
        </div>

        <div className="mt-6 max-w-3xl">
          <MethodologyNote
            provenance="traditional"
            title="How this reading works"
            reviewedAt={REVIEWED_AT}
            sourceName={sources.britannicaWuxing.label}
            sourceUrl={sources.britannicaWuxing.url}
            caveat="A literal reading of the five-color correspondences for the year pillar only — not a BaZi chart, not a flying-star chart, and not a prediction."
          >
            <p>
              Each earthly branch carries one of the five phases (wuxing), and each phase has a traditional color:
              Wood is qing (blue-green), Fire is vermilion, Earth is yellow, Metal is white and Water is black.
            </p>
            <p className="mt-2">
              The 2027 year pillar is {zodiacYear2027.hanziName} ({zodiacYear2027.pinyinName}):{" "}
              {zodiacYear2027.stem.hanzi} {zodiacYear2027.stem.pinyin} is {zodiacYear2027.polarity}{" "}
              {zodiacYear2027.stem.element}, and {zodiacYear2027.branch.hanzi} {zodiacYear2027.branch.pinyin} is{" "}
              {zodiacYear2027.branch.element} with the {zodiacYear2027.animal} as its animal. The {page.name}
              &rsquo;s own branch, {branch.pinyin}, belongs to {branch.element}.
            </p>
          </MethodologyNote>
        </div>
      </section>

      {/* About the animal */}
      <section className="mt-16 max-w-3xl" aria-labelledby="about-heading">
        <h2 id="about-heading" className="font-display text-3xl leading-tight text-ink">
          About the {page.name} in the Chinese zodiac
        </h2>
        <div className="prose-editorial mt-4">
          {page.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
          <p>
            The animal cycle and its element pairings are described in the{" "}
            <a
              href={sources.britannicaChineseZodiac.url}
              target="_blank"
              rel="noopener noreferrer"
              className="link-inline"
            >
              Britannica entry on the Chinese zodiac
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            ; the full calendar explanation lives on the{" "}
            <Link href="/2027-chinese-zodiac" className="link-inline">
              2027 Chinese zodiac guide
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Years table */}
      <section id="years" aria-labelledby="years-heading" className="mt-16 scroll-mt-28">
        <div className="max-w-3xl">
          <h2 id="years-heading" className="font-display text-3xl leading-tight text-ink">
            {page.name} years and the colors they carry
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-soft">
            Every {page.name} year shares branch {branch.hanzi} {branch.pinyin} and its {branch.element} color,
            but the heavenly stem changes from one occurrence to the next — that is why a {page.name} born in one
            year can carry a different second color from a {page.name} born twelve years later. The table lists
            every {page.name} year from 1930 to 2049 with the Lunar New Year that starts it.
          </p>
        </div>

        <div
          role="region"
          aria-label={`${page.name} years from 1930 to 2049 with stem-branch and colors, scrollable horizontally`}
          tabIndex={0}
          className="mt-5 overflow-x-auto rounded-2xl border border-line bg-card"
        >
          <table className="w-full min-w-[46rem] border-collapse text-left text-sm">
            <caption className="border-b border-line px-5 py-3 text-left text-sm font-semibold text-ink">
              {page.name} years, their stem–branch names and five-color pairs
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
                  Stem–branch
                </th>
                <th scope="col" className="px-5 py-3 font-semibold">
                  Year name
                </th>
                <th scope="col" className="px-5 py-3 font-semibold">
                  Five-color pair
                </th>
              </tr>
            </thead>
            <tbody>
              {years.map((item) => {
                const colors = pillarColors(item);
                const is2027 = item.gregorianYear === 2027;
                return (
                  <tr
                    key={item.gregorianYear}
                    className={`border-t border-line align-top ${is2027 ? "bg-gold-wash/50" : ""}`}
                  >
                    <th scope="row" className="px-5 py-3 font-medium text-ink">
                      {item.gregorianYear}
                      {is2027 ? <span className="ml-2 text-xs font-semibold text-gold">This year</span> : null}
                    </th>
                    <td className="px-5 py-3 text-ink-soft">{formatLongDate(item.startDate)}</td>
                    <td className="px-5 py-3 text-ink-soft">
                      {item.hanziName} · {item.pinyinName}
                    </td>
                    <td className="px-5 py-3 text-ink-soft">{item.englishName}</td>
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
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-soft">
          Lunar New Year dates come from the site&rsquo;s cross-checked 1900–2100 table, which follows the{" "}
          <a href={sources.hkoConversion.url} target="_blank" rel="noopener noreferrer" className="link-inline">
            Hong Kong Observatory conversion tables
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          . A date before Lunar New Year belongs to the previous animal: February 5, 2027 is still a Fire Horse,
          and February 6 begins the Fire Goat year. To resolve a specific birth date — including that boundary —
          use the{" "}
          <Link href="/lucky-color-calculator" className="link-inline">
            lucky color calculator
          </Link>
          , which applies the same rule in your browser.
        </p>
      </section>

      {/* All animals */}
      <section className="mt-16" aria-labelledby="all-animals-heading">
        <div className="max-w-2xl">
          <h2 id="all-animals-heading" className="font-display text-3xl leading-tight text-ink">
            The 12 Chinese zodiac animals
          </h2>
          <p className="mt-2 text-base leading-relaxed text-ink-soft">
            Each animal has its own guide with the fixed branch color, the years it governs and the five-color
            pairs that go with them.
          </p>
        </div>
        <ul className="mt-6 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {chineseAnimalPages.map((item) => (
            <li key={item.slug} className="h-full min-w-0">
              <AnimalCard page={item} />
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-12 max-w-3xl">
        <EntertainmentDisclaimer />
      </div>

      <FAQSection items={faqs} heading={`${page.name} color questions`} id={`${page.slug}-faq`} />

      <RelatedGuides
        heading="Related guides"
        items={[
          {
            href: hubPath,
            label: "2027 Chinese Zodiac",
            description: "The Fire Goat year, Lunar New Year dates and the Li Chun boundary explained.",
          },
          {
            href: "/2027-lucky-colors",
            label: "2027 Lucky Colors",
            description: "The five-color reading of Ding Wei and our editorial Quiet Ochre palette, with sources.",
          },
          {
            href: "/lucky-color-calculator",
            label: "Lucky Color Calculator",
            description: "Resolve any birth date to its zodiac year and get a shareable three-color card.",
          },
        ]}
      />

      <JsonLd
        data={[
          breadcrumbJsonLd(crumbs.map((crumb) => ({ name: crumb.name, path: crumb.path }))),
          articleJsonLd({
            path,
            headline: `${page.name} Lucky Colors for 2027`,
            description: page.metaDescription,
            datePublished: REVIEWED_AT,
            dateModified: REVIEWED_AT,
            section: "Chinese zodiac colors",
          }),
        ]}
      />
    </div>
  );
}
