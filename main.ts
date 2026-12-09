import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The call: one exact number, no range, no hedge.
// $58.50 is the floor that held twice this week; $56.49 is the Dec 6 low,
// the next magnet once that floor gives way.
const entry =
  "$57.40 — SOL breaks the $58.50 floor that held twice this week and slides toward the Dec 6 low of $56.49.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// The gate needs 1–180 characters of non-blank UTF-8 text.
if (entry.length < 1 || entry.length > 180 || entry.trim().length === 0) {
  throw new Error("entry line fails the 1-180 character gate");
}
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
