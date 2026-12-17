"use client";

import { useEffect, useRef } from "react";
import { DitherEngine, type Crop, type EngineOptions } from "@/lib/dither/engine";
import type { Channel } from "@/lib/dither/grid";
import { resolveDitherSrc } from "@/lib/dither/src";
import { useMotion } from "@/components/motion/MotionProvider";

export interface DitherImageProps {
  /** Unsplash (or any https) photo, or a local file such as /art/coin.svg. */
  src: string;
  /** Tried if `src` fails to load. */
  fallback?: string;
  /** Describes the picture for assistive tech. Leave empty for decorative art. */
  alt?: string;
  className?: string;
  /** Grid cell in CSS pixels. */
  cell?: number;
  fit?: "cover" | "contain";
  /** Focal point 0..1 when the picture is cropped (cover) or placed (contain). */
  position?: [number, number];
  /** Normalised rectangle of the source to use. */
  crop?: Crop;
  channel?: Channel;
  levels?: [number, number];
  gamma?: number;
  edge?: number;
  /** Fraction of the height over which dots fade out at the bottom. */
  fadeBottom?: number;
  density?: number;
  /** 0..1 strength of the random opacity flicker. */
  shimmer?: number;
  /** Dots swell and brighten near the pointer. */
  hover?: boolean;
  dotScale?: number;
}

/**
 * Loads an image into an off-screen canvas, samples it on a grid and draws square
 * white dots whose size and opacity follow brightness, fading out at the bottom.
 *
 * Lazy: nothing is fetched or drawn until the element is near the viewport.
 * Frugal: the shimmer loop only runs while it is on screen, the tab is visible
 * and motion is allowed. Otherwise a still frame is drawn.
 */
export function DitherImage({
  src,
  fallback,
  alt = "",
  className = "",
  cell = 6,
  fit = "cover",
  position = [0.5, 0.5],
  crop,
  channel = "luma",
  levels = [0.08, 0.92],
  gamma = 1,
  edge = 0,
  fadeBottom = 0.28,
  density = 1,
  shimmer = 0.35,
  hover = true,
  dotScale = 1,
}: DitherImageProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const live = useRef({ visible: false, animate: true });
  const syncRef = useRef<() => void>(() => {});
  const { animate } = useMotion();

  // Declared before the main effect so the main effect sees the current value.
  useEffect(() => {
    live.current.animate = animate;
    syncRef.current();
  }, [animate]);

  const optionsKey = JSON.stringify([src, fallback, cell, fit, position, crop, channel, levels, gamma, edge, fadeBottom, density, shimmer, hover, dotScale]);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;

    let cancelled = false;
    let loading = false;
    let engine: DitherEngine | null = null;
    let pointerBound = false;
    let resizeFrame = 0;

    const options: EngineOptions = {
      cell,
      fit,
      position,
      crop,
      channel,
      levels,
      gamma,
      edge,
      fadeBottom,
      density,
      shimmer,
      hover,
      dotScale,
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!engine || e.pointerType === "touch") return;
      const r = host.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const near = x > -80 && y > -80 && x < r.width + 80 && y < r.height + 80;
      engine.setPointer(near ? x : null, y);
    };

    const sync = () => {
      if (!engine) return;
      const run = live.current.visible && live.current.animate && !document.hidden;
      engine.setRunning(run);
      const wantPointer = run && hover;
      if (wantPointer && !pointerBound) {
        window.addEventListener("pointermove", onPointerMove, { passive: true });
        pointerBound = true;
      } else if (!wantPointer && pointerBound) {
        window.removeEventListener("pointermove", onPointerMove);
        pointerBound = false;
      }
    };
    syncRef.current = sync;

    const load = async (source: string): Promise<HTMLImageElement> => {
      const { url } = resolveDitherSrc(source, host.getBoundingClientRect().width, crop?.w);
      const img = new Image();
      img.decoding = "async";
      img.src = url;
      await img.decode();
      return img;
    };

    const init = async () => {
      if (loading || engine) return;
      loading = true;
      let img: HTMLImageElement | null = null;
      try {
        img = await load(src);
      } catch {
        if (fallback) {
          try {
            img = await load(fallback);
          } catch {
            /* both failed: leave the canvas empty rather than break the page */
          }
        }
      }
      loading = false;
      if (cancelled || !img) return;
      engine = new DitherEngine(canvas, options);
      const r = host.getBoundingClientRect();
      engine.resize(r.width, r.height);
      engine.setSource(img);
      host.dataset.ready = "true";
      sync();
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        live.current.visible = entry.isIntersecting;
        if (entry.isIntersecting && !engine) void init();
        sync();
      },
      { rootMargin: "240px" },
    );
    io.observe(host);

    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => {
        if (engine) engine.resize(host.clientWidth, host.clientHeight);
      });
    });
    ro.observe(host);

    const onVisibility = () => sync();
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelled = true;
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(resizeFrame);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointerMove);
      engine?.dispose();
      syncRef.current = () => {};
      delete host.dataset.ready;
    };
    // optionsKey covers every option; arrays and objects would otherwise change identity each render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [optionsKey]);

  return (
    <div
      ref={hostRef}
      data-dither=""
      className={`${/\b(absolute|fixed|sticky)\b/.test(className) ? "" : "relative"} overflow-hidden ${className}`}
      {...(alt ? { role: "img", "aria-label": alt } : { "aria-hidden": true })}
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
    </div>
  );
}
