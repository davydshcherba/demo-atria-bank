"use client";

import { useEffect, useRef } from "react";
import { SAVINGS_ACCOUNT } from "@/lib/data";
import { SAVINGS_APY, microsPerSecond, splitMicros, toMicros } from "@/lib/finance";
import { useMotion } from "@/components/motion/MotionProvider";
import { useInView } from "@/components/motion/hooks";
import { Pill } from "@/components/ui/primitives";

const TICK_MS = 100;

/**
 * The hero card. The balance and "earned today" tick up every 100ms at the real
 * per-second rate for a 5.12% APY, so the trailing digits are honest.
 * Digits are written straight to the DOM: ten React renders a second would be waste.
 */
export function SavingsCard({ className }: { className?: string }) {
  const { animate } = useMotion();
  const [rootRef, inView] = useInView<HTMLDivElement>("0px");

  const balWhole = useRef<HTMLSpanElement>(null);
  const balCents = useRef<HTMLSpanElement>(null);
  const balExtra = useRef<HTMLSpanElement>(null);
  const earned = useRef<HTMLSpanElement>(null);
  // Seconds of accrual so far. Survives pauses so the numbers never jump back.
  const elapsed = useRef(0);

  const balance0 = toMicros(SAVINGS_ACCOUNT.balance);
  const earned0 = toMicros(SAVINGS_ACCOUNT.earnedToday);
  const perSecond = microsPerSecond(SAVINGS_ACCOUNT.balance, SAVINGS_APY);

  useEffect(() => {
    if (!animate || !inView) return;
    let last = performance.now();
    const write = () => {
      const b = splitMicros(balance0 + perSecond * elapsed.current);
      const e = splitMicros(earned0 + perSecond * elapsed.current);
      if (balWhole.current) balWhole.current.textContent = b.whole;
      if (balCents.current) balCents.current.textContent = b.frac.slice(0, 2);
      if (balExtra.current) balExtra.current.textContent = b.frac.slice(2);
      if (earned.current) earned.current.textContent = `${e.whole}.${e.frac.slice(0, 5)}`;
    };
    const id = window.setInterval(() => {
      const now = performance.now();
      elapsed.current += (now - last) / 1000;
      last = now;
      write();
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, [animate, inView, balance0, earned0, perSecond]);

  const start = splitMicros(balance0);
  const startEarned = splitMicros(earned0);

  return (
    <div
      ref={rootRef}
      className={`w-full max-w-[400px] rounded-[16px] border border-[#2a2a2a] bg-[linear-gradient(135deg,rgba(24,24,24,0.94),rgba(10,10,10,0.94)_62%)] p-[clamp(18px,2.2vw,26px)] text-left shadow-[0_24px_80px_rgba(0,0,0,0.8)] backdrop-blur-md ${className ?? ""}`}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="eyebrow">{SAVINGS_ACCOUNT.label}</p>
        <Pill className="num !tracking-[0.02em]">{SAVINGS_ACCOUNT.apy}</Pill>
      </div>

      <p className="sr-only">
        Balance ${start.whole}.{start.frac.slice(0, 2)}, earning 5.12% a year, updating live.
      </p>
      <p aria-hidden="true" className="num-lg mt-5 flex items-baseline whitespace-nowrap text-[clamp(1.9rem,3.1vw,2.55rem)] !tracking-[0.02em]">
        <span>$</span>
        <span ref={balWhole}>{start.whole}</span>
        <span>.</span>
        <span ref={balCents}>{start.frac.slice(0, 2)}</span>
        <span ref={balExtra} className="ml-1 text-[0.5em] text-mute">
          {start.frac.slice(2)}
        </span>
      </p>

      <p className="mt-4 flex items-baseline justify-between gap-3 text-[15px]">
        <span className="text-mute">Earned today</span>
        <span aria-hidden="true" className="num text-[14px] text-fg">
          +${/* digits are updated in place */}
          <span ref={earned}>{`${startEarned.whole}.${startEarned.frac.slice(0, 5)}`}</span>
        </span>
        <span className="sr-only">
          plus ${startEarned.whole}.{startEarned.frac.slice(0, 2)} so far
        </span>
      </p>

      <div className="mt-5 grid grid-cols-2 gap-2.5">
        <button type="button" data-demo="" className="btn btn-primary">
          Add money
        </button>
        <button type="button" data-demo="" className="btn btn-secondary">
          Withdraw
        </button>
      </div>
    </div>
  );
}
