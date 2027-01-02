import { buildQrMatrix, qrSvgPath } from "@/lib/qr";

type QrCodeProps = {
  /** The exact text to encode — use only the safe share URL. */
  value: string;
  /** Rendered size in CSS pixels. */
  size?: number;
  label?: string;
  className?: string;
  quietZone?: number;
};

/** Inline SVG QR code generated locally (no third-party image requests). */
export function QrCode({ value, size = 120, label, className, quietZone = 4 }: QrCodeProps) {
  const matrix = buildQrMatrix(value);
  const total = matrix.size + quietZone * 2;
  const path = qrSvgPath(matrix, quietZone);

  return (
    <svg
      viewBox={`0 0 ${total} ${total}`}
      width={size}
      height={size}
      role="img"
      aria-label={label ?? `QR code linking to ${value}`}
      className={className}
      shapeRendering="crispEdges"
    >
      <rect width={total} height={total} fill="#FFFDF8" />
      <path d={path} fill="#1F1D1A" />
    </svg>
  );
}
