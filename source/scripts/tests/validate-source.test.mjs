// Integration probes run only in disposable copies, never in the working source.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {after, test} from 'node:test';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../../..');
const temporary=fs.mkdtempSync(path.join(os.tmpdir(),'bible-study-validation-'));
const fixture=path.join(temporary,'guide');
const excluded=new Set(['.git','node_modules','.venv','__pycache__','tmp','dist','teacher-transcripts','artwork-masters','generated_images','pdf-runtime','dom-runtime']);
fs.cpSync(root,fixture,{recursive:true,filter:file=>{
  const relative=path.relative(root,file);
  return !relative.split(path.sep).some(part=>excluded.has(part))&&!/\.(?:pdf|zip|log)$/i.test(relative);
}});
after(()=>fs.rmSync(temporary,{recursive:true,force:true}));
const pdfs=['Bible-Study-Guide.pdf','Genesis-Study.pdf','Exodus-Study.pdf','Leviticus-Study.pdf','Leviticus-Visual-Atlas.pdf','KJV-Prophecy-Passages.pdf'];
const read=file=>fs.readFileSync(path.join(fixture,file));
const write=(file,data)=>fs.writeFileSync(path.join(fixture,file),data);
function withChange(file,transform,check){
  const original=read(file);write(file,transform(original.toString()));
  try{check();}finally{write(file,original);}
}
function run(...args){
  const result=spawnSync(process.execPath,['source/scripts/validate.mjs',...args],{cwd:fixture,encoding:'utf8',maxBuffer:8*1024*1024});
  assert.ifError(result.error);
  return {...result,report:result.stdout.trim().startsWith('{')?JSON.parse(result.stdout):null};
}
function without(file,check){
  const bytes=read(file);fs.unlinkSync(path.join(fixture,file));
  try{check();}finally{write(file,bytes);}
}
function withHTMLLink(target,check){
  const original=read('README.html');
  write('README.html',original.toString().replace('</main>',`<p><a href="${target}">Validation fixture</a></p></main>`));
  try{check();}finally{write('README.html',original);}
}

test('source validation passes the preserved baseline without overwriting its historical release report',()=>{
  const historical=read('source/data/validation-report.json');
  const result=run('--source');
  assert.equal(result.status,0,result.stderr+'\n'+result.stdout);
  assert.equal(result.report.validation_mode,'source');
  assert.equal(result.report.status,'PASS');
  assert.equal(result.report.release_ready,false);
  assert.deepEqual(result.report.omitted_generated_pdfs,pdfs);
  assert.equal(result.report.reference_strings_checked,10807);
  assert.equal(result.report.opening_illustrations_present,183);
  assert.equal(result.report.genesis_initial_chapters_reviewed,50);
  assert.equal(result.report.exodus_initial_chapters_reviewed,40);
  assert.equal(result.report.leviticus_initial_chapters_reviewed,27);
  assert.deepEqual(read('source/data/validation-report.json'),historical);
});

test('release is the default and requires all six PDFs even without HTML links to them',()=>{
  const originals=new Map(fs.readdirSync(fixture).filter(name=>name.endsWith('.html')).map(name=>[name,read(name)]));
  for(const [name,bytes] of originals)write(name,bytes.toString().replace(/href="[^"]+\.pdf"/g,'href="#"'));
  try{
    const result=run('--report-dir',path.join(temporary,'release-report'));
    assert.equal(result.status,1);
    assert.equal(result.report.validation_mode,'release');
    assert.equal(result.report.release_ready,false);
    assert.deepEqual(result.report.omitted_generated_pdfs,pdfs);
    for(const file of pdfs)assert.ok(result.report.errors.includes('Missing required release PDF '+file+'.'));
  }finally{for(const [name,bytes] of originals)write(name,bytes);}
});

for(const file of ['Genesis-Study.html','assets/paintings/genesis-01.jpg','assets/fonts/DejaVuSans.ttf']){
  test('source validation rejects a missing required reading asset: '+file,()=>{
    without(file,()=>{
      const result=run('--source');
      assert.equal(result.status,1);
      assert.equal(result.report.status,'FAIL');
      assert.ok(result.report.errors.some(message=>message.includes(file)),result.stdout);
    });
  });
}

for(const target of ['unregistered.pdf','assets/Genesis-Study.pdf']){
  test('source validation rejects a missing PDF outside the exact inventory: '+target,()=>{
    withHTMLLink(target,()=>{
      const result=run('--source');
      assert.equal(result.status,1);
      assert.ok(result.report.errors.some(message=>message.includes(target)),result.stdout);
    });
  });
}

test('URL decoding still permits only the exact root PDF target',()=>{
  withHTMLLink('./Genesis%2DStudy.pdf?download=1#page=1',()=>{
    const result=run('--source');
    assert.equal(result.status,0,result.stdout);
    assert.deepEqual(result.report.omitted_generated_pdfs,pdfs);
  });
});

test('source validation rejects an empty PDF that is present',()=>{
  write('Genesis-Study.pdf','');
  try{
    const result=run('--source');
    assert.equal(result.status,1);
    assert.ok(result.report.errors.includes('Invalid or empty release PDF Genesis-Study.pdf.'));
  }finally{fs.unlinkSync(path.join(fixture,'Genesis-Study.pdf'));}
});

test('invalid, conflicting, and incomplete flags fail before writing reports',()=>{
  const before=read('source/data/validation-source-report.json');
  for(const args of [['--soruce'],['--source','--release'],['--report-dir']]){
    const result=run(...args);
    assert.equal(result.status,2);
    assert.match(result.stderr,/Usage:/);
  }
  assert.deepEqual(read('source/data/validation-source-report.json'),before);
});

for(const [book,slug] of [['Genesis','genesis'],['Exodus','exodus'],['Leviticus','leviticus']]){
  test(book+' reading maps reject both a gap and an overlap through the shared validator',()=>{
    const file='source/'+slug+'-chapters/01.md';
    const row=new RegExp('^\\| '+book+' 1:1[–-][^\\n]+\\n','m');
    for(const operation of ['gap','overlap']){
      withChange(file,text=>{
        assert.match(text,row);
        return text.replace(row,match=>operation==='gap'?'':match+match);
      },()=>{
        const result=run('--source');
        assert.equal(result.status,1);
        assert.ok(result.report.errors.some(message=>message.includes(book+' 1 reading map')&&message.includes(operation==='gap'?'does not cover':'overlapping')),result.stdout);
        assert.equal(result.report.expanded_books[book].initial_chapters_reviewed,({Genesis:50,Exodus:40,Leviticus:27}[book])-1);
      });
    }
  });
}

test('duplicate audit records fail and cannot inflate completed chapter/verse counts',()=>{
  const file='source/data/leviticus-audit-01-14.json';
  withChange(file,text=>{const rows=JSON.parse(text);rows.push(rows[0]);return JSON.stringify(rows);},()=>{
    const result=run('--source');
    assert.equal(result.status,1);
    assert.ok(result.report.errors.includes('Duplicate Leviticus audit records for chapter 1.'));
    assert.equal(result.report.expanded_books.Leviticus.initial_chapters_reviewed,26);
    assert.equal(result.report.expanded_books.Leviticus.declared_reviewed_verses,859-17);
  });
});

test('missing chapter source fails and remains pending in the shared coverage ledger',()=>{
  without('source/exodus-chapters/01.md',()=>{
    const result=run('--source');
    assert.equal(result.status,1);
    assert.deepEqual(result.report.expanded_books.Exodus.missing_source_files,['01.md']);
    const ledger=JSON.parse(read('source/data/chapter-coverage.json'));
    assert.equal(ledger.find(row=>row.book==='Exodus'&&row.chapter===1).initial_chapter_review,'Pending');
  });
});

test('configuration cannot shorten a complete canonical book to hide absent chapters',()=>{
  withChange('source/data/edition-config.json',text=>{
    const config=JSON.parse(text);config.expanded_books[0].count=49;return JSON.stringify(config);
  },()=>{
    const result=run('--source');
    assert.equal(result.status,1);
    assert.ok(result.report.errors.includes('Expanded-book chapter count must match the complete KJV book: Genesis.'));
  });
});

test('a newly configured book must supply its own chapters, audits, paintings and standalone volume',()=>{
  const unused=JSON.parse(read('source/data/books.json')).find(row=>!fs.existsSync(path.join(fixture,'source',row.slug+'-chapters')));
  const {name:book,slug,chapters:count,number}=unused;
  withChange('source/data/edition-config.json',text=>{
    const config=JSON.parse(text);
    config.expanded_books.push({book,slug,count,number,subtitle:'Validation fixture',heading:'Validation fixture'});
    return JSON.stringify(config);
  },()=>{
    const result=run('--source');
    assert.equal(result.status,1);
    assert.equal(result.report.expanded_books[book].audit_records,0);
    assert.equal(result.report.expanded_books[book].missing_audit_chapters.length,count);
    assert.equal(result.report.expanded_books[book].missing_source_files.length,count);
    assert.ok(result.report.errors.includes('Missing release HTML file '+book+'-Study.html.'));
    assert.ok(result.report.errors.some(message=>message.includes('one opening for each '+book+' chapter')));
  });
});

test('the immutable checksum is independent of altered derived bundle metadata',()=>{
  withChange('assets/kjv-data.js',text=>text.replace(/"source_sha256":"[a-f0-9]{64}"/,'"source_sha256":"'+'0'.repeat(64)+'"'),()=>{
    const result=run('--source');
    assert.equal(result.status,1);
    assert.ok(result.report.errors.includes('KJV source checksum mismatch.'));
  });
});
