/**
 * Every word and figure on the page lives here. Atria is fictional, so nothing is
 * fetched: all of it is mocked.
 */

export const NAV_LINKS = [
  { label: "Products", href: "#products" },
  { label: "Transparency", href: "#transparency" },
  { label: "Security", href: "#security" },
  { label: "Business", href: "#business" },
  { label: "FAQ", href: "#faq" },
] as const;

export const HERO = {
  lines: ["Your money, working every second.", "Fully visible."] as const,
  sub: "Save, spend and send from one account you control, earning from open markets instead of sitting idle in a bank.",
};

/** The hero balance ticks from these starting values. */
export const SAVINGS_ACCOUNT = {
  label: "USD savings",
  apy: "5.12% APY",
  balance: 18_402.364417,
  earnedToday: 2.58103,
};

export const TRUST_LINE = {
  strong: "Trusted with $860M across 210,000 accounts.",
  soft: "Interest paid every block since 2024.",
};

export interface Stat {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
}

export const STATS: Stat[] = [
  { value: 860, prefix: "$", suffix: "M", label: "Held in vaults" },
  { value: 210, suffix: "K", label: "Accounts opened" },
  { value: 31.2, prefix: "$", suffix: "M", decimals: 1, label: "Interest paid" },
  { value: 0, prefix: "$", label: "Lost to exploits" },
];

export const ONE_ACCOUNT = {
  eyebrow: "One account",
  lines: ["Save, spend, borrow and send.", "From one balance."] as const,
  blurb: "Money you are not spending keeps earning, and money you spend never has to be moved first.",
};

export const BENTO = {
  save: {
    eyebrow: "Save",
    title: "Savings that rise every second.",
    body: "Interest lands continuously, not once a month. Withdraw any amount at any time, with no lock-ups and no minimums.",
    rate: "5.12",
    perDay: "+$2.52 a day on $18,000",
    pills: ["USD 5.12%", "EUR 3.40%"],
  },
  passkey: {
    label: "Passkey sign-in",
    eyebrow: "Security",
    title: "Sign in with your face. Keep the key to yourself.",
    body: "No seed phrase to write down and no password to leak. Your passkey is created on your phone, never leaves it, and approves every move you make.",
    pills: ["Face matched", "Key stays on your phone"],
  },
  card: {
    eyebrow: "Card",
    title: "Spend without moving money.",
    body: "Your balance keeps earning until the second you tap. 1% back on every purchase and no markup abroad.",
    cashback: "1% back",
    earned: "+$0.38 back",
  },
  borrow: {
    eyebrow: "Borrow",
    title: "Borrow against what you hold.",
    body: "No credit check and no forced sale. Repay whenever you like.",
    sliderLabel: "Collateral you put up",
    outputLabel: "to borrow at 4.9%",
    min: 1_000,
    max: 50_000,
    step: 500,
    initial: 20_000,
  },
  send: {
    eyebrow: "Send",
    title: "Money abroad in seconds.",
    body: "Free between Atria accounts, any day of the year.",
    pill: "€500 arrived in 4s",
    from: "Kyiv",
    to: "Toronto",
  },
};

export const TRANSPARENCY = {
  eyebrow: "Transparency",
  lines: ["Know where every dollar is.", "Right now."] as const,
  blurb: "Three things you can check at any moment, in the app or on the public ledger.",
  allocation: {
    index: "01",
    name: "Allocation",
    title: "See the split, not just the total.",
    body: "Every dollar in the vault is sorted by what it is doing and updated each block. Loans are overcollateralised, and a slice always stays liquid so withdrawals clear instantly.",
    link: "Open the vault report",
    card: { label: "Vault right now", total: "$540.2M" },
    rows: [
      { label: "Tokenised T-bills", pct: 41, tone: "#f2f2f2" },
      { label: "BTC/ETH-backed loans", pct: 31, tone: "#a6a6a6" },
      { label: "Staked-ETH-backed loans", pct: 16, tone: "#666666" },
      { label: "Instant-withdrawal reserve", pct: 12, tone: "#3a3a3a" },
    ],
  },
  activity: {
    index: "02",
    name: "Activity",
    title: "Every move, as it settles.",
    body: "Deposits, loans, repayments and interest appear in the feed the moment they confirm. Nothing is batched and nothing is hidden.",
    link: "Watch the live feed",
    header: "Live activity",
    block: 21_408_121,
  },
  checks: {
    index: "03",
    name: "Checks",
    title: "Checked on every block.",
    body: "Automated checks compare the vault with the chain each block: reserves against balances, collateral ratios, price freshness. If one fails, new deposits pause by themselves.",
    link: "See the check history",
    header: "System checks · every block",
    rows: [
      "Reserves match balances",
      "Loans above minimum collateral",
      "Price feeds are fresh",
      "Withdrawal reserve above floor",
      "Interest accrual verified",
      "Contract code unchanged",
    ],
  },
};

export const BUSINESS = {
  eyebrow: "For businesses",
  lines: ["Add savings to your app.", "In one afternoon."] as const,
  sub: "Wallets, fintechs and neobanks plug Atria's vaults into their own app with one SDK, under their own brand, and keep up to half of the revenue.",
  stats: [
    { value: "50%", label: "Revenue share, at most" },
    { value: "1 API", label: "Deposits, balances, withdrawals" },
    { value: "KYC-ready", label: "Permissioned vaults for regulated partners" },
  ],
};

export const FAQ = {
  eyebrow: "Questions",
  lines: ["Plain answers.", "No small print."] as const,
  items: [
    {
      q: "Is Atria a bank?",
      a: "No. Atria is not a bank, and balances are not covered by deposit insurance. Your savings sit in public vaults that you can inspect at any time, and the card is issued by a licensed partner.",
    },
    {
      q: "Where does the interest come from?",
      a: "From people and institutions who pay to use your money: interest on loans backed by crypto collateral, plus yield from tokenised US Treasury bills. The rate follows the market, so it can go down as well as up.",
    },
    {
      q: "Can I lose money?",
      a: "Yes. Loans are overcollateralised and a reserve stays liquid, but a software bug, a sharp fall in collateral or the failure of an issuer can still cause losses. Nothing is insured, so only save what you could afford to put at risk.",
    },
    {
      q: "Who controls my money?",
      a: "You do. Your account is controlled by a passkey stored on your own device, so Atria cannot move your funds without your approval. If you lose your phone, you recover access through the devices and people you chose in advance.",
    },
    {
      q: "What does it cost?",
      a: "Saving, sending between Atria accounts and using the card have no monthly fee. Atria keeps 10% of the interest the vaults earn, and the rate you see is already after that. Borrowing costs 4.9% a year.",
    },
  ],
};

export const FOOTER = {
  blurb: "Savings that work every second and show their working.",
  columns: [
    { title: "Products", links: ["Savings", "Card", "Borrow", "Send"] },
    { title: "Company", links: ["About", "Careers", "Press", "Contact"] },
    { title: "Resources", links: ["Docs", "Vault reports", "Status", "Security"] },
    { title: "Legal", links: ["Terms", "Privacy", "Disclosures"] },
  ],
  legal:
    "Atria is software, not a bank. Savings are not insured and can lose value. Rates are variable and shown before tax. Past performance does not predict future returns.",
  demo: "Demo project. Atria is fictional.",
  credit: "Photography from Unsplash.",
};

/** Dither sources. Photos come from Unsplash; coin, globe and sun are drawn as grayscale SVG. */
export const ART = {
  temple: "https://images.unsplash.com/photo-1555993539-1732b0258235",
  colonnade: "https://images.unsplash.com/photo-1662547355256-fbfcd236192a",
  head: "https://images.unsplash.com/photo-1600620019004-47c56ba46b58",
  coin: "/art/coin.svg",
  globe: "/art/globe.svg",
  sun: "/art/sun.svg",
};
