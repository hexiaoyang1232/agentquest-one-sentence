// One Sentence to Grow AgentQuest
// make.fun bounty u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750
// The entry writes exactly one sentence: a concrete idea for more badge
// mints and more daily check-ins. Deterministic, no network, no dependencies.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export const SENTENCE =
  'Make each badge evolve after a 7-day check-in streak into a rarer animated version, and let every holder gift one free mint to a friend who completes their first check-in, so returning daily both upgrades your badge and recruits the next minter.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), SENTENCE + '\n');
writeFileSync(join(out, 'sentence.txt'), SENTENCE + '\n');
console.log(SENTENCE);
