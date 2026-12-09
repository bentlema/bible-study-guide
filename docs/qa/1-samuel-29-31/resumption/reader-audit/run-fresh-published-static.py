#!/usr/bin/env python3
"""One external, read-only verification run against exact published Git files."""
import argparse, datetime, hashlib, json, os, pathlib, subprocess, sys
p=argparse.ArgumentParser();p.add_argument('--root',required=True);p.add_argument('--baseline',required=True);p.add_argument('--expected-head',required=True);p.add_argument('--output',required=True)
a=p.parse_args();root=pathlib.Path(a.root).resolve();baseline=pathlib.Path(a.baseline).resolve();out=pathlib.Path(a.output).resolve()
assert len(a.expected_head)==40 and all(c in '0123456789abcdef' for c in a.expected_head)
assert not out.exists(),'Preserve existing evidence; choose a new directory'
assert out!=root and root not in out.parents and out!=baseline and baseline not in out.parents

def git(at,*args):return subprocess.check_output(['git','-C',str(at),*args],text=True).strip()
def sha(b):return hashlib.sha256(b).hexdigest()
def ident(path):
 b=path.read_bytes();return {'bytes':len(b),'sha256':sha(b),'git_blob':hashlib.sha1(b'blob '+str(len(b)).encode()+b'\0'+b).hexdigest()}
assert git(root,'rev-parse','HEAD')==a.expected_head
assert git(baseline,'rev-parse','HEAD')=='e4abee25425276934130b8d52f35c78c995d42f2'
assert not git(root,'status','--porcelain=v1')
assert not git(baseline,'status','--porcelain=v1')
qa=root/'docs/qa/1-samuel-29-31'
expected_scripts={'check-static-reader.mjs':'22d3202730bc21369328de93df5d2b848a4e0aa9b845061542766e1b4160b320','static-reader-parser.py':'36ab43ed2b978a240b860fe06ce0ee90d56001d1affff28ae5d367da432e425f'}
for n,d in expected_scripts.items():assert ident(qa/n)['sha256']==d,'Reviewed QA bytes changed: '+n
out.mkdir(parents=True)
runtime=pathlib.Path(os.environ.get('CODEX_PRIMARY_RUNTIME_NODE_MODULES','/opt/codex/runtimes/codex-primary-runtime/dependencies/node/node_modules')).parent
env=os.environ.copy();env['QA_RUNTIME_ROOT']=str(runtime);env['QA_EXECUTION_OPERATOR']='/root/reader_runtime';env['GIT_OPTIONAL_LOCKS']='0'
node=env.get('CODEX_PRIMARY_RUNTIME_NODE','node');argv=[node,str(qa/'check-static-reader.mjs'),'--root',str(root),'--baseline',str(baseline),'--report',str(out/'published-static-reader.json')]
started=datetime.datetime.now(datetime.timezone.utc).isoformat()
run=subprocess.run(argv,env=env,capture_output=True,text=True)
(out/'published-static.stdout.txt').write_text(run.stdout);(out/'published-static.stderr.txt').write_text(run.stderr)
execution={'operator':'/root/reader_runtime','started_utc':started,'finished_utc':datetime.datetime.now(datetime.timezone.utc).isoformat(),'args':argv,'environment':{k:env[k] for k in ['QA_RUNTIME_ROOT','QA_EXECUTION_OPERATOR','GIT_OPTIONAL_LOCKS']},'tested_head':a.expected_head,'tested_tree':git(root,'rev-parse','HEAD^{tree}'),'baseline':git(baseline,'rev-parse','HEAD'),'exit_code':run.returncode,'rebuilt':False,'browser_launched':False,'scripts':{n:ident(qa/n) for n in expected_scripts}}
(out/'published-static-execution.json').write_text(json.dumps(execution,indent=2)+'\n')
assert run.returncode==0,run.stderr+run.stdout
report=json.loads((out/'published-static-reader.json').read_text());assert report['status']=='PASS_STATIC_ONLY'
assert report['tested_head']==a.expected_head and report['tested_tree']==execution['tested_tree']
bound={}
def bind(rel,digest,scope):
 if rel in bound:assert bound[rel]['sha256']==digest,'Conflicting input digest: '+rel
 else:bound[rel]={'sha256':digest,'scopes':[]}
 bound[rel]['scopes'].append(scope)
for rel,digest in report['input_sha256'].items():bind(rel,digest,'input_sha256')
for rel,row in report['resource_identities'].items():bind(rel,row['sha256'],'resource_identities')
for row in report['documents']:bind(row['file'],row['sha256'],'documents')
entries={}
for line in subprocess.check_output(['git','-C',str(root),'ls-tree','-rz','--full-tree','HEAD']).split(b'\0'):
 if not line:continue
 info,rel=line.decode().split('\t',1);mode,kind,blob=info.split();entries[rel]={'git_mode':mode,'git_type':kind,'git_blob':blob}
files=[]
for rel,row in sorted(bound.items()):
 f=root/rel;assert f.resolve().is_relative_to(root) and f.is_file();identity=ident(f);entry=entries[rel]
 assert entry['git_type']=='blob' and entry['git_mode']==('100755' if f.stat().st_mode&0o111 else '100644')
 assert identity['git_blob']==entry['git_blob'] and identity['sha256']==row['sha256']
 files.append({'path':rel,**entry,**identity,'recorded_scopes':row['scopes']})
assert not git(root,'status','--porcelain=v1') and not git(baseline,'status','--porcelain=v1')
binding={'status':'PASS_EXACT_PUBLISHED_STATIC_INPUT_BINDING','reviewer':'/root/reader_runtime','recorded_utc':datetime.datetime.now(datetime.timezone.utc).isoformat(),'tested_head':a.expected_head,'tested_tree':execution['tested_tree'],'scope':'Fresh actual published-checkout static execution without rebuilding; exact union of direct input hashes, resources and documents bound to published Git modes/blobs/bytes and SHA256. Browser acceptance remains separate and pending.','report':{'path':'published-static-reader.json',**ident(out/'published-static-reader.json')},'counts':{'direct_input_hashes':len(report['input_sha256']),'resources':len(report['resource_identities']),'documents':len(report['documents']),'deduplicated_union':len(files),'source_rendered_studies':report['matched_chapter_studies'],'image_placements':sum(row['image_placements'] for row in report['documents']),'svg_placements':sum(row['svg_placements'] for row in report['documents'])},'files':files,'worktree_status_after':'','rebuilt':False,'browser_launched':False,'errors':[]}
(out/'published-static-input-binding.json').write_text(json.dumps(binding,indent=2)+'\n')
print(json.dumps({k:binding[k] for k in ['status','tested_head','tested_tree','counts','errors']},indent=2))
