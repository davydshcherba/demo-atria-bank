import { Reveal, Section } from "@/components/ui/primitives";
import { STATS, TRUST_LINE } from "@/lib/data";
import { CountUp } from "./CountUp";

export function Stats() {
  return (
    <Section labelledBy="stats-title">
      <h2 id="stats-title" className="sr-only">
        Atria in numbers
      </h2>
      <Reveal as="p" className="px-pad pb-[clamp(36px,5vw,64px)] pt-[clamp(8px,2vw,24px)] text-center text-[clamp(0.95rem,0.85rem+0.3vw,1.1rem)]">
        <span className="text-fg">{TRUST_LINE.strong}</span> <span className="text-mute">{TRUST_LINE.soft}</span>
      </Reveal>

      <Reveal as="dl" className="grid grid-cols-2 border-t border-line lg:grid-cols-4">
        {STATS.map((s) => (
          <div
            key={s.label}
            className="relative flex flex-col-reverse justify-end gap-3 px-[clamp(20px,3vw,56px)] py-[clamp(28px,4vw,56px)] max-lg:nth-[2n]:border-l max-lg:nth-[n+3]:border-t lg:border-l lg:first:border-l-0 border-line"
          >
            <dd className="num-lg text-[clamp(2rem,3.9vw,3.6rem)] text-fg">
              <CountUp value={s.value} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals} />
            </dd>
            <dt className="text-[clamp(0.9rem,0.85rem+0.2vw,1.05rem)] text-mute">{s.label}</dt>
          </div>
        ))}
      </Reveal>
    </Section>
  );
}
