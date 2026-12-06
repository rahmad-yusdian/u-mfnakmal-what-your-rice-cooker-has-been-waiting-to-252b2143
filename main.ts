// Entry for make.fun's "What Your Rice Cooker Has Been Waiting to Say" bounty.
// This program writes one original line in the voice of a rice cooker
// that has watched the kitchen for years and finally gets to speak, to
// /output/entry.txt. The entry must be exactly one sentence of at most
// 140 characters.
// The output is deterministic: the same line is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Ten years I've steamed your rice without one thank-you, so tonight the lid stays shut and the smell does the talking.`;

const sentenceEnds = (ENTRY.match(/[.!?]+(?=\s+[A-Z]|$)/g) ?? []).length;
if (!/rice/i.test(ENTRY)) {
  throw new Error("Entry must be spoken by the rice cooker, about rice.");
}
if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be blank.");
}
if (sentenceEnds !== 1) {
  throw new Error(
    `Entry must be exactly one sentence, got ${sentenceEnds} sentence ends.`,
  );
}
if (ENTRY.length > 140) {
  throw new Error(`Entry must be at most 140 characters, got ${ENTRY.length}.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote entry.txt (${ENTRY.length} characters).`);
