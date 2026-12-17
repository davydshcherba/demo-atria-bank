"use client";

import { useRef, type PointerEvent } from "react";
import { DitherImage } from "@/components/dither/DitherImage";
import { useMotion } from "@/components/motion/MotionProvider";
import { ContactlessIcon } from "@/components/ui/icons";
import { LogoMark } from "@/components/ui/LogoMark";
import { Num, Pill, Reveal } from "@/components/ui/primitives";
import { ART, BENTO } from "@/lib/data";
import { CARD_PAD, CardText } from "./shared";

/** A tilted card that leans towards the pointer. Disabled under reduced motion. */
function TiltCard() {
  const ref = useRef<HTMLDivElement>(null);
  const { reduced } = useMotion();

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || reduced || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.dataset.tilting = "true";
    el.style.setProperty("--rx", `${((0.5 - py) * 22).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${((px - 0.5) * 30).toFixed(2)}deg`);
    el.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.dataset.tilting = "false";
    el.style.removeProperty("--rx");
    el.style.removeProperty("--ry");
  };

  return (
    <div
      className="absolute inset-0 flex items-center justify-center [perspective:900px]"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onPointerCancel={onLeave}
    >
      <div
        ref={ref}
        data-tilting="false"
        className="tilt relative aspect-[1.586] w-[min(76%,310px)] overflow-hidden rounded-[14px] border border-[#2e2e2e] bg-[linear-gradient(150deg,#1b1b1b,#080808_70%)] shadow-[0_30px_70px_rgba(0,0,0,0.7)]"
      >
        <DitherImage
          src={ART.colonnade}
          className="absolute inset-0"
          crop={{ x: 0.2, y: 0.06, w: 0.8, h: 0.8 }}
          position={[0.7, 0.4]}
          channel="red"
          levels={[0.2, 0.8]}
          edge={0.5}
          fadeBottom={0.1}
          cell={4}
          dotScale={0.92}
          hover={false}
          shimmer={0.25}
        />
        <div aria-hidden="true" className="absolute inset-0 flex flex-col justify-between p-4">
          <div className="flex items-start justify-between">
            <span className="flex items-center gap-2">
              <LogoMark size={16} />
              <span className="text-[15px] leading-none tracking-[-0.04em]">atria</span>
            </span>
            <ContactlessIcon className="text-fg/80" />
          </div>
          <div className="num flex items-end justify-between text-[10px] uppercase tracking-[0.18em] text-fg/80">
            <span>Debit / 4417</span>
            <span>1% back</span>
          </div>
        </div>
        <div aria-hidden="true" className="tilt-glare pointer-events-none absolute inset-0" />
      </div>
    </div>
  );
}

export function CardCard() {
  const c = BENTO.card;
  return (
    <Reveal as="article" className="card flex flex-col lg:col-span-2" aria-labelledby="card-title">
      <div className="relative min-h-[270px] flex-1">
        <div className={`absolute left-0 top-[clamp(20px,2.4vw,30px)] z-10 ${CARD_PAD}`}>
          <Pill>
            <Num className="!tracking-[0.02em]">{c.cashback}</Num>
          </Pill>
        </div>
        <TiltCard />
        <div className={`pointer-events-none absolute bottom-3 right-0 z-10 ${CARD_PAD}`}>
          <Pill className="bg-[#0b0b0b]">
            <Num className="!tracking-[0.02em]">{c.earned}</Num>
          </Pill>
        </div>
      </div>
      <CardText id="card-title" eyebrow={c.eyebrow} title={c.title}>
        {c.body}
      </CardText>
    </Reveal>
  );
}
