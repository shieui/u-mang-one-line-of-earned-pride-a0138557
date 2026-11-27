import { mkdirSync, writeFileSync } from "node:fs";

// One line of earned pride: a small person doing something hard.
// The pride is shown, never stated: the careful setting-down at the end
// is the moment the effort lands.
const LINE =
  "The six-year-old carried the bucket of water up all forty-seven steps without spilling a drop, and set it down at her grandmother's door as gently as a secret.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
