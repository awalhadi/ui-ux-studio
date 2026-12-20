// node evals/blind.mjs baseline-shots candidate-shots fresh-output-dir
import { randomInt } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const [baseline, candidate, output] = process.argv.slice(2);
if (!baseline || !candidate || !output) throw new Error('Expected baseline, candidate and fresh output directories');
if (resolve(baseline) === resolve(candidate)) throw new Error('Arms must be distinct');
if (existsSync(output)) throw new Error('Output must be fresh');
const visual = JSON.parse(readFileSync(new URL('./visual.json', import.meta.url)));
const viewports = visual.viewports.filter(v => v.scored);
// Preflight every screenshot before creating any output. Check PNG header and canvas size;
// this is not a proof of correct rendering or a complete PNG decoder.
for (const { id } of visual.briefs) for (const { width, height } of viewports) for (const dir of [baseline, candidate]) {
  const path = join(dir, `${id}-${width}.png`), png = readFileSync(path);
  if (png.length < 33 || png.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a' ||
      png.subarray(12, 16).toString() !== 'IHDR' || png.readUInt32BE(16) !== width || png.readUInt32BE(20) !== height) {
    throw new Error(`Wrong PNG size or header: ${path}; expected ${width}×${height}`);
  }
}
const key = {};
mkdirSync(output);
mkdirSync(join(output, 'review'));
for (const { id } of visual.briefs) {
  const dirs = randomInt(2) ? [candidate, baseline] : [baseline, candidate];
  key[id] = dirs[0] === candidate ? 'A' : 'B';
  for (const [index, dir] of dirs.entries()) {
    for (const { width } of viewports) {
      const name = `${id}-${width}.png`;
      copyFileSync(join(dir, name), join(output, 'review', `${index ? 'B' : 'A'}-${name}`));
    }
  }
}
writeFileSync(join(output, 'candidate.json'), JSON.stringify(key, null, 2) + '\n');
