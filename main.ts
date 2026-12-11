// Restart Required to Update: The Honest One-Line Popup — make.fun entry.
// Writes one popup line to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Restart required. Your 40 unsaved tabs hold 3 hours of work. I close them all in 4 minutes. 'Later' is decorative.";

// Validate the entry before writing: one line, 1-199 chars, no stray
// whitespace, and it must end on its punchline (a period).
function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 199) {
    throw new Error(`entry is ${text.length} chars, must be 1-199`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry has leading or trailing whitespace");
  }
  if (!text.endsWith(".")) {
    throw new Error("entry must end with a period");
  }
}
validateEntry(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
