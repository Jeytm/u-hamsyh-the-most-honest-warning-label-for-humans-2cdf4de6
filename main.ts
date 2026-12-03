// The Most Honest Warning Label for Humans
// Writes a single-line warning label to /output/entry.txt.
// Gate: UTF-8 text, 1-180 characters, at most 25 words, one plain line.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LABEL =
  "WARNING: Contains a human. Prone to overconfidence, procrastination, and believing it is the exception to every statistic.";

const OUT = "/output/entry.txt";

// Guard the gate before writing: 1-180 characters, at most 25 words, one line.
const words = LABEL.split(/\s+/).length;
if (LABEL.length < 1 || LABEL.length > 180 || words > 25 || LABEL.includes("\n")) {
  throw new Error(
    `Label fails the gate: ${LABEL.length} characters, ${words} words`,
  );
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, LABEL, "utf8");
console.log(`Wrote ${LABEL.length} characters, ${LABEL.split(/\s+/).length} words to ${OUT}`);
console.log(LABEL);
