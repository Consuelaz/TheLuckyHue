import type { ZodiacSignSlug } from "./types";

/**
 * Page copy for the 12 individual Western zodiac sign guides.
 *
 * Each page keeps the same rules as the hub: the palette is an editorial,
 * element-inspired choice, clearly labeled and never presented as a chart
 * reading or a forecast. The copy here is deliberately sign-specific so the
 * pages are not thin duplicates of one another.
 */
export type SignPageCopy = {
  slug: ZodiacSignSlug;
  /** Title without the " | Lucky Colors" layout suffix. Keep under ~52 characters. */
  metaTitle: string;
  /** Meta description, roughly 140-158 characters. */
  metaDescription: string;
  /** Opening paragraph under the H1. */
  lead: string;
  /** Two short paragraphs about the sign's element and the palette's reasoning. */
  paragraphs: [string, string];
};

export const ZODIAC_SIGN_BASE_PATH = "/2027-lucky-colors-by-zodiac";

/** Canonical page path (without trailing slash) for a sign guide. */
export function zodiacSignPath(slug: ZodiacSignSlug): string {
  return `${ZODIAC_SIGN_BASE_PATH}/${slug}`;
}

/** Static Open Graph card for a sign guide. */
export function zodiacSignOgImage(slug: ZodiacSignSlug): string {
  return `/og/zodiac/${slug}.png`;
}

export const signPageCopy: Record<ZodiacSignSlug, SignPageCopy> = {
  aries: {
    slug: "aries",
    metaTitle: "Aries Lucky Colors for 2027: Signal Red & Stone",
    metaDescription:
      "Aries lucky colors for 2027: Signal Red and Flint Stone, an editorial Fire-sign palette with the reasoning behind it, theme pairings and calculator links.",
    lead: "Aries opens the zodiac calendar and the Fire group. Our 2027 palette for the sign is Signal Red and Flint Stone — an editorial pairing built from its element and familiar symbolism, not a forecast.",
    paragraphs: [
      "In the commonly used tropical table, Aries runs from March 21 to April 19 and sits in the Fire element alongside Leo and Sagittarius. Popular astrology tends to describe Aries through momentum, directness and a willingness to go first, which is why we chose a clear, saturated red rather than a muted one.",
      "Flint Stone, a warm stone grey, keeps the red wearable. It is the quiet half of the pair — knitwear, canvas or a watch strap — and leaves the red for one item you actually want people to notice. That balance is the idea of the palette: bold color with calm surroundings.",
    ],
  },
  taurus: {
    slug: "taurus",
    metaTitle: "Taurus Lucky Colors for 2027: Moss Green & Clay",
    metaDescription:
      "Taurus lucky colors for 2027: Moss Green and Terracotta Clay, an editorial Earth-sign palette with reasoning, theme pairings and calculator links.",
    lead: "Taurus is the first Earth sign in the zodiac calendar, and its 2027 palette stays close to the ground: Moss Green and Terracotta Clay.",
    paragraphs: [
      "Taurus runs from April 20 to May 20 and belongs to the Earth element. Popular astrology links the sign with patience, steadiness and an appreciation for things that last — ideas that translate naturally into muted, natural colors and honest materials rather than bright signals.",
      "Moss Green carries the growth side of Earth; Terracotta Clay adds warmth and a craft-like feel. Together they suit interiors, ceramics and everyday clothing better than almost any other pairing on this site, which is why these two were chosen for the sign.",
    ],
  },
  gemini: {
    slug: "gemini",
    metaTitle: "Gemini Lucky Colors for 2027: Saffron & Meridian",
    metaDescription:
      "Gemini lucky colors for 2027: Saffron Yellow and Meridian Blue, an editorial Air-sign palette with reasoning, theme pairings and calculator links.",
    lead: "Gemini belongs to the Air element, and its 2027 palette pairs Saffron Yellow with Meridian Blue — bright, clear colors for a sign associated with talk and curiosity.",
    paragraphs: [
      "Gemini's dates are May 21 to June 20 in the tropical table, and it shares the Air element with Libra and Aquarius. Popular astrology describes the sign as quick, communicative and curious about many things at once; yellow and blue are the colors most often reached for when describing that lively, airy quality.",
      "Saffron Yellow brings the spark, while Meridian Blue gives the eye somewhere to rest. Keep one as the accent and the other as the base — a blue shirt with a yellow scarf, or a yellow notebook on a blue desk — and the pair stays playful without becoming loud.",
    ],
  },
  cancer: {
    slug: "cancer",
    metaTitle: "Cancer Lucky Colors for 2027: Sea Glass & Pearl",
    metaDescription:
      "Cancer lucky colors for 2027: Sea Glass and Pearl Shell, a soft editorial Water-sign palette with reasoning, theme pairings and calculator links.",
    lead: "Cancer opens the summer and sits in the Water element. Its 2027 colors — Sea Glass and Pearl Shell — are soft and tidal rather than dramatic.",
    paragraphs: [
      "Cancer runs from June 21 to July 22 and is one of the three Water signs. Popular astrology connects it with home, memory and protectiveness, images that sit comfortably beside muted sea tones and warm shell whites.",
      "Sea Glass is a greyed green-blue that reads as calm in almost any light, and Pearl Shell is the off-white that lets it breathe. The pairing works best in textiles and ceramics — a towel, a throw, a favourite mug — where the colors are seen up close and often.",
    ],
  },
  leo: {
    slug: "leo",
    metaTitle: "Leo Lucky Colors for 2027: Sun Gold & Royal Plum",
    metaDescription:
      "Leo lucky colors for 2027: Sun Gold and Royal Plum, an editorial Fire-sign palette with reasoning, theme pairings and calculator links.",
    lead: "Leo is a Fire sign ruled, in popular astrology, by the Sun. Its 2027 palette gives the sign center stage: Sun Gold against a deep Royal Plum.",
    paragraphs: [
      "Leo's dates run from July 23 to August 22, and it shares the Fire element with Aries and Sagittarius. Gold and warm yellow are the colors most consistently paired with Leo in popular astrology, echoing the Sun; purple carries a long association with royalty and ceremony.",
      "We chose a deep plum rather than a brighter purple so the gold has something solid to sit against. Wear the gold as the statement — earrings, a bag charm, a lamp — and let the plum do the grounding. It is a palette built for contrast, not camouflage.",
    ],
  },
  virgo: {
    slug: "virgo",
    metaTitle: "Virgo Lucky Colors for 2027: Sage Leaf & Linen",
    metaDescription:
      "Virgo lucky colors for 2027: Sage Leaf and Linen Beige, a quiet editorial Earth-sign palette with reasoning, theme pairings and calculator links.",
    lead: "Virgo is an Earth sign known for attention to detail. Its 2027 colors, Sage Leaf and Linen Beige, are quiet on purpose.",
    paragraphs: [
      "Virgo spans August 23 to September 22 and belongs to the Earth element. Popular astrology ties the sign to craft, analysis and careful work, qualities that pair well with the soft, utilitarian tones of herbs and unbleached cloth.",
      "Sage Leaf is a greyed green that feels considered rather than showy; Linen Beige is a pale neutral that keeps it light. The two are easy to live with in stationery, workwear and desk objects — the places where a Virgo palette is most likely to be used.",
    ],
  },
  libra: {
    slug: "libra",
    metaTitle: "Libra Lucky Colors for 2027: Dusty Rose & Slate",
    metaDescription:
      "Libra lucky colors for 2027: Dusty Rose and Slate Blue, a balanced editorial Air-sign palette with reasoning, theme pairings and calculator links.",
    lead: "Libra is an Air sign associated with balance. Its 2027 palette holds two quiet opposites together: Dusty Rose and Slate Blue.",
    paragraphs: [
      "Libra runs from September 23 to October 22 and shares the Air element with Gemini and Aquarius. Popular astrology describes the sign through partnership, aesthetics and a search for equilibrium — the reason this palette leans on a soft pink and a cool blue that temper each other.",
      "Dusty Rose is warm without being sweet, and Slate Blue is calm without being cold. Put them together in roughly equal amounts — a rose top with blue denim, or blue bedding with a rose cushion — and the balance the sign is known for becomes something you can actually see.",
    ],
  },
  scorpio: {
    slug: "scorpio",
    metaTitle: "Scorpio Lucky Colors for 2027: Oxblood & Teal",
    metaDescription:
      "Scorpio lucky colors for 2027: Oxblood and Midnight Teal, a deep editorial Water-sign palette with reasoning, themes and calculator links.",
    lead: "Scorpio gets the darkest palette of the twelve: Oxblood and Midnight Teal, both deep and both saturated.",
    paragraphs: [
      "Scorpio runs from October 23 to November 21 and belongs to the Water element. Popular astrology links it with intensity, privacy and transformation; rather than pale sea tones, we read that as deep water and dark red — colors that absorb light instead of reflecting it.",
      "Oxblood is a dark, wine-leaning red; Midnight Teal is an almost-black blue-green. Used together they feel formal and a little dramatic, so let one lead at a time: a coat in oxblood, a notebook in teal, or the pair against plain white in a room.",
    ],
  },
  sagittarius: {
    slug: "sagittarius",
    metaTitle: "Sagittarius Lucky Colors for 2027: Violet & Amber",
    metaDescription:
      "Sagittarius lucky colors for 2027: Traveler's Violet and Amber Trail, an editorial Fire-sign palette with reasoning, themes and calculator links.",
    lead: "Sagittarius closes the autumn in Fire, and its 2027 palette mixes an unexpected pair: Traveler's Violet and Amber Trail.",
    paragraphs: [
      "Sagittarius runs from November 22 to December 21 and shares the Fire element with Aries and Leo. Popular astrology describes it through travel, curiosity and a taste for the open road — themes that suggested a violet and a warm amber rather than a literal red.",
      "Traveler's Violet is a medium purple with a slightly dusty edge; Amber Trail is the orange-gold of late sunlight. They sit opposite each other on the color wheel, which makes the pairing feel adventurous. Keep the amber for something small and warm, and let violet take the larger surface.",
    ],
  },
  capricorn: {
    slug: "capricorn",
    metaTitle: "Capricorn Lucky Colors for 2027: Charcoal & Pine",
    metaDescription:
      "Capricorn lucky colors for 2027: Charcoal Ink and Pine Green, a sober editorial Earth-sign palette with reasoning, theme pairings and calculator links.",
    lead: "Capricorn is an Earth sign that reads as structure and restraint, so its 2027 palette is the most sober of the twelve: Charcoal Ink and Pine Green.",
    paragraphs: [
      "Capricorn's dates run from December 22 to January 19, straddling the new year, and it belongs to the Earth element. Popular astrology associates the sign with ambition, discipline and long horizons — qualities we translated into a dark neutral and a deep evergreen instead of soft clay.",
      "Charcoal Ink is nearly black and easy to keep in a wardrobe; Pine Green gives it a subtle color note that feels grown-up in a room or on a jacket. If the pair looks too serious, a muted theme accent from the calculator softens it without breaking the mood.",
    ],
  },
  aquarius: {
    slug: "aquarius",
    metaTitle: "Aquarius Lucky Colors for 2027: Aqua & Indigo",
    metaDescription:
      "Aquarius lucky colors for 2027: Electric Aqua and Deep Indigo, an editorial Air-sign palette with reasoning, theme pairings and calculator links.",
    lead: "Aquarius is an Air sign linked with the future and with collective projects. Its 2027 colors, Electric Aqua and Deep Indigo, feel a little like a screen at dusk.",
    paragraphs: [
      "Aquarius spans January 20 to February 18 and shares the Air element with Gemini and Libra. Popular astrology describes it as inventive, independent and community-minded — a portrait that fits cooler, tech-leaning blues far better than the warm tones used for Leo or Aries.",
      "Electric Aqua is a bright blue-green that supplies the spark; Deep Indigo is the stable midnight-blue base that carries it. The combination is easy to use in accessories and stationery: a bright aqua bottle or cable sits neatly on an indigo desk mat or notebook.",
    ],
  },
  pisces: {
    slug: "pisces",
    metaTitle: "Pisces Lucky Colors for 2027: Seafoam & Lavender",
    metaDescription:
      "Pisces lucky colors for 2027: Seafoam and Soft Lavender, a pale editorial Water-sign palette with reasoning, theme pairings and calculator links.",
    lead: "Pisces closes the zodiac calendar in Water. Its 2027 palette — Seafoam and Soft Lavender — is the palest and dreamiest of the twelve.",
    paragraphs: [
      "Pisces runs from February 19 to March 20 and is the last sign in the tropical table. Popular astrology ties it to imagination, empathy and fluidity, associations that fit sea-glass greens and soft, slightly misty purples.",
      "Seafoam is a quiet blue-green; Soft Lavender is a low-saturation lilac that sits gently beside it. Try the pair in bedding, journal covers or a small painted corner of a room — places where a soft, unhurried palette can do its work.",
    ],
  },
};

/** All sign-page copy in zodiac order. */
export const signPageCopies: SignPageCopy[] = Object.values(signPageCopy);
