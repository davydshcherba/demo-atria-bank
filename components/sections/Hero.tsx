import type { CSSProperties } from "react";
import { DitherImage } from "@/components/dither/DitherImage";
import { ButtonLink, TwoLine } from "@/components/ui/primitives";
import { ART, HERO } from "@/lib/data";
import { SavingsCard } from "./SavingsCard";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative pb-[clamp(40px,6vw,72px)] pt-[calc(var(--nav-h)+clamp(44px,7vw,100px))]">
      <div className="px-pad text-center">
        {/* The h1 is never hidden or animated: it is the first thing painted. */}
        <TwoLine as="h1" id="hero-title" lines={HERO.lines} className="t-hero mx-auto max-w-[15em]" align="center" />
        <p className="enter lede mx-auto mt-[clamp(18px,2.2vw,28px)]" style={delay(120)}>
          {HERO.sub}
        </p>
        <div className="enter mt-[clamp(24px,3vw,36px)] flex flex-wrap items-center justify-center gap-2.5" style={delay(220)}>
          <ButtonLink href="#get-app" size="lg">
            Get the app
          </ButtonLink>
          <ButtonLink href="#products" variant="secondary" size="lg">
            See how it works
          </ButtonLink>
        </div>
      </div>

      <div className="enter relative mx-auto mt-[clamp(32px,5vw,64px)] w-full max-w-[1120px] px-[clamp(0px,2vw,24px)]" style={delay(340)}>
        <DitherImage
          src={ART.temple}
          alt="A Greek temple drawn in dots of light"
          className="h-[clamp(300px,46vw,620px)] w-full [mask-image:radial-gradient(ellipse_78%_82%_at_50%_58%,#000_58%,transparent_100%)]"
          cell={6}
          channel="warm"
          levels={[0.15, 0.55]}
          gamma={0.7}
          edge={1}
          position={[0.5, 0.35]}
          fadeBottom={0.34}
        />
        <DitherImage
          src={ART.sun}
          className="absolute right-[clamp(8px,7%,90px)] top-[clamp(0px,2%,24px)] size-[clamp(56px,8.5vw,112px)]"
          cell={4}
          fit="contain"
          levels={[0.04, 0.9]}
          fadeBottom={0}
          hover={false}
        />
        <div className="relative z-10 mx-auto -mt-[clamp(72px,12vw,150px)] flex justify-center px-5 md:absolute md:inset-x-0 md:bottom-[7%] md:mt-0 md:px-0">
          <SavingsCard />
        </div>
      </div>
    </section>
  );
}
