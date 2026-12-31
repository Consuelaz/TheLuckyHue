import { describe, expect, it } from "vitest";
import {
  compareDates,
  daysInMonth,
  formatLongDate,
  formatShortDate,
  isLeapYear,
  isValidCalendarDate,
  parseIsoDate,
} from "./dates";

describe("isLeapYear", () => {
  it("handles the divisible-by-4, 100 and 400 rules", () => {
    expect(isLeapYear(2024)).toBe(true);
    expect(isLeapYear(2028)).toBe(true);
    expect(isLeapYear(2027)).toBe(false);
    expect(isLeapYear(1900)).toBe(false);
    expect(isLeapYear(2000)).toBe(true);
    expect(isLeapYear(2100)).toBe(false);
  });
});

describe("daysInMonth", () => {
  it("returns the right length for each month", () => {
    expect(daysInMonth(2027, 1)).toBe(31);
    expect(daysInMonth(2027, 2)).toBe(28);
    expect(daysInMonth(2028, 2)).toBe(29);
    expect(daysInMonth(2027, 4)).toBe(30);
    expect(daysInMonth(2027, 12)).toBe(31);
  });
});

describe("parseIsoDate", () => {
  it("accepts valid dates including leap days", () => {
    expect(parseIsoDate("1990-07-23")).toEqual({ ok: true, date: { year: 1990, month: 7, day: 23 } });
    expect(parseIsoDate("2028-02-29")).toEqual({ ok: true, date: { year: 2028, month: 2, day: 29 } });
    expect(parseIsoDate("2000-02-29")).toEqual({ ok: true, date: { year: 2000, month: 2, day: 29 } });
    expect(parseIsoDate(" 2026-12-31 ")).toEqual({ ok: true, date: { year: 2026, month: 12, day: 31 } });
  });

  it("rejects empty input with a helpful message", () => {
    const result = parseIsoDate("");
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error).toMatch(/date of birth/i);
  });

  it("rejects impossible dates", () => {
    for (const bad of [
      "2027-02-29", // 2027 is not a leap year
      "1900-02-29", // 1900 is not a leap year
      "2025-04-31",
      "2025-13-01",
      "2025-00-10",
      "2025-06-00",
    ]) {
      expect(parseIsoDate(bad).ok, bad).toBe(false);
    }
  });

  it("rejects non-ISO formats", () => {
    for (const bad of ["1990-7-3", "07/03/1990", "1990-07-03T00:00:00", "yesterday", "20250703"]) {
      expect(parseIsoDate(bad).ok, bad).toBe(false);
    }
  });

  it("rejects years outside the supported range", () => {
    expect(parseIsoDate("1899-12-31").ok).toBe(false);
    expect(parseIsoDate("2101-01-01").ok).toBe(false);
    expect(parseIsoDate("1900-01-01").ok).toBe(true);
    expect(parseIsoDate("2100-12-31").ok).toBe(true);
  });
});

describe("isValidCalendarDate", () => {
  it("rejects non-integer values", () => {
    expect(isValidCalendarDate({ year: 2027, month: 2, day: 1.5 })).toBe(false);
    expect(isValidCalendarDate({ year: 2027, month: Number.NaN, day: 1 })).toBe(false);
  });
});

describe("compareDates", () => {
  it("orders by year, then month, then day", () => {
    expect(compareDates({ year: 2026, month: 12, day: 31 }, { year: 2027, month: 1, day: 1 })).toBeLessThan(0);
    expect(compareDates({ year: 2027, month: 2, day: 5 }, { year: 2027, month: 2, day: 6 })).toBeLessThan(0);
    expect(compareDates({ year: 2027, month: 2, day: 6 }, { year: 2027, month: 2, day: 6 })).toBe(0);
  });
});

describe("formatting helpers", () => {
  it("formats ISO dates deterministically", () => {
    expect(formatLongDate("2026-12-31")).toBe("December 31, 2026");
    expect(formatLongDate("2027-02-06")).toBe("February 6, 2027");
    expect(formatShortDate("2027-02-06")).toBe("Feb 6, 2027");
    expect(formatLongDate("not-a-date")).toBe("not-a-date");
  });
});
