import {
  getPillarForGregorianYear,
  type ZodiacPillar,
} from "@/lib/chinese-zodiac";
import { FIVE_ELEMENT_COLORS } from "./five-elements";
import type { Color } from "./types";

/**
 * Helpers for the birth-year lookup hub and the 60 sexagenary pillar pages.
 *
 * A pillar repeats every 60 years, so a page describes a pillar (for example
 * Geng Wu, the Metal Horse) rather than a single Gregorian year. The years in
 * the lookup window below are derived from the 60-year cycle — never listed by
 * hand — and each page points to its animal guide and the calculator.
 */
export const BIRTH_YEAR_BASE_PATH = "/lucky-colors-by-birth-year";

/** Birth years covered by the lookup table and by every pillar page. */
export const BIRTH_YEAR_RANGE = { from: 1930, to: 2035 } as const;

/** Canonical page path (without trailing slash) for a pillar guide. */
export function pillarPagePath(slug: string): string {
  return `${BIRTH_YEAR_BASE_PATH}/${slug}`;
}

/** Static Open Graph card for a pillar guide. */
export function pillarOgImage(slug: string): string {
  return `/og/birth-year/${slug}.png`;
}

/** Gregorian years in which this pillar begins, inside a range. */
export function listPillarYearsInRange(
  pillar: ZodiacPillar,
  from: number = BIRTH_YEAR_RANGE.from,
  to: number = BIRTH_YEAR_RANGE.to,
): number[] {
  const years: number[] = [];
  for (let year = from; year <= to; year += 1) {
    if (getPillarForGregorianYear(year).cycleIndex === pillar.cycleIndex) {
      years.push(year);
    }
  }
  return years;
}

/** The pillar's five-color reading: stem color then branch color, deduplicated. */
export function pillarBaseColors(pillar: ZodiacPillar): Color[] {
  const colors = [
    FIVE_ELEMENT_COLORS[pillar.stem.element],
    FIVE_ELEMENT_COLORS[pillar.branch.element],
  ];
  const seen = new Set<string>();
  return colors.filter((color) => {
    if (seen.has(color.hex)) return false;
    seen.add(color.hex);
    return true;
  });
}

/** "Rice White", "Rice White and Vermilion", or "A, B and C". */
export function joinColorNames(colors: Color[]): string {
  const names = colors.map((color) => color.name);
  if (names.length <= 1) return names[0] ?? "";
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

function yearsLabel(years: number[]): string {
  if (years.length === 0) return "";
  if (years.length === 1) return `${years[0]}`;
  if (years.length === 2) return `${years[0]} and ${years[1]}`;
  return `${years.slice(0, -1).join(", ")} and ${years[years.length - 1]}`;
}

/** SEO title without the " | Lucky Colors" layout suffix. */
export function pillarMetaTitle(pillar: ZodiacPillar, years: number[]): string {
  return `${pillar.englishName} Lucky Colors: ${yearsLabel(years).replace(" and ", " & ")}`;
}

/** Meta description for a pillar page. */
export function pillarMetaDescription(pillar: ZodiacPillar, years: number[]): string {
  const colors = pillarBaseColors(pillar);
  return `${pillar.englishName} (${pillar.hanziName} ${pillar.pinyinName}) colors for ${yearsLabel(years)} births: ${joinColorNames(colors)} in the five-element system, with birth-year dates and calculator.`;
}

/** Heading for the pillar page, e.g. "Metal Horse Lucky Colors". */
export function pillarHeading(pillar: ZodiacPillar): string {
  return `${pillar.englishName} Lucky Colors`;
}
