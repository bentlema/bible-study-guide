import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
import {createResolver} from '/workspace/scratch/784ed9ac58d5/review/source/scripts/scripture.mjs';
const root='/workspace/scratch/784ed9ac58d5/review';
const evidence='/workspace/scratch/784ed9ac58d5/evidence/review';
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const corpus=fs.readFileSync(root+'/source/data/TEXT-PCE.txt');
if(hash(corpus)!=='ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5')throw Error('Corpus mismatch');
const bundle=fs.readFileSync(root+'/assets/kjv-data.js');
const context={window:{}};vm.createContext(context);vm.runInContext(bundle.toString(),context);
const resolve=createResolver(context.window.KJV_DATA);
const refs=process.argv.slice(2);
const results=refs.map(reference=>({reference,verses:resolve(reference)}));
const record={reader:'/root/content_review',date:'2026-12-08',timezone:'America/Boise',source_sha256:hash(corpus),bundle_sha256:hash(bundle),resolver_sha256:hash(fs.readFileSync(root+'/source/scripts/scripture.mjs')),references:results};
const dest=evidence+'/passages-'+hash(JSON.stringify(refs)).slice(0,12)+'.json';fs.writeFileSync(dest,JSON.stringify(record,null,2)+'\n');
console.log('CAPTURE '+dest);
for(const r of results){console.log('\n'+r.reference+' ('+r.verses.length+' verses)');for(const v of r.verses)console.log(v.book+' '+v.c+':'+v.v+' '+v.text);}
