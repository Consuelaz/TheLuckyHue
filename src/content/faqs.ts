import type { FaqItem } from "./types";

export const homeFaqs: FaqItem[] = [
  {
    question: "What are the lucky colors for 2027?",
    answer:
      "There is no single answer. Under the Chinese five-color system applied to the 2027 Ding Wei year, red (Fire) and yellow (Earth) are the colors associated with the year's stem and branch. Our editorial “Quiet Ochre” palette offers juniper green and two neutrals as a styling alternative. The 2027 guide shows both, with their sources.",
  },
  {
    question: "Are lucky colors scientifically proven?",
    answer:
      "No. Color associations come from cultural traditions, symbolism and personal taste. Research on color and mood is mixed and strongly context-dependent, and no color has been shown to bring luck, wealth or love. We present them for cultural exploration and enjoyment.",
  },
  {
    question: "How does the calculator decide my colors?",
    answer:
      "Pick a theme for a general palette, or enter a date of birth to use the Western zodiac or Chinese zodiac mode. Western mode combines a sign's editorial palette with the theme accent; Chinese mode pairs the five-color elements of the zodiac year's stem and branch with the theme accent. The calculation is a small, deterministic lookup: no account, no AI prediction, and your birth date never leaves your browser.",
  },
];

export const guide2027Faqs: FaqItem[] = [
  {
    question: "Why do different websites give different lucky colors for 2027?",
    answer:
      "Because they use different systems. Some read the year's heavenly stem and earthly branch through the five elements, some use Feng Shui flying-star charts, some recycle zodiac-sign color lists, and some simply choose editorial palettes. Writers can even disagree within one system, for example by emphasizing the stem's element over the branch's. This guide shows the method and reference for each palette instead of blending them into one “official” answer.",
  },
  {
    question: "Which 2027 palette does this site recommend?",
    answer:
      "We don't recommend one over the other. The five-color palette is a documented traditional frame; “Quiet Ochre” is an editorial styling palette. Pick whichever helps you plan an outfit, a room or a print project, and treat both as inspiration rather than advice.",
  },
  {
    question: "Is 2027 the Year of the Goat?",
    answer:
      "Yes — the lunisolar Year of the Goat (Ding Wei, a Fire Goat year) begins on Saturday, February 6, 2027 and ends on January 25, 2028. Dates before February 6, 2027 still belong to the 2026 Fire Horse year.",
  },
  {
    question: "Do lucky colors depend on my zodiac sign?",
    answer:
      "Only if you choose a system that says so. There is no single classical mapping from Western zodiac signs to colors; the sign palettes on this site are editorial, not calculated. If you want a traditional frame, the five-color reading of the year is the better-documented option.",
  },
  {
    question: "Should I repaint a room or replace my wardrobe for a lucky color?",
    answer:
      "No. Treat palette suggestions as low-stakes styling prompts: try one scarf, mug or cushion first. Nothing here is a reason to make costly or irreversible decisions, and no color is medical, financial or legal advice.",
  },
];

export const zodiacFaqs: FaqItem[] = [
  {
    question: "Is there a traditional lucky color for each zodiac sign?",
    answer:
      "There is no single agreed classical source. Popular astrology columns pair signs with colors — gold for Leo, red for Aries and so on — but those pairings are a modern editorial convention rather than a calculation. The palettes on this page follow that convention loosely and are labelled as editorial.",
  },
  {
    question: "How are the Western zodiac date ranges decided?",
    answer:
      "We use the commonly published tropical zodiac table, for example Aries from March 21 to April 19. Real boundaries can shift by a day from year to year because the Sun's entry into each sign depends on the year's ephemeris. If you were born on a boundary date, different sources may give different signs.",
  },
  {
    question: "Do these palettes change for 2027?",
    answer:
      "No. Each sign keeps the same two editorial colors; 2027 is simply the seasonal frame for these guides. The calculator adds one theme accent color so the card reflects what you want color for — love, career, creativity or calm.",
  },
];

export const chineseZodiacFaqs: FaqItem[] = [
  {
    question: "What Chinese zodiac animal is 2027?",
    answer:
      "The Goat, in a Ding Wei (丁未) year. Ding is Yin Fire, so 2027 is often called the Year of the Fire Goat. The lunisolar year runs from February 6, 2027 to January 25, 2028.",
  },
  {
    question: "When does the Year of the Goat actually begin?",
    answer:
      "Lunar New Year falls on Saturday, February 6, 2027. Systems that use solar terms — Li Chun, the “start of spring”, falls on February 4, 2027 — put the boundary two days earlier. A baby born on February 4 or 5, 2027 would be a Goat in a Li Chun system and a Horse in the Lunar New Year system.",
  },
  {
    question: "If I was born in January 2027, which animal am I?",
    answer:
      "Still the Horse. Before Lunar New Year on February 6, 2027, the lunisolar zodiac year is 2026's Bing Wu, the Fire Horse. That is why converting a birth year straight into an animal can be wrong for people born in January or early February.",
  },
  {
    question: "What is a year without Li Chun (无春年)?",
    answer:
      "In 2027, Li Chun falls on February 4, two days before Lunar New Year, so the Ding Wei lunar year contains no Li Chun. The pattern recurs every few years because lunar years are slightly shorter than the solar year. Some folk custom calls such a year inauspicious, but astronomers note it is a normal calendar outcome with no bearing on marriage or fortune.",
  },
];

export const calculatorFaqs: FaqItem[] = [
  {
    question: "What does the calculator do with my date of birth?",
    answer:
      "The calculator does not send your date anywhere. The page has no server endpoint for the form, stores nothing and puts only non-personal values into the link you copy: a Western sign or a 60-year stem-branch pillar, a theme, and the tradition. There is no account and no email. The only third-party scripts are Google AdSense for advertising and Google Analytics 4, which counts page views in aggregate and is never given your date; both are covered in the privacy policy.",
  },
  {
    question: "How does the Chinese zodiac mode work?",
    answer:
      "Your date is checked against a Lunar New Year table covering 1900 to 2100, so dates before the new year correctly fall in the previous zodiac year — February 5, 2027 is still a Fire Horse, February 6 is a Fire Goat. The stem and branch of that year come from the 60-year cycle, and the five-color system gives one color for the stem's element and one for the branch's, plus your theme accent. It is not a BaZi chart, and days between Li Chun and Lunar New Year can differ under solar-term systems.",
  },
  {
    question: "How is my result calculated?",
    answer:
      "General mode returns the editorial palette for the theme you picked. Western zodiac mode maps your date to a sign with a fixed date table, then adds the theme accent to the sign's two editorial colors. Chinese zodiac mode resolves the zodiac year at Lunar New Year and pairs the five-color correspondences of its stem and branch with the theme accent. No randomness, no AI model and no birth chart is involved.",
  },
];
