/** Deterministic thousands grouping. Avoids Intl so server and client always agree. */
export function groupThousands(n: number): string {
  return String(Math.trunc(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

export function usd(n: number): string {
  return `$${groupThousands(n)}`;
}

export function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}
