from pathlib import Path
from urllib.parse import urlparse
import datetime,hashlib,json,re,subprocess
w=Path('/workspace/scratch/bee9e653baae')
repo=w/'acceptance-repo-2-samuel-05-08'
dest=repo/'docs/qa/2-samuel-05-08/owner-run-acceptance'
raw=w/'acceptance-2-samuel-05-08/raw/evidence'
out=w/'acceptance-2-samuel-05-08/machine-review'
head='c1be7250aec8c083ce8bc54db1f558d91c61df86'
base='7e8e1f7ca0a569e583c6b1322b6cbfb3c459fac0'
def sha(data):return hashlib.sha256(data).hexdigest()
def git(*args):return subprocess.check_output(['git','-C',str(repo),*args])
def load(p):return json.loads(p.read_text())
assert git('rev-parse',head+'^{tree}').decode().strip()=='aab86748a1884f96dc458fba13fdab407ccdfe2e'
mapfile=dest/'publication-file-map.json';mapping=load(mapfile)
private=load(w/'acceptance-2-samuel-05-08/private-original-to-public-map.json')
assert private['public_map']==mapping
original_offline=load(raw/'published-offline/offline-report.json')
prefixes={urlparse(url).path[:-len('/published/assets/style.css')] for d in original_offline['documents'] for url in d['resources']['loaded_stylesheets']}
assert len(prefixes)==1
prefix=prefixes.pop().encode();assert private['private_prefix'].encode()==prefix
replacement=mapping['privacy_rule']['placeholder'].encode();assert replacement==b'<OWNER_RUN_DIRECTORY>'
assert sha(prefix)==mapping['privacy_rule']['private_prefix_sha256']
original={str(p.relative_to(raw)):p for p in raw.rglob('*') if p.is_file() and not any(x.startswith('._') for x in p.relative_to(raw).parts)}
public={str(p.relative_to(dest/'evidence')):p for p in (dest/'evidence').rglob('*') if p.is_file()}
assert set(original)==set(public) and len(original)==len(mapping['files'])==88
seen=set();rows=[];counts={};substitutions=0
for row in mapping['files']:
    rel=row['original_archive_member'].removeprefix('evidence/')
    assert rel not in seen;seen.add(rel);assert row['public_path']=='evidence/'+rel
    before=original[rel].read_bytes();after=public[rel].read_bytes();count=before.count(prefix)
    assert before.replace(prefix,replacement)==after
    assert len(before)==row['original_bytes'] and sha(before)==row['original_sha256']
    assert len(after)==row['public_bytes'] and sha(after)==row['public_sha256']
    blob=hashlib.sha1(b'blob '+str(len(after)).encode()+b'\0'+after).hexdigest()
    assert blob==row['public_git_blob']==git('rev-parse',head+':docs/qa/2-samuel-05-08/owner-run-acceptance/'+row['public_path']).decode().strip()
    assert count==row['substitutions'];substitutions+=count
    assert row['kind']==('privacy_derivative' if count else 'exact_original')
    counts[row['kind']]=counts.get(row['kind'],0)+1
    assert row['review_pending'] is True
    assert prefix not in after and not re.search(rb'/Users/[^/\s]+',after)
    rows.append({**row,'original_public_bytes_sizes_hashes_Git_blob_verified':True,'only_declared_exact_prefix_substitution':True})
assert counts=={'exact_original':84,'privacy_derivative':4} and substitutions==10
assert len([name for name in public if name.endswith('.png')])==63
for name in public:
    if name.endswith('.png'):assert original[name].read_bytes()==public[name].read_bytes()
assert mapping['independent_import_review_status']=='PENDING' and not mapping['reader_runtime_accepted'] and not mapping['milestone_complete']
for p in dest.rglob('*'):
    if p.is_file():assert prefix not in p.read_bytes() and not re.search(rb'/Users/[^/\s]+',p.read_bytes())
assert (raw/'macos-run-summary.json').read_bytes()==(dest/'evidence/macos-run-summary.json').read_bytes()
summary=load(raw/'macos-run-summary.json')
offline_map=next(x for x in mapping['files'] if x['public_path']=='evidence/published-offline/offline-report.json')
assert next(x for x in summary['component_reports'] if x['name']=='published-offline/offline-report.json')['sha256']==offline_map['original_sha256']!=offline_map['public_sha256']
assert git('show',head+':docs/qa/2-samuel-05-08/owner-run-acceptance/publication-file-map.json')==mapfile.read_bytes()

# The initial milestone includes the explicitly owned six-field coordinator prefix.
delta=[line.split('\t',1) for line in git('diff','--name-status',base,head).decode().splitlines()]
modified=[p for status,p in delta if status=='M'];added=[p for status,p in delta if status=='A']
assert modified==['docs/handoffs/00-coordination.md'] and len(added)==90
assert all(p.startswith('docs/qa/2-samuel-05-08/owner-run-acceptance/') for p in added)
assert len(delta)==91
ownership=load(dest/'ownership-before-editing.json')
assert ownership['starting_main']==base and modified[0] in ownership['owned_existing_paths']
old_handoff=git('show',base+':'+modified[0]);new_handoff=git('show',head+':'+modified[0])
assert new_handoff.endswith(old_handoff) and len(old_handoff)==301180
new_lookup={line.rsplit(' ',1)[0]:line.rsplit(' ',1)[1] for line in git('ls-tree','-r','--format=%(path) %(objectname)',head).decode().splitlines()}
old_lookup={line.rsplit(' ',1)[0]:line.rsplit(' ',1)[1] for line in git('ls-tree','-r','--format=%(path) %(objectname)',base).decode().splitlines()}
for path,blob in old_lookup.items():
    if path!=modified[0]:assert new_lookup[path]==blob
runtime=load(out/'runtime-input-union-review.json')['files']
other=load(out/'separate-static-and-source-binding.json')
for inputs in [runtime,other['static_union'],other['accepted_editorial_files'],other['content_validation_union']]:
    for f in inputs:
        path=f.get('repository_path',f['path']);data=(repo/path).read_bytes()
        assert len(data)==f['bytes'] and sha(data)==f['sha256'] and new_lookup[path]==f['git_blob']
report={'reviewer':'/root/implementation_review','reviewed_utc':datetime.datetime.now(datetime.timezone.utc).isoformat(),
 'decision':'ACCEPTED_EXACT_PUBLIC_PRIVACY_IMPORT_ONLY','actual_inspected_local_commit':head,'actual_inspected_tree':'aab86748a1884f96dc458fba13fdab407ccdfe2e','starting_tested_main':base,'starting_tested_tree':'d0cd352fccddab9b3c7dd29aed8effbf837b700c',
 'public_map':{'bytes':mapfile.stat().st_size,'sha256':sha(mapfile.read_bytes()),'git_blob':git('rev-parse',head+':docs/qa/2-samuel-05-08/owner-run-acceptance/publication-file-map.json').decode().strip()},
 'private_prefix_independently_derived_sha256':sha(prefix),'private_value_deliberately_omitted':True,
 'substantive_files':88,'byte_exact_originals':84,'privacy_derivatives':4,'exact_prefix_substitutions':10,'actual_PNGs_byte_exact':63,
 'all88_file_bytes_sizes_hashes_and_committed_Git_blobs_verified':True,'no_remaining_private_owner_prefix_or_home_paths_in_public_import':True,'no_extra_or_missing_public_evidence_files':True,
 'original_component_hash_fields_preserved':True,'hash_interpretation':'Raw summary component hashes still identify the private originals. The public offline-report derivative has its own different hash explicitly paired by publication-file-map.json; original hash fields are not rewritten.',
 'preexisting_preservation':{'files_whole_exact':2702,'only_changed_path':modified[0],'complete_previous_handoff_suffix_bytes':len(old_handoff),'complete_previous_handoff_suffix_sha256':sha(old_handoff),'complete_previous_suffix_exact':True,'new_prefix_bytes':len(new_handoff)-len(old_handoff),'six_field_prefix_personally_read_and_accurate':True,'owned_new_paths':90,'deleted_paths':0},
 'reviewer_scope_observation':'An initial overly strict import-only assertion rejected the authorized coordinator prefix. Inspection of recorded ownership and the complete added six-field prefix established that the change is authorized and preserves the entire previous handoff; no product or evidence correction was needed.',
 'runtime423_static723_source10_dependency18_exact':True,'original_pending_labels_preserved':True,'raw_originals_and92metadata_companions_remain_private_and_unchanged':True,
 'files':rows,'blocking_findings':[],'actual_visual_review_by_this_reviewer':False,'current_import_runtime_and_milestone_flags':False,
 'remaining':'Combine separate machine and actual visual acceptance; review final additive metadata; then independently verify expected-head PR publication, every final file and preservation of tested input identities.'}
p=out/'public-import-review.json';assert not p.exists();text=json.dumps(report,indent=2)+'\n';assert prefix not in text.encode() and not re.search(r'/Users/[^/\s]+',text);p.write_text(text)
print(json.dumps({'decision':report['decision'],'commit':head,'tree':report['actual_inspected_tree'],'files':88,'exact':84,'privacy':4,'substitutions':10,'PNGs':63,'prior_files_whole_exact':2702,'coordinator_suffix_bytes':len(old_handoff),'report_sha256':sha(p.read_bytes())}))
