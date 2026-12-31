import { describe, expect, it } from "vitest";
import { contrastRatio, hexToRgb, isLightColor, relativeLuminance } from "./color";

/**
 * Design tokens mirrored from src/app/globals.css. If a token changes there,
 * update it here and re-check WCAG AA (4.5:1 for normal text, 3:1 for large).
 */
const TOKENS = {
  ivory: "#FAF6EE",
  card: "#FFFDF8",
  parchment: "#F3ECDE",
  ink: "#1F1D1A",
  inkSoft: "#514C45",
  inkMuted: "#675F54",
  gold: "#7F5C1C",
  goldSoft: "#C9A45C",
  goldWash: "#F0E4C9",
  juniper: "#234A42",
  juniperWash: "#E1EBE6",
  error: "#9B2C1F",
} as const;

function blend(foreground: string, background: string, alpha: number): string {
  const fg = hexToRgb(foreground)!;
  const bg = hexToRgb(background)!;
  const mix = (a: number, b: number) => Math.round(a * alpha + b * (1 - alpha));
  return `#${[mix(fg.r, bg.r), mix(fg.g, bg.g), mix(fg.b, bg.b)]
    .map((c) => c.toString(16).padStart(2, "0"))
    .join("")}`;
}

describe("text contrast (WCAG AA)", () => {
  const pairs: Array<[string, string, string, number]> = [
    ["ink on ivory (body)", TOKENS.ink, TOKENS.ivory, 4.5],
    ["ink on card", TOKENS.ink, TOKENS.card, 4.5],
    ["ink-soft on ivory", TOKENS.inkSoft, TOKENS.ivory, 4.5],
    ["ink-soft on card", TOKENS.inkSoft, TOKENS.card, 4.5],
    ["ink-muted on ivory", TOKENS.inkMuted, TOKENS.ivory, 4.5],
    ["ink-muted on parchment", TOKENS.inkMuted, TOKENS.parchment, 4.5],
    ["gold (eyebrow/link text) on ivory", TOKENS.gold, TOKENS.ivory, 4.5],
    ["gold on card", TOKENS.gold, TOKENS.card, 4.5],
    ["gold on gold-wash badge", TOKENS.gold, TOKENS.goldWash, 4.5],
    ["ink on gold-wash", TOKENS.ink, TOKENS.goldWash, 4.5],
    ["juniper badge text on juniper-wash", TOKENS.juniper, TOKENS.juniperWash, 4.5],
    ["ivory on ink (primary button)", TOKENS.ivory, TOKENS.ink, 4.5],
    ["error text on ivory", TOKENS.error, TOKENS.ivory, 4.5],
    ["error text on card", TOKENS.error, TOKENS.card, 4.5],
    ["gold-soft on ink (footer label)", TOKENS.goldSoft, TOKENS.ink, 4.5],
  ];

  it.each(pairs)("%s meets AA", (_label, fg, bg, min) => {
    expect(contrastRatio(fg, bg)).toBeGreaterThanOrEqual(min);
  });

  it("footer body text (ivory at 85% over ink) stays readable", () => {
    const footerText = blend(TOKENS.ivory, TOKENS.ink, 0.85);
    expect(contrastRatio(footerText, TOKENS.ink)).toBeGreaterThanOrEqual(4.5);
    const footerMeta = blend(TOKENS.ivory, TOKENS.ink, 0.65);
    expect(contrastRatio(footerMeta, TOKENS.ink)).toBeGreaterThanOrEqual(4.5);
  });

  it("muted card text (parchment at 70% over card) stays readable", () => {
    const mutedCard = blend(TOKENS.parchment, TOKENS.card, 0.7);
    expect(contrastRatio(TOKENS.inkSoft, mutedCard)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(TOKENS.gold, mutedCard)).toBeGreaterThanOrEqual(4.5);
  });
});

describe("color helpers", () => {
  it("parses valid and invalid hex values", () => {
    expect(hexToRgb("#000000")).toEqual({ r: 0, g: 0, b: 0 });
    expect(hexToRgb("#FAF6EE")).toEqual({ r: 250, g: 246, b: 238 });
    expect(hexToRgb("FAF6EE")).toBeNull();
    expect(hexToRgb("#FFF")).toBeNull();
    expect(hexToRgb("#GGGGGG")).toBeNull();
  });

  it("computes luminance from black to white", () => {
    expect(relativeLuminance("#000000")).toBeCloseTo(0, 5);
    expect(relativeLuminance("#FFFFFF")).toBeCloseTo(1, 5);
  });

  it("computes contrast symmetrically", () => {
    expect(contrastRatio("#000000", "#FFFFFF")).toBeCloseTo(21, 1);
    expect(contrastRatio("#FFFFFF", "#000000")).toBeCloseTo(21, 1);
    expect(contrastRatio("#FAF6EE", "#FAF6EE")).toBeCloseTo(1, 5);
  });

  it("flags pale swatches that need a stronger border", () => {
    expect(isLightColor("#EFE8DA")).toBe(true);
    expect(isLightColor("#1F1D1A")).toBe(false);
    expect(isLightColor("#BF3B2B")).toBe(false);
  });
});
