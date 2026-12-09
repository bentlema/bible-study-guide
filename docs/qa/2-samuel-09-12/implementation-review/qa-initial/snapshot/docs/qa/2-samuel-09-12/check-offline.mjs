#!/usr/bin/env node
// Exercise the actual distributable HTML from file:// in a fresh offline browser.
// Reports and screenshots are new evidence; historical review files are untouched.
import fs from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import {fileURLToPath, pathToFileURL} from 'node:url';

const options = {};
for (let i = 2; i < process.argv.length; i++) {
  const arg = process.argv[i];
  if (arg === '--help') {
    console.log('Usage: node docs/qa/2-samuel-09-12/check-offline.mjs --root DIRECTORY --report-dir DIRECTORY\nRequires source/node_modules/playwright and its Chromium browser (or CHROMIUM_PATH).');
    process.exit(0);
  }
  const key = {'--root': 'root', '--report-dir': 'reportDir'}[arg];
  if (!key || !process.argv[i + 1] || process.argv[i + 1].startsWith('--')) {
    throw Error('Unknown or incomplete option: ' + arg);
  }
  options[key] = path.resolve(process.argv[++i]);
}
assert(options.root && options.reportDir,'--root and an external --report-dir are required');
assert(options.reportDir !== options.root && !options.reportDir.startsWith(options.root+path.sep),'Evidence must be outside tested checkout');
assert.equal(execFileSync('git',['status','--porcelain=v1'],{cwd:options.root,encoding:'utf8'}).trim(),'','Test an unchanged committed checkout');
const {REQUIRED_HTML, EDITION, HTML_REVIEW_BOOKS, getHTMLReviewChapters} = await import(pathToFileURL(path.join(options.root, 'source/scripts/edition-config.mjs')).href);
const require = createRequire(path.join(process.env.QA_RUNTIME_ROOT || path.join(options.root,'source'),'package.json'));
const {chromium} = require('playwright');
const playwrightVersion = require('playwright/package.json').version;
await fs.mkdir(options.reportDir, {recursive: true});

const report = {
  script_author: '/root', execution_operator: process.env.QA_EXECUTION_OPERATOR || '/root', independent_review_status: 'PENDING_SEPARATE_EVIDENCE_AND_SCREENSHOT_REVIEW',
  tested_head:execFileSync('git',['rev-parse','HEAD'],{cwd:options.root,encoding:'utf8'}).trim(),
  tested_tree:execFileSync('git',['rev-parse','HEAD^{tree}'],{cwd:options.root,encoding:'utf8'}).trim(),
  edition: EDITION,
  qa_script_sha256: createHash('sha256').update(await fs.readFile(fileURLToPath(import.meta.url))).digest('hex'),
  extension: 'This separate2 Samuel9–12 checker preserves all31 existing1 Samuel routes, verifies the twelve-study2 Samuel index and exercises new9–12 routes, including both book boundaries.',
  method: 'Fresh browser contexts; file:// documents; browser network offline; actual UI controls; desktop and mobile geometry. Screenshots require separate visual review.',
  playwright_version: playwrightVersion,
  html_inventory: REQUIRED_HTML,
  viewports: [{width: 1440, height: 1000}, {width: 390, height: 844}],
  documents: [],
  limitations: ['Recorded Chromium-engine browser only; no claim of Safari or Firefox verification.', 'Geometry and loaded-resource checks do not replace visual review of screenshots or PDFs.'],
};
report.reading_asset_sha256 = Object.fromEntries(await Promise.all(['assets/app.js', 'assets/style.css', 'assets/guide-data.js', 'assets/kjv-data.js'].map(async file => [file, createHash('sha256').update(await fs.readFile(path.join(options.root, file))).digest('hex')])));
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.CHROMIUM_PATH || undefined,
  chromiumSandbox: process.platform === 'darwin', args: process.platform === 'linux' ? ['--no-sandbox', '--disable-dev-shm-usage'] : [],
});
report.browser_version = browser.version();
const browserIdentitySession = await browser.newBrowserCDPSession();
report.browser_runtime = await browserIdentitySession.send('Browser.getVersion');
await browserIdentitySession.detach();
report.browser_product = process.env.QA_BROWSER_PRODUCT || report.browser_runtime.product;
report.platform = process.platform;

async function settledScreenshot(page, options) {
  const settlement = await page.evaluate(async () => {
    await document.fonts.ready;
    const visible = [...document.images].filter(img => { const r=img.getBoundingClientRect(); return r.bottom >= 0 && r.top <= innerHeight && r.right >= 0 && r.left <= innerWidth; });
    for (const image of visible) await image.decode();
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
    return {scroll_x:scrollX,scroll_y:scrollY,viewport:{width:innerWidth,height:innerHeight},images:visible.map(img=>({src:img.getAttribute('src'),complete:img.complete,natural_width:img.naturalWidth,natural_height:img.naturalHeight})),font_status:document.fonts.status};
  });
  assert.equal(settlement.font_status,'loaded','Fonts settled before capture');
  assert.ok(settlement.images.every(image=>image.complete && image.natural_width>0),'Visible images decoded before capture');
  await page.screenshot(options);
  report.capture_settlements ??= [];
  report.capture_settlements.push({filename:path.basename(options.path),...settlement});
}

async function resources(page) {
  return page.evaluate(async () => {
    for (const image of document.images) image.loading = 'eager';
    await Promise.all([...document.images].map(image => image.complete ? null : new Promise(resolve => {
      image.addEventListener('load', resolve, {once: true});
      image.addEventListener('error', resolve, {once: true});
    })));
    // Explicitly load every bundled face, including those not used near the viewport.
    await Promise.all(['17px GuideSerif', 'bold 17px GuideSerif', 'italic 17px GuideSerif', '14px GuideSans', 'bold 14px GuideSans'].map(face => document.fonts.load(face)));
    await document.fonts.ready;
    return {
      online: navigator.onLine,
      image_count: document.images.length,
      missing_images: [...document.images].filter(image => !image.complete || !image.naturalWidth).map(image => image.getAttribute('src')),
      font_faces: [...document.fonts].map(face => ({family: face.family, style: face.style, weight: face.weight, status: face.status})),
      loaded_stylesheets: [...document.styleSheets].map(sheet => sheet.href).filter(Boolean),
    };
  });
}

async function geometry(page) {
  return page.evaluate(() => ({
    viewport_width: innerWidth,
    document_width: document.documentElement.scrollWidth,
    horizontal_overflow: document.documentElement.scrollWidth > innerWidth + 2,
    overflowing_elements: [...document.querySelectorAll('main, h1, h2, table, figure, pre, p > code, .reference-reader, .register-controls, .chapter-navigation')].map(element => ({
      tag: element.tagName.toLowerCase(), id: element.id, class: element.className,
      left: Math.round(element.getBoundingClientRect().left), right: Math.round(element.getBoundingClientRect().right),
    })).filter(box => box.left < -2 || box.right > innerWidth + 2).slice(0, 30),
  }));
}

async function checkReviewChapters(page, row) {
  // Numbered Bible books have valid HTML ids that are not bare CSS identifiers.
  const fragment = href => page.locator('[id=' + JSON.stringify(href.slice(1)) + ']');
  for (const book of HTML_REVIEW_BOOKS) {
    const bookLink = page.locator('#contents .toc-grid a').filter({has:page.getByText(book, {exact:true})});
    await bookLink.click();
    const overview = fragment(await bookLink.getAttribute('href'));
    const jump = overview.getByRole('link', {name:/^Browse (?:all )?\d+ chapter studies$/});
    await jump.click();
    const chapterIndex = fragment(await jump.getAttribute('href'));
    const choices = chapterIndex.locator('.chapter-toc a');
    const count = await page.evaluate(book => window.KJV_DATA.chapters[window.KJV_DATA.books.indexOf(book)], book);
    const selected = getHTMLReviewChapters(book,count);
    assert.equal(await choices.count(), selected.length);
    const targets = await choices.evaluateAll(links => links.map(link => {
      const study = document.getElementById(decodeURIComponent(link.hash.slice(1)));
      return [study?.dataset.studyBook, Number(study?.dataset.chapter), Boolean(study?.querySelector('table')), Boolean(study?.querySelector('ol'))];
    }));
    assert.deepEqual(targets, selected.map(chapter => [book, chapter, true, true]));
    const navigation = await choices.evaluateAll(links => links.map(link => {
      const study = document.getElementById(decodeURIComponent(link.hash.slice(1)));
      return [...study.querySelectorAll('.chapter-navigation a')].map(anchor => anchor.hash);
    }));
    const slug = book.toLowerCase().replace(/[^a-z0-9]+/g,'-');
    assert.deepEqual(navigation, selected.map((chapter,index) => [
      ...(index?[`#${slug}-chapter-${selected[index-1]}`]:(book==='2 Samuel'&&chapter===1?['#1-samuel-chapter-31']:[])), `#${slug}-chapter-index`,
      ...(index<selected.length-1?[`#${slug}-chapter-${selected[index+1]}`]:(book==='1 Samuel'&&chapter===31&&HTML_REVIEW_BOOKS.includes('2 Samuel')?['#2-samuel-chapter-1']:[])),
    ]));
    // Exercise every study in a short available range and the last of a full book.
    const chapters = book === '2 Samuel' ? selected.filter(chapter=>chapter>=9&&chapter<=12) : book === '1 Samuel' || selected.length <= 4 ? selected : [selected.at(-1)];
    for (const chapter of chapters) {
      const choice = choices.nth(selected.indexOf(chapter));
      await choice.click();
      const study = fragment(await choice.getAttribute('href'));
      assert.equal(await study.locator('h2').first().innerText(), (await choice.innerText()).replace(/^\d+\s*/,book+' '+chapter+': '));
      assert.ok(await study.getByRole('heading', {name:'Study questions', exact:true}).count());
      await study.locator('.chapter-read-link a').click();
      assert.equal(await page.locator('#verse-dialog-title').innerText(), book+' '+chapter);
      const verses = await page.evaluate(({book,chapter}) => Object.keys(window.KJV_DATA.verses[book][chapter]).length,{book,chapter});
      assert.equal(await page.locator('#verse-dialog-body .reference-line').count(),verses);
      await page.locator('.dialog-close').click();
      await study.getByRole('link',{name:'Chapter index',exact:true}).click();
      assert.equal(new URL(page.url()).hash, await jump.getAttribute('href'));
    }
    if(selected.length<count){
      await page.locator('#bible-book').selectOption(book);
      assert.deepEqual(await page.locator('#bible-chapter option').evaluateAll(options=>options.map(option=>Number(option.value))),
        Array.from({length:count},(_,index)=>index+1));
      const unreviewed=Array.from({length:count},(_,index)=>index+1).filter(chapter=>!selected.includes(chapter));
      for(const chapter of new Set([unreviewed[0],unreviewed.at(-1)])){
        await page.locator('#bible-chapter').selectOption(String(chapter));
        await page.locator('#read-chapter').click();
        const verses=await page.evaluate(({book,chapter})=>Object.keys(window.KJV_DATA.verses[book][chapter]).length,{book,chapter});
        assert.equal(await page.locator('#reference-result .reference-line').count(),verses,'KJV chapter outside the study range remains complete');
      }
    }
    row.reviewed_books??=[];
    row.reviewed_books.push({book,canonical_chapters:count,available_studies:selected,exercised_studies:chapters,viewport_width:page.viewportSize().width});
  }
  row.checks.push('Contents → book → every registered study target; bounded previous/next links, short available ranges and final studies of larger books, questions, KJV text and return; all KJV chapter options in partial books at '+page.viewportSize().width+'px');
}

async function checkChartScale(page) {
  const images = page.locator('img[src$=".svg"]');
  // Measure SVGs at the original size using their real viewBoxes. naturalWidth
  // and naturalHeight are integer fallback dimensions for viewBox-only images.
  const referenceStyle = await page.addStyleTag({content:
    '.diagram .chart-viewport img{width:100cqw!important;max-height:900px!important}' +
    '.atlas-sheet .chart-viewport img{max-height:none!important}'});
  const original = await images.evaluateAll(nodes => nodes.map(image => {
    const {width,height} = image.getBoundingClientRect();
    return {width,height};
  }));
  await referenceStyle.evaluate(style => style.remove());
  const charts = await images.evaluateAll((nodes, baseline) => nodes.map((image,index) => {
    const figure = image.closest('figure.diagram');
    const frame = image.closest('.chart-viewport');
    if (!frame || !figure) return {src:image.src, missingFrame:true};
    const rect = frame.getBoundingClientRect();
    const rendered = image.getBoundingClientRect();
    frame.scrollLeft = frame.scrollWidth;
    const canReachEnd = Math.abs(frame.scrollLeft + frame.clientWidth - frame.scrollWidth) <= 1;
    frame.scrollLeft = 0;
    return {src:image.getAttribute('src'), widthError:Math.abs(rendered.width - 1.3 * baseline[index].width),
      heightError:Math.abs(rendered.height - 1.3 * baseline[index].height), canReachEnd, focusable:frame.tabIndex === 0,
      withinPage:rect.left >= 0 && rect.right <= innerWidth + 1};
  }), original);
  for (const chart of charts) {
    assert.ok(!chart.missingFrame && chart.widthError < 1 && chart.heightError < 1 &&
      chart.canReachEnd && chart.focusable && chart.withinPage, 'chart scale or panning: '+JSON.stringify(chart));
  }
  return charts.length;
}

async function interactions(page, row) {
  assert.equal(await page.evaluate(() => Boolean(window.GUIDE_API)), true, 'reader API initializes');
  const nav = await page.locator('#book-nav a').evaluateAll(links => links.map(link => ({name: link.dataset.name, href: link.getAttribute('href')})));
  assert.ok(nav.length, 'book navigation exists');
  const query = nav.at(-1).name;
  await page.locator('#book-search').fill(query);
  assert.equal(await page.locator('#book-nav a:not([hidden])').count(), nav.filter(item => item.name.includes(query)).length, 'book search matches navigation');
  await page.locator('#book-search').fill('no-such-book-offline-check');
  assert.equal(await page.locator('#book-nav a:not([hidden])').count(), 0, 'book search empty result');
  await page.locator('#book-search').fill('');
  await page.locator('#book-nav a').first().click();
  assert.equal(new URL(page.url()).hash, nav[0].href, 'navigation changes local fragment');
  assert.equal(await page.locator(nav[0].href).count(), 1, 'navigation target exists');
  await settledScreenshot(page,{path: path.join(options.reportDir, row.stem + '-reading-desktop.png')});
  row.checks.push('book navigation and search');

  await page.locator('#reference-input').fill('Genesis 1:1-3');
  await page.locator('#reference-form button').click();
  assert.equal(await page.locator('#reference-result .reference-line').count(), 3, 'reference range renders');
  assert.match(await page.locator('#reference-result').innerText(), /In the beginning God created the heaven and the earth\./);
  await page.locator('#reference-input').fill('Genesis 1:32');
  await page.locator('#reference-form button').click();
  assert.match(await page.locator('#reference-result .error-note').innerText(), /Verse range not found/);
  await page.locator('#bible-book').selectOption('Revelation');
  assert.equal(await page.locator('#bible-chapter option').count(), 22, 'chapter count updates');
  await page.locator('#bible-chapter').selectOption('22');
  await page.locator('#read-chapter').click();
  assert.equal(await page.locator('#reference-result .reference-line').count(), 21, 'last chapter renders completely');
  assert.match(await page.locator('#reference-result').innerText(), /The grace of our Lord Jesus Christ be with you all\. Amen\./);
  row.checks.push('offline Scripture ranges, invalid-range message, chapter selector, final canonical chapter');

  const ref = page.locator('a[data-ref]').first();
  const reference = await ref.getAttribute('data-ref');
  const expectedVerses = await page.evaluate(value => window.GUIDE_API.resolve(value).length, reference);
  await ref.click();
  assert.equal(await page.locator('#verse-dialog').evaluate(dialog => dialog.open), true, 'Scripture modal opens');
  assert.equal(await page.locator('#verse-dialog-title').innerText(), reference);
  assert.equal(await page.locator('#verse-dialog-body .reference-line').count(), expectedVerses);
  await settledScreenshot(page,{path: path.join(options.reportDir, row.stem + '-scripture-desktop.png')});
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('#verse-dialog').evaluate(dialog => dialog.open), false, 'Escape closes Scripture modal');
  await ref.click();
  await page.locator('.dialog-close').click();
  assert.equal(await page.locator('#verse-dialog').evaluate(dialog => dialog.open), false, 'close button closes Scripture modal');
  row.checks.push('Scripture modal content and keyboard/button dismissal');

  const entries = await page.locator('.prophecy-entry').evaluateAll(elements => elements.map(element => ({book: element.dataset.book, search: element.dataset.search})));
  assert.ok(entries.length, 'passage register has entries');
  const book = entries[0].book;
  await page.locator('#register-book').selectOption(book);
  assert.equal(await page.locator('.prophecy-entry:not([hidden])').count(), entries.filter(entry => entry.book === book).length, 'register book filter');
  await page.locator('#register-search').fill('covenant');
  assert.equal(await page.locator('.prophecy-entry:not([hidden])').count(), entries.filter(entry => entry.book === book && entry.search.includes('covenant')).length, 'combined register filters');
  await page.locator('#register-search').fill('no-such-register-term-offline-check');
  assert.equal(await page.locator('.prophecy-entry:not([hidden])').count(), 0, 'empty register search');
  assert.equal(await page.locator('.register-group:not([hidden])').count(), 0, 'empty register groups hide');
  await page.locator('#register-clear').click();
  assert.equal(await page.locator('.prophecy-entry:not([hidden])').count(), entries.length, 'clear restores all register entries');
  assert.equal(await page.locator('#register-count').innerText(), `${entries.length} of ${entries.length} entries`);
  row.register_entries = entries.length;
  row.checks.push('passage-register combined filters, no-result state, clear and count');

  const checkbox = page.locator('.read-check').first();
  const readingBook = await checkbox.getAttribute('data-book');
  await checkbox.check();
  await page.reload({waitUntil: 'load'});
  await page.waitForFunction(() => Boolean(window.GUIDE_API));
  await page.addStyleTag({content: 'html{scroll-behavior:auto!important}'});
  assert.equal(await page.locator('.read-check').first().isChecked(), true, 'reading progress survives reload');
  const downloadEvent = page.waitForEvent('download');
  await page.locator('#export-progress').click();
  const download = await downloadEvent;
  const exported = JSON.parse(await fs.readFile(await download.path(), 'utf8'));
  assert.equal(exported.read[readingBook], true, 'export includes reading progress');
  await page.locator('#import-progress').setInputFiles({name: 'offline-check-progress.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({read: {Revelation: true}}))});
  await page.waitForFunction(() => document.querySelector('.read-check[data-book="Revelation"]').checked && document.querySelector('#progress-label').textContent === '1 of 66 read');
  assert.equal(await page.locator('.read-check[data-book="Revelation"]').isChecked(), true, 'import restores selected book');
  assert.equal(await page.locator('.read-check:checked').count(), 1, 'import replaces reading progress');
  row.checks.push('local reading-progress persistence and JSON export/import');

  await page.setViewportSize(report.viewports[1]);
  await page.locator('a[data-ref]').first().click();
  const modalBox = await page.locator('#verse-dialog').boundingBox();
  assert.ok(modalBox.x >= 0 && modalBox.x + modalBox.width <= report.viewports[1].width + 1, 'mobile Scripture panel fits viewport');
  await settledScreenshot(page,{path: path.join(options.reportDir, row.stem + '-scripture-mobile.png')});
  await page.locator('.dialog-close').click();
  row.checks.push('mobile Scripture modal fits viewport');
  await page.locator('#book-nav a').first().click();
  await settledScreenshot(page,{path: path.join(options.reportDir, row.stem + '-reading-mobile.png')});
}

try {
  for (const file of REQUIRED_HTML) {
    const row = {file, stem: file.replace(/\.html$/, ''), sha256: createHash('sha256').update(await fs.readFile(path.join(options.root, file))).digest('hex'), checks: [], errors: [], network_attempts: [], failed_requests: [], console_errors: []};
    report.documents.push(row);
    const context = await browser.newContext({viewport: report.viewports[0], offline: true, acceptDownloads: true});
    const page = await context.newPage();
    page.setDefaultTimeout(30000);
    page.on('pageerror', error => row.errors.push(error.message));
    page.on('console', message => {if (message.type() === 'error') row.console_errors.push(message.text());});
    page.on('request', request => {if (/^https?:/.test(request.url())) row.network_attempts.push(request.url());});
    page.on('requestfailed', request => row.failed_requests.push({url: request.url(), error: request.failure()?.errorText}));
    try {
      await page.goto(pathToFileURL(path.join(options.root, file)).href, {waitUntil: 'load', timeout: 60000});
      row.resources = await resources(page);
      assert.equal(row.resources.online, false, 'browser is offline');
      assert.deepEqual(row.resources.missing_images, [], 'all local images loaded');
      assert.equal(row.resources.font_faces.length, 5, 'five bundled font faces declared');
      assert.ok(row.resources.font_faces.every(face => face.status === 'loaded'), 'all bundled font faces loaded');
      row.checks.push('file:// loading with network offline, all local images and five bundled fonts');
      // Motion does not affect layout; disabling smooth scrolling makes captures stable.
      await page.addStyleTag({content: 'html{scroll-behavior:auto!important}'});
      if (file === 'index.html') await checkReviewChapters(page, row);
      row.desktop_chart_count = await checkChartScale(page);
      row.desktop = await geometry(page);
      await settledScreenshot(page,{path: path.join(options.reportDir, row.stem + '-desktop.png')});
      if (await page.locator('#reference-form').count()) await interactions(page, row);
      await page.setViewportSize(report.viewports[1]);
      if (file === 'index.html') await checkReviewChapters(page, row);
      if (await page.locator('pre').count()) {
        await page.locator('pre').first().scrollIntoViewIfNeeded();
        await settledScreenshot(page,{path: path.join(options.reportDir, row.stem + '-commands-mobile.png')});
      }
      await page.evaluate(() => scrollTo(0, 0));
      row.mobile_chart_count = await checkChartScale(page);
      row.mobile = await geometry(page);
      await settledScreenshot(page,{path: path.join(options.reportDir, row.stem + '-mobile.png')});
      assert.equal(row.desktop.horizontal_overflow, false, 'desktop document fits viewport');
      assert.equal(row.mobile.horizontal_overflow, false, 'mobile document fits viewport');
      row.checks.push('desktop and mobile document widths fit viewport');
      assert.deepEqual(row.network_attempts, [], 'no network dependency attempted');
      assert.deepEqual(row.failed_requests, [], 'no failed local resources');
      assert.deepEqual(row.console_errors, [], 'no console errors');
      assert.deepEqual(row.errors, [], 'no script exceptions');
      row.status = 'PASS';
    } catch (error) {
      row.errors.push(error.message);
      row.status = 'FAIL';
      await settledScreenshot(page,{path: path.join(options.reportDir, row.stem + '-failure.png')}).catch(() => {});
    } finally {
      await context.close();
    }
    console.log(`${row.status}: ${file} (${row.checks.length} checks)`);
  }
} finally {
  await browser.close();
  report.worktree_status_after_tests=execFileSync('git',['status','--porcelain=v1'],{cwd:options.root,encoding:'utf8'}).trim();
  assert.equal(report.worktree_status_after_tests,'','Checkout must remain unchanged');
  report.status = report.documents.length === REQUIRED_HTML.length && report.documents.every(row => row.status === 'PASS') ? 'PASS' : 'FAIL';
  await fs.writeFile(path.join(options.reportDir, 'offline-report.json'), JSON.stringify(report, null, 2) + '\n');
}
console.log(`${report.status}: ${path.join(options.reportDir, 'offline-report.json')}`);
if (report.status !== 'PASS') process.exitCode = 1;
