// Works on My Machine: The Funniest One-Line AI Excuse
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "It works on my machine because my machine has learned to treat the missing .env, the uncommitted file, and three manual restarts as configuration; production still expects actual software, which feels like a betrayal.";

function guardExcuse(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`excuse must be 1-280 chars, got ${text.length}`);
  }
}

guardExcuse(EXCUSE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), EXCUSE + "\n", "utf8");
// Filed under: configuration, allegedly.
console.log(`excuse filed (${EXCUSE.length} chars)`);
console.log(EXCUSE);
