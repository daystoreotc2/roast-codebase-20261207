// u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2:
// "One Line, No Mercy: Roast Your Codebase".
//
// Names one specific flaw (the immortal mystery function doStuff_final_FINAL_v2) and lands as a joke on first read; reads like someone who opened the repo at 2am. Specific target + hard hit + true criticism, per the judge brief.
//
// The program writes that text to the grader's output directory.
// The kit's competition.yaml names the output file /output/entry.txt,
// so the program writes entry.txt and also prints the text to stdout.
// No network, no randomness, Node 22 stdlib only. Deterministic output.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "My codebase has a function called doStuff_final_FINAL_v2 — nobody knows what it does, but deleting it once took down prod, so now we just salute it and walk away.";

// Guard: the gate rejects entries over 180 characters, so fail loudly
// here rather than shipping an invalid entry.
if ([...TEXT].length > 180) {
  throw new Error(`entry is ${[...TEXT].length} chars, over the 180 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n");
console.log("wrote entry.txt");
console.log(TEXT);
