import { describe, expect, it } from "vitest";
import { compareDates, parseIsoDate } from "./dates";
import {
  CHINESE_NEW_YEAR_DATES,
  CHINESE_ZODIAC_RANGE,
  EARTHLY_BRANCHES,
  HEAVENLY_STEMS,
  SEXAGENARY_PILLARS,
  getChineseNewYear,
  getChineseZodiacYearForDate,
  getChineseZodiacYearInfo,
  getPillarBySlug,
  getPillarForGregorianYear,
  isWithinChineseZodiacRange,
  listChineseZodiacYears,
  zodiacYear2027,
} from "./chinese-zodiac";

function isoDate(value: string) {
  const parsed = parseIsoDate(value);
  if (!parsed.ok) throw new Error(`Bad test date ${value}`);
  return parsed.date;
}

describe("Lunar New Year table (1900–2100)", () => {
  const years = Object.keys(CHINESE_NEW_YEAR_DATES).map(Number).sort((a, b) => a - b);

  it("covers 1900 to 2100 without gaps", () => {
    expect(years[0]).toBe(1900);
    expect(years[years.length - 1]).toBe(2100);
    expect(years).toHaveLength(201);
    for (let i = 0; i < years.length; i += 1) {
      expect(years[i], `year at index ${i}`).toBe(1900 + i);
    }
  });

  it("contains valid dates that fall between January 21 and February 20", () => {
    for (const year of years) {
      const parsed = parseIsoDate(CHINESE_NEW_YEAR_DATES[year]);
      expect(parsed.ok, `CNY ${year}`).toBe(true);
      if (!parsed.ok) continue;
      expect(parsed.date.year).toBe(year);
      expect([1, 2]).toContain(parsed.date.month);
      if (parsed.date.month === 1) expect(parsed.date.day).toBeGreaterThanOrEqual(21);
      if (parsed.date.month === 2) expect(parsed.date.day).toBeLessThanOrEqual(20);
    }
  });

  it("is strictly chronological", () => {
    for (let i = 1; i < years.length; i += 1) {
      const prev = isoDate(CHINESE_NEW_YEAR_DATES[years[i - 1]!]!);
      const next = isoDate(CHINESE_NEW_YEAR_DATES[years[i]!]!);
      expect(compareDates(prev, next), `${years[i - 1]} -> ${years[i]}`).toBeLessThan(0);
    }
  });

  it("matches published anchor dates across the range", () => {
    expect(CHINESE_NEW_YEAR_DATES[1900]).toBe("1900-01-31");
    expect(CHINESE_NEW_YEAR_DATES[1984]).toBe("1984-02-02");
    expect(CHINESE_NEW_YEAR_DATES[1990]).toBe("1990-01-27");
    expect(CHINESE_NEW_YEAR_DATES[2000]).toBe("2000-02-05");
    expect(CHINESE_NEW_YEAR_DATES[2024]).toBe("2024-02-10");
    expect(CHINESE_NEW_YEAR_DATES[2025]).toBe("2025-01-29");
    expect(CHINESE_NEW_YEAR_DATES[2026]).toBe("2026-02-17");
    expect(CHINESE_NEW_YEAR_DATES[2027]).toBe("2027-02-06");
    expect(CHINESE_NEW_YEAR_DATES[2028]).toBe("2028-01-26");
    expect(CHINESE_NEW_YEAR_DATES[2035]).toBe("2035-02-08");
    expect(CHINESE_NEW_YEAR_DATES[2100]).toBe("2100-02-09");
  });
});

describe("2027 = Ding Wei, the Fire Goat", () => {
  it("derives the correct stem, branch, animal and elements", () => {
    expect(zodiacYear2027.hanziName).toBe("丁未");
    expect(zodiacYear2027.pinyinName).toBe("Ding Wei");
    expect(zodiacYear2027.animal).toBe("Goat");
    expect(zodiacYear2027.element).toBe("Fire");
    expect(zodiacYear2027.polarity).toBe("Yin");
    expect(zodiacYear2027.branch.element).toBe("Earth");
    expect(zodiacYear2027.englishName).toBe("Fire Goat");
    expect(zodiacYear2027.cycleIndex).toBe(43);
    expect(zodiacYear2027.slug).toBe("ding-wei");
  });

  it("starts on 2027-02-06 and ends on 2028-01-25", () => {
    expect(zodiacYear2027.startDate).toBe("2027-02-06");
    expect(zodiacYear2027.nextStartDate).toBe("2028-01-26");
    expect(zodiacYear2027.endDate).toBe("2028-01-25");
  });

  it("is the same object returned by the lookup helpers", () => {
    expect(getChineseZodiacYearInfo(2027)).toEqual(zodiacYear2027);
    expect(getChineseZodiacYearForDate(isoDate("2027-02-06"))).toEqual(zodiacYear2027);
    expect(getChineseZodiacYearForDate(isoDate("2027-06-15"))).toEqual(zodiacYear2027);
    expect(getChineseZodiacYearForDate(isoDate("2028-01-25"))).toEqual(zodiacYear2027);
  });
});

describe("Lunar New Year boundary handling", () => {
  it("keeps early 2027 in the 2026 Fire Horse year", () => {
    for (const day of ["2027-01-01", "2027-01-31", "2027-02-04", "2027-02-05"]) {
      const result = getChineseZodiacYearForDate(isoDate(day));
      expect(result?.gregorianYear, day).toBe(2026);
      expect(result?.englishName, day).toBe("Fire Horse");
      expect(result?.hanziName, day).toBe("丙午");
    }
  });

  it("switches to the Goat exactly on 2027-02-06", () => {
    expect(getChineseZodiacYearForDate(isoDate("2027-02-05"))?.animal).toBe("Horse");
    expect(getChineseZodiacYearForDate(isoDate("2027-02-06"))?.animal).toBe("Goat");
  });

  it("switches to the 2028 Monkey on 2028-01-26", () => {
    const monkey = getChineseZodiacYearForDate(isoDate("2028-01-26"));
    expect(monkey?.gregorianYear).toBe(2028);
    expect(monkey?.animal).toBe("Monkey");
    expect(monkey?.hanziName).toBe("戊申");
    expect(monkey?.englishName).toBe("Earth Monkey");
  });

  it("handles the 2000 boundary where Li Chun precedes Lunar New Year", () => {
    const before = getChineseZodiacYearForDate(isoDate("2000-02-04"));
    expect(before?.gregorianYear).toBe(1999);
    expect(before?.englishName).toBe("Earth Rabbit");
    const after = getChineseZodiacYearForDate(isoDate("2000-02-05"));
    expect(after?.gregorianYear).toBe(2000);
    expect(after?.englishName).toBe("Metal Dragon");
    expect(after?.hanziName).toBe("庚辰");
  });

  it("maps other known years correctly", () => {
    expect(getChineseZodiacYearInfo(1984)?.hanziName).toBe("甲子");
    expect(getChineseZodiacYearInfo(1984)?.englishName).toBe("Wood Rat");
    expect(getChineseZodiacYearInfo(2020)?.englishName).toBe("Metal Rat");
    expect(getChineseZodiacYearInfo(2024)?.englishName).toBe("Wood Dragon");
    expect(getChineseZodiacYearInfo(2024)?.hanziName).toBe("甲辰");
    expect(getChineseZodiacYearInfo(2025)?.englishName).toBe("Wood Snake");
    expect(getChineseZodiacYearInfo(2026)?.englishName).toBe("Fire Horse");
    expect(getChineseZodiacYearInfo(2026)?.hanziName).toBe("丙午");
    expect(getChineseZodiacYearInfo(2099)?.hanziName).toBe("己未");
  });

  it("resolves the documented range and returns null outside it instead of guessing", () => {
    expect(CHINESE_ZODIAC_RANGE).toEqual({ earliestDate: "1900-01-31", latestDate: "2099-12-31" });

    expect(getChineseZodiacYearForDate(isoDate("1900-01-31"))?.gregorianYear).toBe(1900);
    expect(getChineseZodiacYearForDate(isoDate("1900-01-31"))?.englishName).toBe("Metal Rat");
    expect(getChineseZodiacYearForDate(isoDate("1900-01-30"))).toBeNull();

    expect(getChineseZodiacYearForDate(isoDate("2099-12-31"))?.gregorianYear).toBe(2099);
    expect(getChineseZodiacYearForDate(isoDate("2100-01-01"))).toBeNull();
    expect(getChineseZodiacYearForDate(isoDate("2100-02-09"))).toBeNull();
    expect(getChineseZodiacYearForDate({ year: 1899, month: 12, day: 31 })).toBeNull();

    expect(getChineseZodiacYearInfo(1899)).toBeNull();
    expect(getChineseZodiacYearInfo(2100)).toBeNull();
    expect(getChineseNewYear(1899)).toBeNull();
    expect(getChineseNewYear(2101)).toBeNull();

    expect(isWithinChineseZodiacRange(isoDate("1900-01-31"))).toBe(true);
    expect(isWithinChineseZodiacRange(isoDate("1900-01-30"))).toBe(false);
    expect(isWithinChineseZodiacRange(isoDate("2099-12-31"))).toBe(true);
    expect(isWithinChineseZodiacRange(isoDate("2100-01-01"))).toBe(false);
  });

  it("every day of a sample of years resolves to a consistent year", () => {
    for (const year of [1900, 1984, 2000, 2027, 2099]) {
      const start = Date.UTC(year, 0, 1);
      const end = Date.UTC(year + 1, 0, 1);
      for (let ts = start; ts < end; ts += 24 * 60 * 60 * 1000) {
        const parts = new Date(ts);
        const date = { year: parts.getUTCFullYear(), month: parts.getUTCMonth() + 1, day: parts.getUTCDate() };
        const info = getChineseZodiacYearForDate(date);
        if (!isWithinChineseZodiacRange(date)) {
          expect(info, JSON.stringify(date)).toBeNull();
        } else {
          expect(info, JSON.stringify(date)).not.toBeNull();
          expect([year - 1, year]).toContain(info?.gregorianYear);
        }
      }
    }
  });
});

describe("sexagenary cycle and pillars", () => {
  it("has ten stems, twelve branches and sixty pillars", () => {
    expect(HEAVENLY_STEMS).toHaveLength(10);
    expect(EARTHLY_BRANCHES).toHaveLength(12);
    expect(SEXAGENARY_PILLARS).toHaveLength(60);
    expect(SEXAGENARY_PILLARS[0]?.slug).toBe("jia-zi");
    expect(SEXAGENARY_PILLARS[0]?.cycleIndex).toBe(0);
    expect(SEXAGENARY_PILLARS[43]?.slug).toBe("ding-wei");
    expect(new Set(SEXAGENARY_PILLARS.map((p) => p.slug)).size).toBe(60);
  });

  it("repeats the same pillar every 60 years", () => {
    for (const year of [1900, 1967, 2027, 2044, 2087]) {
      const pillar = getPillarForGregorianYear(year);
      expect(pillar.hanziName, `${year}`).toBe(year === 2044 ? "甲子" : year === 1900 ? "庚子" : "丁未");
    }
    expect(getChineseZodiacYearInfo(1967)?.hanziName).toBe(getChineseZodiacYearInfo(2027)?.hanziName);
    expect(getChineseZodiacYearInfo(1984)?.hanziName).toBe("甲子");
    expect(getChineseZodiacYearInfo(2044)?.hanziName).toBe("甲子");
  });

  it("round-trips every pillar through its slug", () => {
    for (const pillar of SEXAGENARY_PILLARS) {
      expect(getPillarBySlug(pillar.slug)?.cycleIndex, pillar.slug).toBe(pillar.cycleIndex);
      expect(getPillarBySlug(pillar.slug.toUpperCase())?.cycleIndex, pillar.slug).toBe(pillar.cycleIndex);
    }
  });

  it("rejects unknown or impossible pillar slugs", () => {
    expect(getPillarBySlug("jia-chou")).toBeNull(); // Yang stem cannot pair with an even branch index
    expect(getPillarBySlug("yi-zi")).toBeNull();
    expect(getPillarBySlug("ding-wei-extra")).toBeNull();
    expect(getPillarBySlug("dragon")).toBeNull();
    expect(getPillarBySlug("")).toBeNull();
    expect(getPillarBySlug("jia-zi")).toEqual(SEXAGENARY_PILLARS[0]);
  });

  it("lists consecutive years for lookup tables", () => {
    const list = listChineseZodiacYears(2024, 2031);
    expect(list).toHaveLength(8);
    expect(list[0]?.gregorianYear).toBe(2024);
    expect(list[list.length - 1]?.gregorianYear).toBe(2031);
    expect(list.every((item) => item.endDate <= item.nextStartDate)).toBe(true);
  });
});
