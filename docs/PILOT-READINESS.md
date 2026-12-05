# Numbers, Deuteronomy and Joshua — pilot readiness

## Current checkpoint — accepted Numbers 1–4 HTML pilot

**Numbers 1–4 offline HTML review pilot accepted and delivered.** The exact nineteen-file partial reader contains all four frozen manuscripts, four accepted paintings, two accepted SVGs, five bundled fonts/license, local public source notes and **487 unique KJV verses: 188 assigned plus 299 supporting**. The actual desktop (1440 × 1000) and mobile (390 × 844) browser checks passed with networking disabled, no external requests, missing local resources, browser errors or page overflow. Separate named rendered-layout/content and implementation reviews passed. This is Chromium viewport testing, not a Safari/iPhone-device claim.

Additive tooling is published at [`d38cb1cd5a2a70f4a9089702cfab9b67cdf1c30c`](https://github.com/bentlema/bible-study-guide/commit/d38cb1cd5a2a70f4a9089702cfab9b67cdf1c30c), parent `c840acc3ffc82875e8981fc4401b95998cd29e31`, tree `83f8238b0a394b2b2807856063bfb48aacfb3eb8`. The exact delivered ZIP is **5,529,960 bytes**, SHA-256 **`ac289a5c5e5cfdedfa1a1cba667feefadcdb2de9156cb8df93b7f08e6d202de6`**. Its saved version 0 was restored and all nineteen members verified. [Pilot documentation](NUMBERS-PILOT-EDITION.md) and [the scoped QA/delivery record](qa/numbers-01-04-pilot-html.json) distinguish source validation reuse, fresh implementation/layout/browser acceptance, actual published tooling and exact delivery. Final coordinator publication is verified after the containing commit is created; its actual SHA is carried by the next-chat prompt and separate publication receipt, avoiding self-reference.

**Next bounded action:** Evaluate the actual delivered Numbers 1–4 pilot as a separately bounded coordinator review. Inspect its exact saved/extracted reading artifact, consider Mark’s reading feedback if supplied, and record usability/content-presentation findings and the exact scope of one proposed subsequent assignment. Do not begin PDF, another book, chapter 5+, artwork, complete-book integration or release production during that evaluation. A future implementation assignment needs its own explicit ownership and acceptance contract.

Historical review across 432 verses retains 13 resolved findings, ten deferred findings, and zero blocking findings. Numbers NUM-REV-006–011 remain deferred (006 major), Deuteronomy DEU-REV-005/006 and Joshua JOS-REVIEW-005/006 remain minor/deferred. All six distinct private bundles retain one historically saved/restored copy; every second independent durable copy is pending and every fully_preserved flag remains false. The public pilot ZIP and its restored copy close none of those private-copy gaps.

Numbers remains `26bc82b0fc09135e85557f21bd5e6f650559f686`, Deuteronomy `13771f2371a65e302b4430899739d676a854b6c8`, Joshua `a0fb8b249a2bc5c49d1815b0112e6611de164475`. Their source/assets remain isolated. The integrated 1.3.0 edition, canonical register, edition configuration, immutable KJV, completed assets, historical source/review/visual records and frozen rebuild remain unchanged. No PDF, later chapter, other-book production, new artwork, canonical integration or integrated release was made.

## Historical checkpoint statements below

The following prior records retain their original dates, limits and then-current next actions. The current summary above governs continuation.

Last updated: 2026-12-05 (America/Boise). **Coordinator pilot-readiness and next-assignment review is complete.** The three isolated chapters 1–4 packages have consistent manuscript, historical-review, selected-source and accepted-visual inputs. All 61 per-pilot validation input records and 18 book/main implementation comparisons match; unchanged validation is reused, not rerun. The next separately bounded assignment is the [Numbers 1–4 offline HTML review pilot](NUMBERS-PILOT-EDITION-CONTRACT.md): additive tooling, an isolated nineteen-file reading folder and a verified transport ZIP, with actual offline/layout acceptance. **That implementation has not begun.** Read [the readiness assessment](PILOT-READINESS-REVIEW.md) and [its exact evidence](qa/pilot-readiness-review-2026-12-05.json).

Numbers remains `26bc82b0fc09135e85557f21bd5e6f650559f686` (four paintings/two SVGs), Deuteronomy `13771f2371a65e302b4430899739d676a854b6c8` (four/one), and Joshua `a0fb8b249a2bc5c49d1815b0112e6611de164475` (four/one). Their twelve paintings/four diagrams remain accepted and intentionally unmerged. Historical totals remain 13 resolved / ten deferred / zero blocking across 432 verses, including major NUM-REV-006. Complete teacher comparison, all six second-independent-copy gaps, offline chapter-edition acceptance, complete-book integration and release readiness remain open. The current Chromium wrapper lacks its executable; a functioning browser is a future acceptance gate. Edition 1.3.0, its 117 expanded chapters/183 opening paintings and frozen rebuild are unchanged.

Read [AGENTS.md](../AGENTS.md), [WORKFLOW.md](WORKFLOW.md),
[PROJECT-CONTEXT.md](PROJECT-CONTEXT.md), [STATUS.md](STATUS.md),
[the editorial plan](../source/PROJECT-PLAN.md) and the assigned book handoff.
This document defines the shared preparation and acceptance requirements;
book handoffs record their exact scope, ownership and later evidence. The concrete
validator schema is documented in [PILOT-VALIDATION.md](PILOT-VALIDATION.md).

## First bounded scope

| First-draft successor author (checkpoint complete) | Published pilot branch | First chapter scope | Verses by chapter | Total | Handoff |
|---|---|---|---|---:|---|
| `/root/numbers_draft` | `book/04-numbers` | 1–4 | 54, 34, 51, 49 | 188 | [Numbers](handoffs/04-numbers.md) |
| `/root/deuteronomy_draft` | `book/05-deuteronomy` | 1–4 | 46, 37, 29, 49 | 161 | [Deuteronomy](handoffs/05-deuteronomy.md) |
| `/root/joshua_draft` | `book/06-joshua` | 1–4 | 18, 24, 17, 24 | 83 | [Joshua](handoffs/06-joshua.md) |

The counts were checked against the bundled KJV data at the integrated
baseline. Numbers remains first in canonical priority. These four-chapter
batches replace the earlier tentative 1–6 scopes: they provide bounded tests
of camp/service exposition, Deuteronomy's opening discourse, and Joshua's
commission/crossing narrative without waiting for a complete book.

The first drafting checkpoint comprised manuscripts, an initial verse audit, accurately scoped research records, register proposals and a visual plan on each isolated book branch. Subsequent independent editorial reviews and selected-source comparisons are complete with open findings. All twelve paintings and four deterministic diagrams have now received separate actual independent visual acceptance. Fuller teacher comparison, offline chapter editions and an integrated release remain separate milestones; keep every stage’s status explicit.

## Verified readiness and next bounded milestone

1. **Implemented and verified:** `source/scripts/validate-pilot.mjs` checks an
   explicit book/range using the existing resolver and immutable canonical data.
   [PILOT-VALIDATION.md](PILOT-VALIDATION.md) supplies exact commands, fields and
   result limits; [tooling evidence](qa/pilot-tooling-2026-12-04.json) records the
   success/failure checks and preservation results.
2. **Edition boundary verified:** unregistered canonical book/range research
   and prophecy fragments stay out of normal assembly. Existing output is
   byte-identical; `edition-config.json`, canonical chapter counts and historical
   reports remain unchanged. A pilot PASS never completes a book or release.
3. **Launch verified:** the three remote branches and separate worktrees were
   created from `954519ecdcd92d25eb2121eedff5fa07a17d6e98`. Each assigned worker
   checked its branch/HEAD, canonical counts, immutable hash and clean state,
   then stopped after a stdout-only expected missing-draft FAIL. Actual paths,
   owners and start SHAs are in the book handoffs and
   [launch evidence](qa/pilot-launch-2026-12-04.json). No content work occurred
   before publication of ownership.
4. **First drafts published:** successor ownership was recorded before chapter
   edits at live start `b95c1a6fd75c8ba461b06b26a108d60211a8baae`. All three
   explicit range checks passed with 432 verses mapped and initially audited.
   Actual remote commit/tree identities are in the handoffs and new evidence.
5. **Independent reviews published:** actual separate reviewers completed
   chapters 1–4, resolved 13 findings and retained 10 deferred questions with
   explanations and next actions. One major Numbers subtotal question remains;
   no blocking finding was recorded. Exact scope and hashes are in
   [review evidence](qa/pilot-review-2026-12-04.json).
6. **Numbers initial comparison published:** two specific content sources, seven access-only entries and five comparisons; no complete chapter/session/series review. All six findings remain deferred. Fresh Numbers validation passes 188 verses and 534 references with zero issues; separate evidence review checks the additional record. One private bundle was saved and restored, but the second independent durable copy remains pending.
7. **Deuteronomy initial comparison published:** three reviewed teaching sources, seven access-only entries and six comparisons; both findings deferred; validation 161 verses / 429 references / zero issues.
8. **Joshua initial comparison published:** three reviewed teaching sources, ten access-only entries and five comparisons; both findings deferred; validation 83 verses / 398 references / zero issues. Separate evidence review passed 64 checks and final mechanical confirmation passed 7. Neither chapter/session/series nor audiovisual review is complete.
9. **Numbers visuals published:** four reader JPEGs and two rendered SVGs accepted by `/root/visual_reviewer`; four actual painting findings resolved. Separate generator review passed 17 checks; evidence review passed 39; book publication/preservation review passed 13. Explicit pilot validation passed 188 verses / 534 references / 21 input identities / zero issues. Original manuscripts, historical review and comparison remain unchanged; all six Numbers findings remain deferred. The incremental private visual bundle was saved and exact-version restored; its second independent copy remains pending.
10. **Deuteronomy visuals published:** four reader JPEGs and one rendered SVG accepted by `/root/visual_reviewer`; 232 unique KJV verses read, zero new independent visual defects. Producer/generator corrections are separately recorded. Explicit pilot validation passed 161 verses / 430 references / 20 input identities / zero issues. The separate private bundle has one saved/restored copy and a pending second independent copy.
11. **Joshua visuals published:** four reader JPEGs and one rendered SVG accepted by `/root/visual_reviewer`; 172 unique KJV verses read, final Gilgal painting counted at exactly twelve stones. One independent minor image finding and one producer diagram layout finding were resolved separately. Five actual image calls comprised four new generations and one edit. Published book checkpoint: `a0fb8b249a2bc5c49d1815b0112e6611de164475`; explicit validation passed **83 verses / 398 references / 20 input identities / zero issues**. The separate private visual bundle has one retained copy saved and its exact version restore-verified, with a second independent copy pending. Exact publication, review and preservation results are recorded in [Joshua visual QA](qa/joshua-visuals-2026-12-05.json). Both historical findings remain minor/deferred; manuscripts and historical evidence are unchanged.
12. **Coordinator readiness complete:** [assessment](PILOT-READINESS-REVIEW.md) and [QA](qa/pilot-readiness-review-2026-12-05.json) establish matching manuscript/review/source/visual inputs and reusable validation, while preserving all unresolved gates. No book content or asset changed and no offline pilot was built.
13. **Next:** the separately contracted [Numbers 1–4 offline HTML review pilot](NUMBERS-PILOT-EDITION-CONTRACT.md), using additive isolated tooling, local dependencies, visible limitations, actual offline/layout acceptance and a verified transport ZIP. Implementation has not begun. Newly supplied authorized missing evidence retains bounded canonical priority. Later chapters, PDFs, other-book production, complete-book integration and releases remain separate.


The current `validate.mjs --source` run checks the configured expanded books,
which are Genesis, Exodus and Leviticus. A pass does **not** check unregistered
Numbers, Deuteronomy or Joshua chapter drafts, their audits or their new art.
The dedicated pilot command identifies the exact range and checked input hashes,
fails on missing or malformed assigned material, and distinguishes a draft
checkpoint from a complete book or release. On a newly established pilot branch
with no drafts it must fail for missing files; passing synthetic fixtures do not
constitute manuscript or editorial progress.

At minimum, verify canonical chapter bounds, expected filenames/titles, one
audit per assigned chapter, every verse exactly once in each reading map and
reviewed-verse declaration, valid passage/cross-reference bounds, required
record fields and consistent source/artwork references. Exercise missing
files, duplicate audits, reading-map gaps/overlaps and invalid references as
failure cases. Reports must stay outside shared historical reports and
coverage ledgers. Source-record structure cannot prove a source was actually
reviewed; machine reference checks cannot certify interpretation or capture
every ambiguous shorthand citation. Record those limits for human review.

## Worker file contract

Use two-digit chapter filenames for these three books. Each book handoff lists
the exact first-batch paths. The following conventions apply to its slug.

| File | Content and acceptance |
|---|---|
| `source/<slug>-chapters/01.md` through `04.md` | Title `# <Book> <chapter>: <title>`; complete reading map, substantial exposition, prophetic/Messianic distinctions, cross-references, study questions and scoped source notes; follow `source/leviticus-chapters/01.md`. |
| `source/data/<slug>-audit-01-04.json` | JSON array with exactly four chapter records; use the audit contract below. |
| `source/data/research-<slug>-01-04.json` | JSON array of actual reviewed sources with stable IDs, provenance, locators, use and limitations. |
| `source/data/prophecy-<slug>-01-04.json` | JSON array of proposed passage entries; retain existing entry IDs in integration notes and leave assignment of new canonical `P####` IDs to the coordinator. An empty proposal array is valid when justified. |
| `source/data/artwork-plan-<slug>-01-04.json` | Book-specific object with the established `style` and four proposed `artworks`; planned entries do not imply completed images. |
| `source/data/visuals-<slug>-01-04.json` | Book-specific object with a `visuals` array for proposed or completed diagrams; label each item's actual status and proposed placements. An empty array is valid when no additional diagram is useful. |
| `source/data/artwork-validation-<slug>-01-04.json` | Create when actual paintings have been inspected; record files/hashes, scope, findings and resolutions. Never assert `PASS` for a plan. |
| `assets/paintings/<slug>-01.jpg` through `04.jpg` | Finished reading assets when generated and reviewed; preserve original masters separately. |

Book-specific SVG filenames must begin with the book slug; record exact names
in the handoff before creation. Coordinate any reusable generator's source
path because shared `source/scripts/*` belongs to the coordinator. Preserve
the existing overview Markdown and book-opening painting unless an overview
edit is explicitly assigned.

The coordinator retains `edition-config.json`, global `artwork-plan.json`,
aggregated registers/ledgers/source indexes, navigation, CSS, shared scripts,
common HTML, edition metadata and release outputs. Submit proposed
registrations and placements in book-specific fragments. Partial books remain
outside the integrated edition until its complete-book requirements are met.

## Audit and source details

Model chapter audits on `source/data/leviticus-audit-01-14.json`. Each chapter
record has `chapter`, `chapter_title`, `reviewed_verses` and `passages`. Prefer
an explicit array of fully named canonical verse references for
`reviewed_verses`, covering the entire chapter exactly once. Each passage has
`book`, `reference`, `kind`, `focus`, `explanation`, `cross_references`,
`status` and `confidence`. Its primary reference stays within the assigned
chapter; its cross-references may identify other canonical passages. An empty
passage list needs a reasoned `no_new_prediction_note`. Retain
`teacher_sources` and `teacher_source_scope` to state the actual comparison
scope rather than implying a complete teacher-series review.

Model research records on `source/data/research-leviticus-early.json`: stable
`id`, `title`, applicable `author`, `url` or `path`, `source_metadata` and
`used_for`. Include the date, medium and exact range actually reviewed;
page/section/timestamp locators for quotations and specific attributions; and
uncertainty or unavailable portions. Suggested disjoint ID prefixes are
`NUM-01-04-`, `DEU-01-04-` and `JOS-01-04-`. The primary Scripture record
identifies `source/data/TEXT-PCE.txt`, Windows-1252 encoding and SHA-256
`ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5`.

Unavailable Breaker/Missler material is recorded as pending access or review.
It does not prohibit original Scripture-grounded drafting. Do not infer a
recording's contents from a catalog, equate caption review with audiovisual
review, attribute an unreviewed claim or claim completed comparisons. Existing
Genesis/Exodus/Leviticus comparison gaps remain pending as well.

## Review, visuals and preservation

Before accepting the draft checkpoint, independently inspect the assigned
manuscripts and audits for verse coverage, difficult passages, the distinction
between explicit text and inference, accurate citations and consistency of
cross-references. Record the reviewer, actual scope, findings and resolutions;
an initial audit by the author does not count as independent review. Any
pending independent review must remain visible when a draft is handed off.

Artwork proposals follow the global registry's fields: `id`, `book`,
`chapter`, `title`, `scene`, `biblical_basis`, `filename`, `kind` and `prompt`.
The registry convention uses a master filename such as `numbers-01.png`; the
reader derives `assets/paintings/numbers-01.jpg`. The scene supplies alt text,
and title/Scripture basis supply the caption. Retain the established watercolor
and engraved-pen style. Generate paintings with the available image tool;
construct exact charts/maps with deterministic tools. Label artistic or
geographical reconstruction limits. Diagram records should include filename,
title, caption, Scripture basis, chapter placements, type and limits, following
the applicable fields in `source/data/leviticus-visuals.json`.

Actual paintings require visual inspection against their Scripture basis and
preservation of their original masters. Raw research, supplied notes,
transcripts and masters stay outside public Git. Follow
[ASSET-INVENTORY.md](ASSET-INVENTORY.md): inventory relative paths, sizes,
SHA-256 values, source/generation provenance and scope; create the incremental
private bundle; verify extraction/restoration; retain two independent copies;
record only its non-sensitive ID/checksum, associated published source commit
and actual preservation results. An ignored file or local commit is not a
backup. If a copy or restore test is incomplete, mark that gap explicitly.

Review offline rendering for the actual deliverables a milestone creates.
Draft Markdown and visual plans do not establish an offline chapter edition.
Complete-book integration, offline chapter-edition HTML/PDF verification and a
versioned release remain later coordinator milestones; the accepted paintings
and standalone diagram renders retain their separately documented scope. Preserve the frozen
1.3.0 rebuild and historical archives.

## Checkpoint and continuation

The original readiness preparation consulted repository instructions, the three overviews and
handoffs, actual manuscript/audit/research/artwork schemas, the existing
register and canonical verse counts. It did not review new teacher content,
write chapters, generate art or create private bundles. Subsequent first-draft
work is recorded in [its separate evidence](qa/pilot-drafts-2026-12-04.json);
historical launch/tooling reports remain unchanged.

Update all six handoff fields with actual evidence at each milestone. Commit
and push coherent completed work, record unperformed checks and preservation
gaps, and always provide a ready-to-paste next-chat prompt with the latest
published SHA, live-state inspection instructions and the next bounded action.
