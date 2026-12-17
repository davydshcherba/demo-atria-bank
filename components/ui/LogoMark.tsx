/**
 * The Atria mark: a small square of dots, big and bright at the top left and
 * shrinking to nothing at the bottom right. Static SVG, so no JavaScript in the nav.
 */
const GRID = 6;
const PITCH = 4;

const dots = Array.from({ length: GRID * GRID }, (_, i) => {
  const x = i % GRID;
  const y = Math.floor(i / GRID);
  const v = 1 - (x * 0.55 + y * 0.8) / (GRID * 1.35);
  const size = Math.max(0.5, 0.6 + 3 * v ** 1.2);
  return { cx: x * PITCH + PITCH / 2, cy: y * PITCH + PITCH / 2, size, o: 0.35 + 0.65 * v };
});

export function LogoMark({ size = 24, className = "" }: { size?: number; className?: string }) {
  const span = GRID * PITCH;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${span} ${span}`} className={className} aria-hidden="true">
      {dots.map((d, i) => (
        <rect key={i} x={d.cx - d.size / 2} y={d.cy - d.size / 2} width={d.size} height={d.size} fill="#ededed" opacity={d.o} />
      ))}
    </svg>
  );
}
