# Project coordination — handoff

Last updated: 2026-12-04. Scope: migration, durable context, shared integration and release coordination. Source validation, shared assembly, locked installation, offline interaction, all six PDF renders/reviews and checked rebuild delivery are verified. Migration integration review is next. Detailed work on the next three books has not started.

## 1. Starting version

- Original edition: 1.3.0; imported source commit `56433c805834a151bf970dae9e9d2596bd91df5a`.
- Working branch: `migration/v1.3.0`, [draft PR #1](https://github.com/bentlema/bible-study-guide/pull/1).
- Documentation head before this screenshot-reconciliation checkpoint: `04109150421d247a28bf44af1d74d727d58f8a64`. Read the live branch head for the next task; this field intentionally refers to an already existing commit.
- Last inspected `main`: `7e3ff89bea71abc5f227aa39898169e9be7b6197`, containing the initial AGENTS.md; migration source/documents not merged.
- Source-validation task baseline: `ebdb812542381b80903bcc4705ad4b0ae5e6ad1e`. PR #1 remains open, draft and unmerged; checkout was clean before this task.
- Published source-validation checkpoint and shared-refactor baseline: `b03ff5aea21c500b63c047a7ac7f7f81b249ad3f`. The shared-refactor checkpoint was published as `16aff04adba6a7f643363555a854c72c94b54d12`; later coordinator checkpoints follow below.
- Resumed dependency/browser checkpoint baseline: `16aff04adba6a7f643363555a854c72c94b54d12`; live PR #1 was still open/draft/unmerged, and the checkout was clean.
- Published dependency/browser checkpoint and six-PDF/package preparation baseline: `dc84cacb4d627c796457eebfbeb0f58d0f42c40d`.
- Published six-PDF/packaging source and exact rebuild archive source: `9de1d979154857b741279bcd55511ee9fa8fd272`, tree `63f3c0ab5059e343cef918657a97d353f464edd7`. The later documentation checkpoint records completed archive verification and delivery without changing this frozen snapshot.
- Published archive/delivery verification checkpoint and continuation-prompt instruction baseline: `01e3671130e6a9319c84a03f9908fa929aef12a5`. The following documentation-only update records the user's standing request for a next-chat prompt after every milestone; the integration milestone and frozen archive identity are unchanged.
- Coordinator ownership: shared scripts/configuration, artwork registration, aggregate records/indexes, common HTML/CSS/navigation, edition/release metadata and project-wide documents.

Read [AGENTS.md](../../AGENTS.md), [PROJECT-CONTEXT.md](../PROJECT-CONTEXT.md), [STATUS.md](../STATUS.md), [WORKFLOW.md](../WORKFLOW.md), [CONTINUITY-PLAN.md](../CONTINUITY-PLAN.md) and [source/PROJECT-PLAN.md](../../source/PROJECT-PLAN.md). Inspect branch, commit and outstanding changes before edits.

## 2. Completed work

- User reported successful archive-only verification and full restoration/verification of all 4,781 historical workspace paths.
- Migration session verified the imported Git tree against the original source checkpoint: 577 original release source/asset files plus three repository control files.
- Existing complete edition 1.3.0 validation passed in the earlier migration session. That run validated existing outputs, not a clean rebuild.
- Durable project context, status, decisions, workflow, asset inventory, migration evidence and three pilot handoffs were committed.
- This documentation checkpoint reconciles all six supplied screenshots, records the accepted public-development/source-use policy, adds an explicit coordinator handoff and reusable six-field handoff template, and clarifies how to resume on the actual migration branch.
- The current tree shows existing chapter artwork names such as `genesis-01.jpg`, `exodus-01.jpg` and `leviticus-01.jpg`; workflow examples follow that convention.

See [MIGRATION-VERIFICATION.md](../MIGRATION-VERIFICATION.md) for exact historical hashes and validation scope. No new manuscript, asset, clean build or private bundle was produced by the screenshot-documentation update.

### Verified checkpoint: source validation

- Added explicit source/release modes and a six-file required PDF inventory. Source mode permits only the intentionally omitted root PDFs, keeps required reading assets strict and always reports `release_ready: false`.
- Added an isolated report-directory option and a separate source report, preserving the historical full-release report.
- Source validation passed with 10,807 references, all 117 expanded chapter reading maps and audits, and 183 paintings. The immutable KJV hash, existing manuscript/assets, historical validation report and coverage ledgers remain unchanged.
- Ten isolated integration probes passed, including missing HTML/painting/font failures, unrelated/nested PDFs, strict release requirements without links, present empty PDFs and invalid flags. Independent review found no blocking issue.
- See [BUILD-VALIDATION.md](../BUILD-VALIDATION.md) and `source/data/validation-source-report.json` for the exact scope and results. This is verification of preserved output, not a fresh HTML/PDF build.

### Verified checkpoint: shared assembly and validation

- Added `source/data/edition-config.json` and `source/scripts/edition-config.mjs`. Shared assembly and validation derive expanded-book sources, chapter filenames, standalone volumes, required outputs, review/visual placements and counts from this configuration.
- Replaced three separate chapter validators with one configured path; retained exact Genesis teacher-review provenance and grouped artwork review records. The validator checks configured counts/identity against canonical Scripture metadata, and provides additive per-book reporting while retaining existing report keys.
- All 18 isolated integration tests passed, including missing chapter data, duplicate audits, reading-map gaps/overlaps and an unprepared fourth book. Synthetic long-book discovery and unsafe configuration-path probes passed. Independent review found no remaining blocker.
- Old/new assembly comparison preserved every generated output except the corrected Leviticus welcome text/link in `index.html`. Rebuilt all seven HTML documents from the integrated source, then validated 10,807 references, 183 paintings, 607 file links, 3,576 fragments and five CSS asset URLs. Manuscripts, finished assets, Scripture, coverage ledgers, manifest and historical release report remain unchanged.
- Recorded Node 24.22.3, npm 11.19.1, Python 3.12.16 and use of runtime `marked 17.0.5`. This is fresh HTML assembly, not a clean dependency installation or fresh PDF release. No private dependency, PDF, release ZIP or new book manuscript was produced.
- Details, exact commands and the preservation/verification limits are in [BUILD-VALIDATION.md](../BUILD-VALIDATION.md).

### Verified checkpoint: locked dependencies and offline interaction

- Added npm lockfiles, all 15 hashed Python pins, runtime version records and installation documentation. Clean npm and Python installations plus `pip check` succeeded; local imports replace runtime Marked/Sharp substitution.
- The normal build assembles HTML without regenerating diagrams or replacing completed artwork/fonts. Existing font/license files are retained by the optional asset generator.
- All seven HTML documents rebuilt; the six reading documents stayed byte-identical. README installation instructions changed and its long-code/hash overflow was fixed with screen-only CSS.
- All 18 source tests passed. A new browser harness passed all seven local documents offline at 1440px and 390px widths, with 517 image placements, five loaded font faces per document, zero network/resource/JavaScript failures, and actual navigation/Scripture/filter/progress/export/import interactions in the four readers.
- Actual Chromium version: 158.0.8127.0; Playwright 1.62.1. Selected screenshots were visually reviewed. Firefox/Safari were not tested; a complete fresh PDF distribution was not claimed at that checkpoint.
- Machine results and input hashes: `docs/qa/offline-2026-12-04.json`; commands and limitations: `docs/BUILD-DEPENDENCIES.md` and checkpoint 3 in `docs/BUILD-VALIDATION.md`.

### Verified checkpoint: six PDFs, final offline review and packaging preparation

- Rendered all six configured PDFs through the locked WeasyPrint 70.0 implementation: main 1,221 pages; Genesis 340; Exodus 266; Leviticus 248; atlas 21; Scripture companion 501. The renderer blocks remote/out-of-tree resources, fails on missing resources or ordinary print anchors, and writes atomically.
- Preserved printed register text while omitting only unavailable browser-only `#scripture` lookup annotations. Converted cross-file PDF links to portable relative destinations. All 1,067 internal and 17 relative links pass checks; 1,158 external web links were recorded but not fetched.
- Corrected arbitrary whole-word splitting in printed tables and reserved room for reading-plan status labels. All-page PDF checks pass: 2,597 Letter pages, 5,943/5,943 source headings, embedded fonts and no off-page text. Forty selected pages were visually inspected; two nominal margin candidates were checked and are not clipped. No exhaustive visual/editorial or accessibility certification is claimed.
- Final offline Chromium checks again passed all seven documents, with 517 loaded image placements, five font faces per document, no network/resource/JavaScript errors, desktop/mobile fit and all interaction checks.
- Added shared-inventory staging/packaging, independent private/master/cache exclusions, fresh checksums, source provenance, exact ZIP membership/CRC/hash checks and atomic no-clobber output. Thirteen packaging tests, nine PDF checker tests and five renderer tests pass; the existing 18 Node source probes also pass. Four isolated renderer resource-failure probes preserved prior PDFs.
- Strict real-output validation passes 10,807 references, 609 local files, 3,576 fragments and five CSS URLs, with all six PDFs present. Historical source reports/coverage/manifest and all 543 protected source/assets checked against the starting checkpoint remain unchanged; the six reading HTML documents are also unchanged.
- Evidence: `docs/qa/pdf-render-2026-12-04.json`, `pdf-2026-12-04.json`, `pdf-visual-review-2026-12-04.json`, `offline-release-2026-12-04.json` and `structural-release-2026-12-04.json`. See checkpoint 4 in [BUILD-VALIDATION.md](../BUILD-VALIDATION.md). The six individual PDFs have confirmed saved artifact IDs in `docs/qa/artifact-delivery-2026-12-04.json`. At checkpoint 4, real ZIP creation/extraction and archive delivery were next; checkpoint 5 below completes them.

### Verified checkpoint: reproducible real package, extraction and delivery

- Packaged clean published source `9de1d979154857b741279bcd55511ee9fa8fd272` as `Bible-Study-Guide-1.3.0-rebuild-2026-12-04.zip`: 628 files, 292,022,482 bytes, SHA-256 `279b4829b4152bf74f20f9888222ae44b87b1e2f3d4498a8cfd4e3493097728d`.
- Independent inspection verified exact membership, safe regular files, normalized metadata, no private/cache/master/source-PDF payloads, CRCs and all 627 manifest entries. All 13 HTML/PDF output hashes and the immutable KJV match. Provenance identifies the exact Git commit/tree with all source-difference flags false.
- A second real ZIP produced from the same checkpoint/toolchain is byte-identical by both SHA-256 and direct comparison. Source membership contains 620 files; only the staged release validation report changed from Git. Both coverage ledgers and all source files in the checkout remain unchanged.
- Strict validation passed from a safe extraction, with all six PDFs and 10,807 checked references. All seven relocated HTML documents then passed the offline browser suite, including all four interactive readers, 517 image placements, five fonts per document and desktop/mobile fit. Development tooling and test reports stayed outside the payload. All 627 extracted hashes still matched after both checks.
- All six PDFs and the rebuild ZIP have confirmed saved artifact IDs in `docs/qa/artifact-delivery-2026-12-04.json`. The ZIP artifact ID is `libfile_47c32e662c588191abd0e7e527d99c9a`. The historical edition archive and private preservation snapshot remain untouched; no new private research or artwork masters required backup.
- Final evidence: `docs/qa/package-2026-12-04.json`, `docs/qa/offline-extracted-2026-12-04.json` and checkpoint 5 of [BUILD-VALIDATION.md](../BUILD-VALIDATION.md). Source `9de1d97` inside the archive intentionally predates the documentation recording its subsequent verification; do not rewrite the archive to chase its own checksum.

## 3. Outstanding work

- Migration review/merge and a baseline tag with clear provenance. Do not describe a validated existing release as a fresh rebuild.
- Separate pilot branches/worktrees from a recorded integration commit; assign Numbers, Deuteronomy and Joshua bounded chapter milestones.
- Ongoing teacher comparisons and other editorial gaps recorded in STATUS.md and source/PROJECT-PLAN.md.
- First new milestone's incremental private asset backup and restore test.

No publication-rights/visibility approval is pending as a blanket prerequisite. Preserve existing source notices and address a concrete reuse issue if one is actually identified.

## 4. Editorial and operating decisions

After each completed milestone, automatically provide a ready-to-paste next-chat prompt in the final response. Include the latest published checkpoint, required records and next bounded milestone; instruct the next session to inspect live PR/branch state, preserve newer work and continue this handoff convention. This user instruction is recorded in AGENTS.md, WORKFLOW.md and PROJECT-CONTEXT.md.

The ChatGPT Bible Study project remains the editorial home; Git is the canonical source; Codex is optional. Preserve image generation in an environment that supports it. Start with Numbers (36 chapters), Deuteronomy (34) and Joshua (24) under one integration coordinator; maintain the full remaining-book backlog. Explicit instructions, source records and handoffs carry work between chats.

The owner confirmed that third-party research may inform original interpretation and opinions and that direct quotations receive citations. This supersedes the prior blanket rights/visibility blocker. Keep raw private materials outside public Git, preserve notices and use quotations within applicable permissions or legal exceptions. Existing theological and visual requirements remain as recorded in AGENTS.md.

See [DECISIONS.md](../DECISIONS.md) for decision IDs and [CONTINUITY-PLAN.md](../CONTINUITY-PLAN.md) for screenshot provenance and session-dependent capability limits.

## 5. Source records

This checkpoint consulted the owner's six screenshots, current GitHub instructions/context/plan/handoffs, live PR and Git tree, and existing asset credits. It did not review new biblical commentary or teacher series. The screenshot record is a reconstruction of the visible planning material only.

Historical verification relied on the original edition ZIP, tracked Git tree, source corpus and user-reported preservation command output. Those results remain labeled with their original scope.

The source-validation checkpoint consulted the live PR/branch, all required continuity documents, the existing validator, build/expansion scripts, package metadata, manifests, artwork records and local source/assets. It reviewed no new teacher or biblical commentary sources.

The shared-refactor checkpoint additionally consulted the actual build/companion/atlas scripts and generated output, and used isolated baseline/failure fixtures and independent code review. Historical teaching claims were retained; no new teacher content was reviewed. No private historical archive was retrieved or modified.

The dependency/browser checkpoint consulted package lock metadata, the installed WeasyPrint API, versioned official WeasyPrint installation guidance, the packaged-browser upstream instructions, actual source/build output, and browser evidence. No new teacher or biblical commentary content was reviewed.

The six-PDF/package preparation checkpoint consulted the installed WeasyPrint 70 API, actual PDF objects/text/links and rendered page images, final offline browser results, Git source membership and the existing asset policy. It used separate worktrees for offline, PDF and packaging review. No new teacher research, original artwork or private source archive was created or consulted.

The delivery checkpoint consulted the actual newly generated ZIP and extracted bytes, its checksum/provenance records, a second independent package, relocated browser output and confirmed artifact-save receipts. These establish this rebuild's delivery; they are not evidence of a new theological or teacher-series review.

## 6. Next action

Check the live state of PR #1 and any newer commits before selecting the next branch. The complete rebuild milestone is finished and preserved. Next review the migration integration diff and merge through the repository's applicable review process, then record baseline-tag provenance explicitly: original imported edition, rebuilt source and rebuilt archive have distinct identities. Do not attach the historical archive hash to this rebuild. PR #1 remains draft/open/unmerged at this checkpoint; no tag or merge is claimed.

After the shared integration base is ready, record the actual base SHA and establish the three pilot branches/worktrees and owners. Update each book handoff before its first chapter milestone. No need to recover completed source from the old chat.

## Preservation and checkpoint references

| Item | State |
|---|---|
| Historical source/assets | Verified 1.3.0 Git import and immutable private preservation snapshot |
| Current branch/history | [migration/v1.3.0 history](https://github.com/bentlema/bible-study-guide/commits/migration/v1.3.0) |
| Current integration review | [PR #1](https://github.com/bentlema/bible-study-guide/pull/1), draft and unmerged at inspection |
| New deliverables | Six PDFs and verified versioned rebuild ZIP; exact hashes and saved artifact IDs in `docs/qa/artifact-delivery-2026-12-04.json` |
| New private research/artwork masters from this checkpoint | None |
| New backup automation or incremental bundle | None; use existing owner-controlled backup and authorized transfers |
| Immediate resume dependency | Current repository and live PR state for migration review; saved rebuild ZIP/PDFs or the committed locked build process if output is needed; no need to recover the previous chat's filesystem |

Future milestones must push source/documentation and save new non-Git dependencies. Update this record with actual tests, source commits, archive references and remaining gaps.
