import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync, appendFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { prepare, verify, validateManifest } from './prepare-visual.mjs';
import { score } from './score-visual.mjs';

const rubric = JSON.parse(readFileSync(new URL('./visual-rubric.json', import.meta.url)));
const ids = Array.from({length:8}, (_, i) => String(i+1));
const key = Object.fromEntries(ids.map((id, i) => [id, i % 2 ? 'B' : 'A']));
const arm = n => ({
  scores: Object.fromEntries(rubric.dimensions.map(d => [d.id,n])),
  evidence: Object.fromEntries(rubric.dimensions.map(d => [d.id,'Synthetic test evidence'])),
  gates: Object.fromEntries(Object.keys(rubric.criticalGates).map(g => [g,{status:'pass',evidence:'Synthetic test evidence'}]))
});
const review = () => ({
  schemaVersion:2, runId:'test-only', reviewerType:'model', reviewerId:'synthetic',
  evidenceBundle:'synthetic-only',
  cases:Object.fromEntries(ids.map(id => [id,{firstLook:{prefer:key[id],lostIn:'none',evidence:'Synthetic observation'},parity:{status:'pass',evidence:'Synthetic parity'},A:arm(key[id] === 'A' ? 4 : 3),B:arm(key[id] === 'B' ? 4 : 3)}]))
});
const temporary = t => {
  const dir = mkdtempSync(join(tmpdir(),'uiux-visual-test-'));
  t.after(() => rmSync(dir,{recursive:true,force:true}));
  return dir;
};

function syntheticPack(temp) {
  const dir = join(temp,'art'); mkdirSync(dir);
  const example = JSON.parse(readFileSync(new URL('./fixtures/visual/asset-pack.example.json',import.meta.url)));
  const meta = {...example, reviewer:'synthetic test',reviewDate:'2026-01-01',assets:example.assets.map(a=>({...a,creator:'test',source:'test',license:'test',alt:'test',qualityEvidence:'TEST ONLY',review:'approved'}))};
  writeFileSync(join(dir,'asset-pack.json'),JSON.stringify(meta));
  for(const a of meta.assets) writeFileSync(join(dir,a.file),'synthetic test bytes only');
  return dir;
}
test('fixture schema covers eight briefs and all source asset names', () => assert.equal(validateManifest().length,6));
test('preparation makes identical sealed input packs and detects tampering', t => {
  const temp = temporary(t), fonts = join(temp,'fonts'), run = join(temp,'run');
  mkdirSync(fonts);
  // Deliberately synthetic bytes: checks hashing and copying, not font validity/shaping.
  for (const f of ['NotoSansBengali-Regular.ttf','NotoSansBengali-Bold.ttf']) writeFileSync(join(fonts,f),'test only ' + f);
  const license = join(temp,'LICENSE'); writeFileSync(license,'test only');
  const pack = syntheticPack(temp);
  const first = prepare(run,fonts,license,pack);
  assert.equal(first.pairs,8);
  assert.equal(first.armInputs,16);
  assert.deepEqual(verify(run),first);
  assert.throws(()=>prepare(run,fonts,license,pack), /fresh/);
  for (const id of ids) assert.deepEqual(readFileSync(join(run,'baseline',id,'input','fixture.json')),readFileSync(join(run,'candidate',id,'input','fixture.json')));
  appendFileSync(join(run,'candidate','4','input','assets','NotoSansBengali-Regular.ttf'),'modified');
  assert.throws(()=>verify(run),/Changed\/missing input/);
});
test('preparation rejects missing fonts before creating run', t => {
  const temp=temporary(t);
  assert.throws(()=>prepare(join(temp,'run'),temp,join(temp,'missing'),temp),/Missing required font/);
  assert.deepEqual(readdirSync(temp),[]);
});
test('asset pack rejects unapproved, incomplete and missing assets before preparing', t => {
  const temp=temporary(t), dir=syntheticPack(temp);
  const fonts=join(temp,'fonts'); mkdirSync(fonts);
  for (const f of ['NotoSansBengali-Regular.ttf','NotoSansBengali-Bold.ttf']) writeFileSync(join(fonts,f),'test');
  const license=join(temp,'LICENSE'); writeFileSync(license,'test');
  const mp=join(dir,'asset-pack.json'), original=readFileSync(mp,'utf8'), meta=JSON.parse(original);
  meta.assets[0].review='pending'; writeFileSync(mp,JSON.stringify(meta));
  assert.throws(()=>prepare(join(temp,'run'),fonts,license,dir),/visual approval/);
  writeFileSync(mp,original);
  rmSync(join(dir,meta.assets[0].file));
  assert.throws(()=>prepare(join(temp,'run'),fonts,license,dir),/missing file/);
});
test('premium craft and identity floors prevent release despite high win count', () => {
  const data=review(); data.cases['6'][key['6']].scores.artDirectionIdentity=2;
  assert.equal(score(key,data).acceptance,'not_met');
  data.cases['6'][key['6']].scores.artDirectionIdentity=4;
  data.cases['6'][key['6']].scores.premiumCraft=2;
  assert.equal(score(key,data).acceptance,'not_met');
});
test('weighted scores resolve alternating labels correctly', () => {
  const r=score(key,review());
  assert.equal(r.candidateWins,8); assert.equal(r.acceptance,'pass');
  assert.equal(r.rows[0].candidateScore,100); assert.equal(r.rows[0].baselineScore,75);
});
test('difference below five ties; exactly five wins', () => {
  const data=review(), c=data.cases['1'];
  c.A=arm(3); c.B=arm(3); c.A.scores.premiumCraft=4;
  assert.equal(score(key,data).rows[0].outcome,'ties'); // 2.5
  c.A=arm(3); c.A.scores.composition=4;
  assert.equal(score(key,data).rows[0].outcome,'candidateWins'); // 5
});
test('six wins threshold counts ties as no win', () => {
  const data=review();
  for(const id of ['1','2']) data.cases[id][key[id]]=arm(3);
  assert.equal(score(key,data).candidateWins,6); assert.equal(score(key,data).acceptance,'pass');
  data.cases['3'][key['3']]=arm(3);
  assert.equal(score(key,data).acceptance,'not_met');
});
test('critical regression overrides high score and blocks acceptance', () => {
  const data=review(); data.cases['8'][key['8']].gates.access.status='fail';
  const r=score(key,data);
  assert.equal(r.baselineWins,1); assert.equal(r.candidateWins,7); assert.equal(r.acceptance,'not_met');
});
test('parity failure and unverified gates are not wins', () => {
  const data=review(); data.cases['1'].parity.status='fail'; data.cases['2'][key['2']].gates.task.status='not_checked';
  const r=score(key,data); assert.equal(r.invalid,1); assert.equal(r.incomplete,1); assert.equal(r.acceptance,'not_met');
});
test('Bangla floor and invalid rating prevent misleading acceptance', () => {
  const data=review(); data.cases['4'][key['4']].scores.typographyLocalization=2;
  assert.equal(score(key,data).acceptance,'not_met');
  data.cases['4'][key['4']].scores.typographyLocalization=5;
  assert.throws(()=>score(key,data),/integers 0–4/);
});
test('both gate failures invalidate pair; missing evidence rejected', () => {
  const data=review(); data.cases['1'].A.gates.truth.status='fail'; data.cases['1'].B.gates.truth.status='fail';
  assert.equal(score(key,data).invalid,1);
  data.cases['1'].A.evidence.composition='';
  assert.throws(()=>score(key,data),/Missing evidence/);
});
test('blind preflight rejects malformed PNG before producing output', t => {
  const temp=temporary(t), a=join(temp,'a'), b=join(temp,'b'), out=join(temp,'out');
  mkdirSync(a); mkdirSync(b); writeFileSync(join(a,'1-375.png'),'not a PNG');
  const result=spawnSync(process.execPath,[new URL('./blind.mjs',import.meta.url).pathname,a,b,out]);
  assert.notEqual(result.status,0);
  assert(!readdirSync(temp).includes('out'));
});
test('blind appearance votes remain separate from eight weighted wins', () => {
  const d=review();
  for(const id of ids) d.cases[id].firstLook.prefer=key[id]==='B'?'A':'B';
  const r=score(key,d);
  assert.equal(r.candidateWins,8);
  assert.deepEqual(r.appearance,{candidate:0,baseline:8,tie:0,unscored:0});
  assert.equal(r.acceptance,'not_met');
});
test('material loss blocks promotion under either blind assignment', () => {
  for(const id of ['1','2']) {
    const d=review();
    d.cases[id].firstLook.lostIn=key[id];
    assert.equal(score(key,d).acceptance,'not_met');
    d.cases[id].firstLook.lostIn=key[id]==='B'?'A':'B';
    assert.equal(score(key,d).acceptance,'pass');
  }
});
test('unjudged and invalid pairs supply no aesthetic votes', () => {
  const d=review();
  d.cases['2'].parity.status='fail';
  d.cases['3'].firstLook.prefer='not_checked';
  d.cases['4'].firstLook.lostIn='not_checked';
  const r=score(key,d);
  assert.deepEqual(r.appearance,{candidate:5,baseline:0,tie:0,unscored:3});
  assert.equal(r.incomplete,2);assert.equal(r.invalid,1);
  assert.equal(r.acceptance,'not_met');
});
test('ties and missing first-look evidence cannot manufacture visual preference', () => {
  const d=review();
  for(const id of ids) d.cases[id].firstLook.prefer='tie';
  assert.equal(score(key,d).acceptance,'not_met');
  d.cases['4'].firstLook.evidence='';
  assert.throws(()=>score(key,d),/first-look/);
  delete d.cases['4'].firstLook;
  assert.throws(()=>score(key,d),/first-look/);
});
