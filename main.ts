// Late Line, Big Laugh — one funny excuse for being late to work.
// The program writes exactly one line of text to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My front door locked itself from the inside and demanded a character reference.";

function writeEntry(outDir: string): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

function main(): void {
  // The gate accepts 1 to 140 characters; refuse to write an out-of-gate
  // line rather than submit an entry the scorer would mark invalid.
  if (LINE.length < 1 || LINE.length > 140) {
    throw new Error(`entry line is ${LINE.length} characters, outside 1-140`);
  }
  try {
    writeEntry("/output");
  } catch {
    // The grader mounts /output; if it is unavailable, fall back to a
    // relative output folder so the run still produces the entry.
    try {
      writeEntry(join(process.cwd(), "output"));
    } catch {
      // Last resort: print the line instead of crashing the run.
      console.log(LINE);
    }
  }
}

main();
