import { entertainmentDisclaimerShort } from "@/content/site";
import type { CalculatorResult } from "./calculator";
import {
  shareCardInterpretationLabel,
  shareCardModeLabel,
  shareCardSubject,
  shareCardTitle,
  shareCardYear,
} from "./share-card";

/**
 * Browser-only Canvas 2D renderer for the branded PNG share card.
 * Zero external dependencies. Uses only the safe, reproducible calculator
 * result — no birth date ever enters the canvas, filename or metadata.
 */

export const SHARE_CARD_WIDTH = 1080;
export const SHARE_CARD_HEIGHT = 1350;

const C = {
  ivory: "#FAF6EE",
  card: "#FFFDF8",
  ink: "#1F1D1A",
  inkSoft: "#514C45",
  inkMuted: "#675F54",
  gold: "#7F5C1C",
  goldSoft: "#C9A45C",
  line: "#DDD0B8",
  goldWash: "#F0E4C9",
};

function fontStack(cssVar: string, fallback: string): string {
  if (typeof document === "undefined") return fallback;
  const value = getComputedStyle(document.documentElement).getPropertyValue(cssVar).trim();
  return value ? `${value}, ${fallback}` : fallback;
}

function roundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

/** Word-wraps text to maxWidth and returns the lines; honors explicit newlines. */
function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const lines: string[] = [];
  for (const paragraph of text.split("\n")) {
    const words = paragraph.split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      lines.push("");
      continue;
    }
    let current = words[0] ?? "";
    for (let i = 1; i < words.length; i++) {
      const candidate = `${current} ${words[i]}`;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        lines.push(current);
        current = words[i] ?? "";
      }
    }
    lines.push(current);
  }
  return lines;
}

function truncateToWidth(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let out = text;
  while (out.length > 1 && ctx.measureText(`${out}…`).width > maxWidth) {
    out = out.slice(0, -1);
  }
  return `${out}…`;
}

function drawWrapped(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 6,
): number {
  const lines = wrapText(ctx, text, maxWidth).slice(0, maxLines);
  lines.forEach((line, idx) => {
    ctx.fillText(line, x, y + idx * lineHeight);
  });
  return y + lines.length * lineHeight;
}

/** Draws the card onto a provided canvas and returns it. */
export function renderShareCardCanvas(
  result: CalculatorResult,
  canvas: HTMLCanvasElement,
  year: number = shareCardYear(),
): HTMLCanvasElement {
  canvas.width = SHARE_CARD_WIDTH;
  canvas.height = SHARE_CARD_HEIGHT;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D context unavailable");

  const display = fontStack("--font-display", "Georgia, serif");
  const sans = fontStack("--font-sans", "system-ui, sans-serif");
  const pad = 72;
  const innerWidth = SHARE_CARD_WIDTH - pad * 2;

  // Background
  ctx.fillStyle = C.ivory;
  ctx.fillRect(0, 0, SHARE_CARD_WIDTH, SHARE_CARD_HEIGHT);

  // Outer framed card
  ctx.fillStyle = C.card;
  roundedRect(ctx, 36, 36, SHARE_CARD_WIDTH - 72, SHARE_CARD_HEIGHT - 72, 32);
  ctx.fill();
  ctx.strokeStyle = C.line;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Top brand row
  ctx.fillStyle = C.gold;
  ctx.beginPath();
  ctx.arc(pad + 16, pad + 14, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = C.card;
  ctx.beginPath();
  ctx.arc(pad + 16, pad + 14, 5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = C.ink;
  ctx.font = `500 26px ${sans}`;
  ctx.textBaseline = "middle";
  ctx.fillText("THE LUCKY HUE", pad + 44, pad + 14);

  ctx.fillStyle = C.inkMuted;
  ctx.font = `400 22px ${sans}`;
  ctx.textAlign = "right";
  ctx.fillText("theluckyhue.com", SHARE_CARD_WIDTH - pad, pad + 14);
  ctx.textAlign = "left";

  // Hairline
  ctx.strokeStyle = C.line;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(pad, pad + 56);
  ctx.lineTo(SHARE_CARD_WIDTH - pad, pad + 56);
  ctx.stroke();

  // Eyebrow
  ctx.fillStyle = C.gold;
  ctx.font = `500 22px ${sans}`;
  ctx.textBaseline = "alphabetic";
  ctx.fillText("YOUR PERSONAL PALETTE", pad, pad + 122);

  // Headline
  ctx.fillStyle = C.ink;
  ctx.font = `500 68px ${display}`;
  const titleLine = truncateToWidth(ctx, shareCardTitle(year), innerWidth);
  ctx.fillText(titleLine, pad, pad + 206);

  // Mode + subject line
  const subject = shareCardSubject(result);
  const modeLine = [shareCardModeLabel(result), subject].filter(Boolean).join(" · ");
  ctx.fillStyle = C.inkSoft;
  ctx.font = `400 30px ${sans}`;
  drawWrapped(ctx, modeLine, pad, pad + 264, innerWidth, 40, 2);

  // Theme pill
  ctx.font = `500 24px ${sans}`;
  const themeText = `${result.themeLabel} theme`;
  const pillW = ctx.measureText(themeText).width + 48;
  const pillY = pad + 300;
  ctx.fillStyle = C.goldWash;
  roundedRect(ctx, pad, pillY, pillW, 52, 26);
  ctx.fill();
  ctx.fillStyle = C.gold;
  ctx.textBaseline = "middle";
  ctx.fillText(themeText, pad + 24, pillY + 26);
  ctx.textBaseline = "alphabetic";

  // Swatches
  const swatchTop = pad + 400;
  const swatchHeight = 360;
  const gap = 24;
  const swatchWidth = (innerWidth - gap * 2) / 3;
  const labelY = swatchTop + swatchHeight + 48;

  result.colors.forEach((color, idx) => {
    const x = pad + idx * (swatchWidth + gap);
    ctx.fillStyle = color.hex;
    roundedRect(ctx, x, swatchTop, swatchWidth, swatchHeight, 20);
    ctx.fill();
    ctx.strokeStyle = "rgba(31,29,26,0.12)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = C.ink;
    ctx.font = `500 28px ${display}`;
    ctx.fillText(truncateToWidth(ctx, color.name, swatchWidth), x, labelY);

    ctx.fillStyle = C.inkMuted;
    ctx.font = `400 24px ${sans}`;
    ctx.fillText(color.hex.toUpperCase(), x, labelY + 38);
  });

  // Interpretation label
  const interpY = labelY + 112;
  ctx.fillStyle = C.gold;
  ctx.font = `500 20px ${sans}`;
  ctx.fillText(shareCardInterpretationLabel(result).toUpperCase(), pad, interpY);

  // Divider above disclaimer
  const dividerY = interpY + 34;
  ctx.strokeStyle = C.line;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(pad, dividerY);
  ctx.lineTo(SHARE_CARD_WIDTH - pad, dividerY);
  ctx.stroke();

  // Disclaimer
  ctx.fillStyle = C.inkMuted;
  ctx.font = `400 21px ${sans}`;
  drawWrapped(ctx, entertainmentDisclaimerShort, pad, dividerY + 46, innerWidth, 32, 4);

  // Footer
  ctx.fillStyle = C.inkMuted;
  ctx.font = `400 20px ${sans}`;
  ctx.textBaseline = "middle";
  ctx.fillText("Editorial & cultural exploration · not a prediction", pad, SHARE_CARD_HEIGHT - pad - 34);
  ctx.textAlign = "right";
  ctx.fillText(String(year), SHARE_CARD_WIDTH - pad, SHARE_CARD_HEIGHT - pad - 34);
  ctx.textAlign = "left";

  return canvas;
}

/** Renders the card and returns a PNG Blob suitable for download. */
export async function renderShareCardBlob(result: CalculatorResult, year?: number): Promise<Blob> {
  if (typeof document !== "undefined" && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Font loading is best-effort; fall back to the system stack.
    }
  }
  const canvas = document.createElement("canvas");
  renderShareCardCanvas(result, canvas, year);
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("PNG export failed"));
    }, "image/png");
  });
}
