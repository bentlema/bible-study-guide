// Behavioral isolation tests use disposable exact-byte snapshots, never book worktrees.
// Run: BSG_NUMBERS_ROOT=/clean/pinned/numbers node --test source/scripts/tests/build-pilot.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import {createHash} from 'node:crypto';
import {execFileSync, spawnSync} from 'node:child_process';
import {fileURLToPath, pathToFileURL} from 'node:url';

const IMPLEMENTATION = path.resolve(process.env.BSG_PILOT_IMPLEMENTATION_ROOT || fileURLToPath(new URL('../../..', import.meta.url)));
const NUMBERS = process.env.BSG_NUMBERS_ROOT && path.resolve(process.env.BSG_NUMBERS_ROOT);
const BUILDER = path.join(IMPLEMENTATION, 'source/scripts/build-pilot.mjs');
const digest = b => createHash('sha256').update(b).digest('hex');
const readJSON = async p => JSON.parse(await fs.readFile(p, 'utf8'));
const writeJSON = async (p, value) => fs.writeFile(p, JSON.stringify(value, null, 2) + '\n');

async function fingerprint(root) {
  const files = {};
  async function walk(directory, prefix = '') {
    for (const name of (await fs.readdir(directory)).sort()) {
      if (!prefix && name === '.git') continue; // Git bookkeeping is not an input payload.
      const p = path.join(directory, name), rel = prefix + name, stat = await fs.lstat(p);
      if (stat.isSymbolicLink()) files[rel] = `symlink:${await fs.readlink(p)}`;
      else if (stat.isDirectory()) await walk(p, rel + '/');
      else files[rel] = `${stat.size}:${digest(await fs.readFile(p))}`;
    }
  }
  await walk(root); return files;
}

async function fixture(t) {
  assert.ok(NUMBERS, 'Set BSG_NUMBERS_ROOT to the clean pinned Numbers checkout; these checks must not silently skip.');
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'bsg-pilot-boundary-'));
  t.after(() => fs.rm(dir, {recursive: true, force: true}));
  const sharedRoot = path.join(dir, 'shared'), bookRoot = path.join(dir, 'numbers'), outputDir = path.join(dir, 'output');
  const config = await readJSON(path.join(IMPLEMENTATION, 'source/pilots/numbers-01-04.json'));
  const readinessPath = 'docs/qa/pilot-readiness-review-2026-12-05.json';
  const readiness = await readJSON(path.join(IMPLEMENTATION, readinessPath));
  async function copy(root, target, relative) {
    await fs.mkdir(path.dirname(path.join(target, relative)), {recursive: true});
    await fs.copyFile(path.join(root, relative), path.join(target, relative));
  }
  for (const [group, entries] of Object.entries(readiness.implementation_contract.inputs)) {
    const target = group === 'numbers' ? bookRoot : sharedRoot;
    for (const entry of entries) {
      // The historical pilot needs its pinned stylesheet even as the guide evolves.
      const source = group === 'numbers' || entry.identical_on_numbers_branch ? NUMBERS : IMPLEMENTATION;
      await copy(source, target, entry.path);
    }
  }
  await copy(IMPLEMENTATION, sharedRoot, readinessPath);
  // The independent historical contract is needed if the builder compares pins to it.
  await copy(IMPLEMENTATION, sharedRoot, 'docs/NUMBERS-PILOT-EDITION-CONTRACT.md');
  await copy(IMPLEMENTATION, sharedRoot, 'source/pilots/pilot.css');
  const configPath = path.join(dir, 'config.json'), metadataPath = path.join(dir, 'metadata.json');
  await writeJSON(configPath, config);
  const toolingCommit = execFileSync('git', ['-C', IMPLEMENTATION, 'rev-parse', 'HEAD'], {encoding: 'utf8'}).trim();
  const toolingTree = execFileSync('git', ['-C', IMPLEMENTATION, 'rev-parse', 'HEAD^{tree}'], {encoding: 'utf8'}).trim();
  await writeJSON(metadataPath, {build_date: '2026-12-05', tooling_commit: toolingCommit, tooling_tree: toolingTree, tooling_status: 'local-reviewed-candidate', unresolved_gates: ['disposable test fixture; not a deliverable']});
  return {dir, sharedRoot, bookRoot, outputDir, configPath, metadataPath, config};
}

function invoke(f, {builder = BUILDER, extra = [], metadataPath = f.metadataPath} = {}) {
  return spawnSync(process.execPath, [builder, '--config', f.configPath, '--book-root', f.bookRoot, '--shared-root', f.sharedRoot, '--output-dir', f.outputDir, '--build-metadata', metadataPath, ...extra], {encoding: 'utf8', timeout: 60000, maxBuffer: 4 * 1024 * 1024});
}

async function rejectedWithoutMutation(f, messagePattern = /./, options) {
  const before = {shared: await fingerprint(f.sharedRoot), book: await fingerprint(f.bookRoot)};
  const existed = await fs.lstat(f.outputDir).catch(error => {if (error.code !== 'ENOENT') throw error; return null;});
  const outputBefore = existed?.isDirectory() ? await fingerprint(f.outputDir) : existed?.isSymbolicLink() ? await fs.readlink(f.outputDir) : null;
  const result = invoke(f, options);
  assert.notEqual(result.status, 0, `invalid input must fail: ${result.stdout}\n${result.stderr}`);
  assert.match(result.stderr + result.stdout, messagePattern, 'failure explains the invalid condition');
  assert.deepEqual(await fingerprint(f.sharedRoot), before.shared, 'failed build preserves complete shared snapshot');
  assert.deepEqual(await fingerprint(f.bookRoot), before.book, 'failed build preserves complete book snapshot');
  if (existed?.isDirectory()) assert.deepEqual(await fingerprint(f.outputDir), outputBefore, 'existing destination bytes preserved');
  else if (existed?.isSymbolicLink()) assert.equal(await fs.readlink(f.outputDir), outputBefore, 'destination alias preserved');
  else assert.equal(await fs.lstat(f.outputDir).then(() => true, () => false), false, 'failure writes no destination');
  return result;
}

test('successful build is isolated, nineteen-file only, complete and deterministic', async t => {
  const f = await fixture(t);
  const before = {shared: await fingerprint(f.sharedRoot), book: await fingerprint(f.bookRoot)};
  // An unrelated private cache must never be swept into a public output.
  await fs.mkdir(path.join(f.bookRoot, 'private-cache'), {recursive: true});
  await fs.writeFile(path.join(f.bookRoot, 'private-cache', 'teacher-caption.txt'), 'PRIVATE TEST SENTINEL');
  before.book = await fingerprint(f.bookRoot);
  const first = invoke(f);
  assert.equal(first.status, 0, first.stderr + first.stdout);
  const hashes = await fingerprint(f.outputDir);
  assert.deepEqual(Object.keys(hashes).sort(), f.config.output_files.slice().sort(), 'exact nineteen payload paths');
  assert.equal(Object.keys(hashes).length, 19);
  const html = await fs.readFile(path.join(f.outputDir, 'Numbers-01-04-Pilot.html'), 'utf8');
  for (let n = 1; n <= 4; n++) assert.match(html, new RegExp(`id=["']chapter-${n}["']`));
  for (let chapter = 1; chapter <= 4; chapter++) for (let verse = 1; verse <= [54, 34, 51, 49][chapter - 1]; verse++) {
    assert.match(html, new RegExp(`id=["']verse-4-${chapter}-${verse}["']`), `assigned Numbers ${chapter}:${verse}`);
  }
  for (let verse = 1; verse <= 33; verse++) assert.match(html, new RegExp(`id=["']verse-1-49-${verse}["']`), 'whole supporting Genesis 49 retained');
  for (const id of ['006', '007', '008', '009', '010', '011']) assert.ok(html.includes(`NUM-REV-${id}`));
  assert.ok(!html.includes('PRIVATE TEST SENTINEL'));
  assert.doesNotMatch(html, /<script\b|GUIDE_DATA|assets\/app\.js|<iframe\b/i, 'static pilot contains no full-guide runtime');
  const checksumLines = (await fs.readFile(path.join(f.outputDir, 'SHA256SUMS.txt'), 'utf8')).trim().split('\n');
  assert.equal(checksumLines.length, 18);
  for (const line of checksumLines) {
    const match = line.match(/^([a-f0-9]{64})  (.+)$/); assert.ok(match);
    assert.notEqual(match[2], 'SHA256SUMS.txt');
    assert.equal(digest(await fs.readFile(path.join(f.outputDir, match[2]))), match[1]);
  }
  f.outputDir = path.join(f.dir, 'second-output');
  const second = invoke(f);
  assert.equal(second.status, 0, second.stderr + second.stdout);
  assert.deepEqual(await fingerprint(f.outputDir), hashes, 'identical explicit metadata gives identical nineteen payloads');
  assert.deepEqual(await fingerprint(f.sharedRoot), before.shared);
  assert.deepEqual(await fingerprint(f.bookRoot), before.book);
  // Checkout identity is observation evidence, not a payload input. A docs-only
  // coordinator successor with identical consumed bytes must not alter output.
  const git = (...args) => execFileSync('git', ['-C', f.sharedRoot, ...args], {encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe']});
  git('init', '-q', '--initial-branch=fixture-main'); git('add', '.');
  git('-c', 'user.name=Pilot boundary fixture', '-c', 'user.email=pilot-fixture@example.invalid', 'commit', '-q', '-m', 'Pinned shared snapshot');
  await fs.writeFile(path.join(f.sharedRoot, 'docs', 'local-checkout-note.md'), 'Unconsumed documentation-only successor.\n');
  git('add', 'docs/local-checkout-note.md');
  git('-c', 'user.name=Pilot boundary fixture', '-c', 'user.email=pilot-fixture@example.invalid', 'commit', '-q', '-m', 'Documentation only');
  const afterDocumentation = await fingerprint(f.sharedRoot);
  f.outputDir = path.join(f.dir, 'after-docs-only-successor');
  const third = invoke(f);
  assert.equal(third.status, 0, third.stderr + third.stdout);
  assert.deepEqual(await fingerprint(f.outputDir), hashes, 'actual checkout HEAD differences do not perturb identical declared inputs/tooling/metadata');
  assert.deepEqual(await fingerprint(f.sharedRoot), afterDocumentation);
  assert.deepEqual(await fingerprint(f.bookRoot), before.book);
});

for (const [name, change] of [
  ['wrong book', config => {config.book.name = 'Joshua'; config.book.number = 6;}],
  ['incomplete canonical count', config => {config.book.canonical_chapter_count = 4;}],
  ['unauthorized selected range', config => {config.chapters = [1, 2, 3, 4, 5];}],
  ['complete-book status claim', config => {config.status = 'complete-book';}],
  ['private member requested', config => {config.output_files.push('private-cache/teacher-caption.txt');}],
  ['path traversal member requested', config => {config.output_files[0] = '../escaped.html';}],
  ['duplicate payload membership', config => {config.output_files[0] = config.output_files[1];}],
]) test(`rejects ${name} before writing`, async t => {
  const f = await fixture(t); change(f.config); await writeJSON(f.configPath, f.config);
  await rejectedWithoutMutation(f);
});

for (const [name, mutate] of [
  ['missing manuscript', async f => fs.unlink(path.join(f.bookRoot, 'source/numbers-chapters/03.md'))],
  ['unexpected manuscript', async f => fs.writeFile(path.join(f.bookRoot, 'source/numbers-chapters/05.md'), '# Numbers 5: unassigned\n')],
  ['altered accepted painting', async f => fs.appendFile(path.join(f.bookRoot, 'assets/paintings/numbers-04.jpg'), 'changed')],
  ['missing bundled font', async f => fs.unlink(path.join(f.sharedRoot, 'assets/fonts/DejaVuSerif.ttf'))],
  ['altered immutable KJV', async f => fs.appendFile(path.join(f.sharedRoot, 'source/data/TEXT-PCE.txt'), '\n')],
  ['unavailable authoritative parser', async f => fs.unlink(path.join(f.sharedRoot, 'source/scripts/scripture.mjs'))],
]) test(`rejects ${name} and preserves all remaining inputs`, async t => {
  const f = await fixture(t); await mutate(f); await rejectedWithoutMutation(f);
});

for (const [name, text] of [
  ['unknown local source marker', '\nUnreviewed claim [source:NUM-NOT-A-REAL-SOURCE].\n'],
  ['out-of-bounds Scripture reference', '\nRead Numbers 1:999.\n'],
]) test(`rejects ${name} even when a caller attempts to repin its checksum`, async t => {
  const f = await fixture(t), relative = 'source/numbers-chapters/01.md', file = path.join(f.bookRoot, relative);
  await fs.appendFile(file, text);
  const bytes = await fs.readFile(file), record = f.config.inputs.numbers.find(row => row.path === relative);
  record.bytes = bytes.length; record.sha256 = digest(bytes);
  await writeJSON(f.configPath, f.config);
  await rejectedWithoutMutation(f);
});

test('rejects nonempty destination without overwriting its sentinel', async t => {
  const f = await fixture(t); await fs.mkdir(f.outputDir); await fs.writeFile(path.join(f.outputDir, 'sentinel.txt'), 'existing owner work\n');
  await rejectedWithoutMutation(f);
});

test('rejects writing inside an input snapshot', async t => {
  const f = await fixture(t); f.outputDir = path.join(f.bookRoot, 'pilot-output');
  await rejectedWithoutMutation(f);
});

test('rejects aliasing the input root itself', async t => {
  const f = await fixture(t); f.outputDir = f.sharedRoot;
  await rejectedWithoutMutation(f);
});

test('rejects writing in another registered checkout of an input repository', async t => {
  const f = await fixture(t), sibling = path.join(f.dir, 'other-worktree');
  const git = (...args) => execFileSync('git', ['-C', f.sharedRoot, ...args], {encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe']});
  git('init', '-q', '--initial-branch=test-main');
  git('add', '.');
  git('-c', 'user.name=Pilot boundary fixture', '-c', 'user.email=pilot-fixture@example.invalid', 'commit', '-q', '-m', 'Disposable input fixture');
  git('worktree', 'add', '--detach', sibling, 'HEAD');
  const originalHead = git('rev-parse', 'HEAD'), worktreesBefore = git('worktree', 'list', '--porcelain');
  const siblingBefore = await fingerprint(sibling);
  f.outputDir = path.join(sibling, 'unowned-output');
  await rejectedWithoutMutation(f);
  assert.equal(git('rev-parse', 'HEAD'), originalHead);
  assert.equal(git('worktree', 'list', '--porcelain'), worktreesBefore);
  assert.deepEqual(await fingerprint(sibling), siblingBefore);
});

test('rejects symlink escape into an input without creating output', async t => {
  const f = await fixture(t), alias = path.join(f.dir, 'alias'); await fs.symlink(f.bookRoot, alias);
  f.outputDir = path.join(alias, 'escaped-output'); await rejectedWithoutMutation(f);
});

test('rejects a symlink output destination even when its target is empty', async t => {
  const f = await fixture(t), target = path.join(f.dir, 'empty-target'); await fs.mkdir(target); await fs.symlink(target, f.outputDir);
  await rejectedWithoutMutation(f);
  assert.deepEqual(await fs.readdir(target), []);
});

test('rejects symlinked input asset without consuming an external replacement', async t => {
  const f = await fixture(t), asset = path.join(f.bookRoot, 'assets/paintings/numbers-01.jpg'), other = path.join(f.dir, 'external.jpg');
  await fs.rename(asset, other); await fs.symlink(other, asset);
  await rejectedWithoutMutation(f);
});

test('rejects missing explicit metadata without writing any output', async t => {
  const f = await fixture(t); await fs.unlink(f.metadataPath); await rejectedWithoutMutation(f);
});

test('missing build dependency fails instead of silently substituting a host package', async t => {
  const f = await fixture(t), isolated = path.join(f.dir, 'isolated-implementation');
  for (const name of ['source/scripts/build-pilot.mjs', 'source/scripts/check-pilot-offline.mjs', 'source/scripts/tests/build-pilot.test.mjs', 'source/pilots/numbers-01-04.json', 'source/pilots/pilot.css']) {
    await fs.mkdir(path.dirname(path.join(isolated, name)), {recursive: true});
    await fs.copyFile(path.join(IMPLEMENTATION, name), path.join(isolated, name));
  }
  await fs.copyFile(path.join(IMPLEMENTATION, 'source/package.json'), path.join(isolated, 'source/package.json'));
  const git = (...args) => execFileSync('git', ['-C', isolated, ...args], {encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe']}).trim();
  git('init', '-q', '--initial-branch=test-tooling'); git('add', '.');
  git('-c', 'user.name=Pilot boundary fixture', '-c', 'user.email=pilot-fixture@example.invalid', 'commit', '-q', '-m', 'Disposable tooling fixture');
  const metadata = await readJSON(f.metadataPath);
  metadata.tooling_commit = git('rev-parse', 'HEAD'); metadata.tooling_tree = git('rev-parse', 'HEAD^{tree}');
  await writeJSON(f.metadataPath, metadata);
  await rejectedWithoutMutation(f, /module|dependency|package|marked|ENOENT|missing|install|local/i, {builder: path.join(isolated, 'source/scripts/build-pilot.mjs')});
});

test('semantic checker rejects unknown sources and out-of-bounds citations using the shared resolver', async () => {
  const {referenceDetector, validateManuscriptReferences} = await import(pathToFileURL(BUILDER).href);
  const {createResolver} = await import(pathToFileURL(path.join(IMPLEMENTATION, 'source/scripts/scripture.mjs')).href);
  const data = await fs.readFile(path.join(IMPLEMENTATION, 'assets/kjv-data.js'), 'utf8');
  const D = JSON.parse(data.slice('window.KJV_DATA='.length).replace(/;\s*$/, ''));
  const resolve = createResolver(D);
  const detector = referenceDetector(await fs.readFile(path.join(IMPLEMENTATION, 'source/scripts/validate-pilot.mjs'), 'utf8'));
  const sourceIds = new Set(['NUM-01-04-KJV']);
  assert.doesNotThrow(() => validateManuscriptReferences('Read Genesis 49 and Numbers 1:2–3, 44–49. [source:NUM-01-04-KJV]', {resolve, sourceIds, detector}));
  assert.throws(() => validateManuscriptReferences('Claim [source:NUM-UNREVIEWED].', {resolve, sourceIds, detector}), /Unknown source marker/i);
  assert.throws(() => validateManuscriptReferences('Read Numbers 1:999.', {resolve, sourceIds, detector}), /verse|range|reference/i);
  assert.throws(() => validateManuscriptReferences('Read Numbers 37:1.', {resolve, sourceIds, detector}), /chapter|range|reference/i);
});
