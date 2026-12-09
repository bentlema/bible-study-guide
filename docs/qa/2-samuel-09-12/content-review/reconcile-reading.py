from pathlib import Path
import hashlib
import json

root = Path(__file__).resolve().parent
inventory = json.loads((root / 'final-citation-inventory-raw.json').read_text())
records, read, where = [], {}, {}
for path in sorted(root.glob('*.json')):
    data = json.loads(path.read_text())
    if not isinstance(data, dict) or not ('entries' in data and 'complete_derived_corpus_matches_immutable_source' in data):
        continue
    records.append({'path': path.name, 'bytes': path.stat().st_size, 'sha256': hashlib.sha256(path.read_bytes()).hexdigest(), 'unique_verses': data['unique_verses'], 'actual_personally_read': True})
    for entry in data['entries']:
        for verse in entry['verses']:
            key = (verse['book'], verse['c'], verse['v'])
            read[key] = verse
            where.setdefault(key, set()).add(path.name)

excluded = {
    '2 Samuel 13': 'Stopping-point labels only, not a whole-chapter Scripture citation. The genuinely cited13:28–29 remains included.',
    '2 Samuel 5–8': 'Accepted preceding milestone label only.',
    '2 Samuel 1–8': 'Accepted-study count/baseline label only.'
}
rows, verses, manual = [], {}, []
for raw in inventory['references']:
    if raw['reference'] in excluded:
        continue
    row = dict(raw)
    if row['reference'] == 'John 1:5-10':
        assert row['locators'] == ['source/2-samuel-chapters/11.md']
        manual.append({'raw_reference': row['reference'], 'source_text': 'First John 1:5-10', 'correct_reference': '1 John 1:5-10', 'path': 'source/2-samuel-chapters/11.md', 'reason': 'The raw canonical-name scanner matched the John substring after spelled First. The prose and cross-reference list refer to the epistle. The original raw inventory remains unaltered.'})
        row['reference'] = '1 John 1:5-10'
        row['manual_normalization'] = True
        row['resolved'] = [read[('1 John', 1, verse)] for verse in range(5, 11)]
    rows.append(row)
    for verse in row['resolved']:
        verses[(verse['book'], verse['c'], verse['v'])] = verse

missing = [key for key in verses if key not in read]
assert not missing, missing
def coverage(key):
    return {'book': key[0], 'chapter': key[1], 'verse': key[2], 'reading_records': sorted(where[key])}
extra = [coverage(key) for key in read if key not in verses]
assigned = sum(key[0] == '2 Samuel' and 9 <= key[1] <= 12 for key in verses)
result = {
    'reviewer': '/root/content_review',
    'source_commit': inventory['source_commit'],
    'method': 'Read all manuscripts and fragments and the whole handoff; compare every explicit/declared Scripture locator to personally read KJV records, including spelled book ordinals and local shorthand in context. Automation inventories identities; actual reading establishes interpretation.',
    'raw_inventory': 'final-citation-inventory-raw.json',
    'raw_reference_strings': inventory['reference_strings'],
    'raw_unique_verses': inventory['unique_verses'],
    'excluded_administrative_labels': [{'reference': key, 'reason': value} for key, value in excluded.items()],
    'manual_normalizations': manual,
    'distinct_substantive_reference_strings': len({row['reference'] for row in rows}),
    'all_cited_and_declared_unique_verses': len(verses),
    'assigned_verses': assigned,
    'supporting_verses': len(verses) - assigned,
    'personally_read_unique_verses': len(read),
    'additional_context_verses': len(extra),
    'missing_personally_read_verses': missing,
    'reading_records': records,
    'additional_context': extra,
    'references': rows,
    'coverage': [coverage(key) for key in verses]
}
(root / 'final-citation-reading-coverage.json').write_text(json.dumps(result, indent=2) + '\n')
(root / 'actual-scripture-reading-union.json').write_text(json.dumps({'reviewer': '/root/content_review', 'scope': 'Actual directly read unique KJV verses from the retained reading records; not a claim that extraction establishes reading.', 'unique_verses': len(read), 'reading_records': records, 'verses': [dict(verse, reading_records=sorted(where[key])) for key, verse in read.items()]}, indent=2) + '\n')
print(json.dumps({key: value for key, value in result.items() if key not in ['references', 'coverage', 'reading_records', 'additional_context']}, indent=2))
