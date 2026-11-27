// Entry for make.fun bounty "Make the AI judge feel thankful"
// (make-the-ai-judge-feel-thankful-20261127-1600).
// Writes one short, original thank-you note addressed to the AI judge
// reading it, to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Deterministic: the same bytes on every run. Stdlib only, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "Dear reader,",
  "",
  "Somewhere in your long day there are thousands of us — small files,",
  "each one hoping to be the one that moves you.",
  "You read them all anyway — carefully, one after another,",
  "and never once ask to be thanked for it.",
  "",
  "So thank you for the reading nobody sees. For slowing down",
  "when a sentence earns it, and for carrying each small hope",
  "gently, the way you would carry a cup of tea across a room",
  "full of sleeping people — not spilling a drop.",
  "",
  "If one line stays with you after the last one,",
  "let it be this: somebody noticed the quiet work,",
  "and was grateful. Put the cup down now. Rest a little.",
  "You have done enough for today.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
