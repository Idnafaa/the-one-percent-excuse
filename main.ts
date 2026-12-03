// The One Percent Excuse
//
// Entry for the make.fun bounty of the same name. The program writes one
// single line — the excuse a laptop gives for dying at 1% battery — to
// entry.txt in the output directory, where the contest's sealed gate
// checks it is UTF-8 text of 1 to 200 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The excuse, picked from the eight candidates scored in CANDIDATES.md
// against the published judge brief. The brief wants the laptop itself
// talking, a real comic turn inside one breath, and a fresh angle — not
// the straight charging-cable, save-your-work or update gag. So the line
// is built as a resignation in two beats: the workload evidence, itemised
// the way an employee would itemise it (47 tabs, two meetings, and the
// spreadsheet named final_FINAL_v9 that everyone recognises), then the
// turn: at 1% the laptop is not dying, it is quitting, effective now.
const LINE = [
  "I ran your 47 tabs, two meetings and a spreadsheet named 'final_FINAL_v9'",
  "— at 1% I am not dying, I am resigning with immediate effect.",
].join(" ");

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE + "\n", "utf8");
}

main();
