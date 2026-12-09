#!/usr/bin/env python3
"""Read-only candidate preservation and accepted-input audit; reports stay external."""
from pathlib import Path
from datetime import datetime, timezone
import hashlib
import json
import os
import re
import stat
import subprocess

ROOT = Path('/workspace/scratch/91ca2aa4d755/integration')
BASE = Path('/workspace/scratch/75971bbb8d09/published-owner-final')
OUT = Path('/workspace/scratch/91ca2aa4d755/qa-evidence')
REVIEW = Path('/workspace/scratch/91ca2aa4d755/reviewer-evidence')
EXPECTED = 'd46f60e9874d1ca1308d359c4b907aba96e4042d'
EXPECTED_TREE = '8b84f3fc6807b80aefc64019881afeef211a8550'
BASE_HEAD = 'e4abee25425276934130b8d52f35c78c995d42f2'
BASE_TREE = 'dd5ff257d7348a2dff0ad890bed8896b5cc73f5f'
PREFIX = 'docs/qa/1-samuel-29-31/'
errors = []

def check(condition, message):
    if not condition:
        errors.append(message)

def sha(data):
    return hashlib.sha256(data).hexdigest()

def git(root, *args):
    return subprocess.check_output(['git', *args], cwd=root).decode().strip()

def load(path):
    return json.loads(path.read_text())

def save(name, value):
    path = OUT / name
    with path.open('x') as handle:
        json.dump(value, handle, indent=2, ensure_ascii=False)
        handle.write('\n')
    return {'path': str(path), 'bytes': path.stat().st_size, 'sha256': sha(path.read_bytes())}

def tree(root, commit):
    raw = subprocess.check_output(['git', 'ls-tree', '-r', '-z', commit], cwd=root)
    result = {}
    for line in raw.split(b'\0'):
        if not line:
            continue
        meta, name = line.split(b'\t', 1)
        mode, kind, oid = meta.decode().split()
        result[name.decode()] = {'git_mode': mode, 'git_type': kind, 'git_blob': oid}
    return result

def all_identities(root, entries):
    records = {}
    for name, entry in sorted(entries.items()):
        path = root / name
        check(entry['git_type'] == 'blob', f'Non-blob entry: {root}/{name}')
        if entry['git_mode'] == '120000':
            data = os.readlink(path).encode()
            disk_mode = '120000'
        else:
            data = path.read_bytes()
            disk_mode = '100755' if path.stat().st_mode & 0o111 else '100644'
        blob = hashlib.sha1(b'blob ' + str(len(data)).encode() + b'\0' + data).hexdigest()
        check(blob == entry['git_blob'], f'Disk/Git blob mismatch: {root}/{name}')
        check(disk_mode == entry['git_mode'], f'Disk/Git mode mismatch: {root}/{name}')
        records[name] = {'path': name, **entry, 'bytes': len(data), 'sha256': sha(data), 'disk_matches_git_blob': blob == entry['git_blob'], 'disk_matches_git_mode': disk_mode == entry['git_mode']}
    return records

started = datetime.now(timezone.utc).isoformat()
check(git(ROOT, 'rev-parse', 'HEAD') == EXPECTED, 'Candidate HEAD differs')
check(git(ROOT, 'rev-parse', 'HEAD^{tree}') == EXPECTED_TREE, 'Candidate tree differs')
check(git(BASE, 'rev-parse', 'HEAD') == BASE_HEAD, 'Baseline HEAD differs')
check(git(BASE, 'rev-parse', 'HEAD^{tree}') == BASE_TREE, 'Baseline tree differs')
check(git(ROOT, 'status', '--porcelain=v1', '--untracked-files=all') == '', 'Candidate starts dirty')
check(git(BASE, 'status', '--porcelain=v1', '--untracked-files=all') == '', 'Baseline starts dirty')
baseline_tree, candidate_tree = tree(BASE, BASE_HEAD), tree(ROOT, EXPECTED)
baseline_ids, candidate_ids = all_identities(BASE, baseline_tree), all_identities(ROOT, candidate_tree)

ownership = load(ROOT / (PREFIX + 'ownership-before-editing.json'))
coordinator = load(ROOT / (PREFIX + 'coordinator-ownership-before-editing.json'))
author_paths = set(ownership['source_author']['owned_paths'])
shared_paths = set(coordinator['exact_owned_existing_paths'])
new_allowed = coordinator['exact_owned_new_paths']
check(ownership['starting_main'] == BASE_HEAD == coordinator['starting_main'], 'Ownership baseline mismatch')
deleted = sorted(set(baseline_tree) - set(candidate_tree))
added = sorted(set(candidate_tree) - set(baseline_tree))
changed = sorted(p for p in baseline_tree if p in candidate_tree and baseline_tree[p] != candidate_tree[p])
preserved = sorted(p for p in baseline_tree if p in candidate_tree and baseline_tree[p] == candidate_tree[p])
check(not deleted, 'Baseline files deleted')
check(set(changed) <= author_paths | shared_paths, 'Unowned existing path modified')
check(all(p in author_paths or any(p.startswith(a) if a.endswith('/') else p == a for a in new_allowed) for p in added), 'Unowned path added')
check(all(baseline_tree[p]['git_mode'] == candidate_tree[p]['git_mode'] for p in baseline_tree if p in candidate_tree), 'Existing mode changed')
check(all(baseline_ids[p]['sha256'] == candidate_ids[p]['sha256'] for p in preserved), 'Preserved Git entries differ in disk bytes')

snapshot = load(REVIEW / 'snapshot-final-manifest.json')
review = load(REVIEW / 'independent-review.json')
validation = load(REVIEW / 'final-validation-binding.json')
check(review['status'] == 'PASS', 'Separate content acceptance is not PASS')
check(review['reviewer'] != review['author'], 'Content reviewer equals author')
check(review['reviewed_source_commit'] == snapshot['commit'] == validation['source_commit'], 'Review/validation source commit mismatch')
check(len(snapshot['files']) == 9 and {r['path'] for r in snapshot['files']} == author_paths, 'Frozen source does not contain exact nine owned paths')
final_nine = []
for entry in snapshot['files']:
    name = entry['path']
    current = candidate_ids[name]
    matched = all(current[key] == entry[key] for key in ['bytes', 'sha256', 'git_blob'])
    reviewer_entry = next(x for x in review['final_files'] if x['path'] == name)
    check(all(reviewer_entry[k] == entry[k] for k in ['bytes', 'sha256', 'git_blob']), f'Final review differs from snapshot: {name}')
    check(matched, f'Candidate differs from accepted source: {name}')
    final_nine.append({**entry, 'matches_accepted_snapshot_and_review': matched})

validator_binding = []
for entry in validation['inputs']:
    name = entry['git_path']
    current = candidate_ids[name]
    matched = all(current[key] == entry[key] for key in ['bytes', 'sha256', 'git_blob'])
    check(matched, f'Candidate differs from validated input: {name}')
    validator_binding.append({'path': name, 'bytes': current['bytes'], 'sha256': current['sha256'], 'git_blob': current['git_blob'], 'matches_final_validation': matched})
for entry in validation['implementation']:
    name = entry['path']
    check(all(candidate_ids[name][k] == entry[k] for k in ['bytes', 'sha256', 'git_blob']), f'Trusted validator implementation differs: {name}')
    check(name in preserved, f'Validator implementation changed from baseline: {name}')
check(len(validator_binding) == validation['input_count'] == 20, 'Validator input count differs')

continuity_paths = ['docs/PROJECT-CONTEXT.md', 'docs/STATUS.md', 'docs/WORKFLOW.md', 'docs/CHAPTER-EXPANSION-PRIORITY.md', 'source/PROJECT-PLAN.md', 'docs/handoffs/00-coordination.md', 'docs/handoffs/09-1-samuel.md']
suffixes = []
for name in continuity_paths:
    old, current = (BASE / name).read_bytes(), (ROOT / name).read_bytes()
    matches = current.endswith(old)
    check(matches, f'Complete historical suffix differs: {name}')
    suffixes.append({'path': name, 'historical_bytes': len(old), 'historical_sha256': sha(old), 'new_prefix_bytes': len(current) - len(old), 'complete_exact_suffix_preserved': matches, 'coordinator_prefix_pending': name != 'docs/handoffs/09-1-samuel.md'})
handoff = suffixes[-1]
check(handoff['historical_bytes'] == 81453 and handoff['historical_sha256'] == '8daa5099a7661ceca4f02e4dcfc6e68dc11efdc7a2e3116938359b266866530e', 'Samuel historical suffix identity differs')
check(candidate_ids['source/data/TEXT-PCE.txt']['sha256'] == 'ff6be20054adb077ab4e3ba27268a81ad9bf17fed020093f5ce237f9c424e5', 'Immutable KJV hash differs')

def group(name, paths):
    paths = sorted(paths)
    ok = all(p in preserved for p in paths)
    check(ok, f'Protected group changed: {name}')
    return {'name': name, 'files': len(paths), 'bytes': sum(baseline_ids[p]['bytes'] for p in paths), 'screenshots_png': sum(p.lower().endswith('.png') for p in paths), 'all_exact_baseline_git_blobs_modes_and_sha256_preserved': ok, 'paths': paths}

groups = [
    group('all earlier QA harnesses and evidence', [p for p in baseline_tree if p.startswith('docs/qa/')]),
    group('all existing assets except owned generated guide metadata', [p for p in baseline_tree if p.startswith('assets/') and p != 'assets/guide-data.js']),
    group('all 66 book overviews', [p for p in baseline_tree if p.startswith('source/books/')]),
    group('preceding Samuel 1–28 studies', [f'source/1-samuel-chapters/{n:02}.md' for n in range(1,29)]),
    group('canonical register and source records', [p for p in baseline_tree if p.startswith('source/data/') and (p.split('/')[-1] in ['sources.json','registered-verse-keys.json','prophecy-register.json','prophecy-register.csv','prophecy-ot-narrative.json','prophecy-ot-prophets.json','prophecy-nt.json','prophecy-genesis.json'] or p.split('/')[-1].startswith('artwork-validation'))]),
    group('retained PDFs', [p for p in baseline_tree if p.lower().endswith('.pdf')]),
]
for sub in ['', 'resumption/', 'resumption2/', 'resumption3/', 'owner-run-2026-12-08/']:
    base = 'docs/qa/1-samuel-25-28/' + sub
    paths = [p for p in baseline_tree if p.startswith(base) and (sub or '/' not in p[len(base):])]
    groups.append(group('accepted 25–28 ' + (sub.rstrip('/') or 'root direct files'), paths))

static = load(OUT / 'candidate-static-reader.json')
check(static['status'] == 'PASS_STATIC_ONLY' and not static['errors'], 'Static checker did not pass')
check(static['tested_head'] == EXPECTED and static['tested_tree'] == EXPECTED_TREE, 'Static test was not exact candidate')
static_inputs = {}
for name, digest in static['input_sha256'].items():
    static_inputs.setdefault(name, set()).add('input_sha256')
    check(candidate_ids[name]['sha256'] == digest, f'Static source input drift: {name}')
for name, entry in static['resource_identities'].items():
    static_inputs.setdefault(name, set()).add('resource_identities')
    check(candidate_ids[name]['sha256'] == entry['sha256'] and candidate_ids[name]['bytes'] == entry['bytes'], f'Static resource drift: {name}')
for entry in static['documents']:
    name = entry['file']
    static_inputs.setdefault(name, set()).add('documents')
    check(candidate_ids[name]['sha256'] == entry['sha256'], f'Static document drift: {name}')
for name, key in [(PREFIX + 'check-static-reader.mjs', 'qa_script_sha256'), (PREFIX + 'static-reader-parser.py', 'parser_sha256')]:
    check(candidate_ids[name]['sha256'] == static[key], f'Executed QA code differs: {name}')
bound_inputs = [{**candidate_ids[name], 'recorded_scopes': sorted(scopes)} for name, scopes in sorted(static_inputs.items())]

edition = load(ROOT / 'source/data/edition-config.json')
old_edition = load(BASE / 'source/data/edition-config.json')
material_files = []
for book in edition['html_review_books']:
    slug = re.sub('[^a-z0-9]+', '-', book.lower())
    pattern = re.compile(r'^(research|artwork-plan|visuals)-' + re.escape(slug) + r'-\d+-\d+\.json$')
    files = sorted('source/data/' + p.name for p in (ROOT/'source/data').iterdir() if pattern.fullmatch(p.name))
    check(all(name in static['input_sha256'] for name in files), f'Unbound review material for {book}')
    material_files.append({'book': book, 'count': len(files), 'all_bound_before_helper_read': all(name in static['input_sha256'] for name in files), 'paths': files})
old_edition['html_review_chapters']['1 Samuel'] = list(range(1,32))
check(edition == old_edition, 'Edition changed beyond exact Samuel chapter selection')
check(sum(book['count'] for book in edition['expanded_books']) == 117, 'Illustrated registration count changed')

manifest, old_manifest = load(ROOT/'manifest.json'), load(BASE/'manifest.json')
words = [{'chapter': n, 'source_whitespace_words': len((ROOT/f'source/1-samuel-chapters/{n}.md').read_text().split()), 'unchanged_builder_split_words': len(re.split(r'\s+', (ROOT/f'source/1-samuel-chapters/{n}.md').read_text()))} for n in [29,30,31]]
check(sum(x['source_whitespace_words'] for x in words) == 10166, 'Source word total differs')
builder_delta = sum(x['unchanged_builder_split_words'] for x in words)
check(builder_delta == manifest['approximate_study_words'] - old_manifest['approximate_study_words'], 'Approximate build word delta not explained by exact source')
manifest_changes = {k: {'baseline': old_manifest.get(k), 'candidate': v} for k, v in manifest.items() if v != old_manifest.get(k)}
check(set(manifest_changes) == {'approximate_study_words', 'html_chapter_studies'}, 'Other release manifest fields changed')

metadata_changes = {}
for name, book_key in [('source/data/books.json', 'name'), ('source/data/reading-plan.json', 'book')]:
    current, old = load(ROOT/name), load(BASE/name)
    check(len(current) == len(old) == 66, f'Book metadata count differs: {name}')
    changes = [{'baseline': a, 'candidate': b} for a,b in zip(old,current) if a != b]
    check(len(changes) == 1 and changes[0]['candidate'][book_key] == '1 Samuel', f'Unrelated book metadata changed: {name}')
    metadata_changes[name] = changes
guide = json.loads((ROOT/'assets/guide-data.js').read_text().split('=',1)[1].strip().rstrip(';'))
old_guide = json.loads((BASE/'assets/guide-data.js').read_text().split('=',1)[1].strip().rstrip(';'))
check(guide['entries'] == old_guide['entries'], 'Generated canonical register changed')
check(guide['books'] == load(ROOT/'source/data/books.json') and guide['plan'] == load(ROOT/'source/data/reading-plan.json'), 'Guide metadata differs from generated source metadata')
check(not any(p.startswith('source/2-samuel-chapters/') for p in candidate_tree), '2 Samuel manuscript exists')
check(not any(c['book'] == '2 Samuel' for c in static['chapters']), '2 Samuel study rendered')
check(static['actual_chapter_studies'] == static['matched_chapter_studies'] == len(static['chapters']) == 267, 'Actual matched study count differs')
check(all(c['source_text_sha256'] == c['rendered_text_sha256'] and c['result'] == 'PASS_STATIC_ONLY' for c in static['chapters']), 'Source/rendered text mismatch')
check(len([c for c in static['chapters'] if c['book'] == '1 Samuel']) == 31, 'Samuel rendered study count differs')
nav = {c['chapter']: c for c in static['navigation']['chapters']}
check('#1-samuel-chapter-29' in nav[28]['targets'] and '#1-samuel-chapter-28' in nav[29]['targets'], '28/29 boundary missing')
check(nav[31]['targets'] == ['#1-samuel-chapter-30','#1-samuel-chapter-index'], 'Navigation exceeds Samuel 31')
check(sum(nav[n]['questions'] for n in [29,30,31]) == 24, 'New question total differs')

head_after, status_after = git(ROOT,'rev-parse','HEAD'), git(ROOT,'status','--porcelain=v1','--untracked-files=all')
check(head_after == EXPECTED and status_after == '', 'Candidate changed during audit')
check(git(BASE,'status','--porcelain=v1','--untracked-files=all') == '', 'Baseline changed during audit')
identities_record = save('candidate-all-file-identities.json', {'operator':'/root/reader_qa','candidate_head':EXPECTED,'candidate_tree':EXPECTED_TREE,'files':list(candidate_ids.values()),'count':len(candidate_ids)})
baseline_record = save('baseline-all-file-identities.json', {'operator':'/root/reader_qa','baseline_head':BASE_HEAD,'baseline_tree':BASE_TREE,'files':list(baseline_ids.values()),'count':len(baseline_ids)})
inputs_record = save('candidate-static-input-binding.json', {'operator':'/root/reader_qa','candidate_head':EXPECTED,'candidate_tree':EXPECTED_TREE,'scope':'Actual static input_sha256, local resource identities and seven document hashes; no runtime inputs executed.','static_report':{'path':'candidate-static-reader.json','bytes':(OUT/'candidate-static-reader.json').stat().st_size,'sha256':sha((OUT/'candidate-static-reader.json').read_bytes())},'counts':{'input_sha256':len(static['input_sha256']),'resource_identities':len(static['resource_identities']),'documents':len(static['documents']),'deduplicated_union':len(bound_inputs),'runtime_executions':0},'material_fragment_binding':material_files,'files':bound_inputs})
summary = {
    'status':'PASS_STATIC_INTEGRATION_AND_PRESERVATION' if not errors else 'FAIL',
    'reviewer':'/root/reader_qa','reader_integration_author':'/root','qa_script_author':'/root/reader_qa','qa_scripts_separately_reviewed_by':'/root',
    'started_utc':started,'finished_utc':datetime.now(timezone.utc).isoformat(),
    'candidate_head':EXPECTED,'candidate_tree':EXPECTED_TREE,'baseline_head':BASE_HEAD,'baseline_tree':BASE_TREE,
    'candidate_parents':git(ROOT,'show','-s','--format=%P',EXPECTED).split(),
    'method':'Read every baseline and candidate tracked file; independently hash actual bytes with SHA-256 and Git blob SHA-1 and verify file modes against each exact complete Git tree. Compare owned changes, actual separate content/validation acceptance, source/rendered static results, whole retained evidence, historical suffixes and registration metadata. No build or browser execution.',
    'counts':{'baseline_files':len(baseline_tree),'candidate_files':len(candidate_tree),'baseline_files_exactly_preserved':len(preserved),'existing_files_changed':len(changed),'coordinator_existing_paths_changed':len(set(changed)&shared_paths),'author_existing_paths_changed':len(set(changed)&author_paths),'new_files':len(added),'deleted_files':len(deleted),'frozen_editorial_files':len(final_nine),'validated_inputs':len(validator_binding),'actual_matched_studies':len(static['chapters']),'actual_samuel_studies':len(nav),'static_inputs_union':len(bound_inputs)},
    'changed_existing_paths':changed,'added_paths':added,'deleted_paths':deleted,
    'baseline_file_identities':baseline_record,'candidate_file_identities':identities_record,'static_input_binding':inputs_record,
    'accepted_source_commit':snapshot['commit'],'accepted_editorial_files':final_nine,
    'independent_content_review':{'path':str(REVIEW/'independent-review.json'),'bytes':(REVIEW/'independent-review.json').stat().st_size,'sha256':sha((REVIEW/'independent-review.json').read_bytes()),'status':review['status'],'reviewer':review['reviewer'],'findings':review['finding_totals']},
    'validation_inputs':validator_binding,'trusted_validator_implementation':validation['implementation'],
    'continuity_suffixes':suffixes,'protected_groups':groups,
    'source_and_builder_word_counts':{'chapters':words,'source_total':sum(x['source_whitespace_words'] for x in words),'builder_delta':builder_delta,'explanation':'The unchanged builder splits each complete source on whitespace without stripping its trailing whitespace, yielding one additional empty split element per new manuscript. This is the existing approximate metric, not a source/rendering discrepancy.'},
    'manifest_changes':manifest_changes,'book_metadata_changes':metadata_changes,
    'reader_static_summary':{'status':static['status'],'metadata':static['metadata'],'documents':[{k:v for k,v in d.items() if k!='local_resources'}|{'local_resource_placements':len(d['local_resources'])}for d in static['documents']],'questions_new_range':24,'boundary':'28/29 target links both directions; static only','study_stop':31,'all_source_text_hashes_equal_rendered_text_hashes':True,'screenshots':0,'actual_browser':None,'actual_viewports':[]},
    'remaining_gates':['Six coordinator continuity prefixes are not yet added at this candidate and require later exact suffix verification and review.','Published fresh-checkout provenance and exact final file readback must be bound separately after publication.','Fresh local-file offline desktop/mobile browser execution, image/font settlement, layout and browser error checks, measured 130% charts, horizontal panning, print dimensions and independent inspection of every actual screenshot remain pending because no permitted usable local runtime is available.','Teacher-series, illustrated-release/PDF, production artwork and proposed register integration, deferred navigation, map/Visual Bible, historical deferred-source and private-archive gates remain separate.'],
    'browser_launched':False,'rebuilt':False,'worktree_status_after':status_after,'errors':errors,
}
report_record = save('candidate-preservation-audit.json', summary)
print(json.dumps({'status':summary['status'],'counts':summary['counts'],'errors':errors,'report':report_record},indent=2))
