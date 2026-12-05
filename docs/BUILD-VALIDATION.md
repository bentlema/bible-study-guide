# Build and validation checkpoints

This record distinguishes checks of the preserved 1.3.0 outputs from a new build.
The historical release result in `source/data/validation-report.json` remains
unchanged until a separately recorded full-release validation is performed.

## Commands

From the repository root, with Node.js installed:

```bash
node source/scripts/validate.mjs --source
node --test source/scripts/tests/validate-source.test.mjs
node source/scripts/validate.mjs --release --report-dir /tmp/bible-study-release-check
```

`--source` checks the complete tracked reading edition and all existing editorial
structure. The required inventory comes from `source/data/edition-config.json`.
For the preserved three-book edition it permits only these generated PDFs to be
absent at the release root:

- `Bible-Study-Guide.pdf`
- `Genesis-Study.pdf`
- `Exodus-Study.pdf`
- `Leviticus-Study.pdf`
- `Leviticus-Visual-Atlas.pdf`
- `KJV-Prophecy-Passages.pdf`

Missing HTML, images, fonts, scripts and other local links still fail. An
unregistered PDF, or a familiar PDF basename in another directory, still fails.
Present required PDFs must be regular files with a PDF header. The header check
does not establish valid pagination or rendering.

`--release` is also the default when neither mode is specified. It requires all
six PDFs explicitly, even when no HTML links point to them. Source success always
reports `release_ready: false`. Even a release structural pass requires separate
PDF layout and visual review before delivery.

Source validation writes `validation-source-report.json`; release validation
writes `validation-report.json`. Both also write the chapter-coverage JSON/CSV.
By default these outputs go to `source/data`. Use `--report-dir DIRECTORY` to
keep exploratory results separate. Integration probes copy the source into a
temporary directory and never remove or modify working source/assets.

## Checkpoint 1 — source validation, 2026-12-04

Starting commit: `ebdb812542381b80903bcc4705ad4b0ae5e6ad1e`, on
`migration/v1.3.0`. PR #1 was inspected and remained draft, open and unmerged;
the checkout had no pre-existing changes.

Published checkpoint: `b03ff5aea21c500b63c047a7ac7f7f81b249ad3f`.

Verified results with the accompanying validator/tests:

| Check | Result |
|---|---|
| Source validation | PASS; six expected generated PDFs omitted |
| Strict release probe | FAIL as expected; every PDF independently required |
| Integration probes | 10 passed, 0 failed |
| Scripture references | 10,807 checked; same category counts as the historical baseline |
| Survey/ledger | 66 books; 1,189 chapters |
| Expanded chapter reading maps | Genesis 50 / 1,533 verses; Exodus 40 / 1,213; Leviticus 27 / 859 |
| Opening paintings | 183 present; expected full-guide and standalone placements retained |
| HTML/CSS references | 607 local file links; 3,575 fragment links; 5 CSS URLs |
| PCE SHA-256 | `ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5` |
| Historical release report and coverage ledgers | Unchanged |

The independent review found no blocking issue in the mode boundary or tests.
This checkpoint changes validator/development commands and documentation. It
does not rebuild HTML/PDF, change manuscripts, alter finished assets, add book
progress, or produce new private dependencies.

## Checkpoint 2 — shared expanded-book configuration, 2026-12-04

Starting checkpoint: `b03ff5aea21c500b63c047a7ac7f7f81b249ad3f`.
This checkpoint comprises `source/data/edition-config.json`, its loader,
`build.mjs`, `expansion.mjs`, `validate.mjs`, the integration probes, the updated
source report and this handoff's accompanying documentation.

The shared configuration supplies expanded-book identity, chapter counts,
standalone outputs, source-review appendices, chapter-figure placements, artwork
review inventory and supplemental volumes. Assembly and validation consume the
same required HTML/PDF inventory. Canonical identities and chapter counts are
checked against the KJV metadata, so lowering a configured count cannot approve
a truncated book. Historical Genesis teacher-review checks remain specific to
their reviewed evidence.

Only complete books belong in `expanded_books`. Bounded chapter work stays in
its assigned pilot branch until integration; it is not marked complete merely
by adding configuration. Chapter filenames default to two digits, or the width
needed for the whole book: Psalms would use `001.md` through `150.md`. Optional
review/visual placements belong in the book's configuration. The first artwork
review still covers the original 116 paintings (66 book + 50 Genesis chapter),
with separate Exodus 40 and Leviticus 27 records.

### Verified results

- All 18 integration tests passed. Added probes cover gaps and overlaps in every
  existing expanded book, duplicate audit records, missing chapter sources,
  a falsely shortened canonical book, an unprepared fourth expanded book and
  changed derived Scripture checksum metadata.
- An independent reviewer executed old/new validation with report writes
  intercepted: coverage JSON/CSV were byte-identical; all legacy report values
  matched except intentional scope wording. The per-book report map and two
  additional audit-file lists are additive.
- Old/new assembly ran in isolated copies. All output bytes matched except
  `index.html`'s stale welcome section, which now includes Leviticus's 27 chapters
  and a link to its chapter index. All three standalone volumes and the manifest,
  register, Scripture data, chapter metadata and word counts matched exactly.
- A synthetic 150-chapter fixture verified `001.md` through `150.md`, numeric
  ordering, chapter 100's source/anchor and three-digit audit segments. These were
  temporary test records, not Psalms editorial progress.
- Configuration probes rejected invalid output extensions and a traversing
  overview-diagram path. Independent review found no remaining blocking issue.
- The integrated checkout rebuilt all seven HTML documents using the commands
  below; source validation passed afterward. Existing completed manuscript,
  artwork, fonts and immutable Scripture bytes were retained.

```bash
node source/scripts/build.mjs
node source/scripts/make_companion.mjs
node source/scripts/make_leviticus_atlas.mjs
node source/scripts/validate.mjs --source
node --test source/scripts/tests/validate-source.test.mjs
```

| Post-build check | Result |
|---|---|
| Source validation | PASS, `release_ready: false` |
| References | 10,807, with unchanged category counts |
| Expanded studies and audits | 117 chapters; 3,605 reviewed/mapped verses |
| Passage register / companion | 1,313 entries / 7,775 unique Scripture verses |
| Opening paintings | 183, with unchanged placements |
| Local file / fragment / CSS references | 607 / 3,576 / 5 |
| Fragment-count change | +1: corrected welcome links to Leviticus chapter index |
| Historical release report / coverage ledgers / manifest | Unchanged |
| PCE checksum | Same required SHA-256 as checkpoint 1 |

Environment inspected: Node.js 24.22.3, npm 11.19.1, Python 3.12.16. HTML assembly
used the supplied runtime's exact `marked 17.0.5` via the existing build fallback.
This is an executed HTML rebuild and baseline comparison, not proof of a clean
dependency installation or a newly rendered PDF distribution. Static local
asset/anchor and placement checks passed; a fresh browser/PDF visual pass remains
part of the next checkpoint. WeasyPrint was absent; the installed Chromium
launcher had no underlying browser executable. No renderer was installed and no
PDF or release ZIP was produced in this checkpoint.

The original release archive's `SHA256SUMS.txt` describes the historical 1.3.0
release. The resumed Git checkout has no tracked copy of that file; it remains
part of the historical archive, not a checksum manifest for changed development
scripts/output. Generate current release checksums only with the verified release
package; Git identifies the current development source.

## Checkpoint 3 — locked installation and offline verification, 2026-12-04

Resumed from `16aff04adba6a7f643363555a854c72c94b54d12`. Live PR #1 was open,
draft and unmerged; both the branch head and the clean checkout matched that
checkpoint. No newer work was discarded. This checkpoint consists of the
lockfiles/runtime pins, build/import changes, dependency instructions, README
rebuild, screen-only code overflow fix, browser checker and recorded QA report.

- Clean npm installation succeeded with package integrity checks; the Python
  virtual environment was cleared and installed from all 15 exact, hashed pins.
  `pip check` passed. See [BUILD-DEPENDENCIES.md](BUILD-DEPENDENCIES.md) for exact
  runtimes, native-library requirements, commands and lock-generation tools.
- All seven HTML files were rebuilt from installed local dependencies. Before
  updating the README instructions, every output was byte-identical to the
  starting checkpoint. The six reading HTML files remain unchanged; the README
  now describes the reproducible installation and preserved-asset build.
- All 18 existing source-validation regression tests passed. Source validation
  passed with 10,807 references, 117 expanded chapters and all 183 opening
  paintings. The new README documentation link is included in local-file checks.
- The normal build no longer runs asset regeneration; intentional diagram work
  is a separate command. Existing font/license files are no longer overwritten
  by `make_assets.py`. No manuscript, painting, diagram, font, reviewed source
  record, coverage ledger, historical release report or KJV corpus changed.
- The Playwright CDN download returned HTTP 403 and the system launcher lacked
  an executable. The separately locked Linux browser package installed; actual
  execution reported Chromium **158.0.8127.0**, with Playwright **1.62.1**.
- All seven documents passed fresh-context `file://` tests with network offline
  at desktop 1440×1000 and mobile 390×844. All 517 image placements and five font
  faces per document loaded; there were zero network attempts, failed requests,
  JavaScript exceptions or console errors.
- The four interactive editions passed navigation/search, Scripture ranges and
  errors, chapter selection through Revelation 22, modal content/dismissal,
  register filters/counts, reading-progress reload and JSON export/import.
- The first browser run found long README code/hash overflow on mobile. A
  screen-only wrap/scroll rule fixed it; the final run passed all seven pages.
  Selected desktop/mobile screenshots were visually reviewed, not every scroll
  position. Firefox and Safari were not tested.

Machine evidence with tested HTML/reading-asset hashes is committed in
[`docs/qa/offline-2026-12-04.json`](qa/offline-2026-12-04.json). The reusable check is:

```bash
CHROMIUM_PATH=/path/to/installed/chromium node source/scripts/check_offline.mjs
```

The six-PDF render, PDF visual review and production package are separate,
subsequent checkpoints. No complete fresh PDF distribution is claimed here.

## Next coordinator checkpoint

1. Complete all six PDFs with the locked WeasyPrint environment, using the
   shared inventory and retaining finished artwork/fonts. Check internal and
   cross-file PDF links, page layout, font embedding and representative pages.
2. Integrate and execute shared-inventory packaging with independent private,
   artwork-master, dependency and cache exclusions. Verify the complete staged
   release and all archive checksums; preserve a distinctly named rebuild.
3. Record the render/package source commit, output hashes and exact review scope.
   Migration review/integration and baseline-tag provenance remain separate.
4. Establish the three book pilots only from a recorded integration base.

No private research or new artwork masters were created by checkpoint 3.
Temporary dependency environments and screenshots are reproducible from the
committed locks/scripts. The historical private preservation archive is unchanged.
