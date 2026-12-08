import { mkdirSync, writeFileSync } from "node:fs";

// One short joke about office life, written for The Office One-Liner Open.
const JOKE =
  "HR said our open-plan office would encourage collaboration; mostly it encourages noise-cancelling headphones.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
