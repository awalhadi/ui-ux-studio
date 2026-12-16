// node evals/blind.mjs baseline-dir candidate-dir fresh-output-dir
import { randomInt } from 'node:crypto';
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [baseline, candidate, output] = process.argv.slice(2);
if (!output) throw new Error('Expected baseline, candidate and fresh output directories');
const { briefs } = JSON.parse(readFileSync(new URL('./visual.json', import.meta.url)));
const key = {};
mkdirSync(output);
mkdirSync(join(output, 'review'));
for (const { id } of briefs) {
  const dirs = randomInt(2) ? [candidate, baseline] : [baseline, candidate];
  key[id] = dirs[0] === candidate ? 'A' : 'B';
  for (const [index, dir] of dirs.entries()) {
    for (const width of [375, 1440]) {
      const name = `${id}-${width}.png`;
      copyFileSync(join(dir, name), join(output, 'review', `${index ? 'B' : 'A'}-${name}`));
    }
  }
}
writeFileSync(join(output, 'candidate.json'), JSON.stringify(key, null, 2) + '\n');
