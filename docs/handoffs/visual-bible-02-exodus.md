# Exodus Visual Bible — handoff

Last updated: 2026-12-05 (America/Boise).
Status: incomplete; scoped reuse review published, new-painting generation blocked, gallery integration pending.
Owner and assigned scope: Exodus only (40 chapters and every meaningful subsection).
Branch: `visual-bible/02-exodus`; created remotely via GitHub connector, no local Git worktree available.

## 1. Starting version

- Reference study-guide edition: 1.3.0.
- Task starting live main: `58611adb554a9f019bb5d9939a6bee2d27821c75`. Open PR #3 (Painted Atlas v1) is unrelated and untouched.
- Missing Visual Bible baseline: historical `visual-bible/collection-01` at `5decd300fa710bf9cbf8ca39f6987da44c99cf70`, reported 221 paintings, complete Genesis 1–4 subsection artwork. GitHub branch and exact commit queries failed (404/422); main lacks `visual-bible.html`, `source/visual-bible/sections.json`, `docs/visual-bible/README.md` and `docs/handoffs/visual-bible.md`. No previous local worktree was accessible; direct Git network resolution failed. Library title search found the prompt pack but not the collection. This is not proof that the collection has been lost. Recover the exact baseline or its newer successor before rebuilding shared catalogs.
- Owned paths: this handoff and `source/visual-bible/reuse-exodus.json`; subsequent Exodus artwork, review and scene-plan paths after recovering schema. Shared catalogs/builders/indexes and other books remain read-only. No new empty gallery created.

## 2. Completed work

| Deliverable | Exact completed scope | Evidence |
|---|---|---|
| Existing chapter openings | 40/40 registry records; actual JPEGs for chapters 1–4 individually fetched and visually inspected; other 36 not freshly file-verified | `source/data/artwork-plan.json`; `assets/paintings/exodus-01.jpg` through `exodus-04.jpg` |
| Primary subsection inventory | 228 Reading map rows confirmed across the 40 existing chapter manuscripts; counts 47, 50, 65, 66 for chapters 1–10, 11–20, 21–30, 31–40 | `source/exodus-chapters/01.md`–`40.md`; per-chapter counts in reuse record |
| Passage-specific review | 3 suitable reuse assignments, 1 deferred; actual text of Exodus 1–4 retrieved from PCE bytes and reviewed; exact chapter 1–4 ranges checked | [reuse-exodus.json](../../source/visual-bible/reuse-exodus.json), published `5986e68c7fc9f049da8cfcb77c6686b7ee63c7b9` |
| New generated art | 0; one attempted generation returned an error without an image | No new asset or finished-art claim |
| Independent review | None; direct single-reviewer inspection only | Reuse record |
| Integration | None verified; 0 new gallery registrations, 3 explicit reuse assignments in scoped interchange record pending catalog reconciliation | Missing collection |

The existing manuscripts, teacher comparison and initial verse audits are not new deliverables of this task. No corpus bytes, prior painting files or other books were changed.

## 3. Outstanding work

- Earliest new painting: Exodus 1:1–7. Next gaps in chapter 1: 1:15–19 and 1:20–22. Of 228 mapped divisions, 225 remain without a reviewed reuse assignment or a newly generated painting in this branch; no gallery registration can be verified until the baseline is recovered. Recheck for newer coverage before assuming these gaps remain.
- Exodus 4:18–23 reuse deferred: the opening has an additional apparently young female figure not identified by the passage. Preserve accepted chapter image; commission a separate painting or document a reviewed resolution.
- Recover original 221-art collection (or its real successor), existing subsection IDs, schema, builder, master files, and authoritative scene plans. Do not assume prior files are accessible. Original masters of reused JPEGs were not recovered in this session.
- Image tool attempted once for new Exodus 1:1–7 artwork, but reported missing image target; no image returned. No retry or alternative paid image service used. Use a working new-image generation capability in the next session, and ensure exact file bytes are available for preservation.
- No independent review, fresh gallery build, offline browser run, generated-index check or new private backup was completed. Full 228-range verse partition validation against corpus remains to be run; count verification and first four chapters' ranges are separate.

## 4. Editorial decisions

| Decision | Rationale | Status |
|---|---|---|
| Reuse 1:8–14 | Actual chapter opening depicts brickmaking and taskmasters, not the earlier pre-oppression population growth | Suitable, integration pending |
| Reuse 2:1–4 | Actual basket and watching sister depict the concealment rather than Pharaoh's daughter's discovery | Suitable, integration pending |
| Reuse 3:1–6 | Actual barefoot shepherd, burning unconsumed bush and flock | Suitable, integration pending |
| Do not yet reuse 4:18–23 | Additional unidentified figure | Deferred |
| Separate reuse record | Recovered gallery schema/section IDs unavailable; avoid speculative change to shared catalogs | Adopted |
| First new painting 1:1–7 | A generational composite of Jacob's family becoming a numerous people in Egypt, before bondage; no exact census portrayal or named historical reconstruction | Proposed scene, no painting |

Use refined traditional watercolor with delicate engraved pen detail on warm ivory parchment; warm ochre, muted olive, dusty blue, soft light and natural color; approximately 16:9; no text or modern objects. Distinguish instructions from completed tabernacle construction, and use separately identified deterministic diagrams for precise geometry. Preserve existing Scripture divisions and editorial framework.

## 5. Source records

- `source/data/books.json` verified Exodus, slug exodus, 40 chapters at starting main.
- `source/data/TEXT-PCE.txt` fetched as base64 because Windows-1252 corpus is not UTF-8. Actual Git blob `6d599524ddd617893056b37e66894ac87430d06d`, decoded byte length 4,492,936. Exodus 1–4 verses read from original bytes; no source change. Required existing PCE SHA-256 in AGENTS: `ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5`; not freshly computed.
- All forty `source/exodus-chapters/NN.md` Reading maps fetched at starting commit; detailed artwork review limited to 1–4.
- Actual visual references `assets/paintings/genesis-01.jpg`, `genesis-03.jpg`, and `exodus-01.jpg`–`exodus-04.jpg` viewed. Four Exodus viewing-copy hashes, Git blob IDs, dimensions, captions/alt for accepted reuse, limits and provenance in reuse record. SHA-256 computation checked with standard abc test vector.
- `AGENTS.md`, `docs/PROJECT-CONTEXT.md`, `docs/STATUS.md`, `docs/WORKFLOW.md`, `source/PROJECT-PLAN.md`, `docs/handoffs/TEMPLATE.md` fetched from current main. Missing Visual Bible-specific documents were not treated as read. No new teacher-source or independent review claims.

## 6. Next action

Recover and publish the actual Visual Bible collection or newer successor through the coordinator, preserving all accepted bytes and IDs; if available, reconcile the three inspected reuse assignments against existing section records. In a working image-production environment generate and inspect the first missing scene, Exodus 1:1–7. Save the exact original and viewing copy, real prompt, SHA-256, dimensions, passage ID, caption/alt, interpretation limits and review status. Then continue the earliest actual gaps in order. Do not block art production on unrelated Numbers navigation or full study-guide build. If shared integration remains unavailable, preserve scoped assets and exact integration instructions.

## Verification and preservation checkpoint

- Actual first reuse-record commit: `5986e68c7fc9f049da8cfcb77c6686b7ee63c7b9`; this handoff is a subsequent commit on the same branch. Verify current branch head after publication.
- Existing reading-map inventory and 4 actual JPEGs checked; no independent reviewer, local build, browser run or new original master.
- Coordinator: resolve recovered catalog stable IDs by exact book/chapter/start/end; register three records marked suitable using their existing immutable opening artwork IDs and paths (or byte-identical recovered gallery assets). Do not auto-import the interim reuse JSON as an artworks-*.json manifest. Retain chapter opening registrations. Reject duplicates and reconcile newer accepted work. Rebuild one shared gallery from latest combined sources; verify offline links and actual local assets.
- No force push, no changes to main, no new private-source uploads or backup claims. No new painting is counted. Resume with updated six-field handoff and a self-contained next-chat prompt at every checkpoint.
