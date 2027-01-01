import { parseGaMeasurementId } from "@/lib/analytics";

export const siteConfig = {
  name: "Lucky Colors",
  shortName: "Lucky Colors",
  /**
   * Canonical origin. Defaults to the production domain; override with
   * NEXT_PUBLIC_SITE_URL for preview deployments or local staging.
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://theluckyhue.com").replace(/\/+$/, ""),
  tagline: "Color guides with their sources showing.",
  description:
    "Explore 2027 lucky colors by tradition — Chinese five-element symbolism and clearly labeled editorial palettes — and make a shareable color card for fun.",
  locale: "en_US",
  language: "en",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@theluckyhue.com",
  /**
   * Google AdSense publisher id. Used by the site-wide loader script in the
   * root layout and by /ads.txt. Set to null to remove the ad script entirely.
   */
  adsenseClient: "ca-pub-8403146902177842" as string | null,
  /**
   * Google Analytics 4 measurement id (G-XXXXXXXXXX), read from
   * NEXT_PUBLIC_GA_MEASUREMENT_ID at build time. Unset or malformed values mean
   * no analytics script is shipped.
   */
  gaMeasurementId: parseGaMeasurementId(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID),
  /** Date of the site-wide editorial review shown in the footer. */
  lastReviewed: "2026-12-31",
  year: 2027,
} as const;

export type NavItem = {
  href: string;
  label: string;
  description: string;
};

export const primaryNav: NavItem[] = [
  {
    href: "/2027-lucky-colors",
    label: "2027 Guide",
    description: "Lucky colors for 2027, separated by tradition and source.",
  },
  {
    href: "/2027-lucky-colors-by-zodiac",
    label: "By Zodiac",
    description: "Editorial color palettes for the 12 Western zodiac signs.",
  },
  {
    href: "/2027-chinese-zodiac",
    label: "Chinese Zodiac",
    description: "The 2027 Fire Goat, Lunar New Year dates, and calendar boundaries.",
  },
  {
    href: "/lucky-color-calculator",
    label: "Calculator",
    description: "Build a shareable color card from a sign or a theme.",
  },
];

export const footerNav: NavItem[] = [
  ...primaryNav,
  {
    href: "/lucky-color-themes",
    label: "Color Themes",
    description: "Four editorial palettes for love, career, creativity and calm.",
  },
  {
    href: "/lucky-colors-by-birth-year",
    label: "By Birth Year",
    description: "The five-element colors for every birth year from 1930 to 2035.",
  },
  {
    href: "/editorial-methodology",
    label: "Editorial Methodology",
    description: "Sources, labeling rules, and how palettes are reviewed.",
  },
  {
    href: "/about",
    label: "About",
    description: "Why this site exists and how to send a correction.",
  },
  {
    href: "/privacy",
    label: "Privacy Policy",
    description: "What the site stores (almost nothing), calculator inputs, and how advertising works.",
  },
];

export const entertainmentDisclaimerShort =
  "For cultural exploration and entertainment only. Color interpretations vary by tradition and are not scientific predictions.";

export const entertainmentDisclaimerFull =
  "Lucky Colors treats astrology, zodiac traditions and color symbolism as cultural and entertainment traditions. Nothing here is a prediction, and no color is claimed to bring wealth, health, love or good luck. Different schools and practitioners disagree with each other — where that happens, we say so.";
