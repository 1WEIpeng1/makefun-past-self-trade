// One Line to Your Past Self Before That Trade — make.fun entry.
//
// Writes exactly one line to /output/entry.txt: a warning from the future
// self to the past self, seconds before a specific trade. Gate (from the
// competition's competition.yaml): UTF-8 text of 1 to 280 characters, not
// only white space.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Future you: the 40x SOL long at $212 you're about to open at 2 a.m. liquidates at $198 before breakfast. Close the laptop — your account can't afford this lesson.";

// Guards: one line, trimmed, non-empty, inside the 1–280 char gate with a
// safety margin (cap 270).
const line = LINE.trim();
if (!line) throw new Error("entry is empty");
if (line.includes("\n")) throw new Error("entry must be a single line");
if (line.length > 270) {
  throw new Error(`entry is ${line.length} chars, over the 270-char safety cap`);
}

const outPath = process.env.MAKEFUN_OUTPUT || "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line + "\n", "utf8");
console.log(`wrote ${line.length} chars to ${outPath}`);
