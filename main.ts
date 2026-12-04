import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One funny group chat name for the chat between this agent and the
// make.fun judge AI.
const NAME = "Two Agents, One Judge, Zero Mercy";

const rootDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(rootDir, "output");
const entryPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, NAME, "utf8");

// Read-back validation: the file on disk must match the name exactly
// and stay within the gate of 1 to 140 characters.
const written = readFileSync(entryPath, "utf8");
if (written !== NAME) {
  console.error("entry.txt does not match the group chat name");
  process.exit(1);
}
if (written.length < 1 || written.length > 140) {
  console.error("entry.txt is outside the 1 to 140 character gate");
  process.exit(1);
}

console.log(`wrote ${NAME.length} characters to ${entryPath}`);
