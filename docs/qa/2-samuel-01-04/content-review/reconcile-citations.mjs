import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
import {pathToFileURL} from 'node:url';
const root=process.argv[2]||'/workspace/scratch/915d1dc3f99e/author';
const label=process.argv[3]||'candidate';
const out='/workspace/scratch/915d1dc3f99e/content-review';
const baseline='/workspace/scratch/915d1dc3f99e/review';
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(baseline+'/assets/kjv-data.js','utf8'),ctx);
const {createResolver}=await import(pathToFileURL(baseline+'/source/scripts/scripture.mjs').href), resolve=createResolver(ctx.window.KJV_DATA);
const names=[...ctx.window.KJV_DATA.books,'Psalm','Song of Songs'].sort((a,b)=>b.length-a.length).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|');
const num='\\d+(?::\\d+)?(?:\\s*[-–—−]\\s*\\d+(?::\\d+)?)?';
const re=new RegExp('\\b(?:'+names+')\\s+'+num+'(?:\\s*[,;]\\s*(?:(?:'+names+')\\s+)?'+num+')*','gi');
const paths=[...Array(4)].map((_,i)=>'source/2-samuel-chapters/'+String(i+1).padStart(2,'0')+'.md').concat(['source/data/2-samuel-audit-01-04.json',...['research','prophecy','artwork-plan','visuals'].map(p=>'source/data/'+p+'-2-samuel-01-04.json')]);
const read=new Map();
for(const f of fs.readdirSync(out).filter(f=>f.endsWith('-resolved.json'))){const data=JSON.parse(fs.readFileSync(out+'/'+f,'utf8'));for(const p of data.passages)for(const v of p.verses)read.set(v.book+' '+v.c+':'+v.v,v.text);}
const matches=[],inputs=[],missing=new Map(),errors=[];
for(const path of paths){
 if(!fs.existsSync(root+'/'+path))continue;
 const bytes=fs.readFileSync(root+'/'+path),text=bytes.toString('utf8');
 inputs.push({path,bytes:bytes.length,sha256:crypto.createHash('sha256').update(bytes).digest('hex'),blob:crypto.createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex')});
 const values=path.endsWith('.json')?walk(JSON.parse(text)):[''+text];
 for(const value of values)for(const match of value.matchAll(re)){
  const reference=match[0], verses=resolve(reference);if(!verses.length)errors.push({path,reference});
  const unread=verses.filter(v=>!read.has(v.book+' '+v.c+':'+v.v));
  if(unread.length)missing.set(reference,unread.map(v=>v.book+' '+v.c+':'+v.v));
  matches.push({path,reference,verse_count:verses.length,unread_verses:unread.map(v=>v.book+' '+v.c+':'+v.v)});
 }
}
function walk(v){if(typeof v==='string')return[v];if(Array.isArray(v))return v.flatMap(walk);if(v&&typeof v==='object')return Object.values(v).flatMap(walk);return[];}
const report={reviewer:'/root/content_review',status:errors.length||missing.size?'REQUIRES_READING_OR_REVIEW':'PASS_CITATION_READING_COVERAGE',source_root:root,inputs,matches,unique_references:[...new Set(matches.map(x=>x.reference))],unresolved:errors,not_in_reviewed_reading:[...missing].map(([reference,verses])=>({reference,verses})),limits:'Named-reference scanning supplements direct full-text review. It does not certify claim support or implicit references.'};
fs.writeFileSync(out+'/'+label+'-citation-reconciliation.json',JSON.stringify(report,null,2)+'\n');
fs.writeFileSync(out+'/'+label+'-additional-reading-plan.json',JSON.stringify([...missing.keys()],null,2)+'\n');
console.log(JSON.stringify({label,files:inputs.length,matches:matches.length,unique:report.unique_references.length,unresolved:errors,unread:[...missing].map(([r,v])=>({reference:r,verses:v.length}))},null,2));
