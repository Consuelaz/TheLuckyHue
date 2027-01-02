import { describe, expect, it } from "vitest";
import { FIVE_ELEMENT_COLORS } from "@/content/five-elements";
import { themes } from "@/content/themes";
import { zodiacGuides } from "@/content/zodiac";
import { CHINESE_ZODIAC_RANGE, SEXAGENARY_PILLARS } from "./chinese-zodiac";
import { hexToRgb } from "./color";
import {
  calculateLuckyColors,
  resolveSharedResult,
  resolveSharedSearch,
  sharePathFor,
  traditionOptions,
  type CalculatorResult,
} from "./calculator";
import { getWesternZodiac } from "./western-zodiac";

const TODAY = { year: 2026, month: 12, day: 31 };

function okResult(outcome: ReturnType<typeof calculateLuckyColors>): CalculatorResult {
  if (!outcome.ok) throw new Error(`Expected success, got errors: ${JSON.stringify(outcome.errors)}`);
  return outcome.result;
}

describe("general inspiration mode", () => {
  it("returns the theme palette without a birth date", () => {
    for (const theme of themes) {
      const result = okResult(calculateLuckyColors({ tradition: "general", theme: theme.id }, { today: TODAY }));
      expect(result.mode).toBe("general");
      expect(result.sign).toBeUndefined();
      expect(result.colors).toEqual(theme.generalPalette);
      expect(result.colors).toHaveLength(3);
      expect(result.shareQuery).toBe(`t=g&th=${theme.id}`);
      expect(result.heading).toContain(theme.label);
    }
  });

  it("ignores a birth date entirely when general mode is selected", () => {
    const withBadDate = okResult(
      calculateLuckyColors(
        { tradition: "general", theme: "calm", birthDate: "not-a-date" },
        { today: TODAY },
      ),
    );
    expect(withBadDate.shareQuery).not.toContain("birth");
    expect(withBadDate.shareQuery).not.toContain("19");
  });

  it("explains the method on the result", () => {
    const result = okResult(calculateLuckyColors({ tradition: "general", theme: "love" }, { today: TODAY }));
    expect(result.methodLabel).toMatch(/general editorial palette/i);
    expect(result.methodNote).toMatch(/no birth date/i);
    expect(result.why.length).toBeGreaterThan(60);
  });
});

describe("Western zodiac mode", () => {
  it("maps a birth date to a sign and adds the theme accent", () => {
    const love = themes.find((t) => t.id === "love")!;
    const result = okResult(
      calculateLuckyColors(
        { tradition: "western", theme: "love", birthDate: "1990-07-23" },
        { today: TODAY },
      ),
    );
    expect(result.mode).toBe("western");
    expect(result.sign).toBe("leo");
    expect(result.signName).toBe("Leo");
    expect(result.heading).toBe("Leo · Love");
    expect(result.colors).toHaveLength(3);
    expect(result.colors[2]?.hex).toBe(love.accent.hex);
    expect(result.shareQuery).toBe("t=w&s=leo&th=love");
    expect(result.methodNote).toMatch(/never added to the share link/i);
  });

  it("respects sign boundaries around the zodiac", () => {
    const signFor = (birthDate: string) =>
      okResult(calculateLuckyColors({ tradition: "western", theme: "calm", birthDate }, { today: TODAY })).sign;

    expect(signFor("1990-07-22")).toBe("cancer");
    expect(signFor("1990-07-23")).toBe("leo");
    expect(signFor("1990-08-22")).toBe("leo");
    expect(signFor("1990-08-23")).toBe("virgo");
    expect(signFor("2000-01-01")).toBe("capricorn");
    expect(signFor("2000-01-20")).toBe("aquarius");
  });

  it("handles leap-day birthdays", () => {
    const signFor = (birthDate: string) =>
      okResult(calculateLuckyColors({ tradition: "western", theme: "calm", birthDate }, { today: TODAY })).sign;
    expect(signFor("2000-02-29")).toBe("pisces");
    expect(signFor("2024-02-29")).toBe("pisces");
    expect(signFor("1996-02-29")).toBe("pisces");
    expect(signFor("2024-02-28")).toBe("pisces");
    expect(signFor("2024-03-01")).toBe("pisces");
  });

  it("produces a valid, unique result for every sign and theme combination", () => {
    const headings = new Set<string>();
    for (const guide of zodiacGuides) {
      for (const theme of themes) {
        // Pick a birthday known to fall inside the sign (day 5 of its start month is not reliable for
        // Dec/Jan signs, so use the boundary lookup on a date range instead).
        const birthDate = sampleBirthDateFor(guide.slug);
        const result = okResult(
          calculateLuckyColors(
            { tradition: "western", theme: theme.id, birthDate },
            { today: TODAY },
          ),
        );
        expect(result.sign, `${guide.slug}/${theme.id}`).toBe(guide.slug);
        expect(result.colors).toHaveLength(3);
        expect(new Set(result.colors.map((c) => c.hex)).size).toBeGreaterThanOrEqual(2);
        for (const color of result.colors) {
          expect(hexToRgb(color.hex), `${color.name} ${color.hex}`).not.toBeNull();
        }
        headings.add(result.heading);
      }
    }
    expect(headings.size).toBe(12 * 4);
  });
});

/** Returns a date whose Western sign is reliably the requested slug. */
function sampleBirthDateFor(slug: (typeof zodiacGuides)[number]["slug"]): string {
  const candidates: Record<string, string> = {
    aries: "1991-04-01",
    taurus: "1991-05-01",
    gemini: "1991-06-01",
    cancer: "1991-07-01",
    leo: "1991-08-01",
    virgo: "1991-09-01",
    libra: "1991-10-01",
    scorpio: "1991-11-01",
    sagittarius: "1991-12-01",
    capricorn: "1991-01-05",
    aquarius: "1991-02-01",
    pisces: "1991-03-01",
  };
  const date = candidates[slug]!;
  const [year, month, day] = date.split("-").map(Number);
  const actual = getWesternZodiac({ year: year!, month: month!, day: day! }).slug;
  if (actual !== slug) throw new Error(`Sample date ${date} resolved to ${actual}, expected ${slug}`);
  return date;
}

describe("Chinese zodiac mode", () => {
  it("resolves a birth date to the year pillar and pairs its two elements with the theme accent", () => {
    const love = themes.find((t) => t.id === "love")!;
    const result = okResult(
      calculateLuckyColors(
        { tradition: "chinese", theme: "love", birthDate: "1990-07-23" },
        { today: TODAY },
      ),
    );
    expect(result.mode).toBe("chinese");
    expect(result.pillar).toBe("geng-wu");
    expect(result.heading).toBe("Metal Horse · Love");
    expect(result.subtitle).toContain("庚午");
    expect(result.subtitle).toContain("Geng Wu");
    expect(result.colors).toHaveLength(3);
    expect(result.colors[0]).toEqual(FIVE_ELEMENT_COLORS.Metal);
    expect(result.colors[1]).toEqual(FIVE_ELEMENT_COLORS.Fire);
    expect(result.colors[2]?.hex).toBe(love.accent.hex);
    expect(result.shareQuery).toBe("t=c&p=geng-wu&th=love");
    expect(result.methodNote).toMatch(/Lunar New Year/i);
    expect(result.methodNote).toMatch(/not a prediction/i);
    expect(result.summary).toContain("Metal Horse");
  });

  it("switches zodiac year at Lunar New Year, not at January 1", () => {
    const LATER = { year: 2030, month: 6, day: 1 };
    const sign = (birthDate: string) =>
      okResult(
        calculateLuckyColors({ tradition: "chinese", theme: "calm", birthDate }, { today: LATER }),
      ).heading;

    expect(sign("2027-01-01")).toBe("Fire Horse · Calm");
    expect(sign("2027-02-05")).toBe("Fire Horse · Calm");
    expect(sign("2027-02-06")).toBe("Fire Goat · Calm");
    expect(sign("2027-12-31")).toBe("Fire Goat · Calm");
    expect(sign("2028-01-25")).toBe("Fire Goat · Calm");
    expect(sign("2028-01-26")).toBe("Earth Monkey · Calm");
    // A year where Lunar New Year comes after the start of spring (Li Chun 2000-02-04, CNY 2000-02-05)
    expect(sign("2000-02-04")).toBe("Earth Rabbit · Calm");
    expect(sign("2000-02-05")).toBe("Metal Dragon · Calm");
    expect(sign("1984-02-02")).toBe("Wood Rat · Calm");
    expect(sign("1900-01-31")).toBe("Metal Rat · Calm");
  });

  it("rejects birth dates outside the validated conversion range with a clear message", () => {
    const tooEarly = calculateLuckyColors(
      { tradition: "chinese", theme: "calm", birthDate: "1900-01-30" },
      { today: TODAY },
    );
    expect(tooEarly.ok).toBe(false);
    if (!tooEarly.ok) expect(tooEarly.errors.birthDate).toBe(
      "Chinese zodiac mode supports birth dates from January 31, 1900 to December 31, 2099.",
    );

    const tooLate = calculateLuckyColors(
      { tradition: "chinese", theme: "calm", birthDate: "2100-06-01" },
      { today: { year: 2100, month: 12, day: 31 } },
    );
    expect(tooLate.ok).toBe(false);
    if (!tooLate.ok) expect(tooLate.errors.birthDate).toMatch(/January 31, 1900 to December 31, 2099/);

    expect(CHINESE_ZODIAC_RANGE).toEqual({ earliestDate: "1900-01-31", latestDate: "2099-12-31" });
  });

  it("requires a birth date and rejects future dates", () => {
    const missing = calculateLuckyColors({ tradition: "chinese", theme: "calm", birthDate: "" }, { today: TODAY });
    expect(missing.ok).toBe(false);
    if (!missing.ok) expect(missing.errors.birthDate).toMatch(/date of birth/i);

    const future = calculateLuckyColors(
      { tradition: "chinese", theme: "calm", birthDate: "2027-01-01" },
      { today: TODAY },
    );
    expect(future.ok).toBe(false);
    if (!future.ok) expect(future.errors.birthDate).toMatch(/future/i);
  });

  it("builds a complete, valid result for every one of the 60 pillars", () => {
    const seenHeadings = new Set<string>();
    for (const pillar of SEXAGENARY_PILLARS) {
      const theme = themes[pillar.cycleIndex % themes.length]!;
      const result = resolveSharedResult({ tradition: "chinese", pillar: pillar.slug, theme: theme.id });
      expect(result, pillar.slug).not.toBeNull();
      expect(result?.mode).toBe("chinese");
      expect(result?.pillar).toBe(pillar.slug);
      expect(result?.colors).toHaveLength(3);
      expect(new Set(result?.colors.map((c) => c.hex)).size).toBeGreaterThanOrEqual(2);
      for (const color of result?.colors ?? []) {
        expect(hexToRgb(color.hex), `${pillar.slug}: ${color.name}`).not.toBeNull();
      }
      seenHeadings.add(`${result?.heading}`);
    }
    expect(seenHeadings.size).toBe(60);
  });

  it("never puts the birth date in the Chinese share link", () => {
    const result = okResult(
      calculateLuckyColors(
        { tradition: "chinese", theme: "career", birthDate: "1984-11-09" },
        { today: TODAY },
      ),
    );
    const path = sharePathFor(result);
    expect(path).toBe("/lucky-color-calculator/?t=c&p=jia-zi&th=career");
    for (const fragment of ["1984", "11-09", "birth", "date"]) {
      expect(path.toLowerCase()).not.toContain(fragment.toLowerCase());
    }
    expect(Object.keys(Object.fromEntries(new URLSearchParams(result.shareQuery))).sort()).toEqual([
      "p",
      "t",
      "th",
    ]);
  });

  it("round-trips a shared Chinese result from the pillar alone", () => {
    const original = okResult(
      calculateLuckyColors(
        { tradition: "chinese", theme: "creativity", birthDate: "1996-08-15" },
        { today: TODAY },
      ),
    );
    const params = Object.fromEntries(new URLSearchParams(original.shareQuery));
    const restored = resolveSharedResult(params);
    expect(restored).not.toBeNull();
    expect(restored?.heading).toBe(original.heading);
    expect(restored?.colors).toEqual(original.colors);
    expect(restored?.pillar).toBe(original.pillar);
    expect(restored?.shareQuery).toBe(original.shareQuery);
  });

  it("rejects unknown or impossible pillar ids in share links", () => {
    expect(resolveSharedResult({ tradition: "chinese", theme: "calm", pillar: "jia-chou" })).toBeNull();
    expect(resolveSharedResult({ tradition: "chinese", theme: "calm", pillar: "ding-wei-extra" })).toBeNull();
    expect(resolveSharedResult({ tradition: "chinese", theme: "calm", pillar: "dragon" })).toBeNull();
    expect(resolveSharedResult({ tradition: "chinese", theme: "calm" })).toBeNull();
    expect(resolveSharedResult({ tradition: "chinese", theme: "calm", pillar: "ding-wei" })?.heading).toBe(
      "Fire Goat · Calm",
    );
  });
});

describe("validation", () => {
  it("requires a theme", () => {
    const outcome = calculateLuckyColors({ tradition: "general", theme: "" }, { today: TODAY });
    expect(outcome.ok).toBe(false);
    if (!outcome.ok) expect(outcome.errors.theme).toBeTruthy();
  });

  it("rejects unknown themes and traditions", () => {
    const badTheme = calculateLuckyColors({ tradition: "general", theme: "wealth" }, { today: TODAY });
    expect(badTheme.ok).toBe(false);
    if (!badTheme.ok) expect(badTheme.errors.theme).toBeTruthy();

    const badTradition = calculateLuckyColors({ tradition: "mayan", theme: "calm" }, { today: TODAY });
    expect(badTradition.ok).toBe(false);
    if (!badTradition.ok) expect(badTradition.errors.tradition).toBeTruthy();
  });

  it("requires a birth date for the Western zodiac mode", () => {
    const outcome = calculateLuckyColors({ tradition: "western", theme: "calm", birthDate: "" }, { today: TODAY });
    expect(outcome.ok).toBe(false);
    if (!outcome.ok) expect(outcome.errors.birthDate).toMatch(/date of birth/i);
  });

  it("rejects impossible dates such as 2027-02-29", () => {
    const outcome = calculateLuckyColors(
      { tradition: "western", theme: "calm", birthDate: "2027-02-29" },
      { today: TODAY },
    );
    expect(outcome.ok).toBe(false);
    if (!outcome.ok) expect(outcome.errors.birthDate).toMatch(/does not exist/i);
  });

  it("rejects future birth dates", () => {
    const outcome = calculateLuckyColors(
      { tradition: "western", theme: "calm", birthDate: "2027-01-01" },
      { today: TODAY },
    );
    expect(outcome.ok).toBe(false);
    if (!outcome.ok) expect(outcome.errors.birthDate).toMatch(/future/i);

    const today = okResult(
      calculateLuckyColors(
        { tradition: "western", theme: "calm", birthDate: "2026-12-31" },
        { today: TODAY },
      ),
    );
    expect(today.sign).toBe("capricorn");
  });

  it("offers all three traditions as available options", () => {
    const chinese = traditionOptions.find((o) => o.id === "chinese");
    expect(chinese).toBeDefined();
    expect(chinese?.available).toBe(true);
    expect(chinese?.description).toMatch(/Lunar New Year/i);
    expect(traditionOptions.filter((o) => o.available).map((o) => o.id)).toEqual([
      "western",
      "chinese",
      "general",
    ]);
  });
});

describe("share links", () => {
  it("never includes birth-date data", () => {
    const result = okResult(
      calculateLuckyColors(
        { tradition: "western", theme: "career", birthDate: "1984-11-09" },
        { today: TODAY },
      ),
    );
    const path = sharePathFor(result);
    expect(path).toBe("/lucky-color-calculator/?t=w&s=scorpio&th=career");
    for (const fragment of ["1984", "11", "09", "birth", "date"]) {
      expect(path.toLowerCase()).not.toContain(fragment.toLowerCase());
    }
    expect(Object.keys(Object.fromEntries(new URLSearchParams(result.shareQuery))).sort()).toEqual([
      "s",
      "t",
      "th",
    ]);
  });

  it("round-trips a shared Western result", () => {
    const original = okResult(
      calculateLuckyColors(
        { tradition: "western", theme: "creativity", birthDate: "1995-04-10" },
        { today: TODAY },
      ),
    );
    const params = Object.fromEntries(new URLSearchParams(original.shareQuery));
    const restored = resolveSharedResult(params);
    expect(restored).not.toBeNull();
    expect(restored?.heading).toBe(original.heading);
    expect(restored?.colors).toEqual(original.colors);
    expect(restored?.sign).toBe(original.sign);
    expect(restored?.shareQuery).toBe(original.shareQuery);
  });

  it("round-trips a shared general result", () => {
    const original = okResult(calculateLuckyColors({ tradition: "general", theme: "calm" }, { today: TODAY }));
    const params = Object.fromEntries(new URLSearchParams(original.shareQuery));
    const restored = resolveSharedResult(params);
    expect(restored?.heading).toBe(original.heading);
    expect(restored?.colors).toEqual(original.colors);
  });

  it("ignores invalid or incomplete share parameters instead of guessing", () => {
    expect(resolveSharedResult({ tradition: "western", theme: "calm" })).toBeNull();
    expect(resolveSharedResult({ tradition: "western", sign: "leo" })).toBeNull();
    expect(resolveSharedResult({ tradition: "general", theme: "luck" })).toBeNull();
    expect(resolveSharedResult({ tradition: "chinese", sign: "goat", theme: "calm" })).toBeNull();
    expect(resolveSharedResult({})).toBeNull();
    // A birth date smuggled into a shared link is ignored because it is not a recognized parameter.
    const smuggled = { tradition: "western", sign: "leo", theme: "calm", birthDate: "1990-07-23" };
    const withDate = resolveSharedResult(smuggled);
    expect(withDate?.mode).toBe("western");
    expect(withDate?.shareQuery).not.toContain("1990");
  });

  it("treats general mode as general even if a sign parameter is present", () => {
    const result = resolveSharedResult({ tradition: "general", sign: "leo", theme: "love" });
    expect(result?.mode).toBe("general");
    expect(result?.shareQuery).toBe("t=g&th=love");
  });
});

describe("short share links", () => {
  it("builds compact links that land on the calculator page", () => {
    const western = okResult(
      calculateLuckyColors({ tradition: "western", theme: "love", birthDate: "1990-07-23" }, { today: TODAY }),
    );
    const chinese = okResult(
      calculateLuckyColors({ tradition: "chinese", theme: "calm", birthDate: "1990-07-23" }, { today: TODAY }),
    );
    const general = okResult(calculateLuckyColors({ tradition: "general", theme: "career" }, { today: TODAY }));

    expect(sharePathFor(western)).toBe("/lucky-color-calculator/?t=w&s=leo&th=love");
    expect(sharePathFor(chinese)).toBe("/lucky-color-calculator/?t=c&p=geng-wu&th=calm");
    expect(sharePathFor(general)).toBe("/lucky-color-calculator/?t=g&th=career");
  });

  it("resolves short search strings for all three modes", () => {
    expect(resolveSharedSearch("?t=w&s=leo&th=love")?.heading).toBe("Leo · Love");
    expect(resolveSharedSearch("t=c&p=geng-wu&th=calm")?.heading).toBe("Metal Horse · Calm");
    expect(resolveSharedSearch("?t=g&th=career")?.mode).toBe("general");
  });

  it("keeps legacy long links working", () => {
    expect(resolveSharedSearch("?tradition=western&sign=leo&theme=love")?.heading).toBe("Leo · Love");
    expect(resolveSharedSearch("?tradition=chinese&pillar=ding-wei&theme=calm")?.heading).toBe(
      "Fire Goat · Calm",
    );
    expect(resolveSharedSearch("?tradition=general&theme=career")?.mode).toBe("general");
  });

  it("ignores a birth date smuggled into a short link", () => {
    const result = resolveSharedSearch("?t=w&s=leo&th=love&birthDate=1990-07-23&bd=1990-07-23");
    expect(result?.heading).toBe("Leo · Love");
    expect(result?.shareQuery).toBe("t=w&s=leo&th=love");
  });

  it("rejects unknown tradition codes and invalid short values", () => {
    expect(resolveSharedSearch("?t=x&s=leo&th=love")).toBeNull();
    expect(resolveSharedSearch("?t=w&s=nope&th=love")).toBeNull();
    expect(resolveSharedSearch("?t=c&p=nope&th=love")).toBeNull();
    expect(resolveSharedSearch("?t=w&s=leo&th=nope")).toBeNull();
    expect(resolveSharedSearch("")).toBeNull();
  });
});
