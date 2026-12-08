import fs from 'node:fs';
import crypto from 'node:crypto';
import {createResolver} from '/workspace/scratch/784ed9ac58d5/author/source/scripts/scripture.mjs';
const root='/workspace/scratch/784ed9ac58d5/author';
const out='/workspace/scratch/784ed9ac58d5/evidence/author';
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const raw=fs.readFileSync(root+'/source/data/TEXT-PCE.txt');
if(hash(raw)!=='ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5')throw Error('KJV changed');
const bundle=fs.readFileSync(root+'/assets/kjv-data.js');
const D=JSON.parse(bundle.toString('utf8').match(/^\s*window\.KJV_DATA\s*=\s*([\s\S]*?)\s*;?\s*$/)[1]);
const resolve=createResolver(D);
const [name,...refs]=process.argv.slice(2);
const rec={reader:'/root/author',date:'2026-12-08',timezone:'America/Boise',source_sha256:hash(raw),bundle_sha256:hash(bundle),resolver_sha256:hash(fs.readFileSync(root+'/source/scripts/scripture.mjs')),parser_sha256:hash(fs.readFileSync(root+'/assets/app.js')),readings:refs.map(reference=>({reference,verses:resolve(reference)}))};
fs.writeFileSync(out+'/'+name+'.json',JSON.stringify(rec,null,2)+'\n');
for(const x of rec.readings){console.log('\n'+x.reference);for(const v of x.verses)console.log(JSON.stringify(v));}
