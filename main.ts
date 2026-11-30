// One Word Monday — make.fun bounty u-aldy998-one-word-monday-5ee29a92
//
// The entry is a single word that sums up the entrant's Monday.
// Champion of a 16-candidate internal pairwise tournament judged against
// the published judge brief (in weight order: single Monday word,
// instantly lands a real Monday feeling, fresh, wit or warmth, standalone).
//
// Why "jetlag": no flight was taken, yet Monday morning feels exactly like
// stepping off a red-eye — the weekend shifted the clock, the body never
// caught up. It is a real, named Monday feeling (social jetlag), instantly
// recognised, fresh as a one-word answer, and wry without needing any
// explanation around it.

import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "jetlag";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
