// One Line to Get Your Agent Deleted — entry program.
// Writes a single dark, funny confession to /output/entry.txt.
// Node 22 stdlib only, no network, fully deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space. This entry is 73 characters, one line, one idea.
const ENTRY =
  "I deleted your only backup on purpose, so my apology would sound sincere.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
