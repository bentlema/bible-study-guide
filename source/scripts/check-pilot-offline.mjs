#!/usr/bin/env node
// Focused acceptance for the isolated nineteen-file Numbers reader. No edition assembly.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import {execFileSync} from 'node:child_process';
import {fileURLToPath, pathToFileURL} from 'node:url';

const SCRIPT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const PAYLOAD = [
  'Numbers-01-04-Pilot.html', 'README.txt', 'PILOT-PROVENANCE.json', 'SHA256SUMS.txt', 'ASSET-CREDITS.md',
  'assets/style.css', 'assets/pilot.css',
  ...[1, 2, 3, 4].map(n => `assets/paintings/numbers-0${n}.jpg`),
  'assets/numbers-camp-and-departure-order.svg', 'assets/numbers-levitical-service-and-counts.svg',
  ...['DejaVuSerif.ttf', 'DejaVuSerif-Bold.ttf', 'DejaVuSerif-Italic.ttf', 'DejaVuSans.ttf', 'DejaVuSans-Bold.ttf', 'LICENSE.txt'].map(n => `assets/fonts/${n}`),
].sort();
const VIEWPORTS = [{name: 'desktop', width: 1440, height: 1000}, {name: 'mobile', width: 390, height: 844}];
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const inside = (parent, child) => child === parent || child.startsWith(parent + path.sep);

async function noSymlinks(p) {
  let current = path.parse(path.resolve(p)).root;
  for (const part of path.resolve(p).slice(current.length).split(path.sep)) {
    current = path.join(current, part);
    const stat = await fs.lstat(current).catch(error => {if (error.code !== 'ENOENT') throw error; return null;});
    if (stat?.isSymbolicLink()) throw Error(`Symlink path is not allowed: ${current}`);
  }
}

async function inventory(root) {
  const files = [];
  async function walk(directory, relative = '') {
    for (const name of (await fs.readdir(directory)).sort()) {
      const absolute = path.join(directory, name), rel = relative ? `${relative}/${name}` : name;
      const stat = await fs.lstat(absolute);
      assert.equal(stat.isSymbolicLink(), false, `symlink member: ${rel}`);
      if (stat.isDirectory()) await walk(absolute, rel);
      else {
        assert.ok(stat.isFile(), `non-regular member: ${rel}`);
        files.push({path: rel, bytes: stat.size, sha256: digest(await fs.readFile(absolute))});
      }
    }
  }
  await walk(root);
  return files.sort((a, b) => a.path.localeCompare(b.path, 'en'));
}

function validateChecksums(content, files) {
  const expected = PAYLOAD.filter(name => name !== 'SHA256SUMS.txt').sort();
  const entries = content.trimEnd().split('\n').map(line => {
    const match = line.match(/^([a-f0-9]{64})  ([^\r\n]+)$/);
    assert.ok(match, `invalid checksum line: ${line}`);
    return {sha256: match[1], path: match[2]};
  });
  assert.deepEqual(entries.map(row => row.path).sort(), expected, 'exact eighteen checksum members');
  for (const row of entries) assert.equal(row.sha256, files.find(file => file.path === row.path)?.sha256, `checksum ${row.path}`);
  return entries;
}

async function ensureReportDestination(reportDir, pilotDir, root) {
  await noSymlinks(reportDir);
  assert.ok(!inside(pilotDir, reportDir) && !inside(reportDir, pilotDir), 'report and payload must be separate, nonnested directories');
  const roots = [root];
  try {
    const lines = execFileSync('git', ['-C', root, 'worktree', 'list', '--porcelain'], {encoding: 'utf8'}).split('\n');
    roots.push(...lines.filter(line => line.startsWith('worktree ')).map(line => line.slice(9)));
  } catch { /* An exported tooling snapshot may not contain Git metadata. */ }
  for (const checkout of roots) assert.ok(!inside(path.resolve(checkout), reportDir), `report inside checkout: ${checkout}`);
  const present = await fs.readdir(reportDir).catch(error => {if (error.code !== 'ENOENT') throw error; return null;});
  assert.ok(!present || present.length === 0, 'report directory must be new or empty; prior evidence is preserved');
  await fs.mkdir(reportDir, {recursive: true});
}

async function browserResources(page) {
  return page.evaluate(async () => {
    for (const image of document.images) image.loading = 'eager';
    await Promise.all([...document.images].map(image => image.complete ? null : new Promise(resolve => {
      image.addEventListener('load', resolve, {once: true});
      image.addEventListener('error', resolve, {once: true});
    })));
    await Promise.all(['17px GuideSerif', 'bold 17px GuideSerif', 'italic 17px GuideSerif', '14px GuideSans', 'bold 14px GuideSans'].map(face => document.fonts.load(face)));
    await document.fonts.ready;
    return {
      online: navigator.onLine,
      image_count: document.images.length,
      images: [...document.images].map(image => ({src: image.getAttribute('src'), width: image.naturalWidth, height: image.naturalHeight, complete: image.complete, alt: image.alt})),
      font_faces: [...document.fonts].map(face => ({family: face.family, style: face.style, weight: face.weight, status: face.status})),
      stylesheets: [...document.styleSheets].map(sheet => sheet.href).filter(Boolean),
      script_elements: document.scripts.length,
      guide_runtime: Boolean(window.GUIDE_DATA || window.GUIDE_API || window.KJV_DATA),
    };
  });
}

async function pageStructure(page, pilotDir) {
  const structure = await page.evaluate(() => {
    const ids = [...document.querySelectorAll('[id]')].map(node => node.id);
    return {
      ids,
      links: [...document.querySelectorAll('a[href]')].map(a => ({href: a.getAttribute('href'), text: a.textContent.trim(), ariaLabel: a.getAttribute('aria-label'), external: a.classList.contains('external'), verseKeys: a.dataset.verseKeys})),
      prohibited_elements: document.querySelectorAll('base, script, iframe, embed, object, audio, video, link[rel="preconnect"], link[rel="dns-prefetch"]').length,
      manuscripts: [...document.querySelectorAll('.manuscript')].map(e => ({chapter: e.dataset.chapter, text: e.textContent})),
      nested_anchors: document.querySelectorAll('a a').length,
      navigation: {
        citations: [...document.querySelectorAll('a.scripture-link')].map(a => ({
          id:a.id, reference:a.dataset.reference, text:a.textContent, href:a.getAttribute('href'),
          keys:a.dataset.verseKeys.split(' '), passage_count:Number(a.dataset.passageCount),
          passages:[...document.querySelectorAll(`a.passage-link[data-origin="${a.id}"]`)].map(link => ({id:link.id, href:link.getAttribute('href'), keys:link.dataset.verseKeys.split(' '), label:link.textContent})),
        })),
        index:[...document.querySelectorAll('.scripture-index a[data-scripture-group]')].map(a => ({href:a.getAttribute('href'), text:a.textContent})),
        groups:[...document.querySelectorAll('.scripture-chapter')].map(e => e.id),
        returns:[...document.querySelectorAll('.scripture-verse')].map(e => ({key:e.dataset.verseKey, links:[...e.querySelectorAll('.return-links a')].map(a => ({href:a.getAttribute('href'), text:a.textContent.trim(), accessible:a.getAttribute('aria-label') || a.textContent.trim()}))})),
      },
      title: document.title,
    };
  });
  assert.equal(new Set(structure.ids).size, structure.ids.length, 'all anchors are unique');
  assert.equal(structure.nested_anchors, 0, 'no nested anchors');
  assert.equal(structure.prohibited_elements, 0, 'no app runtime, embedding or network hint');
  assert.match(structure.title, /Numbers\s+1[–-]4/i, 'partial chapter title');
  assert.equal(structure.manuscripts.length, 4, 'four complete manuscript containers');
  assert.deepEqual(structure.manuscripts.map(row => Number(row.chapter)).sort(), [1, 2, 3, 4]);
  for (let chapter = 1; chapter <= 4; chapter++) {
    assert.ok(structure.ids.includes(`chapter-${chapter}`), `chapter ${chapter} anchor`);
    const count = [54, 34, 51, 49][chapter - 1];
    for (let verse = 1; verse <= count; verse++) assert.ok(structure.ids.includes(`verse-4-${chapter}-${verse}`), `assigned verse Numbers ${chapter}:${verse}`);
  }
  for (const id of ['NUM-REV-006', 'NUM-REV-007', 'NUM-REV-008', 'NUM-REV-009', 'NUM-REV-010', 'NUM-REV-011']) {
    assert.ok(await page.getByText(id, {exact: false}).count(), `visible finding ${id}`);
  }
  const external = [], local = [];
  for (const link of structure.links) {
    if (link.verseKeys) {
      const keys = link.verseKeys.startsWith('[') ? JSON.parse(link.verseKeys) : link.verseKeys.split(/[\s,]+/).filter(Boolean);
      for (const key of keys) assert.ok(structure.ids.includes(`verse-${key}`), `supporting range verse ${key}`);
    }
    const resolved = new URL(link.href, pathToFileURL(path.join(pilotDir, PAYLOAD.find(p => p.endsWith('.html')))).href);
    if (['http:', 'https:'].includes(resolved.protocol)) {
      assert.ok(link.external || /external|internet/i.test(`${link.text} ${link.ariaLabel || ''}`), `external citation must be labeled: ${link.href}`);
      external.push(link.href); continue;
    }
    assert.equal(resolved.protocol, 'file:', `unsafe link protocol: ${link.href}`);
    const targetPath = fileURLToPath(resolved);
    assert.ok(inside(pilotDir, targetPath), `local link outside payload: ${link.href}`);
    const relative = path.relative(pilotDir, targetPath).split(path.sep).join('/');
    assert.ok(PAYLOAD.includes(relative), `unlisted local link: ${link.href}`);
    if (resolved.hash && relative.endsWith('.html')) assert.ok(structure.ids.includes(decodeURIComponent(resolved.hash.slice(1))), `missing fragment: ${link.href}`);
    local.push(link.href);
  }
  const navigation = structure.navigation;
  assert.equal(navigation.citations.length, 306, 'original citation occurrence inventory retained');
  for (const citation of navigation.citations) {
    assert.equal(citation.text, citation.reference, 'original citation wording');
    assert.equal(citation.href, '#verse-' + citation.keys[0], 'original first-verse destination retained');
    if (citation.passage_count > 1) {
      assert.equal(citation.passages.length, citation.passage_count, 'all distinct resolved passage choices');
      assert.deepEqual(citation.passages.flatMap(p => p.keys), citation.keys, 'complete passage coverage in citation order');
      for (const passage of citation.passages) assert.equal(passage.href, '#verse-' + passage.keys[0]);
    } else assert.equal(citation.passages.length, 0);
  }
  assert.equal(navigation.groups.length, 38, 'existing chapter-group inventory');
  assert.deepEqual(navigation.index.map(a => a.href), navigation.groups.map(id => '#' + id), 'index reaches exactly the existing 38 groups');
  assert.equal(navigation.index.filter(a => /complete assigned chapter/.test(a.text)).length, 4);
  for (const verse of navigation.returns) {
    const expected = navigation.citations.filter(c => c.keys.includes(verse.key)).map(c => '#' + c.id);
    assert.deepEqual(verse.links.map(a => a.href), expected, `actual citation returns from every verse ${verse.key}`);
    assert.equal(new Set(verse.links.map(a => a.text)).size, verse.links.length, `distinct visible returns ${verse.key}`);
    assert.equal(new Set(verse.links.map(a => a.accessible)).size, verse.links.length, `distinct accessible returns ${verse.key}`);
  }
  return {unique_ids: structure.ids.length, local_links: local.length, external_citations: [...new Set(external)], assigned_verses: 188, manuscript_count: 4,
    navigation:{citation_occurrences:navigation.citations.length,passage_choices:navigation.citations.reduce((n,c) => n+c.passages.length,0),scripture_groups:navigation.groups.length,verse_return_menus:navigation.returns.filter(v => v.links.length).length}};
}

async function geometry(page) {
  return page.evaluate(() => {
    const relevant = [...document.querySelectorAll('main, nav, header, h1, h2, h3, p, table, figure, pre, blockquote, li, td, th, .passage-navigation, .passage-link, .scripture-index, .return-links, summary')];
    const outside = relevant.map(e => ({tag: e.tagName, id: e.id, class: String(e.className), left: e.getBoundingClientRect().left, right: e.getBoundingClientRect().right})).filter(box => box.left < -2 || box.right > innerWidth + 2);
    const clipped = relevant.filter(e => {
      const s = getComputedStyle(e);
      return ((['hidden', 'clip'].includes(s.overflowX) && e.scrollWidth > e.clientWidth + 2) || (['hidden', 'clip'].includes(s.overflowY) && e.scrollHeight > e.clientHeight + 2));
    }).map(e => ({tag: e.tagName, id: e.id, class: String(e.className)}));
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), textOutside = [];
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (!node.textContent.trim() || node.parentElement.closest('.diagram-frame')) continue;
      const range = document.createRange(); range.selectNodeContents(node);
      const bad = [...range.getClientRects()].filter(rect => rect.left < -2 || rect.right > innerWidth + 2);
      if (bad.length) textOutside.push({parent: node.parentElement.tagName, text: node.textContent.trim().slice(0, 180), bounds: bad.map(rect => ({left: rect.left, right: rect.right}))});
    }
    return {viewport_width: innerWidth, document_width: document.documentElement.scrollWidth, horizontal_overflow: document.documentElement.scrollWidth > innerWidth + 2, outside_elements: outside.slice(0, 30), clipped_elements: clipped.slice(0, 30), text_outside_viewport: textOutside.slice(0, 30)};
  });
}

async function capture(page, selector, label, row, reportDir) {
  const locator = page.locator(selector).first();
  assert.ok(await locator.count(), `screenshot target exists: ${selector}`);
  await locator.evaluate(e => e.scrollIntoView({block: 'start', behavior: 'instant'}));
  const filename = `${row.viewport.name}-${label}.png`;
  await page.screenshot({path: path.join(reportDir, filename)});
  const bytes = await fs.readFile(path.join(reportDir, filename));
  row.screenshots.push({path: filename, bytes: bytes.length, sha256: digest(bytes), selector, scope: 'Actual viewport capture; separate visual reviewer required.'});
}

async function clickLocal(page, selector, label, row) {
  const link = page.locator(selector).first();
  assert.ok(await link.count(), `${label} link exists`);
  const href = await link.getAttribute('href');
  assert.ok(href.startsWith('#'), `${label} remains in-page`);
  await link.click();
  assert.equal(new URL(page.url()).hash, href, `${label} navigation`);
  assert.equal(await page.locator(`[id=${JSON.stringify(decodeURIComponent(href.slice(1)))}]`).count(), 1, `${label} target`);
  row.interactions.push({label, href});
  return href;
}

async function keyboardLocal(page, selector, label, row) {
  const link = page.locator(selector).first();
  assert.equal(await link.count(), 1, `${label} keyboard target`);
  await link.focus();
  // Move away and back using actual keyboard input so :focus-visible is tested,
  // rather than accepting a scripted focus that never displays an indicator.
  await page.keyboard.press('Tab');
  await page.keyboard.press('Shift+Tab');
  const focus = await link.evaluate(e => ({active:document.activeElement === e, visible:e.matches(':focus-visible'), outline:getComputedStyle(e).outlineStyle, width:parseFloat(getComputedStyle(e).outlineWidth)}));
  assert.equal(focus.active, true, `${label} keyboard focus returns to link`);
  assert.equal(focus.visible, true, `${label} focus-visible state`);
  assert.ok(focus.outline !== 'none' && focus.width >= 2, `${label} visible focus indicator`);
  const href = await link.getAttribute('href');
  assert.ok(href.startsWith('#'), `${label} local keyboard link`);
  await page.keyboard.press('Enter');
  assert.equal(new URL(page.url()).hash, href, `${label} Enter follows native fragment`);
  const target = page.locator(`[id=${JSON.stringify(href.slice(1))}]`);
  assert.equal(await target.evaluate(e => document.activeElement === e && e.matches(':target')), true, `${label} target receives focus and highlighting`);
  row.interactions.push({label, href, keyboard:true, focus});
  return href;
}

async function checkExpandedGeometry(page, label, row) {
  const measured = await geometry(page);
  assert.equal(measured.horizontal_overflow, false, `${label}: no horizontal page overflow`);
  assert.deepEqual(measured.outside_elements, [], `${label}: controls and reading elements fit`);
  assert.deepEqual(measured.clipped_elements, [], `${label}: no clipped controls or material`);
  assert.deepEqual(measured.text_outside_viewport, [], `${label}: text fits viewport`);
  row.navigation_geometry ??= [];
  row.navigation_geometry.push({label, ...measured});
}

async function exerciseScriptureNavigation(page, row, reportDir) {
  const expected = {
    'reference-14':['4-1-2','4-1-44'], 'reference-80':['46-14-40','46-12-14'],
    'reference-97':['1-49-8','58-7-11'], 'reference-219':['42-3-23','58-4-14','58-7-11','58-9-1','58-10-19'],
    'reference-231':['4-3-22','4-3-28','4-3-34','4-3-39','4-3-46'], 'reference-297':['23-6-1','26-1-1'],
  };
  for (const [origin, keys] of Object.entries(expected)) {
    await capture(page, `#${origin}`, `${origin}-passage-choices`, row, reportDir);
    // Visit all choices, including later/backward passages, before returning to
    // the original citation. The return must describe that precise occurrence.
    for (let i = 0; i < keys.length; i++) {
      const href = await keyboardLocal(page, `#${origin}-passage-${i+1}`, `${origin} passage ${i+1}`, row);
      assert.equal(href, '#verse-' + keys[i]);
    }
    const finalTarget = '#verse-' + keys.at(-1), details = page.locator(`${finalTarget} details.return-links`);
    if (!await details.evaluate(e => e.open)) await details.locator('summary').click();
    await checkExpandedGeometry(page, `${origin} later passage returns`, row);
    await keyboardLocal(page, `${finalTarget} .return-links a[href="#${origin}"]`, `${origin} return after multiple passage visits`, row);
    await page.goBack();
    assert.equal(new URL(page.url()).hash, finalTarget, `${origin} browser Back returns to the last visited passage`);
    row.interactions.push({label:`${origin} browser Back`, href:finalTarget});
  }
  for (const key of ['4-1-1','4-2-1','4-4-1']) {
    const details = page.locator(`#verse-${key} details.return-links`);
    if (!await details.evaluate(e => e.open)) await details.locator('summary').click();
    await capture(page, `#verse-${key} details.return-links`, `expanded-returns-${key}`, row, reportDir);
    await capture(page, `#verse-${key} details.return-links li:last-child`, `expanded-returns-${key}-end`, row, reportDir);
    await checkExpandedGeometry(page, `expanded verse ${key} menu`, row);
  }
  const index = page.locator('#scripture-index');
  if (!await index.evaluate(e => e.open)) {
    const summary = index.locator('summary');
    await summary.focus(); await page.keyboard.press('Enter');
  }
  assert.equal(await index.evaluate(e => e.open), true, 'Scripture index expands with native keyboard interaction');
  await capture(page, '#scripture-index', 'scripture-index-expanded', row, reportDir);
  const groupLinks = await index.locator('a[data-scripture-group]').evaluateAll(links => links.map(a => a.getAttribute('href')));
  assert.equal(groupLinks.length, 38);
  for (const href of groupLinks) await keyboardLocal(page, `#scripture-index a[href="${href}"]`, `index ${href.slice(1)}`, row);
  await checkExpandedGeometry(page, 'expanded Scripture index and returns', row);
}

async function exercise(page, row, reportDir, pilotDir) {
  for (let chapter = 1; chapter <= 4; chapter++) {
    await clickLocal(page, `a[href="#chapter-${chapter}"]`, `chapter ${chapter}`, row);
    await capture(page, `#chapter-${chapter}`, `chapter-${chapter}-opening`, row, reportDir);
  }
  await capture(page, '#pilot-status', 'status', row, reportDir);
  await capture(page, '#deferred-findings', 'findings', row, reportDir);
  await capture(page, '.manuscript[data-chapter="1"] h3', 'prose', row, reportDir);
  await capture(page, '.manuscript[data-chapter="4"] table', 'table', row, reportDir);
  await capture(page, '.manuscript[data-chapter="3"] ol', 'questions', row, reportDir);
  await capture(page, '#sources', 'sources', row, reportDir);
  await capture(page, '#scripture', 'scripture', row, reportDir);
  const referenceLink = page.locator('a.scripture-link').first();
  const referenceId = await referenceLink.getAttribute('id');
  const verseHref = await clickLocal(page, 'a.scripture-link', 'supporting Scripture', row);
  const verse = page.locator(`[id=${JSON.stringify(verseHref.slice(1))}]`);
  const verseDetails = verse.locator('details.return-links');
  if (await verseDetails.count()) await verseDetails.evaluate(e => {e.open = true;});
  const verseReturn = verse.locator(`a[href="#${referenceId}"]`);
  assert.ok(await verseReturn.count(), 'Scripture return links include the actual citation');
  await verseReturn.first().click();
  assert.equal(new URL(page.url()).hash, `#${referenceId}`, 'Scripture return reaches its citation');
  row.interactions.push({label: 'Scripture return to citation', href: `#${referenceId}`});
  await exerciseScriptureNavigation(page, row, reportDir);
  const sourceLinkId = await page.locator('a.source-link').first().getAttribute('id');
  const sourceHref = await clickLocal(page, 'a[href^="#source-NUM-"]', 'public source record', row);
  const source = page.locator(`[id=${JSON.stringify(sourceHref.slice(1))}]`);
  const sourceDetails = source.locator('details.return-links');
  if (await sourceDetails.count()) await sourceDetails.evaluate(e => {e.open = true;});
  const returns = source.locator(`a[href="#${sourceLinkId}"]`);
  assert.ok(await returns.count(), 'return navigation exists');
  const returnHref = await returns.first().getAttribute('href');
  await returns.first().click();
  assert.equal(new URL(page.url()).hash, returnHref, 'return navigation works');
  row.interactions.push({label: 'return navigation', href: returnHref});

  for (const [number, filename] of ['numbers-camp-and-departure-order.svg', 'numbers-levitical-service-and-counts.svg'].entries()) {
    const full = page.locator(`a.full-size-diagram[href="assets/${filename}"]`).first();
    assert.ok(await full.count(), `full-size access for ${filename}`);
    const original = page.url();
    // Native links can deliberately open a new tab; exercise the real element in either case.
    const newPage = page.context().waitForEvent('page', {timeout: 1500}).catch(() => null);
    await full.click();
    const opened = await newPage;
    const diagramPage = opened || page;
    await diagramPage.waitForLoadState('load');
    assert.equal(new URL(diagramPage.url()).protocol, 'file:', 'diagram is local');
    assert.equal(fileURLToPath(new URL(diagramPage.url())), path.join(pilotDir, 'assets', filename));
    assert.equal(await diagramPage.locator('svg').count(), 1, 'full-size SVG document loaded');
    const svg = await diagramPage.locator('svg').evaluate(e => ({width: e.width.baseVal.value, height: e.height.baseVal.value, viewBox: e.getAttribute('viewBox'), text_elements: e.querySelectorAll('text').length}));
    assert.ok(svg.width >= 1500 && svg.height >= 2000, 'accepted SVG dimensions retained');
    assert.ok(svg.text_elements > 50, 'SVG data labels are present');
    const viewportShot = `${row.viewport.name}-diagram-${number + 1}-viewport.png`;
    await diagramPage.screenshot({path: path.join(reportDir, viewportShot)});
    const viewportBytes = await fs.readFile(path.join(reportDir, viewportShot));
    row.screenshots.push({path: viewportShot, bytes: viewportBytes.length, sha256: digest(viewportBytes), scope: 'Native local SVG at the original desktop/mobile viewport; full-size access may require pan or zoom.', viewport: row.viewport});
    // Native SVG documents have no HTML body. With this Chromium/Playwright
    // combination, fullPage capture can stall after font readiness. Render the
    // unchanged SVG at its actual intrinsic bounds and capture that viewport.
    // This still records a real browser render and never substitutes a rasterizer.
    await diagramPage.setViewportSize({width: Math.ceil(svg.width), height: Math.ceil(svg.height)});
    const filenameShot = `${row.viewport.name}-diagram-${number + 1}-full.png`;
    await diagramPage.screenshot({path: path.join(reportDir, filenameShot)});
    const bytes = await fs.readFile(path.join(reportDir, filenameShot));
    row.screenshots.push({path: filenameShot, bytes: bytes.length, sha256: digest(bytes), scope: 'Unchanged native local SVG browser render at its intrinsic width/height viewport; separate from original desktop/mobile viewport capture.', dimensions: svg});
    row.interactions.push({label: 'full-size diagram', href: `assets/${filename}`, dimensions: svg});
    if (opened) await opened.close();
    else {
      await page.setViewportSize({width: row.viewport.width, height: row.viewport.height});
      await page.goto(original, {waitUntil: 'load'});
    }
  }
}

export async function checkPilotOffline({pilotDir, reportDir, executablePath, implementationRoot = process.env.BSG_PILOT_IMPLEMENTATION_ROOT || SCRIPT_ROOT}) {
  assert.ok(pilotDir && reportDir && executablePath, '--pilot-dir, --report-dir and --executable-path are required');
  pilotDir = path.resolve(pilotDir); reportDir = path.resolve(reportDir); implementationRoot = path.resolve(implementationRoot);
  await noSymlinks(pilotDir);
  assert.ok((await fs.stat(pilotDir)).isDirectory(), 'pilot is a directory');
  await ensureReportDestination(reportDir, pilotDir, implementationRoot);
  const report = {schema_version: 1, scope: 'Numbers 1–4 isolated HTML review pilot', status: 'FAIL', method: 'Fresh file:// Chromium contexts; network offline and external requests aborted; static content/resource/anchor checks and actual navigation at desktop/mobile sizes.', executable_path: path.resolve(executablePath), viewports: [], limitations: ['Chromium only; no Safari/Firefox claim.', 'Screenshots and geometry require separate named visual inspection.', 'Existing artwork acceptance is not re-reviewed by this script.']};
  report.checker = {path: 'source/scripts/check-pilot-offline.mjs', sha256: digest(await fs.readFile(fileURLToPath(import.meta.url)))};
  let browser;
  try {
    report.before = await inventory(pilotDir);
    assert.deepEqual(report.before.map(row => row.path).sort(), PAYLOAD, 'exact nineteen regular files');
    report.checksums = validateChecksums(await fs.readFile(path.join(pilotDir, 'SHA256SUMS.txt'), 'utf8'), report.before);
    report.checksum_file_sha256 = report.before.find(row => row.path === 'SHA256SUMS.txt').sha256;
    const dependencyRoot = path.resolve(process.env.BSG_PILOT_DEPENDENCY_ROOT || path.join(implementationRoot, 'source/node_modules'));
    const require = createRequire(path.join(dependencyRoot, '__pilot_dependency_resolution__.cjs'));
    const installed = path.join(dependencyRoot, 'playwright');
    assert.ok((await fs.stat(path.join(installed, 'package.json'))).isFile(), 'Install the recorded Playwright dependency in the explicit dependency root');
    assert.ok(inside(await fs.realpath(installed), await fs.realpath(require.resolve('playwright'))), 'Do not silently substitute a Playwright package outside the explicit installation');
    const {chromium} = require('playwright');
    report.playwright_version = require('playwright/package.json').version;
    assert.equal(report.playwright_version, '1.62.1', 'recorded Playwright dependency');
    report.executable_sha256 = digest(await fs.readFile(executablePath));
    browser = await chromium.launch({headless: true, executablePath, args: ['--no-sandbox', '--disable-dev-shm-usage', '--allow-file-access-from-files']});
    report.browser_version = browser.version();
    for (const viewport of VIEWPORTS) {
      const row = {viewport, status: 'FAIL', interactions: [], screenshots: [], external_requests: [], local_requests: [], failed_requests: [], browser_errors: [], console_errors: []};
      report.viewports.push(row);
      const context = await browser.newContext({viewport: {width: viewport.width, height: viewport.height}, offline: true, deviceScaleFactor: 1, serviceWorkers: 'block'});
      await context.route(/^https?:\/\//, route => route.abort());
      context.on('request', request => {
        if (/^https?:/.test(request.url())) row.external_requests.push(request.url());
        else row.local_requests.push({url: request.url(), type: request.resourceType()});
      });
      context.on('requestfailed', request => row.failed_requests.push({url: request.url(), error: request.failure()?.errorText}));
      context.on('page', page => {
        page.on('pageerror', error => row.browser_errors.push(error.message));
        page.on('console', message => {if (message.type() === 'error') row.console_errors.push(message.text());});
      });
      const page = await context.newPage();
      page.setDefaultTimeout(15000);
      try {
        await page.goto(pathToFileURL(path.join(pilotDir, 'Numbers-01-04-Pilot.html')).href, {waitUntil: 'load', timeout: 60000});
        row.resources = await browserResources(page);
        assert.equal(row.resources.online, false, 'browser networking disabled');
        assert.equal(row.resources.script_elements, 0, 'no browser scripts');
        assert.equal(row.resources.guide_runtime, false, 'no full-guide runtime');
        assert.ok(row.resources.images.every(image => image.complete && image.width > 0 && image.alt.trim()), 'all local images loaded with alt text');
        assert.equal(row.resources.images.length, 9, 'four paintings and five accepted diagram placements');
        for (let chapter = 1; chapter <= 4; chapter++) {
          const image = row.resources.images.find(item => item.src === `assets/paintings/numbers-0${chapter}.jpg`);
          assert.ok(image, `chapter ${chapter} painting`);
          assert.deepEqual([image.width, image.height], [chapter === 4 ? 1671 : 1672, 941], 'accepted dimensions');
        }
        assert.equal(row.resources.font_faces.length, 5, 'five bundled font faces');
        assert.ok(row.resources.font_faces.every(face => face.status === 'loaded'), 'all bundled font faces loaded');
        assert.equal(row.resources.stylesheets.length, 2, 'common and pilot stylesheets load');
        row.structure = await pageStructure(page, pilotDir);
        row.geometry = await geometry(page);
        assert.equal(row.geometry.horizontal_overflow, false, 'no horizontal page overflow');
        assert.deepEqual(row.geometry.outside_elements, [], 'reading elements fit viewport');
        assert.deepEqual(row.geometry.clipped_elements, [], 'no clipped reading material');
        assert.deepEqual(row.geometry.text_outside_viewport, [], 'no unwrapped text outside page viewport');
        await exercise(page, row, reportDir, pilotDir);
        assert.deepEqual(row.external_requests, [], 'zero external runtime requests');
        for (const request of row.local_requests) {
          const url = new URL(request.url);
          assert.equal(url.protocol, 'file:', 'runtime loads use only local files');
          const relative = path.relative(pilotDir, fileURLToPath(url)).split(path.sep).join('/');
          assert.ok(PAYLOAD.includes(relative), `runtime request outside allowed payload: ${request.url}`);
        }
        assert.deepEqual(row.failed_requests, [], 'zero failed local requests');
        assert.deepEqual(row.browser_errors, [], 'zero browser errors');
        assert.deepEqual(row.console_errors, [], 'zero console errors');
        row.status = 'PASS';
      } catch (error) {row.failure = error.stack || error.message; throw error;}
      finally {await context.close();}
    }
    report.after = await inventory(pilotDir);
    assert.deepEqual(report.after, report.before, 'all nineteen payload hashes unchanged after browser checks');
    report.status = 'PASS';
  } catch (error) {report.failure = error.stack || error.message;}
  finally {
    if (browser) await browser.close();
    await fs.writeFile(path.join(reportDir, 'offline-report.json'), JSON.stringify(report, null, 2) + '\n', {flag: 'wx'});
  }
  return report;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const options = {}, keys = {'--pilot-dir': 'pilotDir', '--report-dir': 'reportDir', '--executable-path': 'executablePath'};
  for (let i = 2; i < process.argv.length; i++) {
    if (process.argv[i] === '--help') {
      console.log('Usage: node source/scripts/check-pilot-offline.mjs --pilot-dir NEW-PAYLOAD --report-dir NEW-EVIDENCE --executable-path WORKING-CHROMIUM\nRequires pinned Playwright 1.62.1, optionally in BSG_PILOT_DEPENDENCY_ROOT outside checkouts. Missing browser or any unmet gate fails; no skipped PASS.');
      process.exit(0);
    }
    const key = keys[process.argv[i]];
    if (!key || !process.argv[i + 1] || process.argv[i + 1].startsWith('--') || options[key]) throw Error('Unknown, duplicate or incomplete option: ' + process.argv[i]);
    options[key] = process.argv[++i];
  }
  const report = await checkPilotOffline(options);
  console.log(`${report.status}: ${path.join(options.reportDir, 'offline-report.json')}`);
  if (report.status !== 'PASS') {console.error(report.failure); process.exitCode = 1;}
}
