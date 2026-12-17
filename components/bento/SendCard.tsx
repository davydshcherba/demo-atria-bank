"use client";

import { useEffect, useRef } from "react";
import { DitherImage } from "@/components/dither/DitherImage";
import { useMotion } from "@/components/motion/MotionProvider";
import { useInView } from "@/components/motion/hooks";
import { Pill, Reveal } from "@/components/ui/primitives";
import { ART, BENTO } from "@/lib/data";
import { CardText } from "./shared";

/** Arc in a 400x300 box. Pins sit at its two ends. */
const ARC = "M76 192 C 112 52, 288 52, 324 192";
const PIN_L = { x: 76, y: 192 };
const PIN_R = { x: 324, y: 192 };

function Pin({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <div className="absolute z-10 -translate-x-1/2" style={{ left: `${(x / 400) * 100}%`, top: `${(y / 300) * 100}%` }}>
      <span aria-hidden="true" className="absolute left-1/2 top-0 size-[22px] -translate-x-1/2 -translate-y-1/2 rounded-[5px] border border-fg/50" />
      <span aria-hidden="true" className="absolute left-1/2 top-0 size-[9px] -translate-x-1/2 -translate-y-1/2 bg-white" />
      <Pill className="mt-3 bg-[#0b0b0b]">{label}</Pill>
    </div>
  );
}

export function SendCard() {
  const c = BENTO.send;
  const { animate } = useMotion();
  const [ref, inView] = useInView<HTMLDivElement>("80px");
  const svg = useRef<SVGSVGElement>(null);

  // The travelling dot is SMIL: pause it off screen, and park it mid-arc when motion is off.
  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    if (animate && inView) {
      el.unpauseAnimations();
    } else {
      el.pauseAnimations();
      if (!animate) el.setCurrentTime(1.45);
    }
  }, [animate, inView]);

  return (
    <Reveal as="article" delay={160} className="card flex flex-col lg:col-span-2" aria-labelledby="send-title">
      <div ref={ref} className="relative aspect-[4/3] w-full">
        <div className="absolute inset-x-0 top-[clamp(16px,2vw,24px)] z-10 flex justify-center">
          <Pill>
            <span className="num !tracking-[0.02em]">{c.pill}</span>
          </Pill>
        </div>

        <DitherImage
          src={ART.globe}
          alt="A globe drawn in dots"
          className="absolute inset-x-[-2%] bottom-0 top-[44%]"
          cell={5}
          position={[0.5, 0]}
          levels={[0.06, 0.9]}
          fadeBottom={0.45}
        />

        <svg ref={svg} viewBox="0 0 400 300" className="pointer-events-none absolute inset-0 z-[5] size-full" aria-hidden="true">
          <path d={ARC} fill="none" stroke="#ededed" strokeOpacity="0.75" strokeWidth="1.6" strokeDasharray="1 6" strokeLinecap="round" />
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} r={3.6 - i * 0.7} fill="#fff" opacity={1 - i * 0.24}>
              <animateMotion dur="3.4s" begin={`${-i * 0.09}s`} repeatCount="indefinite" path={ARC} calcMode="spline" keyTimes="0;1" keySplines="0.45 0 0.55 1" />
            </circle>
          ))}
        </svg>

        <Pin {...PIN_L} label={c.from} />
        <Pin {...PIN_R} label={c.to} />
      </div>
      <CardText id="send-title" eyebrow={c.eyebrow} title={c.title}>
        {c.body}
      </CardText>
    </Reveal>
  );
}
