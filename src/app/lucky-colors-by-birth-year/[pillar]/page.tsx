import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, type Crumb } from "@/components/breadcrumbs";
import { ColorPalette } from "@/components/color-palette";
import { EntertainmentDisclaimer } from "@/components/entertainment-disclaimer";
import { FAQSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { MethodologyNote } from "@/components/methodology-note";
import { RelatedGuides } from "@/components/related-guides";
import { chineseAnimalPath, getChineseAnimalPage } from "@/content/animal-pages";
import {
  BIRTH_YEAR_BASE_PATH,
  BIRTH_YEAR_RANGE,
  joinColorNames,
  listPillarYearsInRange,
  pillarBaseColors,
  pillarHeading,
  pillarMetaDescription,
  pillarMetaTitle,
  pillarOgImage,
  pillarPagePath,
} from "@/content/birth-year-pages";
import { REVIEWED_AT } from "@/content/recommendations";
import { sources } from "@/content/sources";
import type { FaqItem } from "@/content/types";
import { isLightColor } from "@/lib/color";
import { formatLongDate } from "@/lib/dates";
import {
  getChineseZodiacYearInfo,
  SEXAGENARY_PILLARS,
  type ZodiacPillar,
} from "@/lib/chinese-zodiac";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

type Params = { pillar: string };

/** Only the 60 sexagenary pillars exist; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return SEXAGENARY_PILLARS.map((pillar) => ({ pillar: pillar.slug }));
}

function resolvePillar(slug: string): ZodiacPillar | null {
  return SEXAGENARY_PILLARS.find((pillar) => pillar.slug === slug) ?? null;
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { pillar: slug } = await params;
  const pillar = resolvePillar(slug);
  if (!pillar) return {};
  const years = listPillarYearsInRange(pillar);

  return buildMetadata({
    title: pillarMetaTitle(pillar, years),
    description: pillarMetaDescription(pillar, years),
    path: pillarPagePath(pillar.slug),
    ogImage: pillarOgImage(pillar.slug),
    type: "article",
    publishedTime: REVIEWED_AT,
    modifiedTime: REVIEWED_AT,
  });
}

function joinWords(words: string[]): string {
  if (words.length <= 1) return words[0] ?? "";
  return `${words.slice(0, -1).join(", ")} and ${words[words.length - 1]}`;
}

export default async function PillarPage({ params }: { params: Promise<Params> }) {
  const { pillar: slug } = await params;
  const pillar = resolvePillar(slug);
  if (!pillar) notFound();

  const years = listPillarYearsInRange(pillar);
  if (years.length === 0) notFound();

  const yearInfos = years.map((year) => {
    const info = getChineseZodiacYearInfo(year);
    if (!info) throw new Error(`Missing zodiac year info for ${year}`);
    return info;
  });

  const colors = pillarBaseColors(pillar);
  const stemColor = colors[0]!;
  const branchColor = colors[1] ?? colors[0]!;
  const sameElement = pillar.stem.element === pillar.branch.element;
  const yearsLabel = joinWords(years.map(String));
  const spansLabel = joinWords(yearInfos.map((info) => `${formatLongDate(info.startDate)} to ${formatLongDate(info.endDate)}`));
  const firstYear = years[0]!;
  const lastYear = years[years.length - 1]!;
  const previousYear = firstYear - 60;
  const nextYear = lastYear + 60;
  const animalSlug = pillar.animal.toLowerCase();
  const animalPage = getChineseAnimalPage(animalSlug);
  const otherPillars = SEXAGENARY_PILLARS.filter(
    (item) => item.animal === pillar.animal && item.slug !== pillar.slug,
  );
  const path = pillarPagePath(pillar.slug);
  const animalPath = animalPage ? chineseAnimalPath(animalPage.slug) : BIRTH_YEAR_BASE_PATH;

  const colorsSentence =
    colors.length === 2
      ? `${stemColor.name} (${stemColor.hex}) with ${branchColor.name} (${branchColor.hex})`
      : `a single color, ${stemColor.name} (${stemColor.hex})`;

  const faqs: FaqItem[] = [
    {
      question: `What are the ${pillar.englishName} lucky colors?`,
      answer: sameElement
        ? `In the five-color system the ${pillar.englishName} pillar reads as a single color, ${stemColor.name} (${stemColor.hex}): the stem ${pillar.stem.pinyin} is ${pillar.polarity} ${pillar.stem.element} and the ${pillar.animal} branch ${pillar.branch.pinyin} also carries ${pillar.branch.element}. It is a traditional correspondence applied literally, not a forecast.`
        : `In the five-color system the ${pillar.englishName} pillar reads as ${stemColor.name} (${stemColor.hex}) from the ${pillar.stem.element} stem and ${branchColor.name} (${branchColor.hex}) from the ${pillar.branch.element} ${pillar.animal} branch. It is a traditional correspondence applied literally, not a forecast.`,
    },
    {
      question:
        years.length === 2
          ? `Why do ${years[0]} and ${years[1]} share the same colors?`
          : `When does the ${pillar.englishName} pillar recur?`,
      answer:
        years.length === 2
          ? `${years[1]} is exactly 60 years after ${years[0]}, and the stem–branch cycle repeats every 60 years, so both years carry the same ${pillar.hanziName} pillar and the same five-element colors. The next occurrence is ${nextYear}; the previous one was ${previousYear}.`
          : `The ${pillar.englishName} pillar is ${pillar.hanziName}, position ${pillar.cycleIndex + 1} in the 60-year cycle. Within this site's ${BIRTH_YEAR_RANGE.from}–${BIRTH_YEAR_RANGE.to} lookup it covers ${years[0]} only; the same pillar occurred in ${previousYear} and returns in ${nextYear}.`,
    },
    {
      question: `What birth years are ${pillar.englishName}?`,
      answer: `People born in the zodiac years beginning in ${yearsLabel} share the ${pillar.englishName} pillar. The exact spans are ${spansLabel} (each year starts at Lunar New Year). Births in January or early February before the Lunar New Year belong to the previous animal and pillar.`,
    },
    {
      question: `How does the calculator use the ${pillar.englishName} pillar?`,
      answer: `Enter a birth date in Chinese zodiac mode (or open the pre-filled ${pillar.englishName} card) and the calculator returns this pillar's element colors plus the accent of a theme you choose. The share link carries only the pillar id and theme — never a birth date — and a pillar repeats every 60 years, so on its own it does not identify a birth year.`,
    },
    {
      question: `Is the ${pillar.englishName} color a prediction?`,
      answer: `No. The reading applies published five-color correspondences to the year pillar only. It is not a BaZi chart — no day pillar, hour pillar or luck cycle is calculated — and no color is claimed to bring wealth, health, love or luck.`,
    },
  ];

  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Lucky Colors by Birth Year", path: BIRTH_YEAR_BASE_PATH },
    { name: `${pillar.englishName}`, path },
  ];

  return (
    <div className="container-page py-8 sm:py-12">
      <Breadcrumbs items={crumbs} />

      <header className="max-w-3xl">
        <p className="eyebrow">
          <span aria-hidden="true" className="h-px w-6 bg-gold-soft" />
          Year pillar · {pillar.hanziName} {pillar.pinyinName} · {pillar.polarity} {pillar.stem.element} over{" "}
          {pillar.branch.element} · Reviewed {formatLongDate(REVIEWED_AT)}
        </p>
        <h1 className="mt-3 font-display text-4xl leading-[1.1] text-ink sm:text-5xl">
          {pillarHeading(pillar)}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
          The {pillar.englishName} is one of the 60 year pillars of the Chinese calendar: {pillar.stem.hanzi}{" "}
          {pillar.stem.pinyin} ({pillar.polarity} {pillar.stem.element}) over the {pillar.animal} branch{" "}
          {pillar.branch.hanzi} {pillar.branch.pinyin} ({pillar.branch.element}). People born in the{" "}
          {pillar.englishName} years — {yearsLabel} in this site&rsquo;s birth-year lookup — share the pillar, and
          its literal five-color reading is {colorsSentence}.
        </p>
      </header>

      {/* Short answer */}
      <aside
        aria-label="Short answer"
        className="mt-8 max-w-3xl rounded-2xl border border-line border-l-4 border-l-gold bg-card p-5 sm:p-6"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-gold">Short answer</p>
        <p className="mt-2 text-base leading-relaxed text-ink">
          {colors.length === 2 ? (
            <>
              The {pillar.englishName} pairing is <strong className="font-semibold">{stemColor.name}</strong>{" "}
              <span className="font-mono text-sm">{stemColor.hex}</span> from the {pillar.stem.element} stem and{" "}
              <strong className="font-semibold">{branchColor.name}</strong>{" "}
              <span className="font-mono text-sm">{branchColor.hex}</span> from the {pillar.branch.element}{" "}
              {pillar.animal} branch.
            </>
          ) : (
            <>
              The {pillar.englishName} reading is a single color,{" "}
              <strong className="font-semibold">{stemColor.name}</strong>{" "}
              <span className="font-mono text-sm">{stemColor.hex}</span>, because the stem and branch both carry{" "}
              {pillar.stem.element}.
            </>
          )}
        </p>
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
          <a href="#palette" className="link-inline">
            Jump to the palette
          </a>
          <a href="#years" className="link-inline">
            Jump to birth-year dates
          </a>
        </p>
      </aside>

      {/* How the pillar is built */}
      <section className="mt-12 max-w-3xl" aria-labelledby="pillar-heading">
        <h2 id="pillar-heading" className="font-display text-3xl leading-tight text-ink">
          How {pillar.hanziName} becomes &ldquo;{pillar.englishName}&rdquo;
        </h2>
        <div className="prose-editorial mt-4">
          <p>
            Each Chinese year pairs one of ten <strong>heavenly stems</strong> with one of twelve{" "}
            <strong>earthly branches</strong>. The stems carry a polarity and one of the five phases; the branches
            carry the twelve animals and a phase of their own. The pairing advances by one step each year, giving a
            60-year cycle, and {pillar.englishName} is position {pillar.cycleIndex + 1} in that cycle. By the usual
            convention the year takes its name from the stem&rsquo;s element.
          </p>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {[
            {
              term: "Heavenly stem",
              detail: `${pillar.stem.hanzi} ${pillar.stem.pinyin}`,
              sub: `${pillar.polarity} ${pillar.stem.element}`,
            },
            {
              term: "Earthly branch",
              detail: `${pillar.branch.hanzi} ${pillar.branch.pinyin}`,
              sub: `${pillar.animal} · ${pillar.branch.element}`,
            },
            {
              term: "Year pillar",
              detail: pillar.hanziName,
              sub: `${pillar.pinyinName} · ${pillar.englishName}`,
            },
          ].map((item) => (
            <div key={item.term} className="card-surface p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold">{item.term}</p>
              <p className="mt-2 font-display text-2xl leading-snug text-ink">{item.detail}</p>
              <p className="mt-1 text-sm text-ink-soft">{item.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Palette */}
      <section id="palette" aria-labelledby="palette-heading" className="mt-16 max-w-4xl scroll-mt-28">
        <div className="max-w-2xl">
          <h2 id="palette-heading" className="font-display text-3xl leading-tight text-ink">
            The {pillar.englishName} colors in the five-color system
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-soft">
            {colors.length === 2
              ? "The stem contributes the color of its phase and the branch the color of its phase. These are the traditional wuxing correspondences, applied literally to the year pillar; where the two agree, the duplicate is shown once."
              : "Here the stem and the branch carry the same phase, so the two-element reading collapses to one color. The calculator still adds a theme accent of your choice."}
          </p>
        </div>
        <div className="mt-6">
          <ColorPalette colors={colors} columns={2} />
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
              {pillar.stem.hanzi} {pillar.stem.pinyin} is {pillar.polarity} {pillar.stem.element}; {pillar.branch.hanzi}{" "}
              {pillar.branch.pinyin} is the {pillar.animal} branch and belongs to {pillar.branch.element}. In the
              five-color system Wood is qing (a blue-green), Fire vermilion, Earth yellow, Metal white and Water
              black.
            </p>
            <p className="mt-2">
              {sameElement
                ? `Because both phases are ${pillar.stem.element}, the stem and the branch point to the same color, ${stemColor.name} (${stemColor.hex}).`
                : `The stem gives ${stemColor.name} (${stemColor.hex}) and the branch gives ${branchColor.name} (${branchColor.hex}).`}{" "}
              The reading stops at the year pillar: no day pillar, hour pillar or luck cycle is calculated.
            </p>
          </MethodologyNote>
        </div>
      </section>

      {/* Birth years */}
      <section id="years" aria-labelledby="years-heading" className="mt-16 max-w-4xl scroll-mt-28">
        <div className="max-w-3xl">
          <h2 id="years-heading" className="font-display text-3xl leading-tight text-ink">
            Birth years for the {pillar.englishName}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-soft">
            A pillar returns every 60 years. Within this site&rsquo;s {BIRTH_YEAR_RANGE.from}–
            {BIRTH_YEAR_RANGE.to} birth-year lookup, the {pillar.englishName} pillar starts the zodiac years
            below. Each begins at Lunar New Year rather than January 1, so the dates give the exact span for a birth
            in that year.
          </p>
        </div>

        <div
          role="region"
          aria-label={`${pillar.englishName} birth years and their Lunar New Year spans`}
          tabIndex={0}
          className="mt-5 overflow-x-auto rounded-2xl border border-line bg-card"
        >
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <caption className="border-b border-line px-5 py-3 text-left text-sm font-semibold text-ink">
              {pillar.englishName} ({pillar.hanziName}) birth-year spans
            </caption>
            <thead>
              <tr className="text-xs uppercase tracking-[0.08em] text-ink-muted">
                <th scope="col" className="px-5 py-3 font-semibold">
                  Zodiac year
                </th>
                <th scope="col" className="px-5 py-3 font-semibold">
                  First day (Lunar New Year)
                </th>
                <th scope="col" className="px-5 py-3 font-semibold">
                  Last day
                </th>
              </tr>
            </thead>
            <tbody>
              {yearInfos.map((info) => (
                <tr key={info.gregorianYear} className="border-t border-line">
                  <th scope="row" className="px-5 py-3 font-medium text-ink">
                    {info.gregorianYear}
                  </th>
                  <td className="px-5 py-3 text-ink-soft">{formatLongDate(info.startDate)}</td>
                  <td className="px-5 py-3 text-ink-soft">{formatLongDate(info.endDate)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 max-w-3xl space-y-3 text-sm leading-relaxed text-ink-soft">
          <p>
            Born in January or early February? A birth date before the first day listed above belongs to the
            previous animal and pillar — for example, February 5, 2027 is still a Fire Horse while February 6
            starts the Fire Goat year. The{" "}
            <Link href="/lucky-color-calculator" className="link-inline">
              lucky color calculator
            </Link>{" "}
            checks the boundary for you.
          </p>
          <p>
            Outside this lookup window, the same pillar occurred in {previousYear} and returns in {nextYear}; the
            pattern repeats every 60 years.
          </p>
        </div>

        <div className="mt-6 flex max-w-3xl flex-col gap-4 rounded-2xl border border-line bg-parchment/70 p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-sm leading-relaxed text-ink-soft">
            Want the three-color card? The calculator lists this pillar&rsquo;s element colors and adds the accent
            of a theme you pick — Calm is preselected in the link.
          </p>
          <Link
            href={`/lucky-color-calculator/?tradition=chinese&pillar=${pillar.slug}&theme=calm`}
            className="btn-primary w-fit shrink-0"
          >
            Open {pillar.englishName} in the calculator
          </Link>
        </div>
      </section>

      {/* Other pillars of the same animal */}
      <section className="mt-16" aria-labelledby="other-pillars-heading">
        <div className="max-w-3xl">
          <h2 id="other-pillars-heading" className="font-display text-3xl leading-tight text-ink">
            Other {pillar.animal} pillars
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-soft">
            In the 60-year cycle the {pillar.animal} appears once with each of the five phases. The other four{" "}
            {pillar.animal} pillars pair the same branch with a different stem:
          </p>
        </div>
        <ul className="mt-6 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {otherPillars.map((item) => {
            const itemColors = pillarBaseColors(item);
            return (
              <li key={item.slug} className="h-full min-w-0">
                <Link
                  href={pillarPagePath(item.slug)}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-card p-4 transition-colors hover:border-gold-soft hover:bg-white"
                >
                  <span className="font-display text-xl leading-tight text-ink">{item.englishName}</span>
                  <span className="mt-0.5 text-xs text-ink-muted">
                    {item.hanziName} · {item.pinyinName}
                  </span>
                  <span className="mt-3 flex items-center gap-2">
                    {itemColors.map((color) => (
                      <span
                        key={color.hex}
                        aria-hidden="true"
                        className={`block h-7 w-7 rounded-lg ${isLightColor(color.hex) ? "ring-1 ring-inset ring-ink/20" : "ring-1 ring-inset ring-ink/5"}`}
                        style={{ backgroundColor: color.hex }}
                      />
                    ))}
                    <span className="text-xs leading-snug text-ink-soft">{joinColorNames(itemColors)}</span>
                  </span>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-gold">
                    Read the guide
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                      →
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        {animalPage ? (
          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-ink-soft">
            Looking for the animal rather than the pillar? Read{" "}
            <Link href={animalPath} className="link-inline">
              {pillar.animal} colors in 2027
            </Link>{" "}
            for the fixed branch color, the 2027 Goat year and every {pillar.animal} year since 1930.
          </p>
        ) : null}
      </section>

      <div className="mt-12 max-w-3xl">
        <EntertainmentDisclaimer />
      </div>

      <FAQSection items={faqs} heading={`${pillar.englishName} color questions`} id={`${pillar.slug}-faq`} />

      <RelatedGuides
        heading="Related guides"
        items={[
          {
            href: BIRTH_YEAR_BASE_PATH,
            label: "Lucky Colors by Birth Year",
            description: `The full ${BIRTH_YEAR_RANGE.from}–${BIRTH_YEAR_RANGE.to} lookup table with all 60 year pillars.`,
          },
          {
            href: animalPath,
            label: `${pillar.animal} Colors in 2027`,
            description: `The ${pillar.animal} branch color, its animal years and the 2027 Fire Goat context.`,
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
          articleJsonLd({
            path,
            headline: pillarHeading(pillar),
            description: pillarMetaDescription(pillar, years),
            datePublished: REVIEWED_AT,
            dateModified: REVIEWED_AT,
            section: "Chinese zodiac year pillars",
          }),
        ]}
      />
    </div>
  );
}
