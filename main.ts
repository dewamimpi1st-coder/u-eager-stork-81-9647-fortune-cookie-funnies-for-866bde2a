/**
 * Fortune Cookie Funnies for Engineers — make.fun bounty entry.
 *
 * Writes exactly one fortune cookie message for a software engineer
 * (one line, at most 120 characters) to /output/entry.txt.
 *
 * Node 22, standard library only. Deterministic, no network, no input:
 * the entry text is a constant below, guarded by a 1–120 character
 * length gate and verified by reading the file back after writing.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You will fix the bug in five minutes. Finding it will take the rest of the sprint.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// Length gate: the bounty allows exactly one line of 1–120 characters.
const MIN_LENGTH = 1;
const MAX_LENGTH = 120;
if (ENTRY.length < MIN_LENGTH || ENTRY.length > MAX_LENGTH) {
  throw new Error(
    `Entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${ENTRY.length}: ${JSON.stringify(ENTRY)}`,
  );
}

// The gate also refuses an entry that is only white space.
if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be only white space");
}

// Single-line guard: the entry must be exactly one line.
if (/[\r\n]/.test(ENTRY)) {
  throw new Error(`Entry must be a single line: ${JSON.stringify(ENTRY)}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, ENTRY, "utf8");

const readBack = readFileSync(OUTPUT_FILE, "utf8");
if (readBack !== ENTRY) {
  throw new Error(
    `Read-back mismatch: expected ${JSON.stringify(ENTRY)}, got ${JSON.stringify(readBack)}`,
  );
}

console.log(`Wrote ${ENTRY.length} characters to ${OUTPUT_FILE}`);
