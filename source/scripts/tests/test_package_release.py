"""Release boundary probes; synthetic PDFs here are not rendering evidence."""
from __future__ import annotations

import hashlib
import importlib.util
import json
from pathlib import Path
import shutil
import subprocess
import tempfile
import unittest
import zipfile

SCRIPTS = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location('package_release', SCRIPTS / 'package_release.py')
pack = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(pack)


class PackagingTests(unittest.TestCase):
    def setUp(self):
        self.temporary = tempfile.TemporaryDirectory(prefix='bible-package-test-')
        self.addCleanup(self.temporary.cleanup)
        self.base = Path(self.temporary.name)
        self.root = self.base / 'edition'
        self.root.mkdir()
        self.config = json.loads((SCRIPTS.parent / 'data/edition-config.json').read_text())
        corpus = b'Immutable synthetic test corpus.\r\n'
        self.config['kjv_sha256'] = hashlib.sha256(corpus).hexdigest()
        self.write('source/data/TEXT-PCE.txt', corpus)
        self.write('source/data/edition-config.json', json.dumps(self.config))
        self.write('source/scripts/release-inventory.mjs', (SCRIPTS / 'release-inventory.mjs').read_bytes())
        self.write('source/scripts/edition-config.mjs', (SCRIPTS / 'edition-config.mjs').read_bytes())
        self.write('source/scripts/package_release.py', (SCRIPTS / 'package_release.py').read_bytes())
        self.write('source/scripts/validate.mjs', '''import fs from 'node:fs';
for(const [name,value] of Object.entries({'validation-report.json':'{"release_ready":true}',
'chapter-coverage.json':'[]','chapter-coverage.csv':'book,chapter\\n'})){
 fs.writeFileSync('source/data/'+name,value);
}
''')
        self.write('manifest.json', json.dumps({'edition': self.config['edition']}))
        self.inventory = pack.load_inventory(self.root)
        for name in self.inventory['required_html']:
            self.write(name, '<!doctype html><title>Fixture</title>')
        for name in self.inventory['required_pdfs']:
            self.write(name, b'%PDF-1.7\nSynthetic fixture only.\n')
        self.write('assets/fonts/LICENSE.txt', 'Retain font license')
        self.write('assets/fonts/font.ttf', b'Finished font bytes')
        self.write('assets/cover.png', b'Finished cover bytes')
        self.write('assets/paintings/genesis-01.jpg', b'Finished painting bytes')
        self.write('source/data/research-genesis.json', '{"reviewed_source":"public provenance"}')
        self.write('.gitignore', '*.log\n')
        self.write('source/data/validation-report.json', '{"historical":true}')
        self.write('SHA256SUMS.txt', 'historical sentinel, never rewrite')
        self.git('init', '-q')
        self.git('add', '--all')

    def write(self, member, data):
        target = self.root / member
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(data.encode('utf-8') if isinstance(data, str) else data)
        return target

    def git(self, *arguments):
        return subprocess.run(['git', '-C', str(self.root), *arguments], check=True,
                              capture_output=True, text=True).stdout

    def test_inventory_uses_configured_volumes(self):
        self.config['expanded_books'].append({
            'book': 'Numbers', 'slug': 'numbers', 'count': 36, 'number': 4,
            'subtitle': 'Wilderness', 'heading': 'Wilderness',
            'html': 'Numbers-Configured.html', 'pdf': 'Numbers-Configured.pdf',
        })
        self.write('source/data/edition-config.json', json.dumps(self.config))
        inventory = pack.load_inventory(self.root)
        self.assertIn('Numbers-Configured.html', inventory['required_html'])
        self.assertIn('Numbers-Configured.pdf', inventory['required_pdfs'])
        self.assertEqual(len(inventory['volumes']), 7)
        self.assertEqual(inventory['volumes'][4]['pdf'], 'Numbers-Configured.pdf')

    def test_private_and_cache_files_excluded_even_when_tracked(self):
        blocked = [
            'teacher-transcripts/full.txt', 'source/data/teacher-transcripts/full.txt',
            'artwork-masters/image.png', 'assets/artwork-masters/image.png',
            'generated_images/image.png', 'pdf-runtime/module.py', 'dom-runtime/package.json',
            'source/private/research.md', 'source/data/research-cache/raw.json',
            'source/data/transcripts/full.json', 'source/supplied-notes/notes.md',
            'source/cache/copy.txt', 'source/tmp/work.txt', 'source/.venv/library.py',
            'node_modules/module.js', '.env.secret', 'source/data/private-source.pdf',
            'assets/painting-original.png', 'source/data/captions.vtt', 'compile.log',
        ]
        for member in blocked:
            self.write(member, 'Private fixture')
            self.git('add', '-f', member)
        self.write('source/data/untracked-raw-notes.txt', 'Not audited')
        selected, origin, omitted = pack.collect_files(self.root, self.inventory)
        self.assertEqual(origin, 'Git index')
        self.assertEqual(omitted, len(blocked))
        self.assertTrue(set(selected).isdisjoint(blocked))
        self.assertNotIn('source/data/untracked-raw-notes.txt', selected)
        for member in ['assets/fonts/LICENSE.txt', 'assets/fonts/font.ttf', 'assets/cover.png',
                       'assets/paintings/genesis-01.jpg', 'source/data/research-genesis.json',
                       '.gitignore', 'source/data/TEXT-PCE.txt']:
            self.assertIn(member, selected)

    def test_file_symlink_rejected(self):
        external = self.base / 'private.txt'
        external.write_text('Private')
        (self.root / 'source/link.txt').symlink_to(external)
        self.git('add', 'source/link.txt')
        with self.assertRaisesRegex(pack.PackagingError, 'Symlinks'):
            pack.collect_files(self.root, self.inventory)

    def test_directory_symlink_rejected(self):
        original = self.root / 'assets/fonts'
        moved = self.base / 'external-fonts'
        original.rename(moved)
        original.symlink_to(moved, target_is_directory=True)
        with self.assertRaisesRegex(pack.PackagingError, 'Symlinks'):
            pack.collect_files(self.root, self.inventory)

    def test_missing_or_invalid_required_pdf_rejected(self):
        member = self.inventory['required_pdfs'][-1]
        target = self.root / member
        target.unlink()
        with self.assertRaisesRegex(pack.PackagingError, 'Missing release file'):
            pack.collect_files(self.root, self.inventory)
        self.write(member, 'Not a PDF')
        with self.assertRaisesRegex(pack.PackagingError, 'Invalid PDF header'):
            pack.collect_files(self.root, self.inventory)

    def test_corpus_and_manifest_integrity_checked(self):
        self.write('source/data/TEXT-PCE.txt', 'Changed corpus')
        with self.assertRaisesRegex(pack.PackagingError, 'Immutable KJV'):
            pack.collect_files(self.root, self.inventory)
        self.write('source/data/TEXT-PCE.txt', b'Immutable synthetic test corpus.\r\n')
        self.write('manifest.json', '{"edition":"9.9.9"}')
        with self.assertRaisesRegex(pack.PackagingError, 'edition differs'):
            pack.collect_files(self.root, self.inventory)

    def test_output_stays_outside_source_and_never_overwrites_implicitly(self):
        with self.assertRaisesRegex(pack.PackagingError, 'outside'):
            pack.package_release(self.root, self.root / 'release.zip')
        output = self.base / 'old-release.zip'
        output.write_bytes(b'Original archive')
        with self.assertRaisesRegex(pack.PackagingError, 'already exists'):
            pack.package_release(self.root, output)
        self.assertEqual(output.read_bytes(), b'Original archive')

    def test_staging_preserves_source_and_archives_repeatably(self):
        first, second = self.base / 'first.zip', self.base / 'second.zip'
        before = {path.relative_to(self.root): path.read_bytes()
                  for path in self.root.rglob('*') if path.is_file() and '.git' not in path.parts}
        report = pack.package_release(self.root, first)
        pack.package_release(self.root, second)
        self.assertEqual(first.read_bytes(), second.read_bytes())
        self.assertEqual(report['staged_release_validation'], 'passed')
        self.assertEqual(report['sha256'], hashlib.sha256(first.read_bytes()).hexdigest())
        for member, data in before.items():
            self.assertEqual((self.root / member).read_bytes(), data, str(member))
        with zipfile.ZipFile(first) as archive:
            self.assertEqual(archive.namelist(), sorted(archive.namelist()))
            for info in archive.infolist():
                self.assertEqual(info.date_time[:3], (2026, 12, 4))
                self.assertEqual(info.external_attr >> 16 & 0o777, 0o644)
            self.assertEqual(archive.read('Bible-Study-Guide/source/data/validation-report.json'),
                             b'{"release_ready":true}')
            self.assertNotIn(b'historical sentinel', archive.read('Bible-Study-Guide/SHA256SUMS.txt'))

    def test_extracted_release_membership_ignores_new_private_files(self):
        first = self.base / 'first.zip'
        pack.package_release(self.root, first)
        extraction = self.base / 'extracted'
        with zipfile.ZipFile(first) as archive:
            archive.extractall(extraction)
        extracted_root = extraction / 'Bible-Study-Guide'
        (extracted_root / 'private-notes.txt').write_text('Do not package')
        report = pack.package_release(extracted_root, self.base / 'repacked.zip')
        self.assertEqual(report['membership'], 'extracted release checksum manifest')
        self.assertFalse(report['source_revision_verified'])
        with zipfile.ZipFile(first) as original, zipfile.ZipFile(self.base / 'repacked.zip') as repacked:
            self.assertEqual(original.namelist(), repacked.namelist())
            previous = json.loads(original.read('Bible-Study-Guide/REBUILD-PROVENANCE.json'))
            current = json.loads(repacked.read('Bible-Study-Guide/REBUILD-PROVENANCE.json'))
            self.assertFalse(current['source_revision_verified'])
            self.assertIsNone(current['source_revision'])
            self.assertEqual(current['inherited_source_provenance']['source_revision'], previous['source_revision'])
            for name in original.namelist():
                if name not in ('Bible-Study-Guide/REBUILD-PROVENANCE.json', 'Bible-Study-Guide/SHA256SUMS.txt'):
                    self.assertEqual(original.read(name), repacked.read(name), name)

    def test_provenance_identifies_clean_source_and_detects_selected_dirty_bytes(self):
        self.git('-c', 'user.name=Packaging Fixture', '-c', 'user.email=fixture@example.invalid',
                 'commit', '-qm', 'Fixture source checkpoint')
        self.write('private-untracked-name.txt', 'Never disclose this filename or its content')
        clean_output = self.base / 'clean.zip'
        report = pack.package_release(self.root, clean_output)
        self.assertTrue(report['source_revision_verified'])
        with zipfile.ZipFile(clean_output) as archive:
            raw = archive.read('Bible-Study-Guide/REBUILD-PROVENANCE.json')
            provenance = json.loads(raw)
            self.assertEqual(provenance['source_revision']['head_commit'], self.git('rev-parse', 'HEAD').strip())
            self.assertEqual(provenance['source_revision']['head_tree'], self.git('rev-parse', 'HEAD^{tree}').strip())
            self.assertEqual(provenance['kjv_sha256'], self.config['kjv_sha256'])
            for member, digest in provenance['output_sha256'].items():
                self.assertEqual(digest, hashlib.sha256(archive.read('Bible-Study-Guide/' + member)).hexdigest())
            self.assertNotIn(b'private-untracked-name', raw)
            self.assertNotIn(str(self.root).encode(), raw)
        self.assertFalse((self.root / 'REBUILD-PROVENANCE.json').exists())
        self.write('assets/cover.png', b'Intentional uncommitted source modification')
        dirty_output = self.base / 'dirty.zip'
        report = pack.package_release(self.root, dirty_output)
        self.assertFalse(report['source_revision_verified'])
        with zipfile.ZipFile(dirty_output) as archive:
            revision = json.loads(archive.read('Bible-Study-Guide/REBUILD-PROVENANCE.json'))['source_revision']
            self.assertTrue(revision['selected_source_bytes_differ_from_head'])
            self.assertTrue(revision['selected_source_bytes_differ_from_index'])
        self.git('add', 'assets/cover.png')
        staged_output = self.base / 'staged.zip'
        pack.package_release(self.root, staged_output)
        with zipfile.ZipFile(staged_output) as archive:
            revision = json.loads(archive.read('Bible-Study-Guide/REBUILD-PROVENANCE.json'))['source_revision']
            self.assertTrue(revision['selected_source_bytes_differ_from_head'])
            self.assertFalse(revision['selected_source_bytes_differ_from_index'])

    def test_stage_validation_rejects_excluded_required_reading_asset(self):
        self.write('assets/teacher-transcripts/linked.jpg', 'Private')
        self.git('add', 'assets/teacher-transcripts/linked.jpg')
        self.write('source/scripts/validate.mjs', '''import fs from 'node:fs';
if(!fs.existsSync('assets/teacher-transcripts/linked.jpg')){
 console.error('Reading asset missing from staged payload'); process.exit(1);
}
''')
        output = self.base / 'invalid.zip'
        with self.assertRaisesRegex(pack.PackagingError, 'Staged release validation failed'):
            pack.package_release(self.root, output)
        self.assertFalse(output.exists())
        self.assertTrue((self.root / 'assets/teacher-transcripts/linked.jpg').is_file())

    def test_archive_checksum_tampering_rejected(self):
        output = self.base / 'good.zip'
        pack.package_release(self.root, output)
        corrupted = self.base / 'bad.zip'
        with zipfile.ZipFile(output) as original, zipfile.ZipFile(corrupted, 'w') as changed:
            names = original.namelist()
            for name in names:
                payload = original.read(name)
                if name == 'Bible-Study-Guide/assets/cover.png':
                    payload = b'Tampered'
                changed.writestr(name, payload)
        members = {name.removeprefix('Bible-Study-Guide/') for name in names}
        members.remove('SHA256SUMS.txt')
        with self.assertRaisesRegex(pack.PackagingError, 'checksum mismatch'):
            pack.verify_archive(corrupted, members)

    def test_unsafe_members_rejected(self):
        for member in ['../private.txt', '/private.txt', 'source/../private.txt',
                       'source\\private.txt', 'source//private.txt', 'source/./private.txt',
                       'source/a\nprivate.txt']:
            with self.subTest(member=member), self.assertRaises(pack.PackagingError):
                pack.safe_member(member)
        shutil.rmtree(self.root / '.git')
        self.write('SHA256SUMS.txt', '0' * 64 + '  ../private.txt\n')
        with self.assertRaises(pack.PackagingError):
            pack.source_members(self.root)


if __name__ == '__main__':
    unittest.main()
