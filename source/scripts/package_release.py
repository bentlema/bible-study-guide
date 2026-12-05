#!/usr/bin/env python3
"""Stage, validate, checksum and package a completed offline edition.

Payload membership comes from the Git index, or from SHA256SUMS.txt when
rebuilding an extracted release. Private/cache exclusions apply independently
of that membership. Only configured root HTML/PDF outputs are added explicitly.
The source checkout and historical checksums are never rewritten.
"""
from __future__ import annotations

import argparse
from datetime import datetime, timezone
import hashlib
import json
import os
from pathlib import Path, PurePosixPath
import re
import shutil
import stat
import subprocess
import tempfile
import zipfile

ROOT = Path(__file__).resolve().parents[2]
ARCHIVE_ROOT = 'Bible-Study-Guide'
CHECKSUMS = 'SHA256SUMS.txt'
PROVENANCE = 'REBUILD-PROVENANCE.json'
VALIDATION_RECORDS = {
    'source/data/validation-report.json', 'source/data/chapter-coverage.json',
    'source/data/chapter-coverage.csv',
}
PRIVATE_OR_CACHE_DIRS = {
    'node_modules', '__pycache__', 'venv', 'env', 'pdf-runtime', 'dom-runtime',
    'teacher-transcripts', 'artwork-masters', 'generated_images',
    'private', 'private-research', 'private_research', 'raw-research',
    'raw_research', 'research-cache', 'research_cache', 'transcripts',
    'supplied-notes', 'supplied_notes', 'source-pdfs', 'source_pdfs',
    'cache', 'caches', 'tmp', 'temp', 'dist', 'build', 'qa-renderings',
}
SAFE_DOTFILES = {'.gitignore', '.gitattributes', '.nvmrc', '.node-version', '.python-version'}
EXCLUDED_SUFFIXES = {
    '.zip', '.7z', '.tar', '.gz', '.bz2', '.xz', '.tgz', '.log', '.pyc', '.pyo',
    '.psd', '.xcf', '.blend', '.vtt', '.srt', '.mp3', '.wav', '.mp4', '.mov',
}
IMAGE_SUFFIXES = {'.png', '.jpg', '.jpeg', '.tif', '.tiff', '.webp'}


class PackagingError(RuntimeError):
    pass


def safe_member(value: str) -> str:
    """Accept only unambiguous relative POSIX file names."""
    if (not isinstance(value, str) or not value or '\\' in value
            or any(ord(char) < 32 or ord(char) == 127 for char in value)
            or PurePosixPath(value).is_absolute()
            or any(part in {'', '.', '..'} for part in value.split('/'))):
        raise PackagingError(f'Unsafe release path: {value!r}')
    return value


def excluded(member: str, required_pdfs: set[str]) -> bool:
    parts = PurePosixPath(safe_member(member)).parts
    if any(part.startswith('.') and member not in SAFE_DOTFILES for part in parts):
        return True
    if any(part.lower() in PRIVATE_OR_CACHE_DIRS
           or part.lower().endswith(('-cache', '_cache')) for part in parts[:-1]):
        return True
    path = PurePosixPath(member)
    suffix = path.suffix.lower()
    if suffix in EXCLUDED_SUFFIXES:
        return True
    # A downloaded source PDF is never made distributable by being tracked.
    if suffix == '.pdf' and member not in required_pdfs:
        return True
    if (suffix in IMAGE_SUFFIXES
            and re.search(r'(^|[-_.])(master|original|raw)([-_.]|$)', path.stem, re.I)):
        return True
    return False


def regular_source(root: Path, member: str) -> Path:
    """Reject file and directory symlinks, missing files and special files."""
    path = root
    for part in PurePosixPath(safe_member(member)).parts:
        path = path / part
        try:
            mode = path.lstat().st_mode
        except FileNotFoundError as exc:
            raise PackagingError(f'Missing release file: {member}') from exc
        if stat.S_ISLNK(mode):
            raise PackagingError(f'Symlinks are not release files: {member}')
    if not stat.S_ISREG(mode):
        raise PackagingError(f'Release path is not a regular file: {member}')
    return path


def load_inventory(root: Path, node: str = 'node') -> dict:
    script = regular_source(root, 'source/scripts/release-inventory.mjs')
    try:
        result = subprocess.run([node, str(script)], cwd=root, check=True,
                                capture_output=True, text=True)
        inventory = json.loads(result.stdout)
    except (OSError, subprocess.CalledProcessError, json.JSONDecodeError) as exc:
        detail = getattr(exc, 'stderr', None) or str(exc)
        raise PackagingError(f'Cannot read shared release inventory: {detail.strip()}') from exc
    for key in ('required_html', 'required_pdfs'):
        if not isinstance(inventory.get(key), list) or not inventory[key]:
            raise PackagingError(f'Shared inventory lacks {key}.')
        for member in inventory[key]:
            safe_member(member)
    return inventory


def source_members(root: Path) -> tuple[set[str], str]:
    """An explicit audited membership list, never an unrestricted tree walk."""
    try:
        top = subprocess.run(['git', '-C', str(root), 'rev-parse', '--show-toplevel'],
                             check=True, capture_output=True, text=True).stdout.strip()
        if Path(top).resolve() == root:
            result = subprocess.run(['git', '-C', str(root), 'ls-files', '--cached', '-z'],
                                    check=True, capture_output=True)
            members = {safe_member(name.decode('utf-8'))
                       for name in result.stdout.split(b'\0') if name}
            return members, 'Git index'
    except (OSError, subprocess.CalledProcessError):
        pass
    checksum_file = regular_source(root, CHECKSUMS)
    members = set()
    for line in checksum_file.read_text(encoding='utf-8').splitlines():
        match = re.fullmatch(r'[0-9a-f]{64}  (.+)', line)
        if not match:
            raise PackagingError('Invalid SHA256SUMS.txt membership record.')
        member = safe_member(match[1])
        if member in members:
            raise PackagingError(f'Duplicate checksum membership: {member}')
        members.add(member)
    if not members:
        raise PackagingError('Release membership is empty.')
    return members, 'extracted release checksum manifest'


def collect_files(root: Path, inventory: dict) -> tuple[list[str], str, int]:
    members, origin = source_members(root)
    required_pdfs = set(inventory['required_pdfs'])
    required = set(inventory['required_html']) | required_pdfs | {
        'manifest.json', 'source/data/TEXT-PCE.txt', 'source/scripts/validate.mjs',
        'source/scripts/release-inventory.mjs', 'source/data/edition-config.json',
    }
    members |= required
    selected = []
    omitted = 0
    for member in sorted(members - {CHECKSUMS, PROVENANCE}):
        if excluded(member, required_pdfs):
            if member in required:
                raise PackagingError(f'Required release file is excluded by policy: {member}')
            omitted += 1
            continue
        source = regular_source(root, member)
        if member in required_pdfs:
            with source.open('rb') as stream:
                if stream.read(5) != b'%PDF-':
                    raise PackagingError(f'Invalid PDF header: {member}')
        selected.append(member)
    actual_hash = hashlib.sha256(regular_source(root, 'source/data/TEXT-PCE.txt').read_bytes()).hexdigest()
    if actual_hash != inventory['kjv_sha256']:
        raise PackagingError('Immutable KJV corpus checksum does not match the shared inventory.')
    manifest = json.loads(regular_source(root, 'manifest.json').read_text(encoding='utf-8'))
    if manifest.get('edition') != inventory['edition']:
        raise PackagingError('manifest.json edition differs from the shared inventory.')
    return selected, origin, omitted


def source_provenance(root: Path, stage: Path, selected: list[str], inventory: dict,
                      membership_origin: str) -> dict:
    """Describe copied source bytes without exposing unrelated workspace paths."""
    result = {
        'schema_version': 1,
        'edition': inventory['edition'],
        'membership_origin': membership_origin,
        'source_revision_verified': False,
        'source_revision': None,
        'inherited_source_provenance': None,
        'source_comparison_scope': (
            'Selected source bytes copied before staged validation; generated root PDFs, '
            'checksum and provenance manifests are excluded from Git comparisons. '
            'Unselected private or untracked file contents are not inspected; their paths are not reported.'),
        'staged_validation_records_refreshed': sorted(VALIDATION_RECORDS),
    }
    if membership_origin != 'Git index':
        previous_path = root / PROVENANCE
        if previous_path.exists() or previous_path.is_symlink():
            previous = json.loads(regular_source(root, PROVENANCE).read_text(encoding='utf-8'))
            if not isinstance(previous, dict):
                raise PackagingError('Invalid inherited source provenance record.')
            # Retain the original source identity across further extracted-ZIP
            # rebuilds, without claiming current equivalence to that Git tree.
            inherited = previous.get('inherited_source_provenance')
            if previous.get('source_revision') is not None:
                inherited = {
                    'source_revision': previous['source_revision'],
                    'source_revision_verified_when_recorded': previous.get('source_revision_verified') is True,
                }
            if isinstance(inherited, dict) and isinstance(inherited.get('source_revision'), dict):
                revision = inherited['source_revision']
                # Only known scalar source-identity fields can be inherited;
                # an edited record cannot smuggle workspace paths into a ZIP.
                sanitized = {'kind': 'git'}
                for key in ('head_commit', 'head_tree'):
                    value = revision.get(key)
                    sanitized[key] = value if isinstance(value, str) and re.fullmatch(r'[0-9a-f]{40}|[0-9a-f]{64}', value) else None
                value = revision.get('object_format')
                sanitized['object_format'] = value if value in ('sha1', 'sha256') else None
                value = revision.get('selected_source_files')
                sanitized['selected_source_files'] = value if type(value) is int and value >= 0 else None
                for key in ('selected_source_bytes_differ_from_head', 'selected_source_bytes_differ_from_index',
                            'selected_source_membership_differs_from_head'):
                    value = revision.get(key)
                    sanitized[key] = value if type(value) is bool else None
                result['inherited_source_provenance'] = {
                    'source_revision': sanitized,
                    'source_revision_verified_when_recorded': inherited.get('source_revision_verified_when_recorded') is True,
                }
        return result

    def git(*arguments, allow_missing=False):
        command = subprocess.run(['git', '-C', str(root), *arguments], capture_output=True)
        if command.returncode and not allow_missing:
            raise PackagingError('Cannot inspect Git source provenance.')
        return command.stdout if command.returncode == 0 else b''

    head = git('rev-parse', '--verify', 'HEAD', allow_missing=True).decode().strip() or None
    tree = git('rev-parse', f'{head}^{{tree}}').decode().strip() if head else None
    object_format = git('rev-parse', '--show-object-format').decode().strip()
    index_blobs = {}
    for entry in git('ls-files', '--stage', '-z').split(b'\0'):
        if not entry:
            continue
        metadata, name = entry.split(b'\t', 1)
        mode, blob, stage_number = metadata.decode().split()
        member = name.decode('utf-8')
        if member in selected:
            if stage_number != '0':
                raise PackagingError('Selected release source has unresolved Git conflicts.')
            index_blobs[member] = blob
    head_blobs = {}
    if head:
        for entry in git('ls-tree', '-rz', '--full-tree', head).split(b'\0'):
            if not entry:
                continue
            metadata, name = entry.split(b'\t', 1)
            mode, kind, blob = metadata.decode().split()
            member = name.decode('utf-8')
            if not excluded(member, set(inventory['required_pdfs'])):
                head_blobs[member] = blob
    generated = set(inventory['required_pdfs']) | {CHECKSUMS, PROVENANCE}
    selected_sources = set(selected) - generated
    copied_blobs = {}
    for member in selected_sources:
        content = regular_source(stage, member).read_bytes()
        digest = hashlib.new(object_format)
        digest.update(f'blob {len(content)}\0'.encode('ascii'))
        digest.update(content)
        copied_blobs[member] = digest.hexdigest()
    differs_index = any(blob != index_blobs.get(member) for member, blob in copied_blobs.items())
    differs_head = (any(blob != head_blobs.get(member) for member, blob in copied_blobs.items())
                    if head else None)
    membership_differs = selected_sources != set(head_blobs) - generated if head else None
    result['source_revision'] = {
        'kind': 'git', 'head_commit': head, 'head_tree': tree, 'object_format': object_format,
        'selected_source_files': len(selected_sources),
        'selected_source_bytes_differ_from_head': differs_head,
        'selected_source_bytes_differ_from_index': differs_index,
        'selected_source_membership_differs_from_head': membership_differs,
    }
    result['source_revision_verified'] = bool(
        head and not differs_head and not differs_index and not membership_differs)
    return result


def zip_timestamp(inventory: dict) -> tuple[int, ...]:
    try:
        if 'SOURCE_DATE_EPOCH' in os.environ:
            stamp = datetime.fromtimestamp(int(os.environ['SOURCE_DATE_EPOCH']), timezone.utc)
        else:
            stamp = datetime.strptime(inventory['date'], '%Y-%m-%d').replace(tzinfo=timezone.utc)
    except (ValueError, OverflowError, OSError) as exc:
        raise PackagingError('Invalid edition date or SOURCE_DATE_EPOCH.') from exc
    if not 1980 <= stamp.year <= 2107:
        raise PackagingError('ZIP timestamp must fall between 1980 and 2107.')
    return (stamp.year, stamp.month, stamp.day, stamp.hour, stamp.minute, stamp.second // 2 * 2)


def verify_archive(archive_path: Path, expected_members: set[str]) -> None:
    """Check names, CRCs and every payload's SHA-256 against the archive itself."""
    with zipfile.ZipFile(archive_path) as archive:
        names = archive.namelist()
        expected = {f'{ARCHIVE_ROOT}/{member}' for member in expected_members | {CHECKSUMS}}
        if len(names) != len(set(names)) or set(names) != expected:
            raise PackagingError('ZIP membership does not match staged release files.')
        if archive.testzip() is not None:
            raise PackagingError('ZIP CRC integrity check failed.')
        lines = archive.read(f'{ARCHIVE_ROOT}/{CHECKSUMS}').decode('utf-8').splitlines()
        recorded = set()
        for line in lines:
            match = re.fullmatch(r'([0-9a-f]{64})  (.+)', line)
            if not match:
                raise PackagingError('ZIP checksum manifest has an invalid record.')
            digest, member = match.groups()
            safe_member(member)
            if member in recorded or member not in expected_members:
                raise PackagingError('ZIP checksum manifest has invalid membership.')
            if hashlib.sha256(archive.read(f'{ARCHIVE_ROOT}/{member}')).hexdigest() != digest:
                raise PackagingError(f'ZIP checksum mismatch: {member}')
            recorded.add(member)
        if recorded != expected_members:
            raise PackagingError('ZIP checksum manifest omits a payload file.')


def package_release(root: Path, output: Path, *, node: str = 'node', overwrite: bool = False) -> dict:
    root, output = root.resolve(), output.resolve()
    if output == root or root in output.parents:
        raise PackagingError('Place the output ZIP outside the source edition folder.')
    if output.exists() and not overwrite:
        raise PackagingError(f'Output already exists; use a new filename or --overwrite: {output}')
    inventory = load_inventory(root, node)
    selected, membership_origin, omitted = collect_files(root, inventory)
    output.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix='bible-study-package-') as temporary:
        stage = Path(temporary) / ARCHIVE_ROOT
        stage.mkdir()
        for member in selected:
            destination = stage / member
            destination.parent.mkdir(parents=True, exist_ok=True)
            # Recheck before copying; never follow an incidental link into a cache.
            shutil.copyfile(regular_source(root, member), destination, follow_symlinks=False)
        provenance = source_provenance(root, stage, selected, inventory, membership_origin)
        try:
            subprocess.run([node, 'source/scripts/validate.mjs', '--release'],
                           cwd=stage, check=True, capture_output=True, text=True)
        except (OSError, subprocess.CalledProcessError) as exc:
            detail = getattr(exc, 'stderr', None) or getattr(exc, 'stdout', None) or str(exc)
            raise PackagingError(f'Staged release validation failed:\n{detail.strip()}') from exc
        # Validation refreshes only stage-local release/coverage records. Retain
        # those records even when packaging an older extracted release.
        provenance['output_sha256'] = {
            member: hashlib.sha256(regular_source(stage, member).read_bytes()).hexdigest()
            for member in sorted(inventory['required_html'] + inventory['required_pdfs'])
        }
        provenance['kjv_sha256'] = hashlib.sha256(
            regular_source(stage, 'source/data/TEXT-PCE.txt').read_bytes()).hexdigest()
        (stage / PROVENANCE).write_text(json.dumps(provenance, indent=2) + '\n', encoding='utf-8')
        selected = sorted(set(selected) | VALIDATION_RECORDS | {PROVENANCE})
        checksums = ''.join(
            f'{hashlib.sha256(regular_source(stage, member).read_bytes()).hexdigest()}  {member}\n'
            for member in selected
        )
        (stage / CHECKSUMS).write_text(checksums, encoding='utf-8', newline='\n')
        stamp = zip_timestamp(inventory)
        descriptor, temporary_zip = tempfile.mkstemp(prefix=f'.{output.name}.', suffix='.tmp', dir=output.parent)
        os.close(descriptor)
        temp_output = Path(temporary_zip)
        try:
            with zipfile.ZipFile(temp_output, 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=9) as archive:
                for member in sorted(selected + [CHECKSUMS]):
                    info = zipfile.ZipInfo(f'{ARCHIVE_ROOT}/{member}', date_time=stamp)
                    info.create_system = 3
                    info.external_attr = (stat.S_IFREG | 0o644) << 16
                    info.compress_type = zipfile.ZIP_DEFLATED
                    archive.writestr(info, regular_source(stage, member).read_bytes(), compresslevel=9)
            verify_archive(temp_output, set(selected))
            if overwrite:
                os.replace(temp_output, output)
            else:
                # Atomic no-clobber creation, also guarding another packager
                # creating the destination after the initial existence check.
                os.link(temp_output, output)
                temp_output.unlink()
        finally:
            temp_output.unlink(missing_ok=True)
    return {
        'edition': inventory['edition'], 'output': str(output), 'files': len(selected) + 1,
        'bytes': output.stat().st_size, 'sha256': hashlib.sha256(output.read_bytes()).hexdigest(),
        'membership': membership_origin, 'excluded_tracked_paths': omitted,
        'source_revision_verified': provenance['source_revision_verified'],
        'staged_release_validation': 'passed',
        'layout_review': 'separate review required',
    }


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('output', nargs='?', type=Path, help='Output ZIP outside the source folder (legacy positional form).')
    parser.add_argument('--output', dest='output_option', type=Path, help='Output ZIP outside the source folder.')
    parser.add_argument('--node', default='node', help='Node.js executable for shared inventory and validation.')
    parser.add_argument('--overwrite', action='store_true', help='Explicitly replace an existing output ZIP.')
    args = parser.parse_args()
    if args.output and args.output_option:
        parser.error('Specify the output path once, as a positional argument or --output.')
    try:
        output = args.output_option or args.output
        if output is None:
            inventory = load_inventory(ROOT, args.node)
            output = ROOT.parent / f'Bible-Study-Guide-{inventory["edition"]}-rebuild.zip'
        report = package_release(ROOT, output, node=args.node, overwrite=args.overwrite)
    except (PackagingError, OSError, ValueError) as exc:
        parser.exit(1, f'Packaging failed: {exc}\n')
    print(json.dumps(report, indent=2))


if __name__ == '__main__':
    main()
