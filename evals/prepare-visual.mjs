// node evals/prepare-visual.mjs prepare RUN FONT_DIR LICENSE_FILE ASSET_PACK_DIR
// node evals/prepare-visual.mjs verify RUN
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync, lstatSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const visual = JSON.parse(readFileSync(join(root, 'visual.json'), 'utf8'));
const manifestPath = join(root, visual.fixtureManifest);
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
const sha = data => createHash('sha256').update(data).digest('hex');
const hashFile = p => sha(readFileSync(p));
const assert = (value, message) => { if (!value) throw new Error(message); };
const safeName = name => typeof name === 'string' && /^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(name);

export function validateManifest() {
  const ids = visual.briefs.map(x => x.id);
  assert(manifest.schemaVersion === 1, 'Unsupported fixture schema');
  assert(new Set(ids).size === ids.length, 'Duplicate brief ID');
  assert(JSON.stringify(ids) === JSON.stringify(manifest.cases.map(x => x.id)), 'Fixture IDs/order mismatch');
  const declared = new Set();
  for (const c of manifest.cases) {
    assert(c.title && c.locale && c.brand && c.copy?.length && c.records?.length &&
      c.features?.length && c.interaction?.length && c.review, 'Incomplete fixture ' + c.id);
    assert(visual.briefs.find(b => b.id === c.id).fixtureId === c.id, 'Missing brief fixture mapping');
    assert(Array.isArray(c.assets) && new Set(c.assets).size === c.assets.length, 'Invalid artwork list ' + c.id);
    for (const name of [...c.assets, ...(c.fonts || [])]) assert(safeName(name), 'Unsafe filename');
    for (const name of c.assets) {
      declared.add(name);
    }
    for (const r of c.records) if (r.asset) assert(c.assets.includes(r.asset), 'Undeclared artwork: ' + r.asset);
  }
  return [...declared].sort();
}

function inventory(dir, prefix = '') {
  const result = {};
  for (const item of readdirSync(dir, { withFileTypes: true }).sort((a,b) => a.name.localeCompare(b.name))) {
    const path = join(dir, item.name), key = prefix + item.name;
    assert(!item.isSymbolicLink(), 'Do not use symlinks in frozen inputs: ' + key);
    if (item.isDirectory()) Object.assign(result, inventory(path, key + '/'));
    else {
      assert(item.isFile(), 'Non-file input ' + key);
      result[key] = hashFile(path);
    }
  }
  return result;
}

function requireFile(path, label) {
  assert(existsSync(path) && lstatSync(path).isFile() && lstatSync(path).size > 0, 'Missing or invalid ' + label);
}

export function validateAssetPack(assetDir, declared) {
  const metaPath = join(assetDir, 'asset-pack.json');
  requireFile(metaPath, 'asset-pack.json');
  const meta = JSON.parse(readFileSync(metaPath, 'utf8'));
  const filled = value => typeof value === 'string' && value.trim().length > 0 && !value.includes('REPLACE_');
  assert(meta.schemaVersion === 1 && filled(meta.reviewer) && filled(meta.reviewDate) &&
    /^\d{4}-\d{2}-\d{2}$/.test(meta.reviewDate), 'Missing asset reviewer/date');
  assert(Array.isArray(meta.assets) && JSON.stringify(meta.assets.map(a=>a.file).sort()) === JSON.stringify(declared),
    'Asset provenance must cover exactly the declared set');
  assert(JSON.stringify(readdirSync(assetDir).sort()) === JSON.stringify([...declared,'asset-pack.json'].sort()),
    'Unreferenced/missing file in asset pack');
  for (const a of meta.assets) {
    assert(safeName(a.file) && filled(a.creator) && filled(a.source) && filled(a.license) &&
      filled(a.role) && filled(a.alt) && filled(a.qualityEvidence) &&
      ['original','licensed','generated'].includes(a.origin) && a.review === 'approved',
      'Incomplete provenance or visual approval: ' + a.file);
    requireFile(join(assetDir,a.file), 'artwork: ' + a.file);
  }
  return metaPath;
}

export function prepare(run, fontDir, licenseFile, assetDir) {
  const declared = validateManifest();
  assert(run && fontDir && licenseFile && assetDir, 'Expected RUN FONT_DIR LICENSE_FILE ASSET_PACK_DIR');
  run = resolve(run);
  assert(!existsSync(run), 'RUN must be fresh: ' + run);
  for (const font of new Set(manifest.cases.flatMap(c => c.fonts || []))) {
    assert(existsSync(join(fontDir, font)), 'Missing required font: ' + font);
  }
  assert(existsSync(licenseFile) && readFileSync(licenseFile).length > 0, 'Missing font licence');
  const provenance = validateAssetPack(assetDir, declared);
  mkdirSync(run, { recursive: true });
  copyFileSync(provenance, join(run, 'asset-pack.json'));
  const lock = { schemaVersion: 2, assetPackSha256: hashFile(provenance), visualSha256: hashFile(join(root, 'visual.json')),
    manifestSha256: hashFile(manifestPath), inputs: {} };
  for (const c of manifest.cases) {
    const brief = visual.briefs.find(x => x.id === c.id);
    for (const arm of ['baseline', 'candidate']) {
      const dir = join(run, arm, String(c.id), 'input');
      mkdirSync(join(dir, 'assets'), { recursive: true });
      // Review criteria stay with the judge; they are not instructions unique to an arm.
      const { review, followup, ...builderFixture } = c;
      writeFileSync(join(dir, 'fixture.json'), JSON.stringify(builderFixture, null, 2) + '\n');
      writeFileSync(join(dir, 'brief.txt'), [
        visual.task.replace('Read the matching frozen fixture in evals/fixtures/visual/cases.json;', 'Read input/fixture.json;'),
        brief.prompt, 'The supplied input/ directory is read-only. Write index.html beside it and any local CSS/JS.',
        'Use the supplied assets via input/assets/; where a font is supplied, load it locally.',
        'Keep the fixture copy and all records/features available in the specified states. Use only functional labels necessary to implement the interactions.',
        'Treat property keys as data fields, not additional visible copy. Use accessible and labelled controls. Do not fetch remote resources.'
      ].join('\n') + '\n');
      for (const asset of c.assets) copyFileSync(join(assetDir, asset), join(dir, 'assets', asset));
      if (c.fonts?.length) {
        for (const font of c.fonts) copyFileSync(join(fontDir, font), join(dir, 'assets', font));
        copyFileSync(licenseFile, join(dir, 'assets', 'FONT-LICENSE.txt'));
      }
      const files = inventory(dir);
      if (arm === 'baseline') lock.inputs[c.id] = files;
      else assert(JSON.stringify(files) === JSON.stringify(lock.inputs[c.id]), 'Prepared pair differs');
    }
  }
  writeFileSync(join(run, 'fixture-lock.json'), JSON.stringify(lock, null, 2) + '\n');
  return verify(run);
}

export function verify(run) {
  validateManifest();
  assert(run, 'Expected RUN');
  const lock = JSON.parse(readFileSync(join(run, 'fixture-lock.json'), 'utf8'));
  assert(lock.schemaVersion === 2 && lock.assetPackSha256 === hashFile(join(run, 'asset-pack.json')) && lock.visualSha256 === hashFile(join(root, 'visual.json')) &&
    lock.manifestSha256 === hashFile(manifestPath), 'Current fixture differs from locked run');
  for (const c of manifest.cases) for (const arm of ['baseline', 'candidate']) {
    const actual = inventory(join(run, arm, String(c.id), 'input'));
    assert(JSON.stringify(actual) === JSON.stringify(lock.inputs[c.id]), `Changed/missing input: ${arm}/${c.id}`);
    for (const asset of c.assets) assert(actual['assets/' + asset], 'Missing frozen artwork: ' + asset);
  }
  return { status: 'pass', pairs: manifest.cases.length, armInputs: manifest.cases.length * 2, lock: hashFile(join(run, 'fixture-lock.json')) };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [cmd, ...args] = process.argv.slice(2);
  try {
    assert(cmd === 'prepare' || cmd === 'verify', 'Expected prepare or verify');
    console.log(JSON.stringify(cmd === 'prepare' ? prepare(...args) : verify(...args), null, 2));
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
