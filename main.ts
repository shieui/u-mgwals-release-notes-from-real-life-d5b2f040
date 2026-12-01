// Release Notes From Real Life — one brutally honest changelog line.
// Writes the line to /output/entry.txt, then reads it back and verifies:
// exactly one line, 1–160 characters, exact match with the expected text.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "v1.9.3 — Snooze pressed 4 times before 7 a.m. Alarm reclassified as background music. Waking up deferred to a future release.";

const OUT = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, LINE + "\n", "utf8");

// Read-back verification.
const readBack = readFileSync(OUT, "utf8");
const trimmed = readBack.replace(/\n$/, "");
const problems = [];
if (trimmed !== LINE) problems.push("read-back text does not match the expected line");
if (trimmed.length < 1 || trimmed.length > 160)
  problems.push(`length ${trimmed.length} is outside 1–160`);
if (trimmed.includes("\n") || trimmed.includes("\r"))
  problems.push("entry is not a single line");
if (trimmed.trim() !== trimmed) problems.push("entry has leading or trailing whitespace");
if (problems.length > 0) {
  for (const p of problems) console.error(`FAIL: ${p}`);
  process.exit(1);
}
console.log(`OK: wrote ${trimmed.length} chars to ${OUT}`);
console.log(trimmed);
