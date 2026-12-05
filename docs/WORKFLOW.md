# Session, branch and integration workflow

## Start a session

Read [AGENTS.md](../AGENTS.md), [PROJECT-CONTEXT.md](PROJECT-CONTEXT.md), [STATUS.md](STATUS.md), the [continuing editorial plan](../source/PROJECT-PLAN.md) and the assigned handoff. Inspect the actual branch/commit, prior diffs and current files. [PR #1](https://github.com/bentlema/bible-study-guide/pull/1) merged the migration into `main` at `2d580dc1f0c2f819d7e196d1d40e283d6363155e`. Inspect live main and any task PR before selecting the working branch; preserve newer commits and local changes. Historical source/rebuild tags are defined in [BASELINE-PROVENANCE.md](BASELINE-PROVENANCE.md).

Use [CONTINUITY-PLAN.md](CONTINUITY-PLAN.md) for the accepted ChatGPT/Git/optional-Codex arrangement and conversation roles. Confirm Git access, image generation, transcript tools and private assets needed for the task are actually available. A fresh chat or different environment must not assume access to the prior workspace or full conversation. Retrieve a verified private asset bundle only when needed. Preserve finished artwork instead of regenerating it to compensate for a missing cache.

## Book workers

[Pilot readiness](PILOT-READINESS.md) is complete. Separate branches/worktrees for `book/04-numbers`, `book/05-deuteronomy` and `book/06-joshua` were published from reviewed tooling merge `954519ecdcd92d25eb2121eedff5fa07a17d6e98`. Actual worker/start/path records are in their handoffs. The workers completed read-only launch acknowledgments and stopped; content has not started. Inspect live branches/worktrees before resuming. If a new session needs successor workers or different local paths, record that ownership transfer and live starting SHA before independent edits. Never reset to the historical creation SHA. The first batch is these three books, with Numbers first in canonical priority; do not wait for all 36 Numbers chapters before allowing assigned independent pilot work.

Use small chapter batches; the first three pilots are chapters 1–4 each, with later ranges adapted to complexity. Follow the actual style in `source/leviticus-chapters/01.md`. Keep a complete reading map, exposition, prophecy/Messianic classifications, cross-references, study questions and specific source notes. Confirm all Scripture anchors against the immutable KJV. A large book such as Psalms can have chapter-group workers under one book coordinator, with disjoint paths and one integration owner.

Existing conventions and proposed book-specific fragments:

- `source/<slug>-chapters/NN.md`: two-digit chapter filenames for the current books and heading `# <Book> <chapter>: <title>`. Shared configuration defaults to enough digits for the full book, so Psalms uses `001.md` through `150.md`; confirm the configured convention in the book handoff before starting.
- `source/data/<slug>-audit-NN-NN.json`: chapter objects with chapter, chapter_title, reviewed_verses and passages; model on actual audited Leviticus files.
- `source/data/research-<slug>-NN-NN.json`: source records with actual review scope, stable IDs and locators.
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

Transfer new masters, raw research and other non-Git dependencies into a durable private bundle with a manifest/checksum. Record the non-sensitive bundle ID, associated source commit and verification result in the handoff. A local Git commit that has not been pushed, an ignored file, or a reference in chat is not proof of remote preservation. If backing up a dependency is incomplete, record that gap explicitly.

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

> Continue Bible Study Guide in bentlema/bible-study-guide. PR #1 merged at 2d580dc1f0c2f819d7e196d1d40e283d6363155e; subsequent coordinator documentation is on main. Inspect live branch/PR state and preserve newer work; the recorded SHA is a historical integration reference, never a reset instruction. Read AGENTS.md, docs/PROJECT-CONTEXT.md, docs/STATUS.md, docs/WORKFLOW.md, source/PROJECT-PLAN.md, docs/handoffs/00-coordination.md, docs/BUILD-VALIDATION.md, docs/BASELINE-PROVENANCE.md, docs/PILOT-READINESS.md and the three pilot handoffs. Pilot tooling merged in PR #2 at 954519ecdcd92d25eb2121eedff5fa07a17d6e98; the subsequent launch checkpoint records three published branches/worktrees and actual worker acknowledgments. Resume the next bounded milestone: first Numbers, Deuteronomy and Joshua 1–4 manuscripts, initial audits, actual source records, passage proposals and visual plans on their isolated branches. Read docs/PILOT-VALIDATION.md and docs/qa/pilot-launch-2026-12-04.json; record successor ownership/live starting SHAs before new-session edits. Use repository records, retain the frozen archive and update handoffs at verified checkpoints. Commit/push coherent milestones and always provide the next-chat prompt with the latest published checkpoint.

For an assigned book:

> Continue the assigned book from the branch and source commit recorded in its handoff. Read AGENTS.md, the shared project context/workflow and that book's handoff first. Confirm ownership and tools, resume the next incomplete milestone, preserve completed work, record reviewed sources and missing materials, push the checkpoint, preserve non-Git assets and update the handoff.
