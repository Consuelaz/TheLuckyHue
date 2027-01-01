"use client";

import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/content/site";
import type { CalculatorResult } from "@/lib/calculator";
import { formatLongDate } from "@/lib/dates";
import { trackEvent } from "@/lib/events";
import { renderShareCardBlob } from "@/lib/share-card-canvas";
import { shareCardCaption, shareCardFilename, shareEventParams } from "@/lib/share-card";
import { ColorPalette } from "./color-palette";
import { EntertainmentDisclaimer } from "./entertainment-disclaimer";

type CopyState = "idle" | "copied" | "error";
type DownloadState = "idle" | "working" | "done" | "error";

const COPY_MESSAGE: Record<CopyState, string> = {
  idle: "The link holds only the tradition, sign and theme — never your birth date.",
  copied: "Link copied to your clipboard.",
  error: "Automatic copying was blocked. Select and copy the link shown below.",
};

const DOWNLOAD_MESSAGE: Record<DownloadState, string> = {
  idle: "",
  working: "Preparing your PNG card…",
  done: "PNG card downloaded.",
  error: "PNG export was blocked by this browser. Try copying the link instead.",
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
  const [downloadState, setDownloadState] = useState<DownloadState>("idle");
  const [shareMessage, setShareMessage] = useState("");
  const timerRef = useRef<number | null>(null);
  const downloadTimerRef = useRef<number | null>(null);
  const shareTimerRef = useRef<number | null>(null);

  // The parent keys this component by `shareQuery`, so a new result mounts a
  // fresh card with all status messages already back at idle.
  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      if (downloadTimerRef.current !== null) window.clearTimeout(downloadTimerRef.current);
      if (shareTimerRef.current !== null) window.clearTimeout(shareTimerRef.current);
    };
  }, []);

  const sharePath = `/lucky-color-calculator/?${result.shareQuery}`;
  const shownShareUrl = `${siteConfig.url}${sharePath}`;

  async function copySafeLink(): Promise<boolean> {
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
    if (ok) trackEvent("share_link_copy", shareEventParams(result));
    return ok;
  }

  async function handleDownload() {
    if (downloadState === "working") return;
    setDownloadState("working");
    try {
      const blob = await renderShareCardBlob(result);
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = shareCardFilename(result);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setDownloadState("done");
      trackEvent("share_card_download", shareEventParams(result));
    } catch {
      setDownloadState("error");
    }
    if (downloadTimerRef.current !== null) window.clearTimeout(downloadTimerRef.current);
    downloadTimerRef.current = window.setTimeout(() => setDownloadState("idle"), 5000);
  }

  async function handleNativeShare() {
    if (!navigator.share) {
      await copySafeLink();
      return;
    }
    const url = `${window.location.origin}${sharePath}`;
    try {
      await navigator.share({
        title: shareCardCaption(result).split("\n")[0],
        text: shareCardCaption(result),
        url,
      });
      setShareMessage("Shared.");
      trackEvent("share_link_copy", shareEventParams(result));
    } catch (error) {
      // Ignore a user-initiated cancel; fall back to copying on real errors.
      if (error instanceof DOMException && error.name === "AbortError") return;
      await copySafeLink();
    }
    if (shareTimerRef.current !== null) window.clearTimeout(shareTimerRef.current);
    shareTimerRef.current = window.setTimeout(() => setShareMessage(""), 5000);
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

      <div className="mt-6 border-t border-line pt-6">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold">Save or share</p>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <button
            type="button"
            onClick={handleDownload}
            disabled={downloadState === "working"}
            className="btn-primary w-full sm:w-auto disabled:opacity-60"
          >
            {downloadState === "working" ? "Preparing PNG…" : "Download PNG card"}
          </button>
          <button type="button" onClick={handleNativeShare} className="btn-secondary w-full sm:w-auto">
            Share card
          </button>
          <button type="button" onClick={copySafeLink} className="btn-secondary w-full sm:w-auto">
            Copy share link
          </button>
        </div>
        <div className="mt-3 space-y-1" aria-live="polite">
          {DOWNLOAD_MESSAGE[downloadState] ? (
            <p className="text-sm leading-relaxed text-ink-soft">{DOWNLOAD_MESSAGE[downloadState]}</p>
          ) : null}
          {shareMessage ? <p className="text-sm leading-relaxed text-ink-soft">{shareMessage}</p> : null}
          <p role="status" className="text-sm leading-relaxed text-ink-soft">
            {COPY_MESSAGE[copyState]}
          </p>
        </div>
        <p className="mt-3 break-all font-mono text-xs leading-relaxed text-ink-muted">{shownShareUrl}</p>
      </div>

      <EntertainmentDisclaimer variant="inline" className="mt-5 border-t border-line pt-5" />
    </section>
  );
}
