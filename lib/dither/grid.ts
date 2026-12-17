/**
 * Pure maths behind <DitherImage>: turn RGBA pixels (already resampled to one
 * pixel per grid cell) into a list of square dots. No DOM in here, so it is unit
 * tested.
 */

export type Channel = "luma" | "red" | "warm";

export interface GridOptions {
  /** Which part of the pixel counts as "bright". `red` and `warm` cut blue skies out of stone. */
  channel: Channel;
  /** Black point and white point, 0..1. */
  levels: [number, number];
  gamma: number;
  /** Local contrast boost (unsharp mask) so shapes survive the coarse grid. 0 = off. */
  edge: number;
  /** Fraction of the height, measured from the bottom, over which dots fade out. */
  fadeBottom: number;
  /** Multiplies how many cells carry a dot. 1 = default. */
  density: number;
}

export const DEFAULT_GRID: GridOptions = {
  channel: "luma",
  levels: [0.08, 0.92],
  gamma: 1,
  edge: 0,
  fadeBottom: 0.28,
  density: 1,
};

/** 4x4 Bayer matrix, flattened. Ordered dithering gives the classic stippled look. */
export const BAYER4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5] as const;

const clamp01 = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);

export function smoothstep(e0: number, e1: number, x: number): number {
  const t = clamp01((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
}

export function pixelValue(r: number, g: number, b: number, channel: Channel): number {
  const R = r / 255;
  const G = g / 255;
  const B = b / 255;
  const luma = 0.2126 * R + 0.7152 * G + 0.0722 * B;
  switch (channel) {
    case "red":
      return R;
    case "warm":
      // Warm stone is red-heavy, sky and shade are blue-heavy.
      return clamp01(1.6 * (R - B) + 0.35 * luma);
    default:
      return luma;
  }
}

export function applyLevels(v: number, lo: number, hi: number, gamma: number): number {
  const span = Math.max(1e-6, hi - lo);
  return clamp01((v - lo) / span) ** gamma;
}

/** 1 above the fade zone, easing to 0 at the very bottom row. */
export function bottomFade(row: number, rows: number, fraction: number): number {
  if (fraction <= 0) return 1;
  const start = 1 - fraction;
  const p = (row + 0.5) / rows;
  if (p <= start) return 1;
  return 1 - smoothstep(start, 1, p);
}

/** One brightness value (0..1) per cell, with levels, gamma, alpha and edge boost applied. */
export function sampleValues(
  rgba: Uint8ClampedArray,
  cols: number,
  rows: number,
  opts: GridOptions,
): Float32Array {
  const n = cols * rows;
  const base = new Float32Array(n);
  const [lo, hi] = opts.levels;
  for (let i = 0; i < n; i++) {
    const o = i * 4;
    const a = rgba[o + 3] / 255;
    base[i] = applyLevels(pixelValue(rgba[o], rgba[o + 1], rgba[o + 2], opts.channel), lo, hi, opts.gamma) * a;
  }
  if (opts.edge <= 0) return base;

  const out = new Float32Array(n);
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      let sum = 0;
      let count = 0;
      for (let dy = -1; dy <= 1; dy++) {
        const yy = y + dy;
        if (yy < 0 || yy >= rows) continue;
        for (let dx = -1; dx <= 1; dx++) {
          const xx = x + dx;
          if (xx < 0 || xx >= cols) continue;
          sum += base[yy * cols + xx];
          count++;
        }
      }
      const v = base[y * cols + x];
      out[y * cols + x] = clamp01(v + opts.edge * (v - sum / count));
    }
  }
  return out;
}

export interface Dots {
  count: number;
  col: Uint16Array;
  row: Uint16Array;
  /** Dot edge as a fraction of the cell, 0..1. */
  size: Float32Array;
  /** Base opacity, 0..1. */
  alpha: Float32Array;
}

/**
 * Chooses which cells get a dot (ordered dithering against the Bayer matrix) and
 * how big and bright each one is. Brightness drives both size and opacity.
 */
export function buildDots(values: Float32Array, cols: number, rows: number, opts: GridOptions): Dots {
  const max = cols * rows;
  const col = new Uint16Array(max);
  const row = new Uint16Array(max);
  const size = new Float32Array(max);
  const alpha = new Float32Array(max);
  let count = 0;

  for (let y = 0; y < rows; y++) {
    const fade = bottomFade(y, rows, opts.fadeBottom);
    if (fade <= 0.01) continue;
    for (let x = 0; x < cols; x++) {
      const v = values[y * cols + x] * fade;
      if (v < 0.045) continue;
      const threshold = (BAYER4[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
      if (v * opts.density < threshold * 0.92) continue;
      col[count] = x;
      row[count] = y;
      size[count] = 0.24 + 0.7 * v ** 0.75;
      alpha[count] = 0.3 + 0.7 * v;
      count++;
    }
  }
  return { count, col, row, size, alpha };
}
