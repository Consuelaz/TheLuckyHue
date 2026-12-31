"use client";

import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/content/site";
import type { CalculatorResult } from "@/lib/calculator";
import { formatLongDate } from "@/lib/dates";
import { ColorPalette } from "./color-palette";
import { EntertainmentDisclaimer } from "./entertainment-disclaimer";

type CopyState = "idle" | "copied" | "error";

const COPY_MESSAGE: Record<CopyState, string> = {
  idle: "The link holds only the tradition, sign and theme — never your birth date.",
  copied: "Link copied to your clipboard.",
  error: "Automatic copying was blocked. Select and copy the link shown below.",
};

/** Legacy fallback for browsers without the async clipboard API. */
function legacyCopy(text: string): boolean {
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  document.body.removeChild(area);
  return ok;
}

export function ShareableResultCard({ result }: { result: CalculatorResult }) {
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const timerRef = useRef<number | null>(null);

  // The parent keys this component by `shareQuery`, so a new result mounts a
  // fresh card with `copyState` already back at "idle".
  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const sharePath = `/lucky-color-calculator/?${result.shareQuery}`;
  const shownShareUrl = `${siteConfig.url}${sharePath}`;

  async function handleCopy() {
    const url = `${window.location.origin}${sharePath}`;
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        ok = true;
      } else {
        ok = legacyCopy(url);
      }
    } catch {
      ok = legacyCopy(url);
    }
    setCopyState(ok ? "copied" : "error");
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopyState("idle"), 5000);
  }

  return (
    <section
      aria-labelledby="result-heading"
      className="rounded-3xl border border-gold-soft/60 bg-card p-5 shadow-[0_1px_0_rgba(31,29,26,0.04),0_18px_40px_-28px_rgba(31,29,26,0.35)] sm:p-8"
    >
      <p className="eyebrow">Your color card</p>
      <h2 id="result-heading" className="mt-2 font-display text-3xl leading-tight text-ink sm:text-4xl">
        {result.heading}
      </h2>
      <p className="mt-2 text-sm text-ink-soft">
        {result.mode === "western" ? "Western zodiac + theme accent" : "General inspiration — no birth date needed"}
      </p>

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

      <div className="mt-6 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:flex-wrap">
        <button type="button" onClick={handleCopy} className="btn-primary w-full sm:w-auto">
          Copy share link
        </button>
        <p role="status" className="text-sm leading-relaxed text-ink-soft">
          {COPY_MESSAGE[copyState]}
        </p>
      </div>

      <p className="mt-3 break-all font-mono text-xs leading-relaxed text-ink-muted">{shownShareUrl}</p>

      <EntertainmentDisclaimer variant="inline" className="mt-5 border-t border-line pt-5" />
    </section>
  );
}
