import { DitherImage } from "@/components/dither/DitherImage";
import { Num, Pill, Reveal } from "@/components/ui/primitives";
import { ART, BENTO } from "@/lib/data";
import { CARD_PAD, CardText } from "./shared";

export function SaveCard() {
  const c = BENTO.save;
  return (
    <Reveal as="article" className="card flex flex-col lg:col-span-3" aria-labelledby="save-title">
      <div className="relative min-h-[340px] flex-1 lg:min-h-[400px]">
        <div className={`absolute left-0 top-[clamp(20px,2.6vw,36px)] z-10 flex flex-wrap gap-2 ${CARD_PAD}`}>
          {c.pills.map((p) => (
            <Pill key={p}>
              <Num className="!tracking-[0.02em]">{p}</Num>
            </Pill>
          ))}
        </div>

        <DitherImage
          src={ART.colonnade}
          alt="A single Doric column drawn in dots"
          className="absolute bottom-[8%] right-[3%] top-[22%] w-[40%] sm:inset-y-[4%] sm:w-[46%] lg:w-[50%]"
          crop={{ x: 0.33, y: 0.08, w: 0.17, h: 0.7 }}
          fit="contain"
          channel="red"
          levels={[0.1, 0.62]}
          gamma={0.85}
          edge={0.8}
          fadeBottom={0.2}
          cell={5}
        />

        <div className={`absolute bottom-0 left-0 z-10 pb-2 ${CARD_PAD}`}>
          <p className="num-lg text-[clamp(3.6rem,7vw,6.4rem)]">
            {c.rate}
            <span className="ml-1 text-[0.36em] text-mute">%</span>
          </p>
          <p className="num mt-3 text-[13px] text-mute">{c.perDay}</p>
        </div>
      </div>
      <CardText id="save-title" eyebrow={c.eyebrow} title={c.title}>
        {c.body}
      </CardText>
    </Reveal>
  );
}
