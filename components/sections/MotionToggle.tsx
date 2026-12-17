"use client";

import { useMotion } from "@/components/motion/MotionProvider";
import { PauseIcon, PlayIcon } from "@/components/ui/icons";

/**
 * Lets anyone stop everything that moves on its own (ticking balances, the live
 * feed, shimmer, scan lines). The label stays the same; aria-pressed carries state.
 */
export function MotionToggle() {
  const { paused, reduced, toggle } = useMotion();

  if (reduced) {
    return <p className="text-[13px] text-mute">Animations are off, following your system setting.</p>;
  }

  return (
    <button
      type="button"
      aria-pressed={paused}
      onClick={toggle}
      className="inline-flex h-11 items-center gap-2 rounded-md border border-chip-line px-3.5 text-[13px] text-fg transition-colors duration-150 hover:bg-chip"
    >
      {paused ? <PlayIcon width={14} height={14} /> : <PauseIcon width={14} height={14} />}
      Pause animations
    </button>
  );
}
