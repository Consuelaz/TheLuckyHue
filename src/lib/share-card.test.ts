import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import type { ZodiacSignSlug } from "@/content/types";
import { resolveSharedResult } from "./calculator";
import {
  SHARE_CARD_FORMATS,
  SHARE_CARD_STYLES,
  getShareCardFormat,
  getShareCardStyle,
  shareCardCaption,
  shareCardFilename,
  shareCardIllustrationSource,
  shareCardInterpretationLabel,
  shareCardModeLabel,
  shareCardShareText,
  shareCardSubject,
  shareCardTitle,
  shareCardUrl,
  shareCardYear,
  shareEventParams,
  zodiacIllustrationPath,
} from "./share-card";

describe("share-card helpers", () => {
  it("derives the year and branded headline from site config", () => {
    expect(shareCardYear()).toBe(2027);
    expect(shareCardTitle()).toBe("My Lucky Colors for 2027");
    expect(shareCardTitle(2030)).toBe("My Lucky Colors for 2030");
  });

  it("builds a safe filename with no personal data for each mode", () => {
    const general = resolveSharedResult({ tradition: "general", theme: "calm" })!;
    const western = resolveSharedResult({ tradition: "western", sign: "leo", theme: "love" })!;
    const chinese = resolveSharedResult({ tradition: "chinese", pillar: "geng-wu", theme: "career" })!;

    expect(shareCardFilename(general)).toBe("theluckyhue-lucky-colors-2027-general-calm.png");
    expect(shareCardFilename(western)).toBe("theluckyhue-lucky-colors-2027-western-love-leo.png");
    expect(shareCardFilename(chinese)).toBe("theluckyhue-lucky-colors-2027-chinese-career-geng-wu.png");
    for (const result of [general, western, chinese]) {
      expect(shareCardFilename(result)).not.toMatch(/\d{4}-\d{2}-\d{2}/);
    }
  });

  it("labels mode and interpretation honestly", () => {
    const western = resolveSharedResult({ tradition: "western", sign: "aries", theme: "love" })!;
    const chinese = resolveSharedResult({ tradition: "chinese", pillar: "ding-wei", theme: "calm" })!;
    const general = resolveSharedResult({ tradition: "general", theme: "career" })!;

    expect(shareCardModeLabel(western)).toBe("Western zodiac");
    expect(shareCardModeLabel(chinese)).toBe("Chinese zodiac · five elements");
    expect(shareCardModeLabel(general)).toBe("General color inspiration");
    expect(shareCardInterpretationLabel(western)).toBe("Editorial palette");
    expect(shareCardInterpretationLabel(chinese)).toBe("Traditional five-color correspondence");
    expect(shareCardInterpretationLabel(general)).toBe("Editorial palette");
  });

  it("returns a subject where applicable", () => {
    const western = resolveSharedResult({ tradition: "western", sign: "leo", theme: "love" })!;
    const chinese = resolveSharedResult({ tradition: "chinese", pillar: "geng-wu", theme: "love" })!;
    const general = resolveSharedResult({ tradition: "general", theme: "love" })!;

    expect(shareCardSubject(western)).toBe("Leo");
    expect(shareCardSubject(chinese)).toBe("Metal Horse");
    expect(shareCardSubject(general)).toBeNull();
  });

  it("builds a caption containing only non-personal state", () => {
    const result = resolveSharedResult({ tradition: "western", sign: "leo", theme: "love" })!;
    const caption = shareCardCaption(result, "https://theluckyhue.com/lucky-color-calculator/?tradition=western&sign=leo&theme=love");
    expect(caption).toContain("My Lucky Colors for 2027");
    expect(caption).toContain("Leo");
    expect(caption).toContain("Love theme");
    expect(caption).toContain("sign=leo");
    expect(caption).not.toMatch(/\d{4}-\d{2}-\d{2}/);
  });

  it("keeps event parameters strictly non-personal", () => {
    const result = resolveSharedResult({ tradition: "chinese", pillar: "geng-wu", theme: "calm" })!;
    const params = shareEventParams(result);
    expect(params).toEqual({ mode: "chinese", theme: "calm", year: 2027, pillar: "geng-wu" });
    expect(Object.keys(params).every((k) => !/birth|date|email|name/i.test(k))).toBe(true);
  });
});

describe("share card styles, formats and artwork", () => {
  it("exposes four styles and four formats with expected dimensions", () => {
    expect(SHARE_CARD_STYLES.map((s) => s.id)).toEqual(["celestial", "ivory", "pastel", "obsidian"]);
    expect(SHARE_CARD_FORMATS.map((f) => [f.id, f.width, f.height])).toEqual([
      ["4x5", 1080, 1350],
      ["9x16", 1080, 1920],
      ["1x1", 1080, 1080],
      ["wide", 1200, 630],
      ["wallpaper", 1080, 1920],
    ]);
    const wallpaper = getShareCardFormat("wallpaper");
    expect(wallpaper.label).toBe("Wallpaper");
    expect(wallpaper.note).toBe("9:16 Lock");
    expect(getShareCardStyle("nope").id).toBe("celestial");
    expect(getShareCardFormat("nope").id).toBe("4x5");
  });

  it("ships a zodiac illustration for all 12 signs and none for the other modes", () => {
    const signs: ZodiacSignSlug[] = [
      "aries", "taurus", "gemini", "cancer", "leo", "virgo",
      "libra", "scorpio", "sagittarius", "capricorn", "aquarius", "pisces",
    ];
    for (const sign of signs) {
      expect(existsSync(join(process.cwd(), "public", zodiacIllustrationPath(sign)))).toBe(true);
    }
    const western = resolveSharedResult({ tradition: "western", sign: "leo", theme: "love" })!;
    const chinese = resolveSharedResult({ tradition: "chinese", pillar: "geng-wu", theme: "love" })!;
    const general = resolveSharedResult({ tradition: "general", theme: "love" })!;
    expect(shareCardIllustrationSource(western)).toBe("/illustrations/zodiac/leo.webp");
    expect(shareCardIllustrationSource(chinese)).toBeNull();
    expect(shareCardIllustrationSource(general)).toBeNull();
  });

  it("builds the short share URL and style/format filename without personal data", () => {
    const western = resolveSharedResult({ tradition: "western", sign: "leo", theme: "love" })!;
    expect(shareCardUrl(western)).toBe("https://theluckyhue.com/lucky-color-calculator/?t=w&s=leo&th=love");
    expect(shareCardFilename(western, { style: "obsidian", format: "9x16" })).toBe(
      "theluckyhue-lucky-colors-2027-western-love-leo-obsidian-9x16.png",
    );
    expect(shareCardFilename(western, { style: "celestial", format: "1x1" })).not.toMatch(/\d{4}-\d{2}-\d{2}/);
  });

  it("builds a one-line share text with only public card data", () => {
    const western = resolveSharedResult({ tradition: "western", sign: "leo", theme: "love" })!;
    const text = shareCardShareText(western);
    expect(text).toContain("My Lucky Colors for 2027");
    expect(text).toContain("Leo · Love");
    expect(text).toContain("#");
    expect(text).not.toMatch(/birth/i);
  });
});
