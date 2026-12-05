#!/usr/bin/env node
// Print the same HTML as the offline edition. No separate abridged PDF content.
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath,pathToFileURL} from 'node:url';import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
let pw;try{pw=require('playwright');}catch{pw=require(path.join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES,'playwright'));}
const executable=process.env.CHROMIUM_PATH||undefined;
const browser=await pw.chromium.launch({headless:true,executablePath:executable,args:['--no-sandbox','--disable-dev-shm-usage']});
try{
 const page=await browser.newPage({viewport:{width:1450,height:1000},deviceScaleFactor:1});
 await page.goto(pathToFileURL(path.join(ROOT,'index.html')).href,{waitUntil:'load'});
 await page.evaluate(async()=>{for(const i of document.images)i.loading='eager';await document.fonts.ready;await Promise.all([...document.images].map(i=>i.complete?Promise.resolve():new Promise(r=>{i.onload=r;i.onerror=r;})));});
 const invalid=await page.evaluate(()=>[...document.images].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.getAttribute('src')));if(invalid.length)throw Error('Missing images '+invalid.join(', '));
 await page.emulateMedia({media:'print'});
 await page.pdf({path:path.join(ROOT,'Bible-Study-Guide.pdf'),format:'Letter',printBackground:true,preferCSSPageSize:true,displayHeaderFooter:true,headerTemplate:'<span></span>',footerTemplate:'<div style="font-family:Arial,sans-serif;font-size:8px;color:#596d78;width:100%;padding:0 48px;display:flex;justify-content:space-between;"><span>Bible Study Guide · KJV · Edition 1.3.0</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>',outline:true,tagged:true});
 console.log('Rendered '+path.join(ROOT,'Bible-Study-Guide.pdf'));
}finally{await browser.close();}
