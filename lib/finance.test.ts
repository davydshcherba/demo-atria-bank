import { describe, expect, it } from "vitest";
import {
  BORROW_LTV,
  SAVINGS_APY,
  borrowable,
  dailyInterest,
  microsPerSecond,
  splitMicros,
  toMicros,
} from "./finance";
import { groupThousands } from "./format";

describe("borrowable", () => {
  it("lends 65% of the collateral", () => {
    expect(BORROW_LTV).toBe(0.65);
    expect(borrowable(20_000)).toBe(13_000);
    expect(borrowable(1_000)).toBe(650);
  });

  it("rounds to whole dollars", () => {
    expect(borrowable(1_001)).toBe(651);
  });
});

describe("interest", () => {
  it("matches the +$2.52 a day on $18,000 shown on the Save card", () => {
    // 18,000 * 5.12% / 365 = 2.5249…
    expect(dailyInterest(18_000, SAVINGS_APY).toFixed(2)).toBe("2.52");
  });

  it("accrues about 3 millionths of a dollar per 100ms on the hero balance", () => {
    const perTick = microsPerSecond(18_402.36) / 10;
    expect(perTick).toBeGreaterThan(2.9);
    expect(perTick).toBeLessThan(3.1);
  });
});

describe("splitMicros", () => {
  it("splits the hero balance into whole, cents and trailing digits", () => {
    const { whole, frac } = splitMicros(toMicros(18_402.364417));
    expect(whole).toBe("18,402");
    expect(frac.slice(0, 2)).toBe("36");
    expect(frac.slice(2)).toBe("4417");
  });

  it("pads small fractions and never goes negative", () => {
    expect(splitMicros(5).frac).toBe("000005");
    expect(splitMicros(-10)).toEqual({ whole: "0", frac: "000000" });
  });

  it("keeps earned-today digits stable", () => {
    const { whole, frac } = splitMicros(toMicros(2.58103));
    expect(`${whole}.${frac.slice(0, 5)}`).toBe("2.58103");
  });
});

describe("groupThousands", () => {
  it("groups with commas", () => {
    expect(groupThousands(0)).toBe("0");
    expect(groupThousands(999)).toBe("999");
    expect(groupThousands(21_408_121)).toBe("21,408,121");
  });
});
