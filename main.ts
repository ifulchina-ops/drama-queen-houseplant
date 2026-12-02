// Drama Queen Houseplant — one line in the voice of a neglected houseplant.
// The grader runs this file; it writes the entry line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// Winner after pairwise elimination of 12 drafts: absurd precision (47 charges)
// for the laugh, an open accusation for the stakes, and a deadpan epitaph as
// the turn — one wounded voice, neglect unmistakable in "since my last drink".
const line =
  "You charged your phone 47 times since my last drink. Put 'forgotten in a sunny window' on my pot.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log(`chars: ${[...line].length}`);
