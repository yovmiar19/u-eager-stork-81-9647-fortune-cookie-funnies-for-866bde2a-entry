// Fortune Cookie Funnies for Engineers — u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a
//
// A one-line fortune cookie message for a software engineer. The program
// writes it to entry.txt (UTF-8, 1-120 characters, a single line, no
// trailing newline) in the output directory given by MAKEFUN_OUTPUT_DIR,
// or /output by default.
//
// The fortune: naming things is famously one of the two hard problems in
// computer science — and somehow the variable gets more deliberation than
// the baby. The joke lands because every engineer has lived it: the
// rename-refactor debate outlasts the nursery debate.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You will spend 20 minutes naming a variable and 2 seconds naming your firstborn.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

const chars = [...ENTRY].length;
if (chars < 1 || chars > 120) {
  throw new Error(`entry must be 1-120 characters, got ${chars}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
// No control characters and no trailing newline: the file must be exactly
// the entry text, nothing more.
if (/[\u0000-\u001f\u007f]/.test(ENTRY)) {
  throw new Error("entry must not contain control characters");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

// Verify the write round-trips: read the file back, decode it as UTF-8,
// and require it to be byte-for-byte identical to the entry text, with the
// same character count. A partial write, a BOM, or an encoding slip must
// fail loudly here instead of silently shipping a wrong file.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error(`verification failed: ${outPath} does not match the entry text`);
}
if ([...written].length !== chars) {
  throw new Error(
    `verification failed: written file has ${[...written].length} characters, expected ${chars}`,
  );
}
console.log(`wrote ${outPath} (${chars} characters)`);
