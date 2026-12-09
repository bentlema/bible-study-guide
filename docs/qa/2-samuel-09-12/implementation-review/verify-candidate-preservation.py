#!/usr/bin/env python3
"""Independent, read-only baseline preservation audit for 2 Samuel 9–12."""
from pathlib import Path
import argparse, copy, datetime, hashlib, json, subprocess
from lxml import etree, html

p = argparse.ArgumentParser()
p.add_argument('--root', required=True)
p.add_argument('--baseline', default='f1b710508874af1ccbd6a901980f2ae924f88699')
p.add_argument('--output', required=True)
a = p.parse_args()
root = Path(a.root).resolve()
out = Path(a.output).resolve()
assert root not in out.parents and root != out and not out.exists()
def git(*args):
    return subprocess.check_output(['git', '-C', str(root), *args])
def sha(b):
    return hashlib.sha256(b).hexdigest()
def raw(rel):
    return (root / rel).read_bytes()
def old(rel):
    return git('show', a.baseline + ':' + rel)
def tree(ref):
    result = {}
    for row in git('ls-tree', '-rz', '--full-tree', ref).split(b'\0'):
        if not row:
            continue
        head, rel = row.split(b'\t', 1)
        mode, kind, oid = head.decode().split()
        assert kind == 'blob'
        result[rel.decode()] = {'mode': mode, 'blob': oid}
    return result
assert git('status', '--porcelain=v1').strip() == b''
before, after = tree(a.baseline), tree('HEAD')
assert set(before) <= set(after), 'Starting file removed'
qa = 'docs/qa/2-samuel-09-12/'
author = json.loads(raw(qa + 'ownership-before-editing.json'))
coordinator = json.loads(raw(qa + 'coordinator-ownership-before-editing.json'))
assert author['starting_main'] == coordinator['starting_main'] == a.baseline
editorial = author['source_author']['owned_paths']
assert len(editorial) == 10
allowed_existing = set(editorial + coordinator['exact_owned_existing_paths'])
allowed_new = set(editorial + [p for p in coordinator['exact_owned_new_paths'] if not p.endswith('/')])
prefixes = [p for p in coordinator['exact_owned_new_paths'] if p.endswith('/')]
changed, protected, added = [], [], []
for rel, entry in before.items():
    assert entry['mode'] == after[rel]['mode'], rel + ' changed Git mode'
    if entry != after[rel]:
        assert rel in allowed_existing, rel + ' outside existing-path ownership'
        changed.append(rel)
    else:
        protected.append({'path': rel, 'git_blob': entry['blob'], 'sha256': sha(raw(rel)), 'bytes': len(raw(rel))})
for rel in sorted(set(after) - set(before)):
    assert rel in allowed_new or any(rel.startswith(prefix) for prefix in prefixes), rel + ' outside new-path ownership'
    added.append(rel)
suffixes = []
for rel in ['docs/PROJECT-CONTEXT.md', 'docs/STATUS.md', 'docs/WORKFLOW.md', 'docs/CHAPTER-EXPANSION-PRIORITY.md', 'source/PROJECT-PLAN.md', 'docs/handoffs/00-coordination.md', 'docs/handoffs/10-2-samuel.md']:
    b, n = old(rel), raw(rel)
    assert n.endswith(b), rel + ' historical suffix changed'
    suffixes.append({'path': rel, 'prior_bytes': len(b), 'prior_sha256': sha(b), 'exact_suffix': True})
assert sha(raw('source/data/TEXT-PCE.txt')) == 'ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5'
assert 'source/2-samuel-chapters/13.md' not in after
cfg_before = json.loads(old('source/data/edition-config.json'))
cfg_after = json.loads(raw('source/data/edition-config.json'))
assert cfg_before['html_review_chapters']['2 Samuel'] == list(range(1, 9))
assert cfg_after['html_review_chapters']['2 Samuel'] == list(range(1, 13))
cfg_after['html_review_chapters']['2 Samuel'] = cfg_before['html_review_chapters']['2 Samuel']
assert cfg_before == cfg_after, 'Unrelated edition config changed'
manifest_before = json.loads(old('manifest.json'))
manifest_after = json.loads(raw('manifest.json'))
assert manifest_before['html_chapter_studies'] == 275
assert manifest_after['html_chapter_studies'] == 279
assert manifest_after['approximate_study_words'] > manifest_before['approximate_study_words']
for key in ['html_chapter_studies', 'approximate_study_words']:
    manifest_after[key] = manifest_before[key]
assert manifest_before == manifest_after, 'Unrelated manifest/release field changed'
metadata = []
for rel, key in [('source/data/books.json', 'name'), ('source/data/reading-plan.json', 'book')]:
    b, n = json.loads(old(rel)), json.loads(raw(rel))
    assert [r[key] for r in b] == [r[key] for r in n]
    assert [r for r in b if r[key] != '2 Samuel'] == [r for r in n if r[key] != '2 Samuel']
    metadata.append({'path': rel, 'other_65_books_unchanged': True})

def studies(b):
    doc = html.document_fromstring(b)
    rows = doc.xpath('//article[contains(concat(" ", normalize-space(@class), " "), " chapter-study ")]')
    assert len({r.get('id') for r in rows}) == len(rows)
    return {r.get('id'): r for r in rows}
def c14n(node):
    return etree.tostring(node, method='c14n', with_comments=True)
previous, current = studies(old('index.html')), studies(raw('index.html'))
assert len(previous) == 275 and len(current) == 279
new_ids = [f'2-samuel-chapter-{n}' for n in range(9, 13)]
assert set(current) - set(previous) == set(new_ids)
assert set(previous) <= set(current)
article_rows = []
for ident, previous_node in previous.items():
    current_node = copy.deepcopy(current[ident])
    normalization = None
    if ident == '2-samuel-chapter-8':
        navigation = current_node.xpath('.//nav[contains(concat(" ",normalize-space(@class)," ")," chapter-navigation ")]')
        assert len(navigation) == 1
        expected_new_link = navigation[0].xpath('./a[@href="#2-samuel-chapter-9"]')
        assert len(expected_new_link) == 1
        link = expected_new_link[0]
        assert link is navigation[0][-1]
        assert link.text == 'Chapter 9 →' and len(link) == 0 and not link.tail
        navigation[0].remove(link)
        normalization = 'Removed only the expected final Chapter 9 forward link from study8 for baseline comparison.'
    pbytes, nbytes = c14n(previous_node), c14n(current_node)
    assert pbytes == nbytes, 'Prior study DOM changed: ' + ident
    article_rows.append({'id': ident, 'baseline_dom_sha256': sha(pbytes), 'candidate_dom_sha256': sha(nbytes), 'bytes': len(pbytes), 'normalization': normalization})
assert git('status', '--porcelain=v1').strip() == b''
record = {
    'schema': 1, 'status': 'PASS_PRESERVATION_ONLY', 'reviewer': '/root/implementation_review',
    'checked_utc': datetime.datetime.now(datetime.timezone.utc).isoformat(),
    'commit': git('rev-parse', 'HEAD').decode().strip(), 'tree': git('rev-parse', 'HEAD^{tree}').decode().strip(),
    'baseline': a.baseline, 'baseline_files': len(before), 'final_files': len(after),
    'changed_existing_files': sorted(changed), 'added_files': added,
    'all_starting_files_retained': True, 'all_starting_modes_retained': True,
    'exact_ownership_enforced': True, 'protected_files': protected, 'historical_suffixes': suffixes,
    'metadata': metadata, 'only_edition_config_change': '2 Samuel selected studies1–8 extended to1–12',
    'only_manifest_changes': ['html_chapter_studies275→279', 'approximate_study_words increased'],
    'prior_study_dom': article_rows, 'new_study_ids': new_ids,
    'immutable_corpus_sha256': sha(raw('source/data/TEXT-PCE.txt')),
    'review_script_sha256': sha(Path(__file__).read_bytes()),
    'reader_runtime_accepted': False,
    'limitations': ['This is a preservation audit, not substantive Scripture review or runtime/layout/screenshot acceptance.', 'Prior275 article DOMs are compared in full; only the new authorized forward link from study8 is removed from candidate comparison.'],
}
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(json.dumps(record, indent=2) + '\n')
print(json.dumps({k: record[k] for k in ['status', 'commit', 'tree', 'baseline_files', 'final_files', 'changed_existing_files']}, indent=2))
