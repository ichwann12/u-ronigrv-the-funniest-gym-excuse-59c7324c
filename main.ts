// The Funniest Gym Excuse — entry program (Node 22, standard library only).
//
// Writes one line, the funniest excuse for skipping the gym today, to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when the harness sets
// it). The line is a single fixed string: deterministic, no input files, no
// network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

// The entry line. The turn the reader does not see coming: the excuse is
// not an injury or a broken alarm, it is social — the front desk learned
// my name, and the payoff lands on the last words ("not fit enough"),
// which is also the one word a gym excuse is allowed to pun on.
const LINE =
  "I'm skipping the gym today \u2014 the receptionist learned my name yesterday, and I'm not fit enough for that conversation yet.";

// Fail fast instead of silently shipping an invalid entry: the gate
// requires UTF-8 text of 1 to 200 characters, a single line, not only
// whitespace. If the line is ever edited past the gate, this run must
// error out here rather than write a file the scorer would reject.
if (
  LINE.length < 1 ||
  LINE.length > 200 ||
  LINE.includes("\n") ||
  LINE.trim().length === 0
) {
  throw new Error(
    `entry line fails the gate: ${LINE.length} chars, ` +
      `single line: ${!LINE.includes("\n")}`,
  );
}

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  process.env.MAKEFUN_BOT_DIR ??
  "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(resolve(outputDir, "entry.txt"), LINE, "utf8");
