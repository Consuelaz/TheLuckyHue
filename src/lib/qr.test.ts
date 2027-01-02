import { describe, expect, it } from "vitest";
import { buildQrMatrix, qrSvgPath } from "./qr";

const URL = "https://theluckyhue.com/lucky-color-calculator/?t=w&s=leo&th=love";

describe("buildQrMatrix", () => {
  it("builds a deterministic square QR matrix with the three finder patterns", () => {
    const a = buildQrMatrix(URL);
    const b = buildQrMatrix(URL);
    expect(a.size).toBeGreaterThanOrEqual(21);
    expect(a.size).toBeLessThanOrEqual(57);

    for (const [r, c] of [
      [0, 0],
      [0, a.size - 1],
      [a.size - 1, 0],
    ] as const) {
      expect(a.isDark(r, c)).toBe(true);
    }
    // Separator ring just outside the top-left finder is always light.
    expect(a.isDark(7, 7)).toBe(false);

    for (let r = 0; r < a.size; r++) {
      for (let c = 0; c < a.size; c++) {
        expect(a.isDark(r, c)).toBe(b.isDark(r, c));
      }
    }
  });

  it("changes when the encoded URL changes", () => {
    const a = buildQrMatrix(URL);
    const b = buildQrMatrix(URL.replace("s=leo", "s=virgo"));
    let diff = 0;
    const size = Math.max(a.size, b.size);
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (a.isDark(r, c) !== b.isDark(r, c)) diff++;
      }
    }
    expect(diff).toBeGreaterThan(0);
  });

  it("rejects empty text", () => {
    expect(() => buildQrMatrix("")).toThrow();
  });

  it("returns an SVG path that stays inside the quiet-zone viewBox", () => {
    const m = buildQrMatrix(URL);
    const quiet = 4;
    const path = qrSvgPath(m, quiet);
    expect(path.length).toBeGreaterThan(1000);
    const coords = [...path.matchAll(/M(\d+) (\d+)/g)].map((hit) => [Number(hit[1]), Number(hit[2])] as const);
    expect(coords.length).toBeGreaterThan(200);
    for (const [x, y] of coords) {
      expect(x).toBeGreaterThanOrEqual(quiet);
      expect(y).toBeGreaterThanOrEqual(quiet);
      expect(x).toBeLessThan(m.size + quiet);
      expect(y).toBeLessThan(m.size + quiet);
    }
  });
});
