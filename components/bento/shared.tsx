import type { ReactNode } from "react";

export const CARD_PAD = "px-[clamp(20px,2.6vw,36px)]";

/** The text block that closes every bento card: small label, title, one sentence. */
export function CardText({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: ReactNode }) {
  return (
    <div className={`${CARD_PAD} pb-[clamp(22px,2.6vw,34px)] pt-6`}>
      <p className="eyebrow">{eyebrow}</p>
      <h3 id={id} className="t-card mt-3 max-w-[18em] text-fg">
        {title}
      </h3>
      <p className="mt-3 max-w-[30em] text-[15px] leading-relaxed text-mute">{children}</p>
    </div>
  );
}
