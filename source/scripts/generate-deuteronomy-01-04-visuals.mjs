#!/usr/bin/env node
// Coordinator-owned and explicitly delegated Deuteronomy 1–4 diagram.
// One deterministic SVG only. No edition registration or shared output changes.
// Labels are original editorial summaries of the cited immutable KJV passages.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const args = process.argv.slice(2);
if (args.length === 1 && args[0] === '--help') {
  console.log('Usage: node source/scripts/generate-deuteronomy-01-04-visuals.mjs --output-dir DIRECTORY');
  process.exit(0);
}
if (args.length !== 2 || args[0] !== '--output-dir' || !args[1]) {
  console.error('An explicit --output-dir DIRECTORY is required. No edition outputs are generated.');
  process.exit(2);
}

const outputDir = path.resolve(args[1]);
const filename = 'deuteronomy-01-04-covenant-journey.svg';
const C = {
  paper:'#fbf7ed', ink:'#163346', muted:'#52646c', line:'#cbd3d2', white:'#ffffff',
  command:'#39728b', commandBg:'#e8eef0', past:'#54675b', pastBg:'#edf0e9',
  promise:'#697744', promiseBg:'#eef1e2', warning:'#97502f', warningBg:'#f6e8dc',
  gold:'#a47735', paleGold:'#f2e6cf'
};
const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;')
  .replaceAll('>','&gt;').replaceAll('"','&quot;');
const rows = [
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1560 2730" width="1560" height="2730" role="img" aria-labelledby="title desc">',
  '<title id="title">Remember the journey: promise, boundaries, inheritance and return</title>',
  '<desc id="desc">A textual reading sequence, not a map or scaled timeline. Horeb and Kadesh are linked by the eleven-day route statement; the thirty-eight-year interval spans departure from Kadesh through the Zered crossing, including the intervening years. Forty years is a separately bounded wider summary of wilderness provision. The sequence distinguishes protected Seir and Moab before Zered, protected Ammon beyond Zered, Sihon and Og, eastern allotments with duty to help the brethren, and Moses teaching in Moab. A separate prospective panel for Deuteronomy 4:25–31 retains idolatry, scattering, seeking with all heart and soul, turning and obedience, and the LORD’s mercy and covenant oath. These are editorial summaries of Scripture, not a complete route or chronology.</desc>',
  `<rect width="1560" height="2730" rx="18" fill="${C.paper}"/>`
];
function rect(x,y,w,h,fill=C.white,stroke='none',r=12) {
  rows.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`);
}
function text(x,y,value,size=25,weight='normal',color=C.ink,anchor='start') {
  rows.push(`<text x="${x}" y="${y}" font-family="DejaVu Sans, Arial, sans-serif" font-size="${size}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}">${escape(value)}</text>`);
}
function lines(x,y,values,size=25,weight='normal',color=C.ink,leading=34,anchor='start') {
  values.forEach((value,i)=>text(x,y+i*leading,value,size,weight,color,anchor));
}
function line(x1,y1,x2,y2,color=C.line,width=2,dash='') {
  rows.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`);
}
function down(x,y1,y2,color=C.command) {
  line(x,y1,x,y2-7,color,2.5);
  rows.push(`<path d="M ${x-6} ${y2-8} L ${x} ${y2} L ${x+6} ${y2-8}" fill="none" stroke="${color}" stroke-width="2.5"/>`);
}
function badge(x,y,w,label,key) {
  rect(x,y,w,34,C[key+'Bg'],'none',5);
  text(x+w/2,y+24,label,18,'bold',C[key],'middle');
}
function card(y,h,n,title,ref,tags,body) {
  const x=418,w=1094;
  rect(x,y,w,h,C.white,C.line);
  rect(x,y,7,h,C.command,'none',0);
  text(x+25,y+40,n,25,'bold',C.command);
  text(x+80,y+40,title,30,'bold');
  text(x+26,y+75,ref,22,'normal',C.muted);
  let tx=x+w-24;
  [...tags].reverse().forEach(([label,key,width])=>{tx-=width;badge(tx,y+54,width,label,key);tx-=8;});
  lines(x+26,y+108,body,25,'normal',C.ink,32);
}
function bracket(x,top,bottom,color) {
  line(x,top,x,bottom,color,3);
  line(x,top,x+23,top,color,3);
  line(x,bottom,x+23,bottom,color,3);
}

text(48,66,'Remember the journey',44,'bold');
text(48,109,'Promise · boundaries · inheritance · covenant mercy',28,'normal',C.muted);
text(48,148,'Deuteronomy 1–4 • Original editorial summaries; read the cited Scripture alongside them.',23,'normal',C.muted);
badge(48,177,182,'COMMAND','command');
badge(246,177,220,'NARRATED PAST','past');
badge(482,177,170,'PROMISE','promise');
badge(668,177,178,'WARNING','warning');
text(870,201,'A card can contain more than one kind of statement.',22,'normal',C.muted);

text(48,268,'01  Remembered history and present responsibility',33,'bold');
text(48,308,'Arrows follow selected passages. They do not assert a complete route, exact geography or a scaled chronology.',23,'normal',C.muted);

card(350,154,'1','Horeb: command and oath','Deuteronomy 1:6–8',[
  ['COMMAND','command',140],['PROMISE','promise',130]
],[
  'Leave Horeb; go in and possess the land the LORD swore to give',
  'to Abraham, Isaac and Jacob, and to their seed after them.'
]);
down(965,504,527);
card(527,190,'2','Kadeshbarnea: refusal and sentence','Deuteronomy 1:19–46',[
  ['PAST','past',90],['WARNING','warning',140]
],[
  'Good land is reported, but Israel refuses to go up.',
  'The condemned generation is excluded; Caleb, Joshua and the',
  'children receive entry assurances. Presumptuous attack brings defeat.'
]);
down(965,717,740);
card(740,190,'3','Seir and Moab: protected possessions','Deuteronomy 2:1–12',[
  ['PAST','past',90],['COMMAND','command',140]
],[
  'Turn north; do not seize Esau’s land or fight Moab.',
  'Seir is given to Esau; Ar is given to Lot’s children.',
  'Food and water: purchase is commanded (2:6), not pictured as a sale.'
]);
down(965,930,953);
card(953,154,'4','Zered: crossing and completed sentence','Deuteronomy 2:13–15',[
  ['PAST','past',90]
],[
  'The Kadesh–Zered span closes as Israel crosses the brook.',
  'The sentenced generation of men of war has been consumed.'
]);
down(965,1107,1130);
card(1130,154,'5','Beyond Zered: Ammon’s protected possession','Deuteronomy 2:16–23, 37',[
  ['COMMAND','command',140]
],[
  'Do not distress Ammon or seize its land.',
  'The LORD has given that possession to Lot’s children.'
]);
down(965,1284,1307);
card(1307,154,'6','Sihon and Og: commanded conquest','Deuteronomy 2:24–37; 3:1–11',[
  ['PAST','past',90],['COMMAND','command',140]
],[
  'The LORD commissions battle and gives the two kings’ lands.',
  'The narrated victories do not cancel protected boundaries.'
]);
down(965,1461,1484);
card(1484,190,'7','Eastern allotments: help the brethren','Deuteronomy 3:12–20',[
  ['PAST','past',90],['COMMAND','command',140]
],[
  'Reuben, Gad and half Manasseh receive land east of Jordan.',
  'Their fighting men must cross to help their brethren until they',
  'also receive rest and possession; then they may return home.'
]);
down(965,1674,1697);
card(1697,190,'8','Moab: hear, remember and teach','Deuteronomy 1:1–5; 3:21–29; 4:1–24',[
  ['COMMAND','command',140]
],[
  'Moses teaches east of Jordan: hear, obey and teach descendants.',
  'He is commanded to view the land from Pisgah and strengthen Joshua.',
  'Deuteronomy 3:23–28 does not narrate execution of that command.'
]);

// Intervals have their own endpoints and are not extra journey stages.
bracket(385,427,604,C.command);
rect(48,366,310,166,C.commandBg);
text(68,406,'11 days',33,'bold',C.command);
lines(68,444,['Horeb → Kadeshbarnea','By the way of mount Seir','Route statement: 1:2'],22,'normal',C.ink,29);
text(68,557,'Not every journey stage.',21,'normal',C.muted);

bracket(385,654,1030,C.gold);
rect(48,717,310,254,C.paleGold);
text(68,759,'38 years',33,'bold',C.gold);
lines(68,800,[
  'Kadesh departure →',
  'Zered crossing (2:14)',
  'Includes the intervening',
  'years; not an added stage',
  'after Seir and Moab.'
],22,'normal',C.ink,30);

rect(48,1150,310,270,C.pastBg);
text(68,1192,'40 years',33,'bold',C.past);
text(68,1228,'WIDER SUMMARY',21,'bold',C.past);
lines(68,1267,[
  'The LORD’s presence',
  'and provision throughout',
  'the wilderness (2:7).',
  'A wider summary, not',
  'a third travel leg.'
],22,'normal',C.ink,31);

rect(48,1484,310,403,C.commandBg);
text(68,1525,'KEEP THE LIMITS',22,'bold',C.command);
lines(68,1563,[
  'Not a geographical map.',
  'No coordinates, scale or',
  'archaeological site claims.',
  '',
  'The supplies / passage',
  'question remains qualified:',
  '2:28–29 beside',
  'Numbers 20:14–21.',
  'No extra treaty, sale or',
  'precise itinerary is inferred.'
],21,'normal',C.ink,30);

// A separate panel, without an arrow from the historical sequence.
rect(48,1940,1464,650,'#fcf0e5',C.warning,16);
text(76,1988,'02  Prospective covenant warning and mercy',33,'bold',C.warning);
text(76,2028,'Deuteronomy 4:25–31 • Conditional teaching, distinct from the narrated past above.',24,'normal',C.muted);

const futureRow=(y,h,label,key,title,ref,body)=>{
  rect(76,y,1408,h,C.white);
  badge(96,y+16,145,label,key);
  text(267,y+41,title,27,'bold');
  text(1457,y+41,ref,23,'normal',C.muted,'end');
  lines(96,y+81,body,24,'normal',C.ink,31);
};
futureRow(2060,111,'WARNING','warning','Long residence and idolatry','4:25',[
  'If later generations corrupt themselves with images and do evil, familiarity with the land gives no exemption.'
]);
down(780,2171,2182,C.warning);
futureRow(2182,111,'WARNING','warning','Removal and scattering','4:26–28',[
  'Removal from the land, scattering among the nations and few left; service to powerless handmade gods.'
]);
down(780,2293,2304,C.warning);
futureRow(2304,142,'CONDITION','command','Wholehearted seeking, turning and obedience','4:29–30',[
  'If you seek the LORD with all your heart and all your soul, you will find him (4:29).',
  'In distress and the latter days: if you turn to the LORD and obey his voice (4:30).'
]);
down(780,2446,2457,C.promise);
futureRow(2457,111,'PROMISE','promise','Mercy and remembered covenant oath','4:31',[
  'The LORD is merciful: he will not forsake or destroy them, nor forget the covenant sworn to their fathers.'
]);

lines(48,2630,[
  'Seeking and turning retain their stated conditions. No seven-year duration, rapture date or modern political event is added.',
  'No image is offered for worship. Deuteronomy 4:19’s distribution nuance remains unresolved; worship of heavenly lights is forbidden.',
  'Textual sequence only • No complete route, archaeological reconstruction or automatic one-to-one historical correspondence.'
],22,'normal',C.muted,31);

const svg=rows.join('\n')+'\n</svg>\n';
fs.mkdirSync(outputDir,{recursive:true});
const destination=path.join(outputDir,filename);
const existingOutput = fs.lstatSync(destination,{throwIfNoEntry:false});
if (existingOutput && !existingOutput.isFile()) {
  throw new Error('Refusing to replace a non-regular output path: '+filename);
}
fs.writeFileSync(destination,svg,{encoding:'utf8',flag:'w'});
console.log(JSON.stringify({
  generator:'generate-deuteronomy-01-04-visuals.mjs',
  output_directory:outputDir,
  assets:[{filename,bytes:Buffer.byteLength(svg),sha256:crypto.createHash('sha256').update(svg).digest('hex')}]
},null,2));
