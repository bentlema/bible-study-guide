import fs from 'node:fs';
import crypto from 'node:crypto';
import {createResolver} from '/workspace/scratch/784ed9ac58d5/review/source/scripts/scripture.mjs';
const base='/workspace/scratch/784ed9ac58d5',root=base+'/author',evidence=base+'/evidence/review';
const D=JSON.parse(fs.readFileSync(base+'/review/assets/kjv-data.js','utf8').match(/^\s*window\.KJV_DATA\s*=\s*([\s\S]*?)\s*;?\s*$/)[1]);
const resolve=createResolver(D),sha=b=>crypto.createHash('sha256').update(b).digest('hex'),key=v=>`${v.book} ${v.c}:${v.v}`;
const names=[...D.books,'Psalm','Song of Songs'].sort((a,b)=>b.length-a.length).map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|');
const part='\\d+(?::\\d+)?(?:\\s*[-–—−]\\s*\\d+(?::\\d+)?)?';
const pattern=new RegExp('\\b(?:'+names+')\\s+'+part+'(?:\\s*[,;]\\s*(?:(?:'+names+')\\s+)?'+part+')*','gi');
const paths=[25,26,27,28].map(c=>`source/1-samuel-chapters/${c}.md`).concat(['1-samuel-audit','research-1-samuel','prophecy-1-samuel','artwork-plan-1-samuel','visuals-1-samuel'].map(s=>`source/data/${s}-25-28.json`),'docs/handoffs/09-1-samuel.md');
const reviewerRead=new Set(),authorRead=new Set(),readingCaptures=[];
for(const [dir,field,set] of [[evidence,'references',reviewerRead],[base+'/evidence/author','readings',authorRead]]){
 for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.json'))){let d;try{d=JSON.parse(fs.readFileSync(dir+'/'+f,'utf8'))}catch{continue;}if(!Array.isArray(d[field]))continue;let count=0;for(const p of d[field])for(const v of p.verses??[]){set.add(key(v));count++;}readingCaptures.push({path:dir+'/'+f,sha256:sha(fs.readFileSync(dir+'/'+f)),verse_instances:count});}
}
const old=fs.readFileSync(base+'/review/docs/handoffs/09-1-samuel.md');
const refs=[],errors=[],metrics={},inputs=[];
for(const f of paths){const b=fs.readFileSync(root+'/'+f);inputs.push({path:f,sha256:sha(b),bytes:b.length});let text=b.toString();if(f.endsWith('09-1-samuel.md')){if(!b.subarray(-old.length).equals(old))throw Error('Prior handoff suffix changed');text=b.subarray(0,b.length-old.length).toString();}
 for(const m of text.matchAll(pattern)){try{const vv=resolve(m[0]);refs.push({path:f,reference:m[0],verses:vv.length,unread_reviewer:vv.filter(v=>!reviewerRead.has(key(v))).map(key),unread_author:vv.filter(v=>!authorRead.has(key(v))).map(key)});}catch(err){errors.push({path:f,reference:m[0],error:err.message});}}
 if(f.includes('-chapters/')){const n=Number(f.split('/').at(-1).slice(0,-3));const map=text.split('## Reading map')[1].split('## Exposition')[0],rr=[...map.matchAll(/\|\s*(1 Samuel \d+:\d+(?:\s*[-–—−]\s*\d+)?)\s*\|/g)].map(x=>x[1]);const keys=rr.flatMap(r=>resolve(r).map(key)),expected=resolve('1 Samuel '+n).map(key);metrics[n]={words:text.trim().split(/\s+/).length,questions:[...text.split('## Study questions')[1].split('## Source notes')[0].matchAll(/^\d+\.\s/gm)].length,map_references:rr,map_exact_order:JSON.stringify(keys)===JSON.stringify(expected),expected_verses:expected.length};}
}
const record={status:'Supplemental scan only; substantive review and manual metadata-label classification remain separate.',inputs,reference_occurrences:refs.length,refs,errors,metrics,reviewer_unique_verses_read:reviewerRead.size,author_unique_verses_in_captures:authorRead.size,readingCaptures};fs.writeFileSync(evidence+'/reference-scan.json',JSON.stringify(record,null,2)+'\n');console.log(JSON.stringify({reference_occurrences:refs.length,errors,metrics,reviewer_unique_verses:reviewerRead.size,author_unique_verses:authorRead.size,unread:refs.filter(r=>r.unread_author.length||r.unread_reviewer.length)},null,2));
