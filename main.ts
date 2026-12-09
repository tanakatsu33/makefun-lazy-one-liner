import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "I was going to write this joke yesterday, then today, then right after a nap; the nap won three days in a row, so technically this line is the hardest I've worked all week.";

// Count Unicode code points and reject both ASCII and Unicode line breaks.
const characterCount = Array.from(entry).length;
if (characterCount === 0 || characterCount > 200 || /[\r\n\u0085\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must contain 1–200 characters on a single line.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
