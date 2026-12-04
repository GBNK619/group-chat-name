import { mkdirSync, writeFileSync } from "node:fs";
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

console.log(`wrote ${NAME.length} characters to ${entryPath}`);
