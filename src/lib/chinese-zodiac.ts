import type { CalendarDate } from "./dates";
import { compareDates, fromUtcTimestamp, parseIsoDate, toUtcTimestamp } from "./dates";
import { CHINESE_NEW_YEAR_DATES } from "./chinese-new-year-dates";

export { CHINESE_NEW_YEAR_DATES };

/**
 * Chinese zodiac (sexagenary) year logic.
 *
 * Calendar source: Lunar New Year dates live in `chinese-new-year-dates.ts`
 * (1900–2100), cross-checked between two independent lunisolar implementations
 * and constrained to the published January 21 – February 20 window. The
 * stem/branch of a year is derived from the 60-year cycle that begins with
 * Jia-Zi in 1984 (and 4 CE), never hard-coded per year.
 *
 * Boundary convention: a zodiac year begins at Lunar New Year. Solar-term
 * systems (Li Chun) can start a few days earlier in years where the new moon
 * follows the start of spring; the site states that caveat wherever the
 * difference matters.
 */
const FIRST_TABLE_YEAR = 1900;
const LAST_TABLE_YEAR = 2100;

export type ElementName = "Wood" | "Fire" | "Earth" | "Metal" | "Water";
export type Polarity = "Yang" | "Yin";

type Stem = { pinyin: string; hanzi: string; element: ElementName; polarity: Polarity };
type Branch = { pinyin: string; hanzi: string; animal: string; element: ElementName };

export const HEAVENLY_STEMS: readonly Stem[] = [
  { pinyin: "Jia", hanzi: "甲", element: "Wood", polarity: "Yang" },
  { pinyin: "Yi", hanzi: "乙", element: "Wood", polarity: "Yin" },
  { pinyin: "Bing", hanzi: "丙", element: "Fire", polarity: "Yang" },
  { pinyin: "Ding", hanzi: "丁", element: "Fire", polarity: "Yin" },
  { pinyin: "Wu", hanzi: "戊", element: "Earth", polarity: "Yang" },
  { pinyin: "Ji", hanzi: "己", element: "Earth", polarity: "Yin" },
  { pinyin: "Geng", hanzi: "庚", element: "Metal", polarity: "Yang" },
  { pinyin: "Xin", hanzi: "辛", element: "Metal", polarity: "Yin" },
  { pinyin: "Ren", hanzi: "壬", element: "Water", polarity: "Yang" },
  { pinyin: "Gui", hanzi: "癸", element: "Water", polarity: "Yin" },
];

export const EARTHLY_BRANCHES: readonly Branch[] = [
  { pinyin: "Zi", hanzi: "子", animal: "Rat", element: "Water" },
  { pinyin: "Chou", hanzi: "丑", animal: "Ox", element: "Earth" },
  { pinyin: "Yin", hanzi: "寅", animal: "Tiger", element: "Wood" },
  { pinyin: "Mao", hanzi: "卯", animal: "Rabbit", element: "Wood" },
  { pinyin: "Chen", hanzi: "辰", animal: "Dragon", element: "Earth" },
  { pinyin: "Si", hanzi: "巳", animal: "Snake", element: "Fire" },
  { pinyin: "Wu", hanzi: "午", animal: "Horse", element: "Fire" },
  { pinyin: "Wei", hanzi: "未", animal: "Goat", element: "Earth" },
  { pinyin: "Shen", hanzi: "申", animal: "Monkey", element: "Metal" },
  { pinyin: "You", hanzi: "酉", animal: "Rooster", element: "Metal" },
  { pinyin: "Xu", hanzi: "戌", animal: "Dog", element: "Earth" },
  { pinyin: "Hai", hanzi: "亥", animal: "Pig", element: "Water" },
];

/** One of the 60 stem-branch pairs. */
export type ZodiacPillar = {
  /** 0-59 position in the sexagenary cycle (0 = Jia-Zi). */
  cycleIndex: number;
  stem: Stem;
  branch: Branch;
  animal: string;
  /** Element of the heavenly stem (the "Fire" in "Fire Goat"). */
  element: ElementName;
  polarity: Polarity;
  pinyinName: string;
  hanziName: string;
  englishName: string;
  /** URL-safe id such as "ding-wei"; repeats every 60 years. */
  slug: string;
};

export type ChineseZodiacYear = ZodiacPillar & {
  /** Gregorian year in which this zodiac year begins. */
  gregorianYear: number;
  /** First day of the zodiac year (Lunar New Year), inclusive, ISO date. */
  startDate: string;
  /** Last day of the zodiac year, inclusive, ISO date. */
  endDate: string;
  /** Lunar New Year of the following zodiac year. */
  nextStartDate: string;
};

const mod = (n: number, m: number): number => ((n % m) + m) % m;

function buildPillar(cycleIndex: number): ZodiacPillar {
  const index = mod(cycleIndex, 60);
  const stem = HEAVENLY_STEMS[index % 10]!;
  const branch = EARTHLY_BRANCHES[index % 12]!;
  return {
    cycleIndex: index,
    stem,
    branch,
    animal: branch.animal,
    element: stem.element,
    polarity: stem.polarity,
    pinyinName: `${stem.pinyin} ${branch.pinyin}`,
    hanziName: `${stem.hanzi}${branch.hanzi}`,
    englishName: `${stem.element} ${branch.animal}`,
    slug: `${stem.pinyin.toLowerCase()}-${branch.pinyin.toLowerCase()}`,
  };
}

/** All 60 pillars of the sexagenary cycle, starting with Jia-Zi. */
export const SEXAGENARY_PILLARS: readonly ZodiacPillar[] = Array.from({ length: 60 }, (_, i) =>
  buildPillar(i),
);

/**
 * Resolves a share-link pillar id such as "ding-wei" or "geng-wu".
 * Rejects unknown names and pairs that do not exist in the 60-year cycle
 * (for example "jia-chou": a Yang stem never pairs with an even branch).
 */
export function getPillarBySlug(slug: string): ZodiacPillar | null {
  const match = /^([a-z]+)-([a-z]+)$/.exec(slug.trim().toLowerCase());
  if (!match) return null;
  const stemName = match[1];
  const branchName = match[2];
  const stemIndex = HEAVENLY_STEMS.findIndex((s) => s.pinyin.toLowerCase() === stemName);
  const branchIndex = EARTHLY_BRANCHES.findIndex((b) => b.pinyin.toLowerCase() === branchName);
  if (stemIndex === -1 || branchIndex === -1) return null;
  if (stemIndex % 2 !== branchIndex % 2) return null;
  return SEXAGENARY_PILLARS.find((p) => p.cycleIndex % 10 === stemIndex && p.cycleIndex % 12 === branchIndex) ?? null;
}

/** Pillar for any Gregorian year (the zodiac year that starts in that year). */
export function getPillarForGregorianYear(gregorianYear: number): ZodiacPillar {
  return buildPillar(gregorianYear - 1984);
}

export function getChineseNewYear(gregorianYear: number): CalendarDate | null {
  const iso = CHINESE_NEW_YEAR_DATES[gregorianYear];
  if (!iso) return null;
  const parsed = parseIsoDate(iso);
  return parsed.ok ? parsed.date : null;
}

/**
 * Stem/branch plus Lunar New Year boundaries for a zodiac year.
 * Supported for Gregorian years 1900–2099 (each needs its own and the next
 * year's Lunar New Year date).
 */
export function getChineseZodiacYearInfo(gregorianYear: number): ChineseZodiacYear | null {
  if (gregorianYear < FIRST_TABLE_YEAR || gregorianYear >= LAST_TABLE_YEAR) return null;
  const nextYear = gregorianYear + 1;
  const start = CHINESE_NEW_YEAR_DATES[gregorianYear];
  const nextStart = CHINESE_NEW_YEAR_DATES[nextYear];
  if (!start || !nextStart) return null;

  const nextStartDate = parseIsoDate(nextStart);
  if (!nextStartDate.ok) return null;
  const endDate = fromUtcTimestamp(toUtcTimestamp(nextStartDate.date) - 24 * 60 * 60 * 1000);

  return {
    ...getPillarForGregorianYear(gregorianYear),
    gregorianYear,
    startDate: start,
    endDate: `${endDate.year}-${String(endDate.month).padStart(2, "0")}-${String(endDate.day).padStart(2, "0")}`,
    nextStartDate: nextStart,
  };
}

/** Birth dates the converter can resolve, inclusive. */
export const CHINESE_ZODIAC_RANGE = {
  earliestDate: "1900-01-31",
  latestDate: "2099-12-31",
} as const;

export function isWithinChineseZodiacRange(date: CalendarDate): boolean {
  if (date.year < FIRST_TABLE_YEAR || date.year > LAST_TABLE_YEAR - 1) return false;
  const earliest = parseIsoDate(CHINESE_ZODIAC_RANGE.earliestDate);
  return earliest.ok && compareDates(date, earliest.date) >= 0;
}

/**
 * Resolves the zodiac year a calendar date falls in, using Lunar New Year as
 * the boundary. Returns null outside 1900-01-31 … 2099-12-31 so the caller
 * never receives a guess.
 */
export function getChineseZodiacYearForDate(date: CalendarDate): ChineseZodiacYear | null {
  if (!isWithinChineseZodiacRange(date)) return null;
  const cnyThisYear = getChineseNewYear(date.year);
  if (!cnyThisYear) return null;
  const beforeNewYear = compareDates(date, cnyThisYear) < 0;
  if (beforeNewYear) {
    return getChineseZodiacYearInfo(date.year - 1);
  }
  return getChineseZodiacYearInfo(date.year);
}

/** The 2027 zodiac year, with a single accessor so pages share one object. */
export const zodiacYear2027: ChineseZodiacYear = (() => {
  const info = getChineseZodiacYearInfo(2027);
  if (!info) throw new Error("2027 is missing from the Lunar New Year table.");
  return info;
})();

/** Consecutive zodiac years starting at `from`, for lookup tables. */
export function listChineseZodiacYears(from: number, to: number): ChineseZodiacYear[] {
  const years: ChineseZodiacYear[] = [];
  for (let year = from; year <= to; year += 1) {
    const info = getChineseZodiacYearInfo(year);
    if (info) years.push(info);
  }
  return years;
}

/** Zodiac years belonging to one animal within an inclusive Gregorian range. */
export function listChineseZodiacYearsForAnimal(
  animal: string,
  fromYear: number,
  toYear: number,
): ChineseZodiacYear[] {
  return listChineseZodiacYears(fromYear, toYear).filter((year) => year.animal === animal);
}
