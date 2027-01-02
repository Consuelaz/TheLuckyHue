import { entertainmentDisclaimerShort } from "@/content/site";
import type { CalculatorResult } from "./calculator";
import { getPillarBySlug } from "./chinese-zodiac";
import { buildQrMatrix, type QrMatrix } from "./qr";
import {
  DEFAULT_SHARE_CARD_FORMAT,
  DEFAULT_SHARE_CARD_STYLE,
  getShareCardFormat,
  getShareCardStyle,
  shareCardIllustrationSource,
  shareCardInterpretationLabel,
  shareCardModeLabel,
  shareCardTitle,
  shareCardUrl,
  shareCardYear,
  type ShareCardFormatId,
  type ShareCardStyleId,
} from "./share-card";

/**
 * Browser-only Canvas 2D renderer for the branded PNG share card.
 * 4 visual styles × 4 card formats, with the 12 zodiac illustrations and a QR
 * code to the short share URL. Uses only the safe, reproducible calculator
 * result — no birth date ever enters the canvas, filename or metadata.
 */

export const SHARE_CARD_WIDTH = 1080;
export const SHARE_CARD_HEIGHT = 1350;

type CardFrame = "festive" | "minimal" | "cute" | "editorial";

type CardTheme = {
  bg: string;
  bgTo?: string;
  ink: string;
  inkSoft: string;
  inkMuted: string;
  accent: string;
  line: string;
  panel: string;
  panelBorder: string;
  divider: string;
  swatchBorder: string;
  qrPlate: string;
  qrInk: string;
  qrBorder: string;
  radius: number;
  artRadius: number;
  frame: CardFrame;
  stars: boolean;
  blobs: boolean;
};

const THEMES: Record<ShareCardStyleId, CardTheme> = {
  celestial: {
    bg: "#0B1630",
    bgTo: "#172B52",
    ink: "#F8F1DF",
    inkSoft: "#D8CCB2",
    inkMuted: "#ABA18D",
    accent: "#E4C27C",
    line: "rgba(228,194,124,0.45)",
    panel: "rgba(255,255,255,0.06)",
    panelBorder: "rgba(228,194,124,0.55)",
    divider: "rgba(228,194,124,0.32)",
    swatchBorder: "rgba(255,255,255,0.18)",
    qrPlate: "#FBF6EA",
    qrInk: "#0B1630",
    qrBorder: "transparent",
    radius: 20,
    artRadius: 26,
    frame: "festive",
    stars: true,
    blobs: false,
  },
  ivory: {
    bg: "#FAF6EE",
    ink: "#1F1D1A",
    inkSoft: "#514C45",
    inkMuted: "#675F54",
    accent: "#7F5C1C",
    line: "#DDD0B8",
    panel: "#FFFDF8",
    panelBorder: "#DDD0B8",
    divider: "#DDD0B8",
    swatchBorder: "rgba(31,29,26,0.14)",
    qrPlate: "#FFFDF8",
    qrInk: "#1F1D1A",
    qrBorder: "#DDD0B8",
    radius: 12,
    artRadius: 16,
    frame: "minimal",
    stars: false,
    blobs: false,
  },
  pastel: {
    bg: "#FCEFF5",
    bgTo: "#E9EEFC",
    ink: "#382B45",
    inkSoft: "#574668",
    inkMuted: "#6F5F82",
    accent: "#9E4776",
    line: "rgba(158,71,118,0.28)",
    panel: "rgba(255,255,255,0.85)",
    panelBorder: "rgba(158,71,118,0.30)",
    divider: "rgba(158,71,118,0.22)",
    swatchBorder: "rgba(56,43,69,0.12)",
    qrPlate: "#FFFFFF",
    qrInk: "#382B45",
    qrBorder: "rgba(56,43,69,0.12)",
    radius: 26,
    artRadius: 36,
    frame: "cute",
    stars: false,
    blobs: true,
  },
  obsidian: {
    bg: "#1F1D1A",
    bgTo: "#27231E",
    ink: "#FAF6EE",
    inkSoft: "#CFC4AE",
    inkMuted: "#9E9380",
    accent: "#D2AB63",
    line: "rgba(210,171,99,0.5)",
    panel: "#292520",
    panelBorder: "rgba(210,171,99,0.45)",
    divider: "rgba(250,246,238,0.20)",
    swatchBorder: "rgba(250,246,238,0.16)",
    qrPlate: "#FAF6EE",
    qrInk: "#1F1D1A",
    qrBorder: "transparent",
    radius: 4,
    artRadius: 4,
    frame: "editorial",
    stars: false,
    blobs: false,
  },
};

const CJK_SERIF =
  '"Songti SC", "STSong", "Noto Serif CJK SC", "Source Han Serif SC", "SimSun", serif';

function cssVarFont(varName: string, fallback: string): string {
  if (typeof document === "undefined") return fallback;
  const value = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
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
  const radius = Math.max(0, Math.min(r, w / 2, h / 2));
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

function fitFontSize(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  startSize: number,
  family: string,
  weight = 500,
): number {
  let size = startSize;
  while (size > 12) {
    ctx.font = `${weight} ${size}px ${family}`;
    if (ctx.measureText(text).width <= maxWidth) break;
    size -= 2;
  }
  return size;
}

/** Letter-spaced single line (canvas has no portable letterSpacing). */
function drawSpaced(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  spacing: number,
  align: "left" | "center" | "right" = "left",
): void {
  const chars = Array.from(text);
  if (chars.length === 0) return;
  const widths = chars.map((ch) => ctx.measureText(ch).width);
  const total = widths.reduce((a, b) => a + b, 0) + spacing * Math.max(0, chars.length - 1);
  let cursor = align === "center" ? x - total / 2 : align === "right" ? x - total : x;
  ctx.save();
  ctx.textAlign = "left";
  chars.forEach((ch, i) => {
    ctx.fillText(ch, cursor, y);
    cursor += (widths[i] ?? 0) + spacing;
  });
  ctx.restore();
}

type DrawCtx = {
  ctx: CanvasRenderingContext2D;
  W: number;
  H: number;
  result: CalculatorResult;
  theme: CardTheme;
  display: string;
  sans: string;
  cjk: string;
  qr: QrMatrix;
  illustration: HTMLImageElement | null;
  year: number;
  url: string;
};

function rule(c: DrawCtx, x1: number, x2: number, y: number): void {
  const { ctx, theme } = c;
  ctx.save();
  ctx.strokeStyle = theme.divider;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x1, y);
  ctx.lineTo(x2, y);
  ctx.stroke();
  ctx.restore();
}

function paintBackground(c: DrawCtx): void {
  const { ctx, W, H, theme } = c;
  if (theme.bgTo) {
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, theme.bg);
    g.addColorStop(1, theme.bgTo);
    ctx.fillStyle = g;
  } else {
    ctx.fillStyle = theme.bg;
  }
  ctx.fillRect(0, 0, W, H);

  if (theme.stars) {
    let seed = 20270101;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const count = Math.round((W * H) / 26000);
    for (let i = 0; i < count; i++) {
      const x = rand() * W;
      const y = rand() * H;
      const r = 0.6 + rand() * 1.8;
      ctx.save();
      ctx.globalAlpha = 0.22 + rand() * 0.55;
      ctx.fillStyle = i % 5 === 0 ? theme.accent : "#FFFFFF";
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      if (i % 11 === 0) {
        ctx.strokeStyle = theme.accent;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x - r * 3.2, y);
        ctx.lineTo(x + r * 3.2, y);
        ctx.moveTo(x, y - r * 3.2);
        ctx.lineTo(x, y + r * 3.2);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  if (theme.blobs) {
    const blobs: Array<[number, number, number, string]> = [
      [W * 0.95, H * 0.06, Math.max(W, H) * 0.3, "rgba(244, 196, 220, 0.45)"],
      [W * 0.02, H * 0.9, Math.max(W, H) * 0.34, "rgba(197, 203, 248, 0.42)"],
      [W * 0.88, H * 0.94, Math.max(W, H) * 0.18, "rgba(250, 224, 180, 0.5)"],
      [W * 0.08, H * 0.08, Math.max(W, H) * 0.14, "rgba(255, 255, 255, 0.6)"],
    ];
    for (const [cx, cy, r, color] of blobs) {
      ctx.save();
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    // small 4-point sparkles
    const spark = (cx: number, cy: number, r: number) => {
      ctx.save();
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const ang = (Math.PI / 4) * i - Math.PI / 2;
        const rad = i % 2 === 0 ? r : r * 0.34;
        const px = cx + Math.cos(ang) * rad;
        const py = cy + Math.sin(ang) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };
    spark(W * 0.09, H * 0.2, 14);
    spark(W * 0.91, H * 0.32, 11);
    spark(W * 0.86, H * 0.66, 9);
    spark(W * 0.12, H * 0.78, 10);
  }
}

function drawFrame(c: DrawCtx): void {
  const { ctx, W, H, theme } = c;
  ctx.save();
  if (theme.frame === "festive") {
    ctx.strokeStyle = "rgba(228,194,124,0.7)";
    ctx.lineWidth = 2;
    roundedRect(ctx, 26, 26, W - 52, H - 52, 22);
    ctx.stroke();
    ctx.strokeStyle = "rgba(228,194,124,0.3)";
    ctx.lineWidth = 1;
    roundedRect(ctx, 36, 36, W - 72, H - 72, 16);
    ctx.stroke();
  } else if (theme.frame === "minimal") {
    ctx.strokeStyle = theme.line;
    ctx.lineWidth = 1.5;
    roundedRect(ctx, 28, 28, W - 56, H - 56, 18);
    ctx.stroke();
  } else if (theme.frame === "cute") {
    ctx.strokeStyle = "rgba(255,255,255,0.9)";
    ctx.lineWidth = 5;
    roundedRect(ctx, 24, 24, W - 48, H - 48, 40);
    ctx.stroke();
  } else {
    ctx.strokeStyle = "rgba(250,246,238,0.14)";
    ctx.lineWidth = 1;
    ctx.strokeRect(26, 26, W - 52, H - 52);
    ctx.strokeStyle = theme.accent;
    ctx.lineWidth = 2;
    const len = 30;
    const m = 26;
    const corners: Array<[number, number, number, number]> = [
      [m, m, 1, 1],
      [W - m, m, -1, 1],
      [m, H - m, 1, -1],
      [W - m, H - m, -1, -1],
    ];
    for (const [cx, cy, dx, dy] of corners) {
      ctx.beginPath();
      ctx.moveTo(cx + dx * len, cy);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx, cy + dy * len);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawBrandRow(c: DrawCtx, pad: number, yCenter: number, brandSize: number, domainSize: number): void {
  const { ctx, theme, W, sans } = c;
  ctx.save();
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  const r = brandSize * 0.52;
  ctx.fillStyle = theme.accent;
  ctx.beginPath();
  ctx.arc(pad + r, yCenter, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = theme.qrPlate;
  ctx.beginPath();
  ctx.arc(pad + r, yCenter, r * 0.36, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = theme.ink;
  ctx.font = `600 ${brandSize}px ${sans}`;
  drawSpaced(ctx, "THE LUCKY HUE", pad + r * 2 + brandSize * 0.55, yCenter, brandSize * 0.09);
  ctx.fillStyle = theme.inkMuted;
  ctx.font = `400 ${domainSize}px ${sans}`;
  ctx.textAlign = "right";
  ctx.fillText("theluckyhue.com", W - pad, yCenter);
  ctx.restore();
}

function drawPanel(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  r: number,
  fill: string,
  stroke: string,
  lineWidth = 2,
): void {
  ctx.save();
  ctx.fillStyle = fill;
  roundedRect(ctx, x, y, size, size, r);
  ctx.fill();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lineWidth;
  ctx.stroke();
  ctx.restore();
}

function drawHero(c: DrawCtx, x: number, y: number, size: number): void {
  const { ctx, theme, result, illustration, sans, cjk, display } = c;

  if (result.mode === "western" && result.sign) {
    if (illustration) {
      ctx.save();
      roundedRect(ctx, x, y, size, size, theme.artRadius);
      ctx.clip();
      ctx.drawImage(illustration, x, y, size, size);
      ctx.restore();
      ctx.save();
      ctx.strokeStyle = theme.panelBorder;
      ctx.lineWidth = Math.max(2, size * 0.006);
      roundedRect(ctx, x, y, size, size, theme.artRadius);
      ctx.stroke();
      ctx.restore();
      return;
    }
    drawPanel(ctx, x, y, size, theme.artRadius, theme.panel, theme.panelBorder);
    const initial = (result.signName ?? "?").slice(0, 1).toUpperCase();
    ctx.save();
    ctx.fillStyle = theme.accent;
    ctx.font = `500 ${Math.round(size * 0.42)}px ${display}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(initial, x + size / 2, y + size * 0.44);
    ctx.fillStyle = theme.inkMuted;
    ctx.font = `600 ${Math.round(size * 0.055)}px ${sans}`;
    drawSpaced(ctx, "WESTERN ZODIAC", x + size / 2, y + size * 0.76, size * 0.012, "center");
    ctx.restore();
    return;
  }

  if (result.mode === "chinese") {
    const pillar = result.pillar ? getPillarBySlug(result.pillar) : null;
    drawPanel(ctx, x, y, size, theme.artRadius, theme.panel, theme.panelBorder);
    if (pillar) {
      const chars = Array.from(pillar.hanziName);
      const charSize = Math.round(size * (chars.length > 1 ? 0.29 : 0.4));
      const gap = charSize * 0.1;
      const total = chars.length * charSize + (chars.length - 1) * gap;
      let cursor = x + (size - total) / 2;
      ctx.save();
      ctx.fillStyle = theme.accent;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.font = `600 ${charSize}px ${cjk}`;
      for (const ch of chars) {
        ctx.fillText(ch, cursor, y + size * 0.44);
        cursor += charSize + gap;
      }
      ctx.fillStyle = theme.inkMuted;
      ctx.font = `600 ${Math.round(size * 0.052)}px ${sans}`;
      drawSpaced(ctx, pillar.pinyinName.toUpperCase(), x + size / 2, y + size * 0.78, size * 0.014, "center");
      ctx.restore();
    }
    return;
  }

  // General inspiration: a three-dot palette mark using the result colours.
  drawPanel(ctx, x, y, size, theme.artRadius, theme.panel, theme.panelBorder);
  const cx = x + size / 2;
  const cy = y + size * 0.43;
  const rr = size * 0.19;
  const points: Array<[number, number]> = [
    [-rr * 0.92, -rr * 0.55],
    [rr * 0.92, -rr * 0.55],
    [0, rr * 0.72],
  ];
  result.colors.slice(0, 3).forEach((color, i) => {
    const [dx, dy] = points[i] ?? [0, 0];
    ctx.save();
    ctx.fillStyle = color.hex;
    ctx.beginPath();
    ctx.arc(cx + dx, cy + dy, rr, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = theme.swatchBorder;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();
  });
  ctx.save();
  ctx.fillStyle = theme.inkMuted;
  ctx.font = `600 ${Math.round(size * 0.052)}px ${sans}`;
  drawSpaced(ctx, "YOUR PALETTE", cx, y + size * 0.91, size * 0.014, "center");
  ctx.restore();
}

type PaletteOptions = {
  height: number;
  gap: number;
  nameSize: number;
  hexSize: number;
  nameGap: number;
  hexGap: number;
};

function drawPalette(c: DrawCtx, x: number, y: number, width: number, opts: PaletteOptions): number {
  const { ctx, theme, result, display, sans } = c;
  const colW = (width - opts.gap * 2) / 3;
  let lastBaseline = y;
  result.colors.slice(0, 3).forEach((color, i) => {
    const cx = x + i * (colW + opts.gap);
    ctx.save();
    ctx.fillStyle = color.hex;
    roundedRect(ctx, cx, y, colW, opts.height, Math.min(theme.radius, 24));
    ctx.fill();
    ctx.strokeStyle = theme.swatchBorder;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = theme.ink;
    ctx.font = `500 ${opts.nameSize}px ${display}`;
    ctx.fillText(truncateToWidth(ctx, color.name, colW), cx, y + opts.height + opts.nameGap);
    ctx.fillStyle = theme.inkMuted;
    ctx.font = `400 ${opts.hexSize}px ${sans}`;
    const hexBaseline = y + opts.height + opts.nameGap + opts.hexGap;
    ctx.fillText(color.hex.toUpperCase(), cx, hexBaseline);
    lastBaseline = hexBaseline;
    ctx.restore();
  });
  return lastBaseline;
}

function drawQr(c: DrawCtx, x: number, y: number, size: number): void {
  const { ctx, theme, qr } = c;
  const total = qr.size + 8;
  const cell = size / total;
  const radius = Math.max(8, Math.min(18, size * 0.12));
  ctx.save();
  ctx.fillStyle = theme.qrPlate;
  roundedRect(ctx, x, y, size, size, radius);
  ctx.fill();
  if (theme.qrBorder !== "transparent") {
    ctx.strokeStyle = theme.qrBorder;
    ctx.lineWidth = 1.5;
    roundedRect(ctx, x, y, size, size, radius);
    ctx.stroke();
  }
  ctx.fillStyle = theme.qrInk;
  const offset = 4 * cell;
  const overshoot = cell * 0.08;
  for (let row = 0; row < qr.size; row++) {
    for (let col = 0; col < qr.size; col++) {
      if (qr.isDark(row, col)) {
        ctx.fillRect(x + offset + col * cell, y + offset + row * cell, cell + overshoot, cell + overshoot);
      }
    }
  }
  ctx.restore();
}

function layoutPortrait(c: DrawCtx, tall: boolean): void {
  const { ctx, W, H, theme, result, display, sans } = c;
  const pad = tall ? 84 : 72;
  const inner = W - pad * 2;

  drawBrandRow(c, pad, pad + 14, tall ? 24 : 22, tall ? 21 : 20);
  rule(c, pad, W - pad, pad + 48);

  ctx.save();
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";

  // Eyebrow (mode)
  const eyebrowBase = tall ? pad + 132 : pad + 94;
  ctx.fillStyle = theme.accent;
  ctx.font = `600 ${tall ? 23 : 21}px ${sans}`;
  drawSpaced(ctx, shareCardModeLabel(result).toUpperCase(), pad, eyebrowBase, 2.2);

  // Title
  const title = shareCardTitle(c.year);
  const titleSize = fitFontSize(ctx, title, inner, tall ? 82 : 68, display, 500);
  ctx.fillStyle = theme.ink;
  ctx.font = `500 ${titleSize}px ${display}`;
  const titleBase = eyebrowBase + titleSize + (tall ? 14 : 8);
  ctx.fillText(truncateToWidth(ctx, title, inner), pad, titleBase);

  // Subject heading (e.g. "Leo · Love")
  const headingSize = tall ? 50 : 40;
  ctx.fillStyle = theme.inkSoft;
  ctx.font = `500 ${headingSize}px ${display}`;
  const headingBase = titleBase + headingSize + (tall ? 30 : 22);
  ctx.fillText(truncateToWidth(ctx, result.heading, inner), pad, headingBase);
  ctx.restore();

  // Illustration / emblem
  const heroSize = tall ? 720 : 420;
  const heroTop = tall ? headingBase + 52 : headingBase + 40;
  drawHero(c, (W - heroSize) / 2, heroTop, heroSize);

  // Palette
  const paletteTop = heroTop + heroSize + (tall ? 54 : 34);
  const lastBaseline = drawPalette(c, pad, paletteTop, inner, {
    height: tall ? 200 : 140,
    gap: tall ? 28 : 24,
    nameSize: tall ? 32 : 26,
    hexSize: tall ? 26 : 22,
    nameGap: tall ? 52 : 38,
    hexGap: tall ? 44 : 34,
  });

  // Interpretation label
  ctx.save();
  ctx.fillStyle = theme.accent;
  ctx.font = `600 ${tall ? 21 : 19}px ${sans}`;
  const interpBase = lastBaseline + (tall ? 54 : 46);
  drawSpaced(ctx, shareCardInterpretationLabel(result).toUpperCase(), pad, interpBase, 1.8);
  ctx.restore();

  const ruleY = (lastBaseline + (tall ? 54 : 46)) + (tall ? 34 : 30);
  rule(c, pad, W - pad, ruleY);

  // Footer: QR + short URL + disclaimer
  const qrSize = tall ? 172 : 128;
  const qrY = H - pad - qrSize;
  drawQr(c, pad, qrY, qrSize);

  const textX = pad + qrSize + (tall ? 30 : 24);
  const textW = W - pad - textX;
  ctx.save();
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = theme.ink;
  ctx.font = `600 ${tall ? 26 : 22}px ${sans}`;
  ctx.fillText("Scan to open on your phone", textX, qrY + (tall ? 34 : 26));
  ctx.fillStyle = theme.inkMuted;
  ctx.font = `400 ${tall ? 21 : 18}px ${sans}`;
  ctx.fillText(truncateToWidth(ctx, c.url, textW), textX, qrY + (tall ? 74 : 58));
  ctx.fillStyle = theme.inkMuted;
  ctx.font = `400 ${tall ? 20 : 17}px ${sans}`;
  drawWrapped(ctx, entertainmentDisclaimerShort, textX, qrY + (tall ? 122 : 96), textW, tall ? 28 : 23, 2);
  ctx.restore();
}

function layoutSquare(c: DrawCtx): void {
  const { ctx, W, H, theme, result, display, sans } = c;
  const pad = 60;
  const inner = W - pad * 2;

  drawBrandRow(c, pad, pad + 14, 19, 17);
  rule(c, pad, W - pad, pad + 40);

  ctx.save();
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";

  const eyebrowBase = pad + 88;
  ctx.fillStyle = theme.accent;
  ctx.font = `600 18px ${sans}`;
  drawSpaced(ctx, shareCardModeLabel(result).toUpperCase(), pad, eyebrowBase, 2);

  const title = shareCardTitle(c.year);
  const titleSize = fitFontSize(ctx, title, inner, 56, display, 500);
  ctx.fillStyle = theme.ink;
  ctx.font = `500 ${titleSize}px ${display}`;
  const titleBase = eyebrowBase + titleSize + 8;
  ctx.fillText(truncateToWidth(ctx, title, inner), pad, titleBase);

  ctx.fillStyle = theme.inkSoft;
  ctx.font = `500 34px ${display}`;
  const headingBase = titleBase + 34 + 18;
  ctx.fillText(truncateToWidth(ctx, result.heading, inner), pad, headingBase);
  ctx.restore();

  const heroSize = 300;
  const heroTop = headingBase + 24;
  drawHero(c, (W - heroSize) / 2, heroTop, heroSize);

  const paletteTop = heroTop + heroSize + 30;
  const lastBaseline = drawPalette(c, pad, paletteTop, inner, {
    height: 110,
    gap: 20,
    nameSize: 22,
    hexSize: 18,
    nameGap: 34,
    hexGap: 30,
  });

  ctx.save();
  ctx.fillStyle = theme.accent;
  ctx.font = `600 16px ${sans}`;
  const interpBase = lastBaseline + 40;
  drawSpaced(ctx, shareCardInterpretationLabel(result).toUpperCase(), pad, interpBase, 1.6);
  ctx.restore();

  rule(c, pad, W - pad, interpBase + 26);

  const qrSize = 112;
  const qrY = H - pad - qrSize;
  drawQr(c, pad, qrY, qrSize);

  const textX = pad + qrSize + 22;
  const textW = W - pad - textX;
  ctx.save();
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = theme.ink;
  ctx.font = `600 19px ${sans}`;
  ctx.fillText("Scan to open on your phone", textX, qrY + 22);
  ctx.fillStyle = theme.inkMuted;
  ctx.font = `400 16px ${sans}`;
  ctx.fillText(truncateToWidth(ctx, c.url, textW), textX, qrY + 48);
  ctx.fillStyle = theme.inkMuted;
  ctx.font = `400 16px ${sans}`;
  drawWrapped(ctx, entertainmentDisclaimerShort, textX, qrY + 82, textW, 21, 2);
  ctx.restore();
}

function layoutWide(c: DrawCtx): void {
  const { ctx, W, H, theme, result, display, sans } = c;
  const pad = 48;

  drawBrandRow(c, pad, pad + 16, 20, 17);
  rule(c, pad, W - pad, pad + 42);

  // Right: illustration / emblem
  const heroSize = 420;
  const heroX = W - pad - heroSize;
  drawHero(c, heroX, (H - heroSize) / 2, heroSize);

  const leftW = heroX - pad - 64;

  ctx.save();
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";

  const eyebrowBase = pad + 88;
  ctx.fillStyle = theme.accent;
  ctx.font = `600 16px ${sans}`;
  drawSpaced(ctx, shareCardModeLabel(result).toUpperCase(), pad, eyebrowBase, 1.8);

  const title = shareCardTitle(c.year);
  const titleSize = fitFontSize(ctx, title, leftW, 46, display, 500);
  ctx.fillStyle = theme.ink;
  ctx.font = `500 ${titleSize}px ${display}`;
  const titleBase = eyebrowBase + titleSize + 8;
  ctx.fillText(truncateToWidth(ctx, title, leftW), pad, titleBase);

  ctx.fillStyle = theme.inkSoft;
  ctx.font = `500 26px ${display}`;
  const headingBase = titleBase + 26 + 12;
  ctx.fillText(truncateToWidth(ctx, result.heading, leftW), pad, headingBase);
  ctx.restore();

  const paletteTop = headingBase + 22;
  const lastBaseline = drawPalette(c, pad, paletteTop, leftW, {
    height: 82,
    gap: 18,
    nameSize: 16,
    hexSize: 13,
    nameGap: 26,
    hexGap: 22,
  });

  ctx.save();
  ctx.fillStyle = theme.accent;
  ctx.font = `600 14px ${sans}`;
  const interpBase = lastBaseline + 28;
  drawSpaced(ctx, shareCardInterpretationLabel(result).toUpperCase(), pad, interpBase, 1.4);
  ctx.restore();

  const ruleY = interpBase + 18;
  rule(c, pad, pad + leftW, ruleY);

  const qrSize = 142;
  const qrY = H - 44 - qrSize;
  drawQr(c, pad, qrY, qrSize);

  const textX = pad + qrSize + 20;
  const textW = pad + leftW - textX;
  ctx.save();
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = theme.ink;
  ctx.font = `600 17px ${sans}`;
  ctx.fillText("Scan to open", textX, qrY + 20);
  ctx.fillStyle = theme.inkMuted;
  ctx.font = `400 14px ${sans}`;
  ctx.fillText(truncateToWidth(ctx, c.url.replace(/^https?:\/\//, ""), textW), textX, qrY + 44);
  ctx.fillStyle = theme.inkMuted;
  ctx.font = `400 14px ${sans}`;
  drawWrapped(ctx, entertainmentDisclaimerShort, textX, qrY + 74, textW, 18, 2);
  ctx.restore();
}

function layoutWallpaper(c: DrawCtx): void {
  const { ctx, W, H, theme, result, display, sans } = c;
  const cx = W / 2;

  // Keep the top 400px clear for the phone's lock-screen clock; the art sits in the middle band.
  const heroSize = 980;
  const heroTop = 400;
  drawHero(c, (W - heroSize) / 2, heroTop, heroSize);

  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";

  const eyebrowBase = heroTop + heroSize + 88;
  ctx.fillStyle = theme.accent;
  ctx.font = `600 24px ${sans}`;
  drawSpaced(ctx, shareCardModeLabel(result).toUpperCase(), cx, eyebrowBase, 2.6, "center");

  const headingSize = fitFontSize(ctx, result.heading, W - 160, 86, display, 500);
  ctx.fillStyle = theme.ink;
  ctx.font = `500 ${headingSize}px ${display}`;
  const headingBase = eyebrowBase + 78;
  ctx.fillText(truncateToWidth(ctx, result.heading, W - 160), cx, headingBase);

  // Three palette dots
  const dotsY = headingBase + 82;
  const gap = 128;
  result.colors.slice(0, 3).forEach((color, i) => {
    const dx = cx + (i - 1) * gap;
    ctx.beginPath();
    ctx.arc(dx, dotsY, 34, 0, Math.PI * 2);
    ctx.fillStyle = color.hex;
    ctx.fill();
    ctx.strokeStyle = theme.swatchBorder;
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  // Brand row near the bottom (above the home indicator area)
  const brandY = H - 150;
  const brandText = "THE LUCKY HUE";
  const spacing = 3;
  ctx.font = `600 24px ${sans}`;
  const chars = Array.from(brandText);
  const textW =
    chars.reduce((sum, ch) => sum + ctx.measureText(ch).width, 0) + spacing * (chars.length - 1);
  const totalW = 24 + 14 + textW;
  const startX = cx - totalW / 2;
  ctx.fillStyle = theme.accent;
  ctx.beginPath();
  ctx.arc(startX + 12, brandY, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = theme.qrPlate;
  ctx.beginPath();
  ctx.arc(startX + 12, brandY, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = theme.ink;
  ctx.textBaseline = "middle";
  drawSpaced(ctx, brandText, startX + 38, brandY, spacing, "left");
  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "center";
  ctx.fillStyle = theme.inkMuted;
  ctx.font = `400 22px ${sans}`;
  ctx.fillText("theluckyhue.com", cx, brandY + 46);
  ctx.restore();
}

export type RenderShareCardOptions = {
  style?: ShareCardStyleId;
  format?: ShareCardFormatId;
  year?: number;
  illustration?: HTMLImageElement | null;
  qrMatrix?: QrMatrix;
};

/** Draws the card onto the provided canvas and returns it. */
export function renderShareCardCanvas(
  result: CalculatorResult,
  canvas: HTMLCanvasElement,
  options: RenderShareCardOptions = {},
): HTMLCanvasElement {
  const style = getShareCardStyle(options.style ?? DEFAULT_SHARE_CARD_STYLE);
  const format = getShareCardFormat(options.format ?? DEFAULT_SHARE_CARD_FORMAT);
  const W = format.width;
  const H = format.height;
  canvas.width = W;
  canvas.height = H;

  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D context unavailable");

  const c: DrawCtx = {
    ctx,
    W,
    H,
    result,
    theme: THEMES[style.id],
    display: cssVarFont("--font-display", "Georgia, serif"),
    sans: cssVarFont("--font-sans", "system-ui, sans-serif"),
    cjk: CJK_SERIF,
    qr: options.qrMatrix ?? buildQrMatrix(shareCardUrl(result)),
    illustration: options.illustration ?? null,
    year: options.year ?? shareCardYear(),
    url: shareCardUrl(result),
  };

  paintBackground(c);
  drawFrame(c);

  if (format.id === "wallpaper") layoutWallpaper(c);
  else if (format.id === "wide") layoutWide(c);
  else if (format.id === "1x1") layoutSquare(c);
  else layoutPortrait(c, format.id === "9x16");

  return canvas;
}

const imageCache = new Map<string, Promise<HTMLImageElement | null>>();

/** Loads (and caches) an image; resolves null when loading fails. */
export function loadShareCardImage(src: string): Promise<HTMLImageElement | null> {
  if (typeof Image === "undefined") return Promise.resolve(null);
  const cached = imageCache.get(src);
  if (cached) return cached;
  const promise = new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
  imageCache.set(src, promise);
  return promise;
}

/** Loads the zodiac illustration for a Western result (null for other modes). */
export async function loadShareCardIllustration(result: CalculatorResult): Promise<HTMLImageElement | null> {
  const src = shareCardIllustrationSource(result);
  if (!src) return null;
  return loadShareCardImage(src);
}

/** Renders the card and returns a PNG Blob suitable for download or the clipboard. */
export async function renderShareCardBlob(
  result: CalculatorResult,
  options: RenderShareCardOptions = {},
): Promise<Blob> {
  if (typeof document !== "undefined" && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Font loading is best-effort; fall back to the system stack.
    }
  }
  const illustration =
    options.illustration !== undefined ? options.illustration : await loadShareCardIllustration(result);
  const canvas = document.createElement("canvas");
  renderShareCardCanvas(result, canvas, { ...options, illustration });
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("PNG export failed"));
    }, "image/png");
  });
}
