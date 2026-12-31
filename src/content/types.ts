/**
 * Shared content model for The Lucky Hue.
 *
 * Every published palette carries its provenance:
 * - "traditional": applies a documented cultural/calendar system (source cited).
 * - "editorial": an original choice made by our editors, labeled as inspiration.
 * - "astrological-editorial": editorial palette loosely inspired by a sign's
 *   classical element and common colour symbolism — not a classical calculation.
 */
export type Provenance = "traditional" | "editorial" | "astrological-editorial";

export type Color = {
  /** Human-readable name, e.g. "Vermilion". */
  name: string;
  /** Six-digit hex code, uppercase, with leading "#". */
  hex: string;
  /** One or two sentences on the colour's symbolism within its stated frame. */
  meaning: string;
  /** Practical, low-stakes ideas for using the colour. */
  usageTips?: string[];
};

export type Recommendation = {
  id: string;
  year: number;
  /** Display title of the palette. */
  title: string;
  /** Named tradition or explicit "Editorial inspiration" label. */
  tradition: string;
  provenance: Provenance;
  /** How the palette was selected, in plain language. */
  methodology: string;
  /** What the cited source does and does not support. */
  sourceName?: string;
  sourceUrl?: string;
  /** ISO date (YYYY-MM-DD) of the last editorial review. */
  reviewedAt: string;
  colors: Color[];
  /** Palette-specific caveat shown with the recommendations. */
  disclaimer: string;
};

export type ZodiacSignSlug =
  | "aries"
  | "taurus"
  | "gemini"
  | "cancer"
  | "leo"
  | "virgo"
  | "libra"
  | "scorpio"
  | "sagittarius"
  | "capricorn"
  | "aquarius"
  | "pisces";

export type ZodiacElement = "Fire" | "Earth" | "Air" | "Water";

export type ZodiacGuide = {
  slug: ZodiacSignSlug;
  name: string;
  /** Inclusive date range used by this site's calculator table. */
  dateRange: string;
  element: ZodiacElement;
  recommendationId: string;
  editorialNote: string;
};

export type ThemeId = "love" | "career" | "creativity" | "calm";

export type Theme = {
  id: ThemeId;
  label: string;
  /** One-line description of the reflective prompt behind the theme. */
  prompt: string;
  /** Colour added when a theme is paired with a zodiac sign. */
  accent: Color;
  /** Three-colour palette used for general (no birth date) results. */
  generalPalette: Color[];
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type SourceRef = {
  label: string;
  url: string;
  note: string;
};
