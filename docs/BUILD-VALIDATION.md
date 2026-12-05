# Build and validation checkpoints

## Current checkpoint — accepted Numbers 1–4 HTML pilot

**Numbers 1–4 offline HTML review pilot accepted and delivered.** The exact nineteen-file partial reader contains all four frozen manuscripts, four accepted paintings, two accepted SVGs, five bundled fonts/license, local public source notes and **487 unique KJV verses: 188 assigned plus 299 supporting**. The actual desktop (1440 × 1000) and mobile (390 × 844) browser checks passed with networking disabled, no external requests, missing local resources, browser errors or page overflow. Separate named rendered-layout/content and implementation reviews passed. This is Chromium viewport testing, not a Safari/iPhone-device claim.

Additive tooling is published at [`d38cb1cd5a2a70f4a9089702cfab9b67cdf1c30c`](https://github.com/bentlema/bible-study-guide/commit/d38cb1cd5a2a70f4a9089702cfab9b67cdf1c30c), parent `c840acc3ffc82875e8981fc4401b95998cd29e31`, tree `83f8238b0a394b2b2807856063bfb48aacfb3eb8`. The exact delivered ZIP is **5,529,960 bytes**, SHA-256 **`ac289a5c5e5cfdedfa1a1cba667feefadcdb2de9156cb8df93b7f08e6d202de6`**. Its saved version 0 was restored and all nineteen members verified. [Pilot documentation](NUMBERS-PILOT-EDITION.md) and [the scoped QA/delivery record](qa/numbers-01-04-pilot-html.json) distinguish source validation reuse, fresh implementation/layout/browser acceptance, actual published tooling and exact delivery. Final coordinator publication is verified after the containing commit is created; its actual SHA is carried by the next-chat prompt and separate publication receipt, avoiding self-reference.

**Next bounded action:** Evaluate the actual delivered Numbers 1–4 pilot as a separately bounded coordinator review. Inspect its exact saved/extracted reading artifact, consider Mark’s reading feedback if supplied, and record usability/content-presentation findings and the exact scope of one proposed subsequent assignment. Do not begin PDF, another book, chapter 5+, artwork, complete-book integration or release production during that evaluation. A future implementation assignment needs its own explicit ownership and acceptance contract.

Historical review across 432 verses retains 13 resolved findings, ten deferred findings, and zero blocking findings. Numbers NUM-REV-006–011 remain deferred (006 major), Deuteronomy DEU-REV-005/006 and Joshua JOS-REVIEW-005/006 remain minor/deferred. All six distinct private bundles retain one historically saved/restored copy; every second independent durable copy is pending and every fully_preserved flag remains false. The public pilot ZIP and its restored copy close none of those private-copy gaps.

Numbers remains `26bc82b0fc09135e85557f21bd5e6f650559f686`, Deuteronomy `13771f2371a65e302b4430899739d676a854b6c8`, Joshua `a0fb8b249a2bc5c49d1815b0112e6611de164475`. Their source/assets remain isolated. The integrated 1.3.0 edition, canonical register, edition configuration, immutable KJV, completed assets, historical source/review/visual records and frozen rebuild remain unchanged. No PDF, later chapter, other-book production, new artwork, canonical integration or integrated release was made.

Fresh pilot evidence covers isolated assembly/failure behavior, 487 exact displayed KJV verses, actual Chromium desktop/mobile reading, nineteen-file deterministic transport, fresh extraction/relocation and postcheck hashes. The existing full-edition build/offline/release suites were not rerun. Historical Numbers 188/534/zero-issue source validation retains its original scope; the generic pending labels were not edited.

## Historical checkpoint statements below

The following prior records retain their original dates, limits and then-current next actions. The current summary above governs continuation.

## Current pilot readiness decision — 2026-12-05

The [coordinator readiness review](PILOT-READINESS-REVIEW.md) verifies all 61 per-pilot final input identities and all 18 book/main comparisons of the three validation implementations. Existing Numbers 188/534, Deuteronomy 161/430 and Joshua 83/398 verse/reference results remain applicable, with zero historical validation issues. No unchanged suite, image generation, pilot HTML/browser/PDF build or release run was repeated. Generic pending labels remain unchanged; independent review/visual acceptance are separate evidence.

The next [Numbers 1–4 HTML contract](NUMBERS-PILOT-EDITION-CONTRACT.md) assigns additive isolated tooling and a nineteen-file folder/transport ZIP with new offline, layout, membership/hash and relocation checks. No implementation began here. Existing full-edition assembly assumes complete books and remains unchanged. Current Chromium launcher discovery did not establish a runnable browser; its underlying executable is absent. Actual browser execution is a future acceptance gate. See [readiness evidence](qa/pilot-readiness-review-2026-12-05.json).

The following historical checkpoints retain their then-current scopes and scheduling; the current decision above governs continuation.

This record distinguishes checks of the preserved 1.3.0 outputs from a new build.
The historical release result in `source/data/validation-report.json` remains
unchanged in Git. New full-release evidence is recorded separately below;
packaging refreshes release/coverage records only inside its staged payload.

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

Published checkpoint: `dc84cacb4d627c796457eebfbeb0f58d0f42c40d`.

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

No private research or new artwork masters were created by checkpoint 3.
Temporary dependency environments and screenshots are reproducible from the
committed locks/scripts. The historical private preservation archive is unchanged.

## Checkpoint 4 — six-PDF render and release preparation, 2026-12-04

Starting published checkpoint: `dc84cacb4d627c796457eebfbeb0f58d0f42c40d`.
Published rendering/packaging source: `9de1d979154857b741279bcd55511ee9fa8fd272`.
This milestone includes the renderer, print CSS, PDF checker, packaging code,
README render instructions and final QA records. The six PDFs have confirmed saved artifact IDs in
[the delivery record](qa/artifact-delivery-2026-12-04.json). The real archive and
its verification/delivery are the next checkpoint; passing packager tests is
not a claim that a release ZIP exists.

### Rendering and repairs

The supported renderer now uses `release-inventory.mjs`, derived from the shared
edition configuration. WeasyPrint 70.0 uses its `URLFetcher` API; the local
fetcher permits local/data resources, rejects missing or out-of-tree files and
blocks network acquisition. A resource/render error or missing ordinary printed
anchor fails the build. A completed PDF replaces the target only after a
successful write. Four isolated missing-image, missing-font, remote-resource and
out-of-tree-resource probes failed as expected and retained an existing PDF.

The screen-only Scripture reader is intentionally absent in print. Its lookup
links formerly triggered missing-anchor errors; only those unavailable
`#scripture` actions are removed from annotations, retaining printed register
text. Other missing internal targets still fail. Cross-file links become
relative paths instead of referring to the build machine. Five targeted link
tests cover these distinctions. The optional JavaScript browser renderer now
uses local dependencies and shared edition metadata; it remains a legacy
main-volume alternative and was syntax-checked, not used for this PDF release.

Visual review found arbitrary splitting of `Complete` and `unblemished` in
printed tables. A print-only whole-word rule and explicit reading-plan column
widths corrected it. All six final PDFs were rendered again after that change.
The six reading HTML files remained byte-identical; README instructions and
shared screen/print CSS account for the delivery changes.

### Final outputs

| PDF | Pages | Bytes | SHA-256 |
|---|---:|---:|---|
| Bible-Study-Guide.pdf | 1,221 | 108,854,602 | `76f11962068d8e0b430502a245c63e87d40846c783e42090ffbf0b72031d0037` |
| Genesis-Study.pdf | 340 | 30,104,614 | `096d6d93bea9ac949c7935cc4489492a7a71d05b783178d6efb05ef25c228997` |
| Exodus-Study.pdf | 266 | 22,865,692 | `927c7579b6fbec99b3e4115aed1e9318dd2ec9c19f13f37e409512a8858c70cf` |
| Leviticus-Study.pdf | 248 | 16,288,068 | `e56ae9ff1eb32c45b23a945b4f4d0d7c051722264df83274a0ca13bb652b7690` |
| Leviticus-Visual-Atlas.pdf | 21 | 763,455 | `e4ecc101bddfa0f0fd08ee9251fd17febd20931f9a4e3c6824eb7f5957b5a23a` |
| KJV-Prophecy-Passages.pdf | 501 | 2,441,646 | `33c57d7462737e47d499d6df0106920ef3d657b13874db59e57b5e94e3ec6806` |

All 2,597 pages open in both PyMuPDF 1.26.6 and pypdf 6.21.4, use Letter page
dimensions and have embedded fonts. The complete-page checks found no near-blank
pages, replacement/NUL characters or text outside physical page bounds. All
5,943 expected source headings were found; body chapter destinations are checked
separately from contents entries. All 1,067 internal links and 17 relative file
links passed. The 1,158 external web links were counted, not fetched.

Forty selected final pages were visually inspected across all six PDFs, including
opening artwork, chapter bodies, dense prose, charts, corrected tables and final
pages. Exact page numbers and file hashes are in the visual review record.
All 66 `Complete` cells in each of the four reading-plan tables retain whole
words; Leviticus page 18 also retains both `unblemished` occurrences. Two nominal
content-margin warnings (main page 25 / Genesis page 24, the same long index
title) were visually inspected: the text remains inside the physical page and
is not clipped. Atlas and companion final hashes equal their initial renders,
so their earlier inspected images apply to the identical final bytes.

Machine checks cannot prove every page or table cell looks correct, every glyph
is painted correctly, or that source teaching is accurate. Forty selected pages
are not exhaustive visual reading of 2,597 pages. Tags are present, but no
accessibility-conformance certification is claimed. Editorial comparisons in
STATUS.md remain pending.

### Browser, source and packaging checks

Final offline checks passed all seven documents again in actual Chromium
158.0.8127.0 / Playwright 1.62.1 at 1440×1000 and 390×844: 517 image placements,
five font faces per document, zero network attempts/failed resources/JavaScript
errors, and all navigation/lookup/filter/progress/import/export interactions.
The final README mobile image was inspected. Firefox/Safari remain untested.

Strict release validation passed with all six real PDFs: 10,807 references,
117 expanded chapters / 3,605 mapped and reviewed verses, 183 opening paintings,
609 local file links, 3,576 fragment links and five CSS asset links. The two added
README documentation links explain the file-count increase from checkpoint 2.
The validator's `release_ready: true` describes structural checks; PDF/browser
review and editorial completion are distinct evidence.

All 18 Node source probes and 27 Python tests pass (13 packaging boundaries,
nine PDF QA failure cases and five renderer link cases). Packaging now stages
indexed public source plus configured outputs, independently excludes private
research, masters, dependencies and caches, validates in staging, records source
provenance/output hashes and verifies exact ZIP membership, CRCs and all SHA-256
entries. No-clobber creation, extracted-ZIP membership and repeatable archives
are covered by synthetic tests. See [RELEASE-PACKAGING.md](RELEASE-PACKAGING.md).

The 543 protected manuscript/source-data/artwork/font/diagram files checked
against the task's starting checkpoint remain byte-identical. The six reading
HTML documents, historical validation/coverage records and manifest are also
unchanged. KJV checksum remains
`ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5`.
No new teacher research or artwork was created; the private archive was neither
retrieved nor modified.

### Evidence and reproduction

- [Render report and input hashes](qa/pdf-render-2026-12-04.json)
- [Complete-page PDF machine checks](qa/pdf-2026-12-04.json)
- [Exact visual sample and table regression scope](qa/pdf-visual-review-2026-12-04.json)
- [Final offline report and input hashes](qa/offline-release-2026-12-04.json)
- [Strict structural release result](qa/structural-release-2026-12-04.json)

Run from the root after the locked installation (activate `.venv` first):

```bash
python source/scripts/render_pdf.py --all --report /tmp/bible-pdf-render.json
python source/scripts/check_pdfs.py --report /tmp/bible-pdf-qa.json --samples /tmp/bible-pdf-samples
CHROMIUM_PATH=/path/to/installed/chromium node source/scripts/check_offline.mjs --report-dir /tmp/bible-offline-qa
node source/scripts/validate.mjs --release --report-dir /tmp/bible-release-validation
python -m unittest discover -s source/scripts/tests -p 'test_*.py' -v
node --test source/scripts/tests/validate-source.test.mjs
```

The six final pairs were actually rendered in separate invocations through the
same renderer; `--all` runs the configured pairs sequentially. Page images are
temporary reproducible inspection aids, not new artistic source dependencies.
Commit/push the verified source before packaging so the archive can identify a
published source revision.

## Checkpoint 5 — real package, extracted verification and delivery, 2026-12-04

Archive source: clean published commit
`9de1d979154857b741279bcd55511ee9fa8fd272`, tree
`63f3c0ab5059e343cef918657a97d353f464edd7`.

| Item | Verified result |
|---|---|
| Archive | `Bible-Study-Guide-1.3.0-rebuild-2026-12-04.zip` |
| Size | 292,022,482 bytes (313,260,885 uncompressed) |
| Membership | 628 files: 620 indexed source files, six PDFs, provenance and checksum manifests |
| SHA-256 | `279b4829b4152bf74f20f9888222ae44b87b1e2f3d4498a8cfd4e3493097728d` |
| Checksum manifest | All 627 payload entries verified in the ZIP and after extraction |
| ZIP structure | Exact membership, no duplicates/unsafe paths/symlinks, CRCs passed |
| Exclusions | No private research, masters, downloaded source PDFs, installed dependencies or caches |
| Source identity | Exact commit/tree; `source_revision_verified: true`; all source-difference flags false |
| Output identity | All 13 configured HTML/PDF hashes and the immutable KJV match |
| Repeated real packaging | Second ZIP byte-identical by SHA-256 and direct byte-stream comparison |
| Extracted strict validation | PASS; all six PDFs; 10,807 references; no errors or omitted PDFs |
| Extracted offline interaction | All seven documents and four interactive readers passed |
| Post-validation/browser integrity | All 627 extracted payload checksums still match |
| Delivery | ZIP and all six PDFs saved successfully; confirmed artifact IDs recorded |

Independent archive review checked the actual payload against Git membership,
the shared inventory and exclusion rules. Of the 620 source members, 617 were
compared directly with Git blob identities. Both coverage ledgers are also
unchanged; only the release validation report is refreshed in the staged ZIP,
as the provenance record documents. No tracked source report was overwritten.
No private historical archive was accessed or modified.

The second package used the same source, PDFs, Python/zlib environment, sorted
membership, regular `0644` permissions and edition-date timestamps. This is
observed repeatability of the complete real ZIP in the recorded environment,
not a promise of identical PDF rendering across different operating systems.

The extracted browser check used the main checkout's installed Playwright via
`NODE_PATH`, with the target root set to the separately extracted edition.
Development dependencies, browser binaries, reports and screenshots stayed
outside the payload. Actual Chromium 158.0.8127.0 / Playwright 1.62.1 again
loaded all 517 images and five font faces per document, with zero network,
resource, JavaScript or console failures at both recorded viewport sizes.
The extracted README's mobile commands were visually spot-checked; this adds no
claim of exhaustive visual review. All payload checksums were verified again
after browser execution.

The ZIP is deliberately frozen at the clean source checkpoint above. This later
documentation commit records completed verification and delivery; those later
records are not retroactively part of that ZIP. `SHA256SUMS.txt` covers payload
files, not itself or the enclosing archive. Keep the archive's own checksum in
these external records to avoid a circular checksum dependency.

Evidence:

- [Independent archive/extraction/repeatability results](qa/package-2026-12-04.json)
- [Relocated offline-browser results](qa/offline-extracted-2026-12-04.json)
- [Confirmed output hashes and saved artifact references](qa/artifact-delivery-2026-12-04.json)

The ZIP includes the complete editable public source, seven offline HTML files,
six PDFs, finished paintings/diagrams/fonts, notices and build locks. It does not
replace the separate historical private research/masters preservation snapshot.
No new private research or original artwork was produced in this milestone.

## Checkpoint 6 — migration integration and baseline provenance, 2026-12-04

Reviewed migration head: `fc485cb97771868731d108150aee085178c0468a`.
PR #1 merged into main at `2d580dc1f0c2f819d7e196d1d40e283d6363155e`, with parents
`7e3ff89bea71abc5f227aa39898169e9be7b6197` and the reviewed migration head.
Its tree `fa68f7314cfdda13d723013be5b2b8ed0a0110d2` is identical to the reviewed
head. No newer branch changes were discarded and no required review/CI gate
was bypassed. Coordinator and separate implementation/provenance reviews found
no concrete integration blocker.

Fresh checks on the retrieved source, with Node 24.22.3 and Python 3.12.16:

```bash
node source/scripts/validate.mjs --source --report-dir /tmp/bible-integration-source
PYTHONDONTWRITEBYTECODE=1 python -m unittest discover -s source/scripts/tests -p 'test_package_release.py' -v
git diff --check 56433c805834a151bf970dae9e9d2596bd91df5a fc485cb97771868731d108150aee085178c0468a
git diff --exit-code fc485cb97771868731d108150aee085178c0468a 2d580dc1f0c2f819d7e196d1d40e283d6363155e
```

The source report was actually written to a task-local directory outside the
checkout; `/tmp/bible-integration-source` is the equivalent reproducible path.
Source validation passed with 10,807 references, all 117 chapters / 3,605 mapped
and initially reviewed verses, 183 paintings, 609 file links, 3,576 fragments
and five CSS URLs. Source mode remains `release_ready: false`. All 13 packaging
tests passed again; both diff checks passed. Historical source reports stayed
unchanged.

Git-object comparisons confirmed all 580 original paths remain present, with
564 byte/mode-identical. All original manuscripts, source data/reviews, finished
visual/font assets and immutable KJV bytes are unchanged. Seven HTML hashes and
four recorded reading-asset hashes match the final offline report. PDF
hashes/sizes/page counts agree across rendering, machine-QA and delivery records;
package and delivery source/tree/archive identities also agree.

These checks justify reusing checkpoints 3–5. No fresh PDF render, browser suite,
archive extraction or repackaging was performed in this integration checkpoint.
No private historical bundle was accessed or new teacher content reviewed.

Published lightweight tags `v1.3.0` and `v1.3.0-rebuild-2026-12-04` identify the
original import `56433c8` and frozen rebuild source `9de1d97` respectively.
Remote commit targets and the published GitHub provenance records were verified.
Their automatic Git source downloads are separate from the checked full
distribution archive. See [BASELINE-PROVENANCE.md](BASELINE-PROVENANCE.md) and
[integration evidence](qa/integration-2026-12-04.json).

## Checkpoint 7 — explicit pilot validation and edition isolation, 2026-12-04

Task baseline: live `main` at `b4778c0d1ba9b0c906697cc5321ade9ace6b03b9`.
No task PR was open at inspection. Existing older worktrees were inspected and
preserved; their relevant local changes already matched published main.

The dedicated `validate-pilot.mjs` command checks an explicitly selected book
and chapter range without adding partial books to the edition configuration.
It verifies the original KJV bytes and the derived verse data, then reuses the
existing Scripture resolver. It checks assigned filenames/titles, manuscript
sections, exact-once reading maps and initial audit declarations, reference
bounds, reviewed-source fields/IDs, register proposals, and artwork/diagram
fragment contracts. Reports identify checked input hashes and stay outside
historical reports/coverage ledgers. A structural PASS always remains
`pilot-draft`, `complete_book: false`, and `release_ready: false`.

The builder previously discovered every research/prophecy fragment, including
unregistered pilot ranges. `edition-fragments.mjs` now excludes canonical
book/range fragments until their complete book is explicitly integrated. Broad
survey segments and historical registered-book inputs preserve their behavior
and order. No edition count, manuscript, finished asset or historical report
was changed to make the new checks pass.

| Verification | Observed result |
|---|---|
| Independent pilot validator tests | 25 behavioral groups passed; all three initial scopes, later range, long-book width and meaningful failure cases |
| Build isolation | 2 tests passed; real baseline and pilot-populated rebuilds byte-identical across all 24 inspected output/protected-data files |
| Existing source regression tests | 18 passed |
| Existing edition source validation | PASS; 10,807 references, 117 chapter studies, 3,605 mapped/reviewed verses, 183 paintings; release readiness remains false |
| Actual untouched pilot inputs | All three FAIL as expected for missing manuscripts/fragments; expected canonical totals 188/161/83, zero mapped/audited verses |
| Independent review | No remaining concrete tooling blocker; exact implementation hash in machine evidence |

Failure cases include missing or malformed fragments, filename aliases, wrong
titles, map gaps/overlaps and compound duplicates, audit duplicates including
records concealed under another range filename, invalid Scripture bounds,
inconsistent KJV provenance, unknown source IDs, unjustified empty proposals,
false artwork-completion claims, review records including planned/unknown art,
and direct/symlink report-path writes into protected source. Valid controls
retain genuinely unrelated later-range audits and legitimate partial artwork
review records. Synthetic fixtures were never published as chapter content.

The documentation [PILOT-VALIDATION.md](PILOT-VALIDATION.md) defines exact worker
commands and fragment fields. Machine evidence is recorded separately in
[qa/pilot-tooling-2026-12-04.json](qa/pilot-tooling-2026-12-04.json), including
script/input identities, source preservation and actual empty-pilot failures.

This checkpoint creates no manuscript, artwork, teacher comparison, independent
editorial acceptance, private master bundle, PDF or release ZIP. The existing
PDF/offline/archive evidence is reused because protected reading inputs and
output are unchanged; no rerender, browser run or repackaging was needed.

## Checkpoint 8 — isolated pilot launch, 2026-12-04

Tooling source `2234e00ec48c9dd77e051ad3bc826fce22748272` was published and
merged through PR #2 at `954519ecdcd92d25eb2121eedff5fa07a17d6e98`. Both remote
source and merge trees equal the tested tree
`8ee76b8c71eb378f1a9c940140baca7bad9fe9b9`.

The three pilot branches were absent at the fresh pre-launch inspection. Each
was then published from that reviewed main descendant, given its own worktree,
and checked for local/remote HEAD equality and clean state. Three actual workers
read the current contracts and existing overviews, independently checked the
188/161/83 canonical totals and immutable hash, and ran stdout-only missing-draft
checks. Each correctly returned FAIL, zero mapped/audited verses and false
book/release readiness; no source/report file changed.

Actual owner IDs, exact worktree/source paths, creation/start SHAs, acceptance
commands and bounded next actions are in the book handoffs and
[qa/pilot-launch-2026-12-04.json](qa/pilot-launch-2026-12-04.json). Read-only worker
acknowledgments are complete; manuscripts and independent editorial review have
not begun. This documentation-only launch preserves the tooling code and all
existing edition inputs; no repeated PDF/browser/archive check was needed.

## Checkpoint 9 — first isolated chapter drafts, 2026-12-04

All three drafts began at inspected published launch checkpoint
`b95c1a6fd75c8ba461b06b26a108d60211a8baae`. Successor ownership was recorded
before independent edits; the existing three clean worktrees were reused.

| Book | Published branch | Published draft checkpoint | Verses |
|---|---|---|---:|
| Numbers | `book/04-numbers` | [`2517f233748c87eeb9a2ca908419875eb5d269bb`](https://github.com/bentlema/bible-study-guide/commit/2517f233748c87eeb9a2ca908419875eb5d269bb) | 188 |
| Deuteronomy | `book/05-deuteronomy` | [`ea8c3065a2d0a72ff936414ea97db2086a57c382`](https://github.com/bentlema/bible-study-guide/commit/ea8c3065a2d0a72ff936414ea97db2086a57c382) | 161 |
| Joshua | `book/06-joshua` | [`5cc7db974e84d3ef628826316a72977967e1aba5`](https://github.com/bentlema/bible-study-guide/commit/5cc7db974e84d3ef628826316a72977967e1aba5) | 83 |

| Explicit range check | Expected / mapped / initially audited verses | Reference strings | Issues |
|---|---:|---:|---:|
| Numbers 1–4 | 188 / 188 / 188 | 523 | 0 |
| Deuteronomy 1–4 | 161 / 161 / 161 | 429 | 0 |
| Joshua 1–4 | 83 / 83 / 83 | 398 | 0 |

Reports stayed outside the repositories. Their exact file hashes and checked
input identities are retained in [first-draft evidence](qa/pilot-drafts-2026-12-04.json).
All input hashes matched the published trees. Each command retains
`validation_mode: pilot-draft`, `complete_book: false`, and `release_ready: false`.
The ordinary full-edition validator was not used as a substitute.

The work comprises twelve substantive manuscripts, 72 classified initial audit
findings, 11 accurately scoped local source records, 17 register proposals,
twelve planned paintings and four planned diagrams. It includes no new teacher
comparison or generated asset. Limited coordinator manuscript inspection and a
separate structural/preservation check are recorded without claiming the next
independent editorial milestone.

Connected GitHub operations created each commit from exactly the tested tree,
then advanced the existing branch with the expected prior head and no force.
The commits were fetched; each local branch was fast-forwarded only after
verifying ancestry, tree/index equality and no unstaged changes. All three
book worktrees were clean and matched their remote heads after publication.

Each book changes exactly its ten owned paths: nine new manuscript/data files
and its handoff. The other 631 baseline paths remain unchanged. Existing source,
finished assets, immutable KJV, configuration, canonical register IDs, generated
output, historical QA and older dirty worktrees are preserved. The verified
25 pilot groups, 18 source regressions and two isolation tests were not repeated
because their code and existing edition inputs were unchanged. Earlier
browser/PDF/archive evidence is reused; no release was rebuilt.

## Checkpoint 10 — independent pilot editorial reviews, 2026-12-04

Coordinator baseline: live main `d2636bdcbcf59dac36cfda5d04237b04597222a3`.
All three live book starts matched the first-draft checkpoints above; no PR was
open. Fresh isolated review worktrees preserved older local changes and missing
historical worktree registrations. Actual reviewers differed from the authors
and recorded ownership, starts and exact paths before corrections.

| Book | Published branch | Published reviewed checkpoint | Resolved / deferred |
|---|---|---|---:|
| Numbers | `book/04-numbers` | [`7a2c94b1e6a283eee390b2faea5bc377c37c6baf`](https://github.com/bentlema/bible-study-guide/commit/7a2c94b1e6a283eee390b2faea5bc377c37c6baf) | 5 / 6 |
| Deuteronomy | `book/05-deuteronomy` | [`c7b2d8335dc837dfba27bc617a2217b57e1feb24`](https://github.com/bentlema/bible-study-guide/commit/c7b2d8335dc837dfba27bc617a2217b57e1feb24) | 4 / 2 |
| Joshua | `book/06-joshua` | [`c1fb0bbf03ac0bc816afce50332bc98be47ef970`](https://github.com/bentlema/bible-study-guide/commit/c1fb0bbf03ac0bc816afce50332bc98be47ef970) | 4 / 2 |

| Explicit range validation | Expected / mapped / audited | Reference strings | Issues |
|---|---:|---:|---:|
| Numbers 1–4 | 188 / 188 / 188 | 531 | 0 |
| Deuteronomy 1–4 | 161 / 161 / 161 | 430 | 0 |
| Joshua 1–4 | 83 / 83 / 83 | 398 | 0 |

The separate review records document complete assigned editorial reading and
plan review. Thirteen findings were resolved; ten remain deferred, including
major NUM-REV-006. No blocking finding was recorded. This is independent agent
review, not human theological certification or a complete teacher comparison.

A separate evidence reviewer checked all 65 pre-correction identities and all
42 final validator input hashes, exact owned paths and preserved source/assets.
The original/final citation inventory exposed two broad chapter-context gaps;
the actual Numbers and Joshua reviewers read the remaining Genesis 49 and
Hebrews 13 verses, updated their evidence and reran only their affected range
validation. The final inventories cover all scanned cited passages. Actual
reading scope remains the responsibility of the named editorial reviewers.

The existing validator does not inspect these extra editorial JSON records. Its
fixed independent-review pending label and structural scope were preserved; no
code was changed to make it certify interpretation. Review contracts, findings,
source scopes and checked identities were inspected separately. Exact executed
commands, external report hashes and final inputs appear in
[review evidence](qa/pilot-review-2026-12-04.json) and the book records.

Publication used exact-tree GitHub operations, expected prior heads and no force.
Fetched commits match the tested trees; clean recreated local review branches
were advanced by verified expected-old-SHA fast-forwards. Historical local book
branches/worktree registrations were left untouched. No partial book was merged
or registered in the edition; all existing shared reading inputs and outputs,
canonical IDs, finished assets, original KJV, QA history and frozen tags remain
unchanged. No browser/PDF/archive rerun was needed or claimed.

## Checkpoint 11 — Numbers initial official-source comparison, 2026-12-04

Live coordination began at `c25d53e085a1cb465805452925093fce971c1dd3`; live Numbers began at `7a2c94b1e6a283eee390b2faea5bc377c37c6baf`. PR discovery found no open PR. Actual successor `/root` recorded exact ownership before edits in freshly isolated worktrees, preserving all available older worktrees, preexisting dirty changes and missing registrations.

Published Numbers commit: [`5b49a18f680658a2082c7ce98318732f427e5160`](https://github.com/bentlema/bible-study-guide/commit/5b49a18f680658a2082c7ce98318732f427e5160); tree `87c40432245201ad49fa50b8bd960e690d24af88`. Eight owned paths changed. Manuscript edits are confined to Source notes; all four exposition bodies and the historical independent review are byte-identical to the inspected start. Two research records were appended and current audit comparison metadata added with prior author scope preserved. The new comparison record was separately accepted against its established evidence contract.

| Executed check | Result |
|---|---|
| Explicit `validate-pilot.mjs --book Numbers --chapters 1-4` | PASS; 188 expected/mapped/audited verses, 534 reference strings, zero issues |
| Final report | `pilot-numbers-1-4.json`, SHA-256 `08e1a819bbba538b84950b50b756dace8fc022a9e49e666e50934edccbadf570`; report outside repository |
| Final input identity review | All 14 checked inputs and 3 implementation identities match; no checked input changed after this run |
| Separate comparison review | Actual reviewer `/root/comparison_evidence_review`; two reviewed content sources, seven access-only entries, five comparisons, six retained deferred findings; accurate source locators, caption/image limits and private/public boundary |
| Private bundle verification | Saved version restored; 229,048 ZIP bytes, exact 37 members, all 34 payload files and 36 checksum entries verified |
| Remaining preservation requirement | One independently durable copy verified; two required; `fully_preserved: false` |

The selected Breaker captions cover 11:41–14:57; the selected Missler article covers “The Camp of Israel,” HTML text paragraphs 1–5 and the bigcamp static image. No audio/video, complete chapter/session or full-series comparison occurred. Missler Sessions 1–2 instructional media and handbook contents remain unaccessed; their official listings/access pages were inspected. Five vidIQ receipts report 25 credits total; no budget/balance is inferred. All six Numbers findings remain deferred, including major NUM-REV-006.

The comparison JSON and handoff are not pilot-validator inputs. Separate source attribution/contract/preservation review establishes this bounded acceptance, without certifying interpretation. Publication used an exactly matching GitHub tree and expected prior head with no force; fetched remote parent/tree and clean local state were verified. Other book branches, existing edition inputs, shared implementation, immutable KJV, finished assets, canonical IDs, tags and frozen archives are unchanged. Previous source/browser/PDF/archive results were reused only for their unchanged historical scope; no rendering or release check was newly claimed.

Evidence: [Numbers source-comparison checkpoint](qa/numbers-teacher-comparison-2026-12-04.json), [book record](https://github.com/bentlema/bible-study-guide/blob/5b49a18f680658a2082c7ce98318732f427e5160/source/data/comparison-numbers-01-04.json), and [Numbers handoff](handoffs/04-numbers.md).

## Checkpoint 12 — Deuteronomy initial official-source comparison, 2026-12-05

This entry records the already published Deuteronomy checkpoint `811a67ea0af78399434df9b20944bf410816e4c7`, tree `bc45eb8b213f49c52eb84c3cb443036bb5422fc9`, from [existing evidence](qa/deuteronomy-teacher-comparison-2026-12-05.json). No Deuteronomy check was rerun in the Joshua task. Its fresh-at-that-checkpoint validation passed 161 verses / 429 reference strings / zero issues; separate evidence, coordinator and continuity reviews passed 38, 30 and 19 checks respectively. Selected coverage is three teaching sources and six comparisons, with both findings deferred and no substantive exposition change. Its private bundle has one saved/exact-version-restored copy, 43 members and 40 payload files; the second independent copy remains pending. Historical raw evidence is unchanged.

## Checkpoint 13 — Joshua initial official-source comparison, 2026-12-05

Current coordinator start: `91dc996f2460d11348bf7cadc4a9c29cfffcf5fa`; actual book start: `c1fb0bbf03ac0bc816afce50332bc98be47ef970`. Published Joshua: [ac5e0f417804639c94a287b6aad365c18f0657b8](https://github.com/bentlema/bible-study-guide/commit/ac5e0f417804639c94a287b6aad365c18f0657b8), tree `06c83273ace4d2af15b5787f44d936faf7703f5a`. Remote parent/ref/tree match the accepted tree. Only the eight recorded book paths changed; all manuscript exposition and historical independent-review bytes remain unchanged. The three source records, dated audit metadata, Source notes and new comparison record preserve actual selected scope and both deferred findings.

| Executed check | Actual result |
|---|---|
| Required explicit Joshua 1–4 validation | PASS; 83 expected/mapped/audited verses, 398 reference strings, zero issues |
| Fresh report identity | `pilot-joshua-1-4.json`, SHA-256 `871bf005778594be350bfc485d1c7d4c75e4a4c2292e281d0276f6c07a02f5f6` |
| Continued applicability | All 14 checked inputs and 3 implementation identities match; later acceptance/handoff edits are outside those inputs |
| Separate evidence review | 64 checks passed: 38 source/continuity, 20 actual save/restore and 6 final diff/status; 7 mechanical confirmation checks passed |
| Source coverage | 13 inventory entries: 3 selected teaching sources and 10 discovery/access-only; 5 comparisons; no complete chapter/session/series or audiovisual review |
| Actual vidIQ receipts | 3 searches + 1 caption retrieval; 20 explicitly reported credits, no budget/balance inferred |
| Private save and exact-version restore | 541,470 bytes, SHA-256 `00f9e300b0e344696482fc8bded8b3b7f736fda6023bdfd54908cdf6c0fb82d8`; all 52 members, 49 payloads / 2,196,655 bytes and 51 checksum entries verified |
| Preservation limit | One independent durable copy verified, two required; `fully_preserved: false` |

The pilot validator does not read the added comparison record or certify interpretation; separate actual evidence establishes acceptance. The complete sanitized review is in the book comparison record; [coordinator evidence](qa/joshua-teacher-comparison-2026-12-05.json) records publication and continuity. Historical Numbers/Deuteronomy QA, immutable KJV, shared implementation, edition inputs, canonical IDs, completed assets and archives remain unchanged. No prior full-edition/browser/PDF/archive suite was repeated because those inputs did not change.

## Checkpoint 14 — Numbers 1–4 visual production and independent review, 2026-12-05

Content started at inspected live `book/04-numbers` commit `5b49a18f680658a2082c7ce98318732f427e5160`; coordination started at main `f2c4372310c55b9e70b870ef9e7ba611345456b7`. Fresh worktrees preserved all 20 older registrations and the four preexisting changed files. Exact ownership and acceptance were recorded before edits. Numbers visual publication reference: `26bc82b0fc09135e85557f21bd5e6f650559f686`. Read [current QA evidence](qa/numbers-visuals-2026-12-05.json) for actual parent/tree/ref verification and input identities.

The four final Numbers reader JPEGs and two rendered deterministic SVGs were actually inspected and accepted by separate reviewer `/root/visual_reviewer`. Painting production used eight actual image-tool calls: four new images and four edits. The images preserve the bounded census-preparation, non-proportional camp, redemption-silver and fully covered ark scenes; their exact generation, corrections, final hashes and master identities are recorded in the book fragments and private bundle. All original manuscript, historical independent-review and selected-source-comparison bytes remain unchanged. The later visual evidence supersedes those manuscripts' historical source-task pending-art notes without changing the manuscripts.

The coordinator explicitly owned the new `source/scripts/generate-numbers-01-04-visuals.mjs` before delegating it. Its separate review passed **17 checks**. It requires an explicit output directory, writes only the two assigned SVGs, uses no external SVG resources and does not register a partial book. Actual repeat generation was byte-identical. Inkscape PNG rendering and visual inspection checked the textual relationships, exact arithmetic, separate departure notices, qualifications, readable labels and clipping. Initial producer layout findings were corrected before final review. Local Chromium could not launch because its wrapper/configured binary was missing; no Chromium or offline chapter-edition rendering is claimed.

Explicit changed-input pilot validation: **PASS: 188 expected/mapped/audited verses, 534 reference strings, 21 checked input identities and zero issues**; exit 0 from the explicit Numbers 1–4 command, raw report SHA-256 `84d6ba3b65a3bad95a64e82297e12e9d832aaa443451c6b7ec67afc3ff9bf378`. Preserve the raw report's generic pending labels. Separate actual visual acceptance is recorded in `source/data/artwork-validation-numbers-01-04.json` and both diagram `review` objects; the pilot validator cannot certify visual content or private backups. All six Numbers findings remain deferred, including major NUM-REV-006. No full-edition, PDF, archive rebuild or later-chapter validation is substituted for this bounded check.

New private bundle `BSG-NUM-01-04-VISUALS-2026-12-05`, filename `Bible-Study-Guide-Numbers-01-04-private-visuals-2026-12-05.zip`: **one retained private copy saved and its exact backing file/version restored and verified**; **34,376,963 bytes**, SHA-256 `9daadfbc871da67908cd960d5e19ff46a08b6dd88ed26f6c90a5fdde937fb274`; **38 ZIP members**, **35 payload files / 35,032,781 bytes**, **37 checksum entries**, and all 38 extracted members verified. A second independent durable copy remains pending; `fully_preserved: false`. The three existing source bundles retain their separate one-copy gaps. Immutable KJV, canonical IDs P0674/P0687/P0688, registered edition inputs/outputs and frozen archives/tags remain unchanged.

## Checkpoint 15 — Deuteronomy 1–4 visual production and independent review, 2026-12-05

Published book checkpoint: [`13771f2371a65e302b4430899739d676a854b6c8`](https://github.com/bentlema/bible-study-guide/commit/13771f2371a65e302b4430899739d676a854b6c8), parent `811a67ea0af78399434df9b20944bf410816e4c7`, tree `94095f505361802cfff95a197ca8ca3e3e4bef12`. The connected GitHub Git-data API published the exact reviewed tree with an expected-head check and no force after ordinary HTTPS push lacked credentials. The fetched remote commit/parent/tree and live branch matched. Local reviewed sibling `af52c864e17ac028819681ef93e07c2292306c1c` is retained; the current published Deuteronomy worktree is clean. Read [the actual visual QA](qa/deuteronomy-visuals-2026-12-05.json) and [the current book handoff](handoffs/05-deuteronomy.md).

Four final reader JPEGs and the **one** deterministic `deuteronomy-01-04-covenant-journey.svg` were actually inspected and accepted by separately named reviewer `/root/visual_reviewer`. The reviewer read 161 assigned and 71 supporting KJV verses, **232 unique verses**. There were **zero new independent visual/textual defects**. Three diagram producer corrections and one generator guard correction were resolved separately; they do not change the historical 13 resolved / ten deferred / zero blocking findings across 432 assigned verses. Both Deuteronomy findings remain minor/deferred, all six Numbers findings remain deferred including major NUM-REV-006, and both Joshua findings remain minor/deferred.

Production used **four actual built-in image-generation calls, zero edits**. All four original PNG masters are retained privately; the JPEGs are 1672 × 941 RGB encodings without resizing, cropping or retouching. The precise SVG is a textual sequence, with eleven days Horeb–Kadesh, thirty-eight years Kadesh–Zered and the wider forty-year summary visibly distinct. Protected possessions, conquest, eastern allotments and duty to help the brethren remain clear. The separate prospective covenant panel retains wholehearted seeking, turning/obedience, mercy and the sworn oath. The Pisgah painting visualizes the command in 3:23–28, not an execution narrated there. Scene/caption/alt-text limits are preserved.

Explicit validation: **PASS: 161 expected/mapped/audited verses, 430 reference strings, 20 checked input identities and zero issues**; exit 0. Raw report SHA-256 `07d8031fdee23028752f45ff5426ba64c5bed99042329333d6f6d24031cd562b`. The prior 429-reference source checkpoint is unchanged; the new visual fragment adds a supporting Numbers 20:14–21 reference. All 20 final input and three implementation identities match. The validator's generic pending labels remain unchanged; actual acceptance is documented in the book artwork-validation record and diagram review object. Inkscape 1.4 rendered the standalone SVG; **no offline chapter-edition, browser, PDF or release rendering was performed**. Generator review passed **13 checks**, book-input evidence review **25**, and book publication/preservation review **20**, all with zero failures. No new teacher-source access or vidIQ call occurred; no image model identity, cost or credit consumption was reported or inferred.

New separate bundle **BSG-DEU-01-04-VISUALS-2026-12-05**, filename `Bible-Study-Guide-Deuteronomy-01-04-private-visuals-2026-12-05.zip`: **15,368,432 bytes**, SHA-256 `ce5b0c0d7c9f60025f319bf8dfa0be3e8137b6de963acbea342e235d56d7fd3c`; **28 ZIP members**, **25 payload files / 15,804,344 bytes**, **27 checksum-list entries**, and all **28 extracted members** verified from the exact saved backing file/version. One independently durable copy is saved/restored; a second remains pending and **`fully_preserved: false`**. Manifest SHA-256 `31f39504a55f0d30cce14ee37e7adb35e27c8885cc5deac18346410cea364350`. One frozen manifest original-path field describes hashed implementation inputs rather than the generated identity record's originating path; the later preservation supplement supplies `private-deuteronomy-visuals/validation/implementation-identities.json` for archive member `validation/implementation-identities.json`. The immutable ZIP and payload hashes are unchanged. The four earlier bundles were not retrieved or modified; **all five bundles retain separate second-copy gaps**.

All four entire Deuteronomy manuscripts, its historical review/comparison and unowned book files remain unchanged. Their earlier source-task pending-art notes remain historical. The new book branch remains intentionally unmerged into main. Partial books stay outside edition configuration, canonical aggregates and shared generated outputs. P0674/P0687/P0688, immutable KJV, completed assets/fonts, historical evidence/tags/archives and the frozen rebuild are preserved.

The next separately bounded assignment is **Joshua 1–4 visual production and independent visual review**, under [the current contract](PILOT-TEACHER-COMPARISON.md#next-separately-bounded-assignment-joshua-14-visuals). Newly supplied authorized missing teacher evidence takes canonical priority for a bounded Numbers, then Deuteronomy, then Joshua follow-up. This milestone stops at Deuteronomy; no Joshua assets, later chapters, offline pilot editions, full-book integration or release were begun.

## Next coordinator checkpoint

Follow [the current Joshua continuation contract](PILOT-TEACHER-COMPARISON.md#next-separately-bounded-assignment-joshua-14-visuals). Inspect live state and actual plans, record ownership and acceptance, then produce and independently review Joshua 1–4 only. Newly supplied authorized missing teacher evidence takes bounded canonical priority. Preserve all five private-bundle gaps and all ten deferred findings. This Deuteronomy milestone began no Joshua visual production, later chapter, offline pilot edition, integration or release. Automatically provide the next-chat prompt after publication.


## Joshua 1–4 visual production and review checkpoint — 2026-12-05

Published book checkpoint: [`a0fb8b249a2bc5c49d1815b0112e6611de164475`](https://github.com/bentlema/bible-study-guide/commit/a0fb8b249a2bc5c49d1815b0112e6611de164475), parent `ac5e0f417804639c94a287b6aad365c18f0657b8`, tree `434c32dc89d8875411b06d4e08d03445ddbae9eb`. The exact reviewed tree was published through connected GitHub Git-data with the expected prior head and no force after ordinary HTTPS lacked credentials. The live ref, fetched commit/parent/tree and all nine blobs match. Local reviewed sibling `06bd4ed1309c1d9478e6c7c647e7fedcffdfa2e8` is retained; the current published Joshua worktree is clean. Read [actual Joshua visual QA](qa/joshua-visuals-2026-12-05.json) and [the book handoff](handoffs/06-joshua.md).

Four final **1672 × 941 JPEGs** and the **one** deterministic Jordan/memorial SVG were actually inspected and accepted by `/root/visual_reviewer`. The reviewer read all four complete manuscripts and **83 assigned plus 89 supporting KJV verses, 172 unique**. The final Gilgal painting contains **exactly twelve independently counted stones**, three rows of four. One new minor visual finding, JOS-VIS-001, was resolved by reducing the initial boulders to manageable shoulder-carry scale, followed by actual reinspection. One producer diagram layout finding and one private provenance clarification were resolved separately. Historical totals remain **13 resolved / ten deferred / zero blocking across 432 assigned verses**; major NUM-REV-006 and all six Numbers, two Deuteronomy and two Joshua findings remain deferred.

Actual production: **four new image generations plus one targeted edit**, five image-tool calls. Four selected and one superseded original PNGs are privately preserved. No model identity, cost, credit consumption, budget or balance was reported or inferred; **zero vidIQ calls** and no new teacher-source access. Diagram production recorded three generator invocations and three Inkscape exports; the separate generator probes retain their own scope. The accepted diagram visibly treats panel order as a selected-reading aid and chapter 4 as repetition/expansion of one crossing; a distinct unconnected inset preserves the twelve Jordan stones in 4:9 separately from those carried to Gilgal in 4:8,20, without an invented divine command or chronology.

Explicit Joshua validation passed: **83 expected/mapped/audited verses, 398 reference strings, 20 checked identities, zero issues**, exit 0; raw report SHA-256 `02b5ea49000794f9e0b91175dfa3475123cd794062de2ea49ce234f3c245adc7`. All 20 inputs and three implementation identities match. Generic pending labels remain unchanged; actual visual acceptance is documented separately. Generator/initial-provenance review passed **21 checks**, final book-input review **28**, and book/preservation review **23**; scopes are distinct. No offline chapter HTML/browser/PDF, complete-book integration or release rendering occurred.

New separate private bundle **BSG-JOS-01-04-VISUALS-2026-12-05**, `Bible-Study-Guide-Joshua-01-04-private-visuals-2026-12-05.zip`: **20,354,875 bytes**, SHA-256 `c88c385f5d8c931005256454beb0f06615194cf7bed07a7de3f091b3f6adf726`, manifest SHA-256 `c00eb58ae5157351b975e2e6dcfadc694c7773bbb6a7b0fb7ea29ebbe4be0adc`. Actual exact-version save/restore verification passed **51 members**, **48 payload files / 21,115,529 bytes**, **50 checksum entries**, and all **51 extracted members**. One retained copy is verified; a second independently durable copy is pending and **`fully_preserved: false`**. The five earlier bundles were not retrieved or modified; all six retain separate second-copy gaps. Frozen bytes were not rewritten.

All four entire Joshua manuscripts, historical review/comparison and 640 unowned book files remain unchanged. The book assets/manuscripts remain intentionally unmerged; partial books remain outside edition configuration, canonical aggregates and shared generated outputs. P0674/P0687/P0688, immutable KJV, completed assets/fonts and historical archives/tags are preserved. This environment exposed 16 preceding worktrees (four available/twelve unavailable), all preserved with four changed files; two additions yield 18 (six/twelve). The earlier session's 24 registrations and unavailable local siblings are historical, not reasserted as present here.

The next separately bounded assignment is **Coordinator pilot-readiness and next-assignment review**. No such review began here. Newly supplied authorized missing teacher evidence retains canonical priority for bounded Numbers, then Deuteronomy, then Joshua follow-up. This milestone stops at Joshua visuals.
