import fs from 'node:fs';
import vm from 'node:vm';
import {pathToFileURL} from 'node:url';
import crypto from 'node:crypto';
const root='/workspace/scratch/91ca2aa4d755/content-review';
const evidence='/workspace/scratch/91ca2aa4d755/reviewer-evidence';
const stage=process.argv[2]||'initial';
const input=JSON.parse(fs.readFileSync(evidence+'/snapshot-'+stage+'-manifest.json'));
const prior=JSON.parse(fs.readFileSync(evidence+'/reviewer-resolved-passages-initial.json'));
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(root+'/assets/kjv-data.js','utf8'),ctx);
const {createResolver}=await import(pathToFileURL(root+'/source/scripts/scripture.mjs').href);const resolve=createResolver(ctx.window.KJV_DATA);
const key=v=>v.book+' '+v.c+':'+v.v;
const read=new Set(prior.passages.flatMap(p=>p.verses.map(key)));
const names=['Genesis','Exodus','Leviticus','Numbers','Deuteronomy','Joshua','Judges','Ruth','1 Samuel','2 Samuel','1 Kings','2 Kings','1 Chronicles','2 Chronicles','Ezra','Nehemiah','Esther','Job','Psalms','Psalm','Proverbs','Ecclesiastes','Song of Solomon','Isaiah','Jeremiah','Lamentations','Ezekiel','Daniel','Hosea','Joel','Amos','Obadiah','Jonah','Micah','Nahum','Habakkuk','Zephaniah','Haggai','Zechariah','Malachi','Matthew','Mark','Luke','John','Acts','Romans','1 Corinthians','2 Corinthians','Galatians','Ephesians','Philippians','Colossians','1 Thessalonians','2 Thessalonians','1 Timothy','2 Timothy','Titus','Philemon','Hebrews','James','1 Peter','2 Peter','1 John','2 John','3 John','Jude','Revelation'];
const part='\\d+(?::\\d+)?(?:\\s*[-–—−]\\s*\\d+(?::\\d+)?)?';
const pat=new RegExp('\\b(?:'+names.sort((a,b)=>b.length-a.length).join('|')+')\\s+'+part+'(?:\\s*[,;]\\s*(?:(?:'+names.join('|')+')\\s+)?'+part+')*','gi');
const byPath=[];const all=new Set();const unresolved=[];const missing=new Set();
for(const file of input.files.filter(f=>f.path!=='docs/handoffs/09-1-samuel.md')){
 const raw=fs.readFileSync(root+'/'+file.path,'utf8');
 const text=raw.replace(/\b(First|Second|Third)\s+(Samuel|Kings|Chronicles|Corinthians|Thessalonians|Timothy|Peter|John)\b/g,(_,a,b)=>({First:'1',Second:'2',Third:'3'}[a]+' '+b));
 const rows=[];
 for(const m of text.matchAll(pat)){
   try{const verses=resolve(m[0]);if(!verses.length)throw Error('No verses');const absent=verses.map(key).filter(k=>!read.has(k));rows.push({reference:m[0],verses:verses.length,missing_from_actual_reading:absent});verses.forEach(v=>all.add(key(v)));absent.forEach(k=>missing.add(k));}
   catch(e){unresolved.push({path:file.path,reference:m[0],error:e.message});}
 }
 byPath.push({path:file.path,sha256:crypto.createHash('sha256').update(raw).digest('hex'),references:rows});
}
const out={reviewer:'/root/content_review',generated_at_utc:new Date().toISOString(),source_commit:input.commit,method:'Supplemental independent canonical-name scan, including normalization of spelled-out numbered book names; all matched passages resolved again through the supplied resolver and compared with the actual complete reading. Manual substantive review covers context and unnumbered chapter mentions. The unchanged historical handoff suffix and administrative next-range labels are not expanded into a new review of prior accepted content.',scanned_editorial_files:byPath.length,actual_read_unique:read.size,matched_unique_verses:all.size,unresolved,missing_from_actual_reading:[...missing],files:byPath};
fs.writeFileSync(evidence+'/citation-reconciliation-'+stage+'.json',JSON.stringify(out,null,2)+'\n');
console.log(JSON.stringify({files:byPath.length,actual_read_unique:read.size,matched_unique:all.size,unresolved,missing:[...missing]},null,2));
