import { buildDots, sampleValues, type Dots, type GridOptions } from "./grid";

export interface Crop {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface EngineOptions extends GridOptions {
  /** Grid cell size in CSS pixels. */
  cell: number;
  fit: "cover" | "contain";
  /** Focal point used when the image is cropped by `cover` (or placed by `contain`). */
  position: [number, number];
  /** Normalised source rectangle to use instead of the whole image. */
  crop?: Crop;
  /** 0..1. How far a flickering dot dims. */
  shimmer: number;
  hover: boolean;
  /** Scales every dot. */
  dotScale: number;
}

const LEVELS = 14;
const FRAME_MS = 1000 / 20;
const HOVER_RADIUS = 130; // CSS px

type Source = HTMLImageElement | HTMLCanvasElement | ImageBitmap;

/**
 * Draws a grayscale-ish image as a field of square dots on a canvas.
 * Owns no DOM besides the canvas it is given; the React wrapper handles lifecycle.
 */
export class DitherEngine {
  private ctx: CanvasRenderingContext2D;
  private scratch: HTMLCanvasElement;
  private source: Source | null = null;
  private dots: Dots | null = null;

  private cur = new Float32Array(0);
  private tgt = new Float32Array(0);
  private sz = new Float32Array(0);
  private ox = new Float32Array(0);
  private oy = new Float32Array(0);
  private lvl = new Uint8Array(0);
  private order = new Uint32Array(0);
  private counts = new Int32Array(LEVELS);
  private starts = new Int32Array(LEVELS);
  private cursor = new Int32Array(LEVELS);

  private cssW = 0;
  private cssH = 0;
  private dpr = 1;
  private cell = 6;
  private cols = 0;
  private rows = 0;

  private raf = 0;
  private last = 0;
  private running = false;
  private pointer = { x: 0, y: 0, target: 0, strength: 0 };

  constructor(
    private canvas: HTMLCanvasElement,
    private opts: EngineOptions,
  ) {
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) throw new Error("2D canvas is not available");
    this.ctx = ctx;
    this.scratch = document.createElement("canvas");
  }

  setSource(source: Source) {
    this.source = source;
    this.rebuild();
  }

  /** Called with the host element's size in CSS pixels. */
  resize(cssW: number, cssH: number) {
    const w = Math.round(cssW);
    const h = Math.round(cssH);
    if (w < 2 || h < 2) return;
    if (w === this.cssW && h === this.cssH && this.dpr === this.currentDpr()) return;
    this.cssW = w;
    this.cssH = h;
    this.rebuild();
  }

  /** Start or stop the shimmer loop. Stopping leaves a clean static frame. */
  setRunning(on: boolean) {
    if (on === this.running) return;
    this.running = on;
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    if (on) {
      this.last = 0;
      this.raf = requestAnimationFrame(this.tick);
    } else {
      this.pointer.target = 0;
      this.pointer.strength = 0;
      this.render(false);
    }
  }

  /** Pointer position in CSS pixels relative to the canvas, or null when it has left. */
  setPointer(x: number | null, y?: number) {
    if (x === null) {
      this.pointer.target = 0;
      return;
    }
    this.pointer.x = x;
    this.pointer.y = y ?? 0;
    this.pointer.target = 1;
  }

  dispose() {
    this.running = false;
    cancelAnimationFrame(this.raf);
    this.source = null;
    this.dots = null;
  }

  private currentDpr() {
    return Math.min(window.devicePixelRatio || 1, 2);
  }

  private rebuild() {
    if (!this.source || this.cssW < 2) return;
    this.dpr = this.currentDpr();
    this.cell = Math.max(2, Math.round(this.opts.cell * this.dpr));
    this.canvas.width = Math.round(this.cssW * this.dpr);
    this.canvas.height = Math.round(this.cssH * this.dpr);
    this.cols = Math.ceil(this.canvas.width / this.cell);
    this.rows = Math.ceil(this.canvas.height / this.cell);

    const values = this.sample();
    const dots = buildDots(values, this.cols, this.rows, this.opts);
    this.dots = dots;
    const n = dots.count;
    this.cur = new Float32Array(n);
    this.tgt = new Float32Array(n);
    this.sz = new Float32Array(n);
    this.ox = new Float32Array(n);
    this.oy = new Float32Array(n);
    this.lvl = new Uint8Array(n);
    this.order = new Uint32Array(n);
    this.render(false);
  }

  /** Resamples the source to one pixel per grid cell and returns brightness values. */
  private sample(): Float32Array {
    const src = this.source!;
    const iw = "naturalWidth" in src ? src.naturalWidth : src.width;
    const ih = "naturalHeight" in src ? src.naturalHeight : src.height;
    const { cols, rows } = this;
    const crop = this.opts.crop ?? { x: 0, y: 0, w: 1, h: 1 };

    let sx = crop.x * iw;
    let sy = crop.y * ih;
    let sw = crop.w * iw;
    let sh = crop.h * ih;

    this.scratch.width = cols;
    this.scratch.height = rows;
    const g = this.scratch.getContext("2d", { willReadFrequently: true })!;
    g.clearRect(0, 0, cols, rows);
    g.imageSmoothingEnabled = true;
    g.imageSmoothingQuality = "high";

    if (this.opts.fit === "cover") {
      const destAspect = cols / rows;
      const srcAspect = sw / sh;
      if (srcAspect > destAspect) {
        const nsw = sh * destAspect;
        sx += (sw - nsw) * this.opts.position[0];
        sw = nsw;
      } else {
        const nsh = sw / destAspect;
        sy += (sh - nsh) * this.opts.position[1];
        sh = nsh;
      }
      g.drawImage(src, sx, sy, sw, sh, 0, 0, cols, rows);
    } else {
      const scale = Math.min(cols / sw, rows / sh);
      const dw = sw * scale;
      const dh = sh * scale;
      g.drawImage(src, sx, sy, sw, sh, (cols - dw) * this.opts.position[0], (rows - dh) * this.opts.position[1], dw, dh);
    }
    return sampleValues(g.getImageData(0, 0, cols, rows).data, cols, rows, this.opts);
  }

  private tick = (now: number) => {
    if (!this.running) return;
    this.raf = requestAnimationFrame(this.tick);
    if (now - this.last < FRAME_MS) return;
    this.last = now;
    const p = this.pointer;
    p.strength += (p.target - p.strength) * 0.18;
    if (p.strength < 0.005 && p.target === 0) p.strength = 0;
    this.render(true);
  };

  private render(animated: boolean) {
    const { ctx, dots } = this;
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    if (!dots || dots.count === 0) return;

    const n = dots.count;
    const cell = this.cell;
    const shimmer = animated ? this.opts.shimmer : 0;
    const ps = this.pointer.strength;
    const hoverOn = animated && this.opts.hover && ps > 0.01;
    const R = HOVER_RADIUS * this.dpr;
    const R2 = R * R;
    const px = this.pointer.x * this.dpr;
    const py = this.pointer.y * this.dpr;
    const { col, row, size, alpha } = dots;
    const { cur, tgt, sz, ox, oy, lvl, order, counts } = this;

    if (shimmer > 0) {
      const retarget = Math.ceil(n * 0.035);
      for (let k = 0; k < retarget; k++) {
        tgt[(Math.random() * n) | 0] = Math.random() < 0.55 ? 0 : Math.random();
      }
    }

    counts.fill(0);
    for (let i = 0; i < n; i++) {
      let a = alpha[i];
      let s = size[i] * this.opts.dotScale;
      let dx = 0;
      let dy = 0;

      if (shimmer > 0) {
        const c = cur[i] + (tgt[i] - cur[i]) * 0.25;
        cur[i] = c;
        a *= 1 - shimmer * c;
      }

      if (hoverOn) {
        const cx = col[i] * cell + cell / 2 - px;
        const cy = row[i] * cell + cell / 2 - py;
        const d2 = cx * cx + cy * cy;
        if (d2 < R2) {
          const d = Math.sqrt(d2) || 1;
          const t = 1 - d / R;
          const e = t * t * ps;
          a = Math.min(1, a + e * 0.5);
          s = Math.min(1, s * (1 + 0.45 * e));
          dx = (cx / d) * e * 3 * this.dpr;
          dy = (cy / d) * e * 3 * this.dpr;
        }
      }

      sz[i] = s;
      ox[i] = dx;
      oy[i] = dy;
      const level = Math.round(a * (LEVELS - 1));
      lvl[i] = level;
      counts[level]++;
    }

    // Counting sort by opacity level: one path and one fill per level instead of per dot.
    const { starts, cursor } = this;
    let acc = 0;
    for (let l = 0; l < LEVELS; l++) {
      starts[l] = acc;
      cursor[l] = acc;
      acc += counts[l];
    }
    for (let i = 0; i < n; i++) order[cursor[lvl[i]]++] = i;

    ctx.fillStyle = "#f2f2f2";
    for (let l = 1; l < LEVELS; l++) {
      const from = starts[l];
      const to = from + counts[l];
      if (to === from) continue;
      ctx.globalAlpha = l / (LEVELS - 1);
      ctx.beginPath();
      for (let k = from; k < to; k++) {
        const i = order[k];
        const s = Math.max(1, Math.round(sz[i] * cell));
        ctx.rect(Math.round(col[i] * cell + (cell - s) / 2 + ox[i]), Math.round(row[i] * cell + (cell - s) / 2 + oy[i]), s, s);
      }
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
}
