// The Worst Sentence in a Code Review — make.fun entry.
//
// Writes exactly one line to /output/entry.txt: the single worst
// sentence someone could hear in a code review, said as the line
// itself. No setup, no explanation, no trailing commentary.
//
// The line: a reviewer approving a pull request they plainly did not
// read — a "minor refactor" that touches 47 files and drops the auth
// check — approved because of a dentist appointment, not because the
// reviewer understands it. One vivid diff detail, a name, a number,
// and a closer that twists the approval into an admission.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Dave, your PR says 'minor refactor', but it touches 47 files and drops the auth check — I'm approving because I have a dentist appointment, not because I understand it.";

// The gate: 1–280 UTF-8 chars, a single line, not only whitespace.
// Fail loudly instead of ever writing an invalid entry.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry is ${LINE.length} chars, must be 1-280`);
}
if (LINE.trim() !== LINE || LINE.includes("\n")) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${LINE.length} chars): ${LINE}`);
