import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const entry =
  "My codebase gives off haunted-house energy: every room works, but nobody remembers building the extra staircase that definitely was not there yesterday.";
const here = fileURLToPath(new URL(".", import.meta.url));
void here;
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), Buffer.from(entry, "utf8"));
process.stdout.write(entry);
