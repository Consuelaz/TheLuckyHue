import type { CalendarDate } from "./dates";
import { compareDates, parseIsoDate } from "./dates";
import type { ZodiacElement, ZodiacSignSlug } from "@/content/types";

/**
 * Western (tropical) zodiac lookup using the commonly published date table.
 *
 * Boundary note: real sign boundaries can shift by a day between years because
 * the Sun's entry into a sign depends on the year's ephemeris. This table uses
 * the standard dates published for general audiences, and the calculator
 * states this limitation next to every result.
 */
export type WesternZodiacSign = {
  slug: ZodiacSignSlug;
  name: string;
  element: ZodiacElement;
};

export const WESTERN_ZODIAC_SIGNS: Record<ZodiacSignSlug, WesternZodiacSign> = {
  aries: { slug: "aries", name: "Aries", element: "Fire" },
  taurus: { slug: "taurus", name: "Taurus", element: "Earth" },
  gemini: { slug: "gemini", name: "Gemini", element: "Air" },
  cancer: { slug: "cancer", name: "Cancer", element: "Water" },
  leo: { slug: "leo", name: "Leo", element: "Fire" },
  virgo: { slug: "virgo", name: "Virgo", element: "Earth" },
  libra: { slug: "libra", name: "Libra", element: "Air" },
  scorpio: { slug: "scorpio", name: "Scorpio", element: "Water" },
  sagittarius: { slug: "sagittarius", name: "Sagittarius", element: "Fire" },
  capricorn: { slug: "capricorn", name: "Capricorn", element: "Earth" },
  aquarius: { slug: "aquarius", name: "Aquarius", element: "Air" },
  pisces: { slug: "pisces", name: "Pisces", element: "Water" },
};

/**
 * For each month: the first day on which the "next" sign begins.
 * Index 0 = January ... index 11 = December.
 */
const MONTHLY_CUTOFF: ReadonlyArray<{ day: number; starts: ZodiacSignSlug }> = [
  { day: 20, starts: "aquarius" },
  { day: 19, starts: "pisces" },
  { day: 21, starts: "aries" },
  { day: 20, starts: "taurus" },
  { day: 21, starts: "gemini" },
  { day: 21, starts: "cancer" },
  { day: 23, starts: "leo" },
  { day: 23, starts: "virgo" },
  { day: 23, starts: "libra" },
  { day: 23, starts: "scorpio" },
  { day: 22, starts: "sagittarius" },
  { day: 22, starts: "capricorn" },
];

const SIGN_ORDER: ZodiacSignSlug[] = [
  "capricorn",
  "aquarius",
  "pisces",
  "aries",
  "taurus",
  "gemini",
  "cancer",
  "leo",
  "virgo",
  "libra",
  "scorpio",
  "sagittarius",
];

export function isZodiacSignSlug(value: string | null | undefined): value is ZodiacSignSlug {
  return typeof value === "string" && (SIGN_ORDER as string[]).includes(value);
}

/**
 * Returns the Western zodiac sign for a calendar date.
 * Example: 1990-07-23 -> Leo, 1990-07-22 -> Cancer.
 */
export function getWesternZodiac(date: CalendarDate): WesternZodiacSign {
  const cutoff = MONTHLY_CUTOFF[date.month - 1]!;
  if (date.day >= cutoff.day) {
    return WESTERN_ZODIAC_SIGNS[cutoff.starts];
  }
  const previous = MONTHLY_CUTOFF[(date.month + 10) % 12]!.starts;
  return WESTERN_ZODIAC_SIGNS[previous];
}

export function getWesternZodiacFromIso(iso: string): WesternZodiacSign | null {
  const parsed = parseIsoDate(iso);
  if (!parsed.ok) return null;
  return getWesternZodiac(parsed.date);
}

/**
 * Sanity helper used by tests: every day of a leap year and a common year maps
 * to exactly one sign, and adjacent days never skip a sign.
 */
export function assertDateIsInSignRange(iso: string, slug: ZodiacSignSlug): boolean {
  const parsed = parseIsoDate(iso);
  if (!parsed.ok) return false;
  return getWesternZodiac(parsed.date).slug === slug;
}

/** Checks that the sign sequence advances in order from one day to the next. */
export function signsAreSequential(a: CalendarDate, b: CalendarDate): boolean {
  if (compareDates(a, b) >= 0) return false;
  const first = SIGN_ORDER.indexOf(getWesternZodiac(a).slug);
  const second = SIGN_ORDER.indexOf(getWesternZodiac(b).slug);
  return second === first || second === (first + 1) % 12;
}
