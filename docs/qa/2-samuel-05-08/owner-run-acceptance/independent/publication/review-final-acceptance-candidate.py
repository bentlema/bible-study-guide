#!/usr/bin/env python3
"""Read-only candidate acceptance review; writes only new external receipts."""
from pathlib import Path
import datetime
import hashlib
import json
import subprocess

BASE = Path('/workspace/scratch/bee9e653baae')
ROOT = BASE / 'acceptance-repo-2-samuel-05-08'
OLD = BASE / 'implementation-review/published-main-final'
WORK = BASE / 'acceptance-2-samuel-05-08'
OUT = WORK / 'publication-review'
QA = 'docs/qa/2-samuel-05-08/owner-run-acceptance/'
HEAD = '4c0851bb3e5c845724f6c3612b419abf04dd4ca1'
TREE = 'ae5b3e8da130e562786e78e1be727f4939ec410a'
TESTED = '7e8e1f7ca0a569e583c6b1322b6cbfb3c459fac0'
PREFIX_PATHS = ['docs/PROJECT-CONTEXT.md', 'docs/STATUS.md', 'docs/WORKFLOW.md',
                'docs/CHAPTER-EXPANSION-PRIORITY.md', 'docs/handoffs/00-coordination.md',
                'source/PROJECT-PLAN.md']

def sha(data):
    return hashlib.sha256(data).hexdigest()

def blob(data):
    return hashlib.sha1(b'blob ' + str(len(data)).encode() + b'\0' + data).hexdigest()

def js(path):
    return json.loads(Path(path).read_text())

def git(root, *args):
    return subprocess.check_output(['git', '-C', str(root), *args])

def inventory(root):
    rows = []
    for line in git(root, 'ls-tree', '-r', '-t', '-z', '--full-tree', 'HEAD').split(b'\0'):
        if line:
            info, name = line.split(b'\t', 1)
            mode, typ, oid = info.decode().split()
            rows.append({'path': name.decode(), 'mode': mode, 'type': typ, 'git_blob': oid})
    return rows

def write_new(name, data):
    path = OUT / name
    assert not path.exists(), f'Never overwrite prior receipt: {name}'
    path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + '\n')
    raw = path.read_bytes()
    return {'path': name, 'bytes': len(raw), 'sha256': sha(raw)}

assert git(ROOT, 'status', '--porcelain') == b''
assert git(OLD, 'status', '--porcelain') == b''
assert git(ROOT, 'rev-parse', 'HEAD').decode().strip() == HEAD
assert git(ROOT, 'rev-parse', 'HEAD^{tree}').decode().strip() == TREE
assert git(ROOT, 'show', '-s', '--format=%P', 'HEAD').decode().split() == ['c1be7250aec8c083ce8bc54db1f558d91c61df86']
assert git(OLD, 'rev-parse', 'HEAD').decode().strip() == TESTED
rows = inventory(ROOT)
files = {r['path']: r for r in rows if r['type'] == 'blob'}
old_rows = inventory(OLD)
old_files = {r['path']: r for r in old_rows if r['type'] == 'blob'}
assert len(old_files) == 2703
assert set(old_files) <= set(files)

# Read every current disk file and independently reproduce its Git object identity.
private_map = js(WORK / 'private-original-to-public-map.json')
private_prefix = private_map['private_prefix'].encode()
for path, record in files.items():
    data = (ROOT / path).read_bytes()
    assert record['mode'] in ('100644', '100755')
    actual_mode = '100755' if (ROOT / path).stat().st_mode & 0o111 else '100644'
    assert record['mode'] == actual_mode, path
    assert blob(data) == record['git_blob'], path
    assert private_prefix not in data, f'Private owner prefix found: {path}'
    record.update(bytes=len(data), sha256=sha(data), disk_bytes_match_Git_object=True)

changed = []
suffixes = []
whole = 0
for path, before in old_files.items():
    after = files[path]
    assert before['mode'] == after['mode'] and before['type'] == after['type'], path
    before_data = (OLD / path).read_bytes()
    assert blob(before_data) == before['git_blob'], path
    if before['git_blob'] == after['git_blob']:
        assert sha(before_data) == after['sha256'], path
        whole += 1
    else:
        changed.append(path)
        assert path in PREFIX_PATHS, path
        after_data = (ROOT / path).read_bytes()
        assert after_data.endswith(before_data), path
        prefix = after_data[:-len(before_data)]
        suffixes.append({'path': path, 'whole_starting_bytes': len(before_data),
                         'whole_starting_sha256': sha(before_data), 'whole_suffix_exact': True,
                         'added_prefix_bytes': len(prefix), 'added_prefix_sha256': sha(prefix),
                         'current_file': after})
assert set(changed) == set(PREFIX_PATHS)
assert whole == 2697
added = sorted(set(files) - set(old_files))
assert len(added) == 130
assignment = 'docs/handoffs/Bible-Study-Guide-After-2-Samuel-05-08-Acceptance.txt'
assert all(p.startswith(QA) or p == assignment for p in added)
assert not (ROOT / 'source/2-samuel-chapters/09.md').exists()

# Imported independent frozen review folders and their exhaustive manifests.
imports = []
for original, destination, manifest, expected in [
    ('machine-review', 'independent/machine', 'evidence-manifest.json', 17),
    ('visual-samuel-review', 'independent/samuel', 'evidence-manifest.json', 9),
    ('visual-offline-review', 'independent/offline', 'freeze-manifest.json', 8),
]:
    source = WORK / original
    target = ROOT / QA / destination
    original_names = {p.name for p in source.iterdir() if p.is_file()}
    target_names = {p.name for p in target.iterdir() if p.is_file()}
    assert original_names == target_names and len(target_names) == expected
    m = js(source / manifest)
    assert {r['path'] for r in m['files']} | {manifest} == original_names
    for r in m['files']:
        data = (source / r['path']).read_bytes()
        assert (len(data), sha(data)) == (r['bytes'], r['sha256'])
    for name in sorted(original_names):
        data = (source / name).read_bytes()
        dest = f'{QA}{destination}/{name}'
        assert data == (ROOT / dest).read_bytes()
        imports.append({'original_review_folder': original, 'original_name': name,
                        'imported': files[dest], 'byte_exact': True})
assert len(imports) == 34
for source, dest in [('publication-review/published-import-review.json', 'independent/publication/published-import-review.json'),
                     ('publication/import-published-map.json', 'publication/import-published-map.json')]:
    assert (WORK / source).read_bytes() == (ROOT / QA / dest).read_bytes()

# Every accepted public file remains the exact independently reviewed import.
public_map = js(ROOT / QA / 'publication-file-map.json')
assert (public_map['actual_evidence_files'], public_map['actual_pngs'], public_map['exact_original_files'],
        public_map['privacy_derivative_files'], public_map['total_substitutions']) == (88, 63, 84, 4, 10)
assert sha(private_prefix) == public_map['privacy_rule']['private_prefix_sha256']
evidence = {}
for r in public_map['files']:
    p = r['public_path']
    raw_path = WORK / 'raw' / r['original_archive_member']
    raw = raw_path.read_bytes()
    public = (ROOT / QA / p).read_bytes()
    assert (len(raw), sha(raw)) == (r['original_bytes'], r['original_sha256'])
    assert (len(public), sha(public), blob(public)) == (r['public_bytes'], r['public_sha256'], r['public_git_blob'])
    assert raw.count(private_prefix) == r['substitutions']
    assert public == raw.replace(private_prefix, b'<OWNER_RUN_DIRECTORY>')
    assert r['review_pending'] is True
    evidence[p.removeprefix('evidence/')] = {'path': p.removeprefix('evidence/'), 'bytes': len(public),
                                          'sha256': sha(public), 'git_blob': blob(public)}
assert public_map['independent_import_review_status'] == 'PENDING'
assert public_map['reader_runtime_accepted'] is False and public_map['milestone_complete'] is False
pngs = {p: r for p, r in evidence.items() if p.endswith('.png')}
assert len(pngs) == 63

# Review-record union is path-based: equal-byte event captures remain distinct.
samuel = js(WORK / 'visual-samuel-review/actual-visual-review.json')
samuel_inventory = js(WORK / 'visual-samuel-review/reviewed-image-inventory.json')
offline = js(WORK / 'visual-offline-review/offline-screenshot-review.json')
machine_pngs = {r['path']: r for r in js(WORK / 'machine-review/png-provenance-and-capture-review.json')['screenshots']}
assert sha((WORK / 'visual-samuel-review/reviewed-image-inventory.json').read_bytes()) == samuel['inventory_sha256']
assert samuel['counts']['individually_opened'] == 32 and offline['scope']['actual_pngs_personally_opened'] == 31
assert samuel['blocking_findings'] == offline['blocking_findings'] == []
assert samuel['accepted_for_assigned_visual_scope'] is True and offline['overall_decision'].startswith('PASS')
visual_union = {}
for reviewer, records in [(samuel['reviewer'], samuel_inventory['images']), (offline['reviewer'], offline['images'])]:
    for record in records:
        p = record['path'].removeprefix('evidence/')
        assert p not in visual_union and p in pngs
        assert record['actual_image_opened'] is True and record['decision'].startswith('PASS')
        assert (record['bytes'], record['sha256']) == (pngs[p]['bytes'], pngs[p]['sha256'])
        assert (record['bytes'], record['sha256']) == (machine_pngs[p]['bytes'], machine_pngs[p]['sha256'])
        dims = record.get('dimensions', [record.get('width'), record.get('height')])
        assert dims == [machine_pngs[p]['width'], machine_pngs[p]['height']]
        visual_union[p] = {**pngs[p], 'reviewer': reviewer, 'actual_image_opened_in_separate_review': True,
                           'visual_decision': record['decision'], 'width': dims[0], 'height': dims[1]}
assert set(visual_union) == set(pngs) == set(machine_pngs)

# Rebind each distinct scoped input against this candidate, retaining scope separation.
runtime = js(WORK / 'machine-review/runtime-input-union-review.json')
static = js(WORK / 'machine-review/separate-static-and-source-binding.json')
bindings = {}
for name, expected, records in [('runtime', 423, runtime['files']), ('static', 723, static['static_union']),
                                ('accepted_editorial', 10, static['accepted_editorial_files']),
                                ('content_validation', 18, static['content_validation_union'])]:
    assert len(records) == expected and len({r['path'] for r in records}) == expected
    bound = []
    for r in records:
        p = r.get('repository_path', r['path'])
        actual = files[p]
        assert (r['bytes'], r['sha256'], r['git_blob']) == (actual['bytes'], actual['sha256'], actual['git_blob']), p
        if 'mode' in r:
            assert r['mode'] == actual['mode'], p
        assert old_files[p]['git_blob'] == actual['git_blob'], p
        bound.append({**actual, 'original_record_label': r['path']})
    bindings[name] = {'count': expected, 'all_exact_to_frozen_review_and_tested_main': True, 'files': bound}
scripts = ['run-macos-offline.mjs', 'verify-samuel-reader.mjs', 'check-source-to-html.mjs',
           'check-offline.mjs', 'capture-samuel-chart.mjs', 'check-static-reader.mjs', 'static-reader-parser.py']
script_paths = [f'docs/qa/2-samuel-05-08/{p}' for p in scripts]
assert all(p in files for p in script_paths)
bindings['seven_QA_scripts'] = {'count': 7, 'files': [files[p] for p in script_paths]}
assert all(files[p]['git_blob'] == old_files[p]['git_blob'] for p in script_paths)
bindings['locked_dependency_manifests'] = {'count': 2, 'files': [files[p] for p in ['source/package.json', 'source/package-lock.json']]}
assert files['source/data/TEXT-PCE.txt']['sha256'] == 'ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5'

# Combined claims bind precisely the accepted reviewed records; old labels stay historical.
acceptance = js(ROOT / QA / 'acceptance.json')
assert acceptance['tested_published_main'] == TESTED
assert acceptance['tested_tree'] == 'd0cd352fccddab9b3c7dd29aed8effbf837b700c'
assert acceptance['reader_runtime_accepted'] is True and acceptance['milestone_complete'] is True
assert acceptance['blocking_findings'] == [] and acceptance['acceptance_pr'] == 21
for r in acceptance['independent_acceptance_receipts']:
    actual = files[QA + r['path']]
    assert (r['bytes'], r['sha256']) == (actual['bytes'], actual['sha256'])
assert acceptance['review_ownership']['machine_provenance_inputs_and_publication'] == '/root/implementation_review'
assert acceptance['review_ownership']['samuel_and_chart_actual_screenshots'] == '/root/content_review'
assert acceptance['source_content_accepted'] is True and acceptance['source_manuscripts'] == 4
assert (acceptance['source_verses'], acceptance['source_complete_markdown_words'], acceptance['source_questions']) == (95, 15867, 32)
assert acceptance['accepted_source'] == '8342058311a9c84a2572171a37e84a566e5279fc'
assert acceptance['tested_inputs']['runtime_union'] == 423 and acceptance['tested_inputs']['static_union'] == 723
assert acceptance['accepted_behavior']['all_63_actual_PNGs_individually_opened'] is True
assert acceptance['owner_execution']['rebuilt'] is False
assert acceptance['next_scope'] == '2 Samuel 9–12 only, stop before 13; not begun in this task'
archive = BASE / 'upload/Bible-Study-Guide-2-Samuel-05-08-offline-evidence.tar.gz'
archive_data = archive.read_bytes()
assert (len(archive_data), sha(archive_data)) == (18431646, acceptance['original_archive']['sha256'])
assert sha(archive_data) == '8c57c2544c77e62e5efb6b891427bd01acf038f8ee2a64a1ec1a831482d89e08'
assert git(ROOT, 'status', '--porcelain') == b''
assert git(ROOT, 'rev-parse', 'HEAD').decode().strip() == HEAD

ledger_receipt = write_new('final-candidate-file-ledger.json', {'candidate_head': HEAD, 'candidate_tree': TREE,
    'tree_entries': len(rows), 'files': len(files), 'bytes': sum(r['bytes'] for r in files.values()),
    'scope': 'Every local candidate disk file read; byte sizes, modes, SHA-256 and computed Git blob identities checked against Git tree. Complete raw Git/API publication readback is a subsequent separate gate.',
    'file_identities': sorted(files.values(), key=lambda r:r['path'])})
inputs_receipt = write_new('final-candidate-input-bindings.json', {'candidate_head': HEAD, 'candidate_tree': TREE,
    'source_content_not_reopened': True, 'no_browser_or_build_or_runtime_execution': True, 'scopes': bindings})
visual_receipt = write_new('final-candidate-visual-union.json', {'candidate_head': HEAD, 'candidate_tree': TREE,
    'reviewer': '/root/implementation_review', 'scope': 'Independent binding of the two separate actual-visual receipts, not a new visual inspection by this reviewer.',
    'actual_PNG_paths': 63, 'samuel_chart_review': 32, 'general_review': 31, 'all_paths_individually_reviewed_in_separate_receipts': True,
    'missing_or_duplicate_review_paths': [], 'all_original_public_machine_and_visual_identities_exact': True,
    'files': sorted(visual_union.values(), key=lambda r:r['path'])})
receipt = {'schema': 'independent-final-acceptance-candidate-review/v1', 'reviewer': '/root/implementation_review',
    'reviewed_utc': datetime.datetime.now(datetime.timezone.utc).isoformat(),
    'decision': 'ACCEPTED_FINAL_METADATA_EVIDENCE_IMPORT_AND_INPUT_PRESERVATION_FOR_PUBLICATION',
    'scope': '2 Samuel 5–8 acceptance only; stop before 9. No source re-review, browser execution, rebuild or new runtime run.',
    'local_candidate': HEAD, 'tree': TREE, 'local_parent': 'c1be7250aec8c083ce8bc54db1f558d91c61df86',
    'tested_main': TESTED, 'clean_before_and_after': True,
    'publication_next_gate': 'Actual published task and final main API/Git parents, complete tree and every-file/raw-object readback. This local receipt does not assert publication already happened.',
    'all_new_metadata_actually_read': ['acceptance.json', 'README.md', 'startup-continuity.json',
       'complete identical 42-line new prefix in all six shared documents', assignment],
    'acceptance_claims_supported_by_frozen_machine_and_actual_visual_receipts': True,
    'reader_runtime_accepted': True, 'milestone_complete': True,
    'same_scope_gates_only': True, 'source_runtime_static_and_other_gates_distinguished': True,
    'prior_baseline_files': 2703, 'whole_files_exact': whole, 'allowed_additive_suffixes': suffixes,
    'new_files': len(added), 'new_file_paths': added, 'all_34_review_files_imported_byte_exact': imports,
    'frozen_published_import_receipt_and_map_imported_exact': True,
    'public_evidence': {'files':88,'exact_originals':84,'privacy_derivatives':4,'exact_substitutions':10,
      'all_63_PNGs_byte_exact': True, 'original_pending_flags_unchanged':True,
      'private_owner_prefix_absent_from_every_current_file':True},
    'runtime_inputs':423, 'separate_static_inputs':723, 'accepted_editorial_inputs':10,
    'content_validation_inputs':18, 'seven_QA_scripts_and_two_locked_manifests_unchanged':True,
    'whole_book_handoff_unchanged':True, 'all_prior_reports_art_fonts_SVGs_and_Scripture_unchanged':True,
    'original_archive_unchanged':True, 'all_visual_capture_observations_preserved':True,
    'next_assignment': '2 Samuel 9–12 only, stop before 13; not begun here',
    'current_task_stops_before':9, 'automatic_next_prompt_requirement_carried':True,
    'future_owner_command_must_be_directly_pasteable':True,
    'evidence': [ledger_receipt, inputs_receipt, visual_receipt], 'blocking_findings': [],
    'review_utility_observation': 'The first local candidate utility stopped on the descriptive validator:assets/app.js record label before issuing any acceptance receipt. Its original utility and execution output are retained. The corrected utility uses the existing explicit repository_path field, preserving the original label separately. No repository, source, owner evidence, browser run or frozen review was changed.',
    'independent_source_content_acceptance_not_reopened':True,
    'raw_owner_reports_and_frozen_machine_import_reviews_unchanged':True}
result = write_new('final-candidate-review.json', receipt)
print(json.dumps({'decision':receipt['decision'],'candidate':HEAD,'tree':TREE,'tree_entries':len(rows),
                  'files':len(files),'bytes':sum(r['bytes'] for r in files.values()),'receipt':result},indent=2))
