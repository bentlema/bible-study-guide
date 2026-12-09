import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
const require=createRequire(path.join(process.env.QA_RUNTIME_ROOT || process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?.replace(/\/node_modules$/,'') || '/opt/codex/runtimes/codex-primary-runtime/dependencies/node','package.json'));
const {chromium}=require('playwright');

const [rootArg, outputArg] = process.argv.slice(2);
assert(rootArg && outputArg, 'Usage: node capture-samuel-chart.mjs CHECKOUT EXTERNAL_OUTPUT');
const root = path.resolve(rootArg), output = path.resolve(outputArg);
assert(output !== root && !output.startsWith(root + path.sep), 'Evidence must be outside the tested checkout');
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const sha = async filename => hash(await fs.readFile(filename));
assert.equal(git('status', '--porcelain=v1'), '', 'Test an unchanged committed checkout');
await fs.mkdir(output, { recursive: true });
const report = {
  script_author: '/root/reader_qa', execution_operator: process.env.QA_EXECUTION_OPERATOR || '/root/reader_qa', independent_review_status: 'PENDING_SEPARATE_EVIDENCE_AND_SCREENSHOT_REVIEW', status: 'RUNNING', tested_head: git('rev-parse', 'HEAD'),
  tested_tree: git('rev-parse', 'HEAD^{tree}'), qa_script_sha256: await sha(fileURLToPath(import.meta.url)),
  method: `Actual local file in offline ${process.env.QA_BROWSER_PRODUCT || 'Chromium'}; initial and right-edge positions of the unchanged 1 Samuel outline. Right-edge scrolling is set programmatically for reproducible visual capture. Separate reader acceptance exercises actual keyboard panning.`,
  input_sha256: {}, screenshots: [], geometry: [], network_attempts: [], failed_requests: [], script_errors: [], console_errors: [],
  limitations: ['Viewport screenshots only; no physical device, Safari, PDF, new artwork or deferred Visual Bible acceptance.']
};
for (const filename of ['index.html', 'assets/style.css', 'assets/app.js', 'assets/outline-09-1-samuel.svg']) {
  report.input_sha256[filename] = await sha(path.join(root, filename));
}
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

const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROMIUM_PATH || undefined, chromiumSandbox: process.platform === 'darwin', args: process.platform === 'linux' ? ['--no-sandbox', '--disable-dev-shm-usage'] : [] });
report.browser_version = browser.version();
const browserIdentitySession = await browser.newBrowserCDPSession();
report.browser_runtime = await browserIdentitySession.send('Browser.getVersion');
await browserIdentitySession.detach();
report.browser_product = process.env.QA_BROWSER_PRODUCT || report.browser_runtime.product;
report.platform = process.platform;
try {
  for (const viewport of [{ width: 1440, height: 1000 }, { width: 390, height: 844 }]) {
    const context = await browser.newContext({ viewport, offline: true });
    const page = await context.newPage();
    page.on('request', request => { if (/^https?:/.test(request.url())) report.network_attempts.push(request.url()); });
    page.on('requestfailed', request => report.failed_requests.push({ url: request.url(), error: request.failure()?.errorText }));
    page.on('pageerror', error => report.script_errors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') report.console_errors.push(message.text()); });
    await page.goto(pathToFileURL(path.join(root, 'index.html')).href, { waitUntil: 'load' });
    await page.waitForFunction(() => Boolean(window.GUIDE_API));
    assert.equal(await page.evaluate(() => navigator.onLine), false);
    await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
    const chart = page.locator('[id="1-samuel"] .chart-viewport').first();
    await chart.evaluate(element => element.scrollIntoView({ block: 'center' }));
    await chart.locator('img').evaluate(async img => { await img.decode(); await document.fonts.ready; });
    await chart.evaluate(element => element.scrollIntoView({ block: 'center' }));
    const positions = [];
    for (const position of ['initial', 'right']) {
      await chart.evaluate((element, side) => { element.scrollLeft = side === 'initial' ? 0 : element.scrollWidth; }, position);
      const measurement = await chart.evaluate(element => {
        const frame = element.getBoundingClientRect(), img = element.querySelector('img').getBoundingClientRect();
        return { scroll_left: element.scrollLeft, client_width: element.clientWidth, scroll_width: element.scrollWidth, frame_left: frame.left, frame_right: frame.right, image_width: img.width, image_height: img.height, viewport_width: innerWidth };
      });
      assert(measurement.scroll_width > measurement.client_width, 'Enlarged chart permits horizontal panning');
      assert(measurement.frame_left >= -1 && measurement.frame_right <= viewport.width + 1, 'Chart frame remains within viewport');
      if (position === 'initial') assert.equal(measurement.scroll_left, 0);
      else assert(Math.abs(measurement.scroll_left - (measurement.scroll_width - measurement.client_width)) <= 1, 'Right edge is reachable');
      const filename = `1-samuel-chart-${position}-${viewport.width}.png`;
      await settledScreenshot(page,{ path: path.join(output, filename) });
      report.screenshots.push({ filename, viewport, position, sha256: await sha(path.join(output, filename)), bytes: (await fs.stat(path.join(output, filename))).size });
      positions.push({ position, ...measurement });
    }
    report.geometry.push({ viewport, positions });
    await context.close();
  }
  for (const kind of ['network_attempts', 'failed_requests', 'script_errors', 'console_errors']) assert.equal(report[kind].length, 0, kind);
  report.worktree_status_after_tests = git('status', '--porcelain=v1');
  assert.equal(report.worktree_status_after_tests, '');
  report.status = 'PASS';
} catch (error) {
  report.status = 'FAIL'; report.error = error.stack || String(error); throw error;
} finally {
  await browser.close();
  await fs.writeFile(path.join(output, 'samuel-chart-captures.json'), JSON.stringify(report, null, 2) + '\n');
}
console.log(JSON.stringify({ status: report.status, head: report.tested_head, screenshots: report.screenshots.length }));
