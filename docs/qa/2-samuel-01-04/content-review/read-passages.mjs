import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
import {pathToFileURL} from 'node:url';
const root='/workspace/scratch/915d1dc3f99e/review';
const evidence='/workspace/scratch/915d1dc3f99e/content-review';
const label=process.argv[2]||'assigned';
const refs=process.argv[3]?JSON.parse(fs.readFileSync(process.argv[3],'utf8')):['2 Samuel 1:1-4:12'];
const sourcePaths=['source/data/TEXT-PCE.txt','assets/kjv-data.js','source/scripts/scripture.mjs','assets/app.js'];
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const inputs=sourcePaths.map(path=>{const b=fs.readFileSync(root+'/'+path);return {path,bytes:b.length,sha256:sha(b)}});
if(inputs[0].sha256!=='ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5')throw new Error('Immutable corpus mismatch');
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(root+'/assets/kjv-data.js','utf8'),ctx);
const {createResolver}=await import(pathToFileURL(root+'/source/scripts/scripture.mjs').href);
const resolve=createResolver(ctx.window.KJV_DATA), key=v=>v.book+' '+v.c+':'+v.v;
const passages=refs.map(reference=>({reference,verses:resolve(reference)}));
if(passages.some(p=>!p.verses.length))throw new Error('Unresolved reference');
const assigned=new Set(resolve('2 Samuel 1:1-4:12').map(key));
const all=new Set(passages.flatMap(p=>p.verses.map(key)));
const output={reviewer:'/root/content_review',generated_at_utc:new Date().toISOString(),reading_status:'Generated; actual displayed-text reading recorded separately.',source_inputs:inputs,assigned_unique:[...all].filter(v=>assigned.has(v)).length,supporting_unique:[...all].filter(v=>!assigned.has(v)).length,total_unique:all.size,reference_count:refs.length,passages};
fs.writeFileSync(evidence+'/'+label+'-resolved.json',JSON.stringify(output,null,2)+'\n');
let chunks=[],current='';
for(let i=0;i<passages.length;i++){
 const p=passages[i];
 let block='\n['+i+'] '+p.reference+' ('+p.verses.length+' verses)\n';
 for(const v of p.verses){const line=key(v)+' '+v.text+'\n';if(current.length+block.length+line.length>18000){chunks.push(current+block);current='';block='';}block+=line;}
 current+=block;
}
if(current)chunks.push(current);
chunks.forEach((s,i)=>fs.writeFileSync(evidence+'/'+label+'-reading-'+String(i).padStart(2,'0')+'.txt',s));
console.log(JSON.stringify({label,assigned:output.assigned_unique,supporting:output.supporting_unique,total:all.size,refs:refs.length,chunks:chunks.length,sourceInputs:inputs},null,2));
