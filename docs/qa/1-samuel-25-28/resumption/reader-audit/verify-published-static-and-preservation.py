#!/usr/bin/env python3
"""Read-only verification of a clean published tree and separate retained bytes.

No browser action, network access, rebuilding, checkout changes, or old-path
repair is performed. The original static parser's reviewer field is historical;
this wrapper records the actual current execution operator explicitly.
"""
import argparse
import hashlib
import json
import os
from pathlib import Path
import subprocess

p = argparse.ArgumentParser()
p.add_argument('--root', required=True)
p.add_argument('--baseline', required=True)
p.add_argument('--retained-inventory', required=True)
p.add_argument('--report-dir', required=True)
args = p.parse_args()
root = Path(args.root).resolve()
baseline = Path(args.baseline).resolve()
inventory = Path(args.retained_inventory).resolve()
out = Path(args.report_dir).resolve()
assert root != out and root not in out.parents
assert baseline != out and baseline not in out.parents
out.mkdir(parents=True, exist_ok=True)
operator = '/root/runtime_and_reader_audit'

def sha(data):
    return hashlib.sha256(data).hexdigest()

def blob(data):
    return hashlib.sha1(f'blob {len(data)}\0'.encode() + data).hexdigest()

def git(*argv, cwd=root):
    return subprocess.check_output(['git', '-C', str(cwd), *argv])

def tree(ref, cwd=root):
    rows = {}
    for line in git('ls-tree', '-rz', '--full-tree', ref, cwd=cwd).split(b'\0'):
        if not line:
            continue
        header, name = line.split(b'\t', 1)
        mode, kind, oid = header.decode().split()
        rows[name.decode()] = {'mode': mode, 'type': kind, 'git_blob': oid}
    return rows

head = git('rev-parse', 'HEAD').decode().strip()
tree_oid = git('rev-parse', 'HEAD^{tree}').decode().strip()
base_oid = git('rev-parse', 'HEAD', cwd=baseline).decode().strip()
assert base_oid == '130cefd6037169a55eb02e8e9c9fa96e87862172'
assert git('status', '--porcelain=v1').decode().strip() == ''
assert git('status', '--porcelain=v1', cwd=baseline).decode().strip() == ''
qa = root / 'docs/qa/1-samuel-25-28'
static_report = out / 'published-static-reader-fresh.json'
command = ['node', str(qa / 'check-static-reader.mjs'), '--root', str(root),
           '--baseline', str(baseline), '--report', str(static_report)]
env = dict(os.environ)
env['QA_RUNTIME_ROOT'] = '/opt/codex/runtimes/codex-primary-runtime/dependencies/node'
run = subprocess.run(command, env=env, text=True, capture_output=True)
static = json.loads(static_report.read_text()) if static_report.exists() else {}
result = {
    'execution_operator': operator,
    'static_script_declared_historical_reviewer': static.get('reviewer'),
    'phase': 'fresh-actual-published-without-rebuild',
    'status': 'RUNNING',
    'tested_head': head,
    'tested_tree': tree_oid,
    'parents': git('show', '-s', '--format=%P', 'HEAD').decode().strip().split(),
    'baseline': base_oid,
    'checkout': str(root),
    'method': 'Unchanged static Marked/lxml checker executed, then actual input blobs/digests, full current tree, protected baseline files, exact historical suffixes, and current retained inventory independently read back.',
    'static_execution': {'command': command, 'exit_code': run.returncode,
                         'stdout': run.stdout, 'stderr': run.stderr,
                         'report_sha256': sha(static_report.read_bytes()) if static_report.exists() else None},
    'errors': [],
    'fresh_browser_sessions': 0,
    'fresh_screenshots': 0,
    'actual_tested_browser': None,
    'actual_tested_viewports': [],
    'reader_runtime_accepted': False,
    'runtime_status': 'BLOCKED_NOT_EXECUTED',
    'limitations': [
        'Static verification does not establish actual UI clicks, image or font decode, viewport layout, chart geometry, panning, print dimensions or screenshots.',
        'No rebuilding, browser launch, download, installation, network action, alternate surface, metadata repair, pruning or absent-worktree recovery occurred.',
        'The old 9306-item retained inventory refers to paths unavailable at resumption; it is preserved as historical evidence and is not represented as newly verified.',
        'The separate current retained inventory covers only files actually available when this resumption began.'
    ]
}

def check(ok, message, detail=None):
    if not ok:
        result['errors'].append({'message': message, 'detail': detail})

check(run.returncode == 0 and static.get('status') == 'PASS_STATIC_ONLY', 'Static parser failed', static.get('error'))
check(static.get('tested_head') == head and static.get('tested_tree') == tree_oid, 'Static report identity mismatch')
entries = tree('HEAD')
base_entries = tree('HEAD', cwd=baseline)
current_files = []
for rel, record in entries.items():
    target = root / rel
    check(record['type'] == 'blob', 'Unexpected non-blob tree entry', rel)
    if not target.is_file():
        check(False, 'Published tracked file unavailable', rel)
        continue
    content = target.read_bytes()
    same = blob(content) == record['git_blob']
    check(same, 'Published disk differs from Git blob', rel)
    current_files.append({'path': rel, **record, 'sha256': sha(content), 'bytes': len(content), 'disk_matches_git_blob': same})
current = {r['path']: r for r in current_files}
expected = dict(static.get('input_sha256', {}))
for rel, record in static.get('resource_identities', {}).items():
    if rel in expected:
        check(expected[rel] == record['sha256'], 'Conflicting static resource identity', rel)
    expected[rel] = record['sha256']
for record in static.get('documents', []):
    rel = record['file']
    if rel in expected:
        check(expected[rel] == record['sha256'], 'Conflicting static document identity', rel)
    expected[rel] = record['sha256']
static_inputs = []
for rel, digest in sorted(expected.items()):
    record = current.get(rel)
    check(record is not None and record['sha256'] == digest, 'Actual static input differs from execution digest', rel)
    if record:
        static_inputs.append(record)
author = json.loads((qa / 'ownership-before-editing.json').read_text())
coordinator = json.loads((qa / 'coordinator-ownership-before-editing.json').read_text())
allowed_existing = set(author['source_author']['owned_paths']) | set(coordinator['exact_owned_existing_paths'])
allowed_new = set(author['source_author']['owned_paths']) | {s for s in coordinator['exact_owned_new_paths'] if not s.endswith('/')}
allowed_prefixes = [s for s in coordinator['exact_owned_new_paths'] if s.endswith('/')]
protected = []
changed_allowed = []
for rel, before in base_entries.items():
    after = entries.get(rel)
    check(after is not None, 'Starting-main file removed', rel)
    if after is None:
        continue
    check(after['mode'] == before['mode'], 'Starting-main file mode changed', rel)
    if rel in allowed_existing:
        if after['git_blob'] != before['git_blob']:
            changed_allowed.append(rel)
        continue
    b = (baseline / rel).read_bytes()
    same = after['git_blob'] == before['git_blob'] and current[rel]['sha256'] == sha(b)
    check(same, 'Protected starting-main file changed', rel)
    protected.append({'path': rel, 'git_blob': before['git_blob'], 'sha256': sha(b), 'bytes': len(b), 'unchanged': same})
added = []
for rel in sorted(set(entries) - set(base_entries)):
    authorized = rel in allowed_new or any(rel.startswith(prefix) for prefix in allowed_prefixes)
    check(authorized, 'Added file outside recorded ownership', rel)
    added.append({'path': rel, 'authorized': authorized})
suffixes = []
for rel in ['docs/handoffs/09-1-samuel.md', 'docs/PROJECT-CONTEXT.md', 'docs/STATUS.md',
            'docs/WORKFLOW.md', 'docs/CHAPTER-EXPANSION-PRIORITY.md', 'source/PROJECT-PLAN.md',
            'docs/handoffs/00-coordination.md']:
    old = (baseline / rel).read_bytes()
    new = (root / rel).read_bytes()
    preserved = new.endswith(old)
    check(preserved, 'Complete historical suffix changed', rel)
    suffixes.append({'path': rel, 'prior_bytes': len(old), 'prior_sha256': sha(old),
                     'prefix_bytes': len(new) - len(old), 'complete_exact_byte_suffix': preserved})
for chapter in range(29, 32):
    check(not (root / f'source/1-samuel-chapters/{chapter:02}.md').exists(), 'Manuscript beyond assigned boundary', chapter)
check(current['source/data/TEXT-PCE.txt']['sha256'] == 'ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5', 'Immutable KJV checksum mismatch')
retained = json.loads(inventory.read_text())
retained_mismatches = []
for record in retained['files']:
    target = Path(record['path'])
    if not target.is_file():
        retained_mismatches.append({'path': str(target), 'issue': 'unavailable'})
        continue
    content = target.read_bytes()
    if len(content) != record['bytes'] or sha(content) != record['sha256']:
        retained_mismatches.append({'path': str(target), 'issue': 'bytes changed'})
check(not retained_mismatches, 'Current retained files differ from initial inventory', retained_mismatches)
result.update({
    'current_tree_file_count': len(current_files),
    'current_tree_files': current_files,
    'static_input_count': len(static_inputs),
    'static_input_identities': static_inputs,
    'static_counts': {'expected_studies': static.get('expected_chapter_studies'),
                      'matched_studies': static.get('matched_chapter_studies'),
                      'metadata': static.get('metadata'),
                      'documents': len(static.get('documents', [])),
                      'image_placements': sum(d.get('image_placements', 0) for d in static.get('documents', [])),
                      'svg_placements': sum(d.get('svg_placements', 0) for d in static.get('documents', [])),
                      'unique_local_resources': len(static.get('resource_identities', {}))},
    'protected_baseline_file_count': len(protected),
    'protected_baseline_files': protected,
    'authorized_modified_paths': changed_allowed,
    'added_paths': added,
    'historical_suffixes': suffixes,
    'current_retained_files': {'inventory_sha256': sha(inventory.read_bytes()),
                              'checked': len(retained['files']), 'mismatches': retained_mismatches},
    'worktree_status_after': git('status', '--porcelain=v1').decode().strip(),
    'script_sha256': sha(Path(__file__).read_bytes())
})
check(result['worktree_status_after'] == '', 'Published checkout changed during audit')
result['status'] = 'PASS_STATIC_AND_PRESERVATION_RUNTIME_BLOCKED' if not result['errors'] else 'FAIL'
(out / 'published-static-preservation-audit.json').write_text(json.dumps(result, indent=2) + '\n')
print(json.dumps({k: result[k] for k in ['status', 'tested_head', 'tested_tree',
                                       'current_tree_file_count', 'static_input_count',
                                       'static_counts', 'protected_baseline_file_count',
                                       'current_retained_files', 'errors']}))
raise SystemExit(0 if not result['errors'] else 1)
