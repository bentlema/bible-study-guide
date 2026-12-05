// Black-box structural probes. These disposable fixtures are deliberately NOT
// manuscript, teacher-review, artwork, or editorial-completion evidence.
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {after, test} from 'node:test';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../../..');
const validator=process.env.BSG_PILOT_VALIDATOR||path.join(root,'source/scripts/validate-pilot.mjs');
assert.ok(fs.existsSync(validator),'Pilot validator must exist before running its behavioral probes: '+validator);
const temporary=fs.mkdtempSync(path.join(os.tmpdir(),'bible-study-pilot-tests-'));
after(()=>fs.rmSync(temporary,{recursive:true,force:true}));
const context={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(root,'assets/kjv-data.js'),'utf8'),context);
const D=context.window.KJV_DATA;
const kjvHash='ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5';
const style=JSON.parse(fs.readFileSync(path.join(root,'source/data/artwork-plan.json'),'utf8')).style;
const hash=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
const protectedFiles=[
  'source/data/TEXT-PCE.txt','assets/kjv-data.js','source/data/bible-metadata.json',
  'source/data/edition-config.json','source/data/artwork-plan.json',
  'source/data/prophecy-register.json','source/data/sources.json',
  'source/data/validation-report.json','source/data/validation-source-report.json',
  'source/data/chapter-coverage.json','source/data/chapter-coverage.csv'
];
const originalHashes=new Map(protectedFiles.map(file=>[file,hash(fs.readFileSync(path.join(root,file)))]));
after(()=>{
  for(const [file,expected] of originalHashes)
    assert.equal(hash(fs.readFileSync(path.join(root,file))),expected,'Working source changed: '+file);
});

let sequence=0;
function fixture(book='Numbers',from=1,to=4){
  const directory=path.join(temporary,'fixture-'+(++sequence));
  const reports=path.join(temporary,'reports-'+sequence);
  const slug=book.toLowerCase().replaceAll(' ','-');
  const digits=Math.max(2,String(D.chapters[D.books.indexOf(book)]).length);
  const pad=n=>String(n).padStart(digits,'0');
  const range=pad(from)+'-'+pad(to);
  const prefix=({Numbers:'NUM',Deuteronomy:'DEU',Joshua:'JOS'})[book]||'TEST';
  const id=prefix+'-'+range+'-KJV';
  const files={audit:`source/data/${slug}-audit-${range}.json`,research:`source/data/research-${slug}-${range}.json`,
    prophecy:`source/data/prophecy-${slug}-${range}.json`,art:`source/data/artwork-plan-${slug}-${range}.json`,
    visuals:`source/data/visuals-${slug}-${range}.json`,review:`source/data/artwork-validation-${slug}-${range}.json`};
  function write(file,bytes){const target=path.join(directory,file);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,bytes);}
  const read=file=>fs.readFileSync(path.join(directory,file),'utf8');
  const json=(file,value)=>write(file,JSON.stringify(value,null,2)+'\n');
  const changeJSON=(file,fn)=>{const data=JSON.parse(read(file));fn(data);json(file,data);};
  for(const file of [...protectedFiles,'assets/app.js']){
    fs.mkdirSync(path.dirname(path.join(directory,file)),{recursive:true});
    fs.copyFileSync(path.join(root,file),path.join(directory,file),fs.constants.COPYFILE_FICLONE);
  }
  // Useful shared references are copied, never modified in the real checkout.
  const chapters=Array.from({length:to-from+1},(_,n)=>n+from);
  const chapterPath=n=>`source/${slug}-chapters/${pad(n)}.md`;
  const count=n=>Object.keys(D.verses[book][n]).length;
  const passage=n=>({book,reference:`${book} ${n}:1`,kind:'Historical narrative',focus:'Synthetic fixture only',
    explanation:'This deliberately synthetic record exercises structural validation; it is not an editorial assessment.',
    cross_references:['Genesis 1:1','John 1:1'],status:'Initial structural fixture',confidence:'No editorial claim',source_ids:[id]});
  for(const n of chapters)write(chapterPath(n),`# ${book} ${n}: Synthetic chapter ${n}\n\n## Reading map\n\n| Verses | Movement |\n|---|---|\n| ${book} ${n}:1–${count(n)} | Complete canonical interval for this structural probe. |\n\n## Exposition\n\nThis is synthetic test prose, not a study manuscript or a theological claim. The fixture checks ${book} ${n}:1 and the cross-reference Genesis 1:1. Every assigned verse appears in the reading map.\n\n## Prophecy and Messianic connections\n\nThis fixture makes no interpretive assertion and no teacher attribution.\n\n## Cross-references\n\n- Genesis 1:1; John 1:1.\n\n## Study questions\n\n1. Which canonical interval is covered by this disposable fixture?\n\n## Checked teaching sources\n\n[${id}] Bundled immutable KJV used solely to establish structural verse boundaries. No teacher recording was reviewed.\n`);
  json(files.audit,chapters.map(n=>({chapter:n,chapter_title:`Synthetic chapter ${n}`,
    reviewed_verses:Array.from({length:count(n)},(_,i)=>`${book} ${n}:${i+1}`),passages:[passage(n)],
    teacher_sources:[],teacher_source_scope:'No teacher comparison performed; structural fixture only.',source_ids:[id]})));
  json(files.research,[{id,title:'Immutable KJV structural fixture reference',author:'KJV translators',
    path:'source/data/TEXT-PCE.txt',encoding:'Windows-1252',sha256:kjvHash,
    source_metadata:{kind:'primary Scripture',medium:'bundled text',reviewed:'2026-12-04',range_read:`${book} ${from}–${to}`,
      limitations:'Synthetic fixture; no manuscript or teacher-review completion is asserted.'},
    used_for:'Canonical interval boundaries in disposable validation fixtures.',
    limitations:'Synthetic test data; not an actual editorial source-review record.'}]);
  json(files.prophecy,[{...passage(from),proposal_id:prefix+'-'+range+'-PROPOSAL-1'}]);
  json(files.art,{book,style,artworks:chapters.map(n=>({id:`${slug}-${pad(n)}`,book,chapter:n,title:`Synthetic chapter ${n}`,
    scene:'A proposed synthetic fixture scene, not a completed image.',biblical_basis:`${book} ${n}:1`,
    filename:`${slug}-${pad(n)}.png`,kind:'chapter',prompt:style+' Synthetic test scene only.',
    status:'planned',limits:'Artistic evocation; no archaeological reconstruction or completed art claimed.',source_ids:[id]}))});
  json(files.visuals,{book,visuals:[{filename:`${slug}-fixture.svg`,title:'Synthetic diagram plan',
    caption:'A planned structural fixture, not a completed diagram.',scripture_basis:[`${book} ${from}:1`],
    chapter_placements:[from],type:'structure map',limits:['Synthetic plan only.'],status:'planned',source_ids:[id]}]});
  return {directory,reports,book,from,to,slug,range,id,files,chapters,chapterPath,count,read,write,json,changeJSON,
    run(extra=[]){
      const result=spawnSync(process.execPath,[validator,'--root',directory,'--book',book,'--chapters',`${from}-${to}`,'--report-dir',reports,...extra],
        {cwd:directory,encoding:'utf8',maxBuffer:8*1024*1024});
      assert.ifError(result.error);
      let report;try{report=JSON.parse(result.stdout);}catch{}
      return {...result,report};
    }};
}
function pass(f){const result=f.run();assert.equal(result.status,0,result.stderr+'\n'+result.stdout);assert.equal(result.report?.status,'PASS');return result.report;}
function fail(f,pattern){
  const result=f.run();assert.equal(result.status,1,result.stderr+'\n'+result.stdout);assert.equal(result.report?.status,'FAIL');
  if(pattern)assert.match(JSON.stringify(result.report.errors),pattern,result.stdout);
  return result.report;
}

for(const [book,verses] of [['Numbers',188],['Deuteronomy',161],['Joshua',83]]){
  test(book+' 1–4 validates its exact canonical scope without claiming book/release completion',()=>{
    const f=fixture(book),report=pass(f);
    assert.equal(report.release_ready,false);
    assert.equal(report.complete_book,false);
    assert.equal(report.validation_mode,'pilot-draft');
    assert.equal(report.expected_verses,verses);
    assert.equal(report.reading_map_verses,verses);assert.equal(report.reviewed_verses,verses);
    for(const milestone of ['teacher_comparison','independent_editorial_review','chapter_edition_rendering','private_asset_backup_restore','artwork_generation_review'])
      assert.ok(report.pending.includes(milestone),'Missing pending milestone: '+milestone);
    assert.ok(JSON.stringify(report).includes(f.chapterPath(4)),'Report must identify actual checked manuscript paths.');
    assert.ok(JSON.stringify(report).includes(kjvHash),'Report must identify the immutable input.');
    assert.ok(JSON.stringify(report).match(/independent|teacher|visual/i),'Report must disclose later review limits.');
    for(const file of [...f.chapters.map(f.chapterPath),...Object.values(f.files).filter(file=>file!==f.files.review)]){
      const evidence=report.files_checked.find(item=>item.path===file);
      assert.ok(evidence,'Missing checked input: '+file);
      const bytes=fs.readFileSync(path.join(f.directory,file));
      assert.equal(evidence.sha256,hash(bytes));assert.equal(evidence.bytes,bytes.length);
    }
    for(const file of protectedFiles)assert.equal(hash(fs.readFileSync(path.join(f.directory,file))),originalHashes.get(file),file);
  });
}

test('a noninitial range is bounded without requiring or validating unrelated later drafts',()=>{
  const f=fixture('Joshua',3,4);f.write(f.chapterPath(5),'Unassigned work in progress.');
  const report=pass(f);assert.equal(report.expected_verses,41);
  assert.ok(!JSON.stringify(report.files_checked||[]).includes(f.chapterPath(5)));
});

test('canonical long-book filenames retain their required three-digit width',()=>{
  const f=fixture('Psalms',99,100),report=pass(f);
  assert.equal(report.expected_verses,14);
  assert.ok(report.files_checked.some(item=>item.path==='source/psalms-chapters/099.md'));
  assert.ok(report.files_checked.some(item=>item.path==='source/psalms-chapters/100.md'));
});

test('reports remain outside the source and historical reports/ledgers are unchanged',()=>{
  const f=fixture(),before=new Map(protectedFiles.map(file=>[file,fs.readFileSync(path.join(f.directory,file))]));
  pass(f);assert.ok(fs.readdirSync(f.reports).some(file=>file.endsWith('.json')));
  for(const [file,bytes] of before)assert.deepEqual(fs.readFileSync(path.join(f.directory,file)),bytes,file);
});

test('stdout-only validation produces evidence without writing into the draft checkout',()=>{
  const f=fixture(),before=new Map(protectedFiles.map(file=>[file,fs.readFileSync(path.join(f.directory,file))]));
  const result=spawnSync(process.execPath,[validator,'--root',f.directory,'--book',f.book,'--chapters','1-4'],{encoding:'utf8',maxBuffer:8*1024*1024});
  assert.ifError(result.error);assert.equal(result.status,0,result.stderr+'\n'+result.stdout);
  assert.equal(JSON.parse(result.stdout).validation_mode,'pilot-draft');assert.ok(!fs.existsSync(f.reports));
  for(const [file,bytes] of before)assert.deepEqual(fs.readFileSync(path.join(f.directory,file)),bytes,file);
});

test('missing chapter files, numeric aliases and incorrect titles cannot satisfy assigned filenames',()=>{
  for(const change of [
    f=>fs.unlinkSync(path.join(f.directory,f.chapterPath(2))),
    f=>fs.renameSync(path.join(f.directory,f.chapterPath(2)),path.join(f.directory,`source/${f.slug}-chapters/2.md`)),
    f=>f.write(`source/${f.slug}-chapters/001.md`,f.read(f.chapterPath(1))),
    f=>f.write(f.chapterPath(1),f.read(f.chapterPath(1)).replace('# Numbers 1:','# Numbers 2:')),
    f=>f.changeJSON(f.files.audit,rows=>rows[0].chapter_title='A different manuscript title')
  ]){const f=fixture();change(f);fail(f,/chapter|title|filename|source/i);}
});

test('missing and duplicate audits fail without inflating coverage',()=>{
  for(const change of [
    f=>fs.unlinkSync(path.join(f.directory,f.files.audit)),
    f=>f.changeJSON(f.files.audit,rows=>rows.pop()),
    f=>f.changeJSON(f.files.audit,rows=>rows.push(structuredClone(rows[0]))),
    f=>f.changeJSON(f.files.audit,rows=>rows[0].chapter=5),
    f=>f.changeJSON(f.files.audit,rows=>rows[0].chapter='1')
  ]){const f=fixture();change(f);fail(f,/audit|chapter/i);}
});

test('later audit filenames cannot hide duplicate assigned records, while genuine later work remains separate',()=>{
  const f=fixture(),later=`source/data/${f.slug}-audit-05-08.json`;
  // This later-range record is intentionally incomplete: it is not part of the
  // selected assignment and must not be promoted to completed editorial work.
  f.json(later,[{chapter:5,chapter_title:'Unassigned work in progress'}]);pass(f);
  f.changeJSON(later,rows=>rows.push(JSON.parse(f.read(f.files.audit))[0]));
  fail(f,/audit|duplicate|assigned|filename|range/i);
});

test('reading maps reject gaps, overlaps, same-expression duplicate verses and foreign chapters',()=>{
  for(const replacement of ['Numbers 1:2–54','Numbers 1:1–54, 54','Numbers 1:1–30; Numbers 1:30–54','Numbers 1:1–54; Numbers 2:1','Numbers 1:1–55']){
    const f=fixture();f.write(f.chapterPath(1),f.read(f.chapterPath(1)).replace('Numbers 1:1–54',replacement));
    fail(f,/map|reference|verse/i);
  }
  const f=fixture();f.write(f.chapterPath(1),f.read(f.chapterPath(1)).replace('| Numbers 1:1–54 | Complete canonical interval for this structural probe. |',''));
  fail(f,/map|verse/i);
});

test('reviewed-verse declarations require every named verse exactly once',()=>{
  for(const change of [
    rows=>rows[0].reviewed_verses.pop(),
    rows=>rows[0].reviewed_verses.push('Numbers 1:1'),
    rows=>rows[0].reviewed_verses[0]='Numbers 1:1–2',
    rows=>rows[0].reviewed_verses[0]='Numbers 2:1',
    rows=>rows[0].reviewed_verses[0]=1,
    rows=>rows[0].reviewed_verses='Numbers 1:1–54'
  ]){const f=fixture();f.changeJSON(f.files.audit,change);fail(f,/reviewed|verse|audit/i);}
});

test('passage fields and primary/cross-reference bounds are enforced',()=>{
  for(const change of [
    rows=>rows[0].passages[0].reference='Numbers 2:1',
    rows=>rows[0].passages[0].book='Joshua',
    rows=>rows[0].passages[0].cross_references=['John 1:999'],
    rows=>rows[0].passages[0].cross_references='John 1:1',
    rows=>delete rows[0].passages[0].confidence,
    rows=>rows[0].passages=[],
    rows=>delete rows[0].teacher_source_scope
  ]){const f=fixture();f.changeJSON(f.files.audit,change);fail(f,/passage|reference|confidence|note|teacher|book/i);}
  const f=fixture();f.changeJSON(f.files.audit,rows=>{rows[0].passages=[];rows[0].no_new_prediction_note='The assigned chapter is represented by this synthetic nonprediction audit; no new forecast is asserted.';});pass(f);
});

test('fully named manuscript references and contextual shorthand cannot evade canonical bounds',()=>{
  for(const reference of ['Numbers 37:1','Numbers 1:55','John 1:999','Numbers 1:1; 2:999']){
    const f=fixture();f.write(f.chapterPath(1),f.read(f.chapterPath(1))+'\nA reference to check: '+reference+'.\n');
    fail(f,/reference|verse|chapter/i);
  }
});

test('required fragments must be valid JSON of the declared shape',()=>{
  for(const key of ['audit','research','prophecy','art','visuals']){
    for(const bad of ['{this is invalid JSON',key==='art'||key==='visuals'?'[]':'{}']){
      const f=fixture();f.write(f.files[key],bad);fail(f,/JSON|array|object|fragment|artwork|source|research|audit|proposal|visual/i);
    }
  }
});

test('source records require stable unique IDs, review scope, primary-text identity and resolvable references',()=>{
  for(const change of [
    rows=>rows.push(structuredClone(rows[0])),
    rows=>delete rows[0].id,
    rows=>delete rows[0].used_for,
    rows=>delete rows[0].source_metadata,
    rows=>delete rows[0].source_metadata.reviewed,
    rows=>rows[0].source_metadata.reviewed='2026-99-99',
    rows=>delete rows[0].source_metadata.medium,
    rows=>delete rows[0].source_metadata.range_read,
    rows=>delete rows[0].source_metadata.limitations,
    rows=>rows[0].sha256='0'.repeat(64),
    rows=>rows[0].encoding='UTF-8'
  ]){const f=fixture();f.changeJSON(f.files.research,change);fail(f,/source|research|checksum|encoding|sha|id|review|KJV/i);}
  const f=fixture();f.changeJSON(f.files.audit,rows=>rows[0].passages[0].source_ids=['NUM-01-04-MISSING']);fail(f,/source|research|unknown/i);
  const g=fixture();g.changeJSON(g.files.audit,rows=>rows[0].teacher_sources=['https://example.invalid/unreviewed-recording']);fail(g,/teacher|source|research|unknown/i);
});

test('proposals preserve existing canonical IDs and require a reason for an empty proposal array',()=>{
  const f=fixture();f.json(f.files.prophecy,[]);fail(f,/proposal|note|justif/i);
  f.changeJSON(f.files.audit,rows=>rows.forEach(row=>row.no_new_register_proposal_note='The synthetic audit contains no actual proposed register addition.'));
  pass(f);
  const g=fixture();g.changeJSON(g.files.prophecy,rows=>rows[0].id='P9999');fail(g,/canonical|id|proposal/i);
  const h=fixture();h.changeJSON(h.files.prophecy,rows=>rows[0].existing_entry_ids=['P999999']);fail(h,/existing|register|id|proposal/i);
  const i=fixture('Joshua');i.changeJSON(i.files.prophecy,rows=>rows[0].existing_entry_ids=['P0687']);pass(i);
});

test('artwork plans require exact assigned identities, filenames, style and canonical bases',()=>{
  for(const change of [
    value=>value.artworks.pop(),
    value=>value.artworks.push(structuredClone(value.artworks[0])),
    value=>value.artworks[0].book='Joshua',
    value=>value.artworks[0].chapter=5,
    value=>value.artworks[0].filename='../numbers-01.png',
    value=>value.artworks[0].filename='numbers-01.jpg',
    value=>value.artworks[0].biblical_basis='Numbers 1:999',
    value=>delete value.artworks[0].scene,
    value=>value.artworks[0].source_ids=['MISSING-SOURCE'],
    value=>value.style='Unrelated glossy CGI'
  ]){const f=fixture();f.changeJSON(f.files.art,change);fail(f,/artwork|painting|style|filename|reference|chapter/i);}
});

test('planned artwork is not certified by a fabricated PASS review or missing completed asset',()=>{
  const f=fixture();f.json(f.files.review,{status:'PASS',reviewer:'Synthetic checker',files:[]});fail(f,/artwork|review|painting|plan|file/i);
  const g=fixture();g.changeJSON(g.files.art,value=>value.artworks[0].status='reviewed');fail(g,/artwork|review|painting|file|status/i);
  const h=fixture();h.changeJSON(h.files.art,value=>value.artworks[0].status='generated');fail(h,/artwork|review|painting|file|status/i);
});

test('a partial artwork review contains exactly the reviewed artwork IDs, never planned or unknown entries',()=>{
  const f=fixture();
  const image=fs.readFileSync(path.join(root,'assets/paintings/book-04-numbers.jpg'));
  const asset=`assets/paintings/${f.slug}-01.jpg`;f.write(asset,image);
  const assetHash=hash(image);
  f.changeJSON(f.files.art,value=>Object.assign(value.artworks[0],{status:'reviewed',asset_sha256:assetHash,
    generation_provenance:{tool:'synthetic fixture',date:'2026-12-04',master_reference:'Synthetic test reference; no new master produced.',master_sha256:assetHash}}));
  const evidence={id:'numbers-01',path:asset,sha256:assetHash,findings:'Synthetic metadata probe; no visual review assertion.',resolution:'No editorial completion implied.'};
  const review={status:'PASS',reviewer:'Synthetic fixture',reviewed:'2026-12-04',scope:'Structural test record for one supplied fixture asset only.',artworks:[evidence]};
  f.json(f.files.review,review);pass(f);
  for(const id of ['numbers-02','numbers-unknown','numbers-01']){
    f.json(f.files.review,{...review,artworks:[evidence,{...evidence,id}]});
    fail(f,/review|artwork|duplicate|planned|unknown|exact/i);
  }
});

test('diagram plans enforce book-owned SVG names, chapter placements, provenance and bounds',()=>{
  for(const change of [
    value=>value.visuals[0].filename='../numbers-fixture.svg',
    value=>value.visuals[0].filename='joshua-fixture.svg',
    value=>value.visuals[0].chapter_placements=[5],
    value=>value.visuals[0].scripture_basis=['Numbers 1:999'],
    value=>delete value.visuals[0].limits,
    value=>value.visuals[0].status='completed'
  ]){const f=fixture();f.changeJSON(f.files.visuals,change);fail(f,/visual|diagram|file|placement|chapter|reference|status/i);}
  const f=fixture();f.json(f.files.visuals,{book:f.book,visuals:[]});pass(f);
});

test('malformed CLI flags fail before writing reports',()=>{
  for(const args of [[],['--book','Numbers'],['--book','Numbers','--chapters','1-4','--unknown'],
    ['--book','Numbers','--chapters','1-4','--book','Joshua'],['--book','Numbers','--chapters','1,4']]){
    const reportDir=path.join(temporary,'invalid-cli-'+(++sequence));
    const result=spawnSync(process.execPath,[validator,...args,'--report-dir',reportDir],{cwd:root,encoding:'utf8'});
    assert.ifError(result.error);assert.equal(result.status,2,result.stderr+'\n'+result.stdout);assert.match(result.stderr,/Usage:/);
    assert.ok(!fs.existsSync(reportDir));
  }
});

test('unknown books and impossible ranges produce a structured assignment failure',()=>{
  for(const [book,range] of [['NotABook','1-4'],['Numbers','0-4'],['Numbers','1-37'],['Joshua','4-1']]){
    const reportDir=path.join(temporary,'invalid-assignment-'+(++sequence));
    const result=spawnSync(process.execPath,[validator,'--book',book,'--chapters',range,'--report-dir',reportDir],{cwd:root,encoding:'utf8'});
    assert.ifError(result.error);assert.equal(result.status,1,result.stderr+'\n'+result.stdout);
    const report=JSON.parse(result.stdout);assert.equal(report.status,'FAIL');assert.equal(report.release_ready,false);
    assert.ok(report.issues.some(issue=>issue.category==='assignment'));
    assert.equal(report.expected_verses,0);assert.ok(fs.readdirSync(reportDir).some(file=>file.endsWith('.json')));
  }
});

test('report output cannot overwrite source records directly or through a symlink',()=>{
  for(const useSymlink of [false,true]){
    const f=fixture();const inside=path.join(f.directory,'source/data');
    let reportDir=inside;
    if(useSymlink){reportDir=path.join(temporary,'report-link-'+(++sequence));fs.symlinkSync(inside,reportDir,'dir');}
    const before=fs.readdirSync(inside).sort();
    const result=spawnSync(process.execPath,[validator,'--root',f.directory,'--book',f.book,'--chapters','1-4','--report-dir',reportDir],{encoding:'utf8'});
    assert.ifError(result.error);assert.equal(result.status,2,result.stderr+'\n'+result.stdout);assert.match(result.stderr,/report|outside|root/i);
    assert.deepEqual(fs.readdirSync(inside).sort(),before);
    for(const file of protectedFiles)assert.equal(hash(fs.readFileSync(path.join(f.directory,file))),originalHashes.get(file));
  }
});

test('a changed immutable corpus or changed derived verse text cannot certify a pilot',()=>{
  for(const change of [
    f=>fs.appendFileSync(path.join(f.directory,'source/data/TEXT-PCE.txt'),'\n'),
    f=>f.write('assets/kjv-data.js',f.read('assets/kjv-data.js').replace('In the beginning God created','In the beginning someone created'))
  ]){const f=fixture();change(f);fail(f,/KJV|canonical|source|checksum|corpus|verse|text/i);}
});
