"use client";

import { useId, useState, type CSSProperties } from "react";
import { DitherImage } from "@/components/dither/DitherImage";
import { Reveal } from "@/components/ui/primitives";
import { ART, BENTO } from "@/lib/data";
import { BORROW_APR, borrowable } from "@/lib/finance";
import { usd } from "@/lib/format";
import { CARD_PAD, CardText } from "./shared";

export function BorrowCard() {
  const c = BENTO.borrow;
  const [collateral, setCollateral] = useState<number>(c.initial);
  const sliderId = useId();
  const borrow = borrowable(collateral);
  const pct = ((collateral - c.min) / (c.max - c.min)) * 100;
  const rate = `${(BORROW_APR * 100).toFixed(1)}%`;

  return (
    <Reveal as="article" delay={80} className="card flex flex-col lg:col-span-2" aria-labelledby="borrow-title">
      <div className={`relative flex flex-1 flex-col pt-4 ${CARD_PAD}`}>
        <DitherImage
          src={ART.coin}
          alt="A coin drawn in dots"
          className="mx-auto size-[clamp(150px,15vw,200px)] shrink-0"
          cell={5}
          fit="contain"
          levels={[0.06, 0.9]}
          fadeBottom={0.2}
        />
        <div className="relative z-10 -mt-5 rounded-[14px] border border-[#2a2a2a] bg-[rgba(11,11,11,0.88)] p-4 backdrop-blur-md">
          <div className="flex items-baseline justify-between gap-3">
            <label htmlFor={sliderId} className="text-[14px] text-mute">
              {c.sliderLabel}
            </label>
            <span aria-hidden="true" className="num text-[14px] text-fg">
              {usd(collateral)}
            </span>
          </div>
          <input
            id={sliderId}
            type="range"
            className="range mt-2"
            min={c.min}
            max={c.max}
            step={c.step}
            value={collateral}
            style={{ "--pct": `${pct}%` } as CSSProperties}
            aria-valuetext={`${usd(collateral)} collateral, ${usd(borrow)} to borrow at ${rate}`}
            onChange={(e) => setCollateral(Number(e.target.value))}
          />
          <div className="mt-2 flex items-end justify-between gap-3">
            <output htmlFor={sliderId} aria-live="off" className="num-lg text-[clamp(1.5rem,2.2vw,1.9rem)] !tracking-[0.03em]">
              {usd(borrow)}
            </output>
            <span className="pb-0.5 text-[13px] text-mute">{c.outputLabel}</span>
          </div>
        </div>
      </div>
      <CardText id="borrow-title" eyebrow={c.eyebrow} title={c.title}>
        {c.body}
      </CardText>
    </Reveal>
  );
}
