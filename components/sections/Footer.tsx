import { ButtonLink } from "@/components/ui/primitives";
import { LogoMark } from "@/components/ui/LogoMark";
import { FOOTER } from "@/lib/data";
import { MotionToggle } from "./MotionToggle";

export function Footer() {
  return (
    <footer className="section">
      <span className="plus plus-tl" aria-hidden="true" />
      <span className="plus plus-tr" aria-hidden="true" />

      <div id="get-app" className="px-pad grid scroll-mt-24 gap-12 py-[clamp(48px,6vw,88px)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <a href="#top" className="flex w-fit items-center gap-3 rounded-md" aria-label="Atria, back to top">
            <LogoMark size={26} />
            <span className="text-[22px] leading-none tracking-[-0.04em]">atria</span>
          </a>
          <p className="mt-5 max-w-[22em] text-mute">{FOOTER.blurb}</p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <ButtonLink href="#" data-demo="">
              Download for iPhone
            </ButtonLink>
            <ButtonLink href="#" data-demo="" variant="secondary">
              Download for Android
            </ButtonLink>
          </div>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
          {FOOTER.columns.map((col) => (
            <div key={col.title}>
              <p id={`footer-${col.title}`} className="eyebrow">
                {col.title}
              </p>
              <ul aria-labelledby={`footer-${col.title}`} className="mt-4 space-y-1">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" data-demo="" className="-mx-1 inline-flex min-h-9 items-center rounded px-1 text-[15px] text-fg/90 transition-colors duration-150 hover:text-white">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="px-pad flex flex-col gap-6 border-t border-line py-8">
        <p className="max-w-[62em] text-[13px] leading-relaxed text-mute">{FOOTER.legal}</p>
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <p className="text-[13px] text-mute">
            <span className="text-fg">{FOOTER.demo}</span> {FOOTER.credit}
          </p>
          <MotionToggle />
        </div>
      </div>
    </footer>
  );
}
