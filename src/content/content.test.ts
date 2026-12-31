import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { hexToRgb } from "@/lib/color";
import { parseIsoDate } from "@/lib/dates";
import { calculatorFaqs, chineseZodiacFaqs, guide2027Faqs, homeFaqs, zodiacFaqs } from "./faqs";
import {
  editorialRecommendation,
  everydayApplications,
  fiveColorRecommendation,
  recommendations2027,
  REVIEWED_AT,
} from "./recommendations";
import { FIVE_ELEMENT_COLORS, FIVE_ELEMENT_PALETTE } from "./five-elements";
import { siteConfig } from "./site";
import { themes } from "./themes";
import type { Recommendation } from "./types";
import { getZodiacRecommendation, zodiacGuides } from "./zodiac";

function assertColorsValid(label: string, colors: Array<{ name: string; hex: string; meaning: string }>) {
  expect(colors.length, `${label} should have colors`).toBeGreaterThanOrEqual(2);
  for (const color of colors) {
    expect(hexToRgb(color.hex), `${label}: ${color.name} hex "${color.hex}"`).not.toBeNull();
    expect(color.hex, `${label}: ${color.name} should be uppercase`).toBe(color.hex.toUpperCase());
    expect(color.name.trim().length, `${label}: unnamed color`).toBeGreaterThan(1);
    expect(color.meaning.trim().length, `${label}: ${color.name} needs a meaning`).toBeGreaterThan(30);
  }
  const names = colors.map((c) => c.name);
  expect(new Set(names).size, `${label}: duplicate color names`).toBe(names.length);
}

function assertRecommendationComplete(rec: Recommendation) {
  expect(rec.year).toBe(2027);
  expect(rec.methodology.length, `${rec.id} methodology`).toBeGreaterThan(80);
  expect(rec.disclaimer.length, `${rec.id} disclaimer`).toBeGreaterThan(40);
  expect(parseIsoDate(rec.reviewedAt).ok, `${rec.id} reviewedAt`).toBe(true);
  expect(rec.tradition.trim().length, `${rec.id} tradition`).toBeGreaterThan(5);
  expect(rec.colors.length, `${rec.id} colors`).toBeGreaterThanOrEqual(2);
  assertColorsValid(rec.id, rec.colors);

  if (rec.provenance === "traditional") {
    // Traditional claims must name a source and a resolvable URL.
    expect(rec.sourceName, `${rec.id} sourceName`).toBeTruthy();
    expect(rec.sourceUrl, `${rec.id} sourceUrl`).toMatch(/^https:\/\//);
  }
  if (rec.provenance === "editorial") {
    // Editorial palettes must not pretend to have a traditional source.
    expect(rec.tradition.toLowerCase()).toContain("editorial");
    expect(rec.sourceUrl).toBeUndefined();
  }
}

describe("2027 recommendations", () => {
  it("publishes exactly two palettes with unique ids", () => {
    expect(recommendations2027).toHaveLength(2);
    expect(new Set(recommendations2027.map((r) => r.id)).size).toBe(2);
    expect(recommendations2027.map((r) => r.provenance)).toEqual(["traditional", "editorial"]);
  });

  it("passes completeness checks for every palette", () => {
    for (const rec of recommendations2027) assertRecommendationComplete(rec);
  });

  it("keeps the traditional five-color palette tied to Fire (red) and Earth (yellow)", () => {
    const names = fiveColorRecommendation.colors.map((c) => c.name);
    expect(names).toContain("Vermilion");
    expect(names).toContain("Loess Yellow");
    expect(fiveColorRecommendation.methodology).toMatch(/Ding/);
    expect(fiveColorRecommendation.methodology).toMatch(/Wei/);
    expect(fiveColorRecommendation.methodology).toMatch(/not a prediction/i);
  });

  it("labels the editorial palette as editorial and avoids traditional claims", () => {
    const text = `${editorialRecommendation.tradition} ${editorialRecommendation.methodology}`.toLowerCase();
    expect(text).toContain("editorial");
    expect(text).toContain("no classical text");
    expect(editorialRecommendation.methodology).not.toMatch(/five-element|wuxing|ding wei|traditional system/i);
    expect(editorialRecommendation.colors.map((c) => c.hex)).toContain("#B9812F");
  });

  it("never promises an outcome in any palette copy", () => {
    const banned = /\b(guarantee[sd]?|will bring|brings you wealth|cures?|attracts? money|manifest)\b/i;
    for (const rec of [...recommendations2027, ...zodiacGuides.map(getZodiacRecommendation)]) {
      const copy = [rec.title, rec.tradition, rec.methodology, rec.disclaimer, ...rec.colors.flatMap((c) => [c.meaning, ...(c.usageTips ?? [])])].join(" ");
      expect(copy, rec.id).not.toMatch(banned);
    }
  });
});

describe("zodiac palettes", () => {
  it("passes completeness checks for all 12 signs", () => {
    for (const guide of zodiacGuides) {
      const rec = getZodiacRecommendation(guide);
      assertRecommendationComplete(rec);
      expect(rec.id).toBe(guide.recommendationId);
      expect(guide.editorialNote.length, guide.slug).toBeGreaterThan(40);
      expect(guide.dateRange, guide.slug).toMatch(/^[A-Z][a-z]{2} \d{1,2} – [A-Z][a-z]{2} \d{1,2}$/);
    }
  });

  it("does not reuse the same palette for two signs", () => {
    const signatures = zodiacGuides.map((g) =>
      getZodiacRecommendation(g)
        .colors.map((c) => c.hex)
        .join("-"),
    );
    expect(new Set(signatures).size).toBe(zodiacGuides.length);
  });
});

describe("theme palettes", () => {
  it("defines four themes with distinct accents and valid general palettes", () => {
    expect(themes.map((t) => t.id)).toEqual(["love", "career", "creativity", "calm"]);
    for (const theme of themes) {
      assertColorsValid(`theme ${theme.id}`, theme.generalPalette);
      expect(theme.generalPalette).toHaveLength(3);
      expect(hexToRgb(theme.accent.hex), `accent ${theme.id}`).not.toBeNull();
      expect(theme.prompt.length).toBeGreaterThan(20);
      // The accent paired with a zodiac sign is the anchor color of the theme's general palette.
      expect(theme.generalPalette.map((c) => c.hex)).toContain(theme.accent.hex);
    }
  });

  it("uses unique accent hex values per theme", () => {
    const accents = themes.map((t) => t.accent.hex);
    expect(new Set(accents).size).toBe(themes.length);
  });
});

describe("editorial copy", () => {
  it("has everyday application areas with concrete ideas", () => {
    expect(everydayApplications.length).toBeGreaterThanOrEqual(3);
    for (const area of everydayApplications) {
      expect(area.ideas.length).toBeGreaterThanOrEqual(2);
      for (const idea of area.ideas) expect(idea.length).toBeGreaterThan(15);
    }
  });

  it("has FAQs with substantive answers and unique questions", () => {
    for (const [name, list] of Object.entries({ homeFaqs, guide2027Faqs, zodiacFaqs, chineseZodiacFaqs, calculatorFaqs })) {
      expect(list.length, name).toBeGreaterThanOrEqual(3);
      expect(new Set(list.map((f) => f.question)).size, name).toBe(list.length);
      for (const item of list) {
        expect(item.question.endsWith("?"), `${name}: ${item.question}`).toBe(true);
        expect(item.answer.length, `${name}: ${item.question}`).toBeGreaterThan(60);
      }
    }
  });

  it("uses a valid review date", () => {
    expect(REVIEWED_AT).toBe("2026-12-31");
  });
});

describe("five-element colors", () => {
  it("defines one valid color for each of the five phases", () => {
    expect(Object.keys(FIVE_ELEMENT_COLORS).sort()).toEqual(["Earth", "Fire", "Metal", "Water", "Wood"]);
    expect(FIVE_ELEMENT_PALETTE).toHaveLength(5);
    for (const color of FIVE_ELEMENT_PALETTE) {
      expect(hexToRgb(color.hex), color.name).not.toBeNull();
      expect(color.hex, color.name).toBe(color.hex.toUpperCase());
      expect(color.meaning.length, color.name).toBeGreaterThan(40);
      expect(color.usageTips?.length ?? 0, color.name).toBeGreaterThanOrEqual(1);
    }
    expect(new Set(FIVE_ELEMENT_PALETTE.map((c) => c.hex)).size).toBe(5);
  });

  it("keeps the Fire and Earth colors identical to the 2027 five-color palette", () => {
    const byName = new Map(fiveColorRecommendation.colors.map((c) => [c.name, c.hex]));
    expect(byName.get("Vermilion")).toBe(FIVE_ELEMENT_COLORS.Fire.hex);
    expect(byName.get("Loess Yellow")).toBe(FIVE_ELEMENT_COLORS.Earth.hex);
    expect(byName.get("Ink Black")).toBe(FIVE_ELEMENT_COLORS.Water.hex);
  });
});

describe("review dates", () => {
  it("keeps the site-wide review date in sync with the palette review date", () => {
    expect(siteConfig.lastReviewed).toBe(REVIEWED_AT);
    expect(parseIsoDate(siteConfig.lastReviewed).ok).toBe(true);
  });
});

describe("ads.txt and AdSense configuration", () => {
  it("uses a valid AdSense publisher id", () => {
    expect(siteConfig.adsenseClient).toMatch(/^ca-pub-\d{16}$/);
  });

  it("keeps public/ads.txt in sync with the configured publisher id", () => {
    const adsTxt = readFileSync(join(process.cwd(), "public", "ads.txt"), "utf8").trim();
    const publisherId = siteConfig.adsenseClient?.replace(/^ca-/, "");
    expect(adsTxt).toBe(`google.com, ${publisherId}, DIRECT, f08c47fec0942fa0`);
  });
});
