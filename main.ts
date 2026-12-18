import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The fridge reports the fourth 2 AM opening to the family group chat:
// the cat's salmon is gone, the cat has counsel, and the fridge is a witness.
const opening = "Fourth opening, 2:17 a.m.: he ate Biscuit's salmon; ";
const verdict = "Biscuit brought a lawyer and I'm testifying under oath.";
const groupChatLine = opening + verdict;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${groupChatLine}\n`, "utf8");
