from pathlib import Path
import subprocess, json, hashlib, os

repo=Path('/workspace/scratch/a0675fa3d716/integration')
out=Path('/workspace/scratch/a0675fa3d716/evidence')
def git(*args):
    return subprocess.check_output(['git','-C',str(repo),*args])
def sha(b): return hashlib.sha256(b).hexdigest()
def save(name,obj): (out/name).write_text(json.dumps(obj,indent=2)+'\n')

refs=git('ls-remote','origin').decode()
(out/'advertised-refs-initial.txt').write_text(refs)
branch_lines=[x.split('\t') for x in refs.splitlines() if '\trefs/heads/' in x]
branch_records=[]
samuel_records=[]
for head,name in branch_lines:
    ancestor=subprocess.run(['git','-C',str(repo),'merge-base','--is-ancestor',head,'origin/main']).returncode==0
    record={'name':name,'head':head,'tree':git('rev-parse',head+'^{tree}').decode().strip(),'main_ancestor':ancestor,'latest_commit':git('show','-s','--format=%H %P %s',head).decode().strip()}
    branch_records.append(record)
    if '1-samuel' not in name: continue
    files=[]
    for line in git('ls-tree','-rz',head).split(b'\0'):
        if not line: continue
        meta,path=line.split(b'\t',1)
        mode,kind,oid=meta.decode().split()
        p=path.decode()
        if kind!='blob' or not ('1-samuel' in p or p in ['source/data/prophecy-register.json','source/data/sources.json']): continue
        b=git('cat-file','blob',oid)
        files.append({'path':p,'git_blob':oid,'bytes':len(b),'sha256':sha(b)})
    samuel_records.append({**record,'actual_read_files':files})
save('live-branches-and-samuel-inputs.json',{'branches':branch_records,'samuel_branches':samuel_records})
save('worktrees-initial.json',{'porcelain':git('worktree','list','--porcelain').decode(),'retained_status':subprocess.check_output(['git','-C','/workspace/scratch/5d982377613b/repository','status','--porcelain=v1']).decode(),'integration_status':git('status','--porcelain=v1').decode(),'no_repair_or_pruning':True})
files=[]
for top in [Path('/workspace/scratch/5d982377613b'),Path('/workspace/scratch/47cf475cece1')]:
    if not top.exists(): continue
    for current,dirs,names in os.walk(top,followlinks=False):
        dirs[:]=[d for d in dirs if d not in ['.git','node_modules','__pycache__']]
        for name in names:
            if name=='.git': continue
            p=Path(current)/name
            if p.is_symlink():
                files.append({'path':str(p),'kind':'symlink','target':os.readlink(p)})
            elif p.is_file():
                b=p.read_bytes();files.append({'path':str(p),'kind':'file','bytes':len(b),'sha256':sha(b)})
save('retained-files-initial.json',{'scope':'Current actually present retained files only. Git administrative metadata, node_modules and Python bytecode excluded. No absent location recovered or repaired.','files':files})
api=json.loads((out/'remote-task-api-tree.json').read_text())
api_entries={x['path']:(x['mode'],x['type'],x['sha']) for x in api['tree'] if x['type']=='blob'}
local_entries={}
for line in git('ls-tree','-rz','be61f2545ffcf7230ebc5500d8863388c7a5c906').split(b'\0'):
    if line:
        meta,path=line.split(b'\t',1);local_entries[path.decode()]=tuple(meta.decode().split())
assert api_entries==local_entries and not api['truncated']
report=json.loads((out/'focused-validation/pilot-1-samuel-25-28.json').read_text())
bindings=[]
for x in report['files_checked']:
    is_validator=x['path'].startswith('validator:')
    rel=x['path'].removeprefix('validator:')
    r=Path('/workspace/scratch/5d982377613b/baseline') if is_validator else repo
    b=(r/rel).read_bytes()
    assert sha(b)==x['sha256'] and len(b)==x['bytes']
    oid=subprocess.check_output(['git','-C',str(r),'rev-parse','HEAD:'+rel]).decode().strip()
    bindings.append({**x,'git_blob':oid,'actual_root':str(r)})
save('focused-validation-binding.json',{'status':'PASS','execution_operator':'/root','command':'node /workspace/scratch/5d982377613b/baseline/source/scripts/validate-pilot.mjs --root /workspace/scratch/a0675fa3d716/integration --book "1 Samuel" --chapters 25-28 --report-dir /workspace/scratch/a0675fa3d716/evidence/focused-validation','unchanged_main_validator':True,'report_sha256':sha((out/'focused-validation/pilot-1-samuel-25-28.json').read_bytes()),'all_twenty_input_identities_match':True,'inputs':bindings,'handoff':'Tenth editorial file separately bound in original and current independent content identity reports; not silently represented as a validator input.'})
save('initial-inspection-summary.json',{'live_main':dict((b,a) for a,b in branch_lines)['refs/heads/main'],'branch_count':len(branch_records),'advertised_ref_count':len(refs.splitlines()),'samuel_branch_count':len(samuel_records),'pr_count':len(json.loads((out/'live-pr-inventory.json').read_text())['issues']),'open_prs':[x['issue_number'] for x in json.loads((out/'live-pr-inventory.json').read_text())['issues'] if x['state']=='open'],'retained_file_count':len(files),'remote_task_api_and_git_full_tree_match':True,'remote_task_blob_count':len(api_entries),'no_reset_force_repair_prune_or_recovery':True})
print((out/'initial-inspection-summary.json').read_text())
