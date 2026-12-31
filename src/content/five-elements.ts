import type { Color } from "./types";

export type FiveElement = "Wood" | "Fire" | "Earth" | "Metal" | "Water";

/**
 * The five colors (wǔsè 五色) paired with the five phases (wǔxíng 五行).
 * These are the traditional correspondences used by the Chinese zodiac mode of
 * the calculator: a year's heavenly stem and earthly branch each carry an
 * element, and each element carries a color.
 *
 * Qing (青) spans both blue and green in classical usage, so it is rendered
 * here as a blue-green and described that way in the meaning text.
 */
export const FIVE_ELEMENT_COLORS: Record<FiveElement, Color> = {
  Wood: {
    name: "Bamboo Qing",
    hex: "#3F7A5E",
    meaning:
      "In the five-color system, qing (青) — a blue-green covering both green and blue — belongs to Wood and to the east. A Wood stem points to this color.",
    usageTips: ["A jacket, scarf or notebook in a clear blue-green"],
  },
  Fire: {
    name: "Vermilion",
    hex: "#BF3B2B",
    meaning: "Vermilion (赤) belongs to Fire and to the south. A Fire stem points to this color.",
    usageTips: ["A scarf, phone case or mug in a clear red"],
  },
  Earth: {
    name: "Loess Yellow",
    hex: "#D4A13C",
    meaning: "Yellow (黄) belongs to Earth and to the centre. An Earth stem or branch points to this color.",
    usageTips: ["A tote bag, cushion or ceramic in warm yellow"],
  },
  Metal: {
    name: "Rice White",
    hex: "#EFE8DA",
    meaning: "White (白) belongs to Metal and to the west. A Metal stem or branch points to this color.",
    usageTips: ["A shirt, bedding or paper stock in warm white"],
  },
  Water: {
    name: "Ink Black",
    hex: "#232120",
    meaning: "Black (黑) belongs to Water and to the north. A Water stem or branch points to this color.",
    usageTips: ["Trousers, a watch strap or a notebook in ink black"],
  },
};

/** Wood, Fire, Earth, Metal, Water — in traditional generating-cycle order. */
export const FIVE_ELEMENT_PALETTE: Color[] = [
  FIVE_ELEMENT_COLORS.Wood,
  FIVE_ELEMENT_COLORS.Fire,
  FIVE_ELEMENT_COLORS.Earth,
  FIVE_ELEMENT_COLORS.Metal,
  FIVE_ELEMENT_COLORS.Water,
];
