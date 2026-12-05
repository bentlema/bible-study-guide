#!/usr/bin/env python3
"""Refresh integrity hashes and package a completed local edition.

Run the build, PDF renderers, and validate.mjs first. This script uses only
the Python standard library and deliberately excludes dependency caches.
"""
from pathlib import Path
import hashlib
import sys
import zipfile

ROOT = Path(__file__).resolve().parents[2]
OUTPUT = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else ROOT.parent / 'Bible-Study-Guide-1.3.0.zip'
if OUTPUT == ROOT or ROOT in OUTPUT.parents:
    raise SystemExit('Place the output ZIP outside the source edition folder.')
required = ['index.html', 'Bible-Study-Guide.pdf', 'KJV-Prophecy-Passages.html',
            'KJV-Prophecy-Passages.pdf', 'Genesis-Study.html', 'Genesis-Study.pdf', 'Exodus-Study.html', 'Exodus-Study.pdf', 'Leviticus-Study.html', 'Leviticus-Study.pdf', 'Leviticus-Visual-Atlas.html', 'Leviticus-Visual-Atlas.pdf', 'README.html', 'manifest.json']
for name in required:
    if not (ROOT / name).is_file():
        raise SystemExit(f'Missing release file: {name}')
ignored = {'node_modules', '__pycache__', '.venv', 'venv'}
def include(path):
    parts = path.relative_to(ROOT).parts
    return path.is_file() and not any(p.startswith('.') or p in ignored for p in parts)

files = sorted(p for p in ROOT.rglob('*') if include(p) and p.name != 'SHA256SUMS.txt')
checksums = ''.join(f'{hashlib.sha256(p.read_bytes()).hexdigest()}  {p.relative_to(ROOT).as_posix()}\n' for p in files)
checksum_path = ROOT / 'SHA256SUMS.txt'
checksum_path.write_text(checksums, encoding='utf-8')
with zipfile.ZipFile(OUTPUT, 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=9) as archive:
    for path in sorted(files + [checksum_path]):
        archive.write(path, 'Bible-Study-Guide/' + path.relative_to(ROOT).as_posix())
with zipfile.ZipFile(OUTPUT) as archive:
    bad = archive.testzip()
    if bad:
        raise SystemExit(f'ZIP integrity failure: {bad}')
    print(f'Created {OUTPUT}: {len(archive.namelist())} files, {OUTPUT.stat().st_size:,} bytes.')
