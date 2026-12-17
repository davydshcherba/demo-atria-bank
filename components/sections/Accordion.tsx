"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { PlusIcon } from "@/components/ui/icons";

interface Item {
  q: string;
  a: string;
}

/**
 * WAI-ARIA accordion: each question is a button inside a heading, with
 * aria-expanded / aria-controls, and the closed panels are inert. Up, Down, Home
 * and End move between questions. One answer is open at a time.
 */
export function Accordion({ items, headingLevel = 3 }: { items: readonly Item[]; headingLevel?: 2 | 3 }) {
  const uid = useId();
  const [open, setOpen] = useState<number | null>(0);
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const Heading = `h${headingLevel}` as "h2" | "h3";

  const focusAt = (i: number) => buttons.current[(i + items.length) % items.length]?.focus();

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const map: Record<string, () => void> = {
      ArrowDown: () => focusAt(i + 1),
      ArrowUp: () => focusAt(i - 1),
      Home: () => focusAt(0),
      End: () => focusAt(items.length - 1),
    };
    const run = map[e.key];
    if (run) {
      e.preventDefault();
      run();
    }
  };

  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, i) => {
        const isOpen = open === i;
        const buttonId = `${uid}-trigger-${i}`;
        const panelId = `${uid}-panel-${i}`;
        return (
          <div key={item.q}>
            <Heading>
              <button
                ref={(el) => {
                  buttons.current[i] = el;
                }}
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className="flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left text-[clamp(1.1rem,1.2rem+0.2vw,1.4rem)] tracking-[-0.025em] text-fg"
              >
                <span>{item.q}</span>
                <PlusIcon className="acc-icon shrink-0" width={20} height={20} />
              </button>
            </Heading>
            <div id={panelId} role="region" aria-labelledby={buttonId} data-open={isOpen} inert={!isOpen} className="acc-panel">
              <div>
                <p className="max-w-[38em] pb-6 pr-10 text-[clamp(1rem,0.95rem+0.2vw,1.08rem)] leading-relaxed text-mute">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
