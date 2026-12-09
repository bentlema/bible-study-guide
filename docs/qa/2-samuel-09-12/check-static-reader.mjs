#!/usr/bin/env node
// Static QA: compare every registered chapter's rendered source text with
// the actual root reader, using Marked and lxml without browser execution.
import fs from 'node:fs';
import {execFileSync,spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import {fileURLToPath,pathToFileURL} from 'node:url';

const options={};
for(let i=2;i<process.argv.length;i++){
  const key={'--root':'root','--baseline':'baseline','--report':'report'}[process.argv[i]];
  if(!key||!process.argv[i+1])throw Error('Usage: node check-static-reader.mjs --root DIRECTORY --baseline DIRECTORY --report FILE');
  options[key]=path.resolve(process.argv[++i]);
}
if(!options.root||!options.report)throw Error('--root and an external --report are required.');
assert(!fs.existsSync(options.report),'Preserve an existing report; select a new report path');
const root=options.root,require=createRequire(path.join(process.env.QA_RUNTIME_ROOT || path.join(root,'source'),'package.json'));
const {marked}=await import(pathToFileURL(require.resolve('marked')).href);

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

assert(options.baseline,'--baseline is required');
assert(options.report!==root&&!options.report.startsWith(root+path.sep),'Report must stay outside checkout');
const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
assert.equal(git('status','--porcelain=v1'),'','Check a clean committed checkout');
const report={status:'RUNNING',script_author:'/root',execution_operator:process.env.QA_EXECUTION_OPERATOR||'/root',independent_review_status:'PENDING_SEPARATE_REVIEW',tested_head:git('rev-parse','HEAD'),tested_tree:git('rev-parse','HEAD^{tree}'),qa_script_sha256:sha(fs.readFileSync(fileURLToPath(import.meta.url))),method:'Static Marked source rendering and lxml DOM comparison, metadata/index/resource checks; no browser launched.',scope:'Static source fidelity of all 279 studies and 2 Samuel 1–12 navigation with new9–12 routes/metadata/resources, preserving all 24 KJV chapters and the 1 Samuel31 boundary.',input_sha256:inputHashes,expected_chapter_studies:expected.length,required_chapter_studies:279,limitations:['STATIC ONLY: no browser execution, UI clicks, image decoding, font loading, layout, viewport, chart measurements, panning, print dimensions or screenshots.','Static PASS does not satisfy the required fresh candidate or actual published offline runtime gate.','No theological/content or teacher-source acceptance is implied.']};
try{
 assert.equal(expected.length,279);
 const identityFiles=['manifest.json','docs/CHAPTER-STUDIES.md','source/data/books.json','source/data/reading-plan.json','assets/guide-data.js','assets/app.js','assets/style.css','source/scripts/chart-figure.mjs'];
 for(const file of identityFiles)read(file);
 const edition=JSON.parse(read('source/data/edition-config.json'));
 assert.deepEqual(edition.html_review_chapters['2 Samuel'],Array.from({length:12},(_,i)=>i+1));
 assert.equal(edition.expanded_books.some(book=>book.book==='2 Samuel'),false);
 const manifest=JSON.parse(read('manifest.json'));
 assert.equal(manifest.html_chapter_studies,279);assert.equal(manifest.expanded_chapter_studies,117);
 const books=JSON.parse(read('source/data/books.json'));
 const samuel=books.find(book=>book.name==='2 Samuel');assert.equal(samuel.chapters,24);assert.equal(samuel.status,'Overview and 12 of 24 reviewed chapter studies available in HTML');
 const plan=JSON.parse(read('source/data/reading-plan.json')).find(book=>book.book==='2 Samuel');
 assert.equal(plan.chapters,24);assert.equal(plan.html_chapter_studies,12);assert.equal(plan.expanded_commentary,'12 of 24 reviewed chapter studies available in HTML');
 const guide=JSON.parse(read('assets/guide-data.js').match(/^\s*window\.GUIDE_DATA\s*=\s*([\s\S]*?)\s*;?\s*$/)[1]);
 assert.deepEqual(guide.books.find(book=>book.name==='2 Samuel'),samuel);assert.deepEqual(guide.plan.find(book=>book.book==='2 Samuel'),plan);
 assert.equal(Object.keys(kjv.verses['2 Samuel']).length,24);assert.equal(Object.values(kjv.verses['2 Samuel']).reduce((n,c)=>n+Object.keys(c).length,0),695);
 report.metadata={html_studies:279,samuel_studies:12,samuel_canonical_chapters:24,samuel_canonical_verses:695,illustrated_release_studies:117,result:'PASS_STATIC_ONLY'};
 const markdown=read('docs/CHAPTER-STUDIES.md'),section=markdown.split(/^## 2 Samuel\s*$/m)[1]?.split(/^## /m)[0];
 const rows=[...section.matchAll(/^\|\s*(\d+)\s*\|\s*\[([^\]]+)\]\(\.\.\/(source\/2-samuel-chapters\/\d+\.md)\)\s*\|/gm)];
 assert.deepEqual(rows.map(row=>Number(row[1])),Array.from({length:12},(_,i)=>i+1));
 for(const row of rows)assert.equal(read(row[3]).match(/^# 2 Samuel \d+: (.+)$/m)[1],row[2]);
 report.markdown_index={chapters:rows.map(row=>Number(row[1])),matching_source_titles:true,result:'PASS_STATIC_ONLY'};
 report.protected_implementation=[];
 for(const file of ['source/data/TEXT-PCE.txt','assets/kjv-data.js','assets/app.js','assets/style.css','source/scripts/chart-figure.mjs',...Array.from({length:31},(_,i)=>`source/1-samuel-chapters/${String(i+1).padStart(2,'0')}.md`),...Array.from({length:8},(_,i)=>`source/2-samuel-chapters/${String(i+1).padStart(2,'0')}.md`)]){
   const bytes=fs.readFileSync(path.join(root,file)),before=fs.readFileSync(path.join(options.baseline,file));assert(bytes.equals(before),'Protected input changed: '+file);report.input_sha256[file]=sha(bytes);report.protected_implementation.push({path:file,sha256:sha(bytes),unchanged:true});
 }
 assert.equal(report.input_sha256['source/data/TEXT-PCE.txt'],'ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5');
 const parser=path.join(path.dirname(fileURLToPath(import.meta.url)),'static-reader-parser.py');report.parser_sha256=sha(fs.readFileSync(parser));
 const result=spawnSync(process.env.CODEX_PRIMARY_RUNTIME_PYTHON||'python',[parser,root],{input:JSON.stringify({expected,html_documents:config.REQUIRED_HTML}),encoding:'utf8',maxBuffer:64*1024*1024});
 assert.equal(result.status,0,result.stderr||result.stdout);Object.assign(report,JSON.parse(result.stdout));
 assert.equal(report.actual_chapter_studies,279);assert.equal(report.matched_chapter_studies,279);assert.deepEqual(report.errors,[]);
 report.worktree_status_after=git('status','--porcelain=v1');assert.equal(report.worktree_status_after,'');report.status='PASS_STATIC_ONLY';
}catch(error){report.status='FAIL';report.error=String(error.stack||error);process.exitCode=1;}
fs.mkdirSync(path.dirname(options.report),{recursive:true});fs.writeFileSync(options.report,JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({status:report.status,error:report.error,expected:report.expected_chapter_studies,actual:report.actual_chapter_studies,matched:report.matched_chapter_studies,report:options.report}));
