import { describe, expect, it } from "vitest";
import { themes } from "@/content/themes";
import { zodiacGuides } from "@/content/zodiac";
import { hexToRgb } from "./color";
import {
  calculateLuckyColors,
  resolveSharedResult,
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
      expect(result.shareQuery).toBe(`tradition=general&theme=${theme.id}`);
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
    expect(result.shareQuery).toBe("tradition=western&sign=leo&theme=love");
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

    const badTradition = calculateLuckyColors({ tradition: "chinese", theme: "calm" }, { today: TODAY });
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

  it("keeps the Chinese zodiac option visible but disabled", () => {
    const chinese = traditionOptions.find((o) => o.id === "chinese");
    expect(chinese).toBeDefined();
    expect(chinese?.available).toBe(false);
    expect(traditionOptions.filter((o) => o.available).map((o) => o.id)).toEqual(["western", "general"]);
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
    expect(path).toBe("/lucky-color-calculator/?tradition=western&sign=scorpio&theme=career");
    for (const fragment of ["1984", "11", "09", "birth", "date"]) {
      expect(path.toLowerCase()).not.toContain(fragment.toLowerCase());
    }
    expect(Object.keys(Object.fromEntries(new URLSearchParams(result.shareQuery))).sort()).toEqual([
      "sign",
      "theme",
      "tradition",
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
    expect(result?.shareQuery).toBe("tradition=general&theme=love");
  });
});
