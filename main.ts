import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const groupChatLine =
  "Fourth opening, 2:17 a.m.: he ate Biscuit's salmon; " +
  "Biscuit brought a lawyer and I'm testifying under oath.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), groupChatLine + "\n", "utf8");
