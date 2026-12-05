#!/usr/bin/env node
// Coordinator-owned, explicitly assigned Numbers 1–4 visual generator.
// This writes only two isolated SVG assets; it never registers a partial book
// or changes global artwork/configuration. All labels are editorial summaries
// of the cited KJV passages, not replacement Scripture text.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const args = process.argv.slice(2);
if (args.length === 1 && args[0] === '--help') {
  console.log('Usage: node source/scripts/generate-numbers-01-04-visuals.mjs --output-dir DIRECTORY');
  process.exit(0);
}
if (args.length !== 2 || args[0] !== '--output-dir' || !args[1]) {
  console.error('An explicit --output-dir DIRECTORY is required. No edition outputs are generated.');
  process.exit(2);
}
const outputDir = path.resolve(args[1]);
const C = { paper:'#fbf7ed', ink:'#163346', muted:'#52646c', line:'#cbd3d2', blue:'#39728b', paleBlue:'#e8eef0', green:'#5d7955', paleGreen:'#e9efe5', gold:'#a47735', paleGold:'#f2e6cf', white:'#ffffff' };
const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const sum = values => values.reduce((a,b) => a+b,0);
if (sum([186400,151450,108100,157600]) !== 603550 || sum([7500,8600,6200]) !== 22300 || 22273-22000 !== 273 || 273*5 !== 1365 || sum([2750,2630,3200]) !== 8580) throw new Error('Numerical data check failed.');

function drawing(width, height, title, description) {
  const rows = [`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-labelledby="title desc">`, `<title id="title">${escape(title)}</title>`, `<desc id="desc">${escape(description)}</desc>`, `<rect width="${width}" height="${height}" rx="18" fill="${C.paper}"/>`];
  const rect = (x,y,w,h,fill=C.white,stroke='none',r=12) => rows.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`);
  const text = (x,y,value,size=26,weight='normal',color=C.ink,anchor='start') => rows.push(`<text x="${x}" y="${y}" font-family="DejaVu Sans, Arial, sans-serif" font-size="${size}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}">${escape(value)}</text>`);
  const lines = (x,y,values,size=26,weight='normal',color=C.ink,leading=35,anchor='start') => values.forEach((line,i) => text(x,y+i*leading,line,size,weight,color,anchor));
  const line = (x1,y1,x2,y2,color=C.line,width=2,dash='') => rows.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`);
  const down = (x,y1,y2) => { line(x,y1,x,y2-8,C.blue,2.5); rows.push(`<path d="M ${x-6} ${y2-8} L ${x} ${y2} L ${x+6} ${y2-8}" fill="none" stroke="${C.blue}" stroke-width="2.5"/>`); };
  const section = (n,y,title) => { rect(48,y-27,50,38,C.blue,'none',6);text(73,y,`${n}`,24,'bold',C.white,'middle');text(116,y,title,29,'bold'); };
  return { rows, rect, text, lines, line, down, section, finish:()=>rows.join('\n')+'\n</svg>\n' };
}

function campDiagram() {
  const d = drawing(1560,2280,'Camp sides and the order of departure','Schematic, not to scale. Equal outer cards show north Dan, Asher, Naphtali 157,600; east Judah, Issachar, Zebulun 186,400; south Reuben, Simeon, Gad 151,450; west Ephraim, Manasseh, Benjamin 108,100. Inner assignments are Merari north, Moses and Aaron and his sons east, Kohath south, Gershon west. Separate panels preserve the broad order of Numbers 2, the detailed sequence of Numbers 10:14–28, and the ark-leading notice of Numbers 10:33–36. Their precise relationship remains unresolved; no second ark or fixed distance is inferred.');
  const {rect,text,lines,line,down,section} = d;
  text(48,66,'Camp sides and the order of departure',42,'bold');
  text(48,108,'Numbers 2–3 • the camp relationships; Numbers 10 • the departure notices',25,'normal',C.muted);
  section('01',169,'The camps around the tabernacle');
  text(48,211,'NOT TO SCALE • Equal group cards indicate relationships, not measured land area or a camp boundary.',23,'bold',C.muted);

  const outer = (x,y,direction,tribes,total,ref) => {
    rect(x,y,360,170,C.white,C.line);
    rect(x,y,360,7,C.blue,'none',0);
    text(x+180,y+38,direction,24,'bold',C.blue,'middle');
    lines(x+180,y+76,tribes,25,'bold',C.ink,31,'middle');
    text(x+180,y+136,total+' eligible men',24,'normal',C.ink,'middle');
    text(x+180,y+160,ref,19,'normal',C.muted,'middle');
  };
  outer(600,246,'NORTH',['Dan · Asher · Naphtali'],'157,600','Numbers 2:25–31');
  outer(48,550,'WEST',['Ephraim · Manasseh','Benjamin'],'108,100','Numbers 2:18–24');
  outer(1152,550,'EAST · SUNRISE',['Judah · Issachar','Zebulun'],'186,400','Numbers 2:3–9');
  outer(600,898,'SOUTH',['Reuben · Simeon · Gad'],'151,450','Numbers 2:10–16');

  // Only short internal relationship lines: no enclosing outer footprint.
  line(780,542,780,568);line(780,700,780,733);
  line(641,635,665,635);line(895,635,919,635);
  rect(645,443,270,99,C.paleGreen);
  text(780,478,'MERARI',25,'bold',C.green,'middle');
  text(780,508,'North • Numbers 3:35',21,'normal',C.ink,'middle');
  rect(431,568,210,132,C.paleGreen);
  text(536,608,'GERSHON',25,'bold',C.green,'middle');
  text(536,643,'West',23,'normal',C.ink,'middle');
  text(536,677,'Numbers 3:23',20,'normal',C.muted,'middle');
  rect(665,568,230,132,C.paleGold,C.gold);
  text(780,611,'TABERNACLE',23,'bold',C.ink,'middle');
  lines(780,647,['Central sanctuary','Numbers 2:17'],20,'normal',C.ink,30,'middle');
  rect(919,568,210,132,C.paleGreen);
  lines(1024,599,['MOSES, AARON','AND HIS SONS'],21,'bold',C.green,28,'middle');
  text(1024,658,'East • entrance',21,'normal',C.ink,'middle');
  text(1024,686,'Numbers 3:38',20,'normal',C.muted,'middle');
  rect(645,733,270,99,C.paleGreen);
  text(780,770,'KOHATH',25,'bold',C.green,'middle');
  text(780,803,'South • Numbers 3:29',21,'normal',C.ink,'middle');
  text(780,868,'Inner assignments: Numbers 3:21–38',22,'normal',C.muted,'middle');

  rect(48,1094,1464,101,C.paleBlue);
  text(74,1131,'Four military groups total 603,550; the Levites retain their separate charge (Numbers 2:32–33).',25,'bold');
  text(74,1170,'No census-proportional areas, banner emblems, measured frontage, or cross-shaped outside boundary is asserted.',23,'normal',C.muted);

  section('02',1257,'Two descriptions of departure');
  text(48,1298,'Read each column downward. These summaries do not force every sanctuary component into one block.',24,'normal',C.muted);
  const panels = [
    {x:48,w:714,title:'NUMBERS 2 • BROAD ORDER',subtitle:'The four camp groups and the sanctuary in the midst',rows:[
      ['Judah · Issachar · Zebulun','First • Numbers 2:3–9',false],
      ['Reuben · Simeon · Gad','Second • Numbers 2:10–16',false],
      ['Tabernacle with the camp of the Levites','In the midst • Numbers 2:17',true],
      ['Ephraim · Manasseh · Benjamin','Third • Numbers 2:18–24',false],
      ['Dan · Asher · Naphtali','Last • Numbers 2:25–31',false]
    ]},
    {x:798,w:714,title:'NUMBERS 10 • STATED SEQUENCE',subtitle:'Additional detail separates the Levitical movements',rows:[
      ['Judah · Issachar · Zebulun','Numbers 10:14–16',false],
      ['Gershon and Merari carry the tabernacle','Numbers 10:17',true],
      ['Reuben · Simeon · Gad','Numbers 10:18–20',false],
      ['Kohathites bear the sanctuary','Numbers 10:21; the tabernacle is set up for their arrival',true],
      ['Ephraim · Manasseh · Benjamin','Numbers 10:22–24',false],
      ['Dan · Asher · Naphtali','Rearward of all the camps • Numbers 10:25–28',false]
    ]}
  ];
  for (const p of panels) {
    text(p.x,1350,p.title,26,'bold',C.blue);
    text(p.x,1385,p.subtitle,21,'normal',C.muted);
    p.rows.forEach((row,i) => {
      const y=1410+i*94;
      rect(p.x,y,p.w,72,row[2]?C.paleGreen:C.white,C.line,9);
      text(p.x+20,y+29,row[0],24,'bold',row[2]?C.green:C.ink);
      text(p.x+20,y+57,row[1],20,'normal',C.muted);
      if(i<p.rows.length-1)down(p.x+p.w/2,y+75,y+90);
    });
  }
  lines(68,1908,['The military ranks remain first, second, third and last.','Numbers 10 supplies further detail about the loads;','the diagrams do not fix the ark’s place in every movement.'],23,'normal',C.muted,32);

  // Deliberately unconnected notice: no arrow merges it with either sequence.
  rect(48,2025,1464,204,C.paleGold,C.gold);
  text(74,2066,'SEPARATE NOTICE • THE ARK WENT BEFORE THEM',27,'bold');
  lines(74,2106,[
    'Numbers 10:33–36 says the ark went before the people in the three-day journey to seek a resting place.',
    'Its precise relationship to the general ranks and Kohathite transport remains unresolved here.',
    'This is not an extra stage added to either column; no second ark or fixed distance ahead is inferred.'
  ],25,'normal',C.ink,38);
  text(48,2261,'Scripture-grounded schematic • Text and numbers are explicit; spatial sizes and a complete procession are not reconstructed.',20,'normal',C.muted);
  return d.finish();
}

function countsDiagram() {
  const d=drawing(1560,2245,'Three censuses, three purposes; assigned Levitical burdens','Military eligibility counts men twenty and upward able to go to war, excluding Levi, totaling 603,550. Levitical males from one month are stated as 22,000, while family figures 7,500, 8,600 and 6,200 sum to 22,300; the difference remains unresolved. The firstborn count is 22,273, so 22,273 minus 22,000 equals 273 and 273 times five equals 1,365 sanctuary shekels. The service census ages thirty to fifty totals 8,580: Kohath 2,750; Gershon 2,630; Merari 3,200. Priestly covering and appointment, carrying and oversight are distinct. Numbers 8 gives twenty-five as entry threshold; apprenticeship is an inference, not an explicit explanation.');
  const {rect,text,lines,line,section}=d;
  text(48,66,'Three censuses, three purposes',42,'bold');
  text(48,108,'Numbers 1, 3 and 4 • keep eligibility, stated totals, and assigned service distinct',25,'normal',C.muted);
  section('01',174,'Who is counted, and for what purpose?');
  const cols=[48,350,945,1265,1512];
  rect(48,206,1464,57,C.blue,'none',8);
  [['Purpose',70],['Eligible group',372],['Stated total',967],['Passage',1287]].forEach(([v,x])=>text(x,243,v,24,'bold',C.white));
  const censusRows=[
    {y:263,title:['Military','eligibility'],group:['Males age 20 and upward, able to go to war.','The Levites are excluded from this census.'],total:'603,550',ref:['Numbers 1:2–3,','46–49']},
    {y:397,title:['Levitical','substitution'],group:['Levitical males age one month and upward,','taken in place of Israel’s firstborn.'],total:'22,000',ref:['Numbers 3:11–15,','39']},
    {y:531,title:['Tabernacle','service'],group:['Levitical men within the specified','service ages of 30–50.'],total:'8,580',ref:['Numbers 4:1–49']}
  ];
  for (const [i,r] of censusRows.entries()) {
    rect(48,r.y,1464,134,i%2?C.paleBlue:C.white,'none',0);
    lines(70,r.y+43,r.title,26,'bold',C.ink,35);
    lines(372,r.y+43,r.group,25,'normal',C.ink,35);
    text(967,r.y+52,r.total,33,'bold');
    if(i===1)text(967,r.y+88,'See distinction below',20,'normal',C.muted);
    lines(1287,r.y+45,r.ref,22,'normal',C.muted,32);
    for(const x of cols.slice(1,-1))line(x,r.y+12,x,r.y+122,C.line,1);
    line(48,r.y+134,1512,r.y+134,C.line,1);
  }
  text(48,705,'Being counted from one month old does not appoint an infant to carry sanctuary burdens.',24,'bold',C.muted);

  section('02',773,'Preserve the numbers and the unresolved difference');
  rect(48,808,714,432,C.paleGold,C.gold);
  text(74,849,'Family figures in Numbers 3',29,'bold');
  text(74,886,'Males from one month old and upward',23,'normal',C.muted);
  [['Gershon','7,500','3:22'],['Kohath','8,600','3:28'],['Merari','6,200','3:34']].forEach((row,i)=>{
    const y=929+i*43;text(74,y,row[0],26);text(472,y,row[1],28,'bold',C.ink,'end');text(496,y,'Numbers '+row[2],23,'normal',C.muted);
  });
  line(74,1033,736,1033,C.gold,1.5);
  text(74,1074,'Family subtotal',26,'bold');text(472,1074,'22,300',30,'bold',C.ink,'end');
  text(74,1120,'Stated total',26,'bold');text(472,1120,'22,000',30,'bold',C.ink,'end');text(496,1120,'Numbers 3:39',23,'normal',C.muted);
  lines(74,1167,['Difference: 300. The text gives no explicit exclusion rule.','A firstborn-Levite explanation remains an inference.'],23,'normal',C.ink,34);

  rect(798,808,714,432,C.white,C.line);
  text(824,849,'Redemption uses the stated 22,000',29,'bold');
  text(824,895,'Israel’s firstborn males: 22,273 (Numbers 3:40–43)',24);
  text(824,950,'22,273 − 22,000 = 273',36,'bold',C.blue);
  text(824,987,'Firstborn above the stated Levitical total',23,'normal',C.muted);
  text(824,1043,'273 × 5 = 1,365',36,'bold',C.blue);
  lines(824,1080,['Sanctuary shekels; one shekel is twenty gerahs.','Moses gives the money to Aaron and his sons.','Numbers 3:46–51'],24,'normal',C.ink,35);
  lines(824,1191,['Silver by weight; no minted-coin count is specified.'],23,'bold',C.muted,32);
  text(48,1280,'These figures do not supply a household-size model or restrict the firstborn count to births since the exodus.',24,'normal',C.muted);

  section('03',1344,'Distinct burdens, appointed servants, and priestly oversight');
  const cards=[
    {x:48,name:'KOHATH',count:'2,750',refs:'Numbers 4:1–20, 34–37',lines:['Prepared holy furniture and','sanctuary equipment.','Priests finish coverings and','appoint each bearer first.','Kohath then carries; no touching','of the holy things.'],footer:'Eleazar: sanctuary oversight'},
    {x:546,name:'GERSHON',count:'2,630',refs:'Numbers 4:21–28, 38–41',lines:['Tent fabrics and coverings;','entrance and court hangings;','cords and service equipment.','Aaron and his sons appoint','the service and burdens.'],footer:'Ithamar: supervision'},
    {x:1044,name:'MERARI',count:'3,200',refs:'Numbers 4:29–33, 42–45',lines:['Boards, bars, pillars and sockets;','court supports, pins and cords.','The instruments of each burden','are reckoned by name.'],footer:'Ithamar: supervision'}
  ];
  cards.forEach(c=>{
    rect(c.x,1380,468,383,C.paleGreen);
    text(c.x+24,1420,c.name,27,'bold',C.green);text(c.x+444,1422,c.count,35,'bold',C.ink,'end');
    text(c.x+24,1462,c.refs,22,'normal',C.muted);
    lines(c.x+24,1510,c.lines,24,'normal',C.ink,34);
    line(c.x+24,1713,c.x+444,1713,C.line,1);
    text(c.x+24,1745,c.footer,22,'bold',C.green);
  });
  text(780,1813,'2,750 + 2,630 + 3,200 = 8,580 • Numbers 4:46–49',31,'bold',C.ink,'middle');
  lines(48,1857,[
    'Eleazar oversees the sanctuary and its vessels (Numbers 3:32; 4:16); Ithamar supervises Gershon and Merari.',
    'Aaron’s priestly family and the wider Levites’ service remain distinct (Numbers 3:6–10).'
  ],24,'normal',C.muted,35);

  rect(48,1935,1464,244,C.paleBlue);
  text(74,1977,'KEEP BOTH AGE THRESHOLDS',27,'bold',C.blue);
  lines(74,2019,[
    'Numbers 4:3, 23, 30 • Ages 30–50 in this census of tabernacle service and burdens.',
    'Numbers 8:23–26 • Entry at 25; at 50 service ceases.',
    'Ministry alongside the brethren to keep the charge continues, without performing that service.',
    'A five-year apprenticeship is an inference; these passages do not state it as their explanation.'
  ],24,'normal',C.ink,39);
  text(48,2216,'Scripture-grounded comparison • Numerical, demographic and service-age questions remain open; no figure is silently corrected.',21,'normal',C.muted);
  return d.finish();
}

fs.mkdirSync(outputDir,{recursive:true});
const output=[['numbers-camp-and-departure-order.svg',campDiagram()],['numbers-levitical-service-and-counts.svg',countsDiagram()]];
const receipts=output.map(([filename,svg])=>{
  const destination=path.join(outputDir,filename);
  fs.writeFileSync(destination,svg,'utf8');
  return {filename,bytes:Buffer.byteLength(svg),sha256:crypto.createHash('sha256').update(svg).digest('hex')};
});
console.log(JSON.stringify({generator:'generate-numbers-01-04-visuals.mjs',output_directory:outputDir,assets:receipts},null,2));
