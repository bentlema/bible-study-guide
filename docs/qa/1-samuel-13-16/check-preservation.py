#!/usr/bin/env python3
"""Read-only preservation audit against the inspected main and retained files."""
import argparse
import hashlib
import json
from pathlib import Path
import subprocess

p = argparse.ArgumentParser()
p.add_argument('--root', required=True)
p.add_argument('--report', required=True)
p.add_argument('--phase', required=True)
a = p.parse_args()
root = Path(a.root).resolve()
evidence = Path('/workspace/scratch/292f2b8eb515/evidence')
ownership = json.loads((evidence / 'initial-inspection.json').read_text())
baseline = ownership['starting_main']

def git(*args):
    return subprocess.check_output(['git', *args], cwd=root)

def tree(revision):
    rows = {}
    for row in git('ls-tree', '-rz', revision).split(b'\0'):
        if not row:
            continue
        meta, file = row.split(b'\t', 1)
        mode, kind, oid = meta.decode().split()
        rows[file.decode()] = {'mode': mode, 'type': kind, 'oid': oid}
    return rows

def digest(data):
    return hashlib.sha256(data).hexdigest()

def blob(data):
    return hashlib.sha1(b'blob ' + str(len(data)).encode() + b'\0' + data).hexdigest()

allowed = set(ownership['author_owned_paths'] + ownership['coordinator_owned_paths'])
allowed.remove('docs/qa/1-samuel-13-16/**')
def owned(file):
    return file in allowed or file.startswith('docs/qa/1-samuel-13-16/')

before = tree(baseline)
protected, failures = [], []
for file, record in before.items():
    if owned(file):
        continue
    f = root / file
    if not f.is_file():
        failures.append({'path': file, 'problem': 'Missing protected file'})
        continue
    data = f.read_bytes()
    if blob(data) != record['oid']:
        failures.append({'path': file, 'problem': 'Changed protected bytes'})
    else:
        protected.append(file)

modified = git('diff', '--name-only', baseline).decode().splitlines()
untracked = git('ls-files', '--others', '--exclude-standard').decode().splitlines()
unexpected = [file for file in set(modified + untracked) if not owned(file)]
failures += [{'path': file, 'problem': 'Change outside recorded ownership'} for file in unexpected]

suffix_paths = [
    'docs/handoffs/09-1-samuel.md', 'docs/handoffs/00-coordination.md',
    'docs/PROJECT-CONTEXT.md', 'docs/STATUS.md', 'docs/WORKFLOW.md',
    'docs/CHAPTER-EXPANSION-PRIORITY.md', 'source/PROJECT-PLAN.md',
]
suffixes = []
for file in suffix_paths:
    old = git('show', baseline + ':' + file)
    current = (root / file).read_bytes()
    ok = current.endswith(old)
    suffixes.append({'path': file, 'earlier_bytes': len(old), 'earlier_sha256': digest(old), 'exact_suffix': ok})
    if not ok:
        failures.append({'path': file, 'problem': 'Historical suffix modified'})

old_config = json.loads(git('show', baseline + ':source/data/edition-config.json'))
new_config = json.loads((root / 'source/data/edition-config.json').read_text())
expected_config = json.loads(json.dumps(old_config))
expected_config['html_review_chapters']['1 Samuel'] = list(range(1, 17))
if new_config != expected_config:
    failures.append({'path': 'source/data/edition-config.json', 'problem': 'Change beyond the authorized 1–16 selection'})

retained = json.loads((evidence / 'audit/retained-files-baseline.json').read_text())
retained_failures = []
for row in retained:
    f = Path(row['path'])
    if not f.is_file() or digest(f.read_bytes()) != row['sha256']:
        retained_failures.append(row['path'])
failures += [{'path': file, 'problem': 'Retained prior file changed or disappeared'} for file in retained_failures]

report = {
    'reviewer': '/root/reader_audit', 'scope': 'Independent full protected-tree and retained-workspace preservation audit',
    'phase': a.phase, 'starting_main': baseline, 'tested_head': git('rev-parse', 'HEAD').decode().strip(),
    'tested_tree': git('rev-parse', 'HEAD^{tree}').decode().strip(),
    'worktree_status': git('status', '--porcelain=v1').decode().strip(),
    'protected_unchanged_count': len(protected), 'protected_paths': protected,
    'modified_paths_since_baseline': modified, 'untracked_paths': untracked,
    'historical_suffixes': suffixes, 'edition_config_only_selection_changed': new_config == expected_config,
    'retained_prior_files_checked': len(retained), 'retained_prior_file_mismatches': retained_failures,
    'prior_original_git_metadata_still_absent': not Path('/workspace/scratch/61aef0351da6/bible-study-guide/.git').exists(),
    'failures': failures, 'result': 'PASS' if not failures else 'FAIL',
    'limitations': ['File/tree preservation is not theological or runtime acceptance.', 'This audit does not claim absent historical objects were recovered or private archives were backed up.'],
}
Path(a.report).write_text(json.dumps(report, indent=2) + '\n')
print(json.dumps({k: report[k] for k in ['result', 'tested_head', 'phase', 'protected_unchanged_count', 'retained_prior_files_checked', 'failures']}))
raise SystemExit(0 if not failures else 1)
