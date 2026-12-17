"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore, type ReactNode } from "react";

/**
 * One place that decides whether anything on the page may move on its own.
 *   - respects the OS "reduce motion" setting
 *   - lets people pause everything with a visible control (WCAG 2.2.2)
 * Ambient motion (shimmer, tickers, feeds, scan lines) reads `animate`.
 */

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";
const STORAGE_KEY = "atria-motion";

const listeners = new Set<() => void>();
let pausedCache: boolean | null = null;

function readPaused(): boolean {
  if (pausedCache === null) {
    try {
      pausedCache = window.localStorage.getItem(STORAGE_KEY) === "off";
    } catch {
      pausedCache = false;
    }
  }
  return pausedCache;
}

function subscribePaused(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

function setPaused(next: boolean) {
  pausedCache = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next ? "off" : "on");
  } catch {
    /* storage can be blocked; the in-memory flag still works for this visit */
  }
  listeners.forEach((l) => l());
}

function subscribeReduced(cb: () => void) {
  const mq = window.matchMedia(REDUCED_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

interface MotionState {
  /** OS-level preference. */
  reduced: boolean;
  /** Paused by the visitor with the on-page control. */
  paused: boolean;
  /** True when ambient motion is allowed to run. */
  animate: boolean;
  toggle: () => void;
}

const MotionContext = createContext<MotionState>({
  reduced: false,
  paused: false,
  animate: true,
  toggle: () => {},
});

export function MotionProvider({ children }: { children: ReactNode }) {
  const reduced = useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => false,
  );
  const paused = useSyncExternalStore(subscribePaused, readPaused, () => false);
  const animate = !reduced && !paused;

  useEffect(() => {
    document.documentElement.dataset.motion = animate ? "on" : "off";
  }, [animate]);

  const toggle = useCallback(() => setPaused(!readPaused()), []);
  const value = useMemo(() => ({ reduced, paused, animate, toggle }), [reduced, paused, animate, toggle]);

  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>;
}

export function useMotion(): MotionState {
  return useContext(MotionContext);
}
