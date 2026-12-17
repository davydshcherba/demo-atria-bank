/**
 * Widths the Next image optimizer is allowed to produce. Must match
 * `images.imageSizes` + `images.deviceSizes` in next.config.ts.
 */
export const OPTIMIZER_WIDTHS = [256, 384, 640, 828, 1200, 1920, 2048] as const;

export function pickWidth(needed: number): number {
  return OPTIMIZER_WIDTHS.find((w) => w >= needed) ?? OPTIMIZER_WIDTHS[OPTIMIZER_WIDTHS.length - 1];
}

export interface ResolvedSrc {
  url: string;
  remote: boolean;
}

/**
 * Remote photos are routed through /_next/image: same-origin (so the canvas is not
 * tainted), resized to what the grid needs, and cached. Local files load as-is.
 */
export function resolveDitherSrc(src: string, cssWidth: number, cropWidth = 1, quality = 50): ResolvedSrc {
  if (!/^https?:\/\//.test(src)) return { url: src, remote: false };
  // The grid only needs ~1.25 source pixels per display pixel of the visible crop.
  const needed = Math.ceil((cssWidth / Math.max(0.05, cropWidth)) * 1.25);
  const w = pickWidth(needed);
  return { url: `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=${quality}`, remote: true };
}
