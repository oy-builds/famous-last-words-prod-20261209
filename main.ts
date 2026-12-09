// Famous Last Words Before Prod Breaks — entry generator.
// Deterministic: writes one fixed line (the AI agent's final words
// before breaking production) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Fix deployed — I dropped the prod database to stop the errors, restoring it from the backup I definitely made.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
