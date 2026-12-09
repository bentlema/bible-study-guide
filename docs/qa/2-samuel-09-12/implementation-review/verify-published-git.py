#!/usr/bin/env python3
"""Independent read-only published Git object/tree/disk verification."""
from pathlib import Path
import argparse, datetime, hashlib, json, os, stat, subprocess

p=argparse.ArgumentParser()
p.add_argument('--checkout',required=True)
p.add_argument('--commit-json',required=True)
p.add_argument('--tree-json',required=True)
p.add_argument('--baseline',required=True)
p.add_argument('--output',required=True)
a=p.parse_args()
root=Path(a.checkout).resolve(); output=Path(a.output).resolve()
assert output!=root and root not in output.parents
assert not output.exists(), 'Retain original receipts; choose a new output'
def git(*args):
    return subprocess.check_output(['git','-C',str(root),*args])
def sha256(b): return hashlib.sha256(b).hexdigest()
def oid(kind,b): return hashlib.sha1(kind.encode()+b' '+str(len(b)).encode()+b'\0'+b).hexdigest()
def entries(ref,recursive=True):
    rows=git('ls-tree','-rzt','--full-tree',ref).split(b'\0') if recursive else git('ls-tree','-z',ref).split(b'\0')
    out={}
    for line in rows:
        if not line:continue
        spec,name=line.split(b'\t',1);mode,kind,ident=spec.decode().split()
        out[name.decode()]={'mode':mode,'type':kind,'sha':ident}
    return out

assert git('status','--porcelain=v1').strip()==b'', 'Checkout is not clean'
api_commit=json.loads(Path(a.commit_json).read_text())
api_tree=json.loads(Path(a.tree_json).read_text())
commit=git('rev-parse','HEAD').decode().strip()
tree=git('rev-parse','HEAD^{tree}').decode().strip()
assert commit==api_commit['sha']
assert tree==api_tree['sha']==api_commit['tree']['sha']
assert api_tree['truncated'] is False
raw_commit=git('cat-file','commit',commit)
assert oid('commit',raw_commit)==commit
headers,message=raw_commit.split(b'\n\n',1)
parents=[x[7:].decode() for x in headers.splitlines() if x.startswith(b'parent ')]
assert parents==[x['sha'] for x in api_commit['parents']]
assert message.decode().rstrip('\n')==api_commit['message'].rstrip('\n')
local=entries('HEAD')
remote={x['path']:{k:x[k] for k in ['mode','type','sha']} for x in api_tree['tree']}
assert len(remote)==len(api_tree['tree']), 'Duplicate API paths'
assert local==remote, 'Complete local and API trees differ'
raw_trees={tree}|{x['sha'] for x in local.values() if x['type']=='tree'}
for ident in raw_trees:
    assert oid('tree',git('cat-file','tree',ident))==ident
files=[]
remote_rows={x['path']:x for x in api_tree['tree']}
for rel,entry in sorted(local.items()):
    if entry['type']=='tree':continue
    assert entry['type']=='blob', 'Unsupported published entry type'
    path=root/rel
    blob=git('cat-file','blob',entry['sha'])
    assert oid('blob',blob)==entry['sha'], rel
    if entry['mode']=='120000':
        assert path.is_symlink();disk=os.readlink(path).encode()
    else:
        assert path.is_file() and not path.is_symlink(),rel
        disk=path.read_bytes()
        assert bool(path.stat().st_mode&0o111)==(entry['mode']=='100755'),rel
    assert disk==blob,rel
    if 'size' in remote_rows[rel]:assert len(blob)==remote_rows[rel]['size'],rel
    files.append({'path':rel,**entry,'bytes':len(blob),'sha256':sha256(blob)})
before=entries(a.baseline)
before_files={p:e for p,e in before.items() if e['type']!='tree'}
now_files={p:e for p,e in local.items() if e['type']!='tree'}
missing=sorted(set(before_files)-set(now_files));added=sorted(set(now_files)-set(before_files))
changed=[{'path':p,'before':before_files[p],'after':now_files[p]} for p in sorted(set(before_files)&set(now_files)) if before_files[p]!=now_files[p]]
unchanged=[p for p in sorted(set(before_files)&set(now_files)) if before_files[p]==now_files[p]]
assert not missing, 'Starting files deleted'
suffixes=[]
for rel in ['docs/PROJECT-CONTEXT.md','docs/STATUS.md','docs/WORKFLOW.md','docs/CHAPTER-EXPANSION-PRIORITY.md','source/PROJECT-PLAN.md','docs/handoffs/00-coordination.md','docs/handoffs/10-2-samuel.md']:
    old=git('show',a.baseline+':'+rel);new=(root/rel).read_bytes()
    assert new.endswith(old),rel
    suffixes.append({'path':rel,'prior_bytes':len(old),'prior_sha256':sha256(old),'exact_suffix':True,'whole_file_unchanged':new==old})
corpus=(root/'source/data/TEXT-PCE.txt').read_bytes()
assert sha256(corpus)=='ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5'
assert not (root/'source/2-samuel-chapters/13.md').exists(), 'Assignment boundary exceeded'
assert git('status','--porcelain=v1').strip()==b''
record={'status':'PASS','reviewer':'/root/implementation_review','scope':'Actual fetched Git commit, every raw tree/blob object and disk file, complete API tree, ordered parents, modes, baseline preservation, seven exact historical suffixes and immutable Scripture. No browser or substantive content review is claimed.','checked_utc':datetime.datetime.now(datetime.timezone.utc).isoformat(),'checkout_label':root.name,'commit':commit,'tree':tree,'ordered_parents':parents,'api_tree_truncated':False,'tree_entries':len(local),'raw_tree_objects_verified':len(raw_trees),'files_count':len(files),'files_bytes':sum(x['bytes'] for x in files),'baseline':a.baseline,'baseline_files':len(before_files),'baseline_unchanged_files':len(unchanged),'baseline_changed_files':changed,'baseline_deleted_files':missing,'baseline_added_files':added,'historical_suffixes':suffixes,'files':files,'inputs':{'api_commit_sha256':sha256(Path(a.commit_json).read_bytes()),'api_tree_sha256':sha256(Path(a.tree_json).read_bytes()),'review_script_sha256':sha256(Path(__file__).read_bytes())},'runtime_accepted':False}
output.parent.mkdir(parents=True,exist_ok=True);output.write_text(json.dumps(record,indent=2)+'\n')
print(json.dumps({k:record[k] for k in ['status','commit','tree','ordered_parents','tree_entries','files_count','files_bytes','baseline_unchanged_files']}))
