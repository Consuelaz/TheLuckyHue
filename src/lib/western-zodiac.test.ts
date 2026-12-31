import { describe, expect, it } from "vitest";
import { getZodiacRecommendation, zodiacGuides } from "@/content/zodiac";
import type { ZodiacSignSlug } from "@/content/types";
import { compareDates, fromUtcTimestamp, toUtcTimestamp } from "./dates";
import {
  getWesternZodiac,
  getWesternZodiacFromIso,
  isZodiacSignSlug,
  signsAreSequential,
} from "./western-zodiac";

/** First day and last day of each sign, using the site's published table. */
const BOUNDARIES: Array<[ZodiacSignSlug, string, string, string, string]> = [
  // slug, first day, day before first day, last day, day after last day
  ["aries", "2026-03-21", "2026-03-20", "2026-04-19", "2026-04-20"],
  ["taurus", "2026-04-20", "2026-04-19", "2026-05-20", "2026-05-21"],
  ["gemini", "2026-05-21", "2026-05-20", "2026-06-20", "2026-06-21"],
  ["cancer", "2026-06-21", "2026-06-20", "2026-07-22", "2026-07-23"],
  ["leo", "2026-07-23", "2026-07-22", "2026-08-22", "2026-08-23"],
  ["virgo", "2026-08-23", "2026-08-22", "2026-09-22", "2026-09-23"],
  ["libra", "2026-09-23", "2026-09-22", "2026-10-22", "2026-10-23"],
  ["scorpio", "2026-10-23", "2026-10-22", "2026-11-21", "2026-11-22"],
  ["sagittarius", "2026-11-22", "2026-11-21", "2026-12-21", "2026-12-22"],
  ["capricorn", "2026-12-22", "2026-12-21", "2027-01-19", "2027-01-20"],
  ["aquarius", "2027-01-20", "2027-01-19", "2027-02-18", "2027-02-19"],
  ["pisces", "2027-02-19", "2027-02-18", "2027-03-20", "2027-03-21"],
];

describe("getWesternZodiac boundary dates", () => {
  it.each(BOUNDARIES)("%s starts on %s and ends on %s", (slug, first, beforeFirst, last, afterLast) => {
    expect(getWesternZodiacFromIso(first)?.slug, `${first} should be ${slug}`).toBe(slug);
    expect(getWesternZodiacFromIso(last)?.slug, `${last} should be ${slug}`).toBe(slug);
    expect(getWesternZodiacFromIso(beforeFirst)?.slug, `${beforeFirst} is the day before ${slug}`).not.toBe(slug);
    expect(getWesternZodiacFromIso(afterLast)?.slug, `${afterLast} is the day after ${slug}`).not.toBe(slug);
  });

  it("keeps Capricorn across the New Year boundary", () => {
    expect(getWesternZodiacFromIso("2026-12-31")?.slug).toBe("capricorn");
    expect(getWesternZodiacFromIso("2027-01-01")?.slug).toBe("capricorn");
    expect(getWesternZodiacFromIso("2027-01-19")?.slug).toBe("capricorn");
    expect(getWesternZodiacFromIso("2027-01-20")?.slug).toBe("aquarius");
  });

  it("handles leap day and the day after in a leap year", () => {
    expect(getWesternZodiacFromIso("2028-02-29")?.slug).toBe("pisces");
    expect(getWesternZodiacFromIso("2028-03-01")?.slug).toBe("pisces");
    expect(getWesternZodiacFromIso("2027-02-28")?.slug).toBe("pisces");
    expect(getWesternZodiacFromIso("2027-03-01")?.slug).toBe("pisces");
  });

  it("places known birthdays correctly", () => {
    expect(getWesternZodiacFromIso("1990-07-23")?.slug).toBe("leo");
    expect(getWesternZodiacFromIso("1990-07-22")?.slug).toBe("cancer");
    expect(getWesternZodiacFromIso("2000-01-01")?.slug).toBe("capricorn");
  });

  it("returns null for invalid or missing dates", () => {
    expect(getWesternZodiacFromIso("")).toBeNull();
    expect(getWesternZodiacFromIso("2027-02-29")).toBeNull();
  });
});

describe("full-year sweep", () => {
  it("assigns every day of 2027 and 2028 to a sign, in sequence, with all 12 signs represented", () => {
    const seen = new Set<ZodiacSignSlug>();
    let previous: { year: number; month: number; day: number } | null = null;

    for (const year of [2027, 2028]) {
      const start = Date.UTC(year, 0, 1);
      const end = Date.UTC(year + 1, 0, 1);
      for (let ts = start; ts < end; ts += 24 * 60 * 60 * 1000) {
        const date = fromUtcTimestamp(ts);
        const sign = getWesternZodiac(date);
        seen.add(sign.slug);
        if (previous) {
          expect(compareDates(previous, date)).toBeLessThan(0);
          expect(signsAreSequential(previous, date), `${JSON.stringify(date)} jumps unexpectedly`).toBe(true);
        }
        previous = date;
      }
    }

    expect(seen.size).toBe(12);
    expect(previous).not.toBeNull();
    expect(toUtcTimestamp({ year: 2027, month: 12, day: 31 })).toBeLessThan(
      toUtcTimestamp({ year: 2028, month: 1, day: 1 }),
    );
  });
});

describe("zodiac content consistency", () => {
  it("has 12 unique guides, each with a resolvable editorial palette", () => {
    expect(zodiacGuides).toHaveLength(12);
    expect(new Set(zodiacGuides.map((g) => g.slug)).size).toBe(12);
    for (const guide of zodiacGuides) {
      const rec = getZodiacRecommendation(guide);
      expect(rec.colors.length, guide.slug).toBeGreaterThanOrEqual(2);
      expect(rec.provenance, guide.slug).toBe("astrological-editorial");
    }
  });

  it("exposes an element for every sign", () => {
    for (const guide of zodiacGuides) {
      expect(["Fire", "Earth", "Air", "Water"]).toContain(guide.element);
    }
  });
});

describe("isZodiacSignSlug", () => {
  it("accepts known slugs and rejects everything else", () => {
    expect(isZodiacSignSlug("leo")).toBe(true);
    expect(isZodiacSignSlug("ophiuchus")).toBe(false);
    expect(isZodiacSignSlug("")).toBe(false);
    expect(isZodiacSignSlug(undefined)).toBe(false);
  });
});
