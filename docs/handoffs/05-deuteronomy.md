# Deuteronomy — book handoff

Last updated: 2026-12-04. Status: original overview complete; detailed expansion not started. Full book: 34 chapters. Assigned first scope: **chapters 1–4**. Actual session owner: `/root/deuteronomy_pilot`. Read-only launch acknowledgment is complete; the first manuscript milestone has not started and no worker is continuing in the background. This handoff follows [TEMPLATE.md](TEMPLATE.md).

## 1. Starting version

- Historical source baseline: edition 1.3.0, commit `56433c805834a151bf970dae9e9d2596bd91df5a`.
- Integrated source baseline: `main`, merge commit `2d580dc1f0c2f819d7e196d1d40e283d6363155e`; [PR #1](https://github.com/bentlema/bible-study-guide/pull/1) is merged. Inspect live history and preserve newer work.
- Published pilot branch: `book/05-deuteronomy`. It was created from reviewed tooling merge `954519ecdcd92d25eb2121eedff5fa07a17d6e98` on `main`, after [PR #2](https://github.com/bentlema/bible-study-guide/pull/2) merged.
- Actual assigned worker: `/root/deuteronomy_pilot`; completed read-only launch acknowledgment and stopped before content work.
- Actual worktree: `/workspace/scratch/6b3ec4fc30aa/book-05-deuteronomy`.
- Actual task/branch starting SHA: `954519ecdcd92d25eb2121eedff5fa07a17d6e98`. Local HEAD and the remote pilot branch matched this SHA and were clean at preflight. The subsequent launch documentation may advance the branch by fast-forward; record its live content-starting HEAD when drafting begins. No recorded SHA authorizes resetting newer work.
- A new session must inspect live state and explicitly resume or transfer this ownership in the handoff before independent chapter edits. Recreate the worktree from the inspected branch if this session path is unavailable; its filesystem location is not a recovery dependency.

Read [AGENTS.md](../../AGENTS.md), [PROJECT-CONTEXT.md](../PROJECT-CONTEXT.md), [STATUS.md](../STATUS.md), [WORKFLOW.md](../WORKFLOW.md), [CONTINUITY-PLAN.md](../CONTINUITY-PLAN.md), [PILOT-READINESS.md](../PILOT-READINESS.md), [PILOT-VALIDATION.md](../PILOT-VALIDATION.md) and [source/PROJECT-PLAN.md](../../source/PROJECT-PLAN.md). Before drafting, read `source/books/05-deuteronomy.md`, the Leviticus manuscript/audit examples identified in readiness, and every assigned verse in the immutable KJV.

## 2. Completed work

- The original Deuteronomy overview, source records and book-opening painting are preserved in the integrated edition.
- The pilot branch is published, its separate worktree exists, and actual worker/start/path ownership is recorded above. The worker independently acknowledged its assignment after reading the repository instructions, validator contract and existing overview.
- Verified pilot tooling is available. The stdout-only `Deuteronomy` 1–4 check returned the expected exit 1 / FAIL for absent drafts: 161 expected verses, 0 mapped, 0 audited, 23 missing-material/related diagnostics, `complete_book: false` and `release_ready: false`. This is an expected negative preflight, not a failed manuscript milestone.
- The immutable KJV checksum matched. The worktree stayed clean before/after acknowledgment; no manuscript or fragment was written. [Launch evidence](../qa/pilot-launch-2026-12-04.json) records the actual observations.
- Canonical verse counts for chapters 1–4 were checked against the bundled KJV: **46, 37, 29, 49**, totaling **161 verses**. This count check is not an initial editorial audit of those verses.
- No expanded chapter, new painting/diagram, teacher-series comparison or new private bundle was produced by this preparation.

Preserve `source/books/05-deuteronomy.md` and `assets/paintings/book-05-deuteronomy.jpg`. Coordinate any overview edit; do not reconstruct existing material from conversation.

## 3. Outstanding work

- [x] Coordinator publishes verified partial-range checks and establishes the isolated pilot branch/worktree; actual worker/start/path acknowledgment is recorded.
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

The next task is the **first Deuteronomy 1–4 draft checkpoint**, owned by the
worker recorded above (or an explicitly recorded successor). Inspect live
branch/PR/worktree state and preserve newer changes. Read every assigned verse
in the immutable KJV and the existing Leviticus manuscript/audit examples, then
produce the four substantive manuscripts, complete reading maps and initial
audit, actual reviewed-source records, register proposals and planned visuals.
Use the exact paths below and the concrete fields in
[PILOT-VALIDATION.md](../PILOT-VALIDATION.md).

Run from this book's worktree:

```bash
node source/scripts/validate-pilot.mjs --book Deuteronomy --chapters 1-4 --report-dir /tmp/bsg-deuteronomy-pilot-01-04
```

The first acceptance target is a structural PASS covering all **161 verses**,
with a checked diff and honest source scope, committed and pushed to
`book/05-deuteronomy`. Update all six handoff fields and record the live starting and
published draft SHAs. Keep this partial book outside edition configuration;
submit integration proposals without modifying shared generated outputs.

Stop at that bounded draft milestone. Painting generation/visual review,
independent editorial review, teacher comparisons and private bundle/restore
verification remain separately pending. Preserve any newly collected private
research or masters according to the asset policy and report actual gaps.
Provide the ready-to-paste next-chat continuation prompt after the checkpoint.

## Ownership and preservation record

The assigned worker owns only the following first-batch paths; subsequent chapter ranges need an updated assignment:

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
| Actual pilot branch/worktree/worker | `book/05-deuteronomy`; `/workspace/scratch/6b3ec4fc30aa/book-05-deuteronomy`; `/root/deuteronomy_pilot` |
| Actual task starting SHA | `954519ecdcd92d25eb2121eedff5fa07a17d6e98` (reviewed tooling merge; preserve later fast-forwards) |
| Last tested chapter milestone / commit | No manuscript yet; read-only launch check at `954519ecdcd92d25eb2121eedff5fa07a17d6e98` correctly rejects missing drafts |
| Publication of this handoff | Pilot-launch documentation checkpoint on main, also fast-forwarded into the clean pilot branches; inspect live history for its actual published SHA |
| New asset/master inventory | None |
| Private incremental bundle / checksum / restore test | None; first new-asset milestone must record actual preservation and any gaps |
| Integration notes | Book-specific fragments only; shared range tooling is merged in PR #2. No partial edition registration, shared output or new release generated |
