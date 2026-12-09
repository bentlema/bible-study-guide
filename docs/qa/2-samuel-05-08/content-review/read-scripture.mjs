import fs from 'node:fs';
import crypto from 'node:crypto';
import {createResolver} from '../author-2-samuel-05-08/source/scripts/scripture.mjs';
const root='/workspace/scratch/bee9e653baae/author-2-samuel-05-08';
const raw=fs.readFileSync(root+'/source/data/TEXT-PCE.txt');
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
if(sha(raw)!=='ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5')throw Error('Immutable Scripture identity mismatch');
const D=JSON.parse(fs.readFileSync(root+'/assets/kjv-data.js','utf8').match(/^\s*window\.KJV_DATA\s*=\s*([\s\S]*?)\s*;?\s*$/)[1]);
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
const resolve=createResolver(D);
const refs=process.argv.slice(2),entries=refs.map(reference=>({reference,verses:resolve(reference)}));
for(const entry of entries){console.log('\nREADING '+entry.reference);for(const v of entry.verses)console.log(`${v.book} ${v.c}:${v.v} ${v.text}`);}
const id={date:new Date().toISOString(),reader:'/root/content_review',references:refs,unique_verse_count:new Set(entries.flatMap(x=>x.verses.map(v=>`${v.book} ${v.c}:${v.v}`))).size,inputs:['source/data/TEXT-PCE.txt','assets/kjv-data.js','assets/app.js','source/scripts/scripture.mjs'].map(path=>({path,bytes:fs.statSync(root+'/'+path).size,sha256:sha(fs.readFileSync(root+'/'+path))})),entries};
if(process.env.REVIEW_READING_PATH)fs.writeFileSync(process.env.REVIEW_READING_PATH,JSON.stringify(id,null,2)+'\n');
