import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Maya, that Tupperware has been in me since your birthday — open it outside, hold your breath, and whatever moves, call it lunch.";

// Finisher gate: the approved entry line must stay exactly 130 bytes.
// Fail loudly instead of silently shipping a changed line.
if (Buffer.byteLength(line, "utf8") !== 130) {
  throw new Error("entry line byte length changed");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
