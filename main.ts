// One Word Monday — make.fun bounty entry
// Bounty: u-aldy998-one-word-monday-5ee29a92
// Prize: $2 for exactly one word that sums up a Monday.
//
// The entry word is "Drag".
//
// How it was chosen: a pairwise tournament over 16 candidate words,
// each match judged against the published brief in weight order —
// (1) a single word about a Monday, (2) lands the feeling at once,
// (3) fresh rather than first-obvious, (4) wit or warmth,
// (5) works on its own. "Drag" beat "Dread" in the final: the Monday
// feeling lands just as fast, but it is fresher than the obvious
// "Dread" and carries a wry wit — dragging yourself through the day.
//
// What this script does: validate the word against the bounty gate
// (UTF-8 text, 1-16 characters, exactly one word, not only white
// space), write it to /output/entry.txt, then read it back and
// confirm the bytes match before reporting success.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

// The tournament champion. Single word, four letters, no white space.
function pickWord(): string {
  return "Drag";
}

// The bounty gate: UTF-8 text of 1 to 16 characters, not only white
// space, and exactly one word (no white space anywhere inside it).
function checkWord(word: string): string[] {
  const problems: string[] = [];
  if (word.length < 1 || word.length > 16) {
    problems.push(`length ${word.length} is outside the 1-16 range`);
  }
  if (word.trim().length === 0) {
    problems.push("word is only white space");
  }
  if (/\s/.test(word)) {
    problems.push("word contains white space");
  }
  if (!/^[A-Za-z]+$/.test(word)) {
    problems.push("word must contain only letters");
  }
  return problems;
}

function publish(word: string): void {
  const problems = checkWord(word);
  if (problems.length > 0) {
    throw new Error(`entry failed validation: ${problems.join("; ")}`);
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, word, "utf8");

  // Read back what was written and confirm it is byte-identical.
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== word) {
    throw new Error(
      `read-back mismatch: wrote ${JSON.stringify(word)}, ` +
        `read ${JSON.stringify(written)}`,
    );
  }
}

function main(): void {
  const word = pickWord();
  publish(word);
  console.log(`Wrote entry: ${word}`);
}

main();
