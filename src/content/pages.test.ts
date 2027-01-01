import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { pillarPagePath } from "./birth-year-pages";
import { themePath } from "./theme-pages";
import { themes } from "./themes";
import {
  chineseAnimalOgImage,
  chineseAnimalPages,
  chineseAnimalPath,
  getChineseAnimalPage,
} from "./animal-pages";
import { signPageCopy, signPageCopies, zodiacSignOgImage, zodiacSignPath } from "./sign-pages";
import { zodiacGuides } from "./zodiac";
import {
  EARTHLY_BRANCHES,
  listChineseZodiacYearsForAnimal,
  SEXAGENARY_PILLARS,
  zodiacYear2027,
} from "@/lib/chinese-zodiac";

/** Reads width and height from a PNG's IHDR chunk (bytes 16-23). */
function pngSize(buffer: Buffer): { width: number; height: number } {
  return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
}

describe("Western zodiac sign pages", () => {
  it("has page copy for every sign guide and nothing extra", () => {
    const guideSlugs = zodiacGuides.map((g) => g.slug).sort();
    expect(Object.keys(signPageCopy).sort()).toEqual(guideSlugs);
    for (const copy of signPageCopies) {
      expect(copy.slug, copy.metaTitle).toBe(signPageCopy[copy.slug].slug);
    }
  });

  it("gives every sign a unique title and description within search display limits", () => {
    const titles = signPageCopies.map((c) => c.metaTitle);
    const descriptions = signPageCopies.map((c) => c.metaDescription);
    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(descriptions).size).toBe(descriptions.length);
    for (const copy of signPageCopies) {
      expect(copy.metaTitle.length, `${copy.slug} title too long`).toBeLessThanOrEqual(52);
      expect(copy.metaTitle.length, `${copy.slug} title too short`).toBeGreaterThanOrEqual(35);
      expect(copy.metaTitle.toLowerCase(), `${copy.slug} title keyword`).toContain("2027");
      expect(copy.metaDescription.length, `${copy.slug} description too long`).toBeLessThanOrEqual(158);
      expect(copy.metaDescription.length, `${copy.slug} description too short`).toBeGreaterThanOrEqual(120);
    }
  });

  it("writes substantive, sign-specific copy rather than empty placeholders", () => {
    for (const copy of signPageCopies) {
      expect(copy.lead.length, `${copy.slug} lead`).toBeGreaterThan(80);
      expect(copy.paragraphs, `${copy.slug} paragraphs`).toHaveLength(2);
      for (const paragraph of copy.paragraphs) {
        expect(paragraph.length, `${copy.slug} paragraph`).toBeGreaterThan(120);
      }
      // Each page names its own sign somewhere in the body copy.
      const guide = zodiacGuides.find((g) => g.slug === copy.slug)!;
      const body = [copy.lead, ...copy.paragraphs].join(" ");
      expect(body, `${copy.slug} names the sign`).toContain(guide.name);
    }
  });

  it("builds trailing-slash-compatible paths and OG image paths", () => {
    expect(zodiacSignPath("leo")).toBe("/2027-lucky-colors-by-zodiac/leo");
    expect(zodiacSignOgImage("leo")).toBe("/og/zodiac/leo.png");
  });
});

describe("Chinese zodiac animal pages", () => {
  it("defines exactly the 12 animals in cycle order, aligned with the earthly branches", () => {
    expect(chineseAnimalPages).toHaveLength(12);
    expect(chineseAnimalPages.map((p) => p.order)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    expect(new Set(chineseAnimalPages.map((p) => p.slug)).size).toBe(12);
    for (const page of chineseAnimalPages) {
      const branch = EARTHLY_BRANCHES[page.order - 1]!;
      expect(page.name, `${page.slug} name`).toBe(branch.animal);
      expect(page.slug, `${page.slug} slug`).toBe(branch.animal.toLowerCase());
      expect(getChineseAnimalPage(page.slug)).toBe(page);
    }
    expect(getChineseAnimalPage("dragon-extra")).toBeUndefined();
    expect(getChineseAnimalPage("")).toBeUndefined();
  });

  it("gives every animal a unique title and description within search display limits", () => {
    const titles = chineseAnimalPages.map((p) => p.metaTitle);
    const descriptions = chineseAnimalPages.map((p) => p.metaDescription);
    expect(new Set(titles).size).toBe(12);
    expect(new Set(descriptions).size).toBe(12);
    for (const page of chineseAnimalPages) {
      expect(page.metaTitle.length, `${page.slug} title too long`).toBeLessThanOrEqual(52);
      expect(page.metaTitle.length, `${page.slug} title too short`).toBeGreaterThanOrEqual(35);
      expect(page.metaTitle.toLowerCase(), `${page.slug} title keyword`).toContain("2027");
      expect(page.metaDescription.length, `${page.slug} description too long`).toBeLessThanOrEqual(158);
      expect(page.metaDescription.length, `${page.slug} description too short`).toBeGreaterThanOrEqual(120);
      expect(page.lead.length, `${page.slug} lead`).toBeGreaterThan(80);
      expect(page.paragraphs, `${page.slug} paragraphs`).toHaveLength(2);
      for (const paragraph of page.paragraphs) {
        expect(paragraph.length, `${page.slug} paragraph`).toBeGreaterThan(120);
      }
    }
  });

  it("lists the right years for each animal and only Goat gets 2027", () => {
    for (const page of chineseAnimalPages) {
      const years = listChineseZodiacYearsForAnimal(page.name, 1930, 2049);
      expect(years.length, `${page.slug} occurrences`).toBeGreaterThanOrEqual(9);
      expect(years.length, `${page.slug} occurrences`).toBeLessThanOrEqual(10);
      for (const year of years) {
        expect(year.animal, `${page.slug} ${year.gregorianYear}`).toBe(page.name);
        expect(year.startDate >= "1930-01-21" && year.startDate <= "2049-02-20", `${page.slug} ${year.gregorianYear} CNY`).toBe(true);
      }
      const in2027 = years.some((y) => y.gregorianYear === 2027);
      expect(in2027, `${page.slug} in 2027`).toBe(page.name === "Goat");
    }
    const goat2027 = listChineseZodiacYearsForAnimal("Goat", 1930, 2049).find((y) => y.gregorianYear === 2027);
    expect(goat2027?.hanziName).toBe("丁未");
    expect(goat2027?.englishName).toBe("Fire Goat");
    expect(zodiacYear2027.animal).toBe("Goat");
  });

  it("builds trailing-slash-compatible paths and OG image paths", () => {
    expect(chineseAnimalPath("goat")).toBe("/2027-chinese-zodiac/goat");
    expect(chineseAnimalOgImage("goat")).toBe("/og/chinese-zodiac/goat.png");
  });
});

describe("per-page Open Graph cards", () => {
  const pngSignature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

  function assertCard(relativePath: string) {
    const file = join(process.cwd(), "public", relativePath.replace(/^\//, ""));
    expect(existsSync(file), `${relativePath} missing`).toBe(true);
    const buffer = readFileSync(file);
    expect(buffer.subarray(0, 8).equals(pngSignature), `${relativePath} is not a PNG`).toBe(true);
    const { width, height } = pngSize(buffer);
    expect({ width, height }, `${relativePath} dimensions`).toEqual({ width: 1200, height: 630 });
    expect(statSync(file).size, `${relativePath} too small`).toBeGreaterThan(15000);
  }

  it("ships a 1200x630 PNG for every sign page", () => {
    for (const guide of zodiacGuides) {
      assertCard(zodiacSignOgImage(guide.slug));
    }
  });

  it("ships a 1200x630 PNG for every animal page", () => {
    for (const page of chineseAnimalPages) {
      assertCard(chineseAnimalOgImage(page.slug));
    }
  });
});

describe("sitemap", () => {
  it("lists the base routes plus every sign and animal detail page", () => {
    const entries = sitemap();
    const urls = entries.map((entry) => entry.url);
    expect(new Set(urls).size, "duplicate sitemap URLs").toBe(urls.length);
    expect(urls).toHaveLength(8 + 2 + 4 + 12 + 12 + 60);

    for (const guide of zodiacGuides) {
      const url = `https://theluckyhue.com${zodiacSignPath(guide.slug)}/`;
      expect(urls, `sitemap missing ${url}`).toContain(url);
    }
    for (const page of chineseAnimalPages) {
      const url = `https://theluckyhue.com${chineseAnimalPath(page.slug)}/`;
      expect(urls, `sitemap missing ${url}`).toContain(url);
    }
    for (const theme of themes) {
      const url = `https://theluckyhue.com${themePath(theme.id)}/`;
      expect(urls, `sitemap missing ${url}`).toContain(url);
    }
    for (const pillar of SEXAGENARY_PILLARS) {
      const url = `https://theluckyhue.com${pillarPagePath(pillar.slug)}/`;
      expect(urls, `sitemap missing ${url}`).toContain(url);
    }
    // Every URL is absolute, on the production domain and ends with a slash.
    for (const url of urls) {
      expect(url.startsWith("https://theluckyhue.com/"), url).toBe(true);
      expect(url.endsWith("/"), url).toBe(true);
    }
  });
});
