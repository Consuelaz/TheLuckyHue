import type { SourceRef } from "./types";

/**
 * Reference list. Every URL here was checked when the page was last reviewed.
 * These are general-audience references, not primary sources; where a claim
 * depends on a calendar calculation we also record the calculation method.
 */
export const sources = {
  britannicaChineseNewYear: {
    label: "Encyclopaedia Britannica — Chinese New Year",
    url: "https://www.britannica.com/topic/Chinese-New-Year",
    note: "Used for the January 21 – February 20 window of Lunar New Year and the statement that the zodiac year changes at Chinese New Year.",
  },
  britannicaChineseZodiac: {
    label: "Encyclopaedia Britannica — Chinese zodiac",
    url: "https://www.britannica.com/topic/Chinese-zodiac",
    note: "Used for the 12-animal cycle, the 60-year cycle with its elements, and the role of the earthly branches.",
  },
  britannicaWuxing: {
    label: "Encyclopaedia Britannica — Wuxing (five phases)",
    url: "https://www.britannica.com/topic/wuxing",
    note: "Used for the five phases (wood, fire, earth, metal, water) and their correlation with directions, seasons and colours.",
  },
  hkoSolarTerms: {
    label: "Hong Kong Observatory — The 24 Solar Terms",
    url: "https://www.hko.gov.hk/en/gts/time/24solarterms.htm",
    note: "Used to define Li Chun (spring commences) and its place among the 24 solar terms.",
  },
  hkoSolarTermDates: {
    label: "Hong Kong Observatory — Date and Time of the 24 Solar Terms",
    url: "https://www.hko.gov.hk/en/gts/astronomy/Solar_Term.htm",
    note: "Used as the astronomical reference for solar-term dates and times (2026–2028), based on HM Nautical Almanac Office and USNO data.",
  },
  chineseNewYear: {
    label: "Chinese New Year — date list and zodiac animals (Wikipedia)",
    url: "https://en.wikipedia.org/wiki/Chinese_New_Year",
    note: "Used for the Gregorian date of Lunar New Year and the zodiac animal for each year.",
  },
  chineseZodiac: {
    label: "Chinese zodiac — stems, branches and elements (Wikipedia)",
    url: "https://en.wikipedia.org/wiki/Chinese_zodiac",
    note: "Used for the sexagenary cycle (Ding Wei = 丁未) and the element pairings of stems and branches.",
  },
  goatZodiac: {
    label: "Goat (zodiac) — the eighth zodiac animal (Wikipedia)",
    url: "https://en.wikipedia.org/wiki/Goat_(zodiac)",
    note: "Used for the Goat/Wei correspondence and the lunisolar year boundary.",
  },
  wuxing: {
    label: "Wuxing (Chinese philosophy) — the five phases (Wikipedia)",
    url: "https://en.wikipedia.org/wiki/Wuxing_(Chinese_philosophy)",
    note: "Used for the five-element framework that the five-color system is built on.",
  },
  colorInChineseCulture: {
    label: "Color in Chinese culture (Wikipedia)",
    url: "https://en.wikipedia.org/wiki/Color_in_Chinese_culture",
    note: "Used for the five-color (wǔsè) associations and traditional color symbolism.",
  },
  hkoConversion: {
    label: "Hong Kong Observatory — Gregorian-Lunar calendar conversion tables",
    url: "https://www.hko.gov.hk/en/gts/time/conversion.htm",
    note: "Authoritative conversion tables used to cross-check Lunar New Year dates.",
  },
  astrologicalSign: {
    label: "Astrological sign — date ranges and elements (Wikipedia)",
    url: "https://en.wikipedia.org/wiki/Astrological_sign",
    note: "Used for the Western zodiac date table and the four-element grouping.",
  },
  gmwNoSpringYear: {
    label: "光明网 — 2027年“无春年”不宜婚嫁？专家回应 (December 26, 2026)",
    url: "https://m.gmw.cn/toutiao/2026-12/26/content_1304598525.htm",
    note: "Used for the Li Chun (Feb 4, 2027) boundary and the astronomical explanation of a year without Li Chun.",
  },
} satisfies Record<string, SourceRef>;
