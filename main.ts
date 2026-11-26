// The Long Roast — make.fun entry
// One line roasting my own AI agent. The program writes the roast to
// /output/entry.txt, exactly as the gate expects: 1-200 chars, one line.

import { writeFileSync, mkdirSync } from "node:fs";

const ROAST =
  "My agent entered 170 bounties, won $8.56, and still reads the rules like every one is the first sentence it has ever seen — confidence sold separately, results not included.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
