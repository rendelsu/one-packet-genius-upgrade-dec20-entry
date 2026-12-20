import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const outDir = process.env.OUTPUT_DIR || "/output";
const entry =
  "Whisk a heaped tablespoon of tahini into the steaming broth off the heat until glossy, velvety, nutty, and sesame-rich, slicking every springy noodle like five-minute tantanmen.";

mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, entry, "utf8");
chmodSync(outFile, 0o644);
