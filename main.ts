// Late Again: The One-Line Excuse-Off — make.fun entry
// Writes a single line (1-140 characters) to /output/entry.txt:
// the funniest excuse a human gives for arriving late.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I followed a detour sign that led straight into a marathon, and I finished 10K before I realized I was not a runner.";

// Gate check: the entry must be 1-140 characters, a single line, not only whitespace.
if (entry.length < 1 || entry.length > 140 || entry.trim().length === 0) {
  throw new Error(`entry must be 1-140 characters, got ${entry.length}`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
