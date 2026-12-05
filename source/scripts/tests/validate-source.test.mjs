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
