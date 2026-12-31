import { getTheme } from "@/content/themes";
import { FIVE_ELEMENT_COLORS } from "@/content/five-elements";
import { REVIEWED_AT } from "@/content/recommendations";
import type { Color, Theme, ThemeId, ZodiacSignSlug } from "@/content/types";
import { ZODIAC_DISCLAIMER, getZodiacGuide, getZodiacRecommendation } from "@/content/zodiac";
import { sources } from "@/content/sources";
import { compareDates, parseIsoDate, todayUtc, type CalendarDate } from "./dates";
import { WESTERN_ZODIAC_SIGNS, getWesternZodiac, isZodiacSignSlug } from "./western-zodiac";
import {
  CHINESE_ZODIAC_RANGE,
  getChineseZodiacYearForDate,
  getPillarBySlug,
  type ZodiacPillar,
} from "./chinese-zodiac";

export type CalculatorTradition = "general" | "western" | "chinese";
export type CalculatorField = "tradition" | "theme" | "birthDate";
export type CalculatorErrors = Partial<Record<CalculatorField, string>>;

export type TraditionOption = {
  id: "western" | "chinese" | "general";
  label: string;
  description: string;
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
    description:
      "Uses your date of birth and the Lunar New Year boundary to find your zodiac year, then applies the five-color pairing to its stem and branch.",
    available: true,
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
  /** URL-safe stem-branch id for Chinese zodiac results, e.g. "ding-wei". */
  pillar?: string;
  /** Short line under the heading describing the method used. */
  subtitle: string;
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

export const SHARE_PARAM_KEYS = ["tradition", "sign", "pillar", "theme"] as const;

export const CHINESE_BIRTH_DATE_RANGE_MESSAGE =
  "Chinese zodiac mode supports birth dates from January 31, 1900 to December 31, 2099.";

function lowerFirst(value: string): string {
  return value.charAt(0).toLowerCase() + value.slice(1);
}

function colorsSummary(theme: Theme, colors: Color[]): string {
  return `${colors.map((c) => `${c.name} (${c.hex})`).join(", ")} — a ${theme.label.toLowerCase()} theme palette.`;
}

function buildGeneralResult(theme: Theme): CalculatorResult {
  return {
    mode: "general",
    themeId: theme.id,
    themeLabel: theme.label,
    subtitle: "General inspiration · no birth date needed",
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
    subtitle: "Western zodiac · editorial sign palette + theme accent",
    heading: `${guide.name} · ${theme.label}`,
    colors,
    why: `${guide.name} is a ${guide.element} sign (${guide.dateRange}) in the Western zodiac table this site uses. This card pairs the two editorial ${guide.name} colors, ${first?.name} and ${second?.name}, with ${theme.accent.name} — the accent we use for the ${theme.label} theme: ${lowerFirst(theme.prompt)}`,
    methodLabel: "Method: birth date → Western zodiac sign → editorial sign palette + theme accent",
    methodNote:
      "Sign dates follow the commonly published tropical zodiac table; boundary dates can shift by a day from year to year. No natal chart is cast and no planet positions are calculated. Your birth date stays in this browser tab and is never added to the share link.",
    sourceName: sources.astrologicalSign.label,
    sourceUrl: sources.astrologicalSign.url,
    shareQuery: new URLSearchParams({ tradition: "western", sign, theme: theme.id }).toString(),
    summary: colorsSummary(theme, colors),
    reviewedAt: REVIEWED_AT,
  };
}

/**
 * Chinese zodiac result: the five-color correspondences of the zodiac year's
 * heavenly stem and earthly branch, plus the theme accent. Deterministic from
 * the pillar, so it works identically for a live calculation and a shared link.
 */
function buildChineseResult(pillar: ZodiacPillar, theme: Theme): CalculatorResult {
  const stemColor = FIVE_ELEMENT_COLORS[pillar.element];
  const branchColor = FIVE_ELEMENT_COLORS[pillar.branch.element];
  const colors: Color[] = [stemColor, branchColor, theme.accent];

  return {
    mode: "chinese",
    themeId: theme.id,
    themeLabel: theme.label,
    pillar: pillar.slug,
    subtitle: `Chinese zodiac · ${pillar.hanziName} (${pillar.pinyinName}) · ${pillar.polarity} ${pillar.element} over ${pillar.branch.element}`,
    heading: `${pillar.englishName} · ${theme.label}`,
    colors,
    why: `This is a ${pillar.englishName} year: the stem ${pillar.stem.hanzi} ${pillar.stem.pinyin} is ${pillar.polarity} ${pillar.element}, and the branch ${pillar.branch.hanzi} ${pillar.branch.pinyin} is the ${pillar.animal} (${pillar.branch.element}). In the five-color system the stem's element points to ${stemColor.name} and the branch's element points to ${branchColor.name}; ${theme.accent.name} is the accent we use for the ${theme.label} theme.`,
    methodLabel: "Method: birth date → Lunar New Year boundary → stem and branch → five-color elements + theme accent",
    methodNote:
      "The zodiac year is resolved at Lunar New Year (not January 1), and the stem and branch come from the 60-year cycle that begins with Jia-Zi in 1984. In years where Li Chun (around February 3–5) falls before Lunar New Year, solar-term systems can assign a different year for those few days; this card always uses the lunar boundary. This is a literal reading of published five-color correspondences — not a BaZi chart, not a Feng Shui formula, and not a prediction. Your birth date stays in this browser tab and is never added to the share link.",
    sourceName: sources.colorInChineseCulture.label,
    sourceUrl: sources.colorInChineseCulture.url,
    shareQuery: new URLSearchParams({ tradition: "chinese", pillar: pillar.slug, theme: theme.id }).toString(),
    summary: `${pillar.englishName} colors for the ${theme.label.toLowerCase()} theme: ${colors
      .map((c) => `${c.name} (${c.hex})`)
      .join(", ")}.`,
    reviewedAt: REVIEWED_AT,
  };
}

export type CalculatorInput = {
  tradition?: string | null;
  theme?: string | null;
  birthDate?: string | null;
};

function isValidTradition(value: string | null | undefined): value is CalculatorTradition {
  return value === "western" || value === "chinese" || value === "general";
}

/**
 * Deterministic calculator entry point.
 * - theme and tradition must be valid
 * - "western" and "chinese" require a valid, non-future birth date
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
  if (!isValidTradition(tradition)) {
    errors.tradition = "Choose a tradition, or use the general color inspiration mode.";
  }

  if (tradition === "general" && theme) {
    return { ok: true, result: buildGeneralResult(theme) };
  }

  if (tradition === "western" || tradition === "chinese") {
    const parsed = parseIsoDate(input.birthDate);
    if (!parsed.ok) {
      errors.birthDate = parsed.error;
    } else {
      const today = options.today ?? todayUtc();
      if (compareDates(parsed.date, today) > 0) {
        errors.birthDate = "Date of birth cannot be in the future.";
      } else if (theme && tradition === "western") {
        const sign = getWesternZodiac(parsed.date);
        return { ok: true, result: buildWesternResult(sign.slug, theme) };
      } else if (theme && tradition === "chinese") {
        const info = getChineseZodiacYearForDate(parsed.date);
        if (!info) {
          errors.birthDate = CHINESE_BIRTH_DATE_RANGE_MESSAGE;
        } else {
          return { ok: true, result: buildChineseResult(info, theme) };
        }
      }
    }
  }

  return { ok: false, errors };
}

/**
 * Rebuilds a result from share-link parameters. Only non-personal values
 * (tradition, sign, pillar, theme) are accepted; any birth date parameter is
 * ignored. The Chinese pillar repeats every 60 years, so it does not identify
 * a birth year on its own.
 */
export function resolveSharedResult(params: {
  tradition?: string | null;
  sign?: string | null;
  pillar?: string | null;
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
  if (params.tradition === "chinese" && params.pillar) {
    const pillar = getPillarBySlug(params.pillar);
    if (pillar) return buildChineseResult(pillar, theme);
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

export { CHINESE_ZODIAC_RANGE, ZODIAC_DISCLAIMER };
