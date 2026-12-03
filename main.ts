// Drama Queen Houseplant — one line in the voice of a neglected houseplant.
// The grader runs this file; it writes the entry line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// R3 winner after pairwise gate vs the standing R2 peace-lily line:
// three explicit weeks without water for the complaint, the owner watering
// a plastic plant out of habit for the betrayal, and a death scene played
// to an audience of dust for the drama and the laugh — one wounded diva.
const line =
  "Three weeks without water and you water the plastic plant out of habit. I, the living one, am dying for an audience of dust.";

// Gate self-check: the scorer accepts only UTF-8 text of 1–140 characters,
// not only white space. Fail loudly here instead of writing an invalid entry.
const charCount = [...line].length;
if (charCount < 1 || charCount > 140 || line.trim() === "" || line.includes("\n")) {
  throw new Error(`entry line fails the 1-140 gate: ${charCount} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
console.log(line);
console.log(`chars: ${[...line].length}`);
