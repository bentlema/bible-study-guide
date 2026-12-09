import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
import {pathToFileURL} from 'node:url';
const root='/workspace/scratch/91ca2aa4d755/author';
const out='/workspace/scratch/91ca2aa4d755/author-evidence';
const refs=[
 '1 Samuel 29:1-31:13','1 Samuel 27:1-12','1 Samuel 28:1-25',
 '1 Samuel 18:5-9','1 Samuel 21:10-15','1 Samuel 16:1-13','1 Chronicles 12:19-22',
 '1 Samuel 24:1-22','1 Samuel 26:8-12','Romans 3:5-8','Proverbs 3:5-7',
 '2 Samuel 7:8-16','Luke 1:30-33','John 7:30','1 Peter 2:21-25','Romans 8:31-39',
 '1 Samuel 25:32-39','1 Samuel 22:20-23','1 Samuel 23:1-13','Exodus 28:29-30','Numbers 27:18-23',
 'Psalm 42:5-11','James 1:5','Hebrews 4:14-16','Deuteronomy 25:17-19','1 Samuel 15:1-3','1 Samuel 15:7-9',
 'Proverbs 12:10','Deuteronomy 23:15-16','1 Samuel 25:13','Numbers 31:25-31','1 Corinthians 12:12-27',
 '1 Corinthians 3:5-15','Ephesians 4:7-12','Psalm 68:18','John 10:27-30','Luke 19:10',
 '1 Samuel 30:26-31','1 Samuel 31:1-13','1 Samuel 11:1-15','1 Samuel 12:13-25','1 Samuel 13:13-14',
 '1 Samuel 15:22-29','1 Samuel 28:17-19','1 Chronicles 10:1-14','2 Samuel 1:1-27','2 Samuel 2:4-10',
 '2 Samuel 21:10-14','Genesis 9:5-6','Exodus 20:13','Romans 14:7-9','Hebrews 9:27-28',
 '1 Corinthians 15:20-26','Revelation 20:1-6','1 Thessalonians 4:13-18'
];
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const corpus=fs.readFileSync(root+'/source/data/TEXT-PCE.txt');
if(hash(corpus)!=='ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5')throw Error('Corpus mismatch');
const bundle=fs.readFileSync(root+'/assets/kjv-data.js');
const context={window:{}};vm.createContext(context);vm.runInContext(bundle.toString(),context);
const {createResolver}=await import(pathToFileURL(root+'/source/scripts/scripture.mjs').href);
const resolve=createResolver(context.window.KJV_DATA);
const results=refs.map(reference=>({reference,verses:resolve(reference)}));
if(results.some(r=>!r.verses.length))throw Error('Empty reading');
const assigned=new Set(results[0].verses.map(v=>v.book+' '+v.c+':'+v.v));
const all=new Set(results.flatMap(r=>r.verses.map(v=>v.book+' '+v.c+':'+v.v)));
const record={reader:'/root/author',date:'2026-12-08',timezone:'America/Boise',root,source_sha256:hash(corpus),bundle_sha256:hash(bundle),resolver_sha256:hash(fs.readFileSync(root+'/source/scripts/scripture.mjs')),assigned_unique_verses:assigned.size,supporting_unique_verses:[...all].filter(v=>!assigned.has(v)).length,total_unique_verses:all.size,references:results};
fs.writeFileSync(out+'/resolved-passages.json',JSON.stringify(record,null,2)+'\n');
const start=Number(process.argv[2]||0),end=Number(process.argv[3]||refs.length);
for(const r of results.slice(start,end)){console.log('\n'+r.reference+' ('+r.verses.length+' verses)');for(const v of r.verses)console.log(v.book+' '+v.c+':'+v.v+' '+v.text);}
console.log(JSON.stringify({assigned:assigned.size,supporting:record.supporting_unique_verses,total:all.size,range_count:refs.length}));
