"use client";

import { useState } from "react";
import { useMotion } from "@/components/motion/MotionProvider";
import { useInView, useInterval } from "@/components/motion/hooks";
import { SEED_FEED, nextRow, type FeedRow } from "@/lib/feed";
import { groupThousands } from "@/lib/format";
import { TRANSPARENCY } from "@/lib/data";

interface FeedState {
  rows: FeedRow[];
  block: number;
  nextId: number;
}

const ROWS_SHOWN = SEED_FEED.length;

/** Terminal-style stream. A new row lands every ~1.5s while the card is on screen. */
export function ActivityFeed() {
  const c = TRANSPARENCY.activity;
  const { animate } = useMotion();
  const [ref, inView] = useInView<HTMLDivElement>("0px");
  const [state, setState] = useState<FeedState>({ rows: SEED_FEED, block: c.block, nextId: SEED_FEED.length + 1 });

  useInterval(
    () =>
      setState((s) => {
        const row = nextRow(s.nextId, s.rows[s.rows.length - 1].at);
        return { rows: [...s.rows.slice(1), row], block: s.block + 1, nextId: s.nextId + 1 };
      }),
    1500,
    animate && inView,
  );

  const last = state.rows[state.rows.length - 1];

  return (
    <div ref={ref} className="card @container anim p-[clamp(18px,2.2vw,28px)] shadow-[0_24px_80px_rgba(0,0,0,0.7)]" data-active={inView}>
      <div className="flex items-baseline justify-between gap-4 font-mono text-[12px] uppercase tracking-[0.14em]">
        <span className="text-fg">{c.header}</span>
        <span className="text-mute">
          Block <span className="text-fg">{groupThousands(state.block)}</span>
        </span>
      </div>

      <p className="sr-only">
        A simulated live feed of vault activity. It adds a new line about every second and a half and is hidden from screen readers.
      </p>

      <div aria-hidden="true" className="feed fade-top mt-6 overflow-hidden" style={{ height: ROWS_SHOWN * 30 }}>
        <ol key={last.id} className="feed-list">
          {state.rows.map((r, i) => (
            <li
              key={r.id}
              className="grid h-[var(--row-h)] grid-cols-[5.9em_6em_1fr] items-center gap-x-[1.2em] whitespace-nowrap @md:grid-cols-[5.9em_6em_1fr_auto]"
            >
              <span className="text-[#6a6a6a]">{r.time}</span>
              <span className="text-[#cfcfcf]">{r.kind}</span>
              <span className="text-right text-fg">{r.amount}</span>
              <span className="hidden text-mute @md:block">
                {r.detail}
                {i === state.rows.length - 1 ? <span className="cursor" /> : null}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
