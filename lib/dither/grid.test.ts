import { describe, expect, it } from "vitest";
import {
  DEFAULT_GRID,
  applyLevels,
  bottomFade,
  buildDots,
  pixelValue,
  sampleValues,
  smoothstep,
  type GridOptions,
} from "./grid";
import { OPTIMIZER_WIDTHS, pickWidth, resolveDitherSrc } from "./src";

const opts = (patch: Partial<GridOptions> = {}): GridOptions => ({ ...DEFAULT_GRID, fadeBottom: 0, ...patch });

function solid(cols: number, rows: number, rgb: [number, number, number], alpha = 255) {
  const data = new Uint8ClampedArray(cols * rows * 4);
  for (let i = 0; i < cols * rows; i++) data.set([rgb[0], rgb[1], rgb[2], alpha], i * 4);
  return data;
}

describe("pixelValue", () => {
  it("treats a blue sky as dark and warm stone as bright on the warm channel", () => {
    const sky = pixelValue(110, 170, 200, "warm");
    const stone = pixelValue(215, 190, 160, "warm");
    expect(stone).toBeGreaterThan(sky + 0.3);
  });

  it("separates deep blue sky from stone on the red channel", () => {
    expect(pixelValue(20, 40, 120, "red")).toBeLessThan(0.15);
    expect(pixelValue(220, 200, 170, "red")).toBeGreaterThan(0.8);
  });
});

describe("applyLevels", () => {
  it("clips below the black point and above the white point", () => {
    expect(applyLevels(0.1, 0.2, 0.8, 1)).toBe(0);
    expect(applyLevels(0.9, 0.2, 0.8, 1)).toBe(1);
    expect(applyLevels(0.5, 0.2, 0.8, 1)).toBeCloseTo(0.5);
  });
});

describe("bottomFade", () => {
  it("is 1 above the zone and approaches 0 at the last row", () => {
    expect(bottomFade(0, 100, 0.3)).toBe(1);
    expect(bottomFade(99, 100, 0.3)).toBeLessThan(0.01);
  });

  it("falls monotonically inside the zone", () => {
    let prev = 1;
    for (let r = 70; r < 100; r++) {
      const f = bottomFade(r, 100, 0.3);
      expect(f).toBeLessThanOrEqual(prev + 1e-9);
      prev = f;
    }
  });

  it("does nothing when the fraction is zero", () => {
    expect(bottomFade(99, 100, 0)).toBe(1);
  });
});

describe("smoothstep", () => {
  it("hits the endpoints", () => {
    expect(smoothstep(0, 1, -1)).toBe(0);
    expect(smoothstep(0, 1, 2)).toBe(1);
    expect(smoothstep(0, 1, 0.5)).toBeCloseTo(0.5);
  });
});

describe("buildDots", () => {
  const cols = 24;
  const rows = 24;

  it("draws nothing for a black image", () => {
    const values = sampleValues(solid(cols, rows, [0, 0, 0]), cols, rows, opts());
    expect(buildDots(values, cols, rows, opts()).count).toBe(0);
  });

  it("draws nothing for a transparent image", () => {
    const values = sampleValues(solid(cols, rows, [255, 255, 255], 0), cols, rows, opts());
    expect(buildDots(values, cols, rows, opts()).count).toBe(0);
  });

  it("fills every cell with a big, bright dot for a white image", () => {
    const values = sampleValues(solid(cols, rows, [255, 255, 255]), cols, rows, opts({ levels: [0, 1] }));
    const dots = buildDots(values, cols, rows, opts({ levels: [0, 1] }));
    expect(dots.count).toBe(cols * rows);
    expect(dots.size[0]).toBeGreaterThan(0.9);
    expect(dots.alpha[0]).toBeGreaterThan(0.95);
  });

  it("gives brighter areas more dots, larger and more opaque", () => {
    const o = opts({ levels: [0, 1] });
    const mid = buildDots(sampleValues(solid(cols, rows, [120, 120, 120]), cols, rows, o), cols, rows, o);
    const light = buildDots(sampleValues(solid(cols, rows, [220, 220, 220]), cols, rows, o), cols, rows, o);
    expect(light.count).toBeGreaterThan(mid.count);
    expect(light.size[0]).toBeGreaterThan(mid.size[0]);
    expect(light.alpha[0]).toBeGreaterThan(mid.alpha[0]);
  });

  it("fades dots out towards the bottom edge", () => {
    const o = opts({ levels: [0, 1], fadeBottom: 0.4 });
    const dots = buildDots(sampleValues(solid(cols, rows, [255, 255, 255]), cols, rows, o), cols, rows, o);
    let top = 0;
    let bottom = 0;
    for (let i = 0; i < dots.count; i++) {
      if (dots.row[i] < rows / 4) top++;
      if (dots.row[i] >= (rows * 3) / 4) bottom++;
    }
    expect(top).toBe(cols * (rows / 4));
    expect(bottom).toBeLessThan(top / 2);
  });

  it("is deterministic", () => {
    const o = opts({ levels: [0, 1] });
    const values = sampleValues(solid(cols, rows, [150, 150, 150]), cols, rows, o);
    const a = buildDots(values, cols, rows, o);
    const b = buildDots(values, cols, rows, o);
    expect(a.count).toBe(b.count);
    expect(Array.from(a.col.slice(0, a.count))).toEqual(Array.from(b.col.slice(0, b.count)));
  });
});

describe("edge boost", () => {
  it("brightens a bright cell next to a dark one", () => {
    const cols = 3;
    const rows = 1;
    const data = new Uint8ClampedArray([0, 0, 0, 255, 200, 200, 200, 255, 0, 0, 0, 255]);
    const flat = sampleValues(data, cols, rows, opts({ levels: [0, 1] }));
    const sharp = sampleValues(data, cols, rows, opts({ levels: [0, 1], edge: 0.8 }));
    expect(sharp[1]).toBeGreaterThan(flat[1]);
    expect(sharp[0]).toBe(0);
  });
});

describe("resolveDitherSrc", () => {
  it("passes local files through untouched", () => {
    expect(resolveDitherSrc("/art/coin.svg", 300)).toEqual({ url: "/art/coin.svg", remote: false });
  });

  it("routes remote photos through the optimizer at an allowed width", () => {
    const { url, remote } = resolveDitherSrc("https://images.unsplash.com/photo-123", 700);
    expect(remote).toBe(true);
    const params = new URL(url, "http://x").searchParams;
    expect(params.get("url")).toBe("https://images.unsplash.com/photo-123");
    expect(OPTIMIZER_WIDTHS).toContain(Number(params.get("w")));
    expect(Number(params.get("w"))).toBeGreaterThanOrEqual(700);
  });

  it("asks for more pixels when only a small crop of the photo is shown", () => {
    const wide = Number(new URL(resolveDitherSrc("https://images.unsplash.com/photo-1", 300, 1).url, "http://x").searchParams.get("w"));
    const tight = Number(new URL(resolveDitherSrc("https://images.unsplash.com/photo-1", 300, 0.25).url, "http://x").searchParams.get("w"));
    expect(tight).toBeGreaterThan(wide);
  });

  it("never exceeds the largest allowed width", () => {
    expect(pickWidth(99999)).toBe(OPTIMIZER_WIDTHS[OPTIMIZER_WIDTHS.length - 1]);
  });
});
