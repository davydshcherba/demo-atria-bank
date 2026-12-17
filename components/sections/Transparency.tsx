import type { ReactNode } from "react";
import { ArrowIcon } from "@/components/ui/icons";
import { DotGrid, Reveal, Section, SectionHeader, cx } from "@/components/ui/primitives";
import { TRANSPARENCY } from "@/lib/data";
import { ActivityFeed } from "./transparency/ActivityFeed";
import { AllocationCard } from "./transparency/AllocationCard";
import { SystemChecks } from "./transparency/SystemChecks";

const MASK_RIGHT = "radial-gradient(150% 130% at 100% 0%, #000 12%, rgba(0,0,0,0.35) 55%, transparent 96%)";
const MASK_LEFT = "radial-gradient(150% 130% at 0% 0%, #000 12%, rgba(0,0,0,0.35) 55%, transparent 96%)";

/** Half text, half faint dot grid carrying a card. `flip` swaps the halves on desktop. */
function SplitRow({
  index,
  name,
  title,
  body,
  link,
  flip = false,
  children,
}: {
  index: string;
  name: string;
  title: string;
  body: string;
  link: string;
  flip?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="section grid lg:grid-cols-2">
      <span className="plus plus-tl" aria-hidden="true" />
      <span className="plus plus-tr" aria-hidden="true" />
      <span className="plus left-1/2 top-[-7px] hidden -translate-x-1/2 lg:block" aria-hidden="true" />

      <Reveal className={cx("flex flex-col justify-center px-pad py-[clamp(44px,7vw,96px)]", flip && "lg:order-2")}>
        <p className="eyebrow">
          <span className="num !tracking-[0.1em]">{index}</span> / {name}
        </p>
        <h3 className="display t-row mt-5 max-w-[14em]">{title}</h3>
        <p className="mt-5 max-w-[29em] text-[clamp(1rem,0.95rem+0.2vw,1.1rem)] text-mute">{body}</p>
        <a href="#" data-demo="" className="link mt-7 w-fit">
          {link}
          <ArrowIcon width={14} height={14} />
        </a>
      </Reveal>

      <div className={cx("relative flex items-center justify-center overflow-hidden px-[clamp(20px,4vw,64px)] py-[clamp(36px,5vw,72px)]", flip ? "lg:order-1 lg:border-r lg:border-line" : "lg:border-l lg:border-line")}>
        <DotGrid mask={flip ? MASK_LEFT : MASK_RIGHT} />
        <Reveal delay={120} className="relative w-full max-w-[540px]">
          {children}
        </Reveal>
      </div>
    </div>
  );
}

export function Transparency() {
  const t = TRANSPARENCY;
  return (
    <Section id="transparency" labelledBy="transparency-title">
      <div className="px-pad pb-[clamp(40px,5vw,72px)] pt-[clamp(64px,9vw,128px)]">
        <SectionHeader id="transparency-title" eyebrow={t.eyebrow} lines={t.lines} blurb={t.blurb} />
      </div>

      <SplitRow index={t.allocation.index} name={t.allocation.name} title={t.allocation.title} body={t.allocation.body} link={t.allocation.link}>
        <AllocationCard />
      </SplitRow>

      <SplitRow flip index={t.activity.index} name={t.activity.name} title={t.activity.title} body={t.activity.body} link={t.activity.link}>
        <ActivityFeed />
      </SplitRow>

      <SplitRow index={t.checks.index} name={t.checks.name} title={t.checks.title} body={t.checks.body} link={t.checks.link}>
        <SystemChecks />
      </SplitRow>
    </Section>
  );
}
