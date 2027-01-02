import { siteConfig } from "@/content/site";
import type { ZodiacSignSlug } from "@/content/types";
import type { CalculatorResult } from "./calculator";

/**
 * Pure, DOM-free helpers shared by the on-page result card, the PNG share card
 * and analytics events. Every value derived here comes only from the safe,
 * reproducible calculator result (mode, theme, sign/pillar slug, colors, year).
 * Never derive a filename, caption or event parameter from a birth date.
 */

/** Slug-safe transformation for use in filenames and share text. */
function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}

export type ShareCardStyleId = "celestial" | "ivory" | "pastel" | "obsidian";
export type ShareCardFormatId = "4x5" | "9x16" | "1x1" | "wide" | "wallpaper";

export type ShareCardStyle = {
  id: ShareCardStyleId;
  /** Short mood name shown on the picker. */
  name: string;
  /** Collection name, e.g. "Celestial Gold". */
  label: string;
  /** Picker chip colours (matching the canvas renderer). */
  background: string;
  ink: string;
  accent: string;
};

export const SHARE_CARD_STYLES: readonly ShareCardStyle[] = [
  {
    id: "celestial",
    name: "Festive",
    label: "Celestial Gold",
    background: "#0D1830",
    ink: "#F8F1DF",
    accent: "#E4C27C",
  },
  {
    id: "ivory",
    name: "Minimal",
    label: "Gallery Ivory",
    background: "#FAF6EE",
    ink: "#1F1D1A",
    accent: "#7F5C1C",
  },
  {
    id: "pastel",
    name: "Cute",
    label: "Starlit Pastel",
    background: "#FCEFF5",
    ink: "#382B45",
    accent: "#A34E7B",
  },
  {
    id: "obsidian",
    name: "Editorial",
    label: "Obsidian Issue",
    background: "#1F1D1A",
    ink: "#FAF6EE",
    accent: "#C9A45C",
  },
] as const;

export type ShareCardFormat = {
  id: ShareCardFormatId;
  label: string;
  /** Short second line shown on the format picker, e.g. "1080 × 1350" or "9:16 Lock". */
  note: string;
  width: number;
  height: number;
};

export const SHARE_CARD_FORMATS: readonly ShareCardFormat[] = [
  { id: "4x5", label: "4:5 Social", note: "1080 × 1350", width: 1080, height: 1350 },
  { id: "9x16", label: "9:16 Story", note: "1080 × 1920", width: 1080, height: 1920 },
  { id: "1x1", label: "1:1 Square", note: "1080 × 1080", width: 1080, height: 1080 },
  { id: "wide", label: "1.91:1 OG", note: "1200 × 630", width: 1200, height: 630 },
  { id: "wallpaper", label: "Wallpaper", note: "9:16 Lock", width: 1080, height: 1920 },
] as const;

export const DEFAULT_SHARE_CARD_STYLE: ShareCardStyleId = "celestial";
export const DEFAULT_SHARE_CARD_FORMAT: ShareCardFormatId = "4x5";

export function getShareCardStyle(id: string | null | undefined): ShareCardStyle {
  return SHARE_CARD_STYLES.find((s) => s.id === id) ?? SHARE_CARD_STYLES[0]!;
}

export function getShareCardFormat(id: string | null | undefined): ShareCardFormat {
  return SHARE_CARD_FORMATS.find((f) => f.id === id) ?? SHARE_CARD_FORMATS[0]!;
}

/** The data-driven year used in the card title and filename. */
export function shareCardYear(): number {
  return siteConfig.year;
}

/** Branded card headline, e.g. "My Lucky Colors for 2027". */
export function shareCardTitle(year: number = shareCardYear()): string {
  return `My Lucky Colors for ${year}`;
}

/** Human-readable tradition/mode label shown on the card. */
export function shareCardModeLabel(result: CalculatorResult): string {
  switch (result.mode) {
    case "western":
      return "Western zodiac";
    case "chinese":
      return "Chinese zodiac · five elements";
    case "general":
      return "General color inspiration";
  }
}

/** Optional subject line (sign name or pillar name) shown under the mode. */
export function shareCardSubject(result: CalculatorResult): string | null {
  if (result.signName) return result.signName;
  if (result.mode === "chinese") return result.heading.replace(/\s*·\s*.*$/, "");
  return null;
}

/**
 * How to label the interpretation on the card. Chinese mode applies published
 * five-color correspondences; Western and general results are editorial.
 */
export function shareCardInterpretationLabel(result: CalculatorResult): string {
  return result.mode === "chinese" ? "Traditional five-color correspondence" : "Editorial palette";
}

/** Illustration for a Western zodiac sign (the 12 supplied zodiac artworks). */
export function zodiacIllustrationPath(sign: ZodiacSignSlug): string {
  return `/illustrations/zodiac/${sign}.webp`;
}

/** Illustration source for a result, or null when the mode has no artwork. */
export function shareCardIllustrationSource(result: CalculatorResult): string | null {
  return result.mode === "western" && result.sign ? zodiacIllustrationPath(result.sign) : null;
}

/** Full short share URL shown in the UI, copied to the clipboard and encoded in the QR. */
export function shareCardUrl(result: CalculatorResult): string {
  return `${siteConfig.url}/lucky-color-calculator/?${result.shareQuery}`;
}

/** Short display form of the share URL (no scheme), used where space is tight. */
export function shareCardUrlLabel(result: CalculatorResult): string {
  return shareCardUrl(result).replace(/^https?:\/\//, "");
}

/** Safe PNG filename. Contains only slugs, the year and the card options — never a birth date. */
export function shareCardFilename(
  result: CalculatorResult,
  options: { style?: ShareCardStyleId; format?: ShareCardFormatId; year?: number } = {},
): string {
  const year = options.year ?? shareCardYear();
  const parts = ["theluckyhue-lucky-colors", String(year), slugify(result.mode), slugify(result.themeId)];
  const subject = result.sign ?? result.pillar;
  if (subject) parts.push(slugify(subject));
  if (options.style) parts.push(slugify(options.style));
  if (options.format) parts.push(slugify(options.format));
  return `${parts.filter(Boolean).join("-")}.png`;
}

/** Plain-text caption for native share, containing only non-personal state. */
export function shareCardCaption(result: CalculatorResult, url?: string): string {
  const lines = [
    `${shareCardTitle()} — ${result.heading}`,
    result.colors.map((c) => `${c.name} ${c.hex}`).join(" · "),
    `${shareCardModeLabel(result)} · ${result.themeLabel} theme`,
  ];
  if (url) lines.push(url);
  return lines.join("\n");
}

/** One-line text used by social share intents. */
export function shareCardShareText(result: CalculatorResult): string {
  const colors = result.colors.map((c) => `${c.name} ${c.hex}`).join(" · ");
  return `${shareCardTitle()} — ${result.heading}: ${colors}`;
}

/** Non-personal GA4 event parameters for calculator/share interactions. */
export function shareEventParams(result: CalculatorResult): Record<string, string | number> {
  const params: Record<string, string | number> = {
    mode: result.mode,
    theme: result.themeId,
    year: shareCardYear(),
  };
  if (result.sign) params.sign = result.sign;
  if (result.pillar) params.pillar = result.pillar;
  return params;
}
