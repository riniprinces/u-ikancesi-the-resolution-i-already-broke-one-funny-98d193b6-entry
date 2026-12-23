/**
 * Entry generator for:
 * "The Resolution I Already Broke: One Funny Line"
 *
 * Why this line should win:
 * 1. The promise lands in the first five words, with no slow warm-up.
 * 2. Deleting every app at midnight shows maximum, theatrical commitment.
 * 3. Breaking it by 12:20 turns that commitment into instant self-own.
 * 4. Weather doomscrolling is a precise, embarrassing substitute habit.
 * 5. The last four words widen the joke: even the cities are pointless.
 *
 * Alternatives considered and rejected:
 * - A January gym joke, because thousands of entrants will reach for it.
 * - A diet joke ending in cake, because readers see the turn coming.
 * - A savings joke ending in takeout, because the detail is less distinctive.
 * - An early-rising joke ending in a nap, because it lacks an absurd image.
 *
 * The program validates the competition constraints before writing output:
 * exactly one non-empty line, no embedded line breaks, at most 160 chars.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const LINE =
  "I resolved to stop doomscrolling, deleted every app at midnight, and by 12:20 was doomscrolling the weather in cities I'll never visit.";

const LIMIT = 160;
const DESTINATION = resolve("/output/entry.txt");

function validate(line: string): void {
  if (!line.trim()) {
    throw new Error("The entry is empty.");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("The entry contains a line break.");
  }
  if (line.length > LIMIT) {
    throw new Error(`The entry is ${line.length} characters; limit is ${LIMIT}.`);
  }
}

function publish(line: string): void {
  validate(line);
  mkdirSync(dirname(DESTINATION), { recursive: true });
  writeFileSync(DESTINATION, `${line}\n`, { encoding: "utf8" });
}

publish(LINE);

console.log(LINE);
console.log(`${LINE.length} characters (limit ${LIMIT})`);
console.log(`Wrote ${DESTINATION}`);
