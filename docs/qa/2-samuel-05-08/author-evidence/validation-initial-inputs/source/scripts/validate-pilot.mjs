#!/usr/bin/env node
// Structural validation for an explicitly assigned manuscript/audit/visual-plan
// range. This does not register a book, build an edition, or certify review work.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {createResolver} from './scripture.mjs';

const SCRIPT_ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
const KJV_SHA256='ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5';
const BOOKS=['Genesis','Exodus','Leviticus','Numbers','Deuteronomy','Joshua','Judges','Ruth','1 Samuel','2 Samuel','1 Kings','2 Kings','1 Chronicles','2 Chronicles','Ezra','Nehemiah','Esther','Job','Psalms','Proverbs','Ecclesiastes','Song of Solomon','Isaiah','Jeremiah','Lamentations','Ezekiel','Daniel','Hosea','Joel','Amos','Obadiah','Jonah','Micah','Nahum','Habakkuk','Zephaniah','Haggai','Zechariah','Malachi','Matthew','Mark','Luke','John','Acts','Romans','1 Corinthians','2 Corinthians','Galatians','Ephesians','Philippians','Colossians','1 Thessalonians','2 Thessalonians','1 Timothy','2 Timothy','Titus','Philemon','Hebrews','James','1 Peter','2 Peter','1 John','2 John','3 John','Jude','Revelation'];
const nonempty=value=>typeof value==='string'&&value.trim().length>0;
const object=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
const digest=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
const escapeRegex=value=>value.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const strings=value=>Array.isArray(value)&&value.every(nonempty);
const explanation=value=>nonempty(value)||(strings(value)&&value.length>0);
const validDate=value=>typeof value==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(value)&&!Number.isNaN(Date.parse(value))&&new Date(value).toISOString().slice(0,10)===value;
const safeRelative=value=>nonempty(value)&&!path.isAbsolute(value)&&!value.includes('\\')&&!value.split('/').some(p=>!p||p==='.'||p==='..');
const within=(root,file)=>file===root||file.startsWith(root+path.sep);
const key=verse=>`${verse.book} ${verse.c}:${verse.v}`;
const namesPattern=[...BOOKS,'Psalm','Song of Songs'].sort((a,b)=>b.length-a.length).map(escapeRegex).join('|');
const referencePart='\\d+(?::\\d+)?(?:\\s*[-–—−]\\s*\\d+(?::\\d+)?)?';
const prosePattern=new RegExp('\\b(?:'+namesPattern+')\\s+'+referencePart+'(?:\\s*[,;]\\s*(?:(?:'+namesPattern+')\\s+)?'+referencePart+')*','gi');

/** Read-only except for the caller's optional, separately confined report file. */
export function validatePilot({root=SCRIPT_ROOT,book,start,end}){
  root=path.resolve(root);
  const issues=[],files=new Map();
  let referenceCount=0,readingMapVerses=0,reviewedVerses=0;
  const add=(category,file,message)=>issues.push({category,path:file||null,message});
  const check=(condition,category,file,message)=>{if(!condition)add(category,file,message);return Boolean(condition);};
  function read(file,required=true){
    const absolute=path.join(root,file);
    try{
      if(!safeRelative(file)||!within(fs.realpathSync(root),fs.realpathSync(absolute))||!fs.lstatSync(absolute).isFile())
        throw Error('input must be a regular file inside the selected root');
      const bytes=fs.readFileSync(absolute);
      files.set(file,{path:file,bytes:bytes.length,sha256:digest(bytes)});
      return bytes;
    }catch(error){if(required)add('input',file,'Cannot read '+file+': '+error.message);return null;}
  }
  function json(file,fallback){
    const bytes=read(file);if(!bytes)return fallback;
    try{return JSON.parse(bytes.toString('utf8'));}
    catch(error){add('input',file,'Invalid JSON in '+file+': '+error.message);return fallback;}
  }
  function arrayFile(file){const value=json(file,[]);return check(Array.isArray(value),'input',file,'JSON fragment must be an array: '+file)?value:[];}
  function objectFile(file){const value=json(file,{});return check(object(value),'input',file,'JSON fragment must be an object: '+file)?value:{};}
  function list(directory){
    try{return fs.readdirSync(path.join(root,directory));}catch{return [];}
  }
  const pending=['teacher_comparison','independent_editorial_review','chapter_edition_rendering','private_asset_backup_restore','artwork_generation_review'];
  const report=(extra={})=>({validation_mode:'pilot-draft',status:issues.length?'FAIL':'PASS',book,input_root:root,
    chapters:{start,end},expected_verses:0,reading_map_verses:readingMapVerses,reviewed_verses:reviewedVerses,
    complete_book:false,release_ready:false,reference_strings_checked:referenceCount,
    kjv_sha256:KJV_SHA256,files_checked:[...files.values()].sort((a,b)=>a.path.localeCompare(b.path)),
    pending,scope:'Structural validation of only the selected manuscript, initial audit, source records, register proposals and visual plans. An initial author audit is not independent editorial review. Source metadata cannot prove a source was read or that an attribution is accurate. Reference scanning covers fully named citations and their numeric continuations; ambiguous shorthand still needs human review. Asset metadata does not certify visual accuracy, backup copies or restoration. No edition, release or completed book is asserted.',
    issues,errors:issues.map(issue=>(issue.path?issue.path+': ':'')+issue.message),...extra});

  // Validate derived Scripture against the immutable bytes, not only the
  // bundle's self-reported source checksum. Never rewrite either input.
  const raw=read('source/data/TEXT-PCE.txt'),bundle=read('assets/kjv-data.js');
  let D;
  if(raw)check(digest(raw)===KJV_SHA256,'scripture','source/data/TEXT-PCE.txt','Immutable KJV source checksum mismatch.');
  if(bundle){
    try{
      const match=bundle.toString('utf8').match(/^\s*window\.KJV_DATA\s*=\s*([\s\S]*?)\s*;?\s*$/);
      if(!match)throw Error('Expected the bundled window.KJV_DATA JSON assignment.');
      D=JSON.parse(match[1]);
    }catch(error){add('scripture','assets/kjv-data.js','Invalid canonical bundle: '+error.message);}
  }
  if(!check(object(D)&&Array.isArray(D.books)&&Array.isArray(D.chapters)&&object(D.verses),'scripture','assets/kjv-data.js','Canonical KJV data is missing or malformed.'))return report();
  check(JSON.stringify(D.books)===JSON.stringify(BOOKS),'scripture','assets/kjv-data.js','Canonical book names/order differ from the 66-book KJV.');
  check(D.source_sha256===KJV_SHA256,'scripture','assets/kjv-data.js','Derived KJV source checksum metadata mismatch.');
  if(raw&&digest(raw)===KJV_SHA256){
    const codes=[],expected={};let verses=0;
    for(const line of new TextDecoder('windows-1252').decode(raw).split(/\r?\n/)){
      if(!line.trim())continue;
      const m=line.match(/^(\S+) (\d+):(\d+) (.*)$/);
      if(!m){add('scripture','source/data/TEXT-PCE.txt','Unrecognized canonical verse line.');break;}
      if(!codes.includes(m[1]))codes.push(m[1]);
      const name=BOOKS[codes.indexOf(m[1])];
      const text=name==='Revelation'&&m[2]==='22'&&m[3]==='21'?m[4].replace(/\s*<<THE END\.>>$/,''):m[4];
      expected[name]??={};expected[name][m[2]]??={};expected[name][m[2]][m[3]]=text;verses++;
    }
    const counts=BOOKS.map(name=>Object.keys(expected[name]||{}).length);
    check(codes.length===66&&verses===31102&&counts.reduce((a,b)=>a+b,0)===1189,'scripture','source/data/TEXT-PCE.txt','Canonical source counts differ from 66 books, 1,189 chapters and 31,102 verses.');
    check(JSON.stringify(D.chapters)===JSON.stringify(counts),'scripture','assets/kjv-data.js','Derived canonical chapter counts differ from immutable Scripture.');
    check(JSON.stringify(D.verses)===JSON.stringify(expected),'scripture','assets/kjv-data.js','Derived canonical verses differ from immutable Scripture.');
  }
  const index=BOOKS.indexOf(book),canonicalCount=D.chapters[index];
  if(!check(index>=0,'assignment',null,'Unknown canonical book: '+book)||
     !check(Number.isInteger(start)&&Number.isInteger(end)&&start>=1&&end>=start&&end<=canonicalCount,'assignment',null,'Chapter range must be ordered integers within '+book+' 1–'+canonicalCount+'.'))return report();
  // An inconsistent canonical input is not a sound basis for further checks.
  if(issues.some(issue=>issue.category==='scripture'||issue.path==='source/data/TEXT-PCE.txt'||issue.path==='assets/kjv-data.js'))return report();
  const digits=Math.max(2,String(canonicalCount).length),pad=n=>String(n).padStart(digits,'0');
  const slug=book.toLowerCase().replace(/[^a-z0-9]+/g,'-'),range=pad(start)+'-'+pad(end);
  const assigned=Array.from({length:end-start+1},(_,i)=>start+i),assignedSet=new Set(assigned);
  const expectedKeys=chapter=>Object.keys(D.verses[book][chapter]).map(v=>`${book} ${chapter}:${v}`);
  const total=assigned.reduce((n,ch)=>n+expectedKeys(ch).length,0);
  const paths={audit:`source/data/${slug}-audit-${range}.json`,research:`source/data/research-${slug}-${range}.json`,
    prophecy:`source/data/prophecy-${slug}-${range}.json`,art:`source/data/artwork-plan-${slug}-${range}.json`,
    visuals:`source/data/visuals-${slug}-${range}.json`,review:`source/data/artwork-validation-${slug}-${range}.json`};
  let resolve;
  try{resolve=createResolver(D);}catch(error){add('scripture','assets/app.js',error.message);return report({expected_verses:total});}
  // Record the actual authoritative parser used by scripture.mjs. --root changes
  // the inputs, not the trusted executable code loaded by this module.
  const parserPath=fileURLToPath(new URL('../../assets/app.js',import.meta.url));
  const parserBytes=fs.readFileSync(parserPath);
  files.set('validator:assets/app.js',{path:'validator:assets/app.js',bytes:parserBytes.length,sha256:digest(parserBytes)});
  function ref(value,file,label,{chapter=null,assignedOnly=false}={}){
    referenceCount++;
    if(!check(nonempty(value),'reference',file,label+' needs a nonempty canonical reference.'))return [];
    try{
      const result=resolve(value);
      check(result.length>0,'reference',file,label+' resolves to no verses: '+value);
      if(chapter!==null)check(result.every(v=>v.book===book&&v.c===chapter),'reference',file,label+' primary reference must stay in '+book+' '+chapter+': '+value);
      if(assignedOnly)check(result.every(v=>v.book===book&&assignedSet.has(v.c)),'reference',file,label+' reference leaves the assigned chapter range: '+value);
      return result;
    }catch(error){add('reference',file,label+' — '+value+': '+error.message);return [];}
  }
  function sourceIds(value,file,label,required=false){
    if(value===undefined&&!required)return;
    if(!check(strings(value)&&value.length>0,'source',file,label+' source_ids must be a nonempty string array.'))return;
    check(new Set(value).size===value.length,'source',file,label+' has duplicate source_ids.');
    for(const id of value)check(sourceById.has(id),'source',file,label+' refers to unknown source ID '+id+'.');
  }
  const sources=arrayFile(paths.research),sourceById=new Map();
  for(const [i,item] of sources.entries()){
    const label='Research record '+(i+1);
    if(!check(object(item),'source',paths.research,label+' must be an object.'))continue;
    for(const field of ['id','title','used_for'])check(nonempty(item[field]),'source',paths.research,label+' lacks '+field+'.');
    if(nonempty(item.id)){
      check(!sourceById.has(item.id),'source',paths.research,'Duplicate research source ID '+item.id+'.');
      sourceById.set(item.id,item);
    }
    check(nonempty(item.url)||nonempty(item.path),'source',paths.research,label+' requires a source URL or path.');
    if(item.url!==undefined){try{const url=new URL(item.url);check(['http:','https:'].includes(url.protocol),'source',paths.research,label+' URL must use HTTP(S).');}catch{add('source',paths.research,label+' has an invalid source URL.');}}
    const metadata=item.source_metadata;
    if(check(object(metadata),'source',paths.research,label+' source_metadata must be an object.')){
      check(validDate(metadata.reviewed),'source',paths.research,label+' reviewed date must be a real YYYY-MM-DD date.');
      for(const field of ['medium','range_read'])check(nonempty(metadata[field]),'source',paths.research,label+' source_metadata lacks '+field+'.');
      check(explanation(metadata.limitations),'source',paths.research,label+' must state source review limitations.');
      if(item.quotations?.length||item.attributions?.length){
        check(nonempty(item.author),'source',paths.research,label+' needs an author for specific attribution.');
        check(strings(metadata.locators)&&metadata.locators.length>0,'source',paths.research,label+' requires exact page/section/timestamp locators for quotations or attributions.');
      }
    }
    if(item.path==='source/data/TEXT-PCE.txt'){
      check(item.sha256===KJV_SHA256,'source',paths.research,label+' KJV sha256 must identify the immutable source.');
      check(typeof item.encoding==='string'&&item.encoding.toLowerCase()==='windows-1252','source',paths.research,label+' KJV encoding must be Windows-1252.');
      const reviewed=ref(metadata?.range_read,paths.research,label+' KJV range_read');
      const keys=new Set(reviewed.map(key));
      check(assigned.every(ch=>expectedKeys(ch).every(k=>keys.has(k))),'source',paths.research,label+' KJV review scope must include every assigned verse.');
    }
  }
  check(sources.some(item=>object(item)&&item.path==='source/data/TEXT-PCE.txt'),'source',paths.research,'A primary immutable KJV source record is required.');

  const manuscriptTitles=new Map(),validMaps=new Set();
  const sourceDirectory=`source/${slug}-chapters`;
  for(const filename of list(sourceDirectory)){
    if(/^\d+\.md$/i.test(filename)){
      const chapter=Number(filename.slice(0,-3));
      check(chapter>=1&&chapter<=canonicalCount,'source',sourceDirectory+'/'+filename,'Chapter filename exceeds canonical book bounds.');
      if(assignedSet.has(chapter))check(filename===pad(chapter)+'.md','source',sourceDirectory+'/'+filename,'Assigned chapter filename must be '+pad(chapter)+'.md; aliases cannot satisfy an assignment.');
    }
  }
  for(const chapter of assigned){
    const file=`${sourceDirectory}/${pad(chapter)}.md`,bytes=read(file);if(!bytes)continue;
    const markdown=bytes.toString('utf8'),label=book+' '+chapter;
    const headings=[...markdown.matchAll(/^# (.+)$/gm)];
    const title=headings[0]?.[1].trim(),prefix=label+':';
    check(headings.length===1&&title?.startsWith(prefix)&&nonempty(title.slice(prefix.length)),'source',file,label+' requires one matching chapter title with a nonempty title suffix.');
    if(title?.startsWith(prefix))manuscriptTitles.set(chapter,title.slice(prefix.length).trim());
    check(!/\b(?:TODO|FIXME|PLACEHOLDER)\b/i.test(markdown),'source',file,'Unfinished manuscript marker.');
    const sections=[...markdown.matchAll(/^##\s+([^\r\n]+)\s*$/gm)];
    const getSection=names=>{
      const found=sections.filter(section=>names.some(name=>section[1].trim().toLowerCase()===name.toLowerCase()));
      check(found.length===1,'source',file,'Expected one '+names[0]+' section.');
      if(found.length!==1)return '';
      const at=sections.indexOf(found[0]),body=markdown.slice(found[0].index+found[0][0].length,sections[at+1]?.index??markdown.length).trim();
      check(nonempty(body),'source',file,names[0]+' section must not be empty.');return body;
    };
    const map=getSection(['Reading map']);
    for(const names of [['Exposition'],['Prophecy and Messianic connections'],['Cross-references'],['Study questions'],['Source notes','Checked teaching sources']])getSection(names);
    const before=issues.length,mapKeys=[];
    for(const line of map.split(/\r?\n/)){
      if(!line.trim())continue;
      let value;
      if(/^\s*\|/.test(line)){
        value=line.split('|')[1]?.trim()||'';
        if(/^[:\s-]+$/.test(value)||/^(?:passage|verses?|verse range|section|range)$/i.test(value))continue;
      }else if(/^\s*[-*]\s+/.test(line)){
        const cleaned=line.replace(/^\s*[-*]\s+/,'').replace(/\*\*/g,'');
        const match=cleaned.match(new RegExp('^((?:(?:'+escapeRegex(book)+')\\s+)?'+referencePart+')(?:\\s*[:—–.]|\\s+-\\s+)','i'));
        value=match?.[1];
      }else{add('reading_map',file,'Unrecognized reading-map row: '+line.trim());continue;}
      if(!check(nonempty(value),'reading_map',file,'Reading-map row needs a verse range.'))continue;
      value=value.replace(/\[([^\]]+)\]\([^)]*\)/g,'$1').replace(/[*`_]/g,'').trim().replace(/^vv?\.\s*/i,'').replace(/[–—−]/g,'-');
      if(!check(!/[;,]/.test(value),'reading_map',file,'Reading-map rows require one contiguous range; compound ranges can conceal duplicate verses.'))continue;
      const full=new RegExp('^'+escapeRegex(book)+'\\s+','i').test(value)?value:book+' '+(/^\d+:/.test(value)?value:chapter+':'+value);
      mapKeys.push(...ref(full,file,label+' reading map',{chapter}).map(key));
    }
    const expected=expectedKeys(chapter);
    check(mapKeys.length>0,'reading_map',file,label+' reading map has no verse ranges.');
    check(new Set(mapKeys).size===mapKeys.length,'reading_map',file,label+' reading map has overlapping verse ranges.');
    check(mapKeys.length===expected.length&&expected.every(k=>mapKeys.includes(k)),'reading_map',file,label+' reading map must cover all '+expected.length+' verses exactly once.');
    if(issues.length===before){validMaps.add(chapter);readingMapVerses+=expected.length;}
    for(const match of markdown.matchAll(prosePattern))ref(match[0],file,'Manuscript reference');
    for(const match of markdown.matchAll(/\[source:([^\]]+)\]/g))check(sourceById.has(match[1]),'source',file,'Manuscript references unknown source ID '+match[1]+'.');
    for(const match of markdown.matchAll(/\[([A-Z][A-Z0-9]*-\d+-\d+-[A-Za-z0-9_.-]+)\]/g))check(sourceById.has(match[1]),'source',file,'Manuscript references unknown source ID '+match[1]+'.');
  }

  function passage(item,file,label,chapter=null){
    if(!check(object(item),'audit',file,label+' passage must be an object.'))return;
    check(item.book===book,'audit',file,label+' passage has the wrong book.');
    for(const field of ['reference','kind','focus','explanation','status','confidence'])check(nonempty(item[field]),'audit',file,label+' passage lacks '+field+'.');
    ref(item.reference,file,label+' passage',{chapter,assignedOnly:chapter===null});
    if(check(strings(item.cross_references),'audit',file,label+' passage cross_references must be a string array.'))for(const value of item.cross_references)ref(value,file,label+' cross-reference');
    sourceIds(item.source_ids,file,label+' passage');
  }
  const audits=arrayFile(paths.audit).map(item=>({item,file:paths.audit}));
  // Inspect chapter identities in every same-book audit array. A misleading
  // filename must not hide an assigned duplicate; unrelated chapter content
  // is not passed through the selected range's audit checks.
  const auditPattern=new RegExp('^'+escapeRegex(slug)+'-audit-(\\d+)-(\\d+)\\.json$');
  for(const name of list('source/data').filter(name=>name.startsWith(slug+'-audit-')&&name.endsWith('.json'))){
    const file='source/data/'+name;if(file===paths.audit)continue;
    const match=name.match(auditPattern);
    if(!check(Boolean(match),'audit',file,'Invalid chapter audit filename.'))continue;
    const from=Number(match[1]),to=Number(match[2]);
    const assignedRows=arrayFile(file).filter(item=>object(item)&&assignedSet.has(Number(item.chapter)));
    if(from<=end&&to>=start){
      add('audit',file,'Overlapping audit fragment for the assigned range; consolidate assigned records in '+paths.audit+'.');
    }else if(assignedRows.length){
      add('audit',file,'Audit filename declares another range but contains assigned chapter records.');
    }
    for(const item of assignedRows)audits.push({item,file});
  }
  const auditByChapter=new Map(),validAudits=new Set();
  for(const {item,file} of audits){
    if(!check(object(item),'audit',file,'Chapter audit record must be an object.'))continue;
    if(!check(Number.isInteger(item.chapter)&&assignedSet.has(item.chapter),'audit',file,'Audit chapter must be an integer in the assigned range.'))continue;
    const chapter=item.chapter,label=book+' '+chapter,group=auditByChapter.get(chapter)||[];
    group.push(item);auditByChapter.set(chapter,group);
    const before=issues.length;
    check(nonempty(item.chapter_title)&&item.chapter_title.trim()===manuscriptTitles.get(chapter),'audit',file,label+' audit chapter_title must match its manuscript title.');
    const reviewed=[];
    if(check(Array.isArray(item.reviewed_verses),'audit',file,label+' reviewed_verses must be an explicit array of named individual verses.')){
      for(const value of item.reviewed_verses){
        if(!check(typeof value==='string'&&new RegExp('^'+escapeRegex(book)+' '+chapter+':\\d+$').test(value),'audit',file,label+' reviewed_verses requires fully named individual verse references.'))continue;
        reviewed.push(...ref(value,file,label+' reviewed_verses',{chapter}).map(key));
      }
    }
    const expected=expectedKeys(chapter);
    check(new Set(reviewed).size===reviewed.length,'audit',file,label+' reviewed_verses contains duplicate verses.');
    check(reviewed.length===expected.length&&expected.every(k=>reviewed.includes(k)),'audit',file,label+' reviewed_verses must cover every verse exactly once.');
    if(check(Array.isArray(item.passages),'audit',file,label+' passages must be an array.')){
      for(const entry of item.passages)passage(entry,file,label,chapter);
      if(!item.passages.length)check(nonempty(item.no_new_prediction_note),'audit',file,label+' empty passages require a reasoned no_new_prediction_note.');
    }
    sourceIds(item.source_ids,file,label,true);
    check(nonempty(item.teacher_source_scope),'source',file,label+' requires an explicit teacher_source_scope, including pending comparisons.');
    if(check(strings(item.teacher_sources),'source',file,label+' teacher_sources must be an array of source IDs or URLs.')){
      for(const value of item.teacher_sources){
        const source=sourceById.get(value)||sources.find(row=>object(row)&&row.url===value);
        check(Boolean(source),'source',file,label+' teacher source is absent from the reviewed research records: '+value);
        if(source)check(strings(source.source_metadata?.locators)&&source.source_metadata.locators.length>0,'source',file,label+' teacher source needs exact page/section/timestamp locators: '+value);
      }
    }
    if(issues.length===before)validAudits.add(chapter);
  }
  for(const chapter of assigned){
    const group=auditByChapter.get(chapter)||[];
    if(!check(group.length===1,'audit',paths.audit,(group.length?'Duplicate':'Missing')+' audit for '+book+' '+chapter+'.'))validAudits.delete(chapter);
  }
  reviewedVerses=[...validAudits].reduce((n,ch)=>n+expectedKeys(ch).length,0);
  const proposals=arrayFile(paths.prophecy),proposalIds=new Set();
  const existingIds=new Set();
  if(proposals.some(row=>object(row)&&row.existing_entry_ids!==undefined)){
    for(const entry of arrayFile('source/data/prophecy-register.json'))if(object(entry)&&nonempty(entry.id))existingIds.add(entry.id);
  }
  for(const [i,item] of proposals.entries()){
    passage(item,paths.prophecy,'Register proposal '+(i+1));if(!object(item))continue;
    check(item.id===undefined,'proposal',paths.prophecy,'Proposals must not assign canonical id values; use proposal_id and optional existing_entry_ids.');
    if(item.proposal_id!==undefined){
      check(nonempty(item.proposal_id)&&!/^P\d+$/.test(item.proposal_id)&&!proposalIds.has(item.proposal_id),'proposal',paths.prophecy,'Proposal IDs must be unique local IDs, not new canonical P#### IDs.');proposalIds.add(item.proposal_id);
    }
    if(item.existing_entry_ids!==undefined){
      if(check(strings(item.existing_entry_ids),'proposal',paths.prophecy,'existing_entry_ids must be a string array.'))for(const id of item.existing_entry_ids)check(existingIds.has(id),'proposal',paths.prophecy,'Unknown existing register entry ID '+id+'.');
    }
  }
  if(!proposals.length)check(assigned.every(ch=>{const item=auditByChapter.get(ch)?.[0];return item&&(nonempty(item.no_new_register_proposal_note)||nonempty(item.no_new_prediction_note));}),'proposal',paths.prophecy,'An empty proposal array requires a no_new_register_proposal_note or no_new_prediction_note for every assigned chapter.');

  const globalPlan=objectFile('source/data/artwork-plan.json'),artPlan=objectFile(paths.art),artworks=Array.isArray(artPlan.artworks)?artPlan.artworks:[];
  check(Array.isArray(artPlan.artworks),'artwork',paths.art,'Artwork fragment requires an artworks array.');
  check(nonempty(globalPlan.style)&&artPlan.style===globalPlan.style,'artwork',paths.art,'Artwork style must match the established global watercolor style exactly.');
  if(artPlan.book!==undefined)check(artPlan.book===book,'artwork',paths.art,'Artwork plan has the wrong book.');
  const artworkIds=new Set(),artworkNames=new Set(),artByChapter=new Map(),statuses=new Set(['planned','generated','reviewed']);
  function generatedAsset(file,record,label,category){
    const bytes=read(file);if(!bytes)return;
    check(typeof record.sha256==='string'&&record.sha256===digest(bytes),category,file,label+' needs the exact generated asset sha256.');
  }
  for(const item of artworks){
    if(!check(object(item),'artwork',paths.art,'Artwork entry must be an object.'))continue;
    for(const field of ['id','title','scene','biblical_basis','filename','prompt'])check(nonempty(item[field]),'artwork',paths.art,'Artwork lacks '+field+'.');
    check(item.book===book&&Number.isInteger(item.chapter)&&assignedSet.has(item.chapter)&&item.kind==='chapter','artwork',paths.art,'Artwork identity must match an assigned book/chapter and kind=chapter.');
    check(!artworkIds.has(item.id)&&!artworkNames.has(item.filename),'artwork',paths.art,'Duplicate artwork ID or filename.');
    artworkIds.add(item.id);artworkNames.add(item.filename);
    const group=artByChapter.get(item.chapter)||[];group.push(item);artByChapter.set(item.chapter,group);
    check(item.filename===slug+'-'+pad(item.chapter)+'.png'&&safeRelative(item.filename),'artwork',paths.art,'Artwork master filename must use the exact assigned chapter PNG basename.');
    ref(item.biblical_basis,paths.art,'Artwork biblical_basis',{chapter:item.chapter});
    check(statuses.has(item.status),'artwork',paths.art,'Artwork status must be planned, generated, or reviewed.');
    sourceIds(item.source_ids,paths.art,'Artwork');
    if(item.status==='generated'||item.status==='reviewed'){
      const file=`assets/paintings/${slug}-${pad(item.chapter)}.jpg`,bytes=read(file);
      if(bytes){
        check(bytes.length>3&&bytes[0]===255&&bytes[1]===216&&bytes[2]===255,'artwork',file,'Generated painting must be a JPEG.');
        check(item.asset_sha256===digest(bytes),'artwork',file,'Generated painting needs its exact asset_sha256.');
      }
      const provenance=item.generation_provenance;
      check(object(provenance)&&nonempty(provenance.tool)&&validDate(provenance.date)&&nonempty(provenance.master_reference)&&/^[a-f0-9]{64}$/.test(provenance.master_sha256||''),'artwork',paths.art,'Generated artwork requires tool/date/master_reference/master_sha256 provenance; this does not prove backup or restoration.');
    }
  }
  for(const chapter of assigned)check((artByChapter.get(chapter)||[]).length===1,'artwork',paths.art,'Exactly one planned or completed artwork is required for '+book+' '+chapter+'.');
  check(artworks.length===assigned.length,'artwork',paths.art,'Artwork fragment must contain exactly '+assigned.length+' assigned chapter entries.');
  const reviewExists=fs.existsSync(path.join(root,paths.review));
  if(reviewExists||artworks.some(item=>object(item)&&item.status==='reviewed')){
    const review=objectFile(paths.review);
    const reviewedArtwork=artworks.filter(item=>object(item)&&item.status==='reviewed');
    check(reviewedArtwork.length>0,'artwork_review',paths.review,'A painting review cannot certify planned artwork.');
    check(review.status==='PASS'&&nonempty(review.reviewer)&&validDate(review.reviewed)&&nonempty(review.scope)&&Array.isArray(review.artworks),'artwork_review',paths.review,'Artwork review requires PASS, reviewer, reviewed date, scope, and artworks evidence array.');
    if(Array.isArray(review.artworks)){
      const reviewedIds=new Set(reviewedArtwork.map(item=>item.id));
      check(review.artworks.length===reviewedArtwork.length,'artwork_review',paths.review,'Review evidence must contain exactly the reviewed artworks, with no duplicate or extra rows.');
      for(const row of review.artworks)check(object(row)&&reviewedIds.has(row.id),'artwork_review',paths.review,'Review evidence contains a planned, unknown or malformed artwork ID.');
    }
    for(const art of reviewedArtwork){
      const rows=Array.isArray(review.artworks)?review.artworks.filter(item=>object(item)&&item.id===art.id):[];
      check(rows.length===1,'artwork_review',paths.review,'Reviewed artwork needs exactly one review evidence record: '+art.id);
      if(rows.length===1){
        const row=rows[0],file=`assets/paintings/${slug}-${pad(art.chapter)}.jpg`;
        check(row.path===file&&row.sha256===art.asset_sha256&&explanation(row.findings)&&explanation(row.resolution),'artwork_review',paths.review,'Review evidence must identify exact artwork path/hash, findings, and resolution: '+art.id);
      }
    }
  }
  const diagramPlan=objectFile(paths.visuals),visuals=Array.isArray(diagramPlan.visuals)?diagramPlan.visuals:[];
  check(Array.isArray(diagramPlan.visuals),'visual',paths.visuals,'Diagram fragment requires a visuals array; an empty array is valid.');
  if(diagramPlan.book!==undefined)check(diagramPlan.book===book,'visual',paths.visuals,'Diagram plan has the wrong book.');
  const diagramNames=new Set();
  for(const item of visuals){
    if(!check(object(item),'visual',paths.visuals,'Diagram entry must be an object.'))continue;
    for(const field of ['filename','title','caption','type'])check(nonempty(item[field]),'visual',paths.visuals,'Diagram lacks '+field+'.');
    const filenameValid=typeof item.filename==='string'&&safeRelative(item.filename)&&path.basename(item.filename)===item.filename&&item.filename.startsWith(slug+'-')&&item.filename.endsWith('.svg');
    check(filenameValid,'visual',paths.visuals,'Diagram filename must be a safe book-prefixed SVG basename.');
    check(!diagramNames.has(item.filename),'visual',paths.visuals,'Duplicate diagram filename.');diagramNames.add(item.filename);
    check(statuses.has(item.status),'visual',paths.visuals,'Diagram status must be planned, generated, or reviewed.');
    check(strings(item.limits)&&item.limits.length>0,'visual',paths.visuals,'Diagram requires explicit limits.');
    if(check(strings(item.scripture_basis)&&item.scripture_basis.length>0,'visual',paths.visuals,'Diagram requires a nonempty scripture_basis array.'))for(const value of item.scripture_basis)ref(value,paths.visuals,'Diagram Scripture basis');
    check(Array.isArray(item.chapter_placements)&&item.chapter_placements.length>0&&item.chapter_placements.every(ch=>Number.isInteger(ch)&&assignedSet.has(ch))&&new Set(item.chapter_placements).size===item.chapter_placements.length,'visual',paths.visuals,'Diagram chapter placements must identify unique assigned chapters.');
    sourceIds(item.source_ids,paths.visuals,'Diagram',true);
    if(filenameValid&&(item.status==='generated'||item.status==='reviewed')){
      const file='assets/'+item.filename;generatedAsset(file,item,'Generated diagram','visual');
      check(nonempty(item.provenance),'visual',paths.visuals,'Generated diagram requires source/generator provenance.');
      if(item.status==='reviewed'){
        const review=item.review;
        check(object(review)&&nonempty(review.reviewer)&&validDate(review.reviewed)&&nonempty(review.scope)&&explanation(review.findings)&&explanation(review.resolution),'visual',paths.visuals,'Reviewed diagram requires actual reviewer/date/scope/findings/resolution metadata.');
      }
    }
  }
  return report({expected_verses:total,reading_map_verses:readingMapVerses,reviewed_verses:reviewedVerses,
    assigned_chapters:assigned,valid_reading_maps:[...validMaps],valid_audits:[...validAudits],
    draft_fragments:paths,artwork_status_counts:Object.fromEntries([...statuses].map(status=>[status,artworks.filter(item=>object(item)&&item.status===status).length]))});
}

const usage='Usage: node source/scripts/validate-pilot.mjs --book BOOK --chapters START-END [--root DIRECTORY] [--report-dir OUTSIDE_DIRECTORY]';
function main(){
  const options={root:SCRIPT_ROOT},seen=new Set();
  for(let i=2;i<process.argv.length;i++){
    const arg=process.argv[i];
    if(arg==='--help'){console.log(usage);return;}
    if(!['--book','--chapters','--root','--report-dir'].includes(arg)||seen.has(arg)||!process.argv[i+1]||process.argv[i+1].startsWith('--'))throw Error('Unknown, repeated or incomplete option: '+arg);
    seen.add(arg);options[arg.slice(2)]=process.argv[++i];
  }
  if(!nonempty(options.book)||!/^\d+-\d+$/.test(options.chapters||''))throw Error('An explicit book and START-END chapter range are required.');
  const [start,end]=options.chapters.split('-').map(Number);
  const root=fs.realpathSync(path.resolve(options.root));
  let reportDirectory;
  if(options['report-dir']){
    reportDirectory=path.resolve(options['report-dir']);
    // Resolve the nearest existing parent before mkdir: nested output paths or
    // symlinks must not provide a route back into either input or code checkout.
    let existing=reportDirectory;const suffix=[];
    while(!fs.existsSync(existing)){suffix.unshift(path.basename(existing));const next=path.dirname(existing);if(next===existing)break;existing=next;}
    const actual=path.join(fs.realpathSync(existing),...suffix);
    if(within(root,actual)||within(fs.realpathSync(SCRIPT_ROOT),actual))throw Error('Report directory must stay outside the input repository and validator checkout.');
    reportDirectory=actual;
  }
  const result=validatePilot({root,book:options.book,start,end});
  if(reportDirectory){
    fs.mkdirSync(reportDirectory,{recursive:true});
    const filename=`pilot-${options.book.toLowerCase().replace(/[^a-z0-9]+/g,'-')}-${start}-${end}.json`;
    const target=path.join(reportDirectory,filename);
    let stat;
    try{stat=fs.lstatSync(target);}catch(error){if(error.code!=='ENOENT')throw error;}
    if(stat&&(!stat.isFile()||stat.nlink>1))throw Error('Report target must be a regular, unlinked report file.');
    const descriptor=fs.openSync(target,fs.constants.O_WRONLY|fs.constants.O_CREAT|fs.constants.O_TRUNC|fs.constants.O_NOFOLLOW,0o644);
    try{fs.writeFileSync(descriptor,JSON.stringify(result,null,2)+'\n');}finally{fs.closeSync(descriptor);}
  }
  console.log(JSON.stringify(result,null,2));process.exitCode=result.status==='PASS'?0:1;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  try{main();}catch(error){console.error(error.message+'\n'+usage);process.exitCode=2;}
}
