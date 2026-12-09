import argparse,datetime,hashlib,json,pathlib,subprocess
p=argparse.ArgumentParser();p.add_argument('commit');p.add_argument('stage');args=p.parse_args()
r=pathlib.Path('/workspace/scratch/91ca2aa4d755/content-review');e=pathlib.Path('/workspace/scratch/91ca2aa4d755/reviewer-evidence');base='e4abee25425276934130b8d52f35c78c995d42f2'
paths=json.loads((e/'ownership-before-review.json').read_text())['editorial_files_read_only']
def git(*a):return subprocess.check_output(['git','-C',str(r),*a])
head=git('rev-parse','HEAD').decode().strip();assert head==args.commit,(head,args.commit)
assert git('status','--porcelain')==b'', 'Reviewer worktree is not clean'
out=e/('snapshot-'+args.stage);out.mkdir(exist_ok=False)
records=[]
for rel in paths:
 b=git('show',head+':'+rel);assert b==(r/rel).read_bytes(),rel
 f=out/rel;f.parent.mkdir(parents=True,exist_ok=True);f.write_bytes(b)
 records.append({'path':rel,'bytes':len(b),'sha256':hashlib.sha256(b).hexdigest(),'git_blob':git('rev-parse',head+':'+rel).decode().strip()})
old=git('show',base+':docs/handoffs/09-1-samuel.md');new=(r/'docs/handoffs/09-1-samuel.md').read_bytes();assert new.endswith(old),'Handoff suffix changed'
(out/'new-handoff-prefix.md').write_bytes(new[:-len(old)])
def tree(commit):
 rows={}
 for item in git('ls-tree','-rz',commit).split(b'\0'):
  if not item:continue
  meta,path=item.split(b'\t',1);mode,kind,oid=meta.decode().split();rows[path.decode()]={'mode':mode,'kind':kind,'oid':oid}
 return rows
bt,ct=tree(base),tree(head);changes=git('diff','--name-only',base,head).decode().splitlines();assert sorted(changes)==sorted(paths),changes
unowned=[rel for rel in bt if rel not in paths];assert all(ct.get(rel)==bt[rel] for rel in unowned),'Unowned baseline path changed'
record={'reviewer':'/root/content_review','stage':args.stage,'snapshot_at_utc':datetime.datetime.now(datetime.timezone.utc).isoformat(),'read_status':'Captured for actual review; content verdict recorded separately after reading.','commit':head,'tree':git('rev-parse','HEAD^{tree}').decode().strip(),'parents':git('show','-s','--format=%P',head).decode().split(),'source_worktree':str(r),'files':records,'exact_changed_paths':changes,'baseline_unowned_paths_preserved':len(unowned),'baseline_complete_tree_entries':len(bt),'candidate_complete_tree_entries':len(ct),'handoff_suffix':{'bytes':len(old),'sha256':hashlib.sha256(old).hexdigest(),'exact_suffix_preserved':True,'new_prefix_bytes':len(new)-len(old)}}
(e/('snapshot-'+args.stage+'-manifest.json')).write_text(json.dumps(record,indent=2)+'\n');print(json.dumps(record,indent=2))
