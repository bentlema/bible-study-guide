# Numbers — Visual Bible handoff, checkpoint 01

Last updated: 2026-12-05 (America/Boise).
Status: partial artwork production and recovery; **not complete, not integrated**.
Owner and scope: isolated Visual Bible artwork for Numbers 1–36 only; separate from the manuscript and navigation tasks.
Branch: `visual-bible/04-numbers`; actual published documentation checkpoint; no local Git checkout available in this runtime.

## 1. Starting version

- Initial live main inspected: `58611adb554a9f019bb5d9939a6bee2d27821c75`. Main advanced during work to `d2ef71571dc5bf07f939b77b6b4346dbd3c9dcc1`, whose chapter-expansion-priority changes were inspected. New isolated branch created from that latter SHA; do not reset to it.
- Numbers manuscript source: `book/04-numbers` at `c98ab70e96202522ba22666b25b8ba21bd7fd738`; includes published chapters 1–8. Prior accepted 1–4 visuals remain unchanged. No open PR was found in initial inspection. Other Visual Bible book branches appeared during work; shared integration is coordinator-owned.
- Prior Visual Bible collection: `visual-bible/collection-01`, `5decd300fa710bf9cbf8ca39f6987da44c99cf70`, reported 221 paintings including Genesis 1–4 subsections and four reused Numbers openings. Neither ref/commit nor gallery README, shared handoff, catalogs or HTML were accessible on GitHub; prior workspace absent. Library search found prompt pack, not the full collection. Do not replace this missing baseline with an empty gallery.
- Exact owned paths this checkpoint: `docs/visual-bible/numbers-scene-inventory-01.json` and this separate handoff. No manuscript, source corpus, existing painting, global index, navigation, or builder changed.

## 2. Completed work

| Deliverable | Exact completed scope |
|---|---|
| Chapter openings | Four previously accepted JPEGs, Numbers 1–4, visually inspected directly from manuscript branch; 4/36. No new opening made. |
| Section mapping | 69 established primary reading-map rows covering all 361 verses of Numbers 1–8. Exact pinned manuscript sources, titles, ranges and partition checks in scene inventory. 9–36 not yet mapped. |
| Explicit subsection reuse | Four actual prior paintings inspected against Numbers 1:5–16, 2:1–2, 3:49–51 and 4:15–20 respectively. Reuse proposals checked; not yet registered. |
| New painting | One actual 1672 × 941 generated PNG, Numbers 1:1–4, ID `numbers-001-v001-v004`, with optimized JPEG, producer visual review and metadata. Archived, not published to Git. |
| Rejected variants | Two attempts at Numbers 1:17–19 rejected (camp overlook; multi-panel mosaic). Exact originals retained; neither counts as coverage. |
| Independent review | Existing four paintings have historical independent acceptance; new candidate has producer review only. |
| Integration | Not performed. No active manifest, generated gallery, browser test, or new edition. |

## 3. Outstanding work

- Next missing scene: **Numbers 1:17–19**, the assembled congregation declaring family descent. Remaining chapter 1 primary ranges 1:20–43, 1:44–46, 1:47–53, 1:54 also missing. The inventory enumerates all 64 known gaps among the mapped 69 rows (four reuse assignments and one new locally reviewed candidate). No claim of coverage for chapters 9–36; 32 chapter openings remain.
- Recover actual existing Visual Bible baseline including assets, chapters/sections catalogs, builder/schema, review records and stable IDs. Missing baseline prevents registration/integration but not carefully scoped future art generation.
- Publish original and optimized candidate via a permitted binary-capable Git environment. CLI network/DNS unavailable here; GitHub connector can publish text but no supported bridge from local image bytes to Git binary upload was established. New image exact original and viewing copy are in verified saved archive, not in branch.
- New independent visual review pending. Generator did not reliably follow corrective scene brief; exact internal generation prompt unavailable (returned prompt metadata empty). Retain actual intended briefs and returned descriptions honestly.
- Offline build, asset link and browser checks remain unrun because existing gallery is unavailable. Do not turn this into browser infrastructure work. No change to deferred navigation work or prior private-copy claims.

## 4. Editorial decisions

- Preserve all accepted chapter paintings with original provenance; four checked subsection reuse mappings are narrowly scoped, never blanket chapter coverage.
- The first new scene depicts receipt of the census command, not the later assembly or second census. Moses's posture, appearance, sanctuary textiles and furnishings are illustrative, not stated in Scripture; LORD not depicted bodily.
- Exact camp compass arrangement belongs in the previously checked deterministic camp/departure diagram, not an artistic scene. Do not conflate the two censuses or different generations. Preserve manuscript partitions and stable IDs; range keys in inventory are provisional locators, not newly invented canonical section IDs.
- Reject visually wrong output; no cropping a composite into fake individual chapter paintings. Do not activate a guessed gallery manifest.
- Main is coordinator-owned; do not import unrelated manuscript changes or overwrite shared catalogs/HTML. New branch is documentation-only until binary upload and reconciliation.

## 5. Source records

- `source/data/TEXT-PCE.txt` fetched in base64 at manuscript ref; Git blob `6d599524ddd617893056b37e66894ac87430d06d`. Extracted all 1,288 Numbers verse locators and chapter counts; read complete chapter 1 and exact reuse passages 2:1–2, 3:49–51, 4:15–20. No new full text SHA-256 calculation claimed; immutable required SHA-256 is `ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5`. Corpus never edited.
- `source/data/books.json`: number 4, slug numbers, 36 chapters.
- Actual `source/numbers-chapters/01.md` through `08.md` Reading map rows parsed; ranges verified contiguous, nonoverlapping, exact chapter endpoints. This is structural map review, not fresh substantive review of all 361 verses.
- Actual reference JPEGs `assets/paintings/genesis-01.jpg`, `genesis-03.jpg`, `exodus-03.jpg` and `numbers-01.jpg` through `numbers-04.jpg` inspected. Existing visual provenance from `source/data/artwork-plan-numbers-01-04.json` and `source/data/visuals-numbers-01-04.json`; use existing `artwork-validation-numbers-01-04.json` for historical acceptance.
- Scene inventory `docs/visual-bible/numbers-scene-inventory-01.json` committed at `72db802cf46f1e38dc8274b3ea344e171fd36044`; contains source blob IDs, exact reading-map rows, original and viewing-copy hashes, generation IDs, limits and proposed reuse references.
- Archive `Visual-Bible-Numbers-checkpoint-01.zip`, 11,835,385 bytes, SHA-256 `4305b6a3558e18ee8906b501e619d30e179ae69c6a9a61e3d8b9266394cbe47b`, six files. Saved to user Library, restored byte-for-byte, all ZIP members verified. Original PNG SHA-256 `0b47a4bd137c47298a261b96ea312b990277541b49bb1eae9a154f26e1173a2d`; optimized JPEG SHA-256 `f33a1c2f22d0fbee387deeba593d5843ea42461507006d8aa30b1594ed88e380`. No second independent durable copy or Git binary publication claimed. Rejected variants retained outside active gallery.

## 6. Next action

Inspect live branches/PRs and recover actual existing collection. Read current AGENTS.md, docs/PROJECT-CONTEXT.md, docs/STATUS.md, source/PROJECT-PLAN.md, docs/visual-bible/README.md and docs/handoffs/visual-bible.md where available, this handoff, current manuscript handoff, and scene inventory. Restore the exact checkpoint archive by name/hash, verify original and JPEG, reconcile existing stable IDs and accepted reuse before binary publication. Continue with a **single new wide painting for Numbers 1:17–19** (adult man declaring family descent to Moses and Aaron; restrained close grouping, recorder illustrative, no lettering, distant camp). Inspect actual generated image; do not count camp panoramas or montage as this passage. Then finish chapter 1 gaps and continue in canonical order to chapter 36, with full passage reading and exact metadata, hashes and honest review status. Map chapters 9–36 from current authoritative manuscript Reading maps or Scripture where absent. Preserve originals, corrections and prior images; use book-scoped contributions and a single coordinator integration rebuild of existing offline gallery. At each checkpoint record actual counts, publication and gaps, update this handoff, and include a self-contained next-chat prompt. Historical hashes are references, not reset instructions.

## Verification and preservation checkpoint

- Source changes: isolated branch text-only; exact scene-inventory commit above. Handoff containing commit recorded by Git history and final response, not self-referential.
- Checks run: exact 8 contiguous range partitions; actual 4 pilot image and 3 style-reference visual inspections; complete chapter 1 and four exact reuse-passage source readings; new candidate visual inspection, two rejected attempts; local original byte equality, PNG/JPEG decoding, SHA-256, Git blob hashes and archive ZIP integrity; saved Library restore exact match.
- Checks unrun: new independent reviewer, original gallery schema/IDs/build, asset-link verification in gallery, browser rendering, Git binary readback.
- Integration instructions: coordinator restore baseline, resolve stable IDs, verify no path/ID collision; use four exact existing JPEGs and original provenance. Copy candidate PNG/JPEG only after checking collision hashes. Keep rejected variants outside active catalog. Convert nonactive checkpoint into actual book manifest only after inspecting current schema. Rebuild original `visual-bible.html` and `visual-bible/books/04-numbers.html` once from reconciled combined sources; no second gallery.
