// Restart Required to Update: The Honest One-Line Popup — make.fun entry.
// Writes one popup line to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Restart required. Your 40 unsaved tabs hold 3 hours of work. I close them all in 4 minutes. 'Later' is decorative.";

// Gate: the competition allows 1-199 characters, a single line.
if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-199`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
// No stray space at either end, and the line must end on its punchline.
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry has leading or trailing whitespace");
}
if (!ENTRY.endsWith(".")) {
  throw new Error("entry must end with a period");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
