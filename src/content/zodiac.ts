import { REVIEWED_AT } from "./recommendations";
import { sources } from "./sources";
import type {
  Color,
  Recommendation,
  ZodiacElement,
  ZodiacGuide,
  ZodiacSignSlug,
} from "./types";

type ZodiacSeed = {
  slug: ZodiacSignSlug;
  name: string;
  dateRange: string;
  element: ZodiacElement;
  editorialNote: string;
  colors: [Color, Color];
};

export const ZODIAC_DISCLAIMER =
  "An editorial palette inspired by the sign's classical element and common color symbolism. No birth chart, planet or house is calculated, and no outcome is implied.";

const seed: ZodiacSeed[] = [
  {
    slug: "aries",
    name: "Aries",
    dateRange: "Mar 21 – Apr 19",
    element: "Fire",
    editorialNote:
      "Aries is a Fire sign, so this palette leads with a clear, high-energy red and tempers it with a warm stone grey.",
    colors: [
      {
        name: "Signal Red",
        hex: "#C2402F",
        meaning:
          "A saturated red that matches the sign's Fire element and its association with momentum and directness.",
        usageTips: ["A jacket, cap or water bottle", "One bold accessory against neutrals"],
      },
      {
        name: "Flint Stone",
        hex: "#6B655C",
        meaning: "A warm grey that grounds the red and keeps the pairing wearable.",
        usageTips: ["Knitwear, trousers or a watch strap", "Canvas bags and sneakers"],
      },
    ],
  },
  {
    slug: "taurus",
    name: "Taurus",
    dateRange: "Apr 20 – May 20",
    element: "Earth",
    editorialNote:
      "Taurus is an Earth sign, so the palette is built from natural, grounded tones: moss green and fired clay.",
    colors: [
      {
        name: "Moss Green",
        hex: "#5C7248",
        meaning:
          "An earthy green tied to the sign's Earth element and to growth and patience in common color symbolism.",
        usageTips: ["A linen shirt, plant pot or notebook", "Rich green as a single accent in a neutral room"],
      },
      {
        name: "Terracotta Clay",
        hex: "#B0663F",
        meaning: "A warm fired-clay brown that pairs naturally with moss green.",
        usageTips: ["Ceramics, a bag or a cushion cover", "Warm-toned leather goods"],
      },
    ],
  },
  {
    slug: "gemini",
    name: "Gemini",
    dateRange: "May 21 – Jun 20",
    element: "Air",
    editorialNote:
      "Gemini is an Air sign associated with communication, so the palette pairs a bright yellow with a clear, talkative blue.",
    colors: [
      {
        name: "Saffron Yellow",
        hex: "#D9A521",
        meaning: "A lively yellow, the shade most often linked to curiosity and quick thinking.",
        usageTips: ["A scarf, phone case or notebook", "One bright object on a desk"],
      },
      {
        name: "Meridian Blue",
        hex: "#4E7C99",
        meaning: "A clear sky blue that keeps the yellow from tipping into fussiness.",
        usageTips: ["Shirts, mugs or a plant pot", "Bedding accents"],
      },
    ],
  },
  {
    slug: "cancer",
    name: "Cancer",
    dateRange: "Jun 21 – Jul 22",
    element: "Water",
    editorialNote:
      "Cancer is a Water sign, so the palette uses soft, tidal tones: sea glass and pearl.",
    colors: [
      {
        name: "Sea Glass",
        hex: "#7FA8A0",
        meaning: "A muted green-blue that echoes shallow water and the sign's Water element.",
        usageTips: ["Tote bag, bathroom tiles or stationery", "A soothing throw or towel"],
      },
      {
        name: "Pearl Shell",
        hex: "#EFE6D8",
        meaning: "A warm off-white that gives the green-blue room to breathe.",
        usageTips: ["Bedding, ceramics and basics", "Paper stock for cards and prints"],
      },
    ],
  },
  {
    slug: "leo",
    name: "Leo",
    dateRange: "Jul 23 – Aug 22",
    element: "Fire",
    editorialNote:
      "Leo is a Fire sign, so gold takes the center and a deep plum adds contrast and a little drama.",
    colors: [
      {
        name: "Sun Gold",
        hex: "#D49A2A",
        meaning:
          "A bright golden yellow — the color most consistently paired with Leo in popular astrology, echoing its ruling Sun.",
        usageTips: ["A statement accessory: earrings, hair clip or bag charm", "A warm lamp shade or frame"],
      },
      {
        name: "Royal Plum",
        hex: "#5C2C4A",
        meaning: "A deep purple-red that stops the gold from feeling flat.",
        usageTips: ["Evening wear or velvet fabric", "A phone case or notebook"],
      },
    ],
  },
  {
    slug: "virgo",
    name: "Virgo",
    dateRange: "Aug 23 – Sep 22",
    element: "Earth",
    editorialNote:
      "Virgo is an Earth sign often linked with care and order, so the palette stays calm: sage and linen.",
    colors: [
      {
        name: "Sage Leaf",
        hex: "#8A9A5B",
        meaning: "A soft, greyed green that fits Virgo's Earth element without feeling heavy.",
        usageTips: ["Shirts, desk accessories or a small wall", "A herb pot on a windowsill"],
      },
      {
        name: "Linen Beige",
        hex: "#DCCFB6",
        meaning: "A quiet neutral that supports sage and suits simple, practical styling.",
        usageTips: ["Tote bags, curtains and notebooks", "Basic tees and bedding"],
      },
    ],
  },
  {
    slug: "libra",
    name: "Libra",
    dateRange: "Sep 23 – Oct 22",
    element: "Air",
    editorialNote:
      "Libra is an Air sign associated with balance, so the palette sits at the softer edges of pink and blue.",
    colors: [
      {
        name: "Dusty Rose",
        hex: "#D2A29A",
        meaning: "A softened pink that reads as balanced rather than sweet.",
        usageTips: ["Blouses, ribbons and soft furnishings", "A painterly print or phone case"],
      },
      {
        name: "Slate Blue",
        hex: "#5A6C88",
        meaning: "A composed blue-grey that balances the pink and suits Libra's Air element.",
        usageTips: ["Trousers, mugs or a phone case", "A calm background for a shelf"],
      },
    ],
  },
  {
    slug: "scorpio",
    name: "Scorpio",
    dateRange: "Oct 23 – Nov 21",
    element: "Water",
    editorialNote:
      "Scorpio is a Water sign, so the palette goes deep: oxblood and midnight teal.",
    colors: [
      {
        name: "Oxblood",
        hex: "#6E2130",
        meaning: "A dark wine-red that fits the sign's reputation for intensity and its Water element.",
        usageTips: ["Leather goods, nail polish or a heavy scarf", "A single dark accent wall"],
      },
      {
        name: "Midnight Teal",
        hex: "#143E44",
        meaning: "A near-black teal that adds depth and pairs well with oxblood.",
        usageTips: ["Coats, phone cases or a moody accent wall", "A velvet cushion in winter"],
      },
    ],
  },
  {
    slug: "sagittarius",
    name: "Sagittarius",
    dateRange: "Nov 22 – Dec 21",
    element: "Fire",
    editorialNote:
      "Sagittarius is a Fire sign linked with travel and exploration, so the palette pairs violet with a traveler's amber.",
    colors: [
      {
        name: "Traveler's Violet",
        hex: "#6B4C9A",
        meaning: "A saturated violet, the color most often paired with Sagittarius in popular astrology.",
        usageTips: ["A scarf, backpack or journal", "A passport cover or luggage tag"],
      },
      {
        name: "Amber Trail",
        hex: "#D08A2E",
        meaning: "A warm amber that echoes Fire and keeps the violet from feeling cold.",
        usageTips: ["Sunglasses, leather accents or a water bottle", "Warm-toned beads or buttons"],
      },
    ],
  },
  {
    slug: "capricorn",
    name: "Capricorn",
    dateRange: "Dec 22 – Jan 19",
    element: "Earth",
    editorialNote:
      "Capricorn is an Earth sign associated with structure, so the palette is dark and steady: charcoal and pine.",
    colors: [
      {
        name: "Charcoal Ink",
        hex: "#2E2C29",
        meaning: "A solid near-black that suits the sign's Earth element and practical reputation.",
        usageTips: ["Tailoring, watches or a laptop sleeve", "Everyday shoes and belts"],
      },
      {
        name: "Pine Green",
        hex: "#2F5A4A",
        meaning: "A deep green that adds richness to charcoal without breaking the calm.",
        usageTips: ["Knitwear, plants or a notebook", "A dark green wall or cabinet"],
      },
    ],
  },
  {
    slug: "aquarius",
    name: "Aquarius",
    dateRange: "Jan 20 – Feb 18",
    element: "Air",
    editorialNote:
      "Aquarius is an Air sign associated with originality, so the palette sets an unexpected aqua against deep indigo.",
    colors: [
      {
        name: "Electric Aqua",
        hex: "#2E8C9A",
        meaning: "A bright blue-green that fits the sign's forward-looking, Air-sign reputation.",
        usageTips: ["A water bottle, phone case or sneakers", "A bright accent on a desk"],
      },
      {
        name: "Deep Indigo",
        hex: "#3B3F7A",
        meaning: "A dark blue-violet that gives the aqua a stable base.",
        usageTips: ["Jeans, backpacks or bedding", "Notebook covers and cable tidy accents"],
      },
    ],
  },
  {
    slug: "pisces",
    name: "Pisces",
    dateRange: "Feb 19 – Mar 20",
    element: "Water",
    editorialNote:
      "Pisces is a Water sign often linked with imagination, so the palette drifts between seafoam and lavender.",
    colors: [
      {
        name: "Seafoam",
        hex: "#6FB3A8",
        meaning: "A soft blue-green that matches the sign's Water element and dreamy reputation.",
        usageTips: ["Scarves, candles or stationery", "A bathroom or bedroom accent"],
      },
      {
        name: "Soft Lavender",
        hex: "#A99BC4",
        meaning: "A gentle purple that adds a dreamlike note beside the seafoam.",
        usageTips: ["Bedding, a journal or a phone case", "Dried flowers in a lavender jar"],
      },
    ],
  },
];

const METHODOLOGY =
  "Each sign gets two colors chosen by our editors to reflect its classical element and common color symbolism. The palette is editorial: no ephemeris, natal chart or planetary position is used, and no outcome is promised.";

export const zodiacRecommendations: Recommendation[] = seed.map((s) => ({
  id: `${s.slug}-2027-editorial-palette`,
  year: 2027,
  title: `${s.name} — editorial color palette`,
  tradition: `Editorial inspiration (${s.element} sign color theme)`,
  provenance: "astrological-editorial",
  methodology: METHODOLOGY,
  sourceName: sources.astrologicalSign.label,
  sourceUrl: sources.astrologicalSign.url,
  reviewedAt: REVIEWED_AT,
  colors: s.colors,
  disclaimer: ZODIAC_DISCLAIMER,
}));

export const zodiacGuides: ZodiacGuide[] = seed.map((s) => ({
  slug: s.slug,
  name: s.name,
  dateRange: s.dateRange,
  element: s.element,
  recommendationId: `${s.slug}-2027-editorial-palette`,
  editorialNote: s.editorialNote,
}));

const recommendationById = new Map(zodiacRecommendations.map((r) => [r.id, r]));

export function getZodiacRecommendation(guide: ZodiacGuide): Recommendation {
  const found = recommendationById.get(guide.recommendationId);
  if (!found) {
    throw new Error(`Missing recommendation for zodiac guide "${guide.slug}"`);
  }
  return found;
}

export function getZodiacGuide(slug: ZodiacSignSlug): ZodiacGuide {
  const found = zodiacGuides.find((g) => g.slug === slug);
  if (!found) {
    throw new Error(`Unknown zodiac sign "${slug}"`);
  }
  return found;
}
