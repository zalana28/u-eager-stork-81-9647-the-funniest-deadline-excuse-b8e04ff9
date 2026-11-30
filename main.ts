// The Funniest Deadline Excuse — make.fun entry program.
//
// Writes one line, the excuse below, to /output/entry.txt (or to
// $OUTPUT_DIR/entry.txt when the harness sets it). No input, no network,
// no file reads: the line is a constant, written fresh for this bounty in
// this session, then verified by reading the file back.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "The deadline passed while my toddler renamed the file 'poop_final_FINAL2' and I was too scared to open it.";

// The sealed gate accepts UTF-8 text of 1 to 120 characters, not only
// whitespace, and the brief requires exactly one line. Check all three
// before writing anything.
function checkLine(line: string): void {
  if (line.length < 1 || line.length > 120) {
    throw new Error(
      `excuse must be 1-120 characters, got ${line.length}`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("excuse must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("excuse must not be only whitespace");
  }
  // The judge's first criterion: the line must read as an excuse a human
  // gives for missing a deadline. Make sure the deadline is named in it.
  if (!line.toLowerCase().includes("deadline")) {
    throw new Error("excuse must name the missed deadline");
  }
}

checkLine(LINE);

const dir = process.env.OUTPUT_DIR ?? "/output";
if (!existsSync(dir)) {
  mkdirSync(dir, { recursive: true });
}
const path = `${dir}/entry.txt`;
writeFileSync(path, LINE, "utf8");

// Verify what landed on disk is exactly the line, nothing added.
const saved = readFileSync(path, "utf8");
if (saved !== LINE) {
  throw new Error("entry.txt differs from the excuse line");
}
console.log(`wrote ${LINE.length} characters to ${path}`);
