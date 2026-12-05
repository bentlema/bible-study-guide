# Session, branch and integration workflow

## Start a session

Read [AGENTS.md](../AGENTS.md), [PROJECT-CONTEXT.md](PROJECT-CONTEXT.md), [STATUS.md](STATUS.md), the [continuing editorial plan](../source/PROJECT-PLAN.md) and the assigned handoff. Inspect the actual branch/commit, prior diffs and current files. [PR #1](https://github.com/bentlema/bible-study-guide/pull/1) merged the migration into `main` at `2d580dc1f0c2f819d7e196d1d40e283d6363155e`. Inspect live main and any task PR before selecting the working branch; preserve newer commits and local changes. Historical source/rebuild tags are defined in [BASELINE-PROVENANCE.md](BASELINE-PROVENANCE.md).

Use [CONTINUITY-PLAN.md](CONTINUITY-PLAN.md) for the accepted ChatGPT/Git/optional-Codex arrangement and conversation roles. Confirm Git access, image generation, transcript tools and private assets needed for the task are actually available. A fresh chat or different environment must not assume access to the prior workspace or full conversation. Retrieve a verified private asset bundle only when needed. Preserve finished artwork instead of regenerating it to compensate for a missing cache.

## Book workers

Read current shared coordination documents from live `main` before continuing
an isolated book branch. Read that book's actual manuscript/data and author
handoff from its own branch. An older shared status file retained on a book
branch does not supersede main's current assignments or publication evidence.

[Pilot readiness](PILOT-READINESS.md), the first drafts and independent reviews of Numbers, Deuteronomy and Joshua 1–4 are published on isolated book branches. Their historical reviewer identities, starts, owned paths, findings and validation identities remain in the handoffs and [review evidence](qa/pilot-review-2026-12-04.json). Numbers now has an initial selected-source comparison, with exact access/review limits and one-copy preservation gap in [the current evidence](qa/numbers-teacher-comparison-2026-12-04.json). All ten deferred findings remain, including the major Numbers subtotal question. The next separately bounded editorial assignment is Deuteronomy 1–4 source access and initial comparison under [the comparison contract](PILOT-TEACHER-COMPARISON.md); targeted Numbers follow-up has priority if authorized missing content becomes available first. Inspect live branches/worktrees and record the real successor, current starting SHA and exact paths before edits; prior workers are not assumed active. The [independent-review contract](PILOT-REVIEW.md) remains historical evidence and guidance for later assignments.

Use small chapter batches; the first three pilots are chapters 1–4 each, with later ranges adapted to complexity. Follow the actual style in `source/leviticus-chapters/01.md`. Keep a complete reading map, exposition, prophecy/Messianic classifications, cross-references, study questions and specific source notes. Confirm all Scripture anchors against the immutable KJV. A large book such as Psalms can have chapter-group workers under one book coordinator, with disjoint paths and one integration owner.

Existing conventions and proposed book-specific fragments:

- `source/<slug>-chapters/NN.md`: two-digit chapter filenames for the current books and heading `# <Book> <chapter>: <title>`. Shared configuration defaults to enough digits for the full book, so Psalms uses `001.md` through `150.md`; confirm the configured convention in the book handoff before starting.
- `source/data/<slug>-audit-NN-NN.json`: chapter objects with chapter, chapter_title, reviewed_verses and passages; model on actual audited Leviticus files.
- `source/data/research-<slug>-NN-NN.json`: source records with actual review scope, stable IDs and locators.
- `source/data/comparison-<slug>-NN-NN.json`: separately reviewed source-access/comparison evidence; establish its book/range/finding contract before acceptance. The pilot validator does not read this extra record. Preserve the historical independent-review JSON and record later dispositions explicitly.
- `source/data/prophecy-<slug>-NN-NN.json`: candidate register arrays; check existing overlapping entries before integration; coordinator resolves duplicates and IDs.
- `assets/paintings/<slug>-NN.jpg`: current chapter-painting convention, for example `leviticus-01.jpg`. Existing overview paintings include `book-04-numbers.jpg`, `book-05-deuteronomy.jpg` and `book-06-joshua.jpg`. Confirm registry/paths before creating assets; preserve original PNG masters privately.
- Book-specific review records, deterministic visuals and provenance files. Keep proposed artwork registrations/placements in book-specific fragments and the handoff, rather than editing shared `artwork-plan.json` concurrently.
- Coordinate edits to the existing overview `source/books/NN-<slug>.md` with its assigned owner.

## Checkpoint and handoff

Use [handoffs/TEMPLATE.md](handoffs/TEMPLATE.md). Every handoff explicitly records:

1. Starting version and actual task baseline.
2. Completed work, with evidence and commit references.
3. Outstanding work, unavailable material and unresolved questions.
4. Editorial decisions and their rationale.
5. Sources actually consulted, citations, locators and review limitations.
6. The concrete next action.

Before each checkpoint, check the changed scope: verse coverage/reference bounds, audit records, attribution, image content and asset filenames. Inspect the diff; commit and push a coherent completed batch. Record the tested source commit or a preceding milestone SHA plus file paths; do not attempt to embed a commit's own hash inside itself.

Transfer new masters, raw research and other non-Git dependencies into a durable private bundle with provenance, original relative paths, byte sizes and SHA-256. Save and restore-verify the actual version; record its non-sensitive bundle ID, associated published source commit and results in the handoff. At least two independently durable copies are required. One retained copy plus temporary working/restored files is not two backups. The Numbers source checkpoint currently has one verified retained copy and is explicitly not fully preserved; close the second-copy gap when an authorized destination is available. Public Git and a mention in chat do not back up private source bytes.

Checkpoint at each meaningful milestone and before a handoff; do not wait for a warning that a conversation is about to reach its limit.

At every completed-milestone handoff, finish the user-facing response with a ready-to-paste prompt for the next chat in the Bible Study project. This is a standing user instruction; provide it automatically. Include the actual latest published checkpoint SHA, last inspected branch/PR, required records, the next bounded milestone and preservation requirements. Instruct the next session to check for merges/newer commits before selecting a branch, and retain this prompt-at-completion requirement. A checkpoint SHA identifies prior verified work; it never authorizes resetting over subsequent changes.

## Coordinator-owned paths

The coordinator owns shared `source/scripts/*`; `assets/style.css`, `app.js`, `guide-data.js`, `kjv-data.js`; global artwork registration and common source metadata; aggregated prophecy-register, chapter-coverage, books, reading-plan, sources, registered-verse-keys and validation-report data; root manifest and common generated HTML; edition metadata, shared project documentation and combined release artifacts.

Coordinate shared changes with book workers. Collect chapter studies, passage audits, reviewed-source records, diagrams, artwork/provenance fragments and handoffs; review and integrate them into one consistent guide. Separate worktrees do not themselves combine independent outputs.

Shared `source/data/edition-config.json` now supplies expanded books, chapter counts, source-review/visual placements, artwork review inventory and supplemental volumes. Assembly and validation use the same derived source/output paths and HTML/PDF inventory. Add an integrated book only when its complete chapter manuscript, audit, paintings and reviews are available; partial pilot branches remain separate. Configured chapter counts and canonical identity must agree with the immutable Scripture metadata. Preserve the specific historical teacher-review checks instead of implying all books share those completed comparisons.

The full-edition validator checks only configured expanded books. A source-mode
PASS does not validate new Numbers, Deuteronomy or Joshua pilot files. Before
claiming a partial chapter checkpoint, use explicit range checks on those
manuscripts, reading maps, audits, references and planned/produced assets, with
the checked paths and limitations recorded. Use `node source/scripts/validate-pilot.mjs --book BOOK --chapters START-END`
for those drafts. Reports default to stdout; an explicit report directory must
stay outside the checkout. Do not lower canonical book counts or register partial
books to make them pass. See [PILOT-VALIDATION.md](PILOT-VALIDATION.md) for the
exact fragment contract and [PILOT-READINESS.md](PILOT-READINESS.md) for launch
and subsequent milestone requirements. Normal assembly excludes unregistered
canonical book/range research and prophecy fragments.

Install the recorded lockfiles as described in [BUILD-DEPENDENCIES.md](BUILD-DEPENDENCIES.md). The normal HTML build consumes existing artwork/diagrams/fonts; regenerate them only for an intentional visual change. Use `check_offline.mjs` for the recorded desktop/mobile interaction checks.

Run `node source/scripts/validate.mjs --source` for the tracked checkout; it permits only configured release-root PDFs to be absent and writes a separate source report. Full-release validation is the default and requires every PDF. Use `--report-dir DIRECTORY` for exploratory results. `render_pdf.py --all`, `check_pdfs.py` and `package_release.py` consume the same configured inventory through `release-inventory.mjs`. See [BUILD-VALIDATION.md](BUILD-VALIDATION.md) for commands, scope and verified checkpoints. Full teacher comparison remains a separate editorial milestone.

## Release verification

Review independent editorial findings and resolve or document them. Check the corpus hash, chapter coverage, references, illustrations, navigation and offline behavior. Render required PDFs, visually review layout, regenerate manifest/checksums, build the versioned ZIP and verify the archive. Retain complete release artifacts and original artwork. Record actual results and remaining limitations; validation of existing output is distinct from a fresh rebuild.

Use [RELEASE-PACKAGING.md](RELEASE-PACKAGING.md) for the payload boundary and provenance contract. Package a clean published checkpoint, using a distinct rebuild filename. The packager stages public indexed source and configured outputs, independently excludes private research/masters/dependencies/caches, validates the staged release, and generates `SHA256SUMS.txt` plus `REBUILD-PROVENANCE.json` there. It preserves source reports and historical archives. Check the real extracted archive before delivery; record its source commit, hash and durable artifact references in a subsequent documentation checkpoint. A tested packager alone does not establish that a real release was packaged or preserved.

## New-chat starters

For the current coordinator task:

> Continue Bible Study Guide in bentlema/bible-study-guide. Inspect live main, open PRs, branches/worktrees, recent commits and local changes; preserve newer work and do not assume a prior filesystem, MacBook or private source cache. Read AGENTS.md, current context/status/workflow/plan, coordinator and book handoffs, BUILD-VALIDATION.md, PILOT-READINESS.md, PILOT-REVIEW.md, PILOT-TEACHER-COMPARISON.md, PILOT-VALIDATION.md, ASSET-INVENTORY.md, docs/qa/pilot-review-2026-12-04.json and docs/qa/numbers-teacher-comparison-2026-12-04.json from live main. Read actual manuscripts/fragments/review/handoff from the live assigned book branch; current shared main instructions override older shared files retained there. Latest published book references: Numbers 5b49a18f680658a2082c7ce98318732f427e5160; Deuteronomy c7b2d8335dc837dfba27bc617a2217b57e1feb24; Joshua c1fb0bbf03ac0bc816afce50332bc98be47ef970. Read the actual current main checkpoint; all recorded SHAs are references, never reset targets. The historical independent reviews remain complete-with-open-findings: 13 resolved, ten deferred, zero blocking. Numbers initial comparison is published: selected Breaker captions 11:41–14:57 and Missler article HTML paragraphs 1–5 plus selected static bigcamp image; two content sources, seven access-only entries, five comparisons, no complete chapter/session/series or audiovisual review. All six Numbers findings remain deferred, including major NUM-REV-006. Its private bundle BSG-NUM-01-04-SOURCES-2026-12-04 has one saved/restored durable copy; a second independent durable copy is required and fully_preserved remains false. Resume the separately bounded Deuteronomy 1–4 official teacher-source access and initial comparison, recording actual successor, live starting commit and exact owned paths before edits. If an authorized missing Numbers source is supplied first, prioritize a specifically bounded Numbers follow-up. Establish the additional comparison record’s contract, preserve historical review bytes, distinguish discovery/captions/audio-video/selected coverage, and use the explicit assigned-book range validator plus separate evidence review. Do not begin Joshua comparison, chapter 5+, visual production, offline rendering, integration or release work. Preserve immutable KJV, completed assets, canonical IDs, edition isolation, historical evidence/tags/archives and the frozen rebuild. Inventory and privately preserve new dependencies, verifying actual save/restore and independent-copy counts. Publish and verify coherent book/coordinator checkpoints, update all six handoff fields, and automatically supply the next-chat prompt with the actual latest published coordinator/book commits.

For an assigned book:

> Continue the assigned book from the branch and source commit recorded in its handoff. Read AGENTS.md, the shared project context/workflow and that book's handoff first. Confirm ownership and tools, resume the next incomplete milestone, preserve completed work, record reviewed sources and missing materials, push the checkpoint, preserve non-Git assets and update the handoff.
