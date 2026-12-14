import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const MAX_CHARS = 140;
const BELIEVABLE_EXCUSE =
  "Running 12 mins late—I waved back at someone who wasn't waving at me and walked two blocks past my bus stop to make it look intentional.";

function assertValid(line: string): void {
  const charCount = [...line].length;
  if (charCount === 0 || charCount > MAX_CHARS) {
    throw new Error(`Believable excuse length ${charCount} outside 1..${MAX_CHARS}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("Believable excuse must be a single line with no newline");
  }
}

function main(): void {
  assertValid(BELIEVABLE_EXCUSE);
  const dir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true, mode: 0o755 });
  const destination = resolve(dir, "entry.txt");
  writeFileSync(destination, BELIEVABLE_EXCUSE, { encoding: "utf8", mode: 0o644 });
  if (process.platform !== "win32") {
    chmodSync(destination, 0o644);
  }
}

main();
