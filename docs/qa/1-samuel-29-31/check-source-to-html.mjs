#!/usr/bin/env node
// Temporary QA: compare every registered chapter's rendered source text with
// the actual root reader, using Marked and Chromium's native HTML parser.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import {fileURLToPath,pathToFileURL} from 'node:url';

const options={};
for(let i=2;i<process.argv.length;i++){
  const key={'--root':'root','--report':'report'}[process.argv[i]];
  if(!key||!process.argv[i+1])throw Error('Usage: node check-source-to-html.mjs --root DIRECTORY --report FILE');
  options[key]=path.resolve(process.argv[++i]);
}
if(!options.root||!options.report)throw Error('--root and an external --report are required.');
assert(options.report!==options.root&&!options.report.startsWith(options.root+path.sep),'Report must be outside tested checkout');
assert(!fs.existsSync(options.report),'Preserve an existing report; select a new report path');
assert.equal(execFileSync('git',['status','--porcelain=v1'],{cwd:options.root,encoding:'utf8'}).trim(),'','Test an unchanged committed checkout');
const root=options.root,require=createRequire(path.join(process.env.QA_RUNTIME_ROOT || path.join(root,'source'),'package.json'));
const {marked}=await import(pathToFileURL(require.resolve('marked')).href);
const {chromium}=require('playwright');
const config=await import(pathToFileURL(path.join(root,'source/scripts/edition-config.mjs')).href);
const {loadReviewMaterial,renderReviewNotes}=await import(pathToFileURL(path.join(root,'source/scripts/html-review.mjs')).href);
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inputHashes={},read=file=>{const bytes=fs.readFileSync(path.join(root,file));inputHashes[file]=sha(bytes);return bytes.toString('utf8');};
const kjv=JSON.parse(read('assets/kjv-data.js').match(/^\s*window\.KJV_DATA\s*=\s*([\s\S]*?)\s*;?\s*$/)[1]);
for(const file of ['index.html','source/data/edition-config.json','source/scripts/build.mjs','source/scripts/edition-config.mjs','source/scripts/expansion.mjs','source/scripts/html-review.mjs'])read(file);
marked.setOptions({gfm:true,breaks:false});
const expected=[];
function add(book,slug,sourceDir,chapters,digits,records=null){
  for(const chapter of chapters){
    const file=sourceDir+'/'+String(chapter).padStart(digits,'0')+'.md';
    let html=marked.parse(read(file));
    if(records)html=renderReviewNotes(html,records,sourceDir,escape);
    expected.push({book,chapter,id:`${slug}-chapter-${chapter}`,source:file,html});
  }
}
for(const book of config.EXPANDED_BOOKS)add(book.book,book.slug,book.source_dir,Array.from({length:book.count},(_,i)=>i+1),book.chapter_digits);
for(const book of config.HTML_REVIEW_BOOKS){
  const count=kjv.chapters[kjv.books.indexOf(book)],slug=book.toLowerCase().replace(/[^a-z0-9]+/g,'-');
  const chapters=config.getHTMLReviewChapters?config.getHTMLReviewChapters(book,count):Array.from({length:count},(_,i)=>i+1);
  // Match all three exact range-file families read by loadReviewMaterial,
  // including plan-only records that produce no currently rendered asset.
  const materialPattern=new RegExp('^(research|artwork-plan|visuals)-'+slug+'-\\d+-\\d+\\.json$');
  for(const file of fs.readdirSync(path.join(root,'source/data')).sort()){
    if(materialPattern.test(file))read('source/data/'+file);
  }
  const material=loadReviewMaterial(root,slug);
  add(book,slug,'source/'+slug+'-chapters',chapters,Math.max(2,String(count).length),material.records);
}
const report={status:'FAIL',script_author: '/root/reader_qa', execution_operator: process.env.QA_EXECUTION_OPERATOR || '/root/reader_qa', independent_review_status: 'PENDING_SEPARATE_EVIDENCE_AND_SCREENSHOT_REVIEW',tested_head:execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim(),tested_tree:execFileSync('git',['rev-parse','HEAD^{tree}'],{cwd:root,encoding:'utf8'}).trim(),qa_script_sha256:sha(fs.readFileSync(fileURLToPath(import.meta.url))),method:`Marked source rendering and native ${process.env.QA_BROWSER_PRODUCT || 'Chromium'} DOM text comparison (Chromium engine); JavaScript disabled and networking offline.`,
  scope:'All chapter studies registered for the root working HTML reader.',expected_chapter_studies:expected.length,required_chapter_studies:267,
  input_sha256:inputHashes,parser_versions:{marked:JSON.parse(fs.readFileSync(path.join(path.dirname(require.resolve('marked')),'../package.json'))).version,playwright:require('playwright/package.json').version},
  limitations:['Whitespace and heading levels are normalized. Known generated chapter kicker, reading links, figure captions, related-reading blocks and navigation are excluded.',
    'Source-note identifiers use the existing reader transform. This check does not validate Scripture interpretation, source attribution, link destinations, visual layout or running page interactions.'],chapters:[]};
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,chromiumSandbox:process.platform==='darwin',args:process.platform==='linux'?['--no-sandbox','--disable-dev-shm-usage']:[]});
try{
  report.browser_version=browser.version();
const browserIdentitySession = await browser.newBrowserCDPSession();
report.browser_runtime = await browserIdentitySession.send('Browser.getVersion');
await browserIdentitySession.detach();
report.browser_product = process.env.QA_BROWSER_PRODUCT || report.browser_runtime.product;
report.platform = process.platform;
  const context=await browser.newContext({offline:true,javaScriptEnabled:false});
  const page=await context.newPage();
  await page.goto(pathToFileURL(path.join(root,'index.html')).href,{waitUntil:'domcontentloaded',timeout:60000});
  const actual=await page.evaluate(expected=>{
    const blocks=new Set(['BODY','ARTICLE','H1','H2','H3','H4','H5','H6','P','LI','UL','OL','TABLE','THEAD','TBODY','TR','TD','TH','BLOCKQUOTE','PRE','DIV','SECTION']);
    function text(node){
      if(node.nodeType===Node.TEXT_NODE)return node.nodeValue;
      if(node.nodeType!==Node.ELEMENT_NODE)return '';
      if(node.tagName==='BR')return ' ';
      const value=[...node.childNodes].map(text).join('');
      return blocks.has(node.tagName)?' '+value+' ':value;
    }
    const normalize=node=>text(node).replace(/\s+/g,' ').trim();
    const articles=[...document.querySelectorAll('article.chapter-study')];
    const rows=expected.map(item=>{
      const matches=articles.filter(article=>article.id===item.id);
      if(matches.length!==1)return {...item,html:undefined,error:`Expected one article; found ${matches.length}.`};
      const article=matches[0].cloneNode(true);
      article.querySelectorAll('.chapter-kicker,.opening-art,.chapter-read-link,.chapter-navigation,.chapter-related,figure.diagram').forEach(node=>node.remove());
      const source=new DOMParser().parseFromString(item.html,'text/html').body;
      return {book:item.book,chapter:item.chapter,source:item.source,expected_text:normalize(source),actual_text:normalize(article)};
    });
    return {article_count:articles.length,unexpected_ids:articles.filter(article=>!expected.some(item=>item.id===article.id)).map(article=>article.id),rows};
  },expected);
  report.actual_chapter_studies=actual.article_count;
  report.unexpected_ids=actual.unexpected_ids;
  for(const {expected_text,actual_text,...row} of actual.rows){
    if(row.error){report.chapters.push({...row,status:'FAIL'});continue;}
    const equal=expected_text===actual_text;
    const result={...row,status:equal?'PASS':'FAIL',source_sha256:inputHashes[row.source],normalized_characters:expected_text.length,
      expected_text_sha256:sha(expected_text),actual_text_sha256:sha(actual_text)};
    if(!equal){let at=0;while(at<Math.min(expected_text.length,actual_text.length)&&expected_text[at]===actual_text[at])at++;
      result.first_difference={character:at,expected:expected_text.slice(Math.max(0,at-90),at+160),actual:actual_text.slice(Math.max(0,at-90),at+160)};}
    report.chapters.push(result);
  }
  report.matched_chapter_studies=report.chapters.filter(row=>row.status==='PASS').length;
  if(expected.length===report.required_chapter_studies&&report.matched_chapter_studies===report.required_chapter_studies&&actual.article_count===report.required_chapter_studies&&!actual.unexpected_ids.length)report.status='PASS';
}catch(error){report.error=String(error.stack||error);}
finally{await browser.close();fs.mkdirSync(path.dirname(options.report),{recursive:true});fs.writeFileSync(options.report,JSON.stringify(report,null,2)+'\n');}
console.log(JSON.stringify({status:report.status,expected:report.expected_chapter_studies,matched:report.matched_chapter_studies,actual:report.actual_chapter_studies,report:options.report}));
assert.equal(execFileSync('git',['status','--porcelain=v1'],{cwd:root,encoding:'utf8'}).trim(),'','Checkout must remain unchanged');
if(report.status!=='PASS')process.exitCode=1;
