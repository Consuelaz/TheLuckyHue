import { describe, expect, it } from "vitest";
import { compareDates, parseIsoDate } from "./dates";
import {
  CHINESE_NEW_YEAR_DATES,
  HEAVENLY_STEMS,
  EARTHLY_BRANCHES,
  getChineseNewYear,
  getChineseZodiacYearForDate,
  getChineseZodiacYearInfo,
  listChineseZodiacYears,
  zodiacYear2027,
} from "./chinese-zodiac";

function isoDate(value: string) {
  const parsed = parseIsoDate(value);
  if (!parsed.ok) throw new Error(`Bad test date ${value}`);
  return parsed.date;
}

describe("Lunar New Year table", () => {
  const years = Object.keys(CHINESE_NEW_YEAR_DATES).map(Number).sort((a, b) => a - b);

  it("covers 2020 to 2035 without gaps", () => {
    expect(years[0]).toBe(2020);
    expect(years[years.length - 1]).toBe(2035);
    expect(years).toHaveLength(16);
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

  it("has the published 2027 date: Saturday, February 6, 2027", () => {
    expect(CHINESE_NEW_YEAR_DATES[2027]).toBe("2027-02-06");
    expect(CHINESE_NEW_YEAR_DATES[2028]).toBe("2028-01-26");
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
  });

  it("maps other known years correctly", () => {
    expect(getChineseZodiacYearInfo(2020)?.englishName).toBe("Metal Rat");
    expect(getChineseZodiacYearInfo(2024)?.englishName).toBe("Wood Dragon");
    expect(getChineseZodiacYearInfo(2024)?.hanziName).toBe("甲辰");
    expect(getChineseZodiacYearInfo(2025)?.englishName).toBe("Wood Snake");
    expect(getChineseZodiacYearInfo(2026)?.englishName).toBe("Fire Horse");
    expect(getChineseZodiacYearInfo(2026)?.hanziName).toBe("丙午");
  });

  it("returns null outside the documented table instead of guessing", () => {
    expect(getChineseZodiacYearForDate(isoDate("2019-06-01"))).toBeNull();
    expect(getChineseZodiacYearForDate(isoDate("2020-01-24"))).toBeNull(); // before CNY 2020, needs 2019 table
    expect(getChineseZodiacYearForDate(isoDate("2035-02-07"))).not.toBeNull();
    expect(getChineseZodiacYearForDate(isoDate("2035-02-08"))).toBeNull(); // needs CNY 2036
    expect(getChineseZodiacYearInfo(2035)).toBeNull();
    expect(getChineseZodiacYearInfo(2019)).toBeNull();
    expect(getChineseNewYear(2036)).toBeNull();
  });
});

describe("sexagenary cycle helpers", () => {
  it("has ten stems and twelve branches", () => {
    expect(HEAVENLY_STEMS).toHaveLength(10);
    expect(EARTHLY_BRANCHES).toHaveLength(12);
  });

  it("advances exactly one step per year across the table", () => {
    expect(getChineseZodiacYearInfo(2020)?.cycleIndex).toBe(36); // 1984 + 36 = 2020
    expect(getChineseZodiacYearInfo(2027)?.cycleIndex).toBe(43);
    expect(getChineseZodiacYearInfo(2034)?.cycleIndex).toBe(50);

    const years = listChineseZodiacYears(2020, 2034);
    for (let i = 1; i < years.length; i += 1) {
      expect(years[i]!.cycleIndex, `${years[i]!.gregorianYear}`).toBe(years[i - 1]!.cycleIndex + 1);
      expect(years[i]!.stem.hanzi).not.toBe(years[i - 1]!.stem.hanzi);
      expect(years[i]!.branch.hanzi).not.toBe(years[i - 1]!.branch.hanzi);
    }
  });

  it("lists consecutive years for lookup tables", () => {
    const list = listChineseZodiacYears(2024, 2031);
    expect(list).toHaveLength(8);
    expect(list[0]?.gregorianYear).toBe(2024);
    expect(list[list.length - 1]?.gregorianYear).toBe(2031);
    expect(list.every((item) => item.endDate <= item.nextStartDate)).toBe(true);
  });
});
