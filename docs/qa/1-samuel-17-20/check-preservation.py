#!/usr/bin/env python3
"""Read-only current-range ownership, exact-suffix and retained-workspace checks."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import subprocess

p = argparse.ArgumentParser()
p.add_argument('--root', required=True)
p.add_argument('--report', required=True)
p.add_argument('--phase', required=True)
p.add_argument('--evidence', default='/workspace/scratch/808507d69bc9/evidence')
a = p.parse_args()
root, evidence = Path(a.root).resolve(), Path(a.evidence).resolve()
ownership = json.loads((evidence / 'ownership-before-editing.json').read_text())
baseline = ownership['starting_live_main']
environment = dict(os.environ, GIT_OPTIONAL_LOCKS='0')

def git(*args):
    return subprocess.check_output(['git', *args], cwd=root, env=environment)

def digest(data):
    return hashlib.sha256(data).hexdigest()

def blob(data):
    return hashlib.sha1(b'blob ' + str(len(data)).encode() + b'\0' + data).hexdigest()

def tree(revision):
    rows = {}
    for row in git('ls-tree', '-rz', revision).split(b'\0'):
        if row:
            meta, name = row.split(b'\t', 1)
            mode, kind, oid = meta.decode().split()
            rows[name.decode()] = {'mode': mode, 'type': kind, 'oid': oid}
    return rows

owned_paths = ownership['author']['owns'] + ownership['coordinator']['exact_owned_existing_paths'] + ownership['coordinator']['exact_owned_new_paths']
owned_paths = [value.removesuffix(' additive prefix only') for value in owned_paths]
def owned(name):
    return any(name.startswith(entry) if entry.endswith('/') else name == entry for entry in owned_paths)

before, failures, protected = tree(baseline), [], []
for file, record in before.items():
    if owned(file):
        continue
    f = root / file
    if not f.is_file():
        failures.append({'path': file, 'problem': 'Missing protected file'})
    elif blob(f.read_bytes()) != record['oid']:
        failures.append({'path': file, 'problem': 'Changed protected bytes'})
    else:
        protected.append(file)

modified = git('diff', '--name-only', baseline).decode().splitlines()
untracked = git('ls-files', '--others', '--exclude-standard').decode().splitlines()
failures += [{'path': file, 'problem': 'Change outside recorded ownership'} for file in set(modified + untracked) if not owned(file)]

suffix_paths = ['docs/handoffs/09-1-samuel.md', 'docs/handoffs/00-coordination.md', 'docs/PROJECT-CONTEXT.md', 'docs/STATUS.md', 'docs/WORKFLOW.md', 'docs/CHAPTER-EXPANSION-PRIORITY.md', 'source/PROJECT-PLAN.md']
suffixes = []
for file in suffix_paths:
    old, current = git('show', baseline + ':' + file), (root / file).read_bytes()
    ok = current.endswith(old)
    suffixes.append({'path': file, 'earlier_bytes': len(old), 'earlier_sha256': digest(old), 'exact_suffix': ok})
    if not ok:
        failures.append({'path': file, 'problem': 'Historical suffix modified'})

old_config = json.loads(git('show', baseline + ':source/data/edition-config.json'))
new_config = json.loads((root / 'source/data/edition-config.json').read_text())
expected_config = json.loads(json.dumps(old_config))
expected_config['html_review_chapters']['1 Samuel'] = list(range(1, 21))
if new_config != expected_config:
    failures.append({'path': 'source/data/edition-config.json', 'problem': 'Change beyond authorized 1–20 selection'})

retained_counts, retained_failures = {}, []
for name in ['retained-files-baseline.json', 'retained-browser-cache-baseline.json', 'retained-git-metadata-baseline.json']:
    rows = json.loads((evidence / 'audit' / name).read_text())
    retained_counts[name] = len(rows)
    for row in rows:
        f = Path(row['path'])
        if row['kind'] == 'symlink':
            ok = f.is_symlink() and os.readlink(f) == row['target']
        else:
            ok = f.is_file() and digest(f.read_bytes()) == row['sha256']
        if not ok:
            retained_failures.append(row['path'])
failures += [{'path': file, 'problem': 'Retained prior file or metadata changed or disappeared'} for file in retained_failures]

absent = ['source/1-samuel-chapters/21.md', 'source/1-samuel-chapters/22.md', 'source/1-samuel-chapters/23.md', 'source/1-samuel-chapters/24.md']
for file in absent:
    if (root / file).exists():
        failures.append({'path': file, 'problem': 'Manuscript beyond authorized range exists'})

report = {
    'reviewer': '/root/reader_audit', 'scope': 'Independent protected-tree, suffix, owned-path and retained-file audit',
    'phase': a.phase, 'starting_main': baseline,
    'tested_head': git('rev-parse', 'HEAD').decode().strip(), 'tested_tree': git('rev-parse', 'HEAD^{tree}').decode().strip(),
    'worktree_status': git('status', '--porcelain=v1').decode().strip(),
    'ownership_sha256': digest((evidence / 'ownership-before-editing.json').read_bytes()),
    'protected_unchanged_count': len(protected), 'protected_paths': protected,
    'modified_paths_since_baseline': modified, 'untracked_paths': untracked,
    'historical_suffixes': suffixes, 'edition_config_only_selection_changed': new_config == expected_config,
    'retained_file_scopes': retained_counts, 'retained_prior_files_checked': sum(retained_counts.values()),
    'retained_prior_file_mismatches': retained_failures,
    'older_retained_directory_still_absent': not Path('/workspace/scratch/bb80d9a24259').exists(),
    'older_original_git_metadata_still_absent': not Path('/workspace/scratch/61aef0351da6/bible-study-guide/.git').exists(),
    'failures': failures, 'result': 'PASS' if not failures else 'FAIL',
    'limitations': ['File and tree checks are distinct from content and runtime review.', 'Current retained files are checked; no absent historical worktree/object recovery or new private backup is claimed.', 'Git object databases are not copied or rewritten; retained metadata inventory excludes immutable objects.'],
}
Path(a.report).write_text(json.dumps(report, indent=2) + '\n')
print(json.dumps({key: report[key] for key in ['result', 'phase', 'tested_head', 'protected_unchanged_count', 'retained_prior_files_checked', 'failures']}))
raise SystemExit(0 if not failures else 1)
