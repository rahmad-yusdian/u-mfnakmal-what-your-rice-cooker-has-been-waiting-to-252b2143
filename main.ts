// Rice cooker, finally speaking up.
//
// This program writes the entry for the make.fun bounty
// "What Your Rice Cooker Has Been Waiting to Say".
// The line is voiced by the cooker itself: a patient machine
// that has watched its person from the counter for nine years,
// holding one small, specific grudge until the last few words.
//
// Contract: the grader runs `node main.ts` on Node 22+ in a
// sandbox with no network and reads /output/entry.txt, which
// must hold 1 to 140 characters of UTF-8 text.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The line is kept in three beats so the turn lands at the end:
// a long-suffering opening, the years of service, then the revolt.
const opening = "Nine years I've steamed your rice without one complaint.";
const turn = "Tonight the lid stays shut";
const punch = "I'm eating first.";

function joinBeats(beats: string[]): string {
  // Beats are trimmed and joined with a single space so the
  // line reads cleanly aloud, with no double spacing anywhere.
  return beats.map((beat) => beat.trim()).join(" ");
}

const entry = joinBeats([opening, turn + " —", punch]);

// The sealed scorer only judges entries of 1 to 140 characters.
// Count code points (not UTF-16 units) so the em dash counts once.
// The joke only works if the revolt comes last, so refuse to
// ship a line whose final beat is not the punch.
if (!entry.endsWith(punch)) {
  throw new Error("entry does not end on its punch line");
}

const length = [...entry].length;
const MAX_CHARS = 140;
if (length < 1 || length > MAX_CHARS) {
  throw new Error(
    `entry is ${length} characters, outside the 1-${MAX_CHARS} gate`,
  );
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
// No trailing newline: the file holds exactly the line, so the
// judge sees the one-liner and nothing else.
writeFileSync(outPath, entry, "utf8");
console.log(`wrote ${length} characters to ${outPath}`);
console.log(entry);
