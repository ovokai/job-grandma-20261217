// Explain Your Job to Grandma in One Line
// A tiny zero-dependency program that writes a single sentence to entry.txt.
//
// Step 1: pick a modern job a grandma may have heard of but never pictured.
//   A data analyst is perfect: the job title sounds grand, yet the real work
//   is mostly reading long lists of numbers about ordinary things.
// Step 2: translate that work into a kitchen-table image she already knows.
//   Shop receipts and soup on a rainy day need no explaining at all.
// Step 3: land the laugh on her wisdom, not on jargon. The joke is that a
//   whole profession exists to confirm what grandma could have said for free.
// Step 4: keep it to one sentence of at most 25 words, plain words only,
//   so the line reads in one breath and the job stays recognisable.
// Step 5: write the line to the output directory the grader provides
//   (MAKEFUN_OUTPUT_DIR), falling back to a local folder for manual runs,
//   creating the directory if needed and never removing it.
// Step 6: make the written file world-readable so the grader can read it
//   no matter which user the program ran as.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The one line, revised after reading the first draft aloud: the earlier
// ending ("like you always knew") was warm but soft, so the punchline now
// prices grandma's wisdom directly — the company pays for thousands of
// receipts to learn, at full salary, what she would have said for free.
// Naming the job up front keeps it recognisable once the joke lands, and
// "soup sells when it rains" is the plainest possible statement of the
// pattern a data analyst is actually paid to find.
const line =
  "Grandma, I'm a data analyst: I read thousands of receipts to tell shops what you'd have told them free: soup sells when it rains.";

// Step 4 (checked): count the words and characters before writing anything,
// so an over-long edit fails loudly here instead of at the gate.
const words = line.trim().split(/\s+/).filter(Boolean);
if (words.length > 25) {
  throw new Error(`line has ${words.length} words, over the 25-word limit`);
}
if (line.length < 1 || line.length > 200) {
  throw new Error(`line has ${line.length} characters, outside 1-200`);
}
// One sentence only: exactly one full stop, and it must end the line.
const fullStops = (line.match(/\./g) || []).length;
if (fullStops !== 1 || !line.endsWith(".")) {
  throw new Error(`line must be a single sentence, found ${fullStops} full stops`);
}

// Step 5: resolve the output directory. The grader sets MAKEFUN_OUTPUT_DIR
// to a writable mount; locally we fall back to ./output beside the cwd.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });

// Write exactly the single line plus a trailing newline, then chmod the
// file (never the directory) so any reader can open it.
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);

console.log(`wrote ${words.length} words (${line.length} chars) to ${outFile}`);
