import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';

const [root, baseline, output] = process.argv.slice(2).map(p => path.resolve(p));
const require = createRequire(path.join(root, 'source/package.json'));
const {chromium} = require('playwright');
await fs.mkdir(output, {recursive:true});
const browser = await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox','--disable-dev-shm-usage']});
const report = {status:'RUNNING',browser:browser.version(),scope:'Targeted 1 Samuel reading presentation, keyboard chart panning and unchanged print chart sizes',screenshots:[],print_comparisons:[],network_attempts:[]};
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
try {
  for (const viewport of [{width:1440,height:1000},{width:390,height:844}]) {
    const context = await browser.newContext({viewport,offline:true});
    const page = await context.newPage();
    page.on('request',r=>{if(/^https?:/.test(r.url()))report.network_attempts.push(r.url());});
    await page.goto(pathToFileURL(path.join(root,'index.html')).href);
    await page.waitForFunction(()=>Boolean(window.GUIDE_API));
    await page.addStyleTag({content:'html{scroll-behavior:auto!important}'});
    for (const id of ['1-samuel-chapter-index','1-samuel-chapter-1','1-samuel-chapter-4']) {
      const target = page.locator(`[id="${id}"]`);
      await target.evaluate(el=>el.scrollIntoView({block:'start'}));
      const filename = `${id}-${viewport.width}.png`;
      await page.screenshot({path:path.join(output,filename)});
      report.screenshots.push({filename,viewport,sha256:hash(await fs.readFile(path.join(output,filename)))});
    }
    await page.locator('[id="1-samuel-chapter-4"] .chapter-read-link a').click();
    assert.equal(await page.locator('#verse-dialog-title').innerText(),'1 Samuel 4');
    assert.equal(await page.locator('#verse-dialog-body .reference-line').count(),22);
    const filename=`1-samuel-4-kjv-${viewport.width}.png`;
    await page.screenshot({path:path.join(output,filename)});
    report.screenshots.push({filename,viewport,sha256:hash(await fs.readFile(path.join(output,filename)))});
    await page.locator('.dialog-close').click();
    const chart=page.locator('[id="1-samuel"] > figure.diagram .chart-viewport').first();
    await chart.evaluate(el=>el.scrollIntoView({block:'center'}));
    await chart.focus();
    await chart.evaluate(el=>{el.scrollLeft=0;});
    for(let n=0;n<8;n++)await page.keyboard.press('ArrowRight');
    await page.waitForFunction(()=>{
      const el=document.getElementById('1-samuel').querySelector('.chart-viewport');
      return el.scrollLeft>0;
    });
    const pan=await chart.evaluate(el=>({left:el.scrollLeft,frame:el.clientWidth,chart:el.scrollWidth}));
    assert.ok(pan.left>0&&pan.chart>pan.frame);
    report[`keyboard_pan_${viewport.width}`]=pan;
    await context.close();
  }
  const documents=['index.html','Genesis-Study.html','Exodus-Study.html','Leviticus-Study.html','Leviticus-Visual-Atlas.html'];
  const context=await browser.newContext({viewport:{width:1440,height:1000},offline:true});
  const page=await context.newPage();
  await page.emulateMedia({media:'print'});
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
    report.print_comparisons.push({file,charts:after.length,result:'PASS'});
  }
  await context.close();
  assert.deepEqual(report.network_attempts,[]);
  report.index_sha256=hash(await fs.readFile(path.join(root,'index.html')));
  report.status='PASS';
  report.limitations=['Chromium viewport checks; no Safari or physical-device claim.','Print-media dimensions only; no new PDF produced.','Screenshot visual review is recorded separately by the reviewer who views them.'];
} catch(error) {
  report.status='FAIL';report.error=error.stack;process.exitCode=1;
} finally {
  await browser.close();
  await fs.writeFile(path.join(output,'presentation.json'),JSON.stringify(report,null,2)+'\n');
}
console.log(JSON.stringify({status:report.status,error:report.error,screenshots:report.screenshots.length,print_charts:report.print_comparisons.reduce((n,x)=>n+x.charts,0)}));
