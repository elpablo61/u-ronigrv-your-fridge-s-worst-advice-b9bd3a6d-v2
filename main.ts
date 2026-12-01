import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Maya, that Tupperware has been in me since your birthday — open it outside, hold your breath, and whatever moves, call it lunch.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
