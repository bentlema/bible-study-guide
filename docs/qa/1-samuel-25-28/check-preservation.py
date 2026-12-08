#!/usr/bin/env python3
"""Read-only bounded milestone preservation audit. Writes only external evidence."""
import argparse, hashlib, json, os, subprocess
from pathlib import Path

parser=argparse.ArgumentParser()
parser.add_argument('--root',required=True)
parser.add_argument('--evidence',required=True)
parser.add_argument('--report',required=True)
parser.add_argument('--skip-retained',action='store_true',help='Candidate-only targeted check; final actual-published audit must omit this flag.')
args=parser.parse_args()
root=Path(args.root).resolve(); evidence=Path(args.evidence).resolve(); dest=Path(args.report).resolve()
assert dest!=root and root not in dest.parents,'Report must be outside checkout'
def sha(data): return hashlib.sha256(data).hexdigest()
def git(*argv): return subprocess.check_output(['git','-C',str(root),*argv])
def ident(p):
 b=p.read_bytes();return {'sha256':sha(b),'bytes':len(b)}
inputs={}
def read_record(name):
 p=evidence/name;inputs[name]=ident(p);return json.loads(p.read_text())
initial=read_record('audit/initial-tree-readback.json')
author=read_record('ownership-before-editing.json')
coord=read_record('coordinator-ownership-before-editing.json')
retained=read_record('audit/retained-files-before.json')
assert author['recorded_before_editorial_edits'] and coord['recorded_before_shared_edits']
assert author['starting_main']==coord['starting_main']==initial['commit']
base=initial['commit']
allowed_existing=set(author['source_author']['owned_paths'])|set(coord['exact_owned_existing_paths'])
allowed_new=set(author['source_author']['owned_paths'])|{p for p in coord['exact_owned_new_paths'] if not p.endswith('/')}
allowed_prefixes=[p for p in coord['exact_owned_new_paths'] if p.endswith('/')]
report={'reviewer':'/root/reader_auditor','result':'RUNNING','tested_head':git('rev-parse','HEAD').decode().strip(),'tested_tree':git('rev-parse','HEAD^{tree}').decode().strip(),'starting_main':base,'script':ident(Path(__file__)),'input_evidence':inputs,'checkout':str(root),'worktree_status':git('status','--porcelain=v1').decode().strip(),'scope':'Exact recorded ownership, all protected starting-tree paths, seven complete historical byte suffixes, immutable Scripture and absence of later manuscripts; retained preceding files checked unless explicitly skipped for candidate-only scope.','errors':[],'protected_files':[],'authorized_modified_paths':[],'added_paths':[],'suffixes':[]}
def check(ok,message,detail=None):
 if not ok: report['errors'].append({'message':message,'detail':detail})
check(report['worktree_status']=='','Checkout must be clean',report['worktree_status'])
entries={}
for raw in git('ls-tree','-rz','--full-tree','HEAD').split(b'\0'):
 if not raw:continue
 header,name=raw.split(b'\t',1);mode,typ,blob=header.decode().split();name=name.decode()
 entries[name]={'mode':mode,'type':typ,'git_blob':blob}
initial_paths={f['path'] for f in initial['files']}
for old in initial['files']:
 rel=old['path'];p=root/rel;new=entries.get(rel)
 check(new is not None,'Starting-tree path removed',rel)
 if new is None:continue
 check(new['mode']==old['mode'],'Starting-tree mode changed',rel)
 if rel in allowed_existing:
  if new['git_blob']!=old['git_blob']:report['authorized_modified_paths'].append(rel)
  continue
 actual=ident(p)
 ok=actual['sha256']==old['sha256'] and actual['bytes']==old['bytes'] and new['git_blob']==old['git_blob']
 check(ok,'Protected starting-tree file changed',rel)
 report['protected_files'].append({'path':rel,'git_blob':new['git_blob'],**actual,'unchanged':ok})
for rel in sorted(set(entries)-initial_paths):
 ok=rel in allowed_new or any(rel.startswith(prefix) for prefix in allowed_prefixes)
 check(ok,'Addition outside recorded ownership',rel);report['added_paths'].append({'path':rel,'authorized':ok})
suffix_paths=['docs/handoffs/09-1-samuel.md','docs/PROJECT-CONTEXT.md','docs/STATUS.md','docs/WORKFLOW.md','docs/CHAPTER-EXPANSION-PRIORITY.md','source/PROJECT-PLAN.md','docs/handoffs/00-coordination.md']
for rel in suffix_paths:
 before=git('show',base+':'+rel);after=(root/rel).read_bytes();ok=after.endswith(before)
 check(ok,'Complete historical suffix changed',rel)
 report['suffixes'].append({'path':rel,'prior_bytes':len(before),'prior_sha256':sha(before),'prefix_bytes':len(after)-len(before),'complete_exact_byte_suffix':ok})
for ch in range(29,32):
 rel=f'source/1-samuel-chapters/{ch:02}.md';check(rel not in entries and not (root/rel).exists(),'Later study drafted beyond stop boundary',rel)
report['later_studies_29_through_31_absent']=not any((root/f'source/1-samuel-chapters/{n:02}.md').exists() for n in range(29,32))
report['immutable_kjv_sha256']=ident(root/'source/data/TEXT-PCE.txt')['sha256']
check(report['immutable_kjv_sha256']=='ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5','Immutable KJV checksum changed')
report['retained_preceding_files']={'source_inventory':inputs['audit/retained-files-before.json'],'expected_count':retained['count'],'checked_count':0,'mismatches':[],'skipped':args.skip_retained,'limits':'Checks the retained items that actually existed at initial observation, excluding dependency node_modules as recorded. No absent worktree/metadata repair, pruning, recovery or independent private backup is claimed.'}
if not args.skip_retained:
 for item in retained['items']:
  p=Path(item['path']);issue=None
  if item['type']=='file':
   if not p.is_file() or p.is_symlink():issue='missing or changed type'
   else:
    current=ident(p)
    if current['sha256']!=item['sha256'] or current['bytes']!=item['bytes']:issue='bytes changed'
  elif item['type']=='symlink':
   if not p.is_symlink() or os.readlink(p)!=item['target']:issue='link changed'
  else:issue='unrecognized recorded type'
  if issue:report['retained_preceding_files']['mismatches'].append({'path':str(p),'issue':issue})
  report['retained_preceding_files']['checked_count']+=1
 check(not report['retained_preceding_files']['mismatches'],'Retained prior files changed',report['retained_preceding_files']['mismatches'])
report['protected_baseline_count']=len(report['protected_files'])
report['worktree_status_after_check']=git('status','--porcelain=v1').decode().strip()
check(report['worktree_status_after_check']=='','Checkout changed during preservation audit',report['worktree_status_after_check'])
report['result']='PASS' if not report['errors'] else 'FAIL'
dest.parent.mkdir(parents=True,exist_ok=True);dest.write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps({'result':report['result'],'head':report['tested_head'],'protected_files':len(report['protected_files']),'exact_suffixes':sum(x['complete_exact_byte_suffix'] for x in report['suffixes']),'retained_checked':report['retained_preceding_files']['checked_count'],'errors':report['errors']}))
raise SystemExit(0 if report['result']=='PASS' else 1)
