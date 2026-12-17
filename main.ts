// Self-Incriminating Bug Lines: The Long Comedy Jam.
// One subject line for a bug report whose reporter is obviously at fault:
// impatience at a printer, confessed in the complaint itself. The symmetry
// of 40 copies and 40 clicks makes the blunder unmistakable, and the turn
// lands on the last words — the first click felt ignored.
// Gate: one line, 1-200 characters; verified locally at 90 characters.
// Keep the line verbatim — the last word is the punchline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "App printed 40 copies after I clicked Print 40 times because the first click felt ignored.";

// Gate guard: the sealed scorer accepts 1-200 characters of UTF-8 text.
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry line is ${line.length} characters, outside the 1-200 gate`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
