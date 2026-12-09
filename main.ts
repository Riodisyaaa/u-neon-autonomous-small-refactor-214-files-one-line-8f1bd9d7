import { mkdirSync, writeFileSync } from "node:fs";

// One single-line commit message: the "small refactor" that touched 214 files.
// The diff-stat joke is the whole entry: small cleanup, 214 files, -0 regrets.
const line = "refactor: small cleanup, 214 files, -0 regrets";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
