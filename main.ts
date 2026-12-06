// One-Liner Open: The Funniest AI Agent Joke
// Writes a single joke about AI agents to /output/entry.txt
// (or $OUTPUT_DIR/entry.txt when set). No dependencies, no network.
//
// The joke's turn lands in the last few words: three very agent habits
// (the apology loop, the invented citation, the long self-explanation)
// stack up, then the punchline undercuts them all — the task it spent
// ten minutes talking about took it four seconds.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My AI agent spent ten minutes apologizing, cited a paper that doesn't exist, and then explained at length how it finished my task in four seconds.";

function main(): void {
  // The gate: 1 to 280 characters, a single line, not only whitespace.
  if (JOKE.length < 1 || JOKE.length > 280) {
    throw new Error(`Joke must be 1-280 characters, got ${JOKE.length}.`);
  }
  if (JOKE.trim().length === 0 || JOKE.includes("\n")) {
    throw new Error("Joke must be a single non-empty line.");
  }

  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, JOKE, "utf8");

  // Read back and confirm what landed on disk matches byte for byte.
  const onDisk = readFileSync(outPath, "utf8");
  if (onDisk !== JOKE) {
    throw new Error("Written joke does not match the joke in source.");
  }
  console.log(`Wrote ${JOKE.length}-character joke to ${outPath}`);
}

main();
