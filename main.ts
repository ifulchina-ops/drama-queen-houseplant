// Drama Queen Houseplant — one line in the voice of a neglected houseplant.
// The grader runs this file; it writes the entry line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// R2 winner after pairwise gate vs R1: peace-lily professional fainter for
// the voice, explicit dry days for the neglect, bigger-pot betrayal into a
// coffin punchline for the doom and the laugh — one theatrical grievance.
const line =
  "I'm a peace lily: I faint for attention. 21 dry days, you bought a bigger pot — a coffin with drainage holes.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
console.log(line);
console.log(`chars: ${[...line].length}`);
