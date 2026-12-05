#!/usr/bin/env node
// Build a self-contained visual companion from the shared chart ledger.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {createRequire} from 'node:module';
import {EDITION} from './expansion.mjs';
const require=createRequire(import.meta.url);
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
let markedPath;
try{markedPath=require.resolve('marked');}catch{markedPath=path.join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES||'','marked/lib/marked.esm.js');}
const {marked}=await import(pathToFileURL(markedPath).href);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ledger=JSON.parse(fs.readFileSync(path.join(ROOT,'source/data/leviticus-visuals.json'),'utf8'));
if(ledger.visuals.length!==15)throw Error('Expected fifteen Leviticus teaching diagrams.');
const markdown=fs.readFileSync(path.join(ROOT,'source/LEVITICUS-VISUAL-ATLAS.md'),'utf8');
const blocks=markdown.split(/^### \d+\. /m).slice(1);
if(blocks.length!==15)throw Error('Every atlas diagram needs its teaching explanation.');
const teachingNotes=[];
const sections=ledger.visuals.map((v,i)=>{
 if(!fs.existsSync(path.join(ROOT,'assets',v.filename)))throw Error('Missing chart '+v.filename);
 const body=blocks[i].split(/\n## /)[0].split('\n').slice(1).join('\n').replace(/^\*\*(?:File|Type|Suggested chapters|Scripture):\*\*[^\n]*\n/gm,'').trim();
 teachingNotes.push(`<article class="chart-notes" id="notes-${i+1}"><h3>${i+1}. ${esc(v.title)}</h3>${marked.parse(body)}<p class="screen-only"><a href="#chart-${i+1}">Return to this chart</a></p></article>`);
 return `<section class="atlas-sheet" id="chart-${i+1}"><p class="eyebrow">LEVITICUS · CHART ${String(i+1).padStart(2,'0')}</p><h2>${esc(v.title)}</h2><figure class="diagram"><img src="assets/${esc(v.filename)}" alt="${esc(v.caption)}"><figcaption>${esc(v.scripture_basis.join('; '))} · KJV</figcaption></figure><p class="screen-only"><a href="#notes-${i+1}">Teaching notes for this chart</a> · <a href="#contents">Atlas contents</a> · <a href="Leviticus-Study.html">Chapter studies</a></p></section>`;
}).join('\n');
const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Leviticus Visual Atlas — Bible Study Guide</title><link rel="stylesheet" href="assets/style.css"><style>main{max-width:1050px;margin:0 auto;padding:40px 40px 60px}.atlas-sheet{padding:40px 0;border-top:1px solid #c4d2d6}.atlas-sheet h2{margin:10px 0 20px}.atlas-sheet .diagram{margin:18px 0}.chart-notes{font-size:15px}.teaching-notes{padding-top:40px;border-top:1px solid #c4d2d6}.atlas-sheet .eyebrow{margin-bottom:0}.atlas-sheet .diagram img{max-height:none}.atlas-heading{max-width:850px}.atlas-intro-image{width:100%;height:auto;margin:20px 0}.atlas-contents{columns:2;column-gap:28px}.atlas-contents li{break-inside:avoid}@media(max-width:700px){main{padding:25px 20px}.atlas-contents{columns:1}}@media print{main{padding:0;max-width:none}.atlas-sheet{break-before:page;padding:0;border:0}.atlas-sheet h2{font-size:18pt;margin:5pt 0 12pt}.atlas-sheet .diagram{margin:8pt 0 10pt}.atlas-sheet .diagram img{max-height:7.5in}.teaching-notes{break-before:page;border:0;padding:0}.chart-notes{font-size:9pt;line-height:1.5;break-inside:avoid}.chart-notes p{margin-bottom:7pt}.atlas-intro-image{max-height:2.5in;object-fit:contain}.atlas-contents{columns:2;font-size:9pt}}</style></head><body><main><header id="contents" class="atlas-heading"><p class="eyebrow">BIBLE STUDY GUIDE · EDITION ${EDITION}</p><h1>Leviticus <br>Visual Atlas</h1><p>Fifteen charts for understanding sacrifice, priesthood, cleanness, atonement, appointed times, redemption, and covenant.</p><img class="atlas-intro-image" src="assets/paintings/book-03-leviticus.jpg" alt="Artistic illustration of the wilderness sanctuary and the themes of Leviticus."><p>Read each diagram beside its Scripture references. The charts distinguish the ancient instructions, the New Testament's explicit connections to Christ, and further prophetic interpretations within the guide's dispensational, pretribulational, premillennial framework.</p><p class="screen-only"><a href="Leviticus-Study.html">Leviticus chapter studies</a> · <a href="Leviticus-Visual-Atlas.pdf">Open the atlas PDF</a> · <a href="index.html">Complete Bible Study Guide</a></p><h2>Chart index</h2><ol class="atlas-contents">${ledger.visuals.map((v,i)=>`<li><a href="#chart-${i+1}">${esc(v.title)}</a></li>`).join('')}</ol><p class="screen-only"><a href="#teaching-notes">Teaching notes and interpretive limits</a></p></header>${sections}<section class="teaching-notes" id="teaching-notes"><p class="eyebrow">READING THE DIAGRAMS</p><h2>Teaching notes</h2><p>These notes explain how to use each chart and where its summary needs the fuller biblical passage. The numbering matches the chart index.</p>${teachingNotes.join("\n")}</section><footer class="endnote">Bible Study Guide · Leviticus Visual Atlas · Edition ${EDITION} · KJV</footer></main></body></html>`;
fs.writeFileSync(path.join(ROOT,'Leviticus-Visual-Atlas.html'),html);
console.log('Built Leviticus Visual Atlas with '+ledger.visuals.length+' charts.');
