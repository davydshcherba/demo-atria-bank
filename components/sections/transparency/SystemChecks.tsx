"use client";

import { useState } from "react";
import { useMotion } from "@/components/motion/MotionProvider";
import { useInView, useInterval } from "@/components/motion/hooks";
import { CheckIcon } from "@/components/ui/icons";
import { TRANSPARENCY } from "@/lib/data";

/** Rows flip from "Checking…" to "Passed" one after another, then the cycle restarts. */
export function SystemChecks() {
  const c = TRANSPARENCY.checks;
  const total = c.rows.length;
  const { animate } = useMotion();
  const [ref, inView] = useInView<HTMLDivElement>("0px");
  const [step, setStep] = useState(0);

  // total steps to pass every row, then a few beats to hold the finished state.
  useInterval(() => setStep((s) => (s >= total + 3 ? 0 : s + 1)), 850, animate && inView);

  // With motion off the card simply shows the end state.
  const passed = animate ? step : total;
  const [lead, tail] = c.header.split(" · ");

  return (
    <div ref={ref} className="card anim p-[clamp(18px,2.2vw,28px)] shadow-[0_24px_80px_rgba(0,0,0,0.7)]" data-active={inView}>
      <p className="font-mono text-[12px] uppercase tracking-[0.14em]">
        <span className="text-fg">{lead}</span>
        <span className="text-mute"> · {tail}</span>
      </p>
      <ul className="mt-4 divide-y divide-line">
        {c.rows.map((label, i) => {
          const done = i < passed;
          return (
            <li key={label} className="flex min-h-[52px] items-center justify-between gap-4 py-3 text-[clamp(0.95rem,0.9rem+0.2vw,1.05rem)]">
              <span className="text-fg">{label}</span>
              <span key={String(done)} className="flip-in flex shrink-0 items-center gap-2 text-[14px]">
                {done ? (
                  <>
                    <CheckIcon width={14} height={14} className="text-fg" />
                    <span className="text-fg">Passed</span>
                  </>
                ) : (
                  <span className="pulse text-mute">Checking…</span>
                )}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
