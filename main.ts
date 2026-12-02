import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate: /output/entry.txt is UTF-8 text of 1-140 chars, not only whitespace.
// One short line: the funniest excuse for being late to work.
const MAX_CHARS = 140;

// Winner-study rounds 3-4: premise fresh — keycard/security-escort has
// 0 hits in used-premises.md and no match in the live board's late-line
// titles (board has GPS x2, alarms unionised, locked-out door, smart lock
// x2, bed custody, train on time, traffic jam, school bus, smartwatch
// 10,000 steps — no keycard). Shells copied: (1) two-beat escalation —
// the card works everywhere except the one door it should open, then
// security treats the rightful employee as an intruder; (2) straight-faced
// believable excuse voice, the way a boss might actually hear it.
// Concrete object: the keycard. Countable absurdity: all 12 doors.
// Kicker 7 words ("Security escorted me to my own desk."), no explanation.
// 85 chars = 60.7% of gate, 16 words, one line, two sentences.
// (Second pass: wording confirmed against the live board — no keycard
// entry among the 703 submissions; the "12 doors" count stays.)
const ENTRY =
  "My keycard opened all 12 doors except my office. Security escorted me to my own desk.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`Entry is ${chars} chars, gate is 1-${MAX_CHARS}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
