# Numbers — book handoff

Last updated: 2026-12-04 (America/Boise). Status: **first Numbers 1–4 manuscript/audit/source-record/register-proposal/visual-plan checkpoint structurally verified**; the coordinator records the exact enclosing published commit after verifying the draft tree and remote branch. Full book: 36 chapters. Assigned completed draft scope: **chapters 1–4, 188 verses**. Sole successor author: `/root/numbers_draft`. This is an author draft and initial audit, not a complete book, independent editorial review, or release.

**Coordinator publication snapshot:** [`2517f233748c87eeb9a2ca908419875eb5d269bb`](https://github.com/bentlema/bible-study-guide/commit/2517f233748c87eeb9a2ca908419875eb5d269bb) on `book/04-numbers`; verified tree `383f34792ae355b42b3d615e419756b6c61d57f7`. The local branch and remote commit were equal and the book worktree was clean after publication. Manuscripts and data fragments named below are on that book branch; they are not integrated into main's edition. [First-draft evidence](../qa/pilot-drafts-2026-12-04.json) records the exact validated inputs. Follow [the independent-review assignment](../PILOT-REVIEW.md) next.

Read [AGENTS.md](../../AGENTS.md), [PROJECT-CONTEXT.md](../PROJECT-CONTEXT.md), [STATUS.md](../STATUS.md), [WORKFLOW.md](../WORKFLOW.md), [PILOT-READINESS.md](../PILOT-READINESS.md), [PILOT-VALIDATION.md](../PILOT-VALIDATION.md), [source/PROJECT-PLAN.md](../../source/PROJECT-PLAN.md), and this handoff before continuing. Preserve newer work and use live repository records rather than a remembered chat.

## 1. Starting version

- Historical edition baseline: 1.3.0, original source `56433c805834a151bf970dae9e9d2596bd91df5a`.
- Migration integration: `2d580dc1f0c2f819d7e196d1d40e283d6363155e` on `main`, through merged PR #1.
- Pilot tooling source: `2234e00ec48c9dd77e051ad3bc826fce22748272`; merged in PR #2 at `954519ecdcd92d25eb2121eedff5fa07a17d6e98`. The pilot branch was originally created at that merge.
- **Live content-starting SHA:** `b95c1a6fd75c8ba461b06b26a108d60211a8baae`, the published launch checkpoint. The coordinator verified live main and all three pilots at that SHA with no open PRs. The author independently confirmed its local branch/HEAD and clean worktree before recording ownership.
- **Ownership transfer recorded before any chapter edit:** stopped launch worker `/root/numbers_pilot` → sole successor author `/root/numbers_draft`. The launch worker had completed only a read-only acknowledgment; it was not assumed to remain active.
- Branch: `book/04-numbers`. Actual inspected worktree: `/workspace/scratch/6b3ec4fc30aa/book-04-numbers`. This hosted location is an observed session path, not a required recovery environment or evidence of MacBook access. Recreate safely from the inspected published branch if unavailable.
- Exact author-owned paths are the table below. No shared overview, build script, configuration, global register, generated output, historical evidence, finished asset, or immutable Scripture path was assigned for modification.

Historical SHAs identify preserved checkpoints and never authorize a reset over newer work. The branch's final publication SHA is recorded by the coordinator after publishing this exact draft tree; consult the current coordinator evidence and [book branch history](https://github.com/bentlema/bible-study-guide/commits/book/04-numbers). A commit cannot embed its own final hash.

## 2. Completed work

| Deliverable | Exact scope completed | Evidence |
|---|---|---|
| Manuscripts | Four substantive chapter studies: census; camp order; Levites/firstborn; assigned service. Each includes a complete reading map, exposition, difficult questions, classified prophetic/Messianic connections, cross-references, six study questions, and source notes. | `source/numbers-chapters/01.md` through `04.md`; approximately 7,228 whitespace-counted words including tables. |
| Primary reading | All 188 verses read directly from immutable KJV: 54, 34, 51, 49 by chapter; 147 additional verses in specifically recorded cross-reference ranges were also read. | `source/data/research-numbers-01-04.json`, record `NUM-01-04-KJV`. |
| Initial author audit | Four matching chapter records; 188 individually named verses; 22 classified passage findings with explicit limits. | `source/data/numbers-audit-01-04.json`. |
| Actual source records | Immutable Scripture, the complete original Numbers overview, the complete Leviticus 1 manuscript model, and the chapter 1 object of the Leviticus audit model. | Four stable `NUM-01-04-` research IDs. Earlier models' external sources were not newly reviewed. |
| Register proposals | Five local proposals: sanctuary guard/warning; Judah's contextual royal association; firstborn substitution; redemption ordinance; Kohathite safeguards. | `source/data/prophecy-numbers-01-04.json`; no canonical IDs assigned. |
| Opening paintings | Four distinct chapter painting plans with Scripture basis, scene/alt text, caption, established style, explicit reconstruction limits, and exact future filenames. | `source/data/artwork-plan-numbers-01-04.json`; all four `planned`. |
| Useful diagrams | Two deterministic SVG plans: camp/departure relationships; census purposes and assigned Levitical burdens. Numerical and chronological uncertainties are explicitly visible in the plans. | `source/data/visuals-numbers-01-04.json`; both `planned`. |
| Structural validation | PASS: 188 expected, 188 reading-map verses, 188 initially audited verses; 523 reference strings; zero issues; four valid maps and audits; immutable KJV hash matches. | Explicit `validate-pilot.mjs --book Numbers --chapters 1-4` report outside repository. |
| Coordinator inspection | Coordinator reports reading all four manuscripts for limited checkpoint acceptance and finding no concrete draft blocker. | Session inspection only; this does not complete or create the independent editorial-review record. |

The original Numbers overview and book-opening painting are unchanged. Original launch evidence remains historical: its missing-draft failure was expected and has not been overwritten. This milestone creates no paintings, SVG files, private source collection, full-book registration, HTML/PDF output, or archive.

## 3. Outstanding work

- **Next bounded milestone:** independent editorial review of Numbers 1–4, with an assigned reviewer and record reserved at `source/data/review-numbers-01-04.json`. This record does not yet exist and no independent-review PASS is claimed.
- Review the 22,300 family-subtotal versus 22,000 overall total in Numbers 3 without changing the KJV or treating an unstated exclusion of 300 firstborn Levites as certain. The 273/1,365 redemption arithmetic remains separately explicit.
- Investigate the firstborn-count/demographic question without silently restricting the count to births since the exodus or inventing a household multiplier.
- Review Deuel/Reuel in the parallel Gad-leader lists, preserving both immutable readings until a specifically sourced explanation is available.
- Review thirty-to-fifty service counting beside the twenty-five threshold in Numbers 8. A five-year apprenticeship is not explicitly stated and is not adopted as established fact.
- Review the distinction between stated camp sides/order and any proposed cross-shaped aerial footprint, and the more detailed sanctuary departure sequence in Numbers 10.
- Specific Breaker/Missler teaching access and comparison remain pending. No teacher material was accessed or attributed, no captions or recordings were reviewed, and no vidIQ use or credits are claimed. Morris/CMI comparison remains pending where relevant.
- Generate and visually inspect four opening paintings; preserve masters with provenance. Create and review the two deterministic diagrams. Plans do not count as finished or reviewed visuals.
- Chapters 5–36 remain unassigned future expansion; begin them only after the coordinator records the next range and paths.
- Complete-book integration, offline chapter rendering, HTML/PDF review, and any new release remain later milestones. This partial book stays outside `edition-config.json`.
- No new private research or image masters were created, so there is no new non-Git dependency to back up at this draft checkpoint. The incremental private-bundle/two-copy/restore milestone remains unperformed and must be completed when private dependencies are collected or generated. Existing private archives have not been retrieved or reverified here.

## 4. Editorial decisions

| Decision | Evidence and rationale | Status and limit |
|---|---|---|
| Retain the stated military total and its scope | Numbers 1 gives 603,550 eligible men; the tribal figures sum to it. | Adopted. No full-population estimate or demographic reconstruction claimed. |
| Distinguish Levi's general service from Aaron's priesthood | Numbers 3:5–10 and Numbers 4:15–20 assign different responsibilities. | Adopted. “Stranger” warnings are read in their assigned-sanctuary context, not as a command against foreigners generally. |
| Preserve relational camp layout | Numbers 2 states compass sides, groups, totals, and rank; Numbers 10 refines movement details. | Adopted. No measured cross-shaped footprint, invented banner emblems, or numerical prophetic calendar. |
| Classify Judah's leading place as a canonical association | Genesis 49:8–10 gives the royal prediction; Numbers 2 assigns Judah's camp; Hebrews 7:14 identifies Christ's tribe. | Proposed contextual register entry, explicitly below the certainty of a direct Messianic prediction in Numbers 2. |
| Distinguish firstborn substitution from atoning sacrifice | Numbers 3:11–13, 40–51 concerns assigned service and redemption money; 1 Peter 1:18–19 identifies Christ's blood as the Christian's redemption. | Adopted. Levites are not portrayed as sacrificial victims and five shekels is not a purchase price for Christian forgiveness. |
| State the numerical difficulty openly | Numbers 3:22, 28, 34 give 22,300 in aggregate; Numbers 3:39 gives 22,000; Numbers 3:46–50 uses the latter. | Unresolved. Preserve all figures; independent textual/commentary work pending. |
| Qualify service-age harmonization and symbolic colors | Numbers 4 and Numbers 8 state different thresholds; Hebrews interprets the sanctuary more broadly. | Adopted limits. Neither an apprenticeship nor a prophecy for each transport color is expressly asserted. |
| Apply later Scripture without collapsing covenant settings | Hebrews 7:11–17 distinguishes Christ's priesthood; Hebrews 10:19–22 teaches access through his blood. | Adopted. Israel's national, military, and hereditary service arrangements retain their original setting. |

Canonical Numbers register entries `P0661`–`P0673` were inspected and remain unchanged; none has a primary passage in chapters 1–4. The five new proposals have local `proposal_id` values and empty `existing_entry_ids`, not canonical `id` fields. The coordinator decides inclusion, overlap handling, and canonical numbering after review. No new prediction is manufactured to fill the register.

## 5. Source records

| Reviewed source | Actual locator and scope | Review medium/date | Use and limits |
|---|---|---|---|
| KJV Pure Cambridge Edition | Numbers 1:1–4:49 in full; exact 32 ancillary reference ranges listed in `NUM-01-04-KJV`. | Local immutable Windows-1252 text, 2026-12-04. | Primary exposition, audit, quotations, cross-references, arithmetic, and visual bases. No external textual witnesses, lexical tools, demographic studies, or teacher sources were reviewed. |
| Existing Numbers overview | Complete `source/books/04-numbers.md` at content-starting SHA. | Local tracked Markdown, 2026-12-04. | Preserved project continuity and distinctions; not evidence of new teacher review. |
| Leviticus manuscript model | Complete `source/leviticus-chapters/01.md`. | Local tracked Markdown, 2026-12-04. | Structure and qualification style. Its cited outside teaching was not newly opened. |
| Leviticus audit model | Chapter 1 object of `source/data/leviticus-audit-01-14.json`. | Local tracked JSON, 2026-12-04. | Audit field and classification precedent; no adoption of the model's teacher-review status. |

The first two records in `research-leviticus-early.json` and the current fragment/visual schemas were also read as schema examples, not treated as new biblical authorities. Instructions, handoffs, current register entries, and actual validator code were consulted for workflow/schema purposes. All source claims in the manuscripts point to the stable book-specific records. No unavailable source is listed as reviewed, and no private copy or teacher content was added to public Git.

## 6. Next action

Assign an independent reviewer for **Numbers 1–4**, retaining canonical priority before the Deuteronomy/Joshua review batches or any new chapter expansion. The coordinator records this draft’s exact published commit/tree and remote verification in the main status/evidence; inspect that record and the live branch before selecting the review baseline.

The reviewer should read every assigned verse and the relevant cross-references, all four manuscripts and five data fragments, and the unresolved questions above. Record actual reviewer, scope, findings, dispositions, source checks, and remaining limits in the newly reserved `source/data/review-numbers-01-04.json`. Coordinate author corrections on this book branch and rerun the explicit range validator only when checked inputs change. Stop after a coherent reviewed-and-corrected 1–4 checkpoint; do not claim full teacher comparison, completed art, or an integrated edition.

Continue this standing handoff convention: after a completed milestone, automatically provide a ready-to-paste next-chat prompt containing the repository, latest published coordinator/book checkpoints, live branch/PR/worktree inspection and preservation instructions, required continuity records, and the next bounded action.

## Exact owned and planned paths

| Deliverable | Exact path |
|---|---|
| Four manuscripts | `source/numbers-chapters/01.md`, `02.md`, `03.md`, `04.md` |
| Initial audit | `source/data/numbers-audit-01-04.json` |
| Actual reviewed sources | `source/data/research-numbers-01-04.json` |
| Register proposals | `source/data/prophecy-numbers-01-04.json` |
| Four painting plans | `source/data/artwork-plan-numbers-01-04.json` |
| Diagram plans/provenance | `source/data/visuals-numbers-01-04.json` |
| This continuity record | `docs/handoffs/04-numbers.md` |
| Reserved independent review, not created | `source/data/review-numbers-01-04.json` |
| Planned exact SVG paths, not created | `assets/numbers-camp-and-departure-order.svg`; `assets/numbers-levitical-service-and-counts.svg` |
| Planned future reader paintings, not created | `assets/paintings/numbers-01.jpg` through `numbers-04.jpg` |
| Planned future master basenames, not created | `numbers-01.png` through `numbers-04.png`; preserve originals privately when generated |
| Future actual painting review, not created | `source/data/artwork-validation-numbers-01-04.json` |

The draft author changed only the ten manuscript/data/handoff paths. The coordinator owns shared scripts/configuration, overview changes, global registrations, aggregate ledgers/registers, edition metadata, generated outputs, and release artifacts. A future review assignment or artifact production does not silently expand author ownership.

## Verification and preservation checkpoint

- Command: `node source/scripts/validate-pilot.mjs --book Numbers --chapters 1-4 --report-dir /workspace/scratch/52d6b2f661ce/qa/numbers`.
- Result: exit 0 / **PASS**, `validation_mode: pilot-draft`, 188 expected/mapped/reviewed verses, 523 reference strings, zero issues, four planned paintings, `complete_book: false`, `release_ready: false`.
- Report outside repository: `pilot-numbers-1-4.json`; SHA-256 `d71f7e4154c05745bc2b0b6ce265e467401125392a0d8cd7cc5ba85f9e3b5faf`.
- Tested source: exact draft input hashes in that report, on content baseline `b95c1a6fd75c8ba461b06b26a108d60211a8baae`. The subsequent handoff edit does not change checked manuscript/data inputs. Coordinator records the actual publication SHA and checked-input identities after remote verification.
- Scripture hash: `ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5`; original bytes and derived canonical data passed validator checks.
- Source validation/regression/build-isolation tooling has not changed. The existing verified 25 pilot groups, 18 source regression tests, and two build-isolation tests are historical evidence; they were not rerun or presented as new editorial tests.
- No shared source/output, original overview, global register, finished artwork, diagram, font, frozen tag, or archive has been modified. The edition remains 1.3.0.
- No image generation, teacher tool access, independent review, browser rendering, PDF generation, package creation, or private-asset backup/restore has been performed for this draft.
- Publication uses the connected GitHub tools with exact-tree and remote-ref verification by the coordinator. The author’s initial verification preceded publication; the published coordinator evidence is the authority for the resulting book SHA and preservation state.

Frozen rebuild remains `Bible-Study-Guide-1.3.0-rebuild-2026-12-04.zip`, SHA-256 `279b4829b4152bf74f20f9888222ae44b87b1e2f3d4498a8cfd4e3493097728d`, source `9de1d979154857b741279bcd55511ee9fa8fd272`. Nothing in this pilot replaces or republishes that archive.
