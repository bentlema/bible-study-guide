# Release packaging

`source/scripts/release-inventory.mjs` exports the release contract from
`edition-config.mjs`: edition/date, immutable corpus checksum, HTML/PDF volume
pairs, seven required HTML files and six required PDFs for edition 1.3.0. Build,
render and packaging tools must use this shared inventory. Registering a future
volume changes its required outputs without maintaining another Python list.

## Prepare and package

Rebuild HTML, render every configured PDF, and complete offline interaction and
PDF visual review first. The packager runs strict structural validation on its
staged payload; this does not replace visual review or certify teacher-series
completion. Preserve the original release and use a distinct candidate name:

```bash
node source/scripts/release-inventory.mjs
python3 source/scripts/package_release.py \
  --output ../Bible-Study-Guide-1.3.0-rebuild-candidate.zip
```

Node.js and the Python standard library are required. `--node` selects another
Node executable. The positional output argument remains supported. Without an
output argument, the filename is `Bible-Study-Guide-<edition>-rebuild.zip`, outside
the checkout. Existing output files are refused unless `--overwrite` is explicit.
Packaging does not create a Git tag, publish a release or merge a branch.

## Payload boundary

In a Git checkout, source membership comes from the Git index. Commit or stage
intended new scripts, lockfiles, source records and documentation before
packaging; unrelated untracked files are not swept into the archive. Configured
root HTML/PDF outputs and essential manifest/corpus/validation inputs are added
explicitly. Current bytes are packaged, including intentional modifications to
tracked source. The packager does not require a clean checkout and does not
claim that a dirty payload equals a published commit.

When rebuilding an extracted ZIP without its own Git checkout, the existing
`SHA256SUMS.txt` supplies the membership list. This permits regeneration of known
HTML/PDF files while preventing newly downloaded research from entering the
payload. Intentional new source files should be integrated through Git before
the next edition is packaged. Manifest membership is not a claim that modified
files retain their previous hashes; a fresh manifest is generated after build
validation.

Independent exclusion rules apply even to tracked files and manifest members:

- Private research/transcript/supplied-note directories, artwork-master and
  generated-image working directories, and downloaded source PDFs.
- Dependency environments, caches, temporary/build/distribution directories,
  logs, bytecode, raw captions, audiovisual source files and nested archives.
- Hidden paths, except the root `.gitignore`, `.gitattributes`, `.nvmrc`,
  `.node-version` and `.python-version` control files.
- Artwork formats intended for editing and image names explicitly marked as
  master/original/raw. Finished cover art, registered JPEGs, SVGs, bundled fonts,
  license notices and public reviewed-source records remain distributable.

Selected file and directory symlinks, special files and unsafe relative paths
are rejected. Only PDF names in the configured root inventory are included.
Exclusions cannot override a required output: a configured output in an excluded
location fails packaging. Strict staged validation also fails if an excluded
file was needed for offline reading.

This boundary implements the existing [asset policy](ASSET-INVENTORY.md). It
does not alter the private historical archive or preserve new private assets;
those use the separate backup procedure documented there.

## Verification and reproducibility

The packager copies the selected files into a temporary edition, runs
`validate.mjs --release` there, and refreshes that staged edition's release
report and coverage ledgers. It then creates a SHA-256 entry for every payload
file, excluding the checksum manifest itself. The source checkout, historical
reports and any source `SHA256SUMS.txt` are unchanged.

The staged ZIP also contains `REBUILD-PROVENANCE.json`. It records the edition,
Git HEAD commit and tree, membership origin, and whether selected source bytes
differ from HEAD or the index. The comparison uses the copied source inputs
before staged validation refreshes its three reports. Configured generated PDFs
are recorded separately; the provenance contains SHA-256 hashes for every
required HTML/PDF output and the immutable KJV. No absolute workspace path,
current timestamp or unrelated private/untracked filename is recorded. The
source checkout is not modified to create this record.

`source_revision_verified: true` means that the selected source membership and
bytes match both HEAD and the index; it does not claim that unrelated workspace
files are clean, that generated PDFs are Git-tracked, or that validation reports
remain byte-identical after their documented staged refresh. Package a clean
published checkpoint to associate the output with an identifiable source tree.
For a rebuilt extracted ZIP, prior Git source identity is retained as inherited
provenance and `source_revision_verified` is always false. Without Git, the
packager cannot verify that current source bytes still equal the original commit.

ZIP membership is sorted; timestamps use the edition date at 00:00 UTC (or
`SOURCE_DATE_EPOCH`), and member permissions are normalized. Identical payloads
with the same Python/zlib environment produce identical archives. Reproducible
packaging does not imply that a renderer on a different platform produces
byte-identical PDFs.

Before the output is installed, verification checks exact ZIP membership,
duplicate names, CRCs and every archived payload's SHA-256. Output creation is
atomic and will not replace an existing ZIP without explicit authorization via
`--overwrite`. The printed JSON records file count, size, SHA-256, membership
source, exclusion count and staged structural-validation result. Record the
separate offline/PDF visual results and associated source checkpoint in the
coordinator handoff.

Run the focused boundary probes with:

```bash
python3 -m unittest discover -s source/scripts/tests -p 'test_package_release.py' -v
```

These tests use synthetic PDF-header fixtures to exercise packaging boundaries.
They do not establish successful rendering of the real six-volume edition.

The actual 2026-12-04 rebuild was subsequently packaged twice from published
source `9de1d979154857b741279bcd55511ee9fa8fd272`; both archives were byte-identical.
All 627 payload checksums, extracted strict validation and relocated offline
browser checks passed. See checkpoint 5 in [BUILD-VALIDATION.md](BUILD-VALIDATION.md)
and its linked evidence for the frozen archive hash, review scope and delivery
references. Later documentation records verification without changing that
archive's source snapshot.
