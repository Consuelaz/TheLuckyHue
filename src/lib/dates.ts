/**
 * Small, dependency-free calendar helpers.
 * All comparisons use explicit year/month/day values so behavior never depends
 * on the visitor's time zone or the machine running the tests.
 */
export type CalendarDate = {
  year: number;
  month: number; // 1-12
  day: number; // 1-31
};

export const MIN_YEAR = 1900;
export const MAX_YEAR = 2100;

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function daysInMonth(year: number, month: number): number {
  switch (month) {
    case 2:
      return isLeapYear(year) ? 29 : 28;
    case 4:
    case 6:
    case 9:
    case 11:
      return 30;
    default:
      return 31;
  }
}

export function isValidCalendarDate(date: CalendarDate): boolean {
  if (!Number.isInteger(date.year) || !Number.isInteger(date.month) || !Number.isInteger(date.day)) {
    return false;
  }
  if (date.year < MIN_YEAR || date.year > MAX_YEAR) return false;
  if (date.month < 1 || date.month > 12) return false;
  if (date.day < 1 || date.day > daysInMonth(date.year, date.month)) return false;
  return true;
}

export type ParseDateResult =
  | { ok: true; date: CalendarDate }
  | { ok: false; error: string };

/**
 * Parses a strict ISO calendar date ("YYYY-MM-DD").
 * Rejects impossible dates such as 2027-02-29 (not a leap year) or 2025-04-31.
 */
export function parseIsoDate(input: string | null | undefined): ParseDateResult {
  const value = (input ?? "").trim();
  if (value === "") {
    return { ok: false, error: "Enter a date of birth to use the zodiac mode." };
  }
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) {
    return { ok: false, error: "Use the date format YYYY-MM-DD, for example 1990-07-23." };
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < MIN_YEAR || year > MAX_YEAR) {
    return { ok: false, error: `Enter a year between ${MIN_YEAR} and ${MAX_YEAR}.` };
  }
  const date: CalendarDate = { year, month, day };
  if (!isValidCalendarDate(date)) {
    return { ok: false, error: "That date does not exist. Check the month and day." };
  }
  return { ok: true, date };
}

/** Negative if a is earlier than b, zero if equal, positive if a is later. */
export function compareDates(a: CalendarDate, b: CalendarDate): number {
  if (a.year !== b.year) return a.year - b.year;
  if (a.month !== b.month) return a.month - b.month;
  return a.day - b.day;
}

/** UTC timestamp for a calendar date at midnight — safe for arithmetic in tests. */
export function toUtcTimestamp(date: CalendarDate): number {
  return Date.UTC(date.year, date.month - 1, date.day);
}

export function fromUtcTimestamp(timestamp: number): CalendarDate {
  const d = new Date(timestamp);
  return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() };
}

/** Calendar date for "right now" in UTC, used for age/future-date sanity checks. */
export function todayUtc(now: Date = new Date()): CalendarDate {
  return { year: now.getUTCFullYear(), month: now.getUTCMonth() + 1, day: now.getUTCDate() };
}

const MONTHS_SHORT = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
] as const;

/** "2026-12-31" -> "December 31, 2026" without depending on the runtime locale. */
export function formatLongDate(iso: string): string {
  const parsed = parseIsoDate(iso);
  if (!parsed.ok) return iso;
  const { year, month, day } = parsed.date;
  const names = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  return `${names[month - 1]} ${day}, ${year}`;
}

/** "2026-12-31" -> "Dec 31, 2026". */
export function formatShortDate(iso: string): string {
  const parsed = parseIsoDate(iso);
  if (!parsed.ok) return iso;
  const { year, month, day } = parsed.date;
  return `${MONTHS_SHORT[month - 1]} ${day}, ${year}`;
}
