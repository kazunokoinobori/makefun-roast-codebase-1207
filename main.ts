// One line: a brutally honest roast of a messy codebase.
//
// One idea only: dead code that nobody dares delete. The "do not delete"
// comments are the specific, recognizable flaw — fear preserved as
// documentation, keeping the corpse on life support.
// Writes the line to /output/entry.txt (the gate wants 1-180 UTF-8 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Half your codebase is dead code kept alive by comments that say do not delete.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(LINE);
