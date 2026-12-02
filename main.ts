// Adulthood, Reviewed in One Sentence — make.fun entry (Node 22,
// standard library only): writes one funny, painfully honest
// one-sentence product review of being an adult to /output/entry.txt.
// Deterministic: the same fixed sentence on every run. Outside the
// grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// One sentence, 20 words, 106 characters: a one-star store review of
// adulthood. The joke is expectation vs. delivery — freedom was the
// promise; bills, laundry and a rain-aching back are what arrived.
const REVIEW =
  "One star: I signed up for adulthood's freedom and got bills, laundry, and a back that aches when it rains.";

// Gate, as the rules seal it: 1-160 UTF-8 characters, not only
// whitespace, plain text on a single line, at most 25 words. The
// program checks its own sentence before writing it, so a bad edit
// fails loudly here instead of silently failing the sealed gate.
if (REVIEW.length < 1 || REVIEW.length > 160) {
  throw new Error(`entry is ${REVIEW.length} characters, gate needs 1-160`);
}
if (REVIEW.trim().length === 0) {
  throw new Error('entry is only whitespace');
}
if (REVIEW.includes('\n')) {
  throw new Error('entry must be a single line');
}
if (REVIEW.split(/\s+/).length > 25) {
  throw new Error('entry is over 25 words');
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), REVIEW, 'utf8');
