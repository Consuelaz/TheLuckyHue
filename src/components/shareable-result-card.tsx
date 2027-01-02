import type { CalculatorResult } from "@/lib/calculator";
import { formatLongDate } from "@/lib/dates";
import { ColorPalette } from "./color-palette";
import { EntertainmentDisclaimer } from "./entertainment-disclaimer";

/**
 * Result summary card on the calculator page. The share-card studio (styles,
 * sizes, PNG export, QR, social sharing) is a separate full-width section
 * rendered below the calculator grid — see `share-card-studio.tsx`.
 */
export function ShareableResultCard({ result }: { result: CalculatorResult }) {
  return (
    <section
      aria-labelledby="result-heading"
      className="rounded-3xl border border-gold-soft/60 bg-card p-5 shadow-[0_1px_0_rgba(31,29,26,0.04),0_18px_40px_-28px_rgba(31,29,26,0.35)] sm:p-8"
    >
      <p className="eyebrow">Your color card</p>
      <h2 id="result-heading" className="mt-2 font-display text-3xl leading-tight text-ink sm:text-4xl">
        {result.heading}
      </h2>
      <p className="mt-2 text-sm text-ink-soft">{result.subtitle}</p>

      <div className="mt-6">
        <ColorPalette colors={result.colors} columns={3} />
      </div>

      <div className="mt-7 grid gap-5 border-t border-line pt-6 md:grid-cols-[1.2fr_1fr]">
        <div>
          <h3 className="font-display text-xl leading-snug text-ink">Why these colors?</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{result.why}</p>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            <span className="font-semibold text-ink">Starter tip: </span>
            pick the color you like most and use it once — a scarf, mug, phone case or notebook — rather than
            redoing a whole outfit or room.
          </p>
        </div>

        <div className="rounded-2xl border border-line bg-parchment/70 p-4 text-sm">
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-gold">
            How this was calculated
          </h3>
          <p className="mt-2 font-semibold text-ink">{result.methodLabel}</p>
          <p className="mt-1.5 leading-relaxed text-ink-soft">{result.methodNote}</p>
          {result.sourceUrl && result.sourceName ? (
            <p className="mt-2.5 text-ink-soft">
              Reference:{" "}
              <a
                href={result.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-inline break-words"
              >
                {result.sourceName}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          ) : null}
          <p className="mt-2.5 text-xs text-ink-muted">Palette reviewed {formatLongDate(result.reviewedAt)}</p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-5">
        <a href="#share-card-studio" className="btn-secondary px-4 py-2 text-sm">
          Create &amp; share your card
          <span aria-hidden="true">↓</span>
        </a>
        <p className="text-xs leading-relaxed text-ink-muted">
          PNG cards in four styles and five formats, a short link, QR code and social sharing — below.
        </p>
      </div>

      <EntertainmentDisclaimer variant="inline" className="mt-5 border-t border-line pt-5" />
    </section>
  );
}
