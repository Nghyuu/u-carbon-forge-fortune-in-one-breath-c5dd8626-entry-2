import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });
const line =
  "What you give your attention to today quietly becomes your life.";
const file = join(outDir, "entry.txt");
writeFileSync(file, line, "utf8");
try {
  chmodSync(file, 0o644);
} catch {
  // The output file may live on a filesystem that does not allow chmod;
  // the content is already written, so a chmod failure must not fail the run.
}
