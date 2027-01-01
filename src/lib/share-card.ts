import { siteConfig } from "@/content/site";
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

/** Safe PNG filename. Contains only slugs and the year — never a birth date. */
export function shareCardFilename(result: CalculatorResult, year: number = shareCardYear()): string {
  const parts = ["theluckyhue-lucky-colors", String(year), slugify(result.mode), slugify(result.themeId)];
  const subject = result.sign ?? result.pillar;
  if (subject) parts.push(slugify(subject));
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
