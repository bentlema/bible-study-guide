#!/usr/bin/env node
// New 2 Samuel 9–12 derivative; all historical harnesses remain unchanged. Independent bounded-reader QA. Inputs are actual generated files; no build mutations.
import fs from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {createHash} from 'node:crypto';
import {fileURLToPath, pathToFileURL} from 'node:url';

const [root, baseline, output] = process.argv.slice(2).map(value => path.resolve(value));
if (!root || !baseline || !output) throw Error('Usage: node verify-samuel-reader.mjs ROOT BASELINE OUTPUT');
assert(output !== root && !output.startsWith(root + path.sep), 'Evidence must be outside tested checkout');
assert.equal(execFileSync('git',['status','--porcelain=v1'],{cwd:root,encoding:'utf8'}).trim(),'','Test an unchanged committed checkout');
const require = createRequire(path.join(process.env.QA_RUNTIME_ROOT || path.join(root,'source'),'package.json'));
const {chromium} = require('playwright');
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const sha = async (location, file) => hash(await fs.readFile(path.join(location,file)));
const selected = Array.from({length:12}, (_,index) => index+1);
const newRange = [9,10,11,12];
const canonical = Array.from({length:24}, (_,index) => index+1);
await fs.mkdir(output,{recursive:true});
const report = {
  status:'RUNNING', script_author: '/root', execution_operator: process.env.QA_EXECUTION_OPERATOR || '/root', independent_review_status: 'PENDING_SEPARATE_EVIDENCE_AND_SCREENSHOT_REVIEW',
  scope:'2 Samuel 9–12 study/KJV/index routes, both twelve-study indexes, 8↔9 boundary and sequential navigation stopping at12; preserved1–8 source and both1 Samuel31↔2 Samuel1 clicks; all24 canonical chapters/695verses, counts, keyboard chart panning and unchanged print sizes.',
  method:`Actual local file with offline ${process.env.QA_BROWSER_PRODUCT || 'Chromium'} contexts at desktop 1440×1000 and mobile 390×844; UI clicks and exact rendered verse text comparison.`,
  qa_script_sha256:hash(await fs.readFile(fileURLToPath(import.meta.url))),
  playwright_version:require('playwright/package.json').version,
  tested_head:execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim(), tested_tree:execFileSync('git',['rev-parse','HEAD^{tree}'],{cwd:root,encoding:'utf8'}).trim(), worktree_status:execFileSync('git',['status','--porcelain=v1'],{cwd:root,encoding:'utf8'}).trim(), input_sha256:{}, preserved_files:[], screenshots:[], viewports:[], print_comparisons:[],
  network_attempts:[], failed_requests:[], script_errors:[], console_errors:[],
  limitations:['Recorded Chromium-engine browser viewports only; no physical-device, Safari or Firefox claim.','Print-media dimensions only; no new PDF produced.','Direct image inspection by the named assistant reviewer is recorded separately.','This scope does not accept the deferred Numbers navigation candidate or review theological claims.']
};
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH || undefined,chromiumSandbox:process.platform==='darwin',args:process.platform==='linux'?['--no-sandbox','--disable-dev-shm-usage']:[]});
report.browser_version=browser.version();
const browserIdentitySession = await browser.newBrowserCDPSession();
report.browser_runtime = await browserIdentitySession.send('Browser.getVersion');
await browserIdentitySession.detach();
report.browser_product = process.env.QA_BROWSER_PRODUCT || report.browser_runtime.product;
report.platform = process.platform;

function watch(page){
  page.on('request',request=>{if(/^https?:/.test(request.url()))report.network_attempts.push(request.url());});
  page.on('requestfailed',request=>report.failed_requests.push({url:request.url(),error:request.failure()?.errorText}));
  page.on('pageerror',error=>report.script_errors.push(error.message));
  page.on('console',message=>{if(message.type()==='error')report.console_errors.push(message.text());});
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

async function capture(page,name,viewport){
  const filename=`${name}-${viewport.width}.png`;
  await settledScreenshot(page,{path:path.join(output,filename)});
  report.screenshots.push({filename,viewport,sha256:await sha(output,filename)});
}

async function verseRows(page,selector){
  return page.locator(selector+' .reference-line').evaluateAll(lines=>lines.map(line=>{
    const clone=line.cloneNode(true),verse=Number(clone.querySelector('sup').textContent);
    clone.querySelector('sup').remove();
    return {verse,text:clone.textContent};
  }));
}

async function expectedVerses(page,chapter){
  return page.evaluate(chapter=>Object.entries(window.KJV_DATA.verses['2 Samuel'][chapter]).map(([verse,text])=>({verse:Number(verse),text:text.replace(/\[([^\]]+)\]/g,'$1')})),chapter);
}

try {
  const bound=['index.html','manifest.json','docs/CHAPTER-STUDIES.md','source/data/edition-config.json','source/data/books.json','source/data/reading-plan.json','assets/guide-data.js','assets/app.js','assets/style.css','assets/kjv-data.js','source/scripts/chart-figure.mjs'];
  for(const file of bound)report.input_sha256[file]=await sha(root,file);
  // Earlier reviewed source and the Scripture/chart implementations remain byte-identical.
  const preserved=['source/data/TEXT-PCE.txt','assets/kjv-data.js','source/scripts/chart-figure.mjs','assets/style.css',
    ...Array.from({length:31},(_,index)=>`source/1-samuel-chapters/${String(index+1).padStart(2,'0')}.md`),
    ...Array.from({length:8},(_,index)=>`source/2-samuel-chapters/${String(index+1).padStart(2,'0')}.md`)];
  for(const file of preserved){
    const before=await sha(baseline,file),after=await sha(root,file);
    assert.equal(after,before,'Preserved file changed: '+file);
    report.preserved_files.push({file,sha256:after,result:'PASS'});
  }
  assert.equal(await sha(root,'source/data/TEXT-PCE.txt'),'ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5');
  const config=JSON.parse(await fs.readFile(path.join(root,'source/data/edition-config.json'),'utf8'));
  assert.deepEqual(config.html_review_chapters['2 Samuel'],selected);
  assert.equal(config.expanded_books.some(book=>book.book==='2 Samuel'),false);
  const books=JSON.parse(await fs.readFile(path.join(root,'source/data/books.json'),'utf8'));
  const baselineBooks=JSON.parse(await fs.readFile(path.join(baseline,'source/data/books.json'),'utf8'));
  assert.equal(books.length,66);
  const samuelMetadata=books.find(book=>book.name==='2 Samuel');
  assert.equal(samuelMetadata.chapters,24);
  assert.equal(samuelMetadata.status,'Overview and 12 of 24 reviewed chapter studies available in HTML');
  for(const book of books.filter(book=>book.name!=='2 Samuel')){
    const prior=baselineBooks.find(entry=>entry.name===book.name);
    assert.equal(book.chapters,prior.chapters);
    assert.equal(book.status,prior.status,'Other book status unchanged: '+book.name);
  }
  report.book_metadata={canonical_chapters:24,reviewed_studies:12,status:samuelMetadata.status,other_book_statuses_unchanged:65,result:'PASS'};
  const manifest=JSON.parse(await fs.readFile(path.join(root,'manifest.json'),'utf8'));
  assert.equal(manifest.html_chapter_studies,279,'Manifest counts exactly 279 rendered chapter studies');
  assert.equal(manifest.expanded_chapter_studies,117,'Illustrated-release registration remains 117 chapter studies');
  const readingPlan=JSON.parse(await fs.readFile(path.join(root,'source/data/reading-plan.json'),'utf8'));
  const samuelPlan=readingPlan.find(book=>book.book==='2 Samuel');
  assert.ok(samuelPlan,'Reading plan contains 2 Samuel');
  assert.equal(samuelPlan.chapters,24,'Reading plan preserves 24 canonical chapters');
  assert.equal(samuelPlan.html_chapter_studies,12,'Reading plan counts exactly 12 available studies');
  assert.equal(samuelPlan.expanded_commentary,'12 of 24 reviewed chapter studies available in HTML');
  report.study_count_metadata={html_chapter_studies:manifest.html_chapter_studies,expanded_chapter_studies:manifest.expanded_chapter_studies,samuel_reading_plan:samuelPlan,result:'PASS'};
  const markdown=await fs.readFile(path.join(root,'docs/CHAPTER-STUDIES.md'),'utf8');
  const markdownSection=markdown.split(/^## 2 Samuel\s*$/m)[1]?.split(/^## /m)[0];
  assert.ok(markdownSection,'Markdown 2 Samuel index exists');
  const markdownRows=[...markdownSection.matchAll(/^\|\s*(\d+)\s*\|\s*\[([^\]]+)\]\(\.\.\/(source\/2-samuel-chapters\/\d+\.md)\)\s*\|/gm)];
  assert.deepEqual(markdownRows.map(match=>Number(match[1])),selected,'Markdown index lists exactly 1–12');
  for(const match of markdownRows){
    const chapter=Number(match[1]),file=match[3],source=await fs.readFile(path.join(root,file),'utf8');
    const title=source.match(/^# 2 Samuel \d+: (.+)$/m)?.[1];
    assert.equal(match[2],title,'Markdown index title matches chapter '+chapter);
    report.input_sha256[file]=await sha(root,file);
  }
  report.markdown_index={chapters:selected,result:'PASS'};

  for(const viewport of [{width:1440,height:1000},{width:390,height:844}]){
    const context=await browser.newContext({viewport,offline:true});
    const page=await context.newPage();watch(page);
    page.setDefaultTimeout(30000);
    const row={viewport,studies:[],canonical_chapters:[],checks:[]};
    report.viewports.push(row);
    await page.goto(pathToFileURL(path.join(root,'index.html')).href,{waitUntil:'load'});
    await page.waitForFunction(()=>Boolean(window.GUIDE_API));
    assert.equal(await page.evaluate(()=>navigator.onLine),false);
    const runtimeMetadata=await page.evaluate(()=>window.GUIDE_DATA.books.find(book=>book.name==='2 Samuel'));
    assert.deepEqual(runtimeMetadata,samuelMetadata,'GUIDE_DATA matches books.json including 12-of-24-study status');
    const runtimePlan=await page.evaluate(()=>window.GUIDE_DATA.plan.find(book=>book.book==='2 Samuel'));
    assert.deepEqual(runtimePlan,samuelPlan,'GUIDE_DATA.plan matches the exact 2 Samuel reading-plan record');
    const scopeNote=page.locator('.welcome .scope-note');
    assert.equal(await scopeNote.count(),1,'Root reader has one visible study-count scope note');
    assert.equal(await scopeNote.isVisible(),true,'Root study-count scope note is displayed');
    const scopeText=await scopeNote.innerText();
    assert.match(scopeText,/^Read 279 chapter studies across \d+ books in this HTML guide\./,'Visible root scope reports actual 279-study count');
    row.study_count_metadata={guide_data_plan_matches:true,scope_note:scopeText,result:'PASS'};
    await page.addStyleTag({content:'html{scroll-behavior:auto!important}'});
    const contentsLink=page.locator('#contents .toc-grid a[href="#2-samuel"]');
    await contentsLink.click();
    assert.equal(new URL(page.url()).hash,'#2-samuel');
    await page.locator('[id="2-samuel"]').getByRole('link',{name:'Browse 12 chapter studies',exact:true}).click();
    assert.equal(new URL(page.url()).hash,'#2-samuel-chapter-index');
    const index=page.locator('[id="2-samuel-chapter-index"]');
    assert.match(await index.innerText(),/Choose a chapter to read its study, open the KJV passages, and work through the questions/);
    assert.match(await index.innerText(),/12 of 24 chapter studies are available/,'Accurate partial-book count');
    const links=index.locator('.chapter-toc a');
    assert.deepEqual(await links.evaluateAll(nodes=>nodes.map(node=>node.hash)),selected.map(chapter=>`#2-samuel-chapter-${chapter}`));
    await index.evaluate(el=>el.scrollIntoView({block:'start'}));
    await capture(page,'2-samuel-chapter-index',viewport);
    for(const chapter of newRange){
      await links.nth(chapter-1).click();
      assert.equal(new URL(page.url()).hash,`#2-samuel-chapter-${chapter}`);
      const study=page.locator(`[id="2-samuel-chapter-${chapter}"]`);
      assert.equal(await study.getAttribute('data-study-book'),'2 Samuel');
      assert.equal(await study.getAttribute('data-chapter'),String(chapter));
      const questionHeading=study.getByRole('heading',{name:'Study questions',exact:true});
      assert.equal(await questionHeading.count(),1);
      assert.equal(await questionHeading.evaluate(heading=>heading.nextElementSibling.querySelectorAll(':scope > li').length),8);
      const nav=await study.locator('.chapter-navigation a').evaluateAll(nodes=>nodes.map(node=>node.hash));
      assert.deepEqual(nav,[...(chapter>1?[`#2-samuel-chapter-${chapter-1}`]:['#1-samuel-chapter-31']),'#2-samuel-chapter-index',...(chapter<12?[`#2-samuel-chapter-${chapter+1}`]:[])]);
      {await study.evaluate(el=>el.scrollIntoView({block:'start'}));await capture(page,`2-samuel-chapter-${chapter}`,viewport);}
      if(chapter===12){await study.locator('.chapter-navigation').evaluate(el=>el.scrollIntoView({block:'center'}));await capture(page,'2-samuel-study-stop-12',viewport);}
      await study.locator('.chapter-read-link a').click();
      assert.equal(await page.locator('#verse-dialog-title').innerText(),`2 Samuel ${chapter}`);
      const actual=await verseRows(page,'#verse-dialog-body'),expected=await expectedVerses(page,chapter);
      assert.deepEqual(actual,expected,'Complete modal KJV text for chapter '+chapter);
      const box=await page.locator('#verse-dialog').boundingBox();
      assert.ok(box.x>=0&&box.x+box.width<=viewport.width+1,'Scripture dialog fits viewport');
      await capture(page,`2-samuel-${chapter}-kjv`,viewport);
      await page.locator('.dialog-close').click();
      await study.getByRole('link',{name:'Chapter index',exact:true}).click();
      assert.equal(new URL(page.url()).hash,'#2-samuel-chapter-index');
      row.studies.push({chapter,verses:actual.length,questions:8,complete_text_match:true,navigation:nav,result:'PASS'});
    }
    // Exercise both book-boundary links and every next-study link through the stop.
    await links.nth(0).click();
    await page.locator('[id="2-samuel-chapter-1"] .chapter-navigation a[href="#1-samuel-chapter-31"]').click();
    assert.equal(new URL(page.url()).hash,'#1-samuel-chapter-31');
    await page.locator('[id="1-samuel-chapter-31"] .chapter-navigation').evaluate(el=>el.scrollIntoView({block:'center'}));
    await capture(page,'boundary-1-samuel-31-footer',viewport);
    await page.locator('[id="1-samuel-chapter-31"] .chapter-navigation a[href="#2-samuel-chapter-1"]').click();
    assert.equal(new URL(page.url()).hash,'#2-samuel-chapter-1');
    await page.locator('[id="2-samuel-chapter-1"]').evaluate(el=>el.scrollIntoView({block:'start'}));
    await capture(page,'boundary-2-samuel-1-arrival',viewport);
    // The new batch must connect to the accepted study8 in both directions.
    await page.locator('[id="2-samuel-chapter-1"] .chapter-navigation a[href="#2-samuel-chapter-index"]').click();
    await links.nth(8).click();
    await page.locator('[id="2-samuel-chapter-9"] .chapter-navigation a[href="#2-samuel-chapter-8"]').click();
    assert.equal(new URL(page.url()).hash,'#2-samuel-chapter-8');
    await page.locator('[id="2-samuel-chapter-8"] .chapter-navigation').evaluate(el=>el.scrollIntoView({block:'center'}));
    await capture(page,'boundary-2-samuel-8-footer',viewport);
    await page.locator('[id="2-samuel-chapter-8"] .chapter-navigation a[href="#2-samuel-chapter-9"]').click();
    assert.equal(new URL(page.url()).hash,'#2-samuel-chapter-9');
    await page.locator('[id="2-samuel-chapter-9"]').evaluate(el=>el.scrollIntoView({block:'start'}));
    await capture(page,'boundary-2-samuel-9-arrival',viewport);
    row.range_boundary={reverse:'9→8',forward:'8→9',actual_clicks:true,result:'PASS'};
    for(const chapter of [10,11,12]){
      await page.locator(`[id="2-samuel-chapter-${chapter-1}"] .chapter-navigation a[href="#2-samuel-chapter-${chapter}"]`).click();
      assert.equal(new URL(page.url()).hash,`#2-samuel-chapter-${chapter}`);
    }
    assert.equal(await page.locator('[id="2-samuel-chapter-13"], a[href="#2-samuel-chapter-13"], [id="1-samuel-chapter-32"]').count(),0);
    row.checks.push('Contents and new9–12 study/KJV/index routes; both Samuel book boundaries clicked;9→8→9 clicked; next links9→10→11→12 clicked; no study13');
    await page.locator('#bible-book').selectOption('2 Samuel');
    assert.deepEqual(await page.locator('#bible-chapter option').evaluateAll(nodes=>nodes.map(node=>Number(node.value))),canonical);
    for(const chapter of canonical){
      await page.locator('#bible-chapter').selectOption(String(chapter));
      await page.locator('#read-chapter').click();
      const actual=await verseRows(page,'#reference-result');
      assert.deepEqual(actual,await expectedVerses(page,chapter),'Complete canonical KJV chapter '+chapter);
      row.canonical_chapters.push({chapter,verses:actual.length,complete_text_match:true,result:'PASS'});
    }
    const chart=page.locator('[id="2-samuel"] > figure.diagram .chart-viewport').first();
    await chart.evaluate(el=>el.scrollIntoView({block:'center'}));await chart.focus();
    await chart.evaluate(el=>{el.scrollLeft=0;});
    for(let n=0;n<8;n++)await page.keyboard.press('ArrowRight');
    await page.waitForFunction(()=>document.getElementById('2-samuel').querySelector('.chart-viewport').scrollLeft>0);
    row.keyboard_pan=await chart.evaluate(el=>({left:el.scrollLeft,frame:el.clientWidth,chart:el.scrollWidth}));
    assert.ok(row.keyboard_pan.left>0&&row.keyboard_pan.chart>row.keyboard_pan.frame);
    row.document_geometry=await page.evaluate(()=>({viewport_width:innerWidth,document_width:document.documentElement.scrollWidth}));
    assert.ok(row.document_geometry.document_width<=viewport.width+2);
    row.status='PASS';await context.close();
  }

  const documents=['index.html','Genesis-Study.html','Exodus-Study.html','Leviticus-Study.html','Leviticus-Visual-Atlas.html'];
  const context=await browser.newContext({viewport:{width:1440,height:1000},offline:true});
  const page=await context.newPage();watch(page);await page.emulateMedia({media:'print'});
  async function boxes(location,file){
    await page.goto(pathToFileURL(path.join(location,file)).href);
    await page.evaluate(async()=>{
      for(const img of document.images)img.loading='eager';
      await Promise.all([...document.images].map(img=>img.complete?null:new Promise(resolve=>{img.addEventListener('load',resolve,{once:true});img.addEventListener('error',resolve,{once:true});})));
      await document.fonts.ready;
    });
    return page.locator('img[src$=".svg"]').evaluateAll(nodes=>nodes.map(node=>({src:node.getAttribute('src'),width:node.getBoundingClientRect().width,height:node.getBoundingClientRect().height})));
  }
  for(const file of documents){
    const before=await boxes(baseline,file),after=await boxes(root,file);
    assert.equal(after.length,before.length);
    for(let n=0;n<after.length;n++){
      assert.equal(after[n].src,before[n].src);
      assert.ok(Math.abs(after[n].width-before[n].width)<0.1&&Math.abs(after[n].height-before[n].height)<0.1,`${file}: ${after[n].src}`);
    }
    report.print_comparisons.push({file,charts:after.length,baseline_sha256:await sha(baseline,file),current_sha256:await sha(root,file),result:'PASS'});
  }
  await context.close();
  for(const name of ['network_attempts','failed_requests','script_errors','console_errors'])assert.deepEqual(report[name],[],name);
  report.worktree_status_after_tests=execFileSync('git',['status','--porcelain=v1'],{cwd:root,encoding:'utf8'}).trim();
  assert.equal(report.worktree_status_after_tests,'');
  report.status='PASS';
}catch(error){report.status='FAIL';report.error=String(error.stack||error);process.exitCode=1;}
finally{await browser.close();await fs.writeFile(path.join(output,'samuel-reader.json'),JSON.stringify(report,null,2)+'\n');}
console.log(JSON.stringify({status:report.status,error:report.error,screenshots:report.screenshots.length,print_charts:report.print_comparisons.reduce((count,row)=>count+row.charts,0)}));
