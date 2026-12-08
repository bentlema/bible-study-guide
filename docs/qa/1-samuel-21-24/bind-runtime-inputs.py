#!/usr/bin/env python3
"""Bind actual independent runtime inputs to the tested Git tree; no source mutation."""
import argparse,hashlib,json,subprocess
from pathlib import Path
from urllib.parse import unquote,urlparse
p=argparse.ArgumentParser();p.add_argument('--root',required=True);p.add_argument('--qa-root',required=True);p.add_argument('--phase',required=True);a=p.parse_args()
r=Path(a.root).resolve();q=Path(a.qa_root).resolve();phase=a.phase
assert q!=r and r not in q.parents,'Reports must remain outside checkout'
def sha(b):return hashlib.sha256(b).hexdigest()
def git(*args):return subprocess.check_output(['git','-C',str(r),*args])
head=git('rev-parse','HEAD').decode().strip();tree=git('rev-parse','HEAD^{tree}').decode().strip();status=git('status','--porcelain=v1').decode().strip();assert status==''
paths=[f'{phase}-source-to-html.json',f'{phase}-samuel/samuel-reader.json',f'{phase}-offline/offline-report.json',f'{phase}-charts/samuel-chart-captures.json']
expected={};sources={};extra=set();reports=[]
def add(rel,digest,source):
 if rel in expected:assert expected[rel]==digest,(rel,'Conflicting report identities')
 expected[rel]=digest;sources.setdefault(rel,[]).append(source)
for rel in paths:
 b=(q/rel).read_bytes();d=json.loads(b);assert d['status']=='PASS',(rel,d.get('status'));assert d['tested_head']==head and d['tested_tree']==tree,(rel,'Different tested commit')
 reports.append({'path':rel,'sha256':sha(b),'bytes':len(b)})
 for key in ['input_sha256','reading_asset_sha256']:
  for file,digest in d.get(key,{}).items():add(file,digest,rel)
 for row in d.get('documents',[]):add(row['file'],row['sha256'],rel)
 for row in d.get('preserved_files',[]):add(row['file'],row['sha256'],rel)
 for row in d.get('print_comparisons',[]):add(row['file'],row['current_sha256'],rel)
 for capture in d.get('capture_settlements',[]):
  for image in capture['images']:
   source=image['src'];u=urlparse(source)
   if u.scheme or source.startswith('//'):continue
   filename=unquote(u.path)
   target=(r/filename).resolve();assert r in target.parents
   extra.add(target.relative_to(r).as_posix())
for rel in extra:
 if rel not in expected:add(rel,sha((r/rel).read_bytes()),'Actual visible image resource in capture settlement')
entries={}
for raw in git('ls-tree','-rz','--full-tree','HEAD').split(b'\0'):
 if not raw:continue
 hdr,name=raw.split(b'\t',1);mode,typ,blob=hdr.decode().split();entries[name.decode()]={'mode':mode,'type':typ,'git_blob':blob}
files=[]
for rel,digest in sorted(expected.items()):
 b=(r/rel).read_bytes();assert sha(b)==digest,(rel,'Input changed since execution');e=entries[rel];assert e['type']=='blob';actualblob=hashlib.sha1(f'blob {len(b)}\0'.encode()+b).hexdigest();assert actualblob==e['git_blob'],(rel,'Disk differs from tested Git blob')
 files.append({'path':rel,'git_blob':e['git_blob'],'mode':e['mode'],'sha256':digest,'bytes':len(b),'evidence':sources[rel]})
report={'reviewer':'/root/reader_auditor','phase':phase,'result':'PASS','tested_head':head,'tested_tree':tree,'parents':git('show','-s','--format=%P','HEAD').decode().strip().split(),'worktree_status_after_tests':status,'runtime_identity_count':len(files),'method':'Union of actual source-render, Samuel-reader, seven-document, chart-capture and visible-image resource inputs. Every byte matches its execution report SHA-256 and actual tested Git blob. Full protected-tree and publication checks are separate.','script_sha256':sha(Path(__file__).read_bytes()),'reports':reports,'files':files}
output=q/f'{phase}-runtime-input-identities.json';output.write_text(json.dumps(report,indent=2)+'\n');print(json.dumps({'result':'PASS','head':head,'runtime_inputs':len(files),'report':str(output)}))
