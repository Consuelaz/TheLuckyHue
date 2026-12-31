import { getTheme } from "@/content/themes";
import { REVIEWED_AT } from "@/content/recommendations";
import type { Color, Theme, ThemeId, ZodiacSignSlug } from "@/content/types";
import { ZODIAC_DISCLAIMER, getZodiacGuide, getZodiacRecommendation } from "@/content/zodiac";
import { sources } from "@/content/sources";
import { compareDates, parseIsoDate, todayUtc, type CalendarDate } from "./dates";
import { WESTERN_ZODIAC_SIGNS, getWesternZodiac, isZodiacSignSlug } from "./western-zodiac";

export type CalculatorTradition = "general" | "western";
export type CalculatorField = "tradition" | "theme" | "birthDate";
export type CalculatorErrors = Partial<Record<CalculatorField, string>>;

export type TraditionOption = {
  id: "western" | "chinese" | "general";
  label: string;
  description: string;
  /** Unimplemented or unvalidated options stay visible but disabled. */
  available: boolean;
};

export const traditionOptions: TraditionOption[] = [
  {
    id: "western",
    label: "Western zodiac",
    description: "Uses your date of birth to find your sign, then pairs that sign's palette with your theme.",
    available: true,
  },
  {
    id: "chinese",
    label: "Chinese zodiac",
    description: "In development. We have not yet validated a full lunar-calendar conversion for every birth year.",
    available: false,
  },
  {
    id: "general",
    label: "General color inspiration",
    description: "No birth date needed. Returns the editorial palette for your chosen theme.",
    available: true,
  },
];

export type CalculatorResult = {
  mode: CalculatorTradition;
  themeId: ThemeId;
  themeLabel: string;
  sign?: ZodiacSignSlug;
  signName?: string;
  heading: string;
  colors: Color[];
  /** Plain-language "why these colors" explanation. */
  why: string;
  methodLabel: string;
  methodNote: string;
  sourceName?: string;
  sourceUrl?: string;
  /** Share-safe query string. Never contains a birth date. */
  shareQuery: string;
  /** One-line summary used for copied text. */
  summary: string;
  /** ISO date the underlying palette was last reviewed. */
  reviewedAt: string;
};

export type CalculatorOutcome =
  | { ok: true; result: CalculatorResult }
  | { ok: false; errors: CalculatorErrors };

export const SHARE_PARAM_KEYS = ["tradition", "sign", "theme"] as const;

function buildGeneralResult(theme: Theme): CalculatorResult {
  return {
    mode: "general",
    themeId: theme.id,
    themeLabel: theme.label,
    heading: `${theme.label} inspiration palette`,
    colors: theme.generalPalette,
    why: `Without a birth date, the calculator returns the general ${theme.label} palette. The theme is a reflective prompt — ${lowerFirst(theme.prompt)} — and these three colors were chosen by our editors to suit it.`,
    methodLabel: "Method: theme → general editorial palette",
    methodNote:
      "No birth date, zodiac sign or chart is involved. The palette is editorial inspiration, not a traditional calculation.",
    shareQuery: new URLSearchParams({ tradition: "general", theme: theme.id }).toString(),
    summary: `A ${theme.label.toLowerCase()}-themed palette: ${theme.generalPalette
      .map((c) => `${c.name} (${c.hex})`)
      .join(", ")}.`,
    reviewedAt: REVIEWED_AT,
  };
}

function buildWesternResult(sign: ZodiacSignSlug, theme: Theme): CalculatorResult {
  const guide = getZodiacGuide(sign);
  const recommendation = getZodiacRecommendation(guide);
  const [first, second] = recommendation.colors;
  const colors: Color[] = [...recommendation.colors, theme.accent];

  return {
    mode: "western",
    themeId: theme.id,
    themeLabel: theme.label,
    sign,
    signName: guide.name,
    heading: `${guide.name} · ${theme.label}`,
    colors,
    why: `${guide.name} is a ${guide.element} sign (${guide.dateRange}) in the Western zodiac table this site uses. This card pairs the two editorial ${guide.name} colors, ${first?.name} and ${second?.name}, with ${theme.accent.name} — the accent we use for the ${theme.label} theme: ${lowerFirst(theme.prompt)}`,
    methodLabel: "Method: birth date → Western zodiac sign → editorial sign palette + theme accent",
    methodNote:
      "Sign dates follow the commonly published tropical zodiac table; boundary dates can shift by a day from year to year. No natal chart is cast and no planet positions are calculated. Your birth date stays in this browser tab and is never added to the share link.",
    sourceName: sources.astrologicalSign.label,
    sourceUrl: sources.astrologicalSign.url,
    shareQuery: new URLSearchParams({ tradition: "western", sign, theme: theme.id }).toString(),
    summary: `${guide.name} colors for the ${theme.label.toLowerCase()} theme: ${colors
      .map((c) => `${c.name} (${c.hex})`)
      .join(", ")}.`,
    reviewedAt: REVIEWED_AT,
  };
}

function lowerFirst(value: string): string {
  return value.charAt(0).toLowerCase() + value.slice(1);
}

export type CalculatorInput = {
  tradition?: string | null;
  theme?: string | null;
  birthDate?: string | null;
};

/**
 * Deterministic calculator entry point.
 * - theme and tradition must be valid
 * - "western" requires a valid birth date that is not in the future
 * - "general" ignores any birth date
 */
export function calculateLuckyColors(
  input: CalculatorInput,
  options: { today?: CalendarDate } = {},
): CalculatorOutcome {
  const errors: CalculatorErrors = {};

  const theme = getTheme(input.theme ?? "");
  if (!theme) {
    errors.theme = "Choose a theme: love, career, creativity or calm.";
  }

  const tradition = input.tradition;
  if (tradition !== "western" && tradition !== "general") {
    errors.tradition = "Choose a tradition, or use the general color inspiration mode.";
  }

  if (tradition === "general" && theme) {
    return { ok: true, result: buildGeneralResult(theme) };
  }

  if (tradition === "western") {
    const parsed = parseIsoDate(input.birthDate);
    if (!parsed.ok) {
      errors.birthDate = parsed.error;
    } else {
      const today = options.today ?? todayUtc();
      if (compareDates(parsed.date, today) > 0) {
        errors.birthDate = "Date of birth cannot be in the future.";
      } else if (theme) {
        const sign = getWesternZodiac(parsed.date);
        return { ok: true, result: buildWesternResult(sign.slug, theme) };
      }
    }
  }

  return { ok: false, errors };
}

/**
 * Rebuilds a result from share-link parameters. Only non-personal values
 * (tradition, sign, theme) are accepted; any birth date parameter is ignored.
 */
export function resolveSharedResult(params: {
  tradition?: string | null;
  sign?: string | null;
  theme?: string | null;
}): CalculatorResult | null {
  const theme = getTheme(params.theme ?? "");
  if (!theme) return null;

  if (params.tradition === "general") {
    return buildGeneralResult(theme);
  }
  if (params.tradition === "western" && isZodiacSignSlug(params.sign)) {
    return buildWesternResult(params.sign, theme);
  }
  return null;
}

export function sharePathFor(result: CalculatorResult): string {
  return `/lucky-color-calculator/?${result.shareQuery}`;
}

/** Exposed for components that need sign metadata without importing the table. */
export function getSignMeta(sign: ZodiacSignSlug) {
  return WESTERN_ZODIAC_SIGNS[sign];
}

export { ZODIAC_DISCLAIMER };
