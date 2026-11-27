import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One line of earned pride: a small person doing something hard.
// The pride is shown, never stated: the careful setting-down at the end
// is the moment the effort lands.
const LINE =
  "The six-year-old carried the bucket of water up all forty-seven steps without spilling a drop, and set it down at her grandmother's door as gently as a secret.";

// Validate the line before writing: 1-240 characters, a single line,
// no trailing newline, and not only whitespace.
if (LINE.length < 1 || LINE.length > 240) {
  console.error(`error: entry line must be 1-240 characters, got ${LINE.length}`);
  process.exit(1);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  console.error("error: entry line must be a single line");
  process.exit(1);
}
if (LINE.endsWith("\n")) {
  console.error("error: entry line must not end with a trailing newline");
  process.exit(1);
}
if (LINE.trim().length === 0) {
  console.error("error: entry line must not be only whitespace");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read back and verify the written file is byte-identical to the line.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  console.error("error: /output/entry.txt does not match the entry line");
  process.exit(1);
}
