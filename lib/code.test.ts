import { describe, expect, it } from "vitest";
import { DEPOSIT_TS, tokenizeLine } from "./code";

const tones = (line: string) => tokenizeLine(line).filter((t) => t.tone !== "space");

describe("tokenizeLine", () => {
  it("reassembles to the original line", () => {
    for (const line of DEPOSIT_TS.split("\n")) {
      expect(
        tokenizeLine(line)
          .map((t) => t.text)
          .join(""),
      ).toBe(line);
    }
  });

  it("marks keywords, strings and punctuation", () => {
    const t = tones("import { Atria } from '@atria/sdk'");
    expect(t.find((x) => x.text === "import")?.tone).toBe("keyword");
    expect(t.find((x) => x.text === "from")?.tone).toBe("keyword");
    expect(t.find((x) => x.text === "'@atria/sdk'")?.tone).toBe("string");
    expect(t.find((x) => x.text === "{")?.tone).toBe("punct");
  });

  it("marks method calls and properties", () => {
    const t = tones("await atria.vaults.deposit({");
    expect(t.find((x) => x.text === "vaults")?.tone).toBe("prop");
    expect(t.find((x) => x.text === "deposit")?.tone).toBe("call");
  });

  it("treats a trailing // as a comment, including its text", () => {
    const t = tones("console.log(deposit.apy) // 5.12");
    expect(t[t.length - 1]).toEqual({ text: "// 5.12", tone: "comment" });
  });

  it("does not treat an apostrophe inside a comment as a string", () => {
    const t = tones("// Put a customer's idle cash to work");
    expect(t).toHaveLength(1);
    expect(t[0].tone).toBe("comment");
  });
});
