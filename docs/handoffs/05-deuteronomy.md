# Deuteronomy — book handoff

Last updated: 2026-12-04. Status: original overview complete; detailed expansion not started. Full book: 34 chapters. Reserved first scope: **chapters 1–4**. The Deuteronomy pilot worker role is reserved, not running or assigned to an actual worker. This handoff follows [TEMPLATE.md](TEMPLATE.md).

## 1. Starting version

- Historical source baseline: edition 1.3.0, commit `56433c805834a151bf970dae9e9d2596bd91df5a`.
- Integrated source baseline: `main`, merge commit `2d580dc1f0c2f819d7e196d1d40e283d6363155e`; [PR #1](https://github.com/bentlema/bible-study-guide/pull/1) is merged. Inspect live history and preserve newer work.
- Planned pilot branch/worktree: `book/05-deuteronomy`; **not established or published** at this checkpoint.
- Actual worker, task starting SHA and worktree: **unassigned**. After the preparation milestone, the coordinator records these from the latest reviewed `main` descendant before independent edits. The integration baseline above does not authorize resetting later work.

Read [AGENTS.md](../../AGENTS.md), [PROJECT-CONTEXT.md](../PROJECT-CONTEXT.md), [STATUS.md](../STATUS.md), [WORKFLOW.md](../WORKFLOW.md), [CONTINUITY-PLAN.md](../CONTINUITY-PLAN.md), [PILOT-READINESS.md](../PILOT-READINESS.md) and [source/PROJECT-PLAN.md](../../source/PROJECT-PLAN.md). Before drafting, read `source/books/05-deuteronomy.md`, the Leviticus manuscript/audit examples identified in readiness, and every assigned verse in the immutable KJV.

## 2. Completed work

- The original Deuteronomy overview, source records and book-opening painting are preserved in the integrated edition.
- The integration base, reserved role, first chapter scope and owned-path contract are recorded here. Branch creation, worker assignment and range-scoped verification tooling remain pending.
- Canonical verse counts for chapters 1–4 were checked against the bundled KJV: **46, 37, 29, 49**, totaling **161 verses**. This count check is not an initial editorial audit of those verses.
- No expanded chapter, new painting/diagram, teacher-series comparison or new private bundle was produced by this preparation.

Preserve `source/books/05-deuteronomy.md` and `assets/paintings/book-05-deuteronomy.jpg`. Coordinate any overview edit; do not reconstruct existing material from conversation.

## 3. Outstanding work

- [ ] Coordinator implements and verifies checks for partial pilot ranges, then establishes/publishes the pilot branch and records an actual worker/start SHA.
- [ ] First drafting checkpoint: four manuscripts (1–4), complete reading maps and initial verse audit, reviewed-source records, passage proposals and visual plan.
- [ ] Remaining chapter manuscripts 5–34 and their audits, in later bounded assignments.
- [ ] Matching original chapter paintings, useful diagrams, provenance, visual review and private master preservation.
- [ ] Independent review of verse coverage, difficult passages, interpretive distinctions, citations and visual accuracy.
- [ ] Specific comparisons with applicable Breaker/Missler teaching and Morris/CMI where relevant; unavailable materials and caption/audio/visual limitations recorded.
- [ ] Coordinator integration of complete book files, artwork registrations, indexes and combined registers; offline HTML/PDF review and verified versioned release.

Specific teacher access has not been assessed for this expansion. Record it honestly; missing teacher access does not prohibit original Scripture-grounded drafting after pilot preparation. Catalog discovery is not completed content review. Existing teacher/editorial gaps elsewhere remain pending.

## 4. Editorial decisions

The initial 1–4 range replaces the earlier tentative 1–6 proposal. The opening historical discourse and its concluding exhortations provide a coherent four-chapter boundary. The first manuscript/audit/visual-plan checkpoint does not complete chapter artwork, independent review, full teacher comparison or a book release.

Apply the shared exact-KJV, young-earth/no-gap and dispensational/pretribulational/premillennial requirements. Distinguish explicit text, prediction, promise, warning, New Testament fulfillment, typology and inference. No new book-specific interpretation was adopted in this preparation; record later decisions with evidence and unresolved alternatives.

Existing entry `P0674` covers Deuteronomy 4:25–31. Record whether proposed work refines that entry or adds a distinct passage; do not append a duplicate or change its canonical ID. Preserve the overview’s distinction between covenant distress, the latter days and a proposed final seven-year timetable.

## 5. Source records

The historical overview and its existing source records remain the starting material. This preparation consulted repository instructions, the actual manuscript/audit/research/artwork conventions, existing passage-register entries and canonical verse counts. It reviewed no new Deuteronomy teacher content and did not claim to read and audit every assigned verse.

Use `source/data/research-deuteronomy-01-04.json` for sources actually reviewed. Follow the provenance contract in [PILOT-READINESS.md](../PILOT-READINESS.md): author/title/URL or local source identity, exact pages/sections/timestamps, date and medium, passage scope, use and limitations. Keep raw private research outside public Git. A URL alone does not establish review.

## 6. Next action

The **coordinator** first implements and verifies meaningful range-scoped pilot checks in shared scripts, without changing `edition-config.json`. Ordinary `validate.mjs --source` currently validates only the integrated books and cannot establish that these unregistered drafts passed. See the specific checks and failure cases in [PILOT-READINESS.md](../PILOT-READINESS.md).

After publishing that preparation, inspect the latest reviewed `main` descendant, establish/publish the three pilot branches/worktrees, and record this book’s actual worker and starting SHA. Only then begin Deuteronomy 1–4 manuscripts, audit, reviewed-source records, passage proposals and visual plan. Stop at a verified, pushed four-chapter draft checkpoint; keep artwork, independent review, teacher comparisons and preservation gaps explicit. Provide the required ready-to-paste continuation prompt with the latest published SHA and next action.

## Ownership and preservation record

Once assigned, this role owns only the following first-batch paths; subsequent chapter ranges need an updated assignment:

| Deliverable | Owned path |
|---|---|
| Manuscripts | `source/deuteronomy-chapters/01.md` through `04.md` |
| Initial audit | `source/data/deuteronomy-audit-01-04.json` |
| Reviewed sources | `source/data/research-deuteronomy-01-04.json` |
| Register proposals | `source/data/prophecy-deuteronomy-01-04.json` |
| Painting plan | `source/data/artwork-plan-deuteronomy-01-04.json` |
| Diagram plan/provenance | `source/data/visuals-deuteronomy-01-04.json` |
| Actual painting review, when performed | `source/data/artwork-validation-deuteronomy-01-04.json` |
| Finished chapter paintings, when produced | `assets/paintings/deuteronomy-01.jpg` through `deuteronomy-04.jpg` |
| This continuity record | `docs/handoffs/05-deuteronomy.md` |

Record exact proposed `assets/deuteronomy-*.svg` names before creating diagrams. The shared readiness document defines schemas, visual acceptance and private bundle/restore requirements. The coordinator assigns independent review and any additional review-file path; an author’s initial audit is not independent review. Shared scripts/configuration, global registrations, navigation, edition metadata and aggregate/release outputs remain coordinator-owned.

| Checkpoint field | Current state |
|---|---|
| Integrated baseline | `2d580dc1f0c2f819d7e196d1d40e283d6363155e` on `main` |
| Actual pilot branch/worktree/worker | Not established; reserved role only |
| Last tested chapter milestone / commit | None; drafting awaits preparation |
| Publication of this handoff | Part of the coordinator documentation checkpoint after integration; inspect live history for its actual published SHA |
| New asset/master inventory | None |
| Private incremental bundle / checksum / restore test | None; first new-asset milestone must record actual preservation and any gaps |
| Integration notes | Book-specific fragments only; no shared output or new release generated |
