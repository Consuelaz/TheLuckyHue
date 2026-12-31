/**
 * Google Analytics 4 helpers.
 *
 * The measurement id comes from the build environment
 * (`NEXT_PUBLIC_GA_MEASUREMENT_ID`). It is validated before it is put into a
 * script URL or an inline snippet, and an invalid value is treated as unset so
 * the site ships no analytics at all.
 */

const GA_MEASUREMENT_ID_PATTERN = /^G-[A-Za-z0-9]{4,20}$/;

/** Returns a trimmed, valid GA4 measurement id, or null when unset or malformed. */
export function parseGaMeasurementId(value: string | undefined): string | null {
  const id = value?.trim();
  return id && GA_MEASUREMENT_ID_PATTERN.test(id) ? id : null;
}

/** URL of the gtag.js loader for a validated measurement id. */
export function gtagLoaderSrc(id: string): string {
  return `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
}

/**
 * Inline configuration snippet that initialises `dataLayer` and configures the
 * measurement id. GA4's enhanced measurement sends a page_view on load and on
 * browser-history changes, so client-side navigation between pages is counted.
 */
export function gtagConfigSnippet(id: string): string {
  return [
    "window.dataLayer = window.dataLayer || [];",
    "function gtag(){window.dataLayer.push(arguments);}",
    "gtag('js', new Date());",
    `gtag('config', '${id}');`,
  ].join("");
}
