import { mkdirSync, writeFileSync } from "node:fs";

// The honest excuse: 47 emails about the work felt more productive than 40 minutes of it.
const line =
  "I prioritized answering 47 emails about the project over spending 40 minutes doing the project, which felt productive until now.";

if (line.length < 1 || line.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
