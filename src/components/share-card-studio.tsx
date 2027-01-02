"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { CalculatorResult } from "@/lib/calculator";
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
import { QrCode } from "./qr-code";

type CopyState = "idle" | "copied" | "error";
type DownloadState = "idle" | "working" | "done" | "error";
type ImageState = "idle" | "working" | "copied" | "error";

const COPY_MESSAGE: Record<CopyState, string> = {
  idle: "Share links carry only the tradition, sign and theme — never your birth date.",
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

/** Heading for the studio, e.g. "Create & share your Leo card". */
function studioHeading(result: CalculatorResult): string {
  if (result.mode === "western" && result.signName) {
    return `Create & share your ${result.signName} card`;
  }
  if (result.mode === "chinese") {
    return `Create & share your ${result.heading.replace(/\s*·\s*.*$/, "")} card`;
  }
  return `Create & share your ${result.themeLabel} palette card`;
}

export function ShareCardStudio({ result }: { result: CalculatorResult }) {
  const [styleId, setStyleId] = useState<ShareCardStyleId>(DEFAULT_SHARE_CARD_STYLE);
  const [formatId, setFormatId] = useState<ShareCardFormatId>(DEFAULT_SHARE_CARD_FORMAT);
  const [moreOpen, setMoreOpen] = useState(false);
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
  const intentById = (id: string) => intents.find((intent) => intent.id === id);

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

  const primaryIntents = (["whatsapp", "x", "facebook", "pinterest"] as const)
    .map((id) => intentById(id))
    .filter((intent): intent is NonNullable<typeof intent> => Boolean(intent));
  const extraIntents = (["telegram", "email"] as const)
    .map((id) => intentById(id))
    .filter((intent): intent is NonNullable<typeof intent> => Boolean(intent));

  return (
    <section
      id="share-card-studio"
      aria-labelledby="studio-heading"
      className="mt-10 scroll-mt-28 rounded-3xl border border-gold-soft/60 bg-card p-5 shadow-[0_1px_0_rgba(31,29,26,0.04),0_18px_40px_-28px_rgba(31,29,26,0.35)] sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-5">
        <div className="min-w-0">
          <p className="eyebrow">Share card studio</p>
          <h2 id="studio-heading" className="mt-2 font-display text-2xl leading-tight text-ink sm:text-3xl">
            {studioHeading(result)}
          </h2>
        </div>
        <p className="rounded-full border border-line bg-parchment/70 px-3.5 py-1.5 text-xs font-medium text-ink-soft">
          Ready to export · {format.label} ({format.width}×{format.height})
        </p>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)] lg:gap-8">
        {/* Left: live preview */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="flex min-h-[280px] items-center justify-center rounded-2xl border border-line bg-parchment/70 p-4 sm:p-5">
            <canvas
              ref={previewRef}
              width={format.width}
              height={format.height}
              role="img"
              aria-label={`Share card preview: ${style.name} · ${style.label}, ${format.label}, ${format.width} by ${format.height} pixels`}
              className="block h-auto max-h-[460px] w-auto max-w-full rounded-xl"
            />
          </div>
          <p className="mt-3 text-center text-xs leading-relaxed text-ink-muted">
            Preview proof: {format.width} × {format.height} px · PNG · matches download 1:1
          </p>
        </div>

        {/* Right: controls */}
        <div className="min-w-0">
          <fieldset>
            <legend className="field-label text-base">Choose your card style</legend>
            <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {SHARE_CARD_STYLES.map((option) => {
                const checked = styleId === option.id;
                return (
                  <label
                    key={option.id}
                    htmlFor={`card-style-${option.id}`}
                    className={`flex cursor-pointer items-start gap-2.5 rounded-2xl border p-3 transition-colors ${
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
                      <span className="flex items-center gap-1.5 text-sm font-semibold text-ink">
                        <span
                          aria-hidden="true"
                          className="inline-block h-3 w-3 shrink-0 rounded-full border border-line"
                          style={{ backgroundColor: option.background }}
                        />
                        {option.name}
                      </span>
                      <span className="mt-0.5 block text-xs leading-snug text-ink-muted">{option.label}</span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="mt-6">
            <legend className="field-label text-base">Choose your card format</legend>
            <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
              {SHARE_CARD_FORMATS.map((option) => {
                const checked = formatId === option.id;
                return (
                  <label
                    key={option.id}
                    htmlFor={`card-format-${option.id}`}
                    className={`flex cursor-pointer items-start gap-2 rounded-2xl border p-2.5 transition-colors ${
                      checked
                        ? "border-gold bg-gold-wash/50"
                        : "border-line bg-card hover:border-gold-soft"
                    }`}
                  >
                    <input
                      id={`card-format-${option.id}`}
                      type="radio"
                      name="card-format"
                      value={option.id}
                      checked={checked}
                      onChange={() => setFormatId(option.id)}
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#7f5c1c]"
                    />
                    <span className="min-w-0">
                      <span className="block whitespace-nowrap text-[0.8125rem] font-semibold text-ink">
                        {option.label}
                      </span>
                      <span className="mt-0.5 block text-[0.6875rem] leading-snug text-ink-muted">
                        {option.note}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={handleDownload}
              disabled={downloadState === "working"}
              className="btn-primary w-full disabled:opacity-60"
            >
              {downloadState === "working" ? "Preparing PNG…" : "Download PNG card"}
            </button>
            <button
              type="button"
              onClick={handleCopyImage}
              disabled={imageState === "working"}
              className="btn-secondary w-full disabled:opacity-60"
            >
              {imageState === "working" ? "Copying…" : "Copy image"}
            </button>
          </div>

          <div className="mt-3 min-h-5 space-y-1" aria-live="polite">
            {DOWNLOAD_MESSAGE[downloadState] ? (
              <p className="text-sm leading-relaxed text-ink-soft">{DOWNLOAD_MESSAGE[downloadState]}</p>
            ) : null}
            {IMAGE_MESSAGE[imageState] ? (
              <p className="text-sm leading-relaxed text-ink-soft">{IMAGE_MESSAGE[imageState]}</p>
            ) : null}
          </div>

          {/* Share row */}
          <div className="mt-5 flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-semibold uppercase tracking-[0.12em] text-gold">Share</span>
            {primaryIntents.map((intent) => (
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
            <button
              type="button"
              onClick={() => setMoreOpen((open) => !open)}
              aria-expanded={moreOpen}
              aria-controls="share-more-panel"
              className="social-chip"
            >
              More <span aria-hidden="true">{moreOpen ? "▴" : "▾"}</span>
            </button>
          </div>

          {moreOpen ? (
            <div
              id="share-more-panel"
              className="mt-2.5 flex flex-wrap items-center gap-2 rounded-2xl border border-line bg-parchment/60 p-3"
            >
              <span className="mr-1 text-xs font-medium text-ink-muted">More ways to share</span>
              {extraIntents.map((intent) => (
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
              <button type="button" onClick={handleNativeShare} className="social-chip">
                Share via device
              </button>
            </div>
          ) : null}

          <div className="mt-2.5 space-y-1" aria-live="polite">
            <p role="status" className="text-sm leading-relaxed text-ink-soft">
              {COPY_MESSAGE[copyState]}
            </p>
            {shareMessage ? <p className="text-sm leading-relaxed text-ink-soft">{shareMessage}</p> : null}
            {socialMessage ? (
              <p role="status" className="text-sm leading-relaxed text-ink-soft">
                {socialMessage}
              </p>
            ) : null}
          </div>
        </div>
      </div>

      {/* QR panel */}
      <div className="mt-8 grid gap-5 rounded-2xl border border-line bg-parchment/60 p-5 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center sm:p-6">
        <QrCode
          value={shareUrl}
          size={124}
          label={`QR code to open the ${result.heading} color card: ${shareUrl}`}
          className="mx-auto rounded-xl border border-line bg-card p-2 sm:mx-0"
        />
        <div className="min-w-0">
          <h3 className="font-display text-2xl leading-snug text-ink">Scan on mobile</h3>
          <p className="mt-1.5 break-all font-mono text-xs leading-relaxed text-ink-muted">{shareUrl}</p>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">
            Opens the calculator with this result already selected. The short link holds only the tradition,
            sign and theme — never a birth date.
          </p>
        </div>
      </div>
    </section>
  );
}
