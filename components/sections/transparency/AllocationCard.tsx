import { Num } from "@/components/ui/primitives";
import { TRANSPARENCY } from "@/lib/data";

/** Vault breakdown: a segmented bar in four greys with a legend. The bar draws itself in (see .grow). */
export function AllocationCard() {
  const c = TRANSPARENCY.allocation;
  const summary = c.rows.map((r) => `${r.label} ${r.pct}%`).join(", ");
  return (
    <div className="card p-[clamp(18px,2.2vw,28px)] shadow-[0_24px_80px_rgba(0,0,0,0.7)]">
      <div className="flex items-baseline justify-between gap-4">
        <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-mute">{c.card.label}</p>
        <Num className="text-[clamp(1rem,1.3vw,1.2rem)] text-fg">{c.card.total}</Num>
      </div>

      <div role="img" aria-label={`Vault allocation: ${summary}`} className="mt-6 flex gap-1">
        {c.rows.map((r, i) => (
          <div key={r.label} className="h-3 overflow-hidden rounded-full" style={{ flex: r.pct }}>
            <div className="grow h-full w-full" style={{ background: r.tone, ["--i" as string]: i }} />
          </div>
        ))}
      </div>

      <ul className="mt-6 space-y-[clamp(14px,1.6vw,20px)]">
        {c.rows.map((r) => (
          <li key={r.label} className="flex items-center gap-3 text-[clamp(0.95rem,0.9rem+0.2vw,1.05rem)]">
            <span aria-hidden="true" className="size-2.5 shrink-0 rounded-[3px]" style={{ background: r.tone }} />
            <span className="text-fg">{r.label}</span>
            <Num className="ml-auto text-[14px] text-fg">{r.pct}%</Num>
          </li>
        ))}
      </ul>
    </div>
  );
}
