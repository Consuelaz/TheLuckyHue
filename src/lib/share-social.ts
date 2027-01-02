import { siteConfig } from "@/content/site";
import type { CalculatorResult } from "./calculator";
import { shareCardShareText, shareCardTitle, shareCardUrl } from "./share-card";

/**
 * Social share intents for the share card studio. Every intent carries only
 * the safe short share URL and the public, non-personal card text.
 */

export type SharePlatform = "whatsapp" | "x" | "facebook" | "pinterest" | "telegram" | "email";

export type ShareIntent = {
  id: SharePlatform;
  label: string;
  href: string;
};

/** Public image used by Pinterest as the pin preview (sign OG card or calculator OG). */
function pinterestMedia(result: CalculatorResult): string {
  if (result.mode === "western" && result.sign) {
    return `${siteConfig.url}/og/zodiac/${result.sign}.png`;
  }
  return `${siteConfig.url}/og/lucky-color-calculator.png`;
}

export const INSTAGRAM_URL = "https://www.instagram.com/";

export function buildShareIntents(result: CalculatorResult): ShareIntent[] {
  const url = shareCardUrl(result);
  const text = shareCardShareText(result);
  const title = `${shareCardTitle()} — ${result.heading}`;
  const media = pinterestMedia(result);

  return [
    {
      id: "whatsapp",
      label: "WhatsApp",
      href: `https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`,
    },
    {
      id: "x",
      label: "X",
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
    },
    {
      id: "facebook",
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    },
    {
      id: "pinterest",
      label: "Pinterest",
      href: `https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&media=${encodeURIComponent(media)}&description=${encodeURIComponent(text)}`,
    },
    {
      id: "telegram",
      label: "Telegram",
      href: `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
    },
    {
      id: "email",
      label: "Email",
      href: `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`${text}\n${url}`)}`,
    },
  ];
}
