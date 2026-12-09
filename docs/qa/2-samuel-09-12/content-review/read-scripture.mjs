import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {pathToFileURL} from 'node:url';
const [root,out,...refs]=process.argv.slice(2);
if(!root||!out||!refs.length)throw Error('Usage: node read-scripture.mjs ROOT OUTPUT_JSON REFERENCE...');
const {createResolver}=await import(pathToFileURL(path.join(root,'source/scripts/scripture.mjs')));
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const raw=fs.readFileSync(path.join(root,'source/data/TEXT-PCE.txt'));
if(sha(raw)!=='ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5')throw Error('Immutable Scripture mismatch');
const D=JSON.parse(fs.readFileSync(path.join(root,'assets/kjv-data.js'),'utf8').match(/^\s*window\.KJV_DATA\s*=\s*([\s\S]*?)\s*;?\s*$/)[1]);
const codes=[],expected={};let count=0;
for(const line of new TextDecoder('windows-1252').decode(raw).split(/\r?\n/)){
 if(!line.trim())continue;
 const m=line.match(/^(\S+) (\d+):(\d+) (.*)$/);if(!m)throw Error('Bad raw line');
 if(!codes.includes(m[1]))codes.push(m[1]);
 const b=D.books[codes.indexOf(m[1])];let t=m[4];
 if(b==='Revelation'&&m[2]==='22'&&m[3]==='21')t=t.replace(/\s*<<THE END\.>>$/,'');
 expected[b]??={};expected[b][m[2]]??={};expected[b][m[2]][m[3]]=t;count++;
}
if(count!==31102||JSON.stringify(D.verses)!==JSON.stringify(expected))throw Error('Derived Scripture mismatch');
const resolve=createResolver(D),entries=refs.map(reference=>({reference,verses:resolve(reference)}));
for(const e of entries){console.log('\nREADING '+e.reference);for(const v of e.verses)console.log(`${v.book} ${v.c}:${v.v} ${v.text}`);}
const data={prepared_utc:new Date().toISOString(),reviewer:'/root/content_review',purpose:'Exact Scripture text prepared for personal reading; extraction alone does not certify reading.',references:refs,unique_verses:new Set(entries.flatMap(x=>x.verses.map(v=>`${v.book} ${v.c}:${v.v}`))).size,complete_derived_corpus_matches_immutable_source:true,inputs:['source/data/TEXT-PCE.txt','assets/kjv-data.js','assets/app.js','source/scripts/scripture.mjs'].map(p=>{const b=fs.readFileSync(path.join(root,p));return {path:p,bytes:b.length,sha256:sha(b)}}),entries};
fs.writeFileSync(out,JSON.stringify(data,null,2)+'\n');
