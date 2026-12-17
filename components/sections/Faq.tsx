import { Eyebrow, Reveal, Section, TwoLine } from "@/components/ui/primitives";
import { FAQ } from "@/lib/data";
import { Accordion } from "./Accordion";

export function Faq() {
  return (
    <Section id="faq" labelledBy="faq-title" className="py-section">
      <div className="px-pad grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>{FAQ.eyebrow}</Eyebrow>
          <TwoLine id="faq-title" lines={FAQ.lines} className="t-section mt-5" />
        </Reveal>
        <Reveal delay={100}>
          <Accordion items={FAQ.items} />
        </Reveal>
      </div>
    </Section>
  );
}
