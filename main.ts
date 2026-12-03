// The Router's Alibi — a single funny line, written to /output/entry.txt.
// Node 22, no dependencies. Pure stdlib.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY: string =
  // The em dash after "you" is deliberate punctuation in the line itself,
  // not a separator: the router interrupts its own denial mid-sentence.
  "I didn't drop you — I just sent your packets on a scenic detour through the microwave, the fridge, and my fear of commitment.";

// Sealed gate (RULES.txt): /output/entry.txt must be UTF-8 text of
// 1 to 140 characters, not only white space. This bounty caps the line
// at 140 characters, tighter than the generic 200-char program gate.
const MAX_CHARS = 140;

function main(): void {
  const line: string = ENTRY;

  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1..${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  for (const ch of line) {
    const code: number = ch.charCodeAt(0);
    if (code < 0x20 || code === 0x7f) {
      throw new Error(
        `entry must not contain control characters (found U+${code.toString(16).padStart(4, "0").toUpperCase()})`,
      );
    }
  }
  // A joke line must read as words, not punctuation alone, and must not
  // carry an accidental double space from editing.
  if (!/[A-Za-z]/.test(line)) {
    throw new Error("entry must contain at least one letter");
  }
  if (line.includes("  ")) {
    throw new Error("entry must not contain consecutive spaces");
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");

  // Read-back check: what was written must be exactly the line.
  const back: string = readFileSync("/output/entry.txt", "utf8");
  if (back !== line) {
    throw new Error("read-back mismatch: /output/entry.txt differs from entry");
  }

  console.log(line);
  console.log(`length: ${line.length} characters`);
}

main();
