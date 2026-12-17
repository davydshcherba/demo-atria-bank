import { groupThousands } from "./format";

export const SAVINGS_APY = 0.0512;
export const EUR_APY = 0.034;
export const BORROW_APR = 0.049;
/** You can borrow up to 65% of the collateral you put up. */
export const BORROW_LTV = 0.65;
export const SECONDS_PER_YEAR = 365 * 24 * 60 * 60;

export function borrowable(collateral: number): number {
  return Math.round(collateral * BORROW_LTV);
}

export function dailyInterest(principal: number, apy: number = SAVINGS_APY): number {
  return (principal * apy) / 365;
}

/** Interest earned per second, in millionths of a dollar. */
export function microsPerSecond(principalUsd: number, apy: number = SAVINGS_APY): number {
  return (principalUsd * apy * 1_000_000) / SECONDS_PER_YEAR;
}

export function toMicros(usd: number): number {
  return Math.round(usd * 1_000_000);
}

/**
 * Splits an amount in millionths of a dollar into a grouped whole part and a
 * six-digit fraction, so the UI can style the trailing digits separately.
 */
export function splitMicros(micros: number): { whole: string; frac: string } {
  const safe = Math.max(0, Math.floor(micros));
  const whole = Math.floor(safe / 1_000_000);
  const frac = String(safe - whole * 1_000_000).padStart(6, "0");
  return { whole: groupThousands(whole), frac };
}
