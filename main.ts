// One Bold Line: Crypto and AI Predictions for 2027 — entry program.
//
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt (or
// /output/entry.txt when the variable is unset): a bold, checkable
// prediction about crypto and AI in 2027. Node standard library only;
// no network; deterministic — the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "In 2027, AI agents will execute more than half of all on-chain trades, and the first fund run entirely by an AI will hold over $10 billion in crypto — no human signs a single order.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const text = LINE + "\n";
if ([...text].length > 200 || [...LINE].length < 1) {
  throw new Error("entry must be 1..200 characters");
}
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
