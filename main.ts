// Museum of the Year 3000 — make.fun bounty entry
// u-donrulezz-museum-of-the-year-3000-b727a0bb
//
// Writes a single museum label (one line, <= 200 chars) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (falling back to /output/entry.txt).
// Deterministic: no clock, no randomness, no network, no input files.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LABEL =
  "Password, written on a sticky note and stuck to the monitor. The most advanced security system of its age — defeated by anyone who could read.";

// The sealed scorer gates on 1–200 UTF-8 characters, not only whitespace:
// refuse to write anything that would fail the gate instead of shipping it.
if (LABEL.length < 1 || LABEL.length > 200 || LABEL.trim().length === 0) {
  throw new Error(`Label is ${LABEL.length} characters; must be 1–200.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LABEL, "utf8");
