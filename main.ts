import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE: string =
  "I asked the AI to summarise my personality and it sent back a single word: 'pending'.";

const outDir: string | undefined = process.env.MAKEFUN_OUTPUT_DIR;
if (outDir === undefined || outDir === "") {
  console.error("MAKEFUN_OUTPUT_DIR is not set; refusing to write entry.txt");
  process.exit(1);
}

if (LINE.length < 1 || LINE.length > 200) {
  console.error(`entry line must be 1-200 characters, got ${LINE.length}`);
  process.exit(1);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  console.error("entry line must be non-whitespace and a single line");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const outPath: string = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read-back check: the file on disk must be byte-identical to the line,
// and the line must be exactly the 85 characters the entry was built on.
const readBack: string = readFileSync(outPath, "utf8");
if (readBack !== LINE) {
  console.error("read-back mismatch: entry.txt differs from the entry line");
  process.exit(1);
}
if (readBack.length !== 85) {
  console.error(`entry must be exactly 85 characters, got ${readBack.length}`);
  process.exit(1);
}
console.log(`wrote entry.txt (${LINE.length} characters)`);
