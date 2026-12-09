from pathlib import Path
import hashlib
import json
import re
import subprocess

out = Path(__file__).resolve().parent
repo = Path('/workspace/scratch/63350fa544d2/author-2-samuel-09-12')
candidate = json.loads((out / 'final-candidate-identities.json').read_text())
validation = json.loads((out / 'validation-final/pilot-2-samuel-9-12.json').read_text())
execution = json.loads((out / 'validation-final/execution.json').read_text())
before = json.loads((out / 'validation-final/inputs-before.json').read_text())
before_by_path = {row['path']: row for row in before['files']}
assert validation['status'] == 'PASS' and not validation['issues'] and not validation['errors']
assert execution['exit_code'] == 0

inputs = {}
for row in validation['files_checked']:
    actual_path = row['path'].removeprefix('validator:')
    prior = before_by_path[actual_path]
    assert (row['bytes'], row['sha256']) == (prior['bytes'], prior['sha256'])
    inputs[actual_path] = dict(prior, roles=['reported validator data/parser input'], reported_path=row['path'])
for path in ['source/scripts/validate-pilot.mjs', 'source/scripts/scripture.mjs']:
    inputs[path] = dict(before_by_path[path], roles=['executed unchanged validator/resolver code'])
validator_count = len(inputs)
handoff_path = 'docs/handoffs/10-2-samuel.md'
inputs[handoff_path] = dict(before_by_path[handoff_path], roles=['independently read complete editorial handoff'])
for row in candidate['files']:
    inputs[row['path']]['roles'].append('accepted editorial file')
for row in inputs.values():
    actual = (repo / row['path']).read_bytes()
    assert len(actual) == row['bytes'] and hashlib.sha256(actual).hexdigest() == row['sha256']
assert len(inputs) == len(before['files']) == 19 and validator_count == 18
binding = {
    'reviewer': '/root/content_review',
    'source_commit': candidate['commit'],
    'source_tree': candidate['tree'],
    'reported_validator_input_count': len(validation['files_checked']),
    'actual_validator_code_and_input_count': validator_count,
    'content_validation_union_count': len(inputs),
    'normalization': 'validator:assets/app.js denotes the parser from the actual executed checkout; it is normalized to assets/app.js. Both executed code files are additional dependencies. The independently read book handoff adds one path to the union. Both earlier same-book audit fragments are included as actual validator dependencies.',
    'files': [inputs[path] for path in sorted(inputs)]
}
(out / 'final-content-validation-inputs.json').write_text(json.dumps(binding, indent=2) + '\n')

handoff_review = {
    'reviewer': '/root/content_review',
    'source_commit': candidate['commit'],
    'path': handoff_path,
    'identity': next(row for row in candidate['files'] if row['path'] == handoff_path),
    'whole_handoff_personally_read': True,
    'method': 'The complete 36,069-byte starting handoff was personally read in full during startup. The complete 14,007-byte new prefix was personally read after freezing the final candidate. Exact byte comparison proves that the previously read complete starting handoff is the unmodified suffix of this 50,076-byte file.',
    'suffix_check': candidate['handoff'],
    'six_fields_present_and_read': ['Starting version and ownership', 'Completed work', 'Outstanding work and separate gates', 'Editorial decisions', 'Source records and preservation', 'Next action and stopping point'],
    'counts_and_source_claims_checked': True,
    'separate_reader_visual_teacher_release_private_archive_gates_preserved': True,
    'original_history_and_pending_labels_preserved': True,
    'findings': [],
    'decision': 'ACCEPTED_WITHIN_SOURCE_CONTENT_SCOPE'
}
(out / 'final-handoff-review.json').write_text(json.dumps(handoff_review, indent=2) + '\n')

chapters = []
for chapter, expected_verses in [(9, 13), (10, 19), (11, 27), (12, 31)]:
    path = f'source/2-samuel-chapters/{chapter:02d}.md'
    text = (repo / path).read_text()
    map_text = text.split('## Reading map', 1)[1].split('## Exposition', 1)[0]
    questions = text.split('## Study questions', 1)[1].split('## Source notes', 1)[0]
    chapters.append({'chapter': chapter, 'path': path, 'verse_count': expected_verses, 'complete_markdown_whitespace_words': len(text.split()), 'reading_map_rows': len(re.findall(r'^\| 2 Samuel', map_text, re.M)), 'study_questions': len(re.findall(r'^\d+\. ', questions, re.M)), 'entire_manuscript_personally_read': True, 'corrected_whole_manuscript_reread': chapter in [10, 12]})
assert sum(row['complete_markdown_whitespace_words'] for row in chapters) == 17659
assert sum(row['reading_map_rows'] for row in chapters) == 35
assert sum(row['study_questions'] for row in chapters) == 32
changes = subprocess.check_output(['git', 'diff', '--name-only', 'f1b710508874af1ccbd6a901980f2ae924f88699', candidate['commit']], cwd=repo, text=True).splitlines()
assert set(changes) == {row['path'] for row in candidate['files']}
assert subprocess.check_output(['git', 'status', '--porcelain'], cwd=repo) == b''
coverage = json.loads((out / 'final-citation-reading-coverage.json').read_text())
acceptance = {
    'schema_version': 1,
    'decision': 'ACCEPTED_FOR_2_SAMUEL_09_12_SOURCE_CONTENT_AND_FOCUSED_STRUCTURAL_VALIDATION',
    'date': '2026-12-09',
    'timezone': 'America/Boise',
    'reviewer': '/root/content_review',
    'reviewer_role': 'Independent substantive content reviewer; no manuscript authorship, implementation, coordination or publication ownership',
    'author': '/root/book_author',
    'coordinator': '/root',
    'implementation_publication_evidence_reviewer': '/root/implementation_review',
    'starting_commit': 'f1b710508874af1ccbd6a901980f2ae924f88699',
    'starting_tree': '908b0ceed4534ce1a0d3d586dcf11a55951f61ed',
    'accepted_local_source_commit': candidate['commit'],
    'accepted_source_tree': candidate['tree'],
    'published_mapping_scope': 'Coordinator and independent implementation reviewer establish the remote commit/ordered-parent/complete-tree mapping separately. This receipt accepts the exact editorial blobs and input identities below, not an uninspected publication claim.',
    'owned_review_paths': 'New artifacts in content-review-2-samuel-09-12 for deliberate coordinator import; no manuscript edits by reviewer',
    'accepted_editorial_file_count': len(candidate['files']),
    'accepted_editorial_files': candidate['files'],
    'chapters': chapters,
    'totals': {'chapters': 4, 'verses': 90, 'complete_markdown_whitespace_words': 17659, 'reading_map_rows': 35, 'study_questions': 32, 'local_register_proposals': 10, 'planned_paintings': 4, 'planned_charts': 4},
    'actual_substantive_review': {
        'complete_manuscripts_read': True,
        'all_five_fragments_read_in_full': True,
        'complete_handoff_read': True,
        'all_cited_and_declared_scripture_read': True,
        'cited_unique_verses': coverage['all_cited_and_declared_unique_verses'],
        'assigned_verses': coverage['assigned_verses'],
        'supporting_verses': coverage['supporting_verses'],
        'personally_read_unique_verses': coverage['personally_read_unique_verses'],
        'additional_context_verses': coverage['additional_context_verses'],
        'missing_cited_verses': [],
        'citation_scope_record': 'final-citation-reading-coverage.json',
        'source_claim_crosscheck': 'author-source-claim-crosscheck.json',
        'original_and_corrected_versions_preserved': True,
        'method': 'Direct reading of the complete prose, maps, questions, all fragment fields, full handoff and actual KJV text; interpretive claims were checked in their cited contexts. Mechanical extraction and structural validation are separate aids, not substitutes for reading.'
    },
    'findings': {
        'original_substantive_finding_count': 1,
        'minor_findings_resolved': 1,
        'open_substantive_findings': 0,
        'finding_001': {'id': '2SAM-09-12-CONTENT-001', 'original_record': 'finding-001-original.json', 'original_resolution': 'finding-001-resolution.json', 'later_whole_file_reread': 'corrected-whole-manuscript-reread.json', 'status': 'RESOLVED', 'meaning': 'John18:36 conditional retained instead of an unqualified past-tense report about all servants.'},
        'separate_author_initial_structural_issue': {'status': 'RESOLVED', 'original_evidence_directory': 'author-evidence-2-samuel-09-12/validation-initial', 'correction_commit': 'db7e4dfbbf13a40b13646cee3a8af7c04955501a', 'independent_diff_and_whole_file_review': 'corrected-whole-manuscript-reread.json', 'final_unchanged_validator': 'PASS', 'meaning': 'Same three chapter12 references use supported semicolon separators; original FAIL and original file/input versions remain evidence.'}
    },
    'focused_validation': {'execution': 'validation-final/execution.json', 'report': 'validation-final/pilot-2-samuel-9-12.json', 'status': validation['status'], 'exit_code': execution['exit_code'], 'expected_verses': 90, 'mapped_verses': 90, 'audited_verses': 90, 'reference_strings_checked': validation['reference_strings_checked'], 'issues': [], 'errors': [], 'node_version': execution['node_version'], 'validator_resolver_parser_unchanged_from_start': True, 'reported_input_count': len(validation['files_checked']), 'actual_validator_input_count': validator_count, 'content_validation_union_count': len(inputs), 'input_binding': 'final-content-validation-inputs.json', 'original_pending_labels_preserved': True, 'interpretation': 'The generic report retains independent_editorial_review pending. This separate exact-file substantive receipt satisfies that content gate for this range; all other uncompleted gates remain separate.'},
    'preservation': {'only_ten_owned_editorial_paths_changed_from_start': True, 'changed_paths': changes, 'complete_prior_handoff_is_exact_suffix': True, 'accepted_1_samuel_and_2_samuel_01_08_bytes_unchanged': True, 'immutable_kjv_sha256': validation['kjv_sha256'], 'canonical_register_artwork_fonts_svgs_scripts_styles_and_previous_evidence_unchanged_in_author_candidate': True},
    'gates_for_new_range_at_this_source_receipt': {'source_content_accepted': True, 'focused_structural_validation_passed': True, 'reader_runtime_accepted': False, 'milestone_complete': False, 'teacher_series_comparison_completed': False, 'new_artwork_or_svg_accepted': False, 'canonical_register_integration_accepted': False, 'illustrated_pdf_release_completed': False, 'private_second_copy_restore_completed': False},
    'limitations': ['Agent substantive review, not a claim of human or owner review.', 'No browser runtime, screenshot, working-reader implementation or publication acceptance is asserted by this role.', 'No preceding accepted milestone is reopened; original reports and historical pending labels remain unchanged.', 'Later cited Scripture supplies context only. No chapter13 or later manuscript is begun.', 'Illustrated-release registration remains a separate117-study gate.']
}
(out / 'final-content-acceptance.json').write_text(json.dumps(acceptance, indent=2) + '\n')
print(json.dumps({'decision': acceptance['decision'], 'source_commit': candidate['commit'], 'tree': candidate['tree'], 'editorial_files': len(candidate['files']), 'validator_reported_inputs': len(validation['files_checked']), 'validator_actual_inputs': validator_count, 'content_validation_inputs': len(inputs), 'chapters': chapters}, indent=2))
