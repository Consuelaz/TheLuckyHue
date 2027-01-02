"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { CalculatorResult } from "@/lib/calculator";
import { formatLongDate } from "@/lib/dates";
import { trackEvent } from "@/lib/events";
import {
  DEFAULT_SHARE_CARD_FORMAT,
  DEFAULT_SHARE_CARD_STYLE,
  SHARE_CARD_FORMATS,
  SHARE_CARD_STYLES,
  getShareCardFormat,
  getShareCardStyle,
  shareCardFilename,
  shareCardShareText,
  shareCardTitle,
  shareCardUrl,
  shareEventParams,
  type ShareCardFormatId,
  type ShareCardStyleId,
} from "@/lib/share-card";
import {
  loadShareCardIllustration,
  renderShareCardBlob,
  renderShareCardCanvas,
} from "@/lib/share-card-canvas";
import { INSTAGRAM_URL, buildShareIntents } from "@/lib/share-social";
import { ColorPalette } from "./color-palette";
import { EntertainmentDisclaimer } from "./entertainment-disclaimer";
import { QrCode } from "./qr-code";

type CopyState = "idle" | "copied" | "error";
type DownloadState = "idle" | "working" | "done" | "error";
type ImageState = "idle" | "working" | "copied" | "error";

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

const IMAGE_MESSAGE: Record<ImageState, string> = {
  idle: "",
  working: "Preparing your PNG card…",
  copied: "PNG card copied to your clipboard.",
  error: "This browser blocked image copying. Use Download PNG card instead.",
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

function saveBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function ShareableResultCard({ result }: { result: CalculatorResult }) {
  const [styleId, setStyleId] = useState<ShareCardStyleId>(DEFAULT_SHARE_CARD_STYLE);
  const [formatId, setFormatId] = useState<ShareCardFormatId>(DEFAULT_SHARE_CARD_FORMAT);
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const [downloadState, setDownloadState] = useState<DownloadState>("idle");
  const [imageState, setImageState] = useState<ImageState>("idle");
  const [shareMessage, setShareMessage] = useState("");
  const [socialMessage, setSocialMessage] = useState("");

  const previewRef = useRef<HTMLCanvasElement>(null);
  const copyTimer = useRef<number | null>(null);
  const downloadTimer = useRef<number | null>(null);
  const imageTimer = useRef<number | null>(null);
  const shareTimer = useRef<number | null>(null);

  const style = useMemo(() => getShareCardStyle(styleId), [styleId]);
  const format = useMemo(() => getShareCardFormat(formatId), [formatId]);
  const shareUrl = useMemo(() => shareCardUrl(result), [result]);
  const intents = useMemo(() => buildShareIntents(result), [result]);

  // The parent keys this component by `shareQuery`, so a new result mounts a
  // fresh card with all status messages already back at idle.
  useEffect(() => {
    return () => {
      if (copyTimer.current !== null) window.clearTimeout(copyTimer.current);
      if (downloadTimer.current !== null) window.clearTimeout(downloadTimer.current);
      if (imageTimer.current !== null) window.clearTimeout(imageTimer.current);
      if (shareTimer.current !== null) window.clearTimeout(shareTimer.current);
    };
  }, []);

  // Live preview: redraw when the result, style or format changes.
  useEffect(() => {
    let cancelled = false;
    const canvas = previewRef.current;
    if (!canvas) return;
    (async () => {
      try {
        await document.fonts?.ready;
      } catch {
        // Fonts are best-effort; the renderer falls back to system fonts.
      }
      const illustration = await loadShareCardIllustration(result);
      if (cancelled) return;
      renderShareCardCanvas(result, canvas, { style: styleId, format: formatId, illustration });
    })();
    return () => {
      cancelled = true;
    };
  }, [result, styleId, formatId]);

  async function copySafeLink(): Promise<boolean> {
    const url = `${window.location.origin}/lucky-color-calculator/?${result.shareQuery}`;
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
    if (copyTimer.current !== null) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopyState("idle"), 5000);
    if (ok) trackEvent("share_link_copy", shareEventParams(result));
    return ok;
  }

  async function renderCurrentBlob(): Promise<Blob> {
    return renderShareCardBlob(result, { style: styleId, format: formatId });
  }

  async function handleDownload() {
    if (downloadState === "working") return;
    setDownloadState("working");
    try {
      const blob = await renderCurrentBlob();
      saveBlob(blob, shareCardFilename(result, { style: styleId, format: formatId }));
      setDownloadState("done");
      trackEvent("share_card_download", { ...shareEventParams(result), style: styleId, format: formatId });
    } catch {
      setDownloadState("error");
    }
    if (downloadTimer.current !== null) window.clearTimeout(downloadTimer.current);
    downloadTimer.current = window.setTimeout(() => setDownloadState("idle"), 5000);
  }

  async function handleCopyImage() {
    if (imageState === "working") return;
    setImageState("working");
    try {
      const blob = await renderCurrentBlob();
      if (!navigator.clipboard?.write || typeof ClipboardItem === "undefined") {
        throw new Error("Clipboard images unsupported");
      }
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      setImageState("copied");
    } catch {
      setImageState("error");
    }
    if (imageTimer.current !== null) window.clearTimeout(imageTimer.current);
    imageTimer.current = window.setTimeout(() => setImageState("idle"), 5000);
  }

  async function handleNativeShare() {
    const url = `${window.location.origin}/lucky-color-calculator/?${result.shareQuery}`;
    if (typeof navigator.share !== "function") {
      await copySafeLink();
      return;
    }
    try {
      await navigator.share({
        title: `${shareCardTitle()} — ${result.heading}`,
        text: shareCardShareText(result),
        url,
      });
      setShareMessage("Shared.");
      trackEvent("share_link_copy", shareEventParams(result));
    } catch (error) {
      // Ignore a user-initiated cancel; fall back to copying on real errors.
      if (error instanceof DOMException && error.name === "AbortError") return;
      await copySafeLink();
    }
    if (shareTimer.current !== null) window.clearTimeout(shareTimer.current);
    shareTimer.current = window.setTimeout(() => setShareMessage(""), 5000);
  }

  async function handleInstagram() {
    // Open Instagram inside the click so popup blockers allow it, then save the PNG.
    window.open(INSTAGRAM_URL, "_blank", "noopener,noreferrer");
    setSocialMessage("Preparing a PNG for Instagram…");
    trackEvent("share_social_click", { ...shareEventParams(result), platform: "instagram" });
    try {
      const blob = await renderCurrentBlob();
      saveBlob(blob, shareCardFilename(result, { style: styleId, format: formatId }));
      trackEvent("share_card_download", {
        ...shareEventParams(result),
        style: styleId,
        format: formatId,
        platform: "instagram",
      });
      setSocialMessage("PNG saved. Add it to your Instagram story or post.");
    } catch {
      setSocialMessage("Could not prepare the PNG. Try Download PNG card instead.");
    }
  }

  async function handleMore() {
    if (typeof navigator.share === "function") {
      await handleNativeShare();
      return;
    }
    await copySafeLink();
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

      {/* Share card studio */}
      <div className="mt-6 border-t border-line pt-6">
        <p className="eyebrow">Share card studio</p>
        <h3 className="mt-2 font-display text-2xl leading-snug text-ink">Make a card to keep or share</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
          Pick a look and a size, then download the PNG or send the short link. The card uses only your
          tradition, sign or pillar, theme and colors — never your birth date.
        </p>

        <div className="mt-5 grid gap-5 sm:grid-cols-[minmax(0,230px)_minmax(0,1fr)]">
          <div>
            <div className="flex justify-center rounded-2xl border border-line bg-parchment/60 p-3">
              <canvas
                ref={previewRef}
                width={format.width}
                height={format.height}
                role="img"
                aria-label={`Share card preview: ${style.name} · ${style.label}, ${format.width} by ${format.height} pixels`}
                className="block h-auto w-full rounded-lg"
              />
            </div>
            <p className="mt-2 text-center text-xs text-ink-muted">
              {format.width} × {format.height} px · {style.name} · {style.label}
            </p>
          </div>

          <div className="min-w-0">
            <fieldset>
              <legend className="field-label text-base">Card style</legend>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {SHARE_CARD_STYLES.map((option) => {
                  const checked = styleId === option.id;
                  return (
                    <label
                      key={option.id}
                      htmlFor={`card-style-${option.id}`}
                      className={`flex cursor-pointer items-start gap-2 rounded-xl border p-2.5 transition-colors ${
                        checked
                          ? "border-gold bg-gold-wash/50"
                          : "border-line bg-card hover:border-gold-soft"
                      }`}
                    >
                      <input
                        id={`card-style-${option.id}`}
                        type="radio"
                        name="card-style"
                        value={option.id}
                        checked={checked}
                        onChange={() => setStyleId(option.id)}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-[#7f5c1c]"
                      />
                      <span className="min-w-0">
                        <span className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                          <span
                            aria-hidden="true"
                            className="inline-block h-3 w-3 shrink-0 rounded-full border border-line"
                            style={{ backgroundColor: option.background }}
                          />
                          {option.name}
                        </span>
                        <span className="mt-0.5 block text-[0.6875rem] leading-snug text-ink-muted">
                          {option.label}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="mt-4">
              <legend className="field-label text-base">Card size</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {SHARE_CARD_FORMATS.map((option) => {
                  const checked = formatId === option.id;
                  return (
                    <label
                      key={option.id}
                      htmlFor={`card-format-${option.id}`}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                        checked
                          ? "border-gold bg-gold-wash font-semibold text-ink"
                          : "border-line bg-card text-ink-soft hover:border-gold-soft"
                      }`}
                    >
                      <input
                        id={`card-format-${option.id}`}
                        type="radio"
                        name="card-format"
                        value={option.id}
                        checked={checked}
                        onChange={() => setFormatId(option.id)}
                        className="h-3.5 w-3.5 accent-[#7f5c1c]"
                      />
                      {option.label}
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className="mt-4 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleDownload}
                disabled={downloadState === "working"}
                className="btn-primary w-full px-4 py-2.5 text-sm disabled:opacity-60 sm:w-auto"
              >
                {downloadState === "working" ? "Preparing PNG…" : "Download PNG card"}
              </button>
              <button
                type="button"
                onClick={handleCopyImage}
                disabled={imageState === "working"}
                className="btn-secondary w-full px-4 py-2.5 text-sm disabled:opacity-60 sm:w-auto"
              >
                {imageState === "working" ? "Copying…" : "Copy image"}
              </button>
              <button
                type="button"
                onClick={handleNativeShare}
                className="btn-secondary w-full px-4 py-2.5 text-sm sm:w-auto"
              >
                Share card
              </button>
            </div>

            <div className="mt-3 space-y-1" aria-live="polite">
              {DOWNLOAD_MESSAGE[downloadState] ? (
                <p className="text-sm leading-relaxed text-ink-soft">{DOWNLOAD_MESSAGE[downloadState]}</p>
              ) : null}
              {IMAGE_MESSAGE[imageState] ? (
                <p className="text-sm leading-relaxed text-ink-soft">{IMAGE_MESSAGE[imageState]}</p>
              ) : null}
              {shareMessage ? <p className="text-sm leading-relaxed text-ink-soft">{shareMessage}</p> : null}
              <p role="status" className="text-sm leading-relaxed text-ink-soft">
                {COPY_MESSAGE[copyState]}
              </p>
            </div>
          </div>
        </div>

        {/* Short link + QR */}
        <div className="mt-5 grid gap-4 rounded-2xl border border-line bg-parchment/60 p-4 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center">
          <QrCode
            value={shareUrl}
            size={112}
            label={`QR code to open the ${result.heading} color card: ${shareUrl}`}
            className="mx-auto rounded-xl border border-line bg-card p-1.5 sm:mx-0"
          />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-ink">Scan to open on your phone</p>
            <p className="mt-1 break-all font-mono text-xs leading-relaxed text-ink-muted">{shareUrl}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
              A short link straight to the calculator — only the tradition, sign and theme, never your birth date.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" onClick={copySafeLink} className="btn-secondary px-4 py-2 text-sm">
                Copy share link
              </button>
            </div>
          </div>
        </div>

        {/* Social intents */}
        <div className="mt-5">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold">Share to</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {intents.map((intent) => (
              <a
                key={intent.id}
                href={intent.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("share_social_click", { ...shareEventParams(result), platform: intent.id })
                }
                className="social-chip"
              >
                {intent.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
            <button
              type="button"
              onClick={handleInstagram}
              className="social-chip"
              aria-label="Instagram — download the PNG and open Instagram"
            >
              Instagram
            </button>
            <button type="button" onClick={copySafeLink} className="social-chip">
              Copy Link
            </button>
            <button type="button" onClick={handleMore} className="social-chip">
              More
            </button>
          </div>
          {socialMessage ? (
            <p role="status" className="mt-2 text-sm leading-relaxed text-ink-soft">
              {socialMessage}
            </p>
          ) : null}
        </div>
      </div>

      <EntertainmentDisclaimer variant="inline" className="mt-5 border-t border-line pt-5" />
    </section>
  );
}
