# Project coordination — handoff

Last updated: 2026-12-04. Scope: migration, durable context, shared integration and release coordination. Source-only validation, shared expanded-book assembly/validation, locked installation and offline browser checks are verified; detailed work on the next three books has not started.

## 1. Starting version

- Original edition: 1.3.0; imported source commit `56433c805834a151bf970dae9e9d2596bd91df5a`.
- Working branch: `migration/v1.3.0`, [draft PR #1](https://github.com/bentlema/bible-study-guide/pull/1).
- Documentation head before this screenshot-reconciliation checkpoint: `04109150421d247a28bf44af1d74d727d58f8a64`. Read the live branch head for the next task; this field intentionally refers to an already existing commit.
- Last inspected `main`: `7e3ff89bea71abc5f227aa39898169e9be7b6197`, containing the initial AGENTS.md; migration source/documents not merged.
- Source-validation task baseline: `ebdb812542381b80903bcc4705ad4b0ae5e6ad1e`. PR #1 remains open, draft and unmerged; checkout was clean before this task.
- Published source-validation checkpoint and shared-refactor baseline: `b03ff5aea21c500b63c047a7ac7f7f81b249ad3f`. The current shared-refactor commit is identified by the live branch head; this document intentionally records its already existing parent checkpoint.
- Resumed dependency/browser checkpoint baseline: `16aff04adba6a7f643363555a854c72c94b54d12`; live PR #1 was still open/draft/unmerged, and the checkout was clean.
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
- Actual Chromium version: 158.0.8127.0; Playwright 1.62.1. Selected screenshots were visually reviewed. Firefox/Safari and a complete fresh PDF distribution are not claimed.
- Machine results and input hashes: `docs/qa/offline-2026-12-04.json`; commands and limitations: `docs/BUILD-DEPENDENCIES.md` and checkpoint 3 in `docs/BUILD-VALIDATION.md`.

## 3. Outstanding work

- Complete all six PDF builds and PDF visual/portable-link checks. Dependency locks, clean installation and offline browser verification are complete.
- WeasyPrint 70.0 now works; the Linux packaged Chromium fallback ran successfully after the standard Playwright download was blocked. Preserve the tested runtime/browser versions and output hashes.
- Packaging must consume the shared volume inventory and independently exclude private/cache locations before it is run in a workspace containing them; the current recursive inclusion is broader than the documented asset policy. Preserve existing fonts when assessing the asset-generation script, which can copy host fonts.
- Migration review/merge and a baseline tag with clear provenance. Do not describe a validated existing release as a fresh rebuild.
- Separate pilot branches/worktrees from a recorded integration commit; assign Numbers, Deuteronomy and Joshua bounded chapter milestones.
- Ongoing teacher comparisons and other editorial gaps recorded in STATUS.md and source/PROJECT-PLAN.md.
- First new milestone's incremental private asset backup and restore test.

No publication-rights/visibility approval is pending as a blanket prerequisite. Preserve existing source notices and address a concrete reuse issue if one is actually identified.

## 4. Editorial and operating decisions

The ChatGPT Bible Study project remains the editorial home; Git is the canonical source; Codex is optional. Preserve image generation in an environment that supports it. Start with Numbers (36 chapters), Deuteronomy (34) and Joshua (24) under one integration coordinator; maintain the full remaining-book backlog. Explicit instructions, source records and handoffs carry work between chats.

The owner confirmed that third-party research may inform original interpretation and opinions and that direct quotations receive citations. This supersedes the prior blanket rights/visibility blocker. Keep raw private materials outside public Git, preserve notices and use quotations within applicable permissions or legal exceptions. Existing theological and visual requirements remain as recorded in AGENTS.md.

See [DECISIONS.md](../DECISIONS.md) for decision IDs and [CONTINUITY-PLAN.md](../CONTINUITY-PLAN.md) for screenshot provenance and session-dependent capability limits.

## 5. Source records

This checkpoint consulted the owner's six screenshots, current GitHub instructions/context/plan/handoffs, live PR and Git tree, and existing asset credits. It did not review new biblical commentary or teacher series. The screenshot record is a reconstruction of the visible planning material only.

Historical verification relied on the original edition ZIP, tracked Git tree, source corpus and user-reported preservation command output. Those results remain labeled with their original scope.

The source-validation checkpoint consulted the live PR/branch, all required continuity documents, the existing validator, build/expansion scripts, package metadata, manifests, artwork records and local source/assets. It reviewed no new teacher or biblical commentary sources.

The shared-refactor checkpoint additionally consulted the actual build/companion/atlas scripts and generated output, and used isolated baseline/failure fixtures and independent code review. Historical teaching claims were retained; no new teacher content was reviewed. No private historical archive was retrieved or modified.

The dependency/browser checkpoint consulted package lock metadata, the installed WeasyPrint API, versioned official WeasyPrint installation guidance, the packaged-browser upstream instructions, actual source/build output, and browser evidence. No new teacher or biblical commentary content was reviewed.

## 6. Next action

Continue the build/release migration from the current `migration/v1.3.0` head, after checking PR #1 and any subsequent changes. Source-only validation, shared expanded-book assembly/validation, clean locked installation and offline browser checks are complete. Next render all six PDFs from the rebuilt HTML and perform PDF visual/portable-link checks. Harden packaging's shared inventory and private/cache exclusions before producing a versioned package. Preserve finished paintings/fonts and record actual results, source commit and output checksums. The clean dependency/browser checkpoint does not establish a complete new PDF release.

After the shared integration base is ready, record the actual base SHA and establish the three pilot branches/worktrees and owners. Update each book handoff before its first chapter milestone. No need to recover completed source from the old chat.

## Preservation and checkpoint references

| Item | State |
|---|---|
| Historical source/assets | Verified 1.3.0 Git import and immutable private preservation snapshot |
| Current branch/history | [migration/v1.3.0 history](https://github.com/bentlema/bible-study-guide/commits/migration/v1.3.0) |
| Current integration review | [PR #1](https://github.com/bentlema/bible-study-guide/pull/1), draft and unmerged at inspection |
| New private assets from this checkpoint | None |
| New backup automation or incremental bundle | None; use existing owner-controlled backup and authorized transfers |
| Immediate resume dependency | Current repository access and the verified locked installation; complete six-PDF layout/package verification; historical private PDFs are needed only for original-release comparison, not to regenerate them from tracked HTML/assets |

Future milestones must push source/documentation and save new non-Git dependencies. Update this record with actual tests, source commits, archive references and remaining gaps.
