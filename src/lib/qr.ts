import qrcode from "qrcode-generator";

/**
 * Small, pure helpers around `qrcode-generator` (MIT, ~10KB gzip) so the QR
 * code is produced locally in the browser — no third-party image service sees
 * the share URL. The QR always encodes only the safe, reproducible share link.
 */

export type QrMatrix = {
  /** Module count per side (no quiet zone). */
  size: number;
  isDark: (row: number, col: number) => boolean;
};

export function buildQrMatrix(text: string, errorCorrection: "L" | "M" | "Q" | "H" = "M"): QrMatrix {
  if (!text) throw new Error("QR text is required");
  const qr = qrcode(0, errorCorrection);
  qr.addData(text);
  qr.make();
  const size = qr.getModuleCount();
  return {
    size,
    isDark: (row, col) => row >= 0 && col >= 0 && row < size && col < size && qr.isDark(row, col),
  };
}

/** Single SVG path (viewBox = size + 2 * quietZone) for the dark modules. */
export function qrSvgPath(matrix: QrMatrix, quietZone = 4): string {
  const parts: string[] = [];
  for (let row = 0; row < matrix.size; row++) {
    for (let col = 0; col < matrix.size; col++) {
      if (matrix.isDark(row, col)) {
        parts.push(`M${col + quietZone} ${row + quietZone}h1v1h-1z`);
      }
    }
  }
  return parts.join("");
}
