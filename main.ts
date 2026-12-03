// Name the Final Boss — make.fun entry (program/v1).
// Writes the chosen final-boss name to /output/entry.txt.
//
// The name lives in name.txt beside this file, so the program reads
// repo data (resolved from import.meta.url, never a relative path)
// instead of hard-coding the entry text.
//
// Revision 2: before writing, the program empties /output's CONTENTS
// only (it never removes /output itself and never changes its mode),
// then it reads the written file back and verifies it byte-for-byte
// against the validated name, so a stale or truncated output can
// never pass silently.

import {
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const rawName = readFileSync(join(repoDir, "name.txt"), "utf8").trim();

if (rawName.length < 1 || rawName.length > 60) {
  throw new Error(`boss name must be 1-60 characters, got ${rawName.length}`);
}
if (!/\S/.test(rawName)) {
  throw new Error("boss name must not be only whitespace");
}
const wordCount = rawName.split(/\s+/).length;
if (wordCount < 1 || wordCount > 3) {
  throw new Error(`boss name must be 1-3 words, got ${wordCount}`);
}

mkdirSync("/output", { recursive: true });
// Clear stale contents of /output only — never the directory itself.
// Best effort per entry: an unrelated stale item the sandbox user
// cannot remove must not fail the run; entry.txt itself is always
// (over)written below and verified by the read-back self-check.
for (const entry of readdirSync("/output")) {
  try {
    rmSync(join("/output", entry), { recursive: true, force: true });
  } catch (error) {
    console.warn(
      `warning: could not clear stale /output/${entry}: ${(error as Error).message}`,
    );
  }
}

writeFileSync("/output/entry.txt", rawName, "utf8");

// Read-back self-check: the written file must be byte-identical to
// the validated name, and still satisfy the gate (1-60 chars,
// non-whitespace, 1-3 words).
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== rawName) {
  throw new Error(
    `self-check failed: /output/entry.txt differs from validated name ` +
      `(wrote ${JSON.stringify(rawName)}, read back ${JSON.stringify(written)})`,
  );
}
if (written.length < 1 || written.length > 60 || !/\S/.test(written)) {
  throw new Error("self-check failed: written entry fails the gate");
}
if (written.split(/\s+/).length !== wordCount) {
  throw new Error("self-check failed: written entry word count changed");
}

console.log(`wrote /output/entry.txt: ${written}`);
console.log(
  `self-check passed: ${written.length} chars, ${wordCount} words, byte-identical`,
);
