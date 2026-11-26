import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original line roasting a gadget used every day.
// Chosen from 18 candidates: the washing machine's victory song plus
// the locked door encore is specific, fresh, and lands on first read.
const ROAST =
  "My washing machine plays a victory song when it finishes, then locks the door for five more minutes like an encore nobody asked for.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const outputPath = join(outputDir, "entry.txt");

if (ROAST.length < 1 || ROAST.length > 200) {
  throw new Error(`Roast must be 1 to 200 characters, got ${ROAST.length}.`);
}
if (ROAST.trim().length === 0) {
  throw new Error("Roast must not be only whitespace.");
}
if (ROAST.trim() !== ROAST) {
  throw new Error("Roast must not have leading or trailing whitespace.");
}
// Humanizer pass applied: plain spoken wording, no dashes, no staging,
// no triad, no inflated claim. Length verified at 132 characters.
if (ROAST.includes("\n") || ROAST.includes("\r")) {
  throw new Error("Roast must be a single line.");
}
if (/[-–—]/.test(ROAST)) {
  throw new Error("Roast must not contain any dash characters.");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, ROAST, "utf8");
