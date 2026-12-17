import { DitherImage } from "@/components/dither/DitherImage";
import { Anim } from "@/components/motion/Anim";
import { Pill, Reveal } from "@/components/ui/primitives";
import { ART, BENTO } from "@/lib/data";
import { CARD_PAD, CardText } from "./shared";

export function PasskeyCard() {
  const c = BENTO.passkey;
  return (
    <Reveal as="article" id="security" delay={80} className="card flex flex-col scroll-mt-24 lg:col-span-3" aria-labelledby="passkey-title">
      <Anim className="relative min-h-[360px] flex-1 lg:min-h-[400px]">
        <p className={`eyebrow absolute left-0 top-[clamp(20px,2.6vw,36px)] z-10 ${CARD_PAD}`}>{c.label}</p>

        {/* Head and scan frame share one box so the brackets always sit around the face. */}
        <div className="absolute bottom-0 right-[2%] top-[13%] w-[56%] sm:top-0">
          <DitherImage
            src={ART.head}
            alt="A marble head drawn in dots, being scanned"
            className="absolute inset-x-[12%] bottom-[6%] top-[8%]"
            crop={{ x: 0, y: 0.08, w: 0.7, h: 0.9 }}
            position={[0.45, 0.1]}
            levels={[0.2, 0.95]}
            gamma={1.4}
            edge={1}
            fadeBottom={0.2}
            cell={5}
          />
          <div aria-hidden="true" className="absolute inset-x-[3%] bottom-[18%] top-[4%]">
            <span className="absolute left-0 top-0 size-6 border-l-2 border-t-2 border-white" />
            <span className="absolute right-0 top-0 size-6 border-r-2 border-t-2 border-white" />
            <span className="absolute bottom-0 left-0 size-6 border-b-2 border-l-2 border-white" />
            <span className="absolute bottom-0 right-0 size-6 border-b-2 border-r-2 border-white" />
            <div className="scan" />
          </div>
        </div>

        <div className={`absolute left-0 top-[40%] z-10 flex flex-col items-start gap-[clamp(28px,6vw,64px)] ${CARD_PAD}`}>
          <div className="flex items-center">
            <Pill>{c.pills[0]}</Pill>
            <span aria-hidden="true" className="ml-3 hidden h-px w-[clamp(24px,4vw,56px)] bg-fg/35 sm:block" />
          </div>
          <div className="flex items-center">
            <Pill>{c.pills[1]}</Pill>
            <span aria-hidden="true" className="ml-3 hidden h-px w-[clamp(12px,2vw,30px)] bg-fg/35 sm:block" />
          </div>
        </div>
      </Anim>
      <CardText id="passkey-title" eyebrow={c.eyebrow} title={c.title}>
        {c.body}
      </CardText>
    </Reveal>
  );
}
