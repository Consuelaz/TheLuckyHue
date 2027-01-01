import type { ThemeId } from "./types";

/**
 * Page copy for the four theme guides. The palettes and accents themselves live
 * in `themes.ts` and are shared with the calculator, so these pages can never
 * drift from what the calculator returns. Everything here is explicitly
 * editorial: no tradition is claimed for the theme colors.
 */
export type ThemePageCopy = {
  id: ThemeId;
  /** Title without the " | Lucky Colors" layout suffix. Keep under ~50 characters. */
  metaTitle: string;
  /** Meta description, roughly 140-158 characters. */
  metaDescription: string;
  /** Opening paragraph under the H1. */
  lead: string;
  /** Two short paragraphs about the palette and how to use it. */
  paragraphs: [string, string];
  /** Answer to "are these traditional lucky colors?" — theme-specific wording. */
  faqTraditional: string;
};

export const THEME_BASE_PATH = "/lucky-color-themes";

/** Canonical page path (without trailing slash) for a theme guide. */
export function themePath(id: ThemeId): string {
  return `${THEME_BASE_PATH}/${id}`;
}

/** Static Open Graph card for a theme guide. */
export function themeOgImage(id: ThemeId): string {
  return `/og/themes/${id}.png`;
}

export const themePages: Record<ThemeId, ThemePageCopy> = {
  love: {
    id: "love",
    metaTitle: "Lucky Colors for Love in 2027: Rosewood & Blush",
    metaDescription:
      "Lucky colors for love in 2027: Rosewood, Warm Blush and Oat Cream — the editorial love palette, zodiac pairings for all 12 signs, and calculator links.",
    lead: "The love theme is built around warmth you can live with: Rosewood as the anchor, Warm Blush to soften it and Oat Cream to let both breathe.",
    paragraphs: [
      "Rosewood is a dusty, warm red rather than a bright one — closer to dried flowers than to a warning light. Warm Blush and Oat Cream keep it from tipping into greeting-card territory, so the trio works as well in a bedroom in November as it does on an envelope in February.",
      "It is an editorial theme, not a traditional formula: no classical text ties these three colors to love, and we do not claim one. Use it for a shared room, a gift, stationery or an outfit when you want the association without a promise. The accent is the same Rosewood, which is what gets added when you pair the love theme with a zodiac sign in the calculator.",
    ],
    faqTraditional:
      "Not in the sense of a classical system. Red and pink carry love associations in many cultures, but the specific trio of Rosewood, Warm Blush and Oat Cream was chosen by our editors as a modern styling palette, and the page labels it as editorial rather than traditional.",
  },
  career: {
    id: "career",
    metaTitle: "Lucky Colors for Career in 2027: Navy & Brass",
    metaDescription:
      "Lucky colors for career in 2027: Slate Navy, Studio Brass and Limestone — the editorial career palette, zodiac pairings for 12 signs and calculator links.",
    lead: "The career theme is a workday palette: Slate Navy as the anchor, Studio Brass for contrast and Limestone to keep it light.",
    paragraphs: [
      "Slate Navy reads as steady in almost any workplace, which is why it anchors the palette rather than a brighter blue. Studio Brass adds a muted metallic note — the color of a good pen or a drawer pull — and Limestone rounds the set out as a warm grey that works on paper, walls and screens.",
      "No tradition assigns these three colors to ambition, and we do not pretend otherwise: this is an editorial palette for a professional look that is not all black and grey. In the calculator the career accent is Studio Brass, added to a zodiac sign's two colors when you pick Career, or to a year pillar's element colors in Chinese zodiac mode.",
    ],
    faqTraditional:
      "No. Navy and brass are common in professional dress and interiors, but that is a modern design convention rather than a classical color system. Our career trio is an editorial choice, reviewed like the rest of the site's palettes.",
  },
  creativity: {
    id: "creativity",
    metaTitle: "Lucky Colors for Creativity in 2027",
    metaDescription:
      "Lucky colors for creativity in 2027: Marigold, Ink Teal and Paper White — the editorial creativity palette, zodiac pairings, and calculator links.",
    lead: "The creativity theme leads with Marigold, a bright orange that behaves like a highlighter, against deep Ink Teal and a clean Paper White.",
    paragraphs: [
      "Orange and teal sit opposite each other on the color wheel, which is why the pairing feels active without being chaotic. Paper White gives both somewhere to rest — useful when the colored objects are a sketchbook, a marker set or a desk planter rather than a whole room.",
      "This is an editorial palette about getting ideas moving, not a claim that a color makes anyone more creative. The accent is Marigold: choose Creativity in the calculator to add it to a zodiac sign's two colors, or use the three-color general palette above on its own.",
    ],
    faqTraditional:
      "No classical text links these particular colors to creativity. Orange and yellow appear in modern design as attention colors, but the Marigold, Ink Teal and Paper White trio is our editors' choice and is labeled editorial wherever it appears.",
  },
  calm: {
    id: "calm",
    metaTitle: "Lucky Colors for Calm in 2027: Harbor Blue & Sage",
    metaDescription:
      "Lucky colors for calm in 2027: Harbor Blue, Mist Sage and Warm Sand — the editorial calm palette, zodiac pairings for all 12 signs, and calculator links.",
    lead: "The calm theme is deliberately low-stimulus: Harbor Blue, Mist Sage and Warm Sand.",
    paragraphs: [
      "Harbor Blue is a desaturated blue-grey, Mist Sage is a soft green with a little grey in it, and Warm Sand keeps the pair from feeling clinical. None of the three is saturated enough to demand attention, which is the whole point of the palette.",
      "We do not claim these colors lower stress or treat anything — they are simply quiet choices for a bedroom, a reading corner or a desk. The accent is Harbor Blue, which the calculator adds to a zodiac sign's colors when you choose Calm, and to a year pillar's colors in Chinese zodiac mode.",
    ],
    faqTraditional:
      "No. Soft blues and greens have long been used in interiors to suggest quiet, but that is a design habit rather than a classical color system. Our calm trio is an editorial palette, not a therapeutic claim and not a traditional formula.",
  },
};

export const themePageCopies: ThemePageCopy[] = Object.values(themePages);
