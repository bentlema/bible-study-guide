#!/usr/bin/env node
// Additive, static Numbers 1–4 review compiler. Never calls edition assembly.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {fileURLToPath, pathToFileURL} from 'node:url';

const TOOL_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const SHARED_COMMIT = '23982e4bc230ff6d4012480b74a80610a121f6d7';
const BOOK_COMMIT = '26bc82b0fc09135e85557f21bd5e6f650559f686';
const KJV_HASH = 'ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5';
const AUTHORITY_PATH = 'docs/qa/pilot-readiness-review-2026-12-05.json';
const TOOL_PATHS = ['source/scripts/build-pilot.mjs', 'source/scripts/check-pilot-offline.mjs',
  'source/scripts/tests/build-pilot.test.mjs', 'source/pilots/numbers-01-04.json', 'source/pilots/pilot.css'];
const EXPECTED_FILES = ['Numbers-01-04-Pilot.html', 'README.txt', 'PILOT-PROVENANCE.json',
  'SHA256SUMS.txt', 'ASSET-CREDITS.md', 'assets/style.css', 'assets/pilot.css',
  ...[1, 2, 3, 4].map(n => `assets/paintings/numbers-0${n}.jpg`),
  'assets/numbers-camp-and-departure-order.svg', 'assets/numbers-levitical-service-and-counts.svg',
  ...['DejaVuSerif.ttf', 'DejaVuSerif-Bold.ttf', 'DejaVuSerif-Italic.ttf', 'DejaVuSans.ttf',
    'DejaVuSans-Bold.ttf', 'LICENSE.txt'].map(n => `assets/fonts/${n}`)];
const sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
// Some frozen JSON strings contain literal Unicode escapes from their historical
// serialization. Decode these for display only; the input/provenance bytes stay exact.
const display = value => String(value ?? '').replace(/\\u([a-f0-9]{4})/gi, (_m,h) => String.fromCharCode(parseInt(h,16)));
const esc = value => display(value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const within = (root, p) => p === root || p.startsWith(root + path.sep);
const fail = message => { throw new Error(message); };
const assert = (condition, message) => { if (!condition) fail(message); };
const safeRelative = name => typeof name === 'string' && name.length > 0 && !path.isAbsolute(name)
  && !/[\\\0]/.test(name) && !name.split('/').some(s => !s || s === '.' || s === '..');
const json = bytes => JSON.parse(bytes.toString('utf8'));
const identity = (name, bytes) => ({path: name, bytes: bytes.length, sha256: sha(bytes)});

function noSymlinks(absolute) {
  const parsed = path.parse(absolute);
  let p = parsed.root;
  for (const part of absolute.slice(parsed.root.length).split(path.sep).filter(Boolean)) {
    p = path.join(p, part);
    if (fs.existsSync(p) || (() => { try { return fs.lstatSync(p).isSymbolicLink(); } catch { return false; } })()) {
      assert(!fs.lstatSync(p).isSymbolicLink(), `Symlink path is not permitted: ${p}`);
    }
  }
}

function readRegular(root, name) {
  assert(safeRelative(name), `Unsafe input path: ${name}`);
  const p = path.join(root, name);
  noSymlinks(p);
  assert(fs.existsSync(p) && fs.lstatSync(p).isFile(), `Missing regular input: ${name}`);
  assert(within(root, fs.realpathSync(p)), `Input escapes checkout: ${name}`);
  return fs.readFileSync(p);
}

function git(root, args) {
  return execFileSync('git', ['-C', root, ...args], {encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe']}).trim();
}

function checkOutput(outputDir, roots) {
  const absolute = path.resolve(outputDir);
  noSymlinks(absolute);
  const forbidden = new Set(roots.map(p => path.resolve(p)));
  for (const root of roots) {
    try {
      for (const line of git(root, ['worktree', 'list', '--porcelain']).split('\n')) {
        if (line.startsWith('worktree ')) forbidden.add(path.resolve(line.slice(9)));
      }
    } catch { /* Exact Git-object snapshots can be used; their roots are still protected. */ }
  }
  for (const root of forbidden) {
    assert(!within(root, absolute) && !within(absolute, root), `Output overlaps an input/registered checkout: ${absolute}`);
  }
  if (fs.existsSync(absolute)) {
    assert(fs.lstatSync(absolute).isDirectory() && fs.readdirSync(absolute).length === 0,
      'Output directory must be new or empty; existing work is never overwritten.');
  }
  return absolute;
}

// This scanner is the pinned validator's existing lexical detector, not another
// reference parser. Resolution and all range semantics remain in scripture.mjs.
export function referenceDetector(validatorSource) {
  const start = validatorSource.indexOf('const BOOKS=');
  const end = validatorSource.indexOf('/** Read-only', start);
  assert(start >= 0 && end > start, 'Pinned reference detector boundary changed.');
  const detector = new Function(validatorSource.slice(start, end) + '\nreturn prosePattern;')();
  assert(detector instanceof RegExp, 'Pinned reference detector unavailable.');
  return detector;
}

export function validateManuscriptReferences(markdown, {resolve, sourceIds, detector}) {
  for (const match of markdown.matchAll(/\[source:([^\]]+)\]/g)) {
    assert(sourceIds.has(match[1]), `Unknown source marker: ${match[1]}`);
  }
  detector.lastIndex = 0;
  for (const match of markdown.matchAll(detector)) {
    assert(resolve(match[0]).length > 0, `Empty Scripture reference: ${match[0]}`);
  }
}

// Navigation groups consume the authoritative resolver's ordered verse rows.
// They do not parse reference syntax. A chapter boundary or a gap starts a new
// local passage; canonical order is deliberately not imposed on a citation.
export function groupResolvedPassages(rows, D) {
  assert(Array.isArray(rows) && rows.length > 0, 'Cannot group an empty resolved citation.');
  const groups = [];
  for (const row of rows) {
    assert(D.books.includes(row.book) && D.verses[row.book]?.[row.c]?.[row.v] === row.text,
      'Passage grouping requires verified authoritative verse rows.');
    const previous = groups.at(-1)?.rows.at(-1);
    if (!previous || row.book !== previous.book || row.c !== previous.c || row.v !== previous.v + 1) {
      groups.push({rows: []});
    }
    groups.at(-1).rows.push(row);
  }
  const key = row => `${D.books.indexOf(row.book) + 1}-${row.c}-${row.v}`;
  for (const group of groups) {
    const first = group.rows[0], last = group.rows.at(-1);
    group.keys = group.rows.map(key);
    group.target = `verse-${group.keys[0]}`;
    const completeChapter = first.v === 1 && last.v === Object.keys(D.verses[first.book][first.c]).length;
    group.label = `${first.book} ${first.c}${completeChapter ? '' : ':' + first.v + (last.v === first.v ? '' : '–' + last.v)}`;
  }
  assert(same(groups.flatMap(group => group.keys), rows.map(key)), 'Passage grouping changed resolved coverage/order.');
  return groups;
}

export function citationReturnLabel({id, context, reference}) {
  assert(/^reference-\d+$/.test(id) && context && reference, 'Return links need real context and a stable occurrence.');
  return `${context} · citation ${id.slice('reference-'.length)} — ${reference}`;
}

function verifyCorpus(raw, D) {
  assert(sha(raw) === KJV_HASH && D.source_sha256 === KJV_HASH, 'Immutable KJV identity mismatch.');
  assert(D.books.length === 66 && D.books[3] === 'Numbers' && D.chapters[3] === 36,
    'Canonical Scripture identity/count mismatch.');
  const codes = [], expected = {};
  let count = 0;
  // Corpus serialization validation only; this does not parse Scripture references.
  for (const line of new TextDecoder('windows-1252').decode(raw).split(/\r?\n/)) {
    if (!line.trim()) continue;
    const m = line.match(/^(\S+) (\d+):(\d+) (.*)$/);
    assert(m, 'Malformed immutable corpus line.');
    if (!codes.includes(m[1])) codes.push(m[1]);
    const book = D.books[codes.indexOf(m[1])];
    const text = book === 'Revelation' && m[2] === '22' && m[3] === '21'
      ? m[4].replace(/\s*<<THE END\.>>$/, '') : m[4];
    expected[book] ??= {}; expected[book][m[2]] ??= {}; expected[book][m[2]][m[3]] = text;
    count++;
  }
  assert(codes.length === 66 && count === 31102 && same(D.verses, expected), 'Derived KJV differs from immutable corpus.');
  assert(same(D.chapters, D.books.map(b => Object.keys(expected[b]).length)), 'KJV chapter totals differ.');
  return count;
}

function jpegSize(data) {
  assert(data[0] === 0xff && data[1] === 0xd8, 'Accepted painting is not a JPEG.');
  let i = 2;
  while (i < data.length) {
    if (data[i++] !== 0xff) continue;
    let marker = data[i++]; while (marker === 0xff) marker = data[i++];
    if (marker === 0xd9 || marker === 0xda) break;
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) continue;
    const n = data.readUInt16BE(i);
    if ([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf].includes(marker)) {
      return [data.readUInt16BE(i + 5), data.readUInt16BE(i + 3)];
    }
    i += n;
  }
  fail('Cannot read accepted JPEG dimensions.');
}

export async function buildPilot({configPath, bookRoot, sharedRoot, outputDir, metadataPath}) {
  assert([configPath, bookRoot, sharedRoot, outputDir, metadataPath].every(x => typeof x === 'string' && x),
    'Require configPath, bookRoot, sharedRoot, outputDir and metadataPath.');
  bookRoot = path.resolve(bookRoot); sharedRoot = path.resolve(sharedRoot);
  noSymlinks(bookRoot); noSymlinks(sharedRoot); noSymlinks(path.resolve(configPath)); noSymlinks(path.resolve(metadataPath));
  const output = checkOutput(outputDir, [bookRoot, sharedRoot, TOOL_ROOT]);
  const configBytes = fs.readFileSync(configPath), config = json(configBytes);
  assert(config.schema_version === 1 && config.status === 'partial-review-pilot' && config.complete_book === false,
    'Only an explicitly partial review pilot is supported.');
  assert(same(config.book, {name:'Numbers', number:4, canonical_chapter_count:36}) && same(config.chapters, [1,2,3,4]),
    'Assignment must be canonical Numbers/4/36, selected chapters [1,2,3,4].');
  assert(config.input_commits?.shared_content === SHARED_COMMIT && config.input_commits?.Numbers === BOOK_COMMIT,
    'Input commit pins cannot be substituted.');
  assert(same(config.output_files, EXPECTED_FILES), 'Unlisted/private output members are not permitted.');
  assert(config.authority?.path === AUTHORITY_PATH, 'Unexpected authority path.');
  const authorityBytes = readRegular(sharedRoot, AUTHORITY_PATH);
  assert(sha(authorityBytes) === config.authority.sha256, 'Readiness authority identity mismatch.');
  const contract = json(authorityBytes).implementation_contract;
  assert(same(config.inputs, contract.inputs), 'Configuration input pins differ from frozen readiness contract.');
  assert(same(contract.output_files, EXPECTED_FILES), 'Contract output membership mismatch.');
  assert(same(config.visual_fragments, ['source/data/artwork-plan-numbers-01-04.json',
    'source/data/visuals-numbers-01-04.json', 'source/data/artwork-validation-numbers-01-04.json']), 'Visual fragment scope changed.');
  const inputs = [], maps = {};
  for (const [group, records] of Object.entries(config.inputs)) {
    const root = group === 'numbers' ? bookRoot : sharedRoot;
    maps[group] = new Map();
    for (const record of records) {
      const bytes = readRegular(root, record.path);
      assert(bytes.length === record.bytes && sha(bytes) === record.sha256, `Pinned input identity mismatch: ${record.path}`);
      maps[group].set(record.path, bytes);
      inputs.push({group, ...identity(record.path, bytes), content_commit: record.commit});
    }
  }
  const B = maps.numbers, S = maps.shared;
  assert(same(fs.readdirSync(path.join(bookRoot, 'source/numbers-chapters')).sort(), ['01.md','02.md','03.md','04.md']),
    'Unexpected or missing manuscript in isolated Numbers range.');
  const metadataBytes = fs.readFileSync(metadataPath), metadata = json(metadataBytes);
  assert(/^\d{4}-\d{2}-\d{2}$/.test(metadata.build_date || '') && new Date(metadata.build_date).toISOString().slice(0,10) === metadata.build_date,
    'Explicit valid build_date required.');
  assert(/^[a-f0-9]{40}$/.test(metadata.tooling_commit || '') && /^[a-f0-9]{40}$/.test(metadata.tooling_tree || ''),
    'Explicit actual tooling commit/tree required.');
  assert(['local-reviewed-candidate','published-tooling'].includes(metadata.tooling_status), 'Explicit tooling status required.');
  assert(Array.isArray(metadata.unresolved_gates) && metadata.unresolved_gates.every(x => typeof x === 'string'),
    'Explicit unresolved_gates array required; build itself never certifies browser/delivery.');
  assert(git(TOOL_ROOT, ['rev-parse', `${metadata.tooling_commit}^{tree}`]) === metadata.tooling_tree, 'Tooling commit/tree mismatch.');
  const tooling = TOOL_PATHS.map(name => {
    const bytes = readRegular(TOOL_ROOT, name);
    assert(git(TOOL_ROOT, ['rev-parse', `${metadata.tooling_commit}:${name}`]) === git(TOOL_ROOT, ['hash-object', path.join(TOOL_ROOT, name)]),
      `Tooling differs from explicit commit: ${name}`);
    return identity(name, bytes);
  });
  assert(sha(configBytes) === tooling.find(x => x.path === 'source/pilots/numbers-01-04.json').sha256,
    'Selected configuration differs from committed tooling configuration.');
  assert(process.versions.node.startsWith('24.'), 'Use the recorded Node 24 environment.');
  const dependencyRoot = path.resolve(process.env.BSG_PILOT_DEPENDENCY_ROOT || path.join(TOOL_ROOT, 'source/node_modules'));
  const require = createRequire(path.join(dependencyRoot, '__pilot_dependency_resolution__.cjs'));
  for (const dependency of ['marked','playwright']) {
    const installed = path.join(dependencyRoot,dependency);
    assert(fs.existsSync(path.join(installed,'package.json')), `Missing local build dependency: ${dependency}; install the recorded lockfile.`);
    assert(within(fs.realpathSync(installed),fs.realpathSync(require.resolve(dependency))), `Build dependency resolved outside the explicit installation: ${dependency}`);
  }
  const markedPackage = require('marked/package.json');
  const playwrightPackage = require('playwright/package.json');
  assert(markedPackage.version === '17.0.5' && playwrightPackage.version === '1.62.1', 'Install recorded source lockfile dependencies.');
  const {Marked} = await import(pathToFileURL(require.resolve('marked')).href);
  const marked = new Marked({gfm:true, breaks:false});
  const kjvJS = S.get('assets/kjv-data.js').toString('utf8');
  assert(kjvJS.startsWith('window.KJV_DATA=') && /;\s*$/.test(kjvJS), 'Unexpected KJV data wrapper.');
  const D = JSON.parse(kjvJS.slice('window.KJV_DATA='.length).replace(/;\s*$/, ''));
  const totalCorpusVerses = verifyCorpus(S.get('source/data/TEXT-PCE.txt'), D);
  const {createResolver} = await import(pathToFileURL(path.join(sharedRoot, 'source/scripts/scripture.mjs')).href);
  const resolve = createResolver(D);
  const bookNames = [...D.books,'Psalm','Song of Songs'].sort((a,b)=>b.length-a.length).map(n=>n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|');
  const namedBookComma = new RegExp(',\\s*(?=(?:'+bookNames+')\\s+\\d)','gi');
  const detector = referenceDetector(S.get('source/scripts/validate-pilot.mjs').toString('utf8'));
  const research = json(B.get('source/data/research-numbers-01-04.json'));
  const review = json(B.get('source/data/review-numbers-01-04.json'));
  const comparison = json(B.get('source/data/comparison-numbers-01-04.json'));
  const artPlan = json(B.get('source/data/artwork-plan-numbers-01-04.json'));
  const visuals = json(B.get('source/data/visuals-numbers-01-04.json')).visuals;
  const acceptance = json(B.get('source/data/artwork-validation-numbers-01-04.json'));
  const sourceIds = new Set(research.map(s => s.id));
  const findings = review.findings.filter(f => f.status === 'deferred');
  assert(same(findings.map(f => f.finding_id), [6,7,8,9,10,11].map(n => `NUM-REV-${String(n).padStart(3,'0')}`)),
    'Deferred finding inventory changed.');
  assert(acceptance.remaining_visual_acceptance_defects === 0 || same(acceptance.remaining_visual_acceptance_defects, []),
    'Accepted artwork evidence has remaining defects.');
  assert(comparison.source_inventory.filter(s => s.content_reviewed).length === 2
    && comparison.source_inventory.filter(s => !s.content_reviewed).length === 7 && comparison.comparisons.length === 5,
    'Source comparison scope differs.');
  assert(same(config.paintings, [1,2,3,4].map(chapter => ({chapter,path:`assets/paintings/numbers-0${chapter}.jpg`,dimensions:[chapter===4?1671:1672,941]}))),
    'Accepted painting mapping changed.');
  for (const painting of config.paintings) assert(same(jpegSize(B.get(painting.path)), painting.dimensions), 'Accepted painting dimension mismatch.');
  assert(same(config.diagrams, [
    {path:'assets/numbers-camp-and-departure-order.svg', chapter_placements:[2,3]},
    {path:'assets/numbers-levitical-service-and-counts.svg', chapter_placements:[1,3,4]}]), 'Diagram placements changed.');
  for (const v of visuals) {
    const mapping = config.diagrams.find(d => d.path === `assets/${v.filename}`);
    assert(mapping && same(mapping.chapter_placements, v.chapter_placements) && sha(B.get(mapping.path)) === v.sha256,
      'Accepted diagram identity/placement mismatch.');
  }

  const verses = new Map(), citations = [], sourceCitations = [];
  const verseKey = v => `${D.books.indexOf(v.book)+1}-${v.c}-${v.v}`;
  function resolveCitation(reference) {
    // The existing detector recognizes comma-separated named-book citations,
    // whereas the authoritative resolver uses semicolons between named books.
    // Normalize only that separator; all range/chapter/verse parsing is unchanged.
    return resolve(reference.replace(namedBookComma,'; '));
  }
  function addVerses(reference) {
    const rows = resolveCitation(reference);
    for (const row of rows) verses.set(verseKey(row), row);
    return rows;
  }
  const assignedKeys = addVerses('Numbers 1-4').map(verseKey);
  assert(assignedKeys.length === 188, 'Expected all 188 assigned verses.');
  function referenceLink(reference, context) {
    const rows = addVerses(reference), keys = rows.map(verseKey), id = `reference-${citations.length+1}`;
    const passages = groupResolvedPassages(rows, D);
    const citation = {id,reference,context,keys,passages};
    citation.returnLabel = citationReturnLabel(citation);
    citations.push(citation);
    // Preserve the original text, fragment and first destination. Additional
    // phrasing-content controls are siblings, so citations inside paragraphs,
    // headings, table cells and emphasis never acquire nested anchors/blocks.
    const original = `<a class="scripture-link" id="${id}" href="#verse-${keys[0]}" data-reference="${esc(reference)}" data-verse-keys="${keys.join(' ')}" data-passage-count="${passages.length}" data-return-context="${esc(context)}">${esc(reference)}</a>`;
    const choices = passages.length > 1 ? `<span class="passage-navigation" data-navigation="passages" role="group" aria-label="Passages for citation ${citations.length}"><span class="passage-prompt">Passages:</span> ${passages.map((passage, i) => `<a class="passage-link" id="${id}-passage-${i+1}" href="#${passage.target}" data-origin="${id}" data-verse-keys="${passage.keys.join(' ')}">${esc(passage.label)}</a>`).join(' · ')}</span>` : '';
    return original + choices;
  }
  function sourceLink(id, context) {
    assert(sourceIds.has(id), `Unknown source marker: ${id}`);
    const origin = `citation-${sourceCitations.length+1}`;
    sourceCitations.push({id,origin,context});
    return `<a class="source-link" id="${origin}" href="#source-${id}">[source:${id}]</a>`;
  }
  function linkText(text, context, sourceContext = context) {
    text=display(text);
    let result = '', cursor = 0;
    // Protect source markers while passing all reference candidates to the single resolver.
    for (const marker of text.matchAll(/\[source:([^\]]+)\]/g)) {
      result += linkReferences(text.slice(cursor, marker.index), context) + sourceLink(marker[1], sourceContext);
      cursor = marker.index + marker[0].length;
    }
    return result + linkReferences(text.slice(cursor), context);
  }
  function linkReferences(text, context) {
    let result = '', cursor = 0;
    detector.lastIndex = 0;
    for (const m of text.matchAll(detector)) {
      result += esc(text.slice(cursor,m.index)) + referenceLink(m[0],context);
      cursor = m.index + m[0].length;
    }
    return result + esc(text.slice(cursor));
  }
  function listText(items, context) {
    return `<ul>${(Array.isArray(items)?items:[items]).filter(Boolean).map(t => `<li>${linkText(t,context)}</li>`).join('')}</ul>`;
  }
  const decode = s => s.replace(/&#(\d+);|&#x([a-f0-9]+);|&(amp|lt|gt|quot|apos);/gi,
    (_,n,h,word) => n ? String.fromCodePoint(+n) : h ? String.fromCodePoint(parseInt(h,16)) : ({amp:'&',lt:'<',gt:'>',quot:'"',apos:"'"}[word.toLowerCase()]));
  const manuscriptChecks = [];
  function manuscript(chapter) {
    const name = `source/numbers-chapters/0${chapter}.md`, raw = B.get(name).toString('utf8');
    validateManuscriptReferences(raw, {resolve,sourceIds,detector});
    const tokens = marked.lexer(raw);
    marked.walkTokens(tokens, token => assert(!['html','image','link'].includes(token.type), 'Unlisted manuscript HTML/link/image payload is not permitted.'));
    assert(tokens[0].type === 'heading' && tokens[0].depth === 1 && tokens[0].text.startsWith(`Numbers ${chapter}:`), 'Manuscript chapter heading mismatch.');
    const baseline = marked.parser(tokens);
    const responsive = baseline.replace(/<table>([\s\S]*?)<\/table>/g, (_all,body) => {
      const headers=[...body.matchAll(/<th(?:\s[^>]*)?>([\s\S]*?)<\/th>/g)].map(m=>decode(m[1].replace(/<[^>]*>/g,'')));
      let cell=0;
      const labeled=body.replace(/<td(\s[^>]*)?>/g, (_tag,attrs='')=>`<td${attrs} data-label="${esc(headers[cell++%headers.length])}">`);
      return `<table${headers.length>=3?' class="wide-table"':''}>${labeled}</table>`;
    });
    const headingTitles = [...responsive.matchAll(/<h[1-6]>([\s\S]*?)<\/h[1-6]>/g)].map(match => decode(match[1].replace(/<[^>]*>/g, '')));
    let section = 0, context = `Chapter ${chapter}`;
    const html = responsive.split(/(<[^>]*>)/g).map(part => {
      if (part.startsWith('<')) {
        if (/^<h[1-6]>$/.test(part)) {
          context = `Chapter ${chapter} — ${headingTitles[section]}`;
          return part.replace('>',` id="chapter-${chapter}-section-${++section}">`);
        }
        return part;
      }
      return linkText(decode(part), context, `Chapter ${chapter}`);
    }).join('');
    // Rendering changes markup only; every original Markdown text node is retained.
    const textOnly = h => decode(h.replace(/<[^>]*>/g,'')).replace(/\s+/g,' ').trim();
    // Only explicitly marked new navigation annotations are excluded; original
    // source notes, table labels and all citation wording remain in this check.
    const withoutNavigation = html.replace(/<span class="passage-navigation"[^>]*><span class="passage-prompt">Passages:<\/span> [\s\S]*?<\/span>/g, '');
    assert(textOnly(baseline) === textOnly(withoutNavigation), `Manuscript text changed during composition: ${name}`);
    manuscriptChecks.push({path:name,sha256:sha(B.get(name)),rendered_plaintext_sha256:sha(textOnly(baseline)),
      rendered_fragment_sha256:sha(html),headings:section,reading_map:true,study_questions:true,source_notes:true});
    const status = `<aside class="current-status" aria-label="Current status beside preserved source notes"><strong>Current pilot status.</strong> The source notes below are preserved from the earlier manuscript stage. Their pending-art and pending-rendering wording is historical. Four paintings and two diagrams are now accepted; this HTML page has its own separate layout and offline checks. The six editorial questions and fuller teacher comparison remain open.</aside>`;
    return html.replace(/(<h2[^>]*>Source notes<\/h2>)/, `$1${status}`);
  }
  function painting(chapter) {
    const art = artPlan.artworks.find(x => x.chapter === chapter), input = config.paintings[chapter-1];
    assert(art && art.alt_text && art.caption, 'Accepted painting metadata missing.');
    return `<figure class="opening-art chapter-opening"><img src="${input.path}" width="${input.dimensions[0]}" height="${input.dimensions[1]}" alt="${esc(art.alt_text)}"><figcaption>${linkText(art.caption,`Chapter ${chapter} painting`)}</figcaption></figure>`;
  }
  function diagram(v, chapter) {
    const name=`assets/${v.filename}`;
    return `<figure class="pilot-diagram" id="diagram-${chapter}-${v.filename.slice(0,-4)}"><h3>${esc(v.title)}</h3><p class="diagram-help">${`<a class="full-size-diagram" href="${name}">Open the full-size local diagram</a>`}. On narrow screens, pan the diagram below; the full-size view can also be zoomed.</p><div class="diagram-frame" tabindex="0" role="region" aria-label="${esc(v.title)} — horizontally scrollable at narrow widths"><img src="${name}" alt="${esc(v.title+'. '+v.caption)}"></div><figcaption>${linkText(v.caption,`Chapter ${chapter} diagram`)}<p><strong>Scripture basis:</strong> ${v.scripture_basis.map(r=>referenceLink(r,`Chapter ${chapter} diagram`)).join('; ')}.</p>${listText(v.limits,`Chapter ${chapter} diagram limits`)}</figcaption></figure>`;
  }
  const backTop = '<a class="back-to-top" href="#contents">Return to pilot contents</a>';
  const chapterNav = chapter => `<nav class="chapter-navigation" aria-label="Chapter ${chapter} navigation">${chapter>1?`<a href="#chapter-${chapter-1}">Previous: Numbers ${chapter-1}</a>`:''}<a href="#contents">Contents</a>${chapter<4?`<a href="#chapter-${chapter+1}">Next: Numbers ${chapter+1}</a>`:'<a href="#sources">Source appendix</a>'}</nav>`;
  const chapters = [1,2,3,4].map(chapter => `<article class="pilot-chapter" id="chapter-${chapter}"><p class="eyebrow">NUMBERS · CHAPTER ${chapter} OF 36</p>${painting(chapter)}<div class="manuscript" data-chapter="${chapter}">${manuscript(chapter)}</div>${visuals.filter(v=>v.chapter_placements.includes(chapter)).map(v=>diagram(v,chapter)).join('')}${chapterNav(chapter)}</article>`).join('\n');
  const findingTitles = ['22,300 versus 22,000','The firstborn and military counts','Deuel and Reuel','Thirty and twenty-five','The repeated 603,550','Departure ranks and the ark'];
  const findingHTML = `<section id="deferred-findings" class="pilot-section"><p class="eyebrow">QUESTIONS KEPT OPEN</p><h2>Six deferred findings</h2><p>The historical independent review has five resolved and six deferred Numbers findings, with no blocking finding. This reading pilot does not resolve the six below. Historical evidence is retained unchanged; the later source-comparison conclusions are shown separately.</p>${findings.map((f,i)=>{
    const later=comparison.finding_dispositions.find(d=>d.finding_id===f.finding_id);
    return `<article id="finding-${f.finding_id}" class="finding ${f.severity==='major'?'major':''}"><p class="finding-label">${f.finding_id} · ${f.severity} · deferred</p><h3>${findingTitles[i]}</h3><p>${referenceLink(f.reference,f.finding_id)}</p><p><strong>Historical finding:</strong> ${linkText(f.issue,f.finding_id)}</p><p><strong>Later selected-source conclusion:</strong> ${linkText(later.conclusion,f.finding_id)}</p><p>${linkText(later.source_treatment,f.finding_id)}</p><p><strong>Remaining next action:</strong> ${linkText(later.next_action,f.finding_id)}</p><a href="#chapter-${Number(f.path.match(/(\d+)\.md$/)[1])}">Read the related chapter</a></article>`;
  }).join('')}${backTop}</section>`;
  const returnSource = id => `<nav class="source-returns" aria-label="Return from ${id}">${sourceCitations.filter(c=>c.id===id).map((c,i)=>`<a href="#${c.origin}">${esc(c.context)} citation ${i+1}</a>`).join(' · ')}</nav>`;
  function sourceRecord(source) {
    const m=source.source_metadata;
    return `<article class="source-record" id="source-${source.id}"><p class="source-id">${source.id}</p><h3>${esc(source.title)}</h3><p><strong>${esc(source.author)}</strong>${source.ministry?' · '+esc(source.ministry):''}</p><p><strong>Actual medium:</strong> ${linkText(m.medium,source.id)}</p><p><strong>Reviewed scope:</strong> ${linkText(m.range_read,source.id)}</p><h4>Recorded locators</h4>${listText(m.locators,source.id)}<h4>Limits of this source record</h4>${listText(m.limitations,source.id)}<p><strong>Use in the guide:</strong> ${linkText(source.used_for,source.id)}</p>${source.url?`<p><a class="external-citation" href="${esc(source.url)}" rel="noreferrer">Open official source — internet required</a></p>`:'<p class="source-local-note">Local project source record; its evidence and scope are summarized here. The complete parent edition is outside this partial reading folder.</p>'}${returnSource(source.id)}</article>`;
  }
  const sourcesHTML = `<section id="sources" class="pilot-section"><p class="eyebrow">LOCAL PUBLIC SOURCE APPENDIX</p><h2>What was actually compared</h2><div class="source-summary"><p><strong>Two reviewed content sources · seven access-only entries · five comparisons.</strong> Chapters 1 and 4 have no chapter-specific teacher comparison. Chapter 2 has selected Missler camp topics; chapter 3 has selected Breaker priesthood topics. No selection establishes complete chapter, session or series coverage.</p><p>Breaker: English captions at <strong>11:41–14:57</strong>, with selected subranges recorded below. Caption starts are not utterance endpoints; no audio or video was verified. Missler: <em>The Wilderness Wanderings</em>, “The Camp of Israel,” actual HTML text paragraphs <strong>1–5</strong> plus the selected static image. This is a bounded article selection. Missler Sessions 1–2 media and handbook contents remain unaccessed.</p><p>External links below require internet only when you deliberately open them. This pilot loads no external resource. Source-comparison wording about unproduced visuals is historical; the accepted project artwork is shown above, without redistributing the teacher’s private source image.</p></div><h3 class="group-title">Primary Scripture and project precedent</h3>${research.filter(s=>!s.url).map(sourceRecord).join('')}<h3 class="group-title">The two reviewed teaching selections</h3>${research.filter(s=>s.url).map(sourceRecord).join('')}<h3 class="group-title">Seven access-only entries</h3><p>These entries establish discovery or access status only. They are not reviewed teaching content.</p>${comparison.source_inventory.filter(s=>!s.content_reviewed).map(s=>`<article class="source-record access-only" id="source-${s.source_id}"><p class="source-id">${s.source_id} · access only</p><h4>${esc(s.title)}</h4><p>${linkText(s.actual_review_medium,s.source_id)}. ${linkText(s.reviewed_scope,s.source_id)}.</p>${listText(s.unavailable_or_unreviewed,s.source_id)}<a class="external-citation" href="${esc(s.url)}" rel="noreferrer">Open official access page — internet required</a></article>`).join('')}<h3 class="group-title">Five bounded comparisons</h3>${comparison.comparisons.map(c=>`<article class="source-record" id="comparison-${c.comparison_id}"><p class="source-id">${c.comparison_id} · ${esc(c.classification)}</p><h4>${esc(c.assessment)}</h4><p><strong>Selected source claim:</strong> ${linkText(c.teacher_claim,c.comparison_id)}</p><p><strong>Source:</strong> ${c.source_ids.map(id=>`<a href="#source-${id}">${id}</a>`).join('; ')}</p>${listText(c.source_locators,c.comparison_id)}${c.comparison_id==='NUM-COMP-004'?`<p><strong>Expanded local context for the source summary’s Ezekiel 1/10 shorthand:</strong> ${referenceLink('Ezekiel 1; Ezekiel 10',c.comparison_id+' expanded chapter context')}. These whole chapters are included for reading context; the historical bounded comparison remains unchanged.</p>`:''}<p><strong>KJV basis:</strong> ${c.kjv_basis.map(r=>referenceLink(r,c.comparison_id)).join('; ')}</p><p><strong>Guide conclusion:</strong> ${linkText(c.guide_conclusion,c.comparison_id)}</p></article>`).join('')}${backTop}</section>`;
  const title = 'Bible Study Guide — Numbers 1–4';
  const intro = `<header class="pilot-hero" id="pilot-status"><p class="eyebrow">BIBLE STUDY GUIDE · KJV</p><h1>Numbers <span>1–4</span></h1><p class="hero-subtitle">Counted, ordered, and appointed for service.</p><p class="status-badge">Partial HTML review pilot · 4 of 36 chapters</p><p class="hero-description">Read the four complete chapter studies with their accepted paintings, precise diagrams, source notes, and the Scripture cited throughout. Everything needed for reading is included in this folder.</p><div class="pilot-stats"><div><strong>4</strong><span>chapter studies</span></div><div><strong>188</strong><span>assigned KJV verses</span></div><div><strong>6</strong><span>open editorial questions</span></div></div><aside class="important-question"><h2>An unresolved textual question stays visible</h2><p><strong>22,300 versus 22,000 — NUM-REV-006, major/deferred.</strong> The three Levitical family figures total 22,300; the stated total is 22,000. This guide retains every figure and supplies no invented 300-person category. <a href="#finding-NUM-REV-006">Read the finding and its limits</a>.</p></aside></header><nav id="contents" class="pilot-contents" aria-label="Pilot contents"><h2>Read Numbers 1–4</h2><div class="chapter-cards">${[1,2,3,4].map(ch=>`<a href="#chapter-${ch}"><span>CHAPTER ${ch}</span><strong>${esc(B.get(`source/numbers-chapters/0${ch}.md`).toString('utf8').split('\n')[0].replace(/^# Numbers \d+: /,''))}</strong></a>`).join('')}</div><div class="appendix-links"><a href="#deferred-findings">Six deferred findings</a><a href="#sources">Sources and comparison limits</a><a href="#scripture">Local KJV appendix</a><a href="#pilot-credits">Credits and scope</a></div><p class="reading-help">Scripture links open the local appendix. Use your browser’s Back command or the return links beside cited verses to resume reading. All chapters, diagrams, source notes and Scripture work without a connection.</p></nav>`;
  const sortedVerses = [...verses.entries()].sort((a,b)=>{
    const x=a[0].split('-').map(Number),y=b[0].split('-').map(Number);
    return x[0]-y[0] || x[1]-y[1] || x[2]-y[2];
  });
  const citationsByVerse = new Map();
  for (const citation of citations) for (const key of citation.keys) {
    if (!citationsByVerse.has(key)) citationsByVerse.set(key, []);
    citationsByVerse.get(key).push(citation);
  }
  for (const returns of citationsByVerse.values()) {
    assert(new Set(returns.map(c => c.id)).size === returns.length, 'Duplicate citation return destination.');
    assert(new Set(returns.map(c => c.returnLabel)).size === returns.length, 'Indistinguishable citation return labels.');
  }
  const scriptureGroups = [...new Map(sortedVerses.map(([, v]) => {
    const number = D.books.indexOf(v.book) + 1;
    return [`${number}-${v.c}`, {id:`scripture-${number}-${v.c}`, label:`${v.book} ${v.c}`, assigned:number === 4 && v.c <= 4}];
  })).values()];
  assert(scriptureGroups.length === 38, 'Existing Scripture chapter group inventory changed.');
  const scriptureIndex = `<details class="scripture-index" id="scripture-index"><summary>Browse ${scriptureGroups.length} Scripture chapters</summary><nav aria-label="Local Scripture chapter index"><p>Numbers 1–4 are complete assigned chapters. Other groups contain supporting Scripture and may include only the cited ranges.</p><ul>${scriptureGroups.map(group => `<li><a href="#${group.id}" data-scripture-group="${group.id}">${esc(group.label)} <span>${group.assigned ? 'complete assigned chapter' : 'supporting Scripture'}</span></a></li>`).join('')}</ul></nav></details>`;
  let lastGroup='';
  const scriptureHTML=`<section id="scripture" class="pilot-section scripture-appendix"><p class="eyebrow">LOCAL KJV PURE CAMBRIDGE EDITION</p><h2>Scripture for this pilot</h2><p>All <strong>188 assigned verses</strong> and every resolved supporting verse used by the displayed manuscripts, visual notes, findings and source appendix are included: <strong>${verses.size} unique verses</strong>. Text is separate from commentary. Supplied words marked by brackets in the corpus appear in <em>italics</em>; the source bytes remain unchanged. Some supporting chapters are represented only by the cited ranges; verse labels show where gaps occur.</p><p>Each reference includes its complete resolved range. Added passage links let you choose each chapter or separated range without changing the original citation. Every cited verse offers returns labeled with the reading context and a stable citation number. <a href="#contents">Return to reading contents</a>.</p>${scriptureIndex}${sortedVerses.map(([key,v])=>{
    const group=`${v.book} ${v.c}`,head=group!==lastGroup?`<h3 class="scripture-chapter" id="scripture-${D.books.indexOf(v.book)+1}-${v.c}" tabindex="-1">${esc(group)}</h3>`:'';lastGroup=group;
    const returns=citationsByVerse.get(key)||[];
    return `${head}<div class="scripture-verse" id="verse-${key}" data-verse-key="${key}" tabindex="-1"><p><span class="verse-label">${esc(group+':'+v.v)}</span> <span class="verse-text">${esc(v.text).replace(/\[([^\]]+)\]/g,'<em>$1</em>')}</span></p>${returns.length?`<details class="return-links"><summary>Return to citations of this verse (${returns.length})</summary><ul>${returns.map(c=>`<li><a href="#${c.id}">${esc(c.returnLabel)}</a></li>`).join('')}</ul></details>`:''}</div>`;
  }).join('')}${backTop}</section>`;
  const credits=`<section id="pilot-credits" class="pilot-section"><p class="eyebrow">SCOPE AND CREDITS</p><h2>A partial reading pilot</h2><p>This folder contains Numbers chapters 1–4, with original project commentary and accepted artwork. Numbers has 36 chapters. The full 1.3.0 edition, its PDFs and other chapter studies are separate deliverables. This pilot is not a complete book, a new integrated-edition release, or a claim of human theological approval.</p><p>Four original project paintings were generated and independently inspected in the prior visual milestone. Two original deterministic SVGs show exact counts and qualified schematic relationships. Their accepted captions, alt text and bytes are retained. Diagrams do not establish a scale-derived camp shape or one reconstructed ark procession.</p><p>DejaVu fonts are bundled with their <a href="assets/fonts/LICENSE.txt">license</a>. <a href="ASSET-CREDITS.md">Upstream asset credits</a> are retained unchanged as historical parent-edition credits; only this folder’s six visual assets and five fonts are included. <a href="README.txt">Reading instructions</a>, <a href="PILOT-PROVENANCE.json">pilot provenance</a> and <a href="SHA256SUMS.txt">file checksums</a> accompany the page.</p><p class="corpus-identity">Immutable KJV source SHA-256: ${KJV_HASH}</p>${backTop}</section>`;
  const html=`<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self' file:; style-src 'self' file:; font-src 'self' file:; base-uri 'none'; form-action 'none'"><title>${title} · Partial Review Pilot</title><link rel="stylesheet" href="assets/style.css"><link rel="stylesheet" href="assets/pilot.css"></head><body class="numbers-pilot"><a class="skip-link" href="#contents">Skip to reading contents</a><div class="pilot-topbar"><a href="#pilot-status">BIBLE STUDY GUIDE</a><span>NUMBERS 1–4 · REVIEW PILOT</span></div><main class="pilot-main">${intro}${chapters}${findingHTML}${sourcesHTML}${scriptureHTML}${credits}<footer class="pilot-footer">Bible Study Guide · Numbers 1–4 partial review pilot · ${metadata.build_date}<br>Scripture, fonts, diagrams and reading content included locally.</footer></main></body></html>\n`;
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]), idSet=new Set(ids);
  assert(ids.length===idSet.size, 'Duplicate local HTML anchors.');
  for(const m of html.matchAll(/\bhref="#([^"]+)"/g)) assert(idSet.has(m[1]),`Missing local anchor ${m[1]}`);
  assert(!/<script\b|GUIDE_DATA|(?:src|href)="(?:\/|data:|javascript:)/i.test(html), 'Unexpected active/full-guide/runtime payload.');
  for(const m of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const link=m[1];if(link.startsWith('#')||/^https:\/\//.test(link))continue;
    assert(EXPECTED_FILES.includes(link),`Unlisted local resource: ${link}`);
  }
  const observedSharedHead = (()=>{try{return git(sharedRoot,['rev-parse','HEAD']);}catch{return null;}})();
  const observedBookHead = (()=>{try{return git(bookRoot,['rev-parse','HEAD']);}catch{return null;}})();
  if(observedBookHead) assert(observedBookHead===BOOK_COMMIT,'Numbers checkout head differs from the pinned content commit.');
  const provenance={schema_version:1,title,status:'partial-review-pilot',book:config.book,chapters:config.chapters,
    build_date:metadata.build_date,build_timezone:'America/Boise',input_commits:config.input_commits,
    inputs,authority:identity(AUTHORITY_PATH,authorityBytes),tooling:{commit:metadata.tooling_commit,tree:metadata.tooling_tree,
      status:metadata.tooling_status,files:tooling,publication_note:'A later delivery receipt maps this exact payload to actual published tooling; commit metadata siblings are not silently equated.'},
    configuration:identity('source/pilots/numbers-01-04.json',configBytes),explicit_build_metadata:json(metadataBytes),
    runtime:{node:process.version,npm:execFileSync('npm',['--version'],{encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim(),marked:markedPackage.version,playwright:playwrightPackage.version},
    scope:{complete_book:false,integrated_release:false,files:EXPECTED_FILES,assigned_verses:assignedKeys.length,
      supporting_verses:verses.size-assignedKeys.length,unique_verses:verses.size,corpus_verses_verified:totalCorpusVerses,
      reference_occurrences:citations.length,source_markers:sourceCitations.length,manuscript_composition:manuscriptChecks,
      navigation:{revision:1,grouping:'Consecutive same-chapter runs of authoritative resolved rows in citation order.',
        citation_occurrences:citations.length,passage_groups:citations.reduce((n,c)=>n+c.passages.length,0),
        citations_with_passage_choices:citations.filter(c=>c.passages.length>1).length,
        scripture_chapter_groups:scriptureGroups,return_coverage:'Every verse in every resolved citation.',
        original_reference_fragments_retained:true},
      scripture_verse_keys:sortedVerses.map(([key])=>key),reviewed_content_sources:2,access_only_entries:7,comparisons:5,
      historical_deferred_findings:findings.map(f=>({id:f.finding_id,status:f.status,severity:f.severity})),
      accepted_visual_assets:config.paintings.map(p=>p.path).concat(config.diagrams.map(d=>d.path))},
    unresolved_gates:metadata.unresolved_gates,
    limits:['Builder checks are not browser/layout/delivery acceptance.','Historical editorial findings and source-access limits remain open.',
      'No private source material is included. This public pilot is not an independent private backup.']};
  const readme=`BIBLE STUDY GUIDE — NUMBERS 1–4\nPartial offline HTML review pilot · ${metadata.build_date}\n\nOpen Numbers-01-04-Pilot.html in a modern browser. Keep the assets directory beside it.\nExtract the entire ZIP first; do not open only the HTML inside an archive preview.\nOn a phone, use a browser/file app that permits local HTML with adjacent assets.\nAll required reading content, KJV passages, fonts, paintings and diagrams are local.\nExternal teacher citations require internet only when deliberately opened.\nUse the contents, Scripture links and return links, or your browser Back command.\nAdded passage links select each chapter or separated range; the local Scripture\nindex lists the existing 38 chapter groups. Every cited verse has contextual returns.\nThe tall diagrams can be panned at narrow widths and opened locally at full size.\n\nSCOPE\nFour complete studies, selected from the 36 chapters of Numbers; not a complete book.\n188 assigned KJV verses plus ${verses.size-assignedKeys.length} unique supporting verses (${verses.size} total).\nFour accepted paintings and two accepted deterministic SVGs retain exact bytes.\nAll six Numbers deferred findings remain open, especially NUM-REV-006 (22,300 vs 22,000).\nNo invented 300-person category is supplied. Historical manuscript source notes remain\nverbatim, with a separate current-status explanation. Two reviewed teaching sources,\nseven access-only entries and five selected comparisons do not establish full chapter,\nsession, series, audio/video or Missler handbook review. Chapters 1 and 4 have no\nchapter-specific teacher comparison. No PDF or full-guide application is included.\n\nCREDITS\nOriginal Bible Study Guide commentary, four prior accepted generated paintings, and\ntwo original deterministic SVGs. Accepted captions/alt text appear in the HTML.\nASSET-CREDITS.md is the unchanged upstream parent-edition record, not a claim that\nall its historical assets are in this folder. DejaVu fonts retain their bundled license.\n\nVERIFY\nThis folder has exactly nineteen regular files. SHA256SUMS.txt lists the other eighteen.\nThe checksum file and transport ZIP hashes are recorded in separate delivery evidence.\nPILOT-PROVENANCE.json records pinned inputs, exact tooling and build-time gate state.\nThe builder does not certify runtime, rendered layout, extraction or delivery.\nOnly a separate acceptance/delivery receipt bound to these exact bytes can establish\ncompleted gates. Without that receipt, this remains an unaccepted build.\n${metadata.unresolved_gates.length ? "UNMET BUILD-TIME GATES\n" + metadata.unresolved_gates.map(gate => "- " + gate).join("\n") + "\n" : "No acceptance is inferred from an empty build-time gate list.\n"}This is a partial review artifact, not an integrated-edition release.\n`;
  const payload=new Map();
  for(const name of EXPECTED_FILES){
    if(name==='Numbers-01-04-Pilot.html')payload.set(name,Buffer.from(html));
    else if(name==='README.txt')payload.set(name,Buffer.from(readme));
    else if(name==='PILOT-PROVENANCE.json')payload.set(name,Buffer.from(JSON.stringify(provenance,null,2)+'\n'));
    else if(name==='ASSET-CREDITS.md')payload.set(name,S.get('source/ASSET-CREDITS.md'));
    else if(name==='assets/pilot.css')payload.set(name,readRegular(TOOL_ROOT,'source/pilots/pilot.css'));
    else if(name!=='SHA256SUMS.txt')payload.set(name,B.get(name)||S.get(name));
  }
  assert([...payload.values()].every(Buffer.isBuffer),'Missing payload member.');
  payload.set('SHA256SUMS.txt',Buffer.from([...payload].sort(([a],[b])=>a.localeCompare(b,'en')).map(([name,bytes])=>`${sha(bytes)}  ${name}`).join('\n')+'\n'));
  assert(payload.size===19,'Expected exactly nineteen files.');
  // All validation/compilation precedes the first filesystem write. Never delete a destination.
  checkOutput(output,[bookRoot,sharedRoot,TOOL_ROOT]);
  fs.mkdirSync(output,{recursive:true});
  for(const [name,bytes] of payload){const target=path.join(output,name);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,bytes,{flag:'wx',mode:0o644});}
  return {status:'built-not-yet-browser-accepted',output_dir:output,files:[...payload].map(([name,bytes])=>identity(name,bytes)),
    inspected_roots:{shared_checkout_commit:observedSharedHead,numbers_checkout_commit:observedBookHead},
    assigned_verses:188,unique_verses:verses.size,reference_occurrences:citations.length,source_markers:sourceCitations.length,manuscript_composition:manuscriptChecks};
}

if(process.argv[1] && path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  try {
    const options={},allowed=new Set(['config','book-root','shared-root','output-dir','build-metadata']);
    for(let i=2;i<process.argv.length;i+=2){const key=process.argv[i].replace(/^--/,'');assert(process.argv[i].startsWith('--')&&allowed.has(key)&&process.argv[i+1]&&!options[key],`Unknown/missing/duplicate option ${process.argv[i]}`);options[key]=process.argv[i+1];}
    const result=await buildPilot({configPath:options.config,bookRoot:options['book-root'],sharedRoot:options['shared-root'],outputDir:options['output-dir'],metadataPath:options['build-metadata']});
    process.stdout.write(JSON.stringify(result,null,2)+'\n');
  } catch(error) {process.stderr.write(`Pilot build failed: ${error.message}\n`);process.exitCode=1;}
}
