import { sources } from "./sources";
import type { Color, Recommendation } from "./types";

export const REVIEWED_AT = "2026-12-31";

/** Shared caveat attached to every 2027 palette. */
export const PALETTE_DISCLAIMER =
  "For cultural exploration and styling inspiration only. Traditional five-element associations describe a framework, not a prediction, and no color is claimed to cause good or bad outcomes.";

/**
 * 2027 palette #1 — the traditional frame.
 * Traditional five-color (wuse) correspondences applied literally to the
 * Ding Wei (Fire Goat) stem and branch. Sources: Color in Chinese culture /
 * Wuxing (Chinese philosophy). This is not a Feng Shui prescription or a
 * BaZi chart reading.
 */
const fiveColor2027: Color[] = [
  {
    name: "Vermilion",
    hex: "#BF3B2B",
    meaning:
      "In the five-color system red (chi) belongs to Fire and the south. The 2027 heavenly stem Ding is Yin Fire, so red is the color most directly attached to the year's stem.",
    usageTips: [
      "A scarf, pocket square or phone case in a clear red",
      "One red cushion or vase in an otherwise neutral room",
    ],
  },
  {
    name: "Loess Yellow",
    hex: "#D4A13C",
    meaning:
      "Yellow (huang) belongs to Earth and the center. The 2027 earthly branch Wei is an Earth branch, which is why this ochre yellow sits alongside red in a literal five-element reading of Ding Wei.",
    usageTips: [
      "Knitwear or a tote bag in ochre",
      "Ceramics, candles or stationery in warm yellow",
    ],
  },
  {
    name: "Ink Black",
    hex: "#232120",
    meaning:
      "Black (hei) belongs to Water, the element that controls Fire in the five-element cycle. It is included as a balancing neutral for contrast — not because the 2027 stem or branch points to it.",
    usageTips: [
      "Trousers, a coat or a bag to ground the warm colors",
      "Ink-black frames or a watch strap next to red or yellow",
    ],
  },
];

export const fiveColorRecommendation: Recommendation = {
  id: "2027-five-color-ding-wei",
  year: 2027,
  title: "Five-color symbolism for Ding Wei (Fire Goat)",
  tradition: "Chinese five-color symbolism (wuse) applied to the Ding Wei year",
  provenance: "traditional",
  methodology:
    "The Chinese five-color system maps each of the five phases to a color: Wood to green-blue, Fire to red, Earth to yellow, Metal to white and Water to black. 2027 is the Ding Wei year: Ding (heavenly stem) is Yin Fire and Wei (earthly branch) is Earth. Reading those pairings literally gives red and yellow as the year's two associated colors. This is a straightforward application of published correspondences, not a BaZi chart, not a Feng Shui formula, and not a prediction. Many practitioners would not derive a 'lucky color for the year' from the stem and branch at all, so treat it as one traditional lens rather than a rule.",
  sourceName: sources.colorInChineseCulture.label,
  sourceUrl: sources.colorInChineseCulture.url,
  reviewedAt: REVIEWED_AT,
  colors: fiveColor2027,
  disclaimer: PALETTE_DISCLAIMER,
};

/**
 * 2027 palette #2 — editorial inspiration. No traditional claim is made.
 */
const editorial2027: Color[] = [
  {
    name: "Ochre Thread",
    hex: "#B9812F",
    meaning:
      "A warm, grounded yellow-brown that reads as autumn rather than holiday gold. Our editors chose it as the palette's single warm accent.",
    usageTips: [
      "A sweater, cardigan or bag that anchors an otherwise neutral outfit",
      "Terracotta-adjacent home accents such as a lamp base or vase",
    ],
  },
  {
    name: "Deep Juniper",
    hex: "#234A42",
    meaning:
      "A cool, quiet green-teal included as a counterweight to ochre, so the palette does not tip into all-warm territory.",
    usageTips: [
      "A coat, overshirt or notebook cover",
      "A painted door, picture frame or cabinet",
    ],
  },
  {
    name: "Chalk White",
    hex: "#EFE8DA",
    meaning:
      "A soft off-white that gives the two stronger colors room. Chosen for its low glare next to warm tones.",
    usageTips: ["Shirts, bedding and ceramics", "Wall paint or paper stock"],
  },
  {
    name: "Soft Charcoal",
    hex: "#2A2724",
    meaning:
      "The ink of the palette: a near-black with a touch of warmth that holds ochre, juniper and chalk together.",
    usageTips: ["Trousers, outerwear and leather goods", "Stationery and type on printed cards"],
  },
];

export const editorialRecommendation: Recommendation = {
  id: "2027-editorial-quiet-ochre",
  year: 2027,
  title: "Quiet Ochre — an editorial palette for 2027",
  tradition: "Editorial inspiration (no traditional source claimed)",
  provenance: "editorial",
  methodology:
    "Chosen by our editors as a wearable, low-contrast styling palette for the 2027–2028 season: one warm accent, one cool counterweight and two neutrals that mix easily in clothing, stationery and interiors. No classical text, element, chart or calendar is invoked, and no outcome is promised. It is simply a balanced palette that pairs well with the site's existing color guides.",
  reviewedAt: REVIEWED_AT,
  colors: editorial2027,
  disclaimer: PALETTE_DISCLAIMER,
};

/** All 2027 palettes, in the order they appear on the landing page. */
export const recommendations2027: Recommendation[] = [
  fiveColorRecommendation,
  editorialRecommendation,
];

export type ApplicationArea = {
  area: string;
  summary: string;
  ideas: string[];
};

/** Everyday ways to use palette colors — practical, low-stakes suggestions. */
export const everydayApplications: ApplicationArea[] = [
  {
    area: "Clothing",
    summary: "Start with one piece instead of a full outfit.",
    ideas: [
      "Swap a neutral scarf, knit or tee for your chosen accent color.",
      "Use the lightest palette color as a base and the strongest as a single accent.",
      "Pair a warm accent with charcoal or chalk white if the full palette feels loud.",
    ],
  },
  {
    area: "Accessories",
    summary: "Small surfaces are an easy place to test a color.",
    ideas: [
      "Phone case, watch strap, socks or a keyring in the accent shade.",
      "A tote or backpack in a mid-tone that works across outfits.",
      "A thin bracelet or hair clip as a low-commitment trial.",
    ],
  },
  {
    area: "Home accents",
    summary: "Add color through objects you can move later.",
    ideas: [
      "One cushion, throw or vase in the accent color on a neutral sofa or shelf.",
      "Candles, book spines or a print for a shelf that needs warmer color.",
      "Try the lightest palette color on a small wall first before committing.",
    ],
  },
  {
    area: "Desk and stationery",
    summary: "Use color where you spend focused time.",
    ideas: [
      "A notebook, pen or desk mat in the palette's strongest color.",
      "A printed card or wallpaper in the lightest shade as a background.",
      "Rotate one accent object each season rather than redecorating.",
    ],
  },
];
