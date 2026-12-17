import { DitherImage } from "@/components/dither/DitherImage";
import { ButtonLink, Eyebrow, Reveal, Section, TwoLine } from "@/components/ui/primitives";
import { ART, BUSINESS } from "@/lib/data";
import { CodeWindow } from "./CodeWindow";

export function Business() {
  const b = BUSINESS;
  return (
    <Section id="business" labelledBy="business-title" className="overflow-hidden pt-[clamp(64px,9vw,128px)]">
      <DitherImage
        src={ART.sun}
        className="absolute right-[clamp(16px,8%,120px)] top-[clamp(20px,6vw,96px)] size-[clamp(56px,10vw,150px)]"
        cell={4}
        fit="contain"
        levels={[0.04, 0.9]}
        fadeBottom={0}
        hover={false}
      />

      <div className="relative px-pad text-center">
        <Reveal>
          <Eyebrow>{b.eyebrow}</Eyebrow>
          <TwoLine id="business-title" lines={b.lines} className="t-section mx-auto mt-5 max-w-[14em]" align="center" />
        </Reveal>
        <Reveal as="p" delay={100} className="lede mx-auto mt-6">
          {b.sub}
        </Reveal>
        <Reveal delay={160} className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          <ButtonLink href="#" data-demo="" size="lg">
            Read the docs
          </ButtonLink>
          <ButtonLink href="#" data-demo="" variant="secondary" size="lg">
            Talk to sales
          </ButtonLink>
        </Reveal>
      </div>

      <div className="relative mt-[clamp(32px,5vw,64px)] pb-[clamp(56px,8vw,112px)]">
        <DitherImage
          src={ART.colonnade}
          alt="The colonnade of a Greek temple drawn in dots"
          className="h-[clamp(320px,42vw,600px)] w-full [mask-image:radial-gradient(ellipse_80%_88%_at_50%_55%,#000_55%,transparent_100%)]"
          cell={6}
          channel="red"
          levels={[0.1, 0.62]}
          gamma={0.85}
          edge={0.8}
          position={[0.5, 0.4]}
          fadeBottom={0.3}
        />
        <Reveal className="relative z-10 mx-auto -mt-[clamp(90px,11vw,160px)] w-[calc(100%-2*var(--pad))] max-w-[1000px]">
          <CodeWindow />
        </Reveal>
      </div>
    </Section>
  );
}
