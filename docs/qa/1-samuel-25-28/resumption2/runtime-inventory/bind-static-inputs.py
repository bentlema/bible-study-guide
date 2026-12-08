#!/usr/bin/env python3
"""Bind unchanged static-checker evidence; no source or published checkout writes."""
import argparse,hashlib,json,subprocess,datetime
from pathlib import Path
p=argparse.ArgumentParser();p.add_argument('--root',required=True);p.add_argument('--report',required=True);p.add_argument('--output',required=True);p.add_argument('--phase',required=True);a=p.parse_args()
root=Path(a.root).resolve();rp=Path(a.report).resolve();out=Path(a.output).resolve();assert root not in out.parents and root not in rp.parents
raw=rp.read_bytes();d=json.loads(raw);assert d['status']=='PASS_STATIC_ONLY'
def sha(b):return hashlib.sha256(b).hexdigest()
def blob(b):return hashlib.sha1(f'blob {len(b)}\0'.encode()+b).hexdigest()
def git(*args):return subprocess.check_output(['git','-C',str(root),*args])
head=d['tested_head'];tree=d['tested_tree'];assert git('rev-parse',head+'^{tree}').decode().strip()==tree
entries={}
for row in git('ls-tree','-rz','--full-tree',head).split(b'\0'):
 if not row:continue
 h,n=row.split(b'\t',1);m,t,b=h.decode().split();entries[n.decode()]={'mode':m,'type':t,'git_blob':b}
expected={};sources={}
def add(rel,digest,source):
 if rel in expected:assert expected[rel]==digest,(rel,'conflicting static identities')
 expected[rel]=digest;sources.setdefault(rel,[]).append(source)
for rel,digest in d['input_sha256'].items():add(rel,digest,'source-or-reader-input')
for rel,v in d['resource_identities'].items():add(rel,v['sha256'],'static-local-resource')
for v in d['documents']:add(v['file'],v['sha256'],'static-html-document')
files=[]
for rel,digest in sorted(expected.items()):
 b=(root/rel).read_bytes();e=entries[rel];assert e['type']=='blob';assert sha(b)==digest,(rel,'disk differs from execution digest');assert blob(b)==e['git_blob'],(rel,'disk differs from tested Git blob');assert git('cat-file','blob',e['git_blob'])==b,(rel,'Git readback mismatch')
 files.append({'path':rel,**e,'sha256':digest,'bytes':len(b),'evidence':sources[rel]})
scripts=[]
for rel,digest in [('docs/qa/1-samuel-25-28/check-static-reader.mjs',d['qa_script_sha256']),('docs/qa/1-samuel-25-28/static-reader-parser.py',d['parser_sha256'])]:
 b=(root/rel).read_bytes();e=entries[rel];assert sha(b)==digest and blob(b)==e['git_blob'];scripts.append({'path':rel,**e,'sha256':digest,'bytes':len(b)})
assert d['worktree_status_after']==''
result={'execution_operator':'/root/runtime_inventory','static_script_declared_historical_reviewer':d.get('reviewer'),'phase':a.phase,'status':'PASS_STATIC_INPUT_BINDING_RUNTIME_BLOCKED','observed_utc':datetime.datetime.now(datetime.timezone.utc).isoformat(),'tested_head':head,'tested_tree':tree,'tested_parents':git('show','-s','--format=%P',head).decode().strip().split(),'baseline':'130cefd6037169a55eb02e8e9c9fa96e87862172','rebuilt':False,'static_report':{'path':rp.name,'sha256':sha(raw),'bytes':len(raw),'status':d['status']},'command':['node',str(root/'docs/qa/1-samuel-25-28/check-static-reader.mjs'),'--root',str(root),'--baseline','/workspace/scratch/5d982377613b/baseline','--report',str(rp)],'runtime_root':'/opt/codex/runtimes/codex-primary-runtime/dependencies/node','executed_checker_unchanged':True,'static_counts':{'expected_studies':d['expected_chapter_studies'],'actual_studies':d['actual_chapter_studies'],'matched_studies':d['matched_chapter_studies'],'metadata':d['metadata'],'documents':len(d['documents']),'image_placements':sum(x['image_placements'] for x in d['documents']),'svg_placements':sum(x['svg_placements'] for x in d['documents']),'unique_local_resources':len(d['resource_identities'])},'markdown_index':d['markdown_index'],'navigation':d['navigation'],'protected_implementation':d['protected_implementation'],'static_input_count':len(files),'static_input_identities':files,'executed_scripts':scripts,'input_binding_method':'Each execution-report SHA-256 was checked against current disk bytes, the exact tested commit tree blob, and direct Git blob readback. The tested commit is fixed even if later documentation-only commits advance the task branch.','errors':d['errors'],'clean_worktree_after_execution':True,'fresh_browser_sessions':0,'fresh_screenshots':0,'tested_browser':None,'tested_viewports':[],'runtime_accepted':False,'limits':d['limitations']+['Full-tree, retained-file and complete historical-suffix preservation are handled separately by the coordinator.'],'binding_script_sha256':sha(Path(__file__).read_bytes())}
out.write_text(json.dumps(result,indent=2)+'\n');print(json.dumps({k:result[k] for k in ['status','phase','tested_head','tested_tree','static_input_count','static_counts','errors']},indent=2))
