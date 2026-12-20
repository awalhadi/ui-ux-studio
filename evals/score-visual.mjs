// node evals/score-visual.mjs candidate.json review-scores.json
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const read = file => JSON.parse(readFileSync(file, 'utf8'));
const rubric = read(new URL('./visual-rubric.json', import.meta.url));
const { briefs } = read(new URL('./visual.json', import.meta.url));
const ids = briefs.map(b => String(b.id));
const dimensions = rubric.dimensions.map(d => d.id);
const gates = Object.keys(rubric.criticalGates);
const assert = (value, message) => { if (!value) throw new Error(message); };
const nonempty = x => typeof x === 'string' && x.trim().length > 0 && !x.includes('REPLACE_WITH_');
const exactKeys = (value, keys) => value && typeof value === 'object' &&
  JSON.stringify(Object.keys(value).sort()) === JSON.stringify([...keys].sort());
assert(rubric.dimensions.reduce((sum, d) => sum + d.weight, 0) === 100, 'Rubric weights must sum to 100');

function assess(arm, id, label) {
  assert(exactKeys(arm?.scores, dimensions), `Missing/extra scores ${id}/${label}`);
  assert(exactKeys(arm?.evidence, dimensions), `Missing/extra score evidence ${id}/${label}`);
  assert(exactKeys(arm?.gates, gates), `Missing/extra gates ${id}/${label}`);
  for (const d of dimensions) {
    assert(Number.isInteger(arm.scores[d]) && arm.scores[d] >= 0 && arm.scores[d] <= 4, 'Scores must be integers 0–4');
    assert(nonempty(arm.evidence[d]), `Missing evidence ${id}/${label}/${d}`);
  }
  for (const g of gates) {
    assert(rubric.gateStatuses.includes(arm.gates[g]?.status) && nonempty(arm.gates[g]?.evidence),
      `Invalid gate or missing evidence ${id}/${label}/${g}`);
  }
  return {
    score: rubric.dimensions.reduce((sum, d) => sum + arm.scores[d.id] * d.weight / 4, 0),
    gate: gates.some(g => arm.gates[g].status === 'fail') ? 'fail' :
      gates.some(g => arm.gates[g].status === 'not_checked') ? 'not_checked' : 'pass'
  };
}

export function score(key, review) {
  assert(exactKeys(key, ids) && ids.every(id => ['A','B'].includes(key[id])), 'Invalid blind key');
  assert(review?.schemaVersion === 2 && ['human','model'].includes(review.reviewerType) &&
    nonempty(review.reviewerId) && nonempty(review.runId) && nonempty(review.evidenceBundle) &&
    exactKeys(review.cases, ids), 'Invalid reviewer metadata or case IDs');
  const totals = { candidateWins:0, baselineWins:0, ties:0, incomplete:0, invalid:0 };
  const rows = [], blockers = [];
  const appearance = {candidate:0,baseline:0,tie:0,unscored:0};
  for (const id of ids) {
    const c = review.cases[id], candidate = key[id], baseline = candidate === 'A' ? 'B' : 'A';
    const result = { A:assess(c.A,id,'A'), B:assess(c.B,id,'B') };
    assert(['pass','fail','not_checked'].includes(c.parity?.status) && nonempty(c.parity?.evidence),
      'Missing parity evidence: ' + id);
    const first = c.firstLook;
    assert(['A','B','tie','not_checked'].includes(first?.prefer) &&
      ['A','B','none','not_checked'].includes(first?.lostIn) && nonempty(first?.evidence),
      'Invalid first-look judgement or missing evidence: ' + id);
    const pending = first.prefer === 'not_checked' || first.lostIn === 'not_checked';
    const newer = result[candidate], older = result[baseline];
    let outcome;
    if (c.parity.status === 'fail') outcome = 'invalid';
    else if (pending || c.parity.status === 'not_checked' || newer.gate === 'not_checked' || older.gate === 'not_checked') outcome = 'incomplete';
    else if (newer.gate === 'fail' && older.gate === 'fail') outcome = 'invalid';
    else if (newer.gate === 'fail') outcome = 'baselineWins';
    else if (older.gate === 'fail') outcome = 'candidateWins';
    else {
      const delta = newer.score - older.score;
      outcome = Math.abs(delta) < rubric.tieMarginExclusive ? 'ties' : delta > 0 ? 'candidateWins' : 'baselineWins';
    }
    if (newer.gate !== 'pass') blockers.push(`Case ${id}: candidate gate ${newer.gate}`);
    if (id === '4' && c[candidate].scores.typographyLocalization < 3) blockers.push('Case 4: Bangla typography beneath acceptance floor');
    for (const [dimension, floor] of Object.entries(rubric.candidateQualityFloors)) {
      if (c[candidate].scores[dimension] < floor) blockers.push(`Case ${id}: ${dimension} beneath acceptance floor`);
    }
    const eligible = outcome !== 'incomplete' && outcome !== 'invalid';
    const preference = !eligible ? 'unscored' : first.prefer === 'tie' ? 'tie' :
      first.prefer === candidate ? 'candidate' : 'baseline';
    const visualLoss = !eligible ? 'unscored' : first.lostIn === 'none' ? 'none' :
      first.lostIn === candidate ? 'candidate' : 'baseline';
    if (visualLoss === 'candidate') blockers.push(`Case ${id}: material loss of a visual strength`);
    appearance[preference]++;
    totals[outcome]++;
    rows.push({ id:Number(id), outcome, preference, visualLoss, candidateScore:newer.score, baselineScore:older.score,
      delta:newer.score-older.score, candidateGate:newer.gate, baselineGate:older.gate, parity:c.parity.status });
  }
  if (appearance.candidate <= appearance.baseline) blockers.push('No first-look preference advantage');
  const accepted = totals.candidateWins >= rubric.minCandidateWins && totals.incomplete === 0 &&
    totals.invalid === 0 && blockers.length === 0;
  return { runId:review.runId, reviewerId:review.reviewerId, reviewerType:review.reviewerType,
    ...totals, appearance, blockers, acceptance:accepted ? 'pass' : 'not_met', rows };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const [key, review] = process.argv.slice(2);
    console.log(JSON.stringify(score(read(key), read(review)), null, 2));
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
