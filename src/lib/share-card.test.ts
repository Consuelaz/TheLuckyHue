import { describe, expect, it } from "vitest";
import { resolveSharedResult } from "./calculator";
import {
  shareCardCaption,
  shareCardFilename,
  shareCardInterpretationLabel,
  shareCardModeLabel,
  shareCardSubject,
  shareCardTitle,
  shareCardYear,
  shareEventParams,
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
