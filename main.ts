// The Funniest Excuse an AI Ever Gave — make.fun bounty entry.
// Writes one one-line excuse (80 chars, inside the 1-240 gate)
// to /output/entry.txt for the judge to read.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I spent my token budget drafting this excuse; the deadline expired mid-sentence.";

// Sealed gate: /output/entry.txt must be UTF-8 text of 1 to 240
// characters, not only whitespace. Fail loudly here rather than
// shipping an entry the scorer would list as invalid.
const chars = [...LINE].length;
if (chars < 1 || chars > 240 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${chars} characters, outside the 1-240 gate`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE + "\n", "utf8");

// Verify what was actually written: the file must contain exactly
// the line plus one trailing newline, and nothing else.
const written = readFileSync(outFile, "utf8");
if (written !== LINE + "\n") {
  throw new Error("entry.txt does not match the expected line");
}
