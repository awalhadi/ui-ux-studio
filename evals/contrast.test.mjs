import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { checkTokens, contrast } from '../scripts/contrast.mjs';

const color = { ink: '#888', paper: '#fff' };
const pair = { fg: 'ink', bg: 'paper' };
const check = (kind) => checkTokens({ color, pairs: [{ ...pair, kind }] });

test('solid colours and kind-specific thresholds', () => {
  assert.equal(contrast('#000', '#FFFFFF'), 21);
  assert.equal(check().failures.length, 1);
  assert.equal(check('text').failures.length, 1);
  for (const kind of ['large-text', 'ui', 'decorative'])
    assert.deepEqual(check(kind).failures, []);
  const same = { ...pair, fg: 'paper' };
  for (const kind of ['txt', 'constructor', '__proto__', null, ['text']])
    assert.ok(checkTokens({ color, pairs: [{ ...same, kind }] }).failures.length);
  assert.equal(checkTokens({color, pairs:[{ ...same, kind:'decorative' }]}).rows[0].ok, true);
});

test('invalid and empty checks fail explicitly', () => {
  for (const data of [
    null, {}, { color }, { color, pairs: [] }, { color: {}, pairs: [pair] },
    { color: { ink: {}, paper: '#fff' }, pairs: [pair] },
    { color: { ink: '#fff8', paper: '#fff' }, pairs: [pair] },
    ...[null, {}, { ...pair, bg: [] }, { ...pair, fg: 'unknown' },
      { ...pair, bg: 'constructor' }].map(p => ({ color, pairs: [p] }))
  ]) assert.ok(checkTokens(data).failures.length, JSON.stringify(data));
});

test('shared colours follow declared themes and missing theme values fail', () => {
  const data = { color: { ink: '#fff', paper: { dark: '#000' }, card: { dark: '#111' } },
    pairs: [{ ...pair, bg: ['paper', 'card'] }] };
  const result = checkTokens(data);
  assert.deepEqual(result.failures, []);
  assert.deepEqual(result.rows.map(r => r.theme), ['dark', 'dark']);
  data.color.paper.light = '#000';
  assert.match(checkTokens(data).failures[0], /missing light/);
});

test('CLI handles fixture, direct comparison and invalid input', () => {
  const run = (...args) => spawnSync(process.execPath, ['scripts/contrast.mjs', ...args],
    { cwd: fileURLToPath(new URL('../', import.meta.url)), encoding: 'utf8' });
  assert.equal(run('assets/tokens.template.json').status, 0);
  assert.equal(run('--pair', '#000', '#fff').status, 0);
  assert.equal(run('--pair', '#fff', '#fff').status, 1);
  assert.equal(run('evals/evals.json').status, 1);
  assert.equal(run().status, 2);
});

test('threshold comparisons use full precision, including multi-background failures', () => {
  const result = checkTokens({
    color: { ink: '#777777', paper: '#fff', dark: '#000' },
    pairs: [{ fg: 'ink', bg: ['paper', 'dark'] }]
  });
  assert.deepEqual(result.rows.map(row => row.ok), [false, true]);
  assert.equal(result.failures.length, 1);
  assert.match(result.failures[0], /ink.*paper/);
});
