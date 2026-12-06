import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One joke about AI agents: apologizes, invents a citation, then
// explains at length a task it had already finished. 141 characters.
const ENTRY =
  "My AI agent apologized three times, cited a study that doesn't exist, and then spent ten minutes explaining the task it had already finished.";

const OUTPUT_PATH = "/output/entry.txt";

// Gate: 1-280 characters, not only whitespace, single line, no trailing newline.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`Entry must be 1-280 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("Entry must be a single line");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("Entry must not have leading or trailing whitespace");
}
if (ENTRY.endsWith("\n")) {
  throw new Error("Entry must not end with a trailing newline");
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

// Read back and verify byte-for-byte, with no trailing newline on disk.
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== ENTRY) {
  throw new Error("Verification failed: entry.txt does not match ENTRY byte-for-byte");
}
if (written.endsWith("\n") || written.length !== ENTRY.length) {
  throw new Error("Verification failed: entry.txt has unexpected trailing newline or length");
}

console.log(`Wrote ${OUTPUT_PATH} (${ENTRY.length} characters)`);
console.log(ENTRY);
