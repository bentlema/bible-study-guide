#!/usr/bin/env node
// Source/release checks for the offline guide. These verify structural completeness,
// reference bounds, and asset integrity; they do not certify interpretation.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {createResolver} from './scripture.mjs';

const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
const DATA=path.join(ROOT,'source/data');
const usage='Usage: node source/scripts/validate.mjs [--source | --release] [--report-dir DIRECTORY]';
let mode='release',selectedMode=false,reportDir=DATA;
for(let i=2;i<process.argv.length;i++){
  const arg=process.argv[i];
  if(arg==='--help'){console.log(usage);process.exit(0);}
  if(arg==='--source'||arg==='--release'){
    if(selectedMode){console.error('Choose one validation mode.\n'+usage);process.exit(2);}
    mode=arg.slice(2);selectedMode=true;
  }else if(arg==='--report-dir'&&process.argv[i+1]&&!process.argv[i+1].startsWith('--')){
    reportDir=path.resolve(process.argv[++i]);
  }else{console.error('Unknown or incomplete option: '+arg+'\n'+usage);process.exit(2);}
}
// Exact release-root paths only: source mode never ignores arbitrary PDFs.
const requiredPDFs=['Bible-Study-Guide.pdf','Genesis-Study.pdf','Exodus-Study.pdf','Leviticus-Study.pdf','Leviticus-Visual-Atlas.pdf','KJV-Prophecy-Passages.pdf'];
const allowedMissingPDFs=new Set(requiredPDFs.map(name=>path.join(ROOT,name)));
const omittedPDFs=[];
const issues=[];
const requireThat=(condition,message,category='integrity')=>{
  if(!condition)issues.push({category,message});
  return Boolean(condition);
};
function readJSON(file,fallback=null){
  try{return JSON.parse(fs.readFileSync(file,'utf8'));}
  catch(error){issues.push({category:'input',message:path.relative(ROOT,file)+': '+error.message});return fallback;}
}
for(const name of requiredPDFs){
  const file=path.join(ROOT,name);
  if(!fs.existsSync(file)){
    omittedPDFs.push(name);
    requireThat(mode==='source','Missing required release PDF '+name+'.','pdf');
  }else{
    requireThat(fs.statSync(file).isFile()&&fs.readFileSync(file).subarray(0,5).toString('ascii')==='%PDF-',
      'Invalid or empty release PDF '+name+'.','pdf');
  }
}
const context={window:{}};
vm.createContext(context);
for(const name of ['kjv-data.js','guide-data.js']){
  vm.runInContext(fs.readFileSync(path.join(ROOT,'assets',name),'utf8'),context,{filename:name});
}
const D=context.window.KJV_DATA,G=context.window.GUIDE_DATA,resolve=createResolver(D);
const books=Array.isArray(G.books)?G.books:[],entries=Array.isArray(G.entries)?G.entries:[];
const referenceCounts={register:0,audit:0,reading_map:0,outline:0,teacher_review:0};
function resolveChecked(reference,label,category){
  if(category in referenceCounts)referenceCounts[category]++;
  try{return resolve(reference);}
  catch(error){issues.push({category,message:label+' — '+reference+': '+error.message});return [];}
}
const verseKey=v=>v.book+' '+v.c+':'+v.v;
const unique=values=>[...new Set(values)];
const rangeLabel=values=>values.join(', ');

requireThat(books.length===66,'Expected 66 book studies.','survey');
requireThat(D.books.length===66,'Expected 66 Bible books.','scripture');
requireThat(new Set(books.map(b=>b.name)).size===66&&D.books.every(name=>books.some(b=>b.name===name)),
  'Book studies must contain every canonical book exactly once.','survey');
const original=fs.readFileSync(path.join(DATA,'TEXT-PCE.txt'));
requireThat(crypto.createHash('sha256').update(original).digest('hex')===D.source_sha256,'KJV source checksum mismatch.','scripture');
const actualBibleChapters=D.books.reduce((n,b)=>n+Object.keys(D.verses[b]||{}).length,0);
const actualBibleVerses=D.books.reduce((n,b)=>n+Object.values(D.verses[b]||{}).reduce((s,ch)=>s+Object.keys(ch).length,0),0);
requireThat(actualBibleChapters===1189&&actualBibleVerses===31102,'Expected 1,189 chapters and 31,102 verses in bundled KJV data.','scripture');
requireThat(D.verses.Revelation[22][21]==='The grace of our Lord Jesus Christ [be] with you all. Amen.',
  'Revelation 22:21 must retain the verse wording without the closing document marker.','scripture');
requireThat(D.verses.Psalms[3][1].startsWith('<<A Psalm of David, when he fled from Absalom his son.>>'),
  'Psalm superscriptions must remain in the supplied text.','scripture');

const entryChapter=new Map();
for(const entry of entries){
  const label=entry.id||entry.reference||'Unnamed register entry';
  const primary=resolveChecked(entry.reference,label,'register');
  requireThat(Array.isArray(entry.cross_references||[]),label+' cross_references must be an array.','register');
  for(const reference of Array.isArray(entry.cross_references)?entry.cross_references:[]){
    resolveChecked(reference,label,'register');
  }
  for(const verse of primary){
    const key=verse.book+' '+verse.c,set=entryChapter.get(key)||new Set();
    set.add(entry.id);entryChapter.set(key,set);
  }
}

// Initial Genesis review: a record is a declared editorial review, not proof
// that every possible prophetic/typological interpretation has been catalogued.
const auditFiles=fs.readdirSync(DATA).filter(name=>/^genesis-audit-.*\.json$/.test(name)).sort();
const audits=[];
for(const name of auditFiles){
  const data=readJSON(path.join(DATA,name),[]);
  if(!requireThat(Array.isArray(data),name+' must contain an array.','genesis_audit'))continue;
  for(const item of data)audits.push({...item,audit_source:'source/data/'+name});
}
const auditsByChapter=new Map(),validAuditChapters=new Set();
let auditedVerseCount=0,auditPassageCount=0;
for(const item of audits){
  const chapter=Number(item.chapter);
  if(!requireThat(Number.isInteger(chapter)&&chapter>=1&&chapter<=50,'Invalid Genesis audit chapter: '+item.chapter,'genesis_audit'))continue;
  const group=auditsByChapter.get(chapter)||[];group.push(item);auditsByChapter.set(chapter,group);
  const initialIssueCount=issues.length;
  const expectedKeys=Object.keys(D.verses.Genesis[chapter]).map(v=>'Genesis '+chapter+':'+v);
  const raw=item.reviewed_verses;
  let reviewedKeys=[],declaredCount=null;
  // Accept either explicit verse/range lists or a declared integer count.
  // Reading-map coverage below is independently verified in both cases.
  if(Number.isInteger(raw))declaredCount=raw;
  else{
    const parts=Array.isArray(raw)?raw:typeof raw==='string'?[raw]:[];
    requireThat(parts.length>0,'Genesis '+chapter+' has no reviewed_verses declaration.','genesis_audit');
    for(const part of parts){
      let reference;
      if(Number.isInteger(part))reference='Genesis '+chapter+':'+part;
      else if(typeof part==='string'){
        const trimmed=part.trim().replace(/[–—]/g,'-');
        reference=/^Genesis\s/i.test(trimmed)?trimmed:/^\d+(?:-\d+)?$/.test(trimmed)?'Genesis '+chapter+':'+trimmed:'Genesis '+trimmed;
      }else{
        requireThat(false,'Genesis '+chapter+' has an unsupported reviewed_verses item.','genesis_audit');continue;
      }
      const resolved=resolveChecked(reference,'Genesis '+chapter+' reviewed_verses','audit');
      requireThat(resolved.every(v=>v.book==='Genesis'&&v.c===chapter),'Genesis '+chapter+' review lists verses from another chapter.','genesis_audit');
      reviewedKeys.push(...resolved.map(verseKey));
    }
    declaredCount=reviewedKeys.length;
    requireThat(new Set(reviewedKeys).size===reviewedKeys.length,'Genesis '+chapter+' reviewed_verses contains duplicate verses.','genesis_audit');
    requireThat(expectedKeys.every(key=>reviewedKeys.includes(key))&&reviewedKeys.every(key=>expectedKeys.includes(key)),
      'Genesis '+chapter+' reviewed_verses does not cover its complete KJV chapter.','genesis_audit');
  }
  requireThat(declaredCount===expectedKeys.length,'Genesis '+chapter+' declares '+declaredCount+' reviewed verses; KJV has '+expectedKeys.length+'.','genesis_audit');
  requireThat(typeof item.chapter_title==='string'&&item.chapter_title.trim().length>0,'Genesis '+chapter+' audit has no title.','genesis_audit');
  requireThat(Array.isArray(item.passages),'Genesis '+chapter+' passages must be an array.','genesis_audit');
  for(const passage of Array.isArray(item.passages)?item.passages:[]){
    auditPassageCount++;
    const label='Genesis '+chapter+' audit';
    requireThat(passage.book==='Genesis',label+' passage has the wrong book.','genesis_audit');
    const verses=resolveChecked(passage.reference,label,'audit');
    requireThat(verses.length>0&&verses.every(v=>v.book==='Genesis'&&v.c===chapter),
      label+' primary reference must belong to its assigned chapter: '+passage.reference,'genesis_audit');
    for(const field of ['kind','focus','explanation','status','confidence']){
      requireThat(typeof passage[field]==='string'&&passage[field].trim().length>0,label+' passage lacks '+field+': '+passage.reference,'genesis_audit');
    }
    requireThat(Array.isArray(passage.cross_references||[]),label+' cross_references must be an array.','genesis_audit');
    for(const reference of Array.isArray(passage.cross_references)?passage.cross_references:[]){
      resolveChecked(reference,label,'audit');
    }
  }
  if(Array.isArray(item.passages)&&item.passages.length===0){
    requireThat(typeof item.no_new_prediction_note==='string'&&item.no_new_prediction_note.trim().length>0,
      'Genesis '+chapter+' needs a note explaining its empty passage list.','genesis_audit');
  }
  if(issues.length===initialIssueCount){validAuditChapters.add(chapter);auditedVerseCount+=expectedKeys.length;}
}
const missingAudits=Array.from({length:50},(_,i)=>i+1).filter(ch=>!auditsByChapter.has(ch));
requireThat(audits.length===50,'Expected exactly 50 Genesis audit records; found '+audits.length+'.','genesis_audit');
requireThat(missingAudits.length===0,'Missing Genesis audit chapters: '+rangeLabel(missingAudits),'genesis_audit');
for(const [chapter,items] of auditsByChapter){
  if(!requireThat(items.length===1,'Duplicate Genesis audit records for chapter '+chapter+'.','genesis_audit'))validAuditChapters.delete(chapter);
}

// Reading maps must account for each verse once, not merely name every chapter.
const CHAPTERS=path.join(ROOT,'source/genesis-chapters');
const chapterFiles=fs.existsSync(CHAPTERS)?fs.readdirSync(CHAPTERS).filter(name=>/^\d+\.md$/.test(name)).sort():[];
const expectedChapterFiles=Array.from({length:50},(_,i)=>String(i+1).padStart(2,'0')+'.md');
const missingChapterFiles=expectedChapterFiles.filter(name=>!chapterFiles.includes(name));
const unexpectedChapterFiles=chapterFiles.filter(name=>!expectedChapterFiles.includes(name));
requireThat(missingChapterFiles.length===0,'Missing Genesis chapter sources: '+rangeLabel(missingChapterFiles),'genesis_source');
requireThat(unexpectedChapterFiles.length===0,'Unexpected Genesis chapter sources: '+rangeLabel(unexpectedChapterFiles),'genesis_source');
const validSourceChapters=new Set();
let readingMapVerseCount=0;
function normalizeMapReference(value,chapter){
  let text=value.replace(/\[([^\]]+)\]\([^)]*\)/g,'$1').replace(/[*`_]/g,'').trim().replace(/^vv?\.\s*/i,'').replace(/[–—]/g,'-');
  if(/^Genesis\s/i.test(text))return text;
  if(/^\d+:/.test(text))return 'Genesis '+text;
  return 'Genesis '+chapter+':'+text;
}
for(const file of expectedChapterFiles.filter(name=>chapterFiles.includes(name))){
  const chapter=Number(file.slice(0,2)),markdown=fs.readFileSync(path.join(CHAPTERS,file),'utf8'),initialIssueCount=issues.length;
  requireThat(new RegExp('^# Genesis '+chapter+':\\s+\\S','m').test(markdown),'Genesis '+chapter+' source title mismatch.','genesis_source');
  requireThat(!/\b(?:TODO|FIXME|PLACEHOLDER)\b/.test(markdown),'Unfinished marker in '+file+'.','genesis_source');
  const heading=/^##\s+Reading map\s*$/im.exec(markdown);
  requireThat(Boolean(heading),'Genesis '+chapter+' has no Reading map section.','genesis_source');
  if(!heading)continue;
  const rest=markdown.slice(heading.index+heading[0].length),end=rest.search(/^##\s+/m),map=end<0?rest:rest.slice(0,end);
  const references=[];
  for(const line of map.split(/\r?\n/)){
    if(/^\s*\|/.test(line)){
      const cell=line.split('|')[1]?.trim()||'';
      if(!cell||/^[:\s-]+$/.test(cell)||/^(?:passage|verse(?:s| range)?|section|range)\b/i.test(cell))continue;
      references.push(normalizeMapReference(cell,chapter));
    }else{
      // Also accept a conventional bullet reading map, e.g. **1-5:** ...
      const m=line.match(/^\s*[-*]\s+(?:\*\*)?((?:Genesis\s+)?\d+(?::\d+)?(?:\s*[-–—]\s*\d+(?::\d+)?)?)(?:\*\*)?\s*[:–—.]/i);
      if(m)references.push(normalizeMapReference(m[1],chapter));
    }
  }
  requireThat(references.length>0,'Genesis '+chapter+' reading map has no readable verse ranges.','genesis_source');
  const mapKeys=[];
  for(const reference of references){
    const verses=resolveChecked(reference,'Genesis '+chapter+' reading map','reading_map');
    requireThat(verses.every(v=>v.book==='Genesis'&&v.c===chapter),'Genesis '+chapter+' reading map includes another chapter: '+reference,'genesis_source');
    mapKeys.push(...verses.map(verseKey));
  }
  const expected=Object.keys(D.verses.Genesis[chapter]).map(v=>'Genesis '+chapter+':'+v);
  requireThat(new Set(mapKeys).size===mapKeys.length,'Genesis '+chapter+' reading map has overlapping ranges.','genesis_source');
  requireThat(mapKeys.length===expected.length&&expected.every(key=>mapKeys.includes(key)),
    'Genesis '+chapter+' reading map does not cover all '+expected.length+' verses exactly once.','genesis_source');
  if(issues.length===initialIssueCount){validSourceChapters.add(chapter);readingMapVerseCount+=expected.length;}
}

function validateExodus(){
// Initial Exodus review: a record is a declared editorial review, not proof
// that every possible prophetic/typological interpretation has been catalogued.
const auditFiles=fs.readdirSync(DATA).filter(name=>/^exodus-audit-.*\.json$/.test(name)).sort();
const audits=[];
for(const name of auditFiles){
  const data=readJSON(path.join(DATA,name),[]);
  if(!requireThat(Array.isArray(data),name+' must contain an array.','exodus_audit'))continue;
  for(const item of data)audits.push({...item,audit_source:'source/data/'+name});
}
const auditsByChapter=new Map(),validAuditChapters=new Set();
let auditedVerseCount=0,auditPassageCount=0;
for(const item of audits){
  const chapter=Number(item.chapter);
  if(!requireThat(Number.isInteger(chapter)&&chapter>=1&&chapter<=40,'Invalid Exodus audit chapter: '+item.chapter,'exodus_audit'))continue;
  const group=auditsByChapter.get(chapter)||[];group.push(item);auditsByChapter.set(chapter,group);
  const initialIssueCount=issues.length;
  const expectedKeys=Object.keys(D.verses.Exodus[chapter]).map(v=>'Exodus '+chapter+':'+v);
  const raw=item.reviewed_verses;
  let reviewedKeys=[],declaredCount=null;
  // Accept either explicit verse/range lists or a declared integer count.
  // Reading-map coverage below is independently verified in both cases.
  if(Number.isInteger(raw))declaredCount=raw;
  else{
    const parts=Array.isArray(raw)?raw:typeof raw==='string'?[raw]:[];
    requireThat(parts.length>0,'Exodus '+chapter+' has no reviewed_verses declaration.','exodus_audit');
    for(const part of parts){
      let reference;
      if(Number.isInteger(part))reference='Exodus '+chapter+':'+part;
      else if(typeof part==='string'){
        const trimmed=part.trim().replace(/[–—]/g,'-');
        reference=/^Exodus\s/i.test(trimmed)?trimmed:/^\d+(?:-\d+)?$/.test(trimmed)?'Exodus '+chapter+':'+trimmed:'Exodus '+trimmed;
      }else{
        requireThat(false,'Exodus '+chapter+' has an unsupported reviewed_verses item.','exodus_audit');continue;
      }
      const resolved=resolveChecked(reference,'Exodus '+chapter+' reviewed_verses','audit');
      requireThat(resolved.every(v=>v.book==='Exodus'&&v.c===chapter),'Exodus '+chapter+' review lists verses from another chapter.','exodus_audit');
      reviewedKeys.push(...resolved.map(verseKey));
    }
    declaredCount=reviewedKeys.length;
    requireThat(new Set(reviewedKeys).size===reviewedKeys.length,'Exodus '+chapter+' reviewed_verses contains duplicate verses.','exodus_audit');
    requireThat(expectedKeys.every(key=>reviewedKeys.includes(key))&&reviewedKeys.every(key=>expectedKeys.includes(key)),
      'Exodus '+chapter+' reviewed_verses does not cover its complete KJV chapter.','exodus_audit');
  }
  requireThat(declaredCount===expectedKeys.length,'Exodus '+chapter+' declares '+declaredCount+' reviewed verses; KJV has '+expectedKeys.length+'.','exodus_audit');
  requireThat(typeof item.chapter_title==='string'&&item.chapter_title.trim().length>0,'Exodus '+chapter+' audit has no title.','exodus_audit');
  requireThat(Array.isArray(item.passages),'Exodus '+chapter+' passages must be an array.','exodus_audit');
  for(const passage of Array.isArray(item.passages)?item.passages:[]){
    auditPassageCount++;
    const label='Exodus '+chapter+' audit';
    requireThat(passage.book==='Exodus',label+' passage has the wrong book.','exodus_audit');
    const verses=resolveChecked(passage.reference,label,'audit');
    requireThat(verses.length>0&&verses.every(v=>v.book==='Exodus'&&v.c===chapter),
      label+' primary reference must belong to its assigned chapter: '+passage.reference,'exodus_audit');
    for(const field of ['kind','focus','explanation','status','confidence']){
      requireThat(typeof passage[field]==='string'&&passage[field].trim().length>0,label+' passage lacks '+field+': '+passage.reference,'exodus_audit');
    }
    requireThat(Array.isArray(passage.cross_references||[]),label+' cross_references must be an array.','exodus_audit');
    for(const reference of Array.isArray(passage.cross_references)?passage.cross_references:[]){
      resolveChecked(reference,label,'audit');
    }
  }
  if(Array.isArray(item.passages)&&item.passages.length===0){
    requireThat(typeof item.no_new_prediction_note==='string'&&item.no_new_prediction_note.trim().length>0,
      'Exodus '+chapter+' needs a note explaining its empty passage list.','exodus_audit');
  }
  if(issues.length===initialIssueCount){validAuditChapters.add(chapter);auditedVerseCount+=expectedKeys.length;}
}
const missingAudits=Array.from({length:40},(_,i)=>i+1).filter(ch=>!auditsByChapter.has(ch));
requireThat(audits.length===40,'Expected exactly 40 Exodus audit records; found '+audits.length+'.','exodus_audit');
requireThat(missingAudits.length===0,'Missing Exodus audit chapters: '+rangeLabel(missingAudits),'exodus_audit');
for(const [chapter,items] of auditsByChapter){
  if(!requireThat(items.length===1,'Duplicate Exodus audit records for chapter '+chapter+'.','exodus_audit'))validAuditChapters.delete(chapter);
}

// Reading maps must account for each verse once, not merely name every chapter.
const CHAPTERS=path.join(ROOT,'source/exodus-chapters');
const chapterFiles=fs.existsSync(CHAPTERS)?fs.readdirSync(CHAPTERS).filter(name=>/^\d+\.md$/.test(name)).sort():[];
const expectedChapterFiles=Array.from({length:40},(_,i)=>String(i+1).padStart(2,'0')+'.md');
const missingChapterFiles=expectedChapterFiles.filter(name=>!chapterFiles.includes(name));
const unexpectedChapterFiles=chapterFiles.filter(name=>!expectedChapterFiles.includes(name));
requireThat(missingChapterFiles.length===0,'Missing Exodus chapter sources: '+rangeLabel(missingChapterFiles),'exodus_source');
requireThat(unexpectedChapterFiles.length===0,'Unexpected Exodus chapter sources: '+rangeLabel(unexpectedChapterFiles),'exodus_source');
const validSourceChapters=new Set();
let readingMapVerseCount=0;
function normalizeMapReference(value,chapter){
  let text=value.replace(/\[([^\]]+)\]\([^)]*\)/g,'$1').replace(/[*`_]/g,'').trim().replace(/^vv?\.\s*/i,'').replace(/[–—]/g,'-');
  if(/^Exodus\s/i.test(text))return text;
  if(/^\d+:/.test(text))return 'Exodus '+text;
  return 'Exodus '+chapter+':'+text;
}
for(const file of expectedChapterFiles.filter(name=>chapterFiles.includes(name))){
  const chapter=Number(file.slice(0,2)),markdown=fs.readFileSync(path.join(CHAPTERS,file),'utf8'),initialIssueCount=issues.length;
  requireThat(new RegExp('^# Exodus '+chapter+':\\s+\\S','m').test(markdown),'Exodus '+chapter+' source title mismatch.','exodus_source');
  requireThat(!/\b(?:TODO|FIXME|PLACEHOLDER)\b/.test(markdown),'Unfinished marker in '+file+'.','exodus_source');
  const heading=/^##\s+Reading map\s*$/im.exec(markdown);
  requireThat(Boolean(heading),'Exodus '+chapter+' has no Reading map section.','exodus_source');
  if(!heading)continue;
  const rest=markdown.slice(heading.index+heading[0].length),end=rest.search(/^##\s+/m),map=end<0?rest:rest.slice(0,end);
  const references=[];
  for(const line of map.split(/\r?\n/)){
    if(/^\s*\|/.test(line)){
      const cell=line.split('|')[1]?.trim()||'';
      if(!cell||/^[:\s-]+$/.test(cell)||/^(?:passage|verse(?:s| range)?|section|range)\b/i.test(cell))continue;
      references.push(normalizeMapReference(cell,chapter));
    }else{
      // Also accept a conventional bullet reading map, e.g. **1-5:** ...
      const m=line.match(/^\s*[-*]\s+(?:\*\*)?((?:Exodus\s+)?\d+(?::\d+)?(?:\s*[-–—]\s*\d+(?::\d+)?)?)(?:\*\*)?\s*[:–—.]/i);
      if(m)references.push(normalizeMapReference(m[1],chapter));
    }
  }
  requireThat(references.length>0,'Exodus '+chapter+' reading map has no readable verse ranges.','exodus_source');
  const mapKeys=[];
  for(const reference of references){
    const verses=resolveChecked(reference,'Exodus '+chapter+' reading map','reading_map');
    requireThat(verses.every(v=>v.book==='Exodus'&&v.c===chapter),'Exodus '+chapter+' reading map includes another chapter: '+reference,'exodus_source');
    mapKeys.push(...verses.map(verseKey));
  }
  const expected=Object.keys(D.verses.Exodus[chapter]).map(v=>'Exodus '+chapter+':'+v);
  requireThat(new Set(mapKeys).size===mapKeys.length,'Exodus '+chapter+' reading map has overlapping ranges.','exodus_source');
  requireThat(mapKeys.length===expected.length&&expected.every(key=>mapKeys.includes(key)),
    'Exodus '+chapter+' reading map does not cover all '+expected.length+' verses exactly once.','exodus_source');
  if(issues.length===initialIssueCount){validSourceChapters.add(chapter);readingMapVerseCount+=expected.length;}
}


return {auditFiles,audits,auditsByChapter,validAuditChapters,validSourceChapters,auditedVerseCount,auditPassageCount,readingMapVerseCount,missingAudits,missingChapterFiles};
}
const exodus=validateExodus();

function validateLeviticus(){
// Initial Leviticus review: a record is a declared editorial review, not proof
// that every possible prophetic/typological interpretation has been catalogued.
const auditFiles=fs.readdirSync(DATA).filter(name=>/^leviticus-audit-.*\.json$/.test(name)).sort();
const audits=[];
for(const name of auditFiles){
  const data=readJSON(path.join(DATA,name),[]);
  if(!requireThat(Array.isArray(data),name+' must contain an array.','leviticus_audit'))continue;
  for(const item of data)audits.push({...item,audit_source:'source/data/'+name});
}
const auditsByChapter=new Map(),validAuditChapters=new Set();
let auditedVerseCount=0,auditPassageCount=0;
for(const item of audits){
  const chapter=Number(item.chapter);
  if(!requireThat(Number.isInteger(chapter)&&chapter>=1&&chapter<=27,'Invalid Leviticus audit chapter: '+item.chapter,'leviticus_audit'))continue;
  const group=auditsByChapter.get(chapter)||[];group.push(item);auditsByChapter.set(chapter,group);
  const initialIssueCount=issues.length;
  const expectedKeys=Object.keys(D.verses.Leviticus[chapter]).map(v=>'Leviticus '+chapter+':'+v);
  const raw=item.reviewed_verses;
  let reviewedKeys=[],declaredCount=null;
  // Accept either explicit verse/range lists or a declared integer count.
  // Reading-map coverage below is independently verified in both cases.
  if(Number.isInteger(raw))declaredCount=raw;
  else{
    const parts=Array.isArray(raw)?raw:typeof raw==='string'?[raw]:[];
    requireThat(parts.length>0,'Leviticus '+chapter+' has no reviewed_verses declaration.','leviticus_audit');
    for(const part of parts){
      let reference;
      if(Number.isInteger(part))reference='Leviticus '+chapter+':'+part;
      else if(typeof part==='string'){
        const trimmed=part.trim().replace(/[–—]/g,'-');
        reference=/^Leviticus\s/i.test(trimmed)?trimmed:/^\d+(?:-\d+)?$/.test(trimmed)?'Leviticus '+chapter+':'+trimmed:'Leviticus '+trimmed;
      }else{
        requireThat(false,'Leviticus '+chapter+' has an unsupported reviewed_verses item.','leviticus_audit');continue;
      }
      const resolved=resolveChecked(reference,'Leviticus '+chapter+' reviewed_verses','audit');
      requireThat(resolved.every(v=>v.book==='Leviticus'&&v.c===chapter),'Leviticus '+chapter+' review lists verses from another chapter.','leviticus_audit');
      reviewedKeys.push(...resolved.map(verseKey));
    }
    declaredCount=reviewedKeys.length;
    requireThat(new Set(reviewedKeys).size===reviewedKeys.length,'Leviticus '+chapter+' reviewed_verses contains duplicate verses.','leviticus_audit');
    requireThat(expectedKeys.every(key=>reviewedKeys.includes(key))&&reviewedKeys.every(key=>expectedKeys.includes(key)),
      'Leviticus '+chapter+' reviewed_verses does not cover its complete KJV chapter.','leviticus_audit');
  }
  requireThat(declaredCount===expectedKeys.length,'Leviticus '+chapter+' declares '+declaredCount+' reviewed verses; KJV has '+expectedKeys.length+'.','leviticus_audit');
  requireThat(typeof item.chapter_title==='string'&&item.chapter_title.trim().length>0,'Leviticus '+chapter+' audit has no title.','leviticus_audit');
  requireThat(Array.isArray(item.passages),'Leviticus '+chapter+' passages must be an array.','leviticus_audit');
  for(const passage of Array.isArray(item.passages)?item.passages:[]){
    auditPassageCount++;
    const label='Leviticus '+chapter+' audit';
    requireThat(passage.book==='Leviticus',label+' passage has the wrong book.','leviticus_audit');
    const verses=resolveChecked(passage.reference,label,'audit');
    requireThat(verses.length>0&&verses.every(v=>v.book==='Leviticus'&&v.c===chapter),
      label+' primary reference must belong to its assigned chapter: '+passage.reference,'leviticus_audit');
    for(const field of ['kind','focus','explanation','status','confidence']){
      requireThat(typeof passage[field]==='string'&&passage[field].trim().length>0,label+' passage lacks '+field+': '+passage.reference,'leviticus_audit');
    }
    requireThat(Array.isArray(passage.cross_references||[]),label+' cross_references must be an array.','leviticus_audit');
    for(const reference of Array.isArray(passage.cross_references)?passage.cross_references:[]){
      resolveChecked(reference,label,'audit');
    }
  }
  if(Array.isArray(item.passages)&&item.passages.length===0){
    requireThat(typeof item.no_new_prediction_note==='string'&&item.no_new_prediction_note.trim().length>0,
      'Leviticus '+chapter+' needs a note explaining its empty passage list.','leviticus_audit');
  }
  if(issues.length===initialIssueCount){validAuditChapters.add(chapter);auditedVerseCount+=expectedKeys.length;}
}
const missingAudits=Array.from({length:27},(_,i)=>i+1).filter(ch=>!auditsByChapter.has(ch));
requireThat(audits.length===27,'Expected exactly 27 Leviticus audit records; found '+audits.length+'.','leviticus_audit');
requireThat(missingAudits.length===0,'Missing Leviticus audit chapters: '+rangeLabel(missingAudits),'leviticus_audit');
for(const [chapter,items] of auditsByChapter){
  if(!requireThat(items.length===1,'Duplicate Leviticus audit records for chapter '+chapter+'.','leviticus_audit'))validAuditChapters.delete(chapter);
}

// Reading maps must account for each verse once, not merely name every chapter.
const CHAPTERS=path.join(ROOT,'source/leviticus-chapters');
const chapterFiles=fs.existsSync(CHAPTERS)?fs.readdirSync(CHAPTERS).filter(name=>/^\d+\.md$/.test(name)).sort():[];
const expectedChapterFiles=Array.from({length:27},(_,i)=>String(i+1).padStart(2,'0')+'.md');
const missingChapterFiles=expectedChapterFiles.filter(name=>!chapterFiles.includes(name));
const unexpectedChapterFiles=chapterFiles.filter(name=>!expectedChapterFiles.includes(name));
requireThat(missingChapterFiles.length===0,'Missing Leviticus chapter sources: '+rangeLabel(missingChapterFiles),'leviticus_source');
requireThat(unexpectedChapterFiles.length===0,'Unexpected Leviticus chapter sources: '+rangeLabel(unexpectedChapterFiles),'leviticus_source');
const validSourceChapters=new Set();
let readingMapVerseCount=0;
function normalizeMapReference(value,chapter){
  let text=value.replace(/\[([^\]]+)\]\([^)]*\)/g,'$1').replace(/[*`_]/g,'').trim().replace(/^vv?\.\s*/i,'').replace(/[–—]/g,'-');
  if(/^Leviticus\s/i.test(text))return text;
  if(/^\d+:/.test(text))return 'Leviticus '+text;
  return 'Leviticus '+chapter+':'+text;
}
for(const file of expectedChapterFiles.filter(name=>chapterFiles.includes(name))){
  const chapter=Number(file.slice(0,2)),markdown=fs.readFileSync(path.join(CHAPTERS,file),'utf8'),initialIssueCount=issues.length;
  requireThat(new RegExp('^# Leviticus '+chapter+':\\s+\\S','m').test(markdown),'Leviticus '+chapter+' source title mismatch.','leviticus_source');
  requireThat(!/\b(?:TODO|FIXME|PLACEHOLDER)\b/.test(markdown),'Unfinished marker in '+file+'.','leviticus_source');
  const heading=/^##\s+Reading map\s*$/im.exec(markdown);
  requireThat(Boolean(heading),'Leviticus '+chapter+' has no Reading map section.','leviticus_source');
  if(!heading)continue;
  const rest=markdown.slice(heading.index+heading[0].length),end=rest.search(/^##\s+/m),map=end<0?rest:rest.slice(0,end);
  const references=[];
  for(const line of map.split(/\r?\n/)){
    if(/^\s*\|/.test(line)){
      const cell=line.split('|')[1]?.trim()||'';
      if(!cell||/^[:\s-]+$/.test(cell)||/^(?:passage|verse(?:s| range)?|section|range)\b/i.test(cell))continue;
      references.push(normalizeMapReference(cell,chapter));
    }else{
      // Also accept a conventional bullet reading map, e.g. **1-5:** ...
      const m=line.match(/^\s*[-*]\s+(?:\*\*)?((?:Leviticus\s+)?\d+(?::\d+)?(?:\s*[-–—]\s*\d+(?::\d+)?)?)(?:\*\*)?\s*[:–—.]/i);
      if(m)references.push(normalizeMapReference(m[1],chapter));
    }
  }
  requireThat(references.length>0,'Leviticus '+chapter+' reading map has no readable verse ranges.','leviticus_source');
  const mapKeys=[];
  for(const reference of references){
    const verses=resolveChecked(reference,'Leviticus '+chapter+' reading map','reading_map');
    requireThat(verses.every(v=>v.book==='Leviticus'&&v.c===chapter),'Leviticus '+chapter+' reading map includes another chapter: '+reference,'leviticus_source');
    mapKeys.push(...verses.map(verseKey));
  }
  const expected=Object.keys(D.verses.Leviticus[chapter]).map(v=>'Leviticus '+chapter+':'+v);
  requireThat(new Set(mapKeys).size===mapKeys.length,'Leviticus '+chapter+' reading map has overlapping ranges.','leviticus_source');
  requireThat(mapKeys.length===expected.length&&expected.every(key=>mapKeys.includes(key)),
    'Leviticus '+chapter+' reading map does not cover all '+expected.length+' verses exactly once.','leviticus_source');
  if(issues.length===initialIssueCount){validSourceChapters.add(chapter);readingMapVerseCount+=expected.length;}
}


return {auditFiles,audits,auditsByChapter,validAuditChapters,validSourceChapters,auditedVerseCount,auditPassageCount,readingMapVerseCount,missingAudits,missingChapterFiles};
}
const leviticus=validateLeviticus();

// Preserve the difference between a manuscript/source review and a complete
// comparison with recorded teaching. Catalog rows are not reviewed recordings.
const genesisTeacherReview=readJSON(path.join(DATA,'genesis-teacher-review.json'),{});
const teacherRows=genesisTeacherReview.chapters||[];
requireThat(teacherRows.length===50&&Array.from({length:50},(_,i)=>i+1).every(ch=>teacherRows.filter(r=>r.chapter===ch&&r.manuscript_claim_review_complete===true).length===1),
 'Genesis teaching ledger must contain one completed manuscript claim review for each chapter.','source_review');
requireThat(genesisTeacherReview.full_series_comparison_complete===false,
 'The complete two-teacher series comparison must remain pending while Missler sessions are unreviewed.','source_review');
const teacherSessions=Object.values(genesisTeacherReview.sessions||{}).flat();
const teacherSessionIds=new Set(teacherSessions.map(s=>s.id));
for(const row of teacherRows)for(const id of [...(row.breaker_session_ids||[]),...(row.missler_session_ids||[])]){
 requireThat(teacherSessionIds.has(id),'Genesis teaching ledger refers to an unknown catalog session: '+id,'source_review');
}
// Caption review and audiovisual review are intentionally separate milestones.
const breakerReviewFiles=['genesis-breaker-transcript-review-B01-B11.json','genesis-breaker-transcript-review-B12-B23.json','genesis-breaker-transcript-review-B24-B34.json'];
const breakerTranscriptReviews=breakerReviewFiles.flatMap(name=>readJSON(path.join(DATA,name),[]));
const breakerRetrieval=readJSON(path.join(DATA,'genesis-breaker-transcript-retrieval.json'),{});
const breakerSessions=genesisTeacherReview.sessions?.breaker||[];
const timeSeconds=value=>String(value).split(':').reduce((n,part)=>n*60+Number(part),0);
requireThat(breakerTranscriptReviews.length===34&&new Set(breakerTranscriptReviews.map(r=>r.session_id)).size===34,
 'Expected exactly 34 distinct Breaker caption-review records.','source_review');
requireThat(genesisTeacherReview.breaker_transcript_comparison_complete===true&&genesisTeacherReview.counts?.breaker_transcripts_fully_read===34,
 'The Breaker caption-review completion flags must agree with all 34 session records.','source_review');
requireThat(breakerRetrieval.successful_retrievals===34&&breakerRetrieval.failed_retrievals===0&&breakerRetrieval.reported_credits_used===170&&breakerRetrieval.approved_credit_ceiling===170,
 'Transcript retrieval count and reported credit usage must match the approved completed batch.','source_review');
requireThat((breakerRetrieval.sessions||[]).reduce((n,r)=>n+r.reported_credits_used,0)===170,
 'Per-session reported credits must sum to 170.','source_review');
for(const review of breakerTranscriptReviews){
 const label=review.session_id,session=breakerSessions.find(s=>s.id===label),retrieval=(breakerRetrieval.sessions||[]).find(s=>s.session_id===label);
 requireThat(Boolean(session&&retrieval),'Unknown or unretrieved transcript review: '+label,'source_review');
 requireThat(review.full_available_transcript_read===true&&review.review_method==='full_available_caption_transcript',label+' must state the actual completed caption-review method.','source_review');
 requireThat(review.video_url===session?.url&&review.video_url===retrieval?.video_url,label+' source URL differs across review and retrieval records.','source_review');
 requireThat(timeSeconds(review.first_timestamp)===timeSeconds(retrieval?.first_caption_timestamp)&&timeSeconds(review.last_timestamp)===timeSeconds(retrieval?.last_caption_timestamp),
  label+' reviewed caption bounds differ from the retrieved transcript.','source_review');
 requireThat(session?.content_reviewed===true&&session?.audio_video_reviewed===false&&session?.review_method==='full_available_caption_transcript',
  label+' catalog status must distinguish caption reading from audiovisual review.','source_review');
 for(const chapter of session?.chapters||[])requireThat((review.manuscript_chapters_checked||[]).map(Number).includes(chapter),label+' has no checked manuscript mapping for Genesis '+chapter,'source_review');
 for(const finding of review.key_findings||[]){
  for(const reference of finding.scripture_refs||[])resolveChecked(reference,label+' teacher comparison','teacher_review');
  let linkedCorrectly=false;
  try{const url=new URL(finding.timestamp_url),base=new URL(review.video_url);linkedCorrectly=url.origin===base.origin&&url.pathname===base.pathname&&url.searchParams.get('v')===base.searchParams.get('v')&&url.searchParams.get('t')===timeSeconds(finding.timestamp_start)+'s';}catch{}
  requireThat(linkedCorrectly,label+' timestamp link does not match its recording and stated timestamp.','source_review');
  requireThat(timeSeconds(finding.timestamp_start)>=timeSeconds(review.first_timestamp)&&timeSeconds(finding.timestamp_start)<=timeSeconds(review.last_timestamp),label+' finding is outside available caption bounds.','source_review');
 }
}
for(const row of teacherRows){
 requireThat(row.breaker_transcript_comparison_complete===true&&(row.breaker_session_ids||[]).every(id=>breakerTranscriptReviews.some(r=>r.session_id===id&&r.full_available_transcript_read)),
  'Genesis '+row.chapter+' caption status lacks complete supporting session records.','source_review');
 requireThat(row.recorded_teaching_content_review_complete===false,'Genesis '+row.chapter+' must not imply the unreviewed Missler series is complete.','source_review');
}
requireThat((genesisTeacherReview.sessions?.missler||[]).every(s=>s.content_reviewed===false),'Missler recording content remains unreviewed in this edition.','source_review');
requireThat(!fs.existsSync(path.join(ROOT,'teacher-transcripts'))&&!fs.readdirSync(DATA).some(name=>/^B\d\d\.txt$/.test(name)),
 'Raw third-party caption transcripts must remain outside the distributed source folder.','source_review');
const priorArtReview=readJSON(path.join(DATA,'artwork-validation.json'),{});
const exodusArtReview=readJSON(path.join(DATA,'artwork-validation-exodus.json'),{});
const leviticusArtReview=readJSON(path.join(DATA,'artwork-validation-leviticus.json'),{});
requireThat(leviticusArtReview.status==='PASS'&&leviticusArtReview.paintings_reviewed===27,'All 27 Leviticus paintings require a completed visual review.','artwork_review');
requireThat(priorArtReview.status==='PASS'&&priorArtReview.paintings_reviewed===116,
 'The retained review of the original 116 opening paintings is required.','artwork_review');
requireThat(exodusArtReview.status==='PASS'&&exodusArtReview.paintings_reviewed===40,
 'All 40 Exodus paintings require a completed visual review.','artwork_review');

const outlines=readJSON(path.join(DATA,'outline-assets.json'),[]),ledger=[];
for(const book of books){
  const outline=outlines.find(item=>item.book===book.name),covered=new Set();
  requireThat(Boolean(outline),'Missing survey outline for '+book.name+'.','survey');
  for(const [range] of outline?.rows||[]){
    for(const verse of resolveChecked(range.startsWith(book.name)?range:book.name+' '+range,'Outline '+book.name,'outline'))covered.add(verse.c);
  }
  for(let chapter=1;chapter<=book.chapters;chapter++){
    requireThat(covered.has(chapter),'Survey outline misses '+book.name+' '+chapter+'.','survey');
    const state=book.name==='Genesis'?{validAuditChapters,validSourceChapters,auditsByChapter}:book.name==='Exodus'?exodus:book.name==='Leviticus'?leviticus:null;
    const complete=Boolean(state&&state.validAuditChapters.has(chapter)&&state.validSourceChapters.has(chapter));
    ledger.push({book:book.name,chapter,covered_by_survey_outline:covered.has(chapter),primary_register_entries:[...(entryChapter.get(book.name+' '+chapter)||[])],
      initial_chapter_review:complete?'Complete':'Pending',chapter_commentary_complete:Boolean(state&&state.validSourceChapters.has(chapter)),
      reviewed_verse_count:complete?Object.keys(D.verses[book.name][chapter]).length:0,
      exhaustive_verse_audit:complete?'Initial chapter review complete; independent exhaustive inventory verification pending':'Pending',
      teacher_verse_by_verse_comparison:book.name==='Genesis'?'Breaker available-caption comparison complete; full Missler comparison pending':'Pending',source:book.source,
      chapter_source:complete?'source/'+book.name.toLowerCase()+'-chapters/'+String(chapter).padStart(2,'0')+'.md':null,
      audit_source:complete?state.auditsByChapter.get(chapter)[0].audit_source:null});
  }
}
requireThat(ledger.length===1189,'Expected 1,189 chapter ledger rows.','ledger');

// All 183 planned openings must exist as nonempty JPEGs in the release.
const artworkPlan=readJSON(path.join(DATA,'artwork-plan.json'),{artworks:[]});
const artwork=Array.isArray(artworkPlan?.artworks)?artworkPlan.artworks:[];
requireThat(artwork.length===183,'Expected 183 planned opening illustrations; found '+artwork.length+'.','artwork');
const bookArt=artwork.filter(a=>a.kind==='book'),chapterArt=artwork.filter(a=>a.kind==='chapter');
requireThat(bookArt.length===66&&D.books.every(book=>bookArt.filter(a=>a.book===book).length===1),'Artwork plan must contain one opening for each of the 66 books.','artwork');
requireThat(chapterArt.length===117,'Expected 117 chapter-opening paintings.','artwork');
for(const [book,count] of [['Genesis',50],['Exodus',40],['Leviticus',27]])requireThat(Array.from({length:count},(_,i)=>i+1).every(ch=>chapterArt.filter(a=>a.book===book&&Number(a.chapter)===ch).length===1),
  'Artwork plan must contain one opening for each '+book+' chapter.','artwork');
requireThat(new Set(artwork.map(a=>a.filename)).size===artwork.length,'Artwork plan has duplicate filenames.','artwork');
const missingArtwork=[];
for(const art of artwork){
  requireThat(typeof art.filename==='string'&&path.basename(art.filename)===art.filename,'Invalid artwork filename: '+art.filename,'artwork');
  if(typeof art.filename!=='string')continue;
  art.asset='assets/paintings/'+art.filename.replace(/\.png$/i,'.jpg');
  const absolute=path.join(ROOT,art.asset);
  if(!fs.existsSync(absolute)){missingArtwork.push(art.asset);continue;}
  const bytes=fs.readFileSync(absolute);
  requireThat(bytes.length>3&&bytes[0]===0xff&&bytes[1]===0xd8&&bytes[2]===0xff,'Opening illustration is not a nonempty JPEG: '+art.asset,'artwork');
}
requireThat(missingArtwork.length===0,'Missing '+missingArtwork.length+' planned opening illustration files.','artwork');

// A small structural reader for this generated, escaped HTML. No new runtime
// dependency is required to rebuild or validate the user's source bundle.
const decode=s=>String(s).replace(/&(?:amp|quot|apos|lt|gt|#39|#(\d+)|#x([\da-f]+));/gi,(m,d,h)=>{
  if(d)return String.fromCodePoint(Number(d));if(h)return String.fromCodePoint(parseInt(h,16));
  return {'&amp;':'&','&quot;':'"','&apos;':"'",'&lt;':'<','&gt;':'>','&#39;':"'"}[m.toLowerCase()]||m;
});
const voidTags=new Set(['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr']);
const documentCache=new Map();
function readDocument(file){
  if(documentCache.has(file))return documentCache.get(file);
  if(!fs.existsSync(file))return null;
  const html=fs.readFileSync(file,'utf8'),nodes=[],stack=[],ids=new Set();
  const clean=html.replace(/<!--[\s\S]*?-->/g,'').replace(/(<(?:script|style)\b[^>]*>)[\s\S]*?(<\/(?:script|style)>)/gi,'$1$2');
  for(const match of clean.matchAll(/<(\/?)([a-z][\w:-]*)\b([^<>]*?)>/gi)){
    const closing=Boolean(match[1]),tag=match[2].toLowerCase();
    if(closing){for(let i=stack.length-1;i>=0;i--)if(stack[i].tag===tag){stack.length=i;break;}continue;}
    const attrs={};
    for(const a of match[3].matchAll(/([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g))attrs[a[1].toLowerCase()]=decode(a[2]??a[3]??a[4]??'');
    const node={tag,attrs,parent:stack.at(-1)||null};nodes.push(node);
    if(attrs.id){requireThat(!ids.has(attrs.id),'Duplicate HTML id '+attrs.id+' in '+path.relative(ROOT,file),'html');ids.add(attrs.id);}
    if(!voidTags.has(tag)&&!match[3].trim().endsWith('/'))stack.push(node);
  }
  const result={file,html,nodes,ids};documentCache.set(file,result);return result;
}
const hasClass=(node,name)=>(node.attrs.class||'').split(/\s+/).includes(name);
const ancestor=(node,predicate)=>{for(let p=node.parent;p;p=p.parent)if(predicate(p))return p;return null;};
const descendant=(node,parent)=>Boolean(ancestor(node,p=>p===parent));
const requiredHTML=['index.html','Genesis-Study.html','Exodus-Study.html','Leviticus-Study.html','Leviticus-Visual-Atlas.html','KJV-Prophecy-Passages.html','README.html'];
for(const name of requiredHTML)requireThat(fs.existsSync(path.join(ROOT,name)),'Missing release HTML file '+name+'.','html');
const htmlFiles=unique([...requiredHTML,...fs.readdirSync(ROOT).filter(name=>/\.html$/i.test(name))]).filter(name=>fs.existsSync(path.join(ROOT,name)));
const documents=htmlFiles.map(name=>readDocument(path.join(ROOT,name)));
let localReferences=0,fragmentReferences=0,cssReferences=0;
const linkedCSS=new Set(),missingLocalFiles=new Set();
function checkURL(raw,baseFile,label){
  const value=String(raw||'').trim();
  if(!value||/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(value))return;
  const hash=value.indexOf('#'),fragment=hash>=0?value.slice(hash+1):'',withoutFragment=hash>=0?value.slice(0,hash):value;
  const pathname=withoutFragment.split('?')[0];
  let decodedPath=pathname,decodedFragment=fragment;
  try{decodedPath=decodeURIComponent(pathname);decodedFragment=decodeURIComponent(fragment);}catch{requireThat(false,'Malformed local URL '+value+' in '+label,'html');return;}
  const target=decodedPath?path.resolve(path.dirname(baseFile),decodedPath):baseFile;
  requireThat(target===ROOT||target.startsWith(ROOT+path.sep),'Local reference escapes the release folder: '+value+' in '+label,'html');
  if(decodedPath){
    localReferences++;
    if(!fs.existsSync(target)){
      if(mode!=='source'||!allowedMissingPDFs.has(target))missingLocalFiles.add(path.relative(ROOT,target));
      return;
    }
    if(/\.css$/i.test(target))linkedCSS.add(target);
  }
  if(decodedFragment&&/\.html$/i.test(target)){
    fragmentReferences++;
    const doc=readDocument(target);
    requireThat(Boolean(doc?.ids.has(decodedFragment)),'Missing HTML anchor #'+decodedFragment+' in '+path.relative(ROOT,target)+' (from '+label+').','html');
  }
}
for(const doc of documents){
  requireThat(!/\b(?:TODO|FIXME|PLACEHOLDER)\b/.test(doc.html),'Unfinished marker in '+path.basename(doc.file)+'.','html');
  for(const node of doc.nodes){
    for(const attr of ['src','href','poster','data'])if(node.attrs[attr])checkURL(node.attrs[attr],doc.file,path.basename(doc.file));
    if(node.attrs.srcset)for(const candidate of node.attrs.srcset.split(','))checkURL(candidate.trim().split(/\s+/)[0],doc.file,path.basename(doc.file));
  }
}
for(const cssFile of linkedCSS){
  const css=fs.readFileSync(cssFile,'utf8').replace(/\/\*[\s\S]*?\*\//g,'');
  for(const match of css.matchAll(/url\(\s*['"]?([^'"\s)]+)['"]?\s*\)/gi)){cssReferences++;checkURL(match[1],cssFile,path.relative(ROOT,cssFile));}
}
requireThat(missingLocalFiles.size===0,'Missing local references: '+[...missingLocalFiles].join(', '),'html');
const illustrationCounts={};
for(const name of ['index.html','Genesis-Study.html','Exodus-Study.html','Leviticus-Study.html']){
  const doc=readDocument(path.join(ROOT,name));if(!doc)continue;
  const figures=doc.nodes.filter(n=>n.tag==='figure'&&hasClass(n,'opening-art'));
  const bookFigures=figures.filter(n=>hasClass(n,'book-art')),chapterFigures=figures.filter(n=>hasClass(n,'chapter-art'));
  const standalone=name==='index.html'?null:name.split('-')[0];
  const expectedBooks=standalone?[standalone]:D.books;
  const expanded=standalone?[[standalone,({Genesis:50,Exodus:40,Leviticus:27}[standalone])]]:[['Genesis',50],['Exodus',40],['Leviticus',27]];
  const expectedChapterCount=expanded.reduce((n,[book,count])=>n+count,0);
  requireThat(bookFigures.length===expectedBooks.length,name+' has '+bookFigures.length+' book-opening figures; expected '+expectedBooks.length+'.','html_artwork');
  requireThat(chapterFigures.length===expectedChapterCount,name+' has '+chapterFigures.length+' chapter-opening figures; expected '+expectedChapterCount+'.','html_artwork');
  for(const book of expectedBooks){
    const matches=bookFigures.filter(n=>ancestor(n,p=>p.tag==='section'&&hasClass(p,'book'))?.attrs['data-book']===book);
    requireThat(matches.length===1,name+' must show exactly one opening illustration in '+book+'.','html_artwork');
    const art=bookArt.find(a=>a.book===book);
    for(const fig of matches){
      const img=doc.nodes.find(n=>n.tag==='img'&&descendant(n,fig));
      requireThat(Boolean(img&&img.attrs.src===art?.asset&&img.attrs.alt?.trim()),name+' has the wrong or unlabeled opening image for '+book+'.','html_artwork');
    }
  }
  for(const [book,count] of expanded)for(let chapter=1;chapter<=count;chapter++){
    const matches=chapterFigures.filter(n=>{
      const article=ancestor(n,p=>p.tag==='article'&&hasClass(p,'chapter-study'));
      return article?.attrs['data-study-book']===book&&Number(article?.attrs['data-chapter'])===chapter;
    });
    requireThat(matches.length===1,name+' must show exactly one opening illustration in '+book+' '+chapter+'.','html_artwork');
    const art=chapterArt.find(a=>a.book===book&&Number(a.chapter)===chapter);
    for(const fig of matches){
      const img=doc.nodes.find(n=>n.tag==='img'&&descendant(n,fig));
      requireThat(Boolean(img&&img.attrs.src===art?.asset&&img.attrs.alt?.trim()),name+' has the wrong or unlabeled image for '+book+' '+chapter+'.','html_artwork');
    }
    requireThat(doc.ids.has(book.toLowerCase()+'-chapter-'+chapter),name+' is missing the '+book+' '+chapter+' article anchor.','html');
  }
  if(standalone){
    requireThat(doc.nodes.filter(n=>n.tag==='section'&&hasClass(n,'book')).every(n=>n.attrs['data-book']===standalone),standalone+' volume contains another book study.','html');
    requireThat(doc.nodes.filter(n=>n.tag==='article'&&hasClass(n,'chapter-study')).every(n=>n.attrs['data-study-book']===standalone),standalone+' volume contains another book chapter.','html');
    requireThat(doc.nodes.filter(n=>n.tag==='section'&&hasClass(n,'register-group')).every(n=>n.attrs['data-register-book']===standalone),standalone+" volume contains another book's register group.",'html');
  }
  illustrationCounts[name]={book_opening_figures:bookFigures.length,chapter_opening_figures:chapterFigures.length};
}

const companion=readJSON(path.join(DATA,'registered-verse-keys.json'),{});
requireThat(companion.primary_entry_count===entries.length,'Companion register count is stale.','companion');
requireThat(Array.isArray(companion.keys),'Companion verse keys are missing.','companion');
if(Array.isArray(companion.keys)){
  requireThat(companion.keys.length===new Set(companion.keys).size,'Companion has duplicate verses.','companion');
  requireThat(companion.keys.length===companion.unique_verse_count,'Companion verse count mismatch.','companion');
}
for(const book of companion.books||[])for(const chapter of book.chapters||[])for(const verse of chapter.verses||[]){
  requireThat(verse.text===D.verses[book.book]?.[chapter.chapter]?.[verse.verse],
    'Companion text mismatch '+book.book+' '+chapter.chapter+':'+verse.verse,'companion');
}

fs.mkdirSync(reportDir,{recursive:true});
fs.writeFileSync(path.join(reportDir,'chapter-coverage.json'),JSON.stringify(ledger,null,2));
const columns=['book','chapter','covered_by_survey_outline','primary_register_entries','initial_chapter_review','chapter_commentary_complete','reviewed_verse_count','exhaustive_verse_audit','teacher_verse_by_verse_comparison','chapter_source','audit_source'];
const csv=value=>'"'+String(Array.isArray(value)?value.join('; '):value??'').replaceAll('"','""')+'"';
fs.writeFileSync(path.join(reportDir,'chapter-coverage.csv'),[columns.join(','),...ledger.map(row=>columns.map(key=>csv(row[key])).join(','))].join('\n')+'\n');
const errors=issues.map(issue=>issue.message),errorCounts={};
for(const issue of issues)errorCounts[issue.category]=(errorCounts[issue.category]||0)+1;
const completedGenesis=ledger.filter(row=>row.book==='Genesis'&&row.initial_chapter_review==='Complete').length;
const report={date:'2026-12-04',edition:'1.3.0',books:books.length,chapters:ledger.length,register_entries:entries.length,
  validation_mode:mode,required_pdf_files:requiredPDFs,omitted_generated_pdfs:omittedPDFs,
  reference_strings_checked:Object.values(referenceCounts).reduce((a,b)=>a+b,0),reference_counts:referenceCounts,
  genesis_audit_files:auditFiles,genesis_audit_records:audits.length,genesis_initial_chapters_reviewed:completedGenesis,
  genesis_declared_reviewed_verses:auditedVerseCount,genesis_reading_map_verses:readingMapVerseCount,genesis_audit_passages:auditPassageCount,
  genesis_missing_audit_chapters:missingAudits,genesis_missing_source_files:missingChapterFiles,
  genesis_manuscript_claim_reviews:teacherRows.filter(r=>r.manuscript_claim_review_complete).length,
  genesis_full_recorded_series_comparison_complete:genesisTeacherReview.full_series_comparison_complete,
  genesis_breaker_transcripts_fully_read:breakerTranscriptReviews.length,
  genesis_breaker_transcript_comparison_complete:genesisTeacherReview.breaker_transcript_comparison_complete,
  visual_reviewed_opening_illustrations:(priorArtReview.paintings_reviewed||0)+(exodusArtReview.paintings_reviewed||0)+(leviticusArtReview.paintings_reviewed||0),
  exodus_audit_records:exodus.audits.length,exodus_initial_chapters_reviewed:ledger.filter(row=>row.book==='Exodus'&&row.initial_chapter_review==='Complete').length,
  exodus_declared_reviewed_verses:exodus.auditedVerseCount,exodus_reading_map_verses:exodus.readingMapVerseCount,exodus_audit_passages:exodus.auditPassageCount,
  exodus_missing_audit_chapters:exodus.missingAudits,exodus_missing_source_files:exodus.missingChapterFiles,
  leviticus_audit_records:leviticus.audits.length,leviticus_initial_chapters_reviewed:ledger.filter(row=>row.book==='Leviticus'&&row.initial_chapter_review==='Complete').length,
  leviticus_declared_reviewed_verses:leviticus.auditedVerseCount,leviticus_reading_map_verses:leviticus.readingMapVerseCount,leviticus_audit_passages:leviticus.auditPassageCount,
  leviticus_missing_audit_chapters:leviticus.missingAudits,leviticus_missing_source_files:leviticus.missingChapterFiles,
  planned_opening_illustrations:artwork.length,opening_illustrations_present:artwork.length-missingArtwork.length,
  opening_artwork_missing_files:missingArtwork,html_illustration_counts:illustrationCounts,
  local_html_asset_links_checked:localReferences,local_html_fragment_links_checked:fragmentReferences,css_asset_links_checked:cssReferences,
  companion_unique_verses:companion.unique_verse_count,error_counts:errorCounts,errors,status:errors.length?'FAIL':'PASS',release_ready:mode==='release'&&errors.length===0,
  scope:'Checks KJV source checksum, reference bounds, 66 survey outlines, one initial review record and complete verse reading map for all 50 Genesis, 40 Exodus, and 27 Leviticus chapters, 183 JPEG opening assets, figure placement, local file/anchor links, and companion text equality. Initial editorial review declarations do not certify an exhaustive inventory of all possible prophetic or typological interpretations. All 34 Breaker available-caption review declarations, source URLs, timestamp locators, and chapter mappings are checked for consistency; this does not verify the accuracy or audiovisual completeness of captions. Full Missler comparison remains pending. PDF layout and image accuracy require separate visual review.'};
const reportName=mode==='source'?'validation-source-report.json':'validation-report.json';
fs.writeFileSync(path.join(reportDir,reportName),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({...report,opening_artwork_missing_files:missingArtwork.length>12?[...missingArtwork.slice(0,12),'... see '+reportName+' for the full list']:missingArtwork,errors:errors.length>30?[...errors.slice(0,30),'... see '+reportName+' for all '+errors.length+' issues']:errors},null,2));
if(errors.length)process.exitCode=1;
