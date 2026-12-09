import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
const [root,out]=process.argv.slice(2);
if(!root||!out)throw Error('Usage: node inventory-references.mjs ROOT OUTPUT_PREFIX');
const {createResolver}=await import(pathToFileURL(path.join(root,'source/scripts/scripture.mjs')));
const D=JSON.parse(fs.readFileSync(path.join(root,'assets/kjv-data.js'),'utf8').match(/^\s*window\.KJV_DATA\s*=\s*([\s\S]*?)\s*;?\s*$/)[1]);
const resolve=createResolver(D),sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const names=[...D.books,'Psalm','Song of Songs'].sort((a,b)=>b.length-a.length).map(esc).join('|');
const part='\\d+(?::\\d+)?(?:\\s*[-–—−]\\s*\\d+(?::\\d+)?)?';
const regex=new RegExp('\\b(?:'+names+')\\s+'+part+'(?:\\s*[,;]\\s*(?:(?:'+names+')\\s+)?'+part+')*','gi');
const files=[...Array.from({length:4},(_,i)=>`source/2-samuel-chapters/${String(i+9).padStart(2,'0')}.md`),...['2-samuel-audit','research-2-samuel','prophecy-2-samuel','artwork-plan-2-samuel','visuals-2-samuel'].map(x=>`source/data/${x}-09-12.json`),'docs/handoffs/10-2-samuel.md'];
const refs=new Map(),inputs=[];
function scan(text,locator){for(const m of text.matchAll(regex)){const r=m[0];const row=refs.get(r)||{reference:r,locators:[]};row.locators.push(locator);refs.set(r,row);}}
function walk(v,locator){if(typeof v==='string')scan(v,locator);else if(Array.isArray(v))v.forEach((x,i)=>walk(x,locator+'/'+i));else if(v&&typeof v==='object')for(const [k,x]of Object.entries(v))walk(x,locator+'/'+k);}
for(const file of files){if(!fs.existsSync(path.join(root,file)))continue;const bytes=fs.readFileSync(path.join(root,file));inputs.push({path:file,bytes:bytes.length,sha256:sha(bytes)});let txt=bytes.toString('utf8');
 if(file.endsWith('10-2-samuel.md')){const old=execFileSync('git',['show','f1b710508874af1ccbd6a901980f2ae924f88699:'+file],{cwd:root});if(!bytes.subarray(-old.length).equals(old))throw Error('Baseline handoff not an exact suffix');txt=bytes.subarray(0,bytes.length-old.length).toString('utf8');}
 if(file.endsWith('.json'))walk(JSON.parse(txt),file);else scan(txt,file);
}
const errors=[],verses=new Map();
for(const row of refs.values()){try{row.resolved=resolve(row.reference);for(const v of row.resolved)verses.set(`${v.book} ${v.c}:${v.v}`,v);}catch(e){errors.push({reference:row.reference,error:String(e),locators:row.locators});}}
const ordered=[...verses.values()].sort((a,b)=>D.books.indexOf(a.book)-D.books.indexOf(b.book)||a.c-b.c||a.v-b.v);
const result={reviewer:'/root/content_review',purpose:'Prepare exact citation inventory and text for direct substantive reading; automation does not itself certify interpretation or actual reading.',created_utc:new Date().toISOString(),source_commit:execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim(),files:inputs,reference_strings:refs.size,unique_verses:ordered.length,errors,references:[...refs.values()],ordered_verses:ordered};
fs.writeFileSync(out+'.json',JSON.stringify(result,null,2)+'\n');
fs.writeFileSync(out+'.txt',ordered.map(v=>`${v.book} ${v.c}:${v.v} ${v.text}`).join('\n')+'\n');
console.log(JSON.stringify({files:inputs.length,reference_strings:refs.size,unique_verses:ordered.length,errors},null,2));
