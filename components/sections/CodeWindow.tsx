import { DEPOSIT_TS, tokenizeLine, type Tone } from "@/lib/code";
import { BUSINESS } from "@/lib/data";

/** Syntax colours are shades of grey only. */
const TONE: Record<Tone, string> = {
  keyword: "text-[#f4f4f4]",
  call: "text-[#d2d2d2]",
  string: "text-[#b4b4b4]",
  number: "text-[#f4f4f4]",
  prop: "text-[#9a9a9a]",
  name: "text-[#9a9a9a]",
  punct: "text-[#6a6a6a]",
  comment: "text-[#5a5a5a] italic",
  space: "",
};

const lines = DEPOSIT_TS.split("\n");

export function CodeWindow() {
  return (
    <div className="overflow-hidden rounded-[16px] border border-[#252525] bg-[linear-gradient(180deg,rgba(22,22,22,0.96),rgba(9,9,9,0.97)_40%)] shadow-[0_30px_100px_rgba(0,0,0,0.85)] backdrop-blur-md">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div className="flex items-center gap-4">
          <span aria-hidden="true" className="flex gap-2">
            <span className="size-2.5 rounded-full bg-[#2b2b2b]" />
            <span className="size-2.5 rounded-full bg-[#2b2b2b]" />
            <span className="size-2.5 rounded-full bg-[#2b2b2b]" />
          </span>
          <span className="font-mono text-[13px] text-mute">deposit.ts</span>
        </div>
        <span className="eyebrow">TypeScript</span>
      </div>

      <pre
        tabIndex={0}
        role="region"
        aria-label="deposit.ts, a TypeScript example using the Atria SDK"
        className="overflow-x-auto px-5 py-6 font-mono text-[clamp(11.5px,0.9vw+6px,13.5px)] leading-[1.9] tracking-normal sm:px-7"
      >
        <code>
          {lines.map((line, i) => (
            <span key={i} className="block min-h-[1.9em] whitespace-pre">
              {tokenizeLine(line).map((t, j) => (
                <span key={j} className={TONE[t.tone]}>
                  {t.text}
                </span>
              ))}
            </span>
          ))}
        </code>
      </pre>

      <dl className="grid divide-y divide-line border-t border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {BUSINESS.stats.map((s) => (
          <div key={s.value} className="flex flex-col-reverse gap-1.5 px-5 py-5 sm:px-7">
            <dd className="text-[13px] leading-snug text-mute">{s.label}</dd>
            <dt className="num-lg text-[clamp(1.35rem,2vw,1.8rem)]">{s.value}</dt>
          </div>
        ))}
      </dl>
    </div>
  );
}
