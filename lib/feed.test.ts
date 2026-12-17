import { describe, expect, it } from "vitest";
import { SEED_FEED, clock, nextRow } from "./feed";
import { mulberry32 } from "./prng";

describe("clock", () => {
  it("formats seconds since midnight", () => {
    expect(clock(13 * 3600 + 5 * 60 + 41)).toBe("13:05:41");
    expect(clock(0)).toBe("00:00:00");
  });

  it("wraps past midnight", () => {
    expect(clock(86400 + 5)).toBe("00:00:05");
  });
});

describe("feed", () => {
  it("opens with the example row from the brief", () => {
    const hit = SEED_FEED.find((r) => r.time === "13:05:41");
    expect(hit?.kind).toBe("DEPOSIT");
    expect(hit?.amount).toBe("$3,640");
    expect(hit?.detail).toBe("USD SAVINGS");
  });

  it("seed rows are in chronological order with unique ids", () => {
    for (let i = 1; i < SEED_FEED.length; i++) {
      expect(SEED_FEED[i].at).toBeGreaterThan(SEED_FEED[i - 1].at);
    }
    expect(new Set(SEED_FEED.map((r) => r.id)).size).toBe(SEED_FEED.length);
  });

  it("generates later rows that move the clock forward by 1–4 seconds", () => {
    const r = mulberry32(42);
    let prev = SEED_FEED[SEED_FEED.length - 1];
    for (let i = 0; i < 200; i++) {
      const next = nextRow(prev.id + 1, prev.at, r);
      expect(next.at - prev.at).toBeGreaterThanOrEqual(1);
      expect(next.at - prev.at).toBeLessThanOrEqual(4);
      expect(next.amount).toMatch(/^[$€][\d,]+(\.\d{2})?$/);
      expect(next.detail.length).toBeGreaterThan(0);
      prev = next;
    }
  });

  it("is deterministic for a given random source", () => {
    const a = nextRow(100, 50_000, mulberry32(7));
    const b = nextRow(100, 50_000, mulberry32(7));
    expect(a).toEqual(b);
  });
});
