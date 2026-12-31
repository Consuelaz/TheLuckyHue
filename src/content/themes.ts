import type { Theme } from "./types";

export const themes: Theme[] = [
  {
    id: "love",
    label: "Love",
    prompt: "Warmth, connection and self-expression in close relationships.",
    accent: {
      name: "Rosewood",
      hex: "#B4575A",
      meaning: "A warm, dusty red used here as the theme's accent — closer to rose than to alarm.",
      usageTips: ["A scarf, lip or nail color, or a card envelope", "One soft red object in a shared room"],
    },
    generalPalette: [
      {
        name: "Rosewood",
        hex: "#B4575A",
        meaning: "A warm, dusty red used as this theme's anchor color.",
        usageTips: ["A scarf, notebook or phone case"],
      },
      {
        name: "Warm Blush",
        hex: "#E7C3BC",
        meaning: "A soft pink that carries the palette without shouting.",
        usageTips: ["Bedding, ceramics or a cushion cover"],
      },
      {
        name: "Oat Cream",
        hex: "#F3E6D8",
        meaning: "A light neutral that lets the two rosy tones sit comfortably together.",
        usageTips: ["Candles, paper stock or a basic tee"],
      },
    ],
  },
  {
    id: "career",
    label: "Career",
    prompt: "Focus, steadiness and presence at work.",
    accent: {
      name: "Studio Brass",
      hex: "#A9853F",
      meaning: "A muted brass tone used as the theme's accent — warm, but restrained enough for a work setting.",
      usageTips: ["A pen, watch strap or desk tray", "Brass-toned hardware on a bag"],
    },
    generalPalette: [
      {
        name: "Slate Navy",
        hex: "#2E4057",
        meaning: "A deep blue-grey used as this theme's anchor: steady and easy to wear in professional settings.",
        usageTips: ["A blazer, tote bag or laptop sleeve"],
      },
      {
        name: "Studio Brass",
        hex: "#A9853F",
        meaning: "A muted brass accent that keeps the navy from feeling flat.",
        usageTips: ["Small desk objects or a notebook ribbon"],
      },
      {
        name: "Limestone",
        hex: "#DCD5C7",
        meaning: "A quiet warm grey that rounds out the palette.",
        usageTips: ["Shirts, paper stock or a monitor stand"],
      },
    ],
  },
  {
    id: "creativity",
    label: "Creativity",
    prompt: "Play, curiosity and getting new ideas moving.",
    accent: {
      name: "Marigold",
      hex: "#D98E2B",
      meaning: "A bright warm orange used as the theme's accent — the color of highlighter pens and sticky notes.",
      usageTips: ["A sketchbook cover, marker set or desk planter", "One bright object where you start projects"],
    },
    generalPalette: [
      {
        name: "Marigold",
        hex: "#D98E2B",
        meaning: "A bright, warm orange used as this theme's anchor.",
        usageTips: ["A sketchbook, mug or desk planter"],
      },
      {
        name: "Ink Teal",
        hex: "#1E6464",
        meaning: "A deep teal that gives the orange somewhere to land.",
        usageTips: ["A pencil case, chair or shelf accent"],
      },
      {
        name: "Paper White",
        hex: "#F3EADB",
        meaning: "A soft paper tone for backgrounds and breathing room.",
        usageTips: ["Sketch paper, a desk mat or a pinboard"],
      },
    ],
  },
  {
    id: "calm",
    label: "Calm",
    prompt: "Quiet, rest and lower stimulation.",
    accent: {
      name: "Harbor Blue",
      hex: "#5E7F93",
      meaning: "A low-saturation blue-grey used as the theme's accent — cool and unhurried.",
      usageTips: ["A mug, bed throw or phone wallpaper block", "A small tray by the door"],
    },
    generalPalette: [
      {
        name: "Harbor Blue",
        hex: "#5E7F93",
        meaning: "A low-saturation blue-grey used as this theme's anchor — cool, quiet and easy on the eye.",
        usageTips: ["A mug, bed throw or phone wallpaper block"],
      },
      {
        name: "Mist Sage",
        hex: "#8FA98F",
        meaning: "A soft green that sits beside the blue-grey like leaves beside still water.",
        usageTips: ["Bedding, a cushion cover or a plant pot"],
      },
      {
        name: "Warm Sand",
        hex: "#E4D7C3",
        meaning: "A sandy neutral that keeps the cool tones from feeling clinical.",
        usageTips: ["Ceramics, notebooks or a bedside lamp base"],
      },
    ],
  },
];

export const themeIds = themes.map((t) => t.id);

export function getTheme(id: string): Theme | undefined {
  return themes.find((t) => t.id === id);
}
