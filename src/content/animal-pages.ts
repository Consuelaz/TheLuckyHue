/**
 * Page copy for the 12 individual Chinese zodiac animal guides.
 *
 * The facts on these pages come from the shared sexagenary-cycle library
 * (`src/lib/chinese-zodiac.ts`): each animal maps to one earthly branch, each
 * branch carries one of the five phases, and the 2027 year pillar is Ding Wei.
 * The copy below only supplies the per-animal explanation and the common
 * cultural associations, always framed as associations rather than forecasts.
 */
export type AnimalSlug =
  | "rat"
  | "ox"
  | "tiger"
  | "rabbit"
  | "dragon"
  | "snake"
  | "horse"
  | "goat"
  | "monkey"
  | "rooster"
  | "dog"
  | "pig";

export type ChineseAnimalPageCopy = {
  slug: AnimalSlug;
  name: string;
  /** 1-based position in the 12-animal cycle (Rat = 1 … Pig = 12). */
  order: number;
  /** Title without the " | Lucky Colors" layout suffix. Keep under ~52 characters. */
  metaTitle: string;
  /** Meta description, roughly 140-158 characters. */
  metaDescription: string;
  /** Opening paragraph under the H1. */
  lead: string;
  /** Two short paragraphs about the animal's branch element and its cultural associations. */
  paragraphs: [string, string];
};

export const CHINESE_ANIMAL_BASE_PATH = "/2027-chinese-zodiac";

/** Canonical page path (without trailing slash) for an animal guide. */
export function chineseAnimalPath(slug: AnimalSlug): string {
  return `${CHINESE_ANIMAL_BASE_PATH}/${slug}`;
}

/** Static Open Graph card for an animal guide. */
export function chineseAnimalOgImage(slug: AnimalSlug): string {
  return `/og/chinese-zodiac/${slug}.png`;
}

export const chineseAnimalPages: ChineseAnimalPageCopy[] = [
  {
    slug: "rat",
    name: "Rat",
    order: 1,
    metaTitle: "Rat Lucky Colors for 2027: Water & Ink Black",
    metaDescription:
      "Rat colors in 2027: the Rat's Water branch colour (Ink Black), the red and yellow of the Fire Goat year, and how your Rat birth year changes the palette.",
    lead: "2027 is the Year of the Goat — not the Rat — so this page keeps two things apart: the fixed Water colour of the Rat branch and the red-and-yellow palette of the 2027 year itself.",
    paragraphs: [
      "The Rat is the first of the twelve animals, paired with the earthly branch Zi (子). Each branch carries one of the five phases, and the Rat's is Water, which the five-color system pairs with black — Ink Black (#232120) on this site. That branch colour does not change from one Rat year to the next.",
      "Popular descriptions of the Rat emphasise quick wits, resourcefulness and attention to what is going on around it — a common cultural association rather than a claim about anyone born in a Rat year. Because the Fire and Earth of 2027 belong to the Goat year, a Rat reader who wants their own year colours has to look at the stem of their birth year; the table below does exactly that.",
    ],
  },
  {
    slug: "ox",
    name: "Ox",
    order: 2,
    metaTitle: "Ox Lucky Colors for 2027: Earth & Loess Yellow",
    metaDescription:
      "Ox colors in 2027: the Ox's Earth branch colour (Loess Yellow), the red and yellow of the Fire Goat year, and how an Ox birth year changes the palette.",
    lead: "2027 is the Year of the Goat. The Ox's own colour comes from a different place: its Earth branch, Chou, which the five-color system pairs with yellow.",
    paragraphs: [
      "The Ox is the second animal, paired with the branch Chou (丑). Chou belongs to the Earth phase, so the branch colour is yellow — Loess Yellow (#D4A13C). That colour is fixed to the branch and appears in every Ox year, whatever the stem adds on top.",
      "Common descriptions of the Ox stress steadiness, patience and hard work, a picture that fits the grounded yellow of its branch. In 2027 the year itself is Fire over Earth, adding red (Vermilion) to the same yellow; the two colours therefore sit naturally together, even though the year belongs to the Goat.",
    ],
  },
  {
    slug: "tiger",
    name: "Tiger",
    order: 3,
    metaTitle: "Tiger Lucky Colors for 2027: Wood & Bamboo Qing",
    metaDescription:
      "Tiger colors in 2027: the Tiger's Wood branch colour (Bamboo Qing), the red and yellow of the Fire Goat year, and how a Tiger birth year changes the palette.",
    lead: "2027 is the Year of the Goat. For the Tiger, the five-color system starts with its own branch, Yin, whose Wood element points to blue-green.",
    paragraphs: [
      "The Tiger is the third animal, paired with the branch Yin (寅). Yin carries Wood, and Wood in the five-color system is qing (青) — a colour that covers both green and blue, rendered here as Bamboo Qing (#3F7A5E). It is a fixed property of the branch, not of any one year.",
      "Popular portraits of the Tiger lean on courage, energy and a certain confidence, associations often coloured with vivid greens and golds in modern design. In 2027 the Goat year adds red and yellow from its own Fire stem and Earth branch; with the Tiger's blue-green that makes an unusually vivid three-colour set if you want to mark the year.",
    ],
  },
  {
    slug: "rabbit",
    name: "Rabbit",
    order: 4,
    metaTitle: "Rabbit Lucky Colors for 2027: Wood & Bamboo Qing",
    metaDescription:
      "Rabbit colors in 2027: the Rabbit's Wood branch colour (Bamboo Qing), the Fire Goat year's red and yellow, and how a Rabbit birth year changes the palette.",
    lead: "2027 is the Year of the Goat. The Rabbit's colour comes from its branch, Mao, which carries the Wood element and its blue-green.",
    paragraphs: [
      "The Rabbit is the fourth animal, paired with the branch Mao (卯). Like the Tiger, it belongs to Wood, so the five-color system gives it Bamboo Qing (#3F7A5E) — a blue-green that covers what English splits into green and blue.",
      "Common associations for the Rabbit are gentleness, quiet and good taste, which is why modern palettes for the sign often soften that blue-green towards sage or mint. In 2027 the Goat year contributes Vermilion red and Loess Yellow; combined with the Rabbit's own blue-green they form a bright spring-like trio rather than a quiet one.",
    ],
  },
  {
    slug: "dragon",
    name: "Dragon",
    order: 5,
    metaTitle: "Dragon Lucky Colors for 2027: Earth & Yellow",
    metaDescription:
      "Dragon colors in 2027: the Dragon's Earth branch colour (Loess Yellow), the Fire Goat year's red and yellow, and how a Dragon birth year changes the palette.",
    lead: "2027 is the Year of the Goat. The Dragon's branch, Chen, is an Earth branch, so its fixed colour in the five-color system is yellow.",
    paragraphs: [
      "The Dragon is the fifth animal, paired with the branch Chen (辰). Chen belongs to Earth, which the five-color system pairs with yellow — Loess Yellow (#D4A13C). The Dragon is the only mythical animal in the cycle, but its branch follows the same rules as the rest.",
      "Common descriptions of the Dragon emphasise ambition, energy and good fortune, and yellow or gold is the colour most often attached to it in Chinese visual culture. Because 2027 is Fire over Earth, the year's palette is Vermilion and Loess Yellow, which sits close to the Dragon's own branch colour; the table below shows how different Dragon birth years add other stems.",
    ],
  },
  {
    slug: "snake",
    name: "Snake",
    order: 6,
    metaTitle: "Snake Lucky Colors for 2027: Fire & Vermilion",
    metaDescription:
      "Snake colors in 2027: the Snake's Fire branch colour (Vermilion), the red and yellow of the Fire Goat year, and how a Snake birth year changes the palette.",
    lead: "2027 is the Year of the Goat. The Snake's branch, Si, belongs to Fire, so its fixed colour is the same red that 2027's Fire stem carries.",
    paragraphs: [
      "The Snake is the sixth animal, paired with the branch Si (巳). Si carries Fire, which the five-color system pairs with red — Vermilion (#BF3B2B). The branch colour stays the same in every Snake year, while the stem of a given year can be Wood, Fire, Earth, Metal or Water.",
      "Popular descriptions of the Snake stress wisdom, privacy and a quiet watchfulness, associations that have long made red and deeper earth tones the usual stylings for the sign. In 2027 the year's Fire stem repeats the Snake's own red, while the Goat's Earth branch adds Loess Yellow.",
    ],
  },
  {
    slug: "horse",
    name: "Horse",
    order: 7,
    metaTitle: "Horse Lucky Colors for 2027: Fire & Vermilion",
    metaDescription:
      "Horse colors in 2027: the Horse's Fire branch colour (Vermilion), the red and yellow of the Fire Goat year, and how a Horse birth year changes the palette.",
    lead: "2027 is the Year of the Goat. The Horse's branch, Wu, belongs to Fire, so its own colour is red — the same red the 2027 Fire stem brings.",
    paragraphs: [
      "The Horse is the seventh animal, paired with the branch Wu (午). Wu carries Fire, and Fire in the five-color system is red, rendered here as Vermilion (#BF3B2B). That branch colour is fixed; the stem of each Horse year supplies the second colour.",
      "Common associations for the Horse are energy, movement and a love of freedom, which is why reds and warm flame tones appear in most modern Horse palettes. 2027 is a handy example of the boundary rule: February 5, 2027 is still a Fire Horse, while February 6 starts the Fire Goat year.",
    ],
  },
  {
    slug: "goat",
    name: "Goat",
    order: 8,
    metaTitle: "Goat Lucky Colors for 2027: The Fire Goat Year",
    metaDescription:
      "Goat colors in 2027: the Fire Goat year reads as Vermilion red and Loess Yellow — the Goat's Earth branch colour, the Ding stem and the February 6 start date.",
    lead: "2027 is Ding Wei — the Fire Goat year — so the Goat's own branch colour and the year's colours meet in the same place. Here is how the five-color system reads it.",
    paragraphs: [
      "The Goat is the eighth animal, paired with the earthly branch Wei (未); the Chinese character 羊 can be translated as goat or sheep, and this site uses Goat. Wei belongs to the Earth phase, which the five-color system pairs with yellow: Loess Yellow (#D4A13C).",
      "Because 2027 is itself a Wei year, the Goat's branch colour and the year's branch colour are the same yellow, while the 2027 stem Ding adds Yin Fire and its colour, Vermilion (#BF3B2B). Read literally, the year is therefore red and yellow — the same pair shown on the 2027 guide. Common descriptions of the Goat emphasise calm, gentleness and an artistic eye; those are cultural associations, not forecasts.",
    ],
  },
  {
    slug: "monkey",
    name: "Monkey",
    order: 9,
    metaTitle: "Monkey Lucky Colors for 2027: Metal & Rice White",
    metaDescription:
      "Monkey colors in 2027: the Monkey's Metal branch colour (Rice White), the Fire Goat year's red and yellow, and how a Monkey birth year changes the palette.",
    lead: "2027 is the Year of the Goat. The Monkey's branch, Shen, belongs to Metal, which the five-color system pairs with white.",
    paragraphs: [
      "The Monkey is the ninth animal, paired with the branch Shen (申). Shen carries Metal, and Metal's colour is white — Rice White (#EFE8DA), a warm white rather than a stark one. That branch colour is fixed across every Monkey year.",
      "Popular descriptions of the Monkey highlight cleverness, playfulness and quick hands, and modern Monkey palettes often pair white or cream with brighter accents. In 2027 the Goat year contributes Vermilion red and Loess Yellow, so a Monkey-themed palette that adds the year's colours becomes cream, red and yellow.",
    ],
  },
  {
    slug: "rooster",
    name: "Rooster",
    order: 10,
    metaTitle: "Rooster Lucky Colors for 2027: Metal & Rice White",
    metaDescription:
      "Rooster colors in 2027: the Rooster's Metal branch colour (Rice White), the Fire Goat year's red and yellow, and how a Rooster birth year changes the palette.",
    lead: "2027 is the Year of the Goat. The Rooster's branch, You, belongs to Metal, so its fixed colour is a warm white.",
    paragraphs: [
      "The Rooster is the tenth animal, paired with the branch You (酉). You carries Metal, and Metal in the five-color system is white: Rice White (#EFE8DA) here. Like every branch colour, it stays the same in each Rooster year regardless of the stem.",
      "Common associations for the Rooster are punctuality, precision and a sharp eye for detail, and white or metallic finishes appear in most modern Rooster palettes. The 2027 Goat year adds red and yellow from its own stem and branch, giving a warm counterpoint to the Rooster's cream.",
    ],
  },
  {
    slug: "dog",
    name: "Dog",
    order: 11,
    metaTitle: "Dog Lucky Colors for 2027: Earth & Loess Yellow",
    metaDescription:
      "Dog colors in 2027: the Dog's Earth branch colour (Loess Yellow), the red and yellow of the Fire Goat year, and how a Dog birth year changes the palette.",
    lead: "2027 is the Year of the Goat. The Dog's branch, Xu, belongs to Earth, so its own colour in the five-color system is yellow.",
    paragraphs: [
      "The Dog is the eleventh animal, paired with the branch Xu (戌). Xu carries Earth, which pairs with yellow — Loess Yellow (#D4A13C). That branch colour is fixed and repeats in every Dog year, while the heavenly stem changes the second colour.",
      "Popular descriptions of the Dog centre on loyalty, honesty and protectiveness, a steady set of associations that suits Earth tones. In 2027 the Fire Goat year supplies Vermilion red from its Fire stem and repeats yellow from its Earth branch, so the year's colours sit comfortably beside the Dog's own.",
    ],
  },
  {
    slug: "pig",
    name: "Pig",
    order: 12,
    metaTitle: "Pig Lucky Colors for 2027: Water & Ink Black",
    metaDescription:
      "Pig colors in 2027: the Pig's Water branch colour (Ink Black), the red and yellow of the Fire Goat year, and how a Pig birth year changes the palette.",
    lead: "2027 is the Year of the Goat. The Pig's branch, Hai, belongs to Water, so its fixed colour is black — the same ink black that closes the five-color set.",
    paragraphs: [
      "The Pig is the twelfth and last animal, paired with the branch Hai (亥). Hai carries Water, and Water in the five-color system is black: Ink Black (#232120) on this site. The branch colour is fixed for every Pig year.",
      "Common associations for the Pig are generosity, ease and sincerity, and modern Pig palettes often soften black towards charcoal or deep blue. In 2027 the Goat year adds Vermilion red and Loess Yellow, which bring warmth to the Pig's dark neutral.",
    ],
  },
];

/** Looks up an animal page by URL slug, returning undefined for unknown slugs. */
export function getChineseAnimalPage(slug: string): ChineseAnimalPageCopy | undefined {
  return chineseAnimalPages.find((page) => page.slug === slug);
}
