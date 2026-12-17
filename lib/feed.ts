import { groupThousands, pad2 } from "./format";

export type FeedKind =
  | "DEPOSIT"
  | "WITHDRAW"
  | "LOAN"
  | "REPAY"
  | "INTEREST"
  | "CARD"
  | "SEND";

export interface FeedRow {
  id: number;
  /** HH:MM:SS on a virtual clock that advances with the feed. */
  time: string;
  /** Seconds since midnight, used to continue the clock. */
  at: number;
  kind: FeedKind;
  amount: string;
  detail: string;
}

export function clock(secondsSinceMidnight: number): string {
  const s = ((Math.floor(secondsSinceMidnight) % 86400) + 86400) % 86400;
  return `${pad2(Math.floor(s / 3600))}:${pad2(Math.floor((s % 3600) / 60))}:${pad2(s % 60)}`;
}

const at = (h: number, m: number, s: number) => h * 3600 + m * 60 + s;

function row(id: number, t: number, kind: FeedKind, amount: string, detail: string): FeedRow {
  return { id, at: t, time: clock(t), kind, amount, detail };
}

/** First frame of the feed. Fixed, so the server and the client render the same markup. */
export const SEED_FEED: FeedRow[] = [
  row(1, at(13, 5, 9), "INTEREST", "$812.60", "2,416 SAVERS"),
  row(2, at(13, 5, 12), "CARD", "$14.20", "SPEND"),
  row(3, at(13, 5, 17), "DEPOSIT", "$1,200", "USD SAVINGS"),
  row(4, at(13, 5, 22), "LOAN", "$18,400", "ETH MARKET"),
  row(5, at(13, 5, 26), "WITHDRAW", "$350", "USD SAVINGS"),
  row(6, at(13, 5, 30), "DEPOSIT", "$25,000", "EUR SAVINGS"),
  row(7, at(13, 5, 33), "REPAY", "$6,810", "BTC MARKET"),
  row(8, at(13, 5, 38), "INTEREST", "$798.15", "2,431 SAVERS"),
  row(9, at(13, 5, 41), "DEPOSIT", "$3,640", "USD SAVINGS"),
  row(10, at(13, 5, 47), "SEND", "€500", "TRANSFER"),
  row(11, at(13, 5, 52), "WITHDRAW", "$13,490", "USD SAVINGS"),
  row(12, at(13, 5, 56), "LOAN", "$25,580", "BTC MARKET"),
  row(13, at(13, 6, 3), "REPAY", "$2,040", "ETH MARKET"),
  row(14, at(13, 6, 8), "DEPOSIT", "$480", "USD SAVINGS"),
];

interface Template {
  kind: FeedKind;
  weight: number;
  amount: (r: () => number) => string;
  detail: (r: () => number) => string;
}

const pick = <T,>(list: readonly T[], r: () => number): T => list[Math.floor(r() * list.length) % list.length];

/** Log-uniform dollar amount, rounded so large numbers look like real ones. */
function dollars(r: () => number, min: number, max: number): string {
  const raw = Math.exp(Math.log(min) + r() * (Math.log(max) - Math.log(min)));
  const step = raw > 5000 ? 10 : raw > 500 ? 5 : 1;
  return `$${groupThousands(Math.max(min, Math.round(raw / step) * step))}`;
}

const TEMPLATES: Template[] = [
  { kind: "DEPOSIT", weight: 5, amount: (r) => dollars(r, 40, 30000), detail: (r) => pick(["USD SAVINGS", "USD SAVINGS", "EUR SAVINGS"], r) },
  { kind: "WITHDRAW", weight: 3, amount: (r) => dollars(r, 40, 20000), detail: (r) => pick(["USD SAVINGS", "EUR SAVINGS"], r) },
  { kind: "LOAN", weight: 2, amount: (r) => dollars(r, 2000, 90000), detail: (r) => pick(["BTC MARKET", "ETH MARKET", "STETH MARKET"], r) },
  { kind: "REPAY", weight: 2, amount: (r) => dollars(r, 800, 90000), detail: (r) => pick(["BTC MARKET", "ETH MARKET", "STETH MARKET"], r) },
  {
    kind: "INTEREST",
    weight: 2,
    amount: (r) => `$${(520 + r() * 420).toFixed(2)}`,
    detail: (r) => `${groupThousands(1800 + Math.floor(r() * 900))} SAVERS`,
  },
  { kind: "CARD", weight: 3, amount: (r) => `$${(3 + r() * 120).toFixed(2)}`, detail: () => "SPEND" },
  { kind: "SEND", weight: 1, amount: (r) => `€${groupThousands(Math.round((50 + r() * 1950) / 10) * 10)}`, detail: () => "TRANSFER" },
];

const TOTAL_WEIGHT = TEMPLATES.reduce((sum, t) => sum + t.weight, 0);

export function nextRow(id: number, previousAt: number, r: () => number = Math.random): FeedRow {
  let roll = r() * TOTAL_WEIGHT;
  let template = TEMPLATES[0];
  for (const t of TEMPLATES) {
    roll -= t.weight;
    if (roll <= 0) {
      template = t;
      break;
    }
  }
  const t = previousAt + 1 + Math.floor(r() * 4);
  return row(id, t, template.kind, template.amount(r), template.detail(r));
}
