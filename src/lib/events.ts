/**
 * Thin GA4 custom-event helper. The site's gtag loader is injected only when
 * a valid measurement id is configured, so `window.gtag` exists only when
 * analytics is enabled; local/no-analytics builds stay silent.
 * Callers must pass strictly non-personal parameters (mode, theme, sign,
 * pillar, year) — never birth dates, birth times, email or free text.
 */

export type AnalyticsEventName =
  | "calculator_start"
  | "calculator_result"
  | "share_link_copy"
  | "share_card_download"
  | "share_social_click";

export type AnalyticsEventParams = Record<string, string | number>;

type Gtag = (command: string, eventName: string, params?: AnalyticsEventParams) => void;

declare global {
  interface Window {
    gtag?: Gtag;
  }
}

export function trackEvent(name: AnalyticsEventName, params: AnalyticsEventParams = {}): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, params);
}
