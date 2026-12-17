"use client";

import { useEffect, useRef } from "react";
import { groupThousands } from "@/lib/format";
import { useMotion } from "@/components/motion/MotionProvider";

function format(value: number, decimals: number): string {
  const fixed = value.toFixed(decimals);
  const [whole, frac] = fixed.split(".");
  return frac ? `${groupThousands(Number(whole))}.${frac}` : groupThousands(Number(whole));
}

const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;

/**
 * Counts from 0 to `value` once, the first time it scrolls into view.
 * The server renders the final number (so it is right with no JS and under reduced
 * motion); the animated digits are aria-hidden and the final value is read out instead.
 */
export function CountUp({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  duration = 1600,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const { reduced } = useMotion();
  const final = `${prefix}${format(value, decimals)}${suffix}`;

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced || value === 0) return;
    el.textContent = `${prefix}${format(0, decimals)}${suffix}`;

    let raf = 0;
    const run = () => {
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        el.textContent = `${prefix}${format(value * easeOutCubic(t), decimals)}${suffix}`;
        if (t < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        run();
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = final;
    };
  }, [reduced, value, prefix, suffix, decimals, duration, final]);

  return (
    <>
      <span className="sr-only">{final}</span>
      <span ref={ref} aria-hidden="true">
        {final}
      </span>
    </>
  );
}
