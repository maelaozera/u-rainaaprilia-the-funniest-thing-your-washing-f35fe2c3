import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The funniest thing this washing machine would say:
// it swallowed a lost coin years ago and now treats the
// laundry as its own little economy.
const line =
  "I ate your coin in 2019. It's my retirement fund now. " +
  "Your socks are just the interest.";

const outputPath = "/output/entry.txt";

// The gate allows 1-280 characters: fail loudly instead of
// silently handing the judge an out-of-range line.
if (line.length < 1 || line.length > 280) {
  throw new Error(`line must be 1-280 characters, got ${line.length}`);
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line, "utf8");
