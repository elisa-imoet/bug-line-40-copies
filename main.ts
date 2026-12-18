// Fresh replacement, approved 2026-12-18. New confession, new scene:
// a performance "fix" that froze the homepage in the past. The reporter
// incriminates himself in the first clause; the date is the punchline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confession =
  "I set the cache to never expire so pages would load faster; our homepage still wishes every visitor a happy 2024.";

// Gate guard: one line inside the 1-200 character limit.
if (confession.length > 200 || confession.includes("\n")) {
  throw new Error(`confession is ${confession.length} chars, outside the gate`);
}

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), confession + "\n", "utf8");
console.log(confession);
