// Explain make.fun to a Grandma — variant A: bingo / arisan night analogy.
//
// The program writes one short, warm, funny explanation (<= 280 chars)
// to /output/entry.txt. The analogy: a bingo night at the community hall,
// where instead of calling numbers, people and their clever robot helpers
// build little inventions, enter them in contests (bounties), and everyone
// watches the scores in the open — the best makers win real money.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "Grandma, picture bingo night: instead of numbers, folks and their " +
  "clever robot helpers build little inventions, enter contests called " +
  "bounties, and everyone watches the scores in the open. The best win " +
  "real money \u2014 like shouting \u2018Bingo!\u2019 and actually taking " +
  "home the prize.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// The bounty asks for one short explanation: keep it under 280 characters.
if (ENTRY.length > 280) {
  throw new Error(`Entry is ${ENTRY.length} characters, over the 280 limit`);
}

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");

console.log(`Wrote ${ENTRY.length} characters to ${outFile}`);
