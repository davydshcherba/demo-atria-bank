"use client";

import type { ReactNode } from "react";
import { useInView } from "./hooks";

/**
 * Wraps CSS-animated children and tells the stylesheet whether they are on screen,
 * so looping animations (scan line, cursor, pulses) pause while off screen.
 * Children can stay server components.
 */
export function Anim({ className, children }: { className?: string; children: ReactNode }) {
  const [ref, inView] = useInView<HTMLDivElement>("120px");
  return (
    <div ref={ref} data-active={inView} className={`anim ${className ?? ""}`}>
      {children}
    </div>
  );
}
