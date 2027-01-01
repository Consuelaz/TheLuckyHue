import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  BIRTH_YEAR_RANGE,
  joinColorNames,
  listPillarYearsInRange,
  pillarBaseColors,
  pillarMetaDescription,
  pillarMetaTitle,
  pillarOgImage,
  pillarPagePath,
} from "./birth-year-pages";
import { themeOgImage, themePageCopies, themePages, themePath } from "./theme-pages";
import { themes } from "./themes";
import { hexToRgb } from "@/lib/color";
import { getPillarBySlug, getPillarForGregorianYear, SEXAGENARY_PILLARS } from "@/lib/chinese-zodiac";

function pngSize(buffer: Buffer): { width: number; height: number } {
  return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
}

function assertCard(relativePath: string) {
  const pngSignature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const file = join(process.cwd(), "public", relativePath.replace(/^\//, ""));
  expect(existsSync(file), `${relativePath} missing`).toBe(true);
  const buffer = readFileSync(file);
  expect(buffer.subarray(0, 8).equals(pngSignature), `${relativePath} is not a PNG`).toBe(true);
  expect(pngSize(buffer), `${relativePath} dimensions`).toEqual({ width: 1200, height: 630 });
  expect(statSync(file).size, `${relativePath} too small`).toBeGreaterThan(15000);
}

describe("theme page copy", () => {
  it("has copy for each of the four themes and no extras", () => {
    expect(themePageCopies).toHaveLength(4);
    expect(Object.keys(themePages).sort()).toEqual(themes.map((t) => t.id).sort());
    for (const theme of themes) {
      expect(themePages[theme.id].id).toBe(theme.id);
    }
  });

  it("keeps every theme title and description unique and within search display limits", () => {
    const titles = themePageCopies.map((c) => c.metaTitle);
    const descriptions = themePageCopies.map((c) => c.metaDescription);
    expect(new Set(titles).size).toBe(4);
    expect(new Set(descriptions).size).toBe(4);
    for (const copy of themePageCopies) {
      expect(copy.metaTitle.length, `${copy.id} title`).toBeLessThanOrEqual(49);
      expect(copy.metaTitle.length, `${copy.id} title`).toBeGreaterThanOrEqual(30);
      expect(copy.metaTitle, `${copy.id} title keyword`).toContain("2027");
      expect(copy.metaDescription.length, `${copy.id} description`).toBeLessThanOrEqual(158);
      expect(copy.metaDescription.length, `${copy.id} description`).toBeGreaterThanOrEqual(120);
      expect(copy.lead.length, `${copy.id} lead`).toBeGreaterThan(70);
      expect(copy.paragraphs, `${copy.id} paragraphs`).toHaveLength(2);
      for (const paragraph of copy.paragraphs) {
        expect(paragraph.length, `${copy.id} paragraph`).toBeGreaterThan(130);
      }
      expect(copy.faqTraditional.length, `${copy.id} faq`).toBeGreaterThan(80);
    }
  });

  it("keeps the accent color inside each theme's general palette and labels palettes editorial", () => {
    for (const theme of themes) {
      expect(theme.generalPalette).toHaveLength(3);
      expect(theme.generalPalette.some((color) => color.hex === theme.accent.hex), `${theme.id} accent in palette`).toBe(true);
      for (const color of theme.generalPalette) {
        expect(hexToRgb(color.hex), `${theme.id} ${color.name}`).not.toBeNull();
      }
      expect(themePages[theme.id].faqTraditional.toLowerCase(), `${theme.id} faq labels editorial`).toContain("editorial");
    }
  });

  it("builds theme paths and OG image paths", () => {
    expect(themePath("love")).toBe("/lucky-color-themes/love");
    expect(themeOgImage("career")).toBe("/og/themes/career.png");
  });
});

describe("birth-year pillar pages", () => {
  it("covers 1930–2035 exactly once across all 60 pillars", () => {
    const seen: number[] = [];
    for (const pillar of SEXAGENARY_PILLARS) {
      const years = listPillarYearsInRange(pillar);
      expect(years.length, `${pillar.slug} occurrences`).toBeGreaterThanOrEqual(1);
      expect(years.length, `${pillar.slug} occurrences`).toBeLessThanOrEqual(2);
      for (const year of years) {
        expect(year).toBeGreaterThanOrEqual(BIRTH_YEAR_RANGE.from);
        expect(year).toBeLessThanOrEqual(BIRTH_YEAR_RANGE.to);
        expect(getPillarForGregorianYear(year).cycleIndex, `${pillar.slug} ${year}`).toBe(pillar.cycleIndex);
        seen.push(year);
      }
    }
    seen.sort((a, b) => a - b);
    const expected = Array.from(
      { length: BIRTH_YEAR_RANGE.to - BIRTH_YEAR_RANGE.from + 1 },
      (_, i) => BIRTH_YEAR_RANGE.from + i,
    );
    expect(seen).toEqual(expected);
    expect(seen).toHaveLength(106);
  });

  it("gives every pillar a unique title and description within search display limits", () => {
    const titles: string[] = [];
    const descriptions: string[] = [];
    for (const pillar of SEXAGENARY_PILLARS) {
      const years = listPillarYearsInRange(pillar);
      const title = pillarMetaTitle(pillar, years);
      const description = pillarMetaDescription(pillar, years);
      titles.push(title);
      descriptions.push(description);
      expect(title.length, `${pillar.slug} title`).toBeLessThanOrEqual(40);
      expect(title.length, `${pillar.slug} title`).toBeGreaterThanOrEqual(20);
      expect(title, `${pillar.slug} title`).toContain(pillar.englishName);
      expect(description.length, `${pillar.slug} description`).toBeLessThanOrEqual(158);
      expect(description.length, `${pillar.slug} description`).toBeGreaterThanOrEqual(120);
    }
    expect(new Set(titles).size).toBe(60);
    expect(new Set(descriptions).size).toBe(60);
  });

  it("reads each pillar as one or two distinct element colors", () => {
    let singleColor = 0;
    for (const pillar of SEXAGENARY_PILLARS) {
      const colors = pillarBaseColors(pillar);
      expect(colors.length, `${pillar.slug} color count`).toBeGreaterThanOrEqual(1);
      expect(colors.length, `${pillar.slug} color count`).toBeLessThanOrEqual(2);
      expect(new Set(colors.map((c) => c.hex)).size, `${pillar.slug} deduped`).toBe(colors.length);
      for (const color of colors) {
        expect(hexToRgb(color.hex), `${pillar.slug} ${color.name}`).not.toBeNull();
      }
      if (pillar.stem.element === pillar.branch.element) {
        expect(colors, `${pillar.slug} same-element`).toHaveLength(1);
        singleColor += 1;
      } else {
        expect(colors, `${pillar.slug} two elements`).toHaveLength(2);
      }
    }
    // Two per element (Wood, Fire, Metal, Water) plus four Earth branches.
    expect(singleColor).toBe(12);
  });

  it("matches known pillars such as Metal Horse and Fire Goat", () => {
    const metalHorse = getPillarBySlug("geng-wu")!;
    expect(listPillarYearsInRange(metalHorse)).toEqual([1930, 1990]);
    expect(pillarMetaTitle(metalHorse, [1930, 1990])).toBe("Metal Horse Lucky Colors: 1930 & 1990");
    expect(pillarBaseColors(metalHorse).map((c) => c.name)).toEqual(["Rice White", "Vermilion"]);

    const fireGoat = getPillarBySlug("ding-wei")!;
    expect(listPillarYearsInRange(fireGoat)).toEqual([1967, 2027]);
    expect(pillarBaseColors(fireGoat).map((c) => c.name)).toEqual(["Vermilion", "Loess Yellow"]);

    expect(joinColorNames(pillarBaseColors(metalHorse))).toBe("Rice White and Vermilion");
    expect(pillarPagePath("geng-wu")).toBe("/lucky-colors-by-birth-year/geng-wu");
    expect(pillarOgImage("geng-wu")).toBe("/og/birth-year/geng-wu.png");
  });
});

describe("expansion Open Graph cards", () => {
  it("ships a 1200x630 PNG for both new hubs", () => {
    assertCard("/og/lucky-color-themes.png");
    assertCard("/og/lucky-colors-by-birth-year.png");
  });

  it("ships a 1200x630 PNG for each theme page", () => {
    for (const theme of themes) assertCard(themeOgImage(theme.id));
  });

  it("ships a 1200x630 PNG for each of the 60 pillar pages", () => {
    for (const pillar of SEXAGENARY_PILLARS) assertCard(pillarOgImage(pillar.slug));
  });
});
