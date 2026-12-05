// Behavioral isolation tests use disposable exact-byte snapshots, never book worktrees.
// Run with BSG_NUMBERS_ROOT=/exact/numbers and BSG_PILOT_BASELINE_HTML=/original/Numbers-01-04-Pilot.html.
// An explicit BSG_PILOT_DEPENDENCY_ROOT may locate the pinned packages outside checkouts.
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
    const source = group === 'numbers' ? NUMBERS : IMPLEMENTATION;
    const target = group === 'numbers' ? bookRoot : sharedRoot;
    for (const entry of entries) await copy(source, target, entry.path);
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

function invoke(f, {builder = BUILDER, extra = [], metadataPath = f.metadataPath, env = process.env} = {}) {
  return spawnSync(process.execPath, [builder, '--config', f.configPath, '--book-root', f.bookRoot, '--shared-root', f.sharedRoot, '--output-dir', f.outputDir, '--build-metadata', metadataPath, ...extra], {encoding: 'utf8', timeout: 60000, maxBuffer: 4 * 1024 * 1024, env});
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
  const env = {...process.env}; delete env.BSG_PILOT_DEPENDENCY_ROOT;
  await rejectedWithoutMutation(f, /module|dependency|package|marked|ENOENT|missing|install|local/i, {builder: path.join(isolated, 'source/scripts/build-pilot.mjs'), env});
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

async function authoritativeScripture() {
  const {createResolver} = await import(pathToFileURL(path.join(IMPLEMENTATION, 'source/scripts/scripture.mjs')).href);
  const data = await fs.readFile(path.join(IMPLEMENTATION, 'assets/kjv-data.js'), 'utf8');
  const D = JSON.parse(data.slice('window.KJV_DATA='.length).replace(/;\s*$/, ''));
  return {D, resolve: createResolver(D)};
}

test('passage navigation groups authoritative rows without losing order, gaps, chapters or repeated-use identity', async () => {
  const {groupResolvedPassages, citationReturnLabel} = await import(pathToFileURL(BUILDER).href);
  const {D, resolve} = await authoritativeScripture();
  const cases = [
    ['Numbers 1:1', ['Numbers 1:1'], ['verse-4-1-1']],
    ['Numbers 1:2–3, 44–49', ['Numbers 1:2–3', 'Numbers 1:44–49'], ['verse-4-1-2', 'verse-4-1-44']],
    ['Genesis 49:8–10; Hebrews 7:11–17', ['Genesis 49:8–10', 'Hebrews 7:11–17'], ['verse-1-49-8', 'verse-58-7-11']],
    ['1 Corinthians 14:40; 1 Corinthians 12:14–26', ['1 Corinthians 14:40', '1 Corinthians 12:14–26'], ['verse-46-14-40', 'verse-46-12-14']],
    ['Genesis 49', ['Genesis 49'], ['verse-1-49-1']],
    ['Numbers 1–2', ['Numbers 1', 'Numbers 2'], ['verse-4-1-1', 'verse-4-2-1']],
    ['Numbers 1:54–2:2', ['Numbers 1:54', 'Numbers 2:1–2'], ['verse-4-1-54', 'verse-4-2-1']],
    ['Numbers 1:2–3; Numbers 1:2–3', ['Numbers 1:2–3'], ['verse-4-1-2']],
    ['Isaiah 6; Ezekiel 1', ['Isaiah 6', 'Ezekiel 1'], ['verse-23-6-1', 'verse-26-1-1']],
  ];
  for (const [reference, labels, targets] of cases) {
    const rows = resolve(reference), groups = groupResolvedPassages(rows, D);
    assert.deepEqual(groups.map(group => group.label), labels, reference);
    assert.deepEqual(groups.map(group => group.target), targets, reference);
    assert.deepEqual(groups.flatMap(group => group.keys), rows.map(row => `${D.books.indexOf(row.book) + 1}-${row.c}-${row.v}`), 'complete resolver order retained');
  }
  assert.throws(() => groupResolvedPassages([], D), /empty/);
  assert.throws(() => groupResolvedPassages([{book:'Numbers', c:1, v:1, text:'changed Scripture'}], D), /authoritative/);
  const context = 'Chapter 1 — Source notes', reference = 'Numbers 1';
  assert.notEqual(citationReturnLabel({id:'reference-54', context, reference}), citationReturnLabel({id:'reference-55', context, reference}), 'repeated citation context has distinct visible occurrence labels');
  assert.match(citationReturnLabel({id:'reference-54', context, reference}), /Source notes · citation 54 — Numbers 1/);
});

const decodeHTML = value => value.replace(/&(amp|lt|gt|quot|apos);|&#(\d+);|&#x([a-f0-9]+);/gi,
  (_all, word, decimal, hex) => word ? ({amp:'&',lt:'<',gt:'>',quot:'"',apos:"'"}[word.toLowerCase()]) : String.fromCodePoint(parseInt(decimal || hex, decimal ? 10 : 16)));
const textHTML = value => decodeHTML(value.replace(/<[^>]*>/g, '')).replace(/\s+/g, ' ').trim();
const attrs = tag => Object.fromEntries([...tag.matchAll(/\b([\w-]+)="([^"]*)"/g)].map(match => [match[1], decodeHTML(match[2])]));
const anchors = html => [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)].map(match => ({...attrs(match[1]), text:textHTML(match[2])}));

test('all original citation fragments, passage round trips and 38-group index survive the exact delivered baseline', async t => {
  const baselinePath = process.env.BSG_PILOT_BASELINE_HTML;
  assert.ok(baselinePath, 'Set BSG_PILOT_BASELINE_HTML to the exact accepted original; preservation checks must not silently skip.');
  const baselineBytes = await fs.readFile(baselinePath);
  assert.equal(digest(baselineBytes), 'cf3eeec5134825e87b9789db569be540a96e89600298ad8d5535f2e726c6ace2', 'exact original delivered HTML');
  const original = baselineBytes.toString('utf8'), f = await fixture(t), result = invoke(f);
  assert.equal(result.status, 0, result.stderr + result.stdout);
  const revised = await fs.readFile(path.join(f.outputDir, 'Numbers-01-04-Pilot.html'), 'utf8');
  const oldLinks = anchors(original).filter(a => a.class === 'scripture-link');
  const newLinks = anchors(revised), citations = newLinks.filter(a => a.class === 'scripture-link');
  assert.equal(oldLinks.length, 306); assert.equal(citations.length, 306);
  const oldIds = [...original.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  const newIds = [...revised.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(newIds).size, newIds.length, 'unique fragment IDs');
  for (const id of oldIds) assert.ok(newIds.includes(id), `legacy fragment ${id} retained`);
  let anchorDepth = 0;
  for (const match of revised.matchAll(/<\/?a\b[^>]*>/g)) {
    anchorDepth += match[0].startsWith('</') ? -1 : 1;
    assert.ok(anchorDepth === 0 || anchorDepth === 1, 'anchors are balanced and never nested');
  }
  assert.equal(anchorDepth, 0);
  for (let i = 0; i < oldLinks.length; i++) {
    for (const field of ['id','href','text','data-reference','data-verse-keys']) assert.equal(citations[i][field], oldLinks[i][field], `original citation ${i + 1} ${field}`);
    const choices = newLinks.filter(a => a.class === 'passage-link' && a['data-origin'] === citations[i].id);
    if (Number(citations[i]['data-passage-count']) > 1) {
      assert.equal(choices.length, Number(citations[i]['data-passage-count']));
      assert.equal(choices.map(a => a['data-verse-keys']).join(' '), citations[i]['data-verse-keys'], 'passage choices retain complete ordered coverage');
      for (const choice of choices) assert.equal(choice.href, `#verse-${choice['data-verse-keys'].split(' ')[0]}`);
    } else assert.equal(choices.length, 0);
  }
  const punctuation = oldLinks.filter(a => /[,;]/.test(a.text));
  assert.equal(punctuation.length, 36);
  assert.equal(punctuation.filter(a => a.text.includes(';')).length, 28);
  assert.equal(punctuation.filter(a => a.text.includes(',') && !a.text.includes(';')).length, 8);
  for (const original of punctuation) assert.ok(newLinks.filter(a => a.class === 'passage-link' && a['data-origin'] === original.id).length > 1, `${original.id} has deliberate passage choices`);
  const expectedTargets = {
    'reference-14':['4-1-2','4-1-44'], 'reference-80':['46-14-40','46-12-14'],
    'reference-97':['1-49-8','58-7-11'], 'reference-219':['42-3-23','58-4-14','58-7-11','58-9-1','58-10-19'],
    'reference-231':['4-3-22','4-3-28','4-3-34','4-3-39','4-3-46'], 'reference-297':['23-6-1','26-1-1'],
  };
  for (const [id, keys] of Object.entries(expectedTargets)) assert.deepEqual(newLinks.filter(a => a.class === 'passage-link' && a['data-origin'] === id).map(a => a.href), keys.map(key => `#verse-${key}`), id);
  const verseMenus = html => new Map([...html.matchAll(/<div class="scripture-verse"[^>]*id="verse-([^"]+)"[\s\S]*?<\/div>/g)].map(match => [match[1], anchors(match[0]).filter(a => a.href.startsWith('#reference-'))]));
  const oldMenus = verseMenus(original), menus = verseMenus(revised);
  const oldAmbiguous = [...oldMenus.entries()].filter(([, links]) => new Set(links.map(a => a.text)).size < links.length);
  assert.equal(oldAmbiguous.length, 33, 'baseline ambiguous-menu inventory');
  for (const [key, links] of menus) {
    assert.equal(new Set(links.map(a => a.text)).size, links.length, `distinguishable visible/accessibility return labels at ${key}`);
    const expected = citations.filter(c => c['data-verse-keys'].split(' ').includes(key));
    assert.deepEqual(links.map(a => a.href), expected.map(c => '#' + c.id), `every verse has exactly its actual citation returns: ${key}`);
    for (const link of links) assert.match(link.text, / · citation \d+ — /);
  }
  for (const [key] of oldAmbiguous) assert.ok(menus.has(key));
  for (const id of ['reference-2','reference-41','reference-54','reference-55']) assert.ok(menus.get('4-1-1').some(a => a.href === '#' + id));
  for (const key of ['4-2-1','4-4-1','58-7-17','46-12-26']) assert.ok(menus.get(key).length);
  assert.match(citations.find(a => a.id === 'reference-54')['data-return-context'], /Chapter 1 — Source notes/);
  const oldGroups = [...original.matchAll(/<h3 class="scripture-chapter" id="([^"]+)"/g)].map(match => match[1]);
  const newGroups = [...revised.matchAll(/<h3 class="scripture-chapter" id="([^"]+)"/g)].map(match => match[1]);
  const index = newLinks.filter(a => a['data-scripture-group']);
  assert.equal(index.length, 38); assert.deepEqual(newGroups, oldGroups);
  assert.deepEqual(index.map(a => a.href), oldGroups.map(id => '#' + id));
  assert.equal(index.filter(a => a.text.includes('complete assigned chapter')).length, 4);
  for (const link of index.filter(a => !/^#scripture-4-[1-4]$/.test(a.href))) assert.match(link.text, /supporting Scripture$/);
});
