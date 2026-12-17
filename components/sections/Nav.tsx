"use client";

import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/lib/data";
import { ButtonLink, cx } from "@/components/ui/primitives";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";
import { LogoMark } from "@/components/ui/LogoMark";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      data-scrolled={scrolled || open}
      className={cx(
        "sticky top-0 z-50 h-[var(--nav-h)] -mb-[var(--nav-h)] border-b border-transparent transition-[background-color,border-color,backdrop-filter] duration-300",
        "data-[scrolled=true]:border-line data-[scrolled=true]:bg-black/60 data-[scrolled=true]:backdrop-blur-xl",
      )}
    >
      <div className="frame-inner grid h-full grid-cols-[1fr_auto] items-center px-[clamp(20px,3.2vw,56px)] lg:grid-cols-[1fr_auto_1fr]">
        <a href="#top" className="flex w-fit items-center gap-3 rounded-md" aria-label="Atria, back to top" onClick={() => setOpen(false)}>
          <LogoMark size={26} />
          <span className="text-[22px] font-normal leading-none tracking-[-0.04em]">atria</span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="rounded-md px-3.5 py-2 text-[15px] text-mute transition-colors duration-150 hover:text-fg">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-1.5">
          <a href="#" data-demo="" className="hidden rounded-md px-3.5 py-2 text-[15px] text-mute transition-colors duration-150 hover:text-fg lg:block">
            Log in
          </a>
          <ButtonLink href="#get-app" size="sm" className="hidden sm:inline-flex">
            Get the app
          </ButtonLink>
          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-md text-fg lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon width={20} height={20} /> : <MenuIcon width={20} height={20} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 top-[var(--nav-h)] bottom-0 overflow-y-auto border-t border-line bg-black/95 px-[clamp(20px,3.2vw,56px)] pb-10 pt-4 backdrop-blur-xl lg:hidden"
      >
        <nav aria-label="Mobile" className="flex flex-col">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="border-b border-line py-4 text-[28px] font-normal tracking-[-0.03em] text-fg"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="mt-8 flex flex-col gap-3">
          <ButtonLink href="#get-app" size="lg" onClick={() => setOpen(false)}>
            Get the app
          </ButtonLink>
          <ButtonLink href="#" data-demo="" variant="secondary" size="lg">
            Log in
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
