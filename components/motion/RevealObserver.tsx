"use client";

import { useEffect } from "react";

/**
 * Scroll reveal for every `[data-reveal]` element: fade in and rise 8px.
 * The hidden state is pure CSS (see globals.css) and only applies when scripting
 * is on and motion is allowed, so nothing is ever stuck invisible.
 * Server components just add the attribute; one observer does the rest.
 */
export function RevealObserver() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.setAttribute("data-in", ""));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-in", "");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
