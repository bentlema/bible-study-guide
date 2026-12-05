# Project coordination — handoff

Last updated: 2026-12-04 (America/Boise). Scope: shared integration, preservation and release coordination. The first Numbers, Deuteronomy and Joshua chapters 1–4 manuscript/audit/source-record/register-proposal/visual-plan checkpoints are **published and structurally verified** on their isolated book branches. All 432 assigned verses are mapped and initially audited. Independent editorial review is next. The existing edition 1.3.0 and frozen rebuild are unchanged.

## 1. Starting version

- Original edition: 1.3.0; imported source commit `56433c805834a151bf970dae9e9d2596bd91df5a`.
- Historical migration branch: `migration/v1.3.0`, [PR #1](https://github.com/bentlema/bible-study-guide/pull/1), now merged. Current coordinator documentation follows the merge on `main`.
- Documentation head before this screenshot-reconciliation checkpoint: `04109150421d247a28bf44af1d74d727d58f8a64`. Read the live branch head for the next task; this field intentionally refers to an already existing commit.
- Historical pre-integration `main`: `7e3ff89bea71abc5f227aa39898169e9be7b6197`, then containing only the initial AGENTS.md.
- Source-validation task baseline: `ebdb812542381b80903bcc4705ad4b0ae5e6ad1e`. At that checkpoint PR #1 was open, draft and unmerged; checkout was clean before the task.
- Published source-validation checkpoint and shared-refactor baseline: `b03ff5aea21c500b63c047a7ac7f7f81b249ad3f`. The shared-refactor checkpoint was published as `16aff04adba6a7f643363555a854c72c94b54d12`; later coordinator checkpoints follow below.
- Resumed dependency/browser checkpoint baseline: `16aff04adba6a7f643363555a854c72c94b54d12`; live PR #1 was still open/draft/unmerged, and the checkout was clean.
- Published dependency/browser checkpoint and six-PDF/package preparation baseline: `dc84cacb4d627c796457eebfbeb0f58d0f42c40d`.
- Published six-PDF/packaging source and exact rebuild archive source: `9de1d979154857b741279bcd55511ee9fa8fd272`, tree `63f3c0ab5059e343cef918657a97d353f464edd7`. The later documentation checkpoint records completed archive verification and delivery without changing this frozen snapshot.
- Published archive/delivery verification checkpoint and continuation-prompt instruction baseline: `01e3671130e6a9319c84a03f9908fa929aef12a5`. The following documentation-only update records the user's standing request for a next-chat prompt after every milestone; the integration milestone and frozen archive identity are unchanged.
- Published continuation-prompt checkpoint and integration-review task baseline: `fc485cb97771868731d108150aee085178c0468a`. The live draft PR matched this head; the new checkout was clean and there was no newer work to reconcile.
- Verified migration integration commit: `2d580dc1f0c2f819d7e196d1d40e283d6363155e`, tree `fa68f7314cfdda13d723013be5b2b8ed0a0110d2`. PR #1 is closed/merged; the merge tree equals reviewed `fc485cb`. This subsequent documentation checkpoint is on main. Inspect its live head; do not reset to the historical merge.
- Published lightweight source tags: `v1.3.0` → `56433c805834a151bf970dae9e9d2596bd91df5a`; `v1.3.0-rebuild-2026-12-04` → `9de1d979154857b741279bcd55511ee9fa8fd272`. [Baseline provenance](../BASELINE-PROVENANCE.md) records the distinct archives, remote ref types and GitHub release records.
- Pilot-readiness task baseline: published `main` at `b4778c0d1ba9b0c906697cc5321ade9ace6b03b9`; live main and the local checkout matched, with no open task PRs. Older dirty worktree files were compared with main and preserved untouched; their relevant changes were already incorporated.
- Coordinator tooling worktree: `/workspace/scratch/6b3ec4fc30aa/bible-study-guide`, branch `coordinator/pilot-readiness`. Separate validator/test worktrees isolated implementation from behavioral verification.
- Published pilot-tooling source: `2234e00ec48c9dd77e051ad3bc826fce22748272`; reviewed tree `8ee76b8c71eb378f1a9c940140baca7bad9fe9b9`. PR #2 merged it at `954519ecdcd92d25eb2121eedff5fa07a17d6e98`; the merge tree equals the reviewed tree.
- Pilot branch/task creation base: `954519ecdcd92d25eb2121eedff5fa07a17d6e98`, the latest reviewed main descendant at launch. All three remote branches and clean worktrees matched it before worker acknowledgments. Preserve later documentation/content commits.
- Coordinator launch worktree: `/workspace/scratch/6b3ec4fc30aa/bible-study-guide-launch`, local branch `coordinator/pilot-launch`. This documentation checkpoint follows the verified tooling merge on main.
- Current first-draft coordination baseline: live `main` and all three pilot branches at `b95c1a6fd75c8ba461b06b26a108d60211a8baae`; no open PRs at inspection. The existing clean pilot worktrees were found and reused after inspection. Older dirty worktrees remain untouched.
- Current coordinator: `/root`, branch `coordinator/pilot-drafts-01-04`, worktree `/workspace/scratch/52d6b2f661ce/bible-study-guide`. Successor authors `/root/numbers_draft`, `/root/deuteronomy_draft` and `/root/joshua_draft` recorded ownership and this live content-starting SHA before editing chapters.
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

### Verified checkpoint: migration integration and baseline provenance

- Reviewed the full migration inventory and implementation changes after the
  original import. Coordinator and separate implementation/provenance reviews
  found no concrete blocker. GitHub reported main unprotected, no repository
  rulesets, no requested reviewers/reviews/threads and no status/check/workflow
  results for the head. No required approval or CI gate was bypassed; no human
  GitHub approval is claimed.
- Fresh source validation passed 10,807 references, all 117 chapters / 3,605
  mapped and initially reviewed verses, 183 paintings, 609 file links, 3,576
  fragments and five CSS URLs. All 13 packaging boundary tests passed again.
  Reports stayed outside tracked source. Existing completed rebuild evidence
  was reused after verifying matching reading-input hashes and consistent
  PDF/archive identities; no rerender or repackaging was necessary.
- Marked PR #1 ready and merged with the expected reviewed head. The merge at
  `2d580dc` preserves both parents and exactly the reviewed tree. All original
  580 paths remain, with 564 byte/mode-identical; original manuscripts, source
  data/reviews, artwork, diagrams, fonts/notices and KJV bytes are unchanged.
- Published both baseline tags through GitHub's official release interface,
  then independently verified their remote commit targets. They are lightweight
  tags, with provenance in the release descriptions and committed records.
  No distribution binaries were uploaded or historical archives changed.
- Corrected the historical migration document's stale current-tense wording
  without replacing its original evidence. Added baseline/integration evidence
  and bounded Numbers/Deuteronomy/Joshua handoffs for chapters 1–4. Pilot
  branches, active workers, new manuscripts/artwork and private bundles remain
  unstarted. The range-validator gap is explicitly recorded as the next work.

Evidence: [BASELINE-PROVENANCE.md](../BASELINE-PROVENANCE.md), checkpoint 6 in
[BUILD-VALIDATION.md](../BUILD-VALIDATION.md),
[integration record](../qa/integration-2026-12-04.json) and
[PILOT-READINESS.md](../PILOT-READINESS.md).

### Verified checkpoint: pilot range tooling and edition isolation

- Added a dedicated explicit book/range command using the existing Scripture
  resolver and immutable canonical bytes. It checks manuscript names/titles,
  exact-once reading maps and audit coverage, passage bounds, reviewed-source
  identities and references, artwork plans and diagram fragments.
- Reports identify checked paths/hashes, remain outside historical records and
  always declare draft scope, `complete_book: false` and `release_ready: false`.
  Derived Scripture is compared with the immutable corpus, not merely its
  self-reported hash.
- Independent synthetic success/failure probes cover the three initial ranges,
  a later range and three-digit Psalms filenames, malformed/missing data,
  duplicate and overlapping audits/maps, source/artwork claims and confined
  report writes. Exact counts and results are in the tooling evidence.
- Corrected two concrete false-PASS risks found during review: assigned audits
  hidden under another range filename, and painting-review rows that included
  planned/unknown images. Both have regression probes and independent rechecks.
- Normal assembly excludes unregistered canonical research/prophecy range
  fragments. A real disposable rebuild retained all 24 checked output and
  protected-data identities, both with and without all three pilot pairs.
- Existing source validation and all 18 original regression tests passed. The
  immutable corpus, edition configuration, source data/reviews, finished assets,
  HTML, historical evidence and frozen archives remain unchanged.
- This tooling does not create book manuscripts, paintings, independent editorial
  reviews, teacher comparisons or a private preservation bundle. Branch/worker
  setup follows publication of this checkpoint.

Evidence: [pilot tooling](../qa/pilot-tooling-2026-12-04.json) and
[validator contract](../PILOT-VALIDATION.md). No PDF/browser/archive checks were
repeated because their inputs and outputs are unchanged.

### Verified checkpoint: isolated pilot launch and ownership

- Published tooling source `2234e00ec48c9dd77e051ad3bc826fce22748272` through
  PR #2, after confirming its remote tree exactly matched tested local source.
  No required checks/reviews were present; independent implementation and
  preservation review found no remaining concrete blocker. Main merge
  `954519ecdcd92d25eb2121eedff5fa07a17d6e98` retains exactly that reviewed tree.
- Reinspected remote/local branches before creating all three pilots from that
  reviewed main. Published each branch, created its own worktree and verified
  local/remote HEAD equality and clean state. Older worktrees were untouched.
- Actual session workers `/root/numbers_pilot`, `/root/deuteronomy_pilot` and
  `/root/joshua_pilot` separately acknowledged ownership, read current contracts
  and overviews, checked canonical counts and the immutable hash, and executed
  stdout-only missing-draft checks. All returned the expected FAIL with zero
  mapped/audited verses, without creating or modifying files.
- Their six-field handoffs now give exact paths, creation/start SHA, worker
  identity, validation commands and the next bounded draft acceptance target.
  They stopped after acknowledgment; no background manuscript task is implied.
- Counts remain 188 Numbers verses, 161 Deuteronomy verses and 83 Joshua verses.
  Existing register overlaps P0674, P0687 and P0688 remain recorded for careful
  proposal handling. No new teaching/interpretation or private backup is claimed.

Evidence: [pilot launch](../qa/pilot-launch-2026-12-04.json),
[Numbers](04-numbers.md), [Deuteronomy](05-deuteronomy.md) and
[Joshua](06-joshua.md). The launch changes are documentation only; the already
verified tooling and preserved edition inputs need no repeated release checks.

### Verified checkpoint: first four-chapter drafts

| Book | Published branch | Published draft checkpoint | Verses |
|---|---|---|---:|
| Numbers | `book/04-numbers` | [`2517f233748c87eeb9a2ca908419875eb5d269bb`](https://github.com/bentlema/bible-study-guide/commit/2517f233748c87eeb9a2ca908419875eb5d269bb) | 188 |
| Deuteronomy | `book/05-deuteronomy` | [`ea8c3065a2d0a72ff936414ea97db2086a57c382`](https://github.com/bentlema/bible-study-guide/commit/ea8c3065a2d0a72ff936414ea97db2086a57c382) | 161 |
| Joshua | `book/06-joshua` | [`5cc7db974e84d3ef628826316a72977967e1aba5`](https://github.com/bentlema/bible-study-guide/commit/5cc7db974e84d3ef628826316a72977967e1aba5) | 83 |

- One actual successor author per book recorded ownership, live content start
  `b95c1a6fd75c8ba461b06b26a108d60211a8baae`, and exact paths before edits.
  All three reused worktrees were initially clean; no newer work was reset.
- Authors read all assigned KJV verses and their recorded supporting passages.
  Twelve substantive manuscripts, initial audits, actual local source records,
  proposals and visual plans are complete within the bounded draft scope.
- Explicit range commands passed all 188/161/83 verses and 1,350 reference
  strings, with no issues. Raw reports remained outside Git; exact checked
  hashes and result limits are recorded in the new evidence.
- The coordinator read all twelve manuscripts for limited checkpoint acceptance.
  Visual-plan corrections concerning weighted redemption silver, complete ark
  coverings before carrying, and the sequence around Zered were incorporated
  and revalidated. This is not the independent editorial-review milestone.
- A separate preservation reviewer confirmed the exact three trees, path
  boundaries, current report hashes, retained canonical IDs, honest planned
  asset status and unchanged older worktrees. No historical suite was rerun.
- Connected GitHub operations published the exact tested trees with expected
  prior heads and no force. Fetched remote commits and local branches match;
  all three book worktrees are clean. The 631 preexisting paths other than the
  assigned handoff remain identical in each book tree.
- No new teacher source, generated artwork/diagram, private dependency, HTML,
  PDF or ZIP was created. No partial book was registered in the edition. The
  actual author workers completed this assignment and stopped.

Evidence: [first-draft checkpoint](../qa/pilot-drafts-2026-12-04.json). Main's
book handoffs are publication snapshots; manuscript/data source stays on the
book branches. Exact later review assignments are in
[PILOT-REVIEW.md](../PILOT-REVIEW.md).

## 3. Outstanding work

- Independent editorial review and corrections of Numbers 1–4, Deuteronomy 1–4 and Joshua 1–4, beginning with Numbers. All first-draft checkpoints are published; no independent review is claimed yet.
- Ongoing teacher comparisons and other editorial gaps recorded in STATUS.md and source/PROJECT-PLAN.md.
- Painting/diagram production and review, offline chapter rendering, and later chapter assignments.
- Incremental private asset backup/two-copy/restore verification when new private material or masters are acquired. No such dependency was created in this draft milestone.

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

The integration checkpoint consulted live GitHub PR/review/rule/check state,
the actual Git history/objects/diffs, current source and QA records, separate
implementation/provenance reviews, a fresh source-validation result and 13
packaging tests. Remote tag refs, release descriptions and merge parents/tree
were verified after publication. Pilot planning checked actual existing schemas
and canonical first-four-chapter verse counts; it did not review new teacher
material or constitute a chapter manuscript/audit. No historical/private archive
was retrieved and no PDF/ZIP was rebuilt.

The pilot-tooling checkpoint consulted the current repository/handoffs, actual
manuscript/audit/source/artwork schemas, immutable KJV data and the shared
resolver. Separate implementation, behavioral-test and preservation reviewers
checked the tooling. Synthetic text was used only in disposable test fixtures.
No new teacher material or chapter commentary was reviewed, and no private
historical asset bundle was retrieved.

The first-draft checkpoint consulted actual book source and handoffs, all twelve
new manuscripts, reviewed-source/proposal/visual-plan fragments, final range
reports and their checked hashes, Git trees, live branch/PR state and publication
receipts. Authors' Scripture reading scope is recorded per book. The coordinator
performed limited acceptance inspection; the separate preservation reviewer
checked boundaries and evidence without certifying interpretation. No teacher
recording, transcript or private archive was reviewed in this milestone.

## 6. Next action

Begin the **independent editorial review of the three published chapters 1–4
drafts**, using [PILOT-REVIEW.md](../PILOT-REVIEW.md). Numbers retains canonical
priority; the disjoint assigned review scopes may proceed concurrently with
one actual independent reviewer per book and separate worktrees.

| Book | Published branch | Published draft checkpoint | Verses |
|---|---|---|---:|
| Numbers | `book/04-numbers` | [`2517f233748c87eeb9a2ca908419875eb5d269bb`](https://github.com/bentlema/bible-study-guide/commit/2517f233748c87eeb9a2ca908419875eb5d269bb) | 188 |
| Deuteronomy | `book/05-deuteronomy` | [`ea8c3065a2d0a72ff936414ea97db2086a57c382`](https://github.com/bentlema/bible-study-guide/commit/ea8c3065a2d0a72ff936414ea97db2086a57c382) | 161 |
| Joshua | `book/06-joshua` | [`5cc7db974e84d3ef628826316a72977967e1aba5`](https://github.com/bentlema/bible-study-guide/commit/5cc7db974e84d3ef628826316a72977967e1aba5) | 83 |

Inspect live main, open PRs, book branches/worktrees, recent commits and local
changes. Preserve newer work; historical SHAs are not reset instructions.
Read shared coordination documents from live main and the actual draft source
and author handoff from each book branch. Shared documents retained on the book
branches describe their earlier baseline and do not override this new review
assignment.
Confirm available GitHub/execution tools and do not assume a prior filesystem
or MacBook access. Drafting authors have stopped; record actual review ownership,
live starting commits and exact paths before edits.

The review records are reserved at `source/data/review-numbers-01-04.json`,
`source/data/review-deuteronomy-01-04.json` and
`source/data/review-joshua-01-04.json`; none exists yet. Read the full assigned
Scripture, manuscripts and supporting passages, check all audit/source/proposal
claims and visual plans, and record findings with dispositions. Correct concrete
defects within the assigned book paths, validate the changed range and publish
a coherent reviewed draft checkpoint. Retain unresolved questions and limits.

Stop at that review milestone. Teacher comparisons, generated and inspected
artwork, offline rendering, private-source/master backup/restore, later chapters
and complete-book integration remain separately recorded work. Keep partial
books outside edition configuration and shared generated output. Preserve the
canonical register IDs and submit integration proposals to the coordinator.

After completing a milestone, automatically provide a ready-to-paste next-chat
prompt with the latest published coordinator/book commits, required documents,
live-state inspection and the next action. Update all six handoff fields and
coordinator status with actual published evidence.

## Preservation and checkpoint references

| Item | State |
|---|---|
| Historical source/assets | Verified 1.3.0 Git import and immutable private preservation snapshot |
| Current branch/history | [main history](https://github.com/bentlema/bible-study-guide/commits/main); original migration history retained |
| Migration integration | [PR #1](https://github.com/bentlema/bible-study-guide/pull/1), merged at `2d580dc1f0c2f819d7e196d1d40e283d6363155e` |
| Published source baselines | `v1.3.0` at original import; `v1.3.0-rebuild-2026-12-04` at frozen rebuild source; exact identities in BASELINE-PROVENANCE.md |
| New deliverables | Six PDFs and verified versioned rebuild ZIP; exact hashes and saved artifact IDs in `docs/qa/artifact-delivery-2026-12-04.json` |
| New private research/artwork masters from this checkpoint | None |
| New backup automation or incremental bundle | None; use existing owner-controlled backup and authorized transfers |
| Immediate resume dependency | Current main publication snapshots, the three published book draft branches, exact review assignments and validator contract. Immutable KJV/source/examples are in Git; no prior-chat filesystem, PDF or private historical bundle is needed to begin independent draft review |

Future milestones must push source/documentation and save new non-Git dependencies. Update this record with actual tests, source commits, archive references and remaining gaps.
