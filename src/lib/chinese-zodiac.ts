import type { CalendarDate } from "./dates";
import { compareDates, fromUtcTimestamp, parseIsoDate, toUtcTimestamp } from "./dates";

/**
 * Chinese zodiac (sexagenary) year logic.
 *
 * Calendar source: Lunar New Year (CNY) dates follow the Hong Kong Observatory
 * Gregorian-Lunar conversion tables and the published CNY date list. The
 * stem/branch of a year is derived from the 60-year cycle that begins with
 * Jia-Zi in 1984 (and 4 CE), rather than hard-coded per year.
 *
 * Scope: the table below covers Lunar New Year dates for 2020–2035, which is
 * the range this site can resolve to a zodiac year without guessing.
 */
export const CHINESE_NEW_YEAR_DATES: Readonly<Record<number, string>> = {
  2020: "2020-01-25",
  2021: "2021-02-12",
  2022: "2022-02-01",
  2023: "2023-01-22",
  2024: "2024-02-10",
  2025: "2025-01-29",
  2026: "2026-02-17",
  2027: "2027-02-06",
  2028: "2028-01-26",
  2029: "2029-02-13",
  2030: "2030-02-03",
  2031: "2031-01-23",
  2032: "2032-02-11",
  2033: "2033-01-31",
  2034: "2034-02-19",
  2035: "2035-02-08",
};

const FIRST_TABLE_YEAR = 2020;
const LAST_TABLE_YEAR = 2035;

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

export type ChineseZodiacYear = {
  /** Gregorian year in which this zodiac year begins. */
  gregorianYear: number;
  /** 0-59 position in the sexagenary cycle. */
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
  /** First day of the zodiac year (Lunar New Year), inclusive, ISO date. */
  startDate: string;
  /** Last day of the zodiac year, inclusive, ISO date. */
  endDate: string;
  /** Lunar New Year of the following zodiac year. */
  nextStartDate: string;
};

const mod = (n: number, m: number): number => ((n % m) + m) % m;

export function getChineseNewYear(gregorianYear: number): CalendarDate | null {
  const iso = CHINESE_NEW_YEAR_DATES[gregorianYear];
  if (!iso) return null;
  const parsed = parseIsoDate(iso);
  return parsed.ok ? parsed.date : null;
}

/**
 * Stem/branch for a zodiac year, computed from the sexagenary cycle.
 * 1984 = Jia-Zi (index 0). 2027 = index 43 = Ding Wei.
 */
export function getChineseZodiacYearInfo(gregorianYear: number): ChineseZodiacYear | null {
  if (gregorianYear < FIRST_TABLE_YEAR || gregorianYear >= LAST_TABLE_YEAR) return null;
  const nextYear = gregorianYear + 1;
  const start = CHINESE_NEW_YEAR_DATES[gregorianYear];
  const nextStart = CHINESE_NEW_YEAR_DATES[nextYear];
  if (!start || !nextStart) return null;

  const cycleIndex = mod(gregorianYear - 1984, 60);
  const stem = HEAVENLY_STEMS[cycleIndex % 10]!;
  const branch = EARTHLY_BRANCHES[cycleIndex % 12]!;

  const nextStartDate = parseIsoDate(nextStart);
  if (!nextStartDate.ok) return null;
  const endDate = fromUtcTimestamp(toUtcTimestamp(nextStartDate.date) - 24 * 60 * 60 * 1000);

  return {
    gregorianYear,
    cycleIndex,
    stem,
    branch,
    animal: branch.animal,
    element: stem.element,
    polarity: stem.polarity,
    pinyinName: `${stem.pinyin} ${branch.pinyin}`,
    hanziName: `${stem.hanzi}${branch.hanzi}`,
    englishName: `${stem.element} ${branch.animal}`,
    startDate: start,
    endDate: `${endDate.year}-${String(endDate.month).padStart(2, "0")}-${String(endDate.day).padStart(2, "0")}`,
    nextStartDate: nextStart,
  };
}

export const CHINESE_ZODIAC_RANGE = {
  earliestDate: CHINESE_NEW_YEAR_DATES[FIRST_TABLE_YEAR]!,
  latestDate: "2035-02-07",
} as const;

/**
 * Resolves the zodiac year a calendar date falls in, using Lunar New Year as
 * the boundary. Returns null outside the documented 2020–2035 window so the
 * caller never receives a guess.
 */
export function getChineseZodiacYearForDate(date: CalendarDate): ChineseZodiacYear | null {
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
