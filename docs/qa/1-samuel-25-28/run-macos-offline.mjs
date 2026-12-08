#!/usr/bin/env node
// Optional owner-run verification. Preparation uses Git/npm; browser contexts are offline.
// Never builds or edits either checkout, downloads a browser, or alters macOS security settings.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';

const [published, directoryArg, chromeArg] = process.argv.slice(2);
assert(/^[0-9a-f]{40}$/.test(published||''), 'Usage: node run-macos-offline.mjs PUBLISHED_MAIN_SHA NEW_DIRECTORY [EXISTING_CHROME_BINARY]');
assert(directoryArg, 'Choose a new, nonexistent output directory. Existing work is never reused or replaced.');
assert.equal(process.platform, 'darwin', 'This optional runner is for macOS. It has not been executed in the hosted environment.');
assert.equal(Number(process.versions.node.split('.')[0]), 24, 'Use Node.js 24.x, as required by the published project package.');
const chrome = path.resolve(chromeArg || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome');
fs.accessSync(chrome, fs.constants.X_OK);
assert(path.basename(chrome).startsWith('Google Chrome'), 'Supply an existing Google Chrome application executable.');
const runDir = path.resolve(directoryArg);
assert(!fs.existsSync(runDir), 'Output directory already exists; choose a new directory to preserve earlier results.');
fs.mkdirSync(runDir, {recursive:true});
const checkout=path.join(runDir,'published'), baseline=path.join(runDir,'baseline'), runtime=path.join(runDir,'runtime'), evidence=path.join(runDir,'evidence');
fs.mkdirSync(evidence);fs.mkdirSync(runtime);
const base='130cefd6037169a55eb02e8e9c9fa96e87862172';
const qaRel='docs/qa/1-samuel-25-28';
const hash=b=>createHash('sha256').update(b).digest('hex');
const fileIdentity=p=>{const b=fs.readFileSync(p);return {sha256:hash(b),bytes:b.length};};
const write=(name,data)=>fs.writeFileSync(path.join(evidence,name),JSON.stringify(data,null,2)+'\n');
const env={...process.env,PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD:'1',QA_RUNTIME_ROOT:runtime,CHROMIUM_PATH:chrome,QA_BROWSER_PRODUCT:'Google Chrome',QA_EXECUTION_OPERATOR:'owner-run macOS verification',GIT_OPTIONAL_LOCKS:'0'};
const report={schema:1,script_author:'/root/reader_auditor',execution_operator:'owner-run macOS verification',status:'RUNNING',acceptance_status:'PENDING_INDEPENDENT_REVIEW',scope:'Owner-run exact-published reader checks. Machine results require separate examination of reports and actual screenshots before acceptance.',repository:'https://github.com/bentlema/bible-study-guide',requested_published_commit:published,starting_main:base,os:{platform:process.platform,release:os.release(),architecture:os.arch()},node:process.version,browser:{product:'Google Chrome',selected_executable_basename:path.basename(chrome),...fileIdentity(chrome),downloaded:false,sandbox_enabled_on_macos:true},viewports:[{width:1440,height:1000},{width:390,height:844}],fresh_checkouts:true,rebuilt:false,browser_network_offline:true,commands:[],limits:['Preparation uses the network for Git and locked npm packages; actual browser contexts use file:// URLs with networking disabled.','A machine PASS does not replace independent direct inspection of every actual PNG and review of the exact evidence.','No physical-device, Safari, Firefox or PDF verification. Print checks cover browser print-media dimensions.','Fresh-checkout preservation covers published Git files and the seven historical suffixes, not inaccessible hosted prior worktrees, private archives or independent backups.','Original capture discrepancies must remain; any supplemental capture belongs in a separate file and review.']};
function run(program,args,label,cwd=runDir){
 console.log(label);
 try{
  const stdout=execFileSync(program,args,{cwd,env,encoding:'utf8',maxBuffer:64*1024*1024,stdio:['ignore','pipe','pipe']});
  fs.writeFileSync(path.join(evidence,label+'.stdout.txt'),stdout);
  report.commands.push({label,program:path.basename(program),exit_code:0});return stdout;
 }catch(error){
  fs.writeFileSync(path.join(evidence,label+'.stdout.txt'),error.stdout||'');
  fs.writeFileSync(path.join(evidence,label+'.stderr.txt'),error.stderr||String(error));
  report.commands.push({label,program:path.basename(program),exit_code:error.status??null});throw Error(label+' failed; see its retained log. No retry or alternate browser is attempted.');
 }
}
function git(...args){return execFileSync('git',['-C',checkout,...args],{env,encoding:'utf8',maxBuffer:64*1024*1024}).trim();}
function gitBytes(...args){return execFileSync('git',['-C',checkout,...args],{env,maxBuffer:64*1024*1024});}
function tree(ref){
 const map=new Map();
 for(const row of gitBytes('ls-tree','-rz','--full-tree',ref).toString().split('\0').filter(Boolean)){
  const [head,rel]=row.split('\t');const [mode,type,blob]=head.split(' ');map.set(rel,{mode,type,git_blob:blob});
 }return map;
}
try{
 report.npm=run('npm',['--version'],'npm-version').trim();
 run('git',['clone','--no-checkout','https://github.com/bentlema/bible-study-guide.git',checkout],'clone');
 assert.equal(git('cat-file','-t',published),'commit');
 git('merge-base','--is-ancestor',published,'origin/main');
 report.live_main_at_clone=git('rev-parse','origin/main');
 run('git',['-C',checkout,'switch','--detach',published],'checkout-published');
 run('git',['-C',checkout,'worktree','add','--detach',baseline,base],'checkout-baseline');
 assert.equal(git('status','--porcelain=v1'),'');
 assert.equal(execFileSync('git',['-C',baseline,'status','--porcelain=v1'],{env,encoding:'utf8'}).trim(),'');
 report.tested_head=git('rev-parse','HEAD');report.tested_tree=git('rev-parse','HEAD^{tree}');report.parents=git('show','-s','--format=%P','HEAD').split(' ');
 const qa=path.join(checkout,qaRel);
 assert(fs.readFileSync(fileURLToPath(import.meta.url)).equals(fs.readFileSync(path.join(qa,'run-macos-offline.mjs'))),'Runner bytes differ from the exact published checkpoint. Use its committed runner.');
 report.scripts=Object.fromEntries(['run-macos-offline.mjs','verify-samuel-reader.mjs','check-source-to-html.mjs','check-offline.mjs','capture-samuel-chart.mjs'].map(n=>[n,fileIdentity(path.join(qa,n))]));
 for(const name of ['package.json','package-lock.json'])fs.copyFileSync(path.join(checkout,'source',name),path.join(runtime,name));
 report.locked_dependencies={package:fileIdentity(path.join(runtime,'package.json')),lock:fileIdentity(path.join(runtime,'package-lock.json')),installation_outside_checkouts:true,playwright_skip_browser_download:true,lifecycle_scripts_disabled:true};
 run('npm',['ci','--ignore-scripts','--no-audit','--no-fund'],'install-locked-packages',runtime);
 run(process.execPath,[path.join(qa,'check-source-to-html.mjs'),'--root',checkout,'--report',path.join(evidence,'published-source-to-html.json')],'source-to-html');
 run(process.execPath,[path.join(qa,'verify-samuel-reader.mjs'),checkout,baseline,path.join(evidence,'published-samuel')],'samuel-routes');
 run(process.execPath,[path.join(qa,'check-offline.mjs'),'--root',checkout,'--report-dir',path.join(evidence,'published-offline')],'seven-documents');
 run(process.execPath,[path.join(qa,'capture-samuel-chart.mjs'),checkout,path.join(evidence,'published-charts')],'chart-captures');
 const names=['published-source-to-html.json','published-samuel/samuel-reader.json','published-offline/offline-report.json','published-charts/samuel-chart-captures.json'];
 const reports=names.map(n=>({name:n,data:JSON.parse(fs.readFileSync(path.join(evidence,n),'utf8'))}));
 const versions=new Set(),inputs=new Map();
 function bind(rel,digest,from){const old=inputs.get(rel);assert(!old||old.sha256===digest,'Conflicting runtime identity: '+rel);inputs.set(rel,{sha256:digest,evidence:[...(old?.evidence||[]),from]});}
 for(const {name,data} of reports){
  assert.equal(data.status,'PASS',name);assert.equal(data.browser_product,'Google Chrome');assert.equal(data.execution_operator,'owner-run macOS verification');assert.equal(data.independent_review_status,'PENDING_SEPARATE_EVIDENCE_AND_SCREENSHOT_REVIEW');assert(data.browser_runtime?.product,'Missing actual browser protocol identity');assert.equal(data.platform,'darwin');assert.equal(data.tested_head,published);assert.equal(data.tested_tree,report.tested_tree);versions.add(data.browser_version);
  for(const key of ['input_sha256','reading_asset_sha256'])for(const [rel,digest] of Object.entries(data[key]||{}))bind(rel,digest,name);
  for(const row of data.documents||[])bind(row.file,row.sha256,name);
  for(const row of data.preserved_files||[])bind(row.file,row.sha256,name);
  for(const row of data.print_comparisons||[])bind(row.file,row.current_sha256,name);
  for(const capture of data.capture_settlements||[])for(const img of capture.images){
   const rel=img.src.split(/[?#]/)[0];assert(!/^[a-z]+:|^\/\//i.test(rel),'External captured image');
   const target=path.resolve(checkout,decodeURIComponent(rel));assert(target.startsWith(checkout+path.sep));bind(path.relative(checkout,target),fileIdentity(target).sha256,name);
  }
 }
 assert.equal(versions.size,1,'One actual installed browser version must serve the whole run');report.browser.version=[...versions][0];
 const current=tree('HEAD'),before=tree(base),allFiles=[];
 for(const [rel,entry] of current){
  const b=fs.readFileSync(path.join(checkout,rel));assert.equal(createHash('sha1').update(Buffer.concat([Buffer.from(`blob ${b.length}\0`),b])).digest('hex'),entry.git_blob,'Disk differs from published blob: '+rel);
  allFiles.push({path:rel,...entry,sha256:hash(b),bytes:b.length});
 }
 const finalByPath=new Map(allFiles.map(x=>[x.path,x]));
 const bound=[...inputs].map(([rel,expected])=>{const actual=finalByPath.get(rel);assert(actual,'Untracked runtime input: '+rel);assert.equal(actual.sha256,expected.sha256);return {...actual,evidence:expected.evidence};});
 write('published-runtime-input-identities.json',{status:'PASS',tested_head:published,tested_tree:report.tested_tree,scope:'Exact union of runtime source/render/route/document/chart/image inputs bound to published Git blobs and SHA-256.',files:bound});
 const author=JSON.parse(fs.readFileSync(path.join(qa,'ownership-before-editing.json'),'utf8'));
 const coord=JSON.parse(fs.readFileSync(path.join(qa,'coordinator-ownership-before-editing.json'),'utf8'));
 assert.equal(author.starting_main,base);assert.equal(coord.starting_main,base);
 const editorial=author.source_author?.owned_paths||author.author?.owned_paths;assert(Array.isArray(editorial));
 const allowed=new Set([...editorial,...coord.exact_owned_existing_paths]),newExact=new Set([...editorial,...coord.exact_owned_new_paths.filter(p=>!p.endsWith('/'))]),newPrefixes=coord.exact_owned_new_paths.filter(p=>p.endsWith('/'));
 const protectedFiles=[];
 for(const [rel,old] of before){assert(current.has(rel),'Starting file deleted: '+rel);assert.equal(current.get(rel).mode,old.mode);if(!allowed.has(rel)){assert.equal(current.get(rel).git_blob,old.git_blob,'Protected file changed: '+rel);protectedFiles.push(finalByPath.get(rel));}}
 for(const rel of current.keys())if(!before.has(rel))assert(newExact.has(rel)||newPrefixes.some(prefix=>rel.startsWith(prefix)),'Addition outside recorded ownership: '+rel);
 const suffixes=[];
 for(const rel of ['docs/handoffs/09-1-samuel.md','docs/PROJECT-CONTEXT.md','docs/STATUS.md','docs/WORKFLOW.md','docs/CHAPTER-EXPANSION-PRIORITY.md','source/PROJECT-PLAN.md','docs/handoffs/00-coordination.md']){
  const old=gitBytes('show',base+':'+rel),now=fs.readFileSync(path.join(checkout,rel));assert(now.subarray(now.length-old.length).equals(old),'Historical suffix changed: '+rel);suffixes.push({path:rel,prior_bytes:old.length,prior_sha256:hash(old),exact_suffix:true});
 }
 for(let n=29;n<=31;n++)assert(!current.has(`source/1-samuel-chapters/${n}.md`),'Later manuscript drafted');
 assert.equal(finalByPath.get('source/data/TEXT-PCE.txt').sha256,'ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5');
 write('published-git-preservation.json',{status:'PASS',tested_head:published,tested_tree:report.tested_tree,starting_main:base,scope:'Fresh published-vs-starting-main Git tree, exact ownership, every final file, seven suffixes and immutable Scripture. No hosted historical worktree/private archive check is claimed.',protected_files:protectedFiles,suffixes,final_files:allFiles});
 assert.equal(git('status','--porcelain=v1'),'');
 assert.equal(execFileSync('git',['-C',baseline,'status','--porcelain=v1'],{env,encoding:'utf8'}).trim(),'');
 report.component_reports=names.map(name=>({name,...fileIdentity(path.join(evidence,name))}));report.runtime_inputs=bound.length;report.final_files=allFiles.length;report.protected_files=protectedFiles.length;report.historical_suffixes=suffixes.length;
 report.status='MACHINE_CHECKS_PASSED_REVIEW_PENDING';
}catch(error){report.status='BLOCKED_OR_FAILED';report.error=String(error.stack||error);process.exitCode=1;}
finally{
 const screenshots=[];
 function scan(dir){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,entry.name);if(entry.isDirectory())scan(p);else if(entry.isFile()&&entry.name.endsWith('.png'))screenshots.push({path:path.relative(evidence,p),...fileIdentity(p)});}}
 scan(evidence);report.screenshots=screenshots;report.finished_utc=new Date().toISOString();write('macos-run-summary.json',report);
 const archive=path.join(runDir,'Bible-Study-Guide-1-Samuel-25-28-offline-evidence.tar.gz');
 try{execFileSync('/usr/bin/tar',['-czf',archive,'-C',runDir,'evidence'],{env});const digest=fileIdentity(archive).sha256;fs.writeFileSync(archive+'.sha256',digest+'  '+path.basename(archive)+'\n');console.log(JSON.stringify({status:report.status,acceptance_status:report.acceptance_status,archive,sha256:digest,screenshots:screenshots.length,error:report.error},null,2));}
 catch(error){console.error('Evidence remains in '+evidence+'; archive creation failed: '+error);process.exitCode=1;}
}
