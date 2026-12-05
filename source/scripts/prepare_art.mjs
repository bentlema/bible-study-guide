#!/usr/bin/env node
// Encode generated paintings as high-quality JPEGs for reading and print.
// Composition and subject are unchanged. PNG masters remain outside release.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
let sharp;try{sharp=require('sharp');}catch{sharp=require(path.join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES||'','sharp'));}
const dir=path.join(ROOT,'assets/paintings');
const originals=path.resolve(ROOT,'../artwork-masters');
fs.mkdirSync(originals,{recursive:true});
const records=[];
for(const file of fs.readdirSync(dir).filter(f=>f.endsWith('.png')).sort()){
 const source=path.join(dir,file),target=source.replace(/\.png$/,'.jpg');
 const metadata=await sharp(source).metadata();
 await sharp(source).jpeg({quality:90,chromaSubsampling:'4:2:0',mozjpeg:true}).toFile(target);
 // Preserve the generated master, then omit this unused duplicate from ZIP.
 const master=path.join(originals,file);
 if(!fs.existsSync(master))fs.copyFileSync(source,master);
 fs.unlinkSync(source);
 records.push({file:path.basename(target),width:metadata.width,height:metadata.height,bytes:fs.statSync(target).size});
}
console.log(JSON.stringify({encoded:records.length,images:records},null,2));
