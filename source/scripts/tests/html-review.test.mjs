// Regression checks for publishing a reviewed range without advertising its
// unreviewed neighbours or shortening the canonical book.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {pathToFileURL, fileURLToPath} from 'node:url';
import {test} from 'node:test';
import {marked} from 'marked';
import {loadBookChapters,connectStudyBoundary} from '../expansion.mjs';
import {getHTMLReviewChapters, EXPANDED_BOOKS} from '../edition-config.mjs';

const source=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
const escape=value=>String(value).replace(/[&<>"']/g,character=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));

function fixture(t,book='1 Samuel',count=31,chapters=[1,2,3,4]){
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'chapter-selection-'));
  t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
  const slug=book.toLowerCase().replace(/[^a-z0-9]+/g,'-');
  const config={book,slug,count,chapters,chapter_digits:2,source_dir:`source/${slug}-chapters`,chapter_figures:[],related_reading:[]};
  fs.mkdirSync(path.join(root,config.source_dir),{recursive:true});
  for(const chapter of chapters)fs.writeFileSync(path.join(root,config.source_dir,String(chapter).padStart(2,'0')+'.md'),`# ${book} ${chapter}: Study ${chapter}\n\n## Study questions\n\n1. What does this chapter say?\n`);
  return {root,config,render:()=>loadBookChapters(root,book,marked,escape,[],true,{config,records:new Map(),diagrams:[]})};
}

test('the complete Samuel review registers thirty-one studies while keeping the canonical and edition counts',()=>{
  assert.deepEqual(getHTMLReviewChapters('1 Samuel',31),[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31]);
  assert.deepEqual(getHTMLReviewChapters('Ruth',4),[1,2,3,4]);
  assert.deepEqual(getHTMLReviewChapters('2 Samuel',24),[1,2,3,4,5,6,7,8,9,10,11,12]);
  assert.equal(getHTMLReviewChapters('Numbers',36).length,36);
  assert.deepEqual(EXPANDED_BOOKS.map(({book,count})=>[book,count]),[['Genesis',50],['Exodus',40],['Leviticus',27]]);
  assert.throws(()=>getHTMLReviewChapters('1 Samuel',3),/exceeds the canonical book/);
});

test('only selected sources are rendered and chapter four has no next chapter five',t=>{
  const {root,config,render}=fixture(t);
  fs.writeFileSync(path.join(root,config.source_dir,'05.md'),'Unreviewed draft must not be published.');
  const result=render();
  assert.deepEqual(result.chapters.map(chapter=>chapter.chapter),[1,2,3,4]);
  assert.match(result.html,/4 of 31 chapter studies are available/);
  assert.match(result.html,/Read all 31 KJV chapters/);
  assert.doesNotMatch(result.html,/#1-samuel-chapter-5|Unreviewed draft/);
  assert.match(result.chapters[0].html,/href="#1-samuel-chapter-2"/);
  assert.doesNotMatch(result.chapters[0].html,/← Chapter/);
  assert.match(result.chapters[3].html,/href="#1-samuel-chapter-3"/);
  assert.doesNotMatch(result.chapters[3].html,/Chapter \d+ →/);
  fs.unlinkSync(path.join(root,config.source_dir,'03.md'));
  assert.throws(render,/Expected 4 reviewed chapter sources for 1 Samuel/);
});

test('the Samuel book boundary links both ways without adding study five',t=>{
  const before=fixture(t,'1 Samuel',31,[31]).render();
  const after=fixture(t,'2 Samuel',24,[1,2,3,4]).render();
  connectStudyBoundary(before,after,escape);
  assert.match(before.chapters[0].html,/<a href="#2-samuel-chapter-1">2 Samuel 1 →<\/a>/);
  assert.match(after.chapters[0].html,/<a href="#1-samuel-chapter-31">← 1 Samuel 31<\/a>/);
  assert.ok(before.html.includes(before.chapters[0].html));
  assert.ok(after.html.includes(after.chapters[0].html));
  assert.match(after.html,/4 of 24 chapter studies are available/);
  assert.doesNotMatch(after.html,/#2-samuel-chapter-5/);
});

test('neighbour links follow the explicit selection and a complete review keeps its full index',t=>{
  const partial=fixture(t,'1 Samuel',31,[1,3]).render();
  assert.match(partial.chapters[0].html,/href="#1-samuel-chapter-3"/);
  assert.match(partial.chapters[1].html,/href="#1-samuel-chapter-1"/);
  assert.doesNotMatch(partial.html,/#1-samuel-chapter-2/);
  const complete=fixture(t,'Ruth',4,[1,2,3,4]).render();
  assert.equal(complete.chapters.length,4);
  assert.doesNotMatch(complete.html,/of 4 chapter studies|#ruth-chapter-5/);
});

test('chapter declarations reject empty, duplicate, unordered, fractional and unknown-book selections',async t=>{
  const original=JSON.parse(fs.readFileSync(path.join(source,'data/edition-config.json'),'utf8'));
  const invalid=[[],[1,1],[2,1],[0,1],[1,2.5]];
  for(const chapters of invalid){
    await t.test(JSON.stringify(chapters),async t=>{
      const root=fs.mkdtempSync(path.join(os.tmpdir(),'chapter-config-'));
      t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
      fs.mkdirSync(path.join(root,'scripts'));
      fs.mkdirSync(path.join(root,'data'));
      fs.copyFileSync(path.join(source,'scripts/edition-config.mjs'),path.join(root,'scripts/edition-config.mjs'));
      fs.writeFileSync(path.join(root,'data/edition-config.json'),JSON.stringify({...original,html_review_chapters:{'1 Samuel':chapters}}));
      await assert.rejects(import(pathToFileURL(path.join(root,'scripts/edition-config.mjs')).href),/positive, distinct and ordered/);
    });
  }
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'unknown-review-book-'));
  t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
  fs.mkdirSync(path.join(root,'scripts'));
  fs.mkdirSync(path.join(root,'data'));
  fs.copyFileSync(path.join(source,'scripts/edition-config.mjs'),path.join(root,'scripts/edition-config.mjs'));
  fs.writeFileSync(path.join(root,'data/edition-config.json'),JSON.stringify({...original,html_review_chapters:{'1 Kings':[1]}}));
  await assert.rejects(import(pathToFileURL(path.join(root,'scripts/edition-config.mjs')).href),/no HTML review book/);
});
