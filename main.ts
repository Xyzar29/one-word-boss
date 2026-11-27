// One Word for the Boss — entry program.
//
// The competition asks for exactly one word describing the boss, written
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when the grader
// sets it). The word is the whole entry: no phrase, no caption, no
// explanation. This program writes that one word and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a boss who throws tantrums, needs constant praise, makes
// messes other people clean up, and cannot be left unsupervised.
const WORD = "toddler";

// Self-check against the gate before writing: the entry must be UTF-8
// text of 1 to 30 characters, a single word, not only white space. Fail
// loudly here rather than shipping an invalid entry.
if (!/^[A-Za-z]+$/.test(WORD) || WORD.length < 1 || WORD.length > 30) {
  throw new Error(`invalid entry word: ${JSON.stringify(WORD)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
