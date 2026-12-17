"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Placeholder links and buttons (`[data-demo]`) go nowhere in this portfolio demo. Instead of
 * jumping to the top of the page, say so. One delegated listener for the whole page.
 */
export function DemoLinkToast() {
  const [message, setMessage] = useState("");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("[data-demo]");
      if (!link) return;
      event.preventDefault();
      setMessage(`“${link.textContent?.trim() || "This"}” isn’t built. Atria is a demo.`);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setMessage(""), 2600);
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      window.clearTimeout(timer.current);
    };
  }, []);

  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-5 z-[60] flex justify-center px-4">
      {message ? (
        <p className="toast rounded-md border border-edge bg-chip px-4 py-2.5 text-sm text-fg shadow-[0_8px_30px_rgba(0,0,0,0.6)]">{message}</p>
      ) : null}
    </div>
  );
}
