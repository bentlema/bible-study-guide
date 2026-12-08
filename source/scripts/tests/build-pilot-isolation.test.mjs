// Exercise the actual builder in a disposable copy. No pilot manuscript is created.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
import {spawnSync} from 'node:child_process';
import {test} from 'node:test';
import {selectEditionFragments} from '../edition-fragments.mjs';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../../..');
const canonical=['genesis','exodus','leviticus','numbers','deuteronomy','joshua','1-samuel'];
const expanded=['genesis','exodus','leviticus'];
test('range discovery preserves integrated and survey segments, excludes unregistered canonical ranges',()=>{
  const files=['prophecy-ot-narrative.json','prophecy-leviticus-15-27.json','prophecy-register.json',
    'prophecy-numbers-01-04.json','prophecy-joshua-05-08.json','prophecy-1-samuel-01-04.json',
    'research-exodus-01-20.json','research-genesis-18-34.json','research-ot-narrative.json',
    'research-deuteronomy-01-04.json','research-numbers-01-04.json'];
  assert.deepEqual(selectEditionFragments(files,'prophecy',canonical,expanded),files.slice(0,2));
  assert.deepEqual(selectEditionFragments(files,'research',canonical,expanded),files.slice(6,9));
  assert.ok(selectEditionFragments(files,'prophecy',canonical,[...expanded,'numbers']).includes('prophecy-numbers-01-04.json'));
});

test('real edition rebuild stays byte-identical with unregistered book fragments and HTML-review register proposals',()=>{
  const temporary=fs.mkdtempSync(path.join(os.tmpdir(),'bible-pilot-build-'));
  const fixture=path.join(temporary,'guide');
  try {
    const excluded=new Set(['.git','node_modules','.venv','__pycache__','tmp','dist','teacher-transcripts','artwork-masters','generated_images','pdf-runtime','dom-runtime']);
    fs.cpSync(root,fixture,{recursive:true,filter:file=>{
      const relative=path.relative(root,file);
      return !relative.split(path.sep).some(part=>excluded.has(part))&&!/\.(?:pdf|zip|log)$/i.test(relative);
    }});
    // The builder uses only Marked from npm; reuse the installed locked package.
    const require=createRequire(path.join(root,'source/package.json'));
    const markedRoot=path.resolve(path.dirname(require.resolve('marked')),'..');
    assert.equal(JSON.parse(fs.readFileSync(path.join(markedRoot,'package.json'))).version,'17.0.5');
    fs.mkdirSync(path.join(fixture,'source/node_modules'),{recursive:true});
    fs.symlinkSync(markedRoot,path.join(fixture,'source/node_modules/marked'),'dir');
    const inventory=['index.html','Genesis-Study.html','Exodus-Study.html','Leviticus-Study.html','README.html','manifest.json',
      'assets/kjv-data.js','assets/guide-data.js','source/data/bible-metadata.json',
      'source/data/prophecy-register.json','source/data/prophecy-register.csv','source/data/books.json',
      'source/data/reading-plan.json','source/data/sources.json',
      ...expanded.map(book=>'source/data/'+book+'-chapters.json'),
      'source/data/TEXT-PCE.txt','source/data/edition-config.json','source/data/artwork-plan.json',
      'source/data/validation-report.json','source/data/validation-source-report.json',
      'source/data/chapter-coverage.json','source/data/chapter-coverage.csv'];
    const hashes=()=>Object.fromEntries(inventory.map(file=>[file,crypto.createHash('sha256').update(fs.readFileSync(path.join(fixture,file))).digest('hex')]));
    const before=hashes();
    const build=()=>{
      const result=spawnSync(process.execPath,['source/scripts/build.mjs'],{cwd:fixture,encoding:'utf8',maxBuffer:8*1024*1024});
      assert.ifError(result.error);
      assert.equal(result.status,0,result.stderr+'\n'+result.stdout);
    };
    build();
    assert.deepEqual(hashes(),before,'Baseline build changed existing output or protected data');
    const registered=JSON.parse(fs.readFileSync(path.join(fixture,'source/data/edition-config.json')));
    const books=JSON.parse(fs.readFileSync(path.join(fixture,'source/data/books.json')));
    const unregistered=books.find(row=>!registered.html_review_books.includes(row.name)&&!registered.expanded_books.some(config=>config.book===row.name));
    const proposals=books.filter(row=>registered.html_review_books.includes(row.name)).map(row=>[row.slug,'prophecy']);
    for(const [slug,kind] of [...proposals,[unregistered.slug,'prophecy'],[unregistered.slug,'research']]) {
      // Invalid JSON proves that an unregistered fragment is never even consumed.
      fs.writeFileSync(path.join(fixture,'source/data',kind+'-'+slug+'-01-04.json'),'unregistered pilot fixture; deliberately not JSON\n');
    }
    build();
    assert.deepEqual(hashes(),before,'Unregistered pilot material leaked into the edition');
  } finally { fs.rmSync(temporary,{recursive:true,force:true}); }
});
