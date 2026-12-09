// Local checks: exactly one sentence, mentions both target metrics,
// deterministic output files match stdout sentence.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const main = join(here, '..', 'main.ts');
const out = mkdtempSync(join(tmpdir(), 'agentquest-entry-'));

const stdout = execFileSync('node', [main], {
  env: { ...process.env, MAKEFUN_OUTPUT_DIR: out },
  encoding: 'utf8',
}).trim();
const entry = readFileSync(join(out, 'entry.txt'), 'utf8').trim();
const sentence = readFileSync(join(out, 'sentence.txt'), 'utf8').trim();

const checks = [
  ['stdout equals entry.txt', stdout === entry],
  ['entry.txt equals sentence.txt', entry === sentence],
  ['exactly one sentence-ending period', (entry.match(/\./g) ?? []).length === 1 && entry.endsWith('.')],
  ['mentions badge', /badge/i.test(entry)],
  ['mentions mint', /mint/i.test(entry)],
  ['mentions check-in', /check-in/i.test(entry)],
  ['single line', !entry.includes('\n')],
  ['under 300 characters', entry.length < 300],
];

let failed = 0;
for (const [name, ok] of checks) {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}`);
  if (!ok) failed++;
}
console.log(`chars=${entry.length}`);
console.log(entry);
if (failed) process.exit(1);
