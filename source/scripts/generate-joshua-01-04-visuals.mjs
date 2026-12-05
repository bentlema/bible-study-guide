#!/usr/bin/env node
// Coordinator-owned; explicitly delegated for the bounded Joshua 1–4 milestone.
// Original editorial summaries of immutable KJV passages. One deterministic SVG.
// Explicit output directory only; does not register a book or build any edition.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const args = process.argv.slice(2);
const generator = 'generate-joshua-01-04-visuals.mjs';
if (args.length === 1 && args[0] === '--help') {
  console.log(`Usage: node source/scripts/${generator} --output-dir DIRECTORY`);
  process.exit(0);
}
if (args.length !== 2 || args[0] !== '--output-dir' || !args[1].trim()) {
  console.error('An explicit --output-dir DIRECTORY is required. No edition outputs are generated.');
  process.exit(2);
}
const outputDir = path.resolve(args[1]);
const filename = 'joshua-jordan-memorial-sequence.svg';
const marker = `data-generator="${generator}"`;
const C = {
  paper:'#fbf7ed', white:'#fffdf7', ink:'#163847', muted:'#52686e',
  line:'#ccd5d0', blue:'#366b80', bluePale:'#e8f0f1',
  olive:'#5e7045', olivePale:'#eef1e5', gold:'#9c7138', goldPale:'#f3ead7',
  stone:'#b4aa94', stoneLine:'#736c5f'
};
const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;')
  .replaceAll('>','&gt;').replaceAll('"','&quot;');
const rows = [
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1880" width="1600" height="1880" role="img" aria-labelledby="title desc" ${marker}>`,
  '<title id="title">Across the Jordan: one crossing, two stone settings</title>',
  '<desc id="desc">A selected-reading sequence through Joshua 3–4: announced sign, dry passage with priestly ark bearers, twelve stones carried out, priests leaving and waters returning, and the twelve carried stones placed at Gilgal for testimony. A distinct unconnected inset shows twelve symbolic stones for Joshua’s separate placement in the Jordan in Joshua 4:9. The symbol arrangements are not biblical reconstructions. Joshua 4 repeats and expands the same crossing; panel order is a reading aid, not a continuous diary chronology. The river inset specifies neither exact timing nor a separately narrated divine command. No scale map, geological mechanism, archaeological identification, spy-dispatch schedule or prophetic timetable is asserted.</desc>',
  `<rect width="1600" height="1880" rx="18" fill="${C.paper}"/>`
];
function rect(x,y,w,h,fill=C.white,stroke=C.line,r=14) {
  rows.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`);
}
function text(x,y,value,size=25,weight='normal',color=C.ink,anchor='start') {
  rows.push(`<text x="${x}" y="${y}" font-family="DejaVu Sans, Arial, sans-serif" font-size="${size}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}">${esc(value)}</text>`);
}
function lines(x,y,values,size=25,color=C.ink,leading=34,weight='normal') {
  values.forEach((value,i)=>text(x,y+i*leading,value,size,weight,color));
}
function readingArrow(y1,y2) {
  const x=552;
  rows.push(`<path d="M ${x} ${y1} V ${y2-9}" fill="none" stroke="${C.blue}" stroke-width="2.5" stroke-dasharray="5 5"/>`);
  rows.push(`<path d="M ${x-6} ${y2-9} L ${x} ${y2} L ${x+6} ${y2-9}" fill="none" stroke="${C.blue}" stroke-width="2.5"/>`);
}
function card(y,h,num,title,reference,body) {
  rect(52,y,1000,h);
  rect(52,y,7,h,C.blue,'none',0);
  rows.push(`<circle cx="91" cy="${y+42}" r="23" fill="${C.bluePale}"/>`);
  text(91,y+51,num,25,'bold',C.blue,'middle');
  text(131,y+51,title,31,'bold');
  text(82,y+91,reference,23,'normal',C.muted);
  lines(82,y+133,body,25,C.ink,34);
}
function stone(x,y,id) {
  // Distinct count symbols only. No claim about physical shape or arrangement.
  rows.push(`<path id="${id}" d="M ${x-21} ${y+8} L ${x-25} ${y-6} L ${x-13} ${y-22} L ${x+10} ${y-25} L ${x+25} ${y-10} L ${x+23} ${y+9} L ${x+6} ${y+17} L ${x-12} ${y+15} Z" fill="${C.stone}" stroke="${C.stoneLine}" stroke-width="1.6"/>`);
  rows.push(`<path d="M ${x-17} ${y-5} L ${x-7} ${y-16} L ${x+8} ${y-17}" fill="none" stroke="#d6cebc" stroke-width="2"/>`);
}

text(52,67,'Across the Jordan',46,'bold');
text(52,111,'One crossing · two stone settings · testimony for the next generation',28,'normal',C.muted);
rect(52,146,1496,139,C.bluePale,'none');
lines(78,182,[
  'Joshua 4 repeats and expands the crossing narrative.',
  'The panel order is a reading aid, not a continuous diary chronology.',
  'Repeated completion wording describes the same national crossing.',
  'No spy-dispatch time or harmonized three-day timetable is supplied.'
],25,C.ink,30);
text(52,321,'SELECTED READING ORDER',20,'bold',C.blue);
text(1092,321,'DISTINGUISH THE SETTINGS',20,'bold',C.olive);

card(345,194,'1','Announced sign','Joshua 3:5, 7–13',[
  'Joshua announces wonders and the sign of the living God.',
  'God will establish Joshua; waters coming from above will be cut off.'
]);
readingArrow(541,565);
card(570,228,'2','Dry passage','Joshua 3:14–17',[
  'Priests bearing the ark enter the brim; upstream waters stop.',
  'All Israel passes on dry ground while the priests remain in Jordan.',
  'The account does not place two walls of sea water beside the people.'
]);
readingArrow(800,824);
card(829,228,'3','Twelve stones carried out','Joshua 4:1–8; selected men: Joshua 3:12',[
  'At the LORD’s command, one man from each tribe takes one stone',
  'from where the priests stood. Each carries it on his shoulder.',
  'The twelve stones are carried to the place of lodging.'
]);
readingArrow(1059,1083);
card(1088,194,'4','The priests leave; the river returns','Joshua 4:15–18',[
  'The LORD commands their departure; Joshua directs the priests.',
  'Their feet reach dry land, and the waters return over the banks.'
]);
readingArrow(1284,1308);
card(1313,325,'5','Gilgal and testimony','Joshua 4:19–24; carried stones: Joshua 4:8, 20',[
  'Joshua sets up the twelve stones brought out of Jordan.',
  'Teach the children: Israel crossed on dry land by the LORD’s power.',
  'All peoples are to know his might; Israel is to fear him continually.'
]);
for(let i=0;i<12;i++) stone(244+i*57,1566,`gilgal-stone-${String(i+1).padStart(2,'0')}`);
text(82,1570,'12 stones',22,'bold',C.gold);
text(82,1615,'Count symbols only; this arrangement is not stated in Scripture.',21,'normal',C.muted);

// Sidebar has no arrow joining it to a particular point in the reading sequence.
rect(1092,345,456,331,C.olivePale,'none');
text(1116,388,'Carried to Gilgal',28,'bold',C.olive);
text(1116,426,'Joshua 4:8, 20',23,'normal',C.muted);
lines(1116,470,[
  'Twelve stones taken out of Jordan',
  'are placed at the camp at Gilgal.',
  '',
  'These are distinct from the',
  'twelve stones Joshua set',
  'in the Jordan (4:9).'
],23,C.ink,32);

rect(1092,716,456,864,C.goldPale,C.gold);
text(1116,759,'SEPARATE INSET',20,'bold',C.gold);
text(1116,801,'Stones in the Jordan',28,'bold');
text(1116,840,'Joshua 4:9',23,'normal',C.muted);
lines(1116,887,[
  'Joshua sets twelve stones',
  'in the midst of Jordan, where',
  'the priests’ feet had stood.'
],23,C.ink,32);
for(let i=0;i<12;i++) stone(1155+(i%4)*107,1025+Math.floor(i/4)*66,`jordan-stone-${String(i+1).padStart(2,'0')}`);
text(1320,1220,'12 count symbols',23,'bold',C.gold,'middle');
lines(1116,1264,[
  'Shape and arrangement are',
  'not supplied by the passage.',
  'Exact placement, later visibility',
  'and timing relative to every',
  'carrying action remain unspecified.',
  '',
  'No separate divine command',
  'for this placement is narrated.'
],22,C.ink,32);
text(1116,1555,'Inset position does not date the act.',21,'normal',C.muted);

rect(52,1670,1496,127,C.bluePale,'none');
lines(78,1707,[
  'Read Joshua 3–4 alongside this selection. These are original editorial summaries, not the full biblical text.',
  'Dashed arrows guide reading only. The diagram is not a scale map, geological model or archaeological identification.',
  'The tenth day of the first month (4:19) is the narrative date; it supplies no eschatological schedule.'
],23,C.muted,33);
text(52,1850,'Bible Study Guide • Joshua 1–4 visual milestone • Scripture basis: immutable KJV Pure Cambridge Edition',20,'normal',C.muted);

const svg=rows.join('\n')+'\n</svg>\n';
fs.mkdirSync(outputDir,{recursive:true});
const destination=path.join(outputDir,filename);
const current=fs.lstatSync(destination,{throwIfNoEntry:false});
if(current && !current.isFile()) throw new Error('Refusing to replace a non-regular output path: '+filename);
if(current && !fs.readFileSync(destination,'utf8').includes(marker)) {
  throw new Error('Refusing to replace an unrelated existing file: '+filename);
}
fs.writeFileSync(destination,svg,{encoding:'utf8',flag:'w'});
console.log(JSON.stringify({generator,assets:[{
  filename,bytes:Buffer.byteLength(svg),sha256:crypto.createHash('sha256').update(svg).digest('hex')
}]},null,2));
