/**
 * Tiny tokenizer for the fake SDK snippet. It only needs to tell keywords, strings,
 * comments, numbers, calls, properties and punctuation apart, because the page
 * highlights in shades of grey, never in colour.
 */
export type Tone = "keyword" | "call" | "string" | "number" | "prop" | "name" | "punct" | "comment" | "space";

export interface Token {
  text: string;
  tone: Tone;
}

const KEYWORDS = new Set(["import", "from", "const", "await", "new", "async", "return", "export"]);

const TOKEN_RE =
  /(\/\/.*$)|('(?:[^'\\]|\\.)*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)|([{}()[\].,:;=<>+\-*/?!]+)|(\s+)/g;

export function tokenizeLine(line: string): Token[] {
  const out: Token[] = [];
  let prev = "";
  for (const m of line.matchAll(TOKEN_RE)) {
    const [text, comment, str, num, ident, punct] = m;
    let tone: Tone = "space";
    if (comment) tone = "comment";
    else if (str) tone = "string";
    else if (num) tone = "number";
    else if (ident) {
      if (KEYWORDS.has(text)) tone = "keyword";
      else if (line[(m.index ?? 0) + text.length] === "(") tone = "call";
      else if (prev === ".") tone = "prop";
      else tone = "name";
    } else if (punct) tone = "punct";
    out.push({ text, tone });
    if (tone !== "space") prev = text.endsWith(".") ? "." : text;
  }
  return out;
}

export const DEPOSIT_TS = `import { Atria } from '@atria/sdk'

const atria = new Atria({ apiKey: process.env.ATRIA_KEY })

// Put a customer's idle cash to work in one call
const deposit = await atria.vaults.deposit({
  vault: 'usd-savings',
  customer: user.id,
  amount: '2500.00',
  revenueShare: 0.5,
})

console.log(deposit.apy) // 5.12`;
