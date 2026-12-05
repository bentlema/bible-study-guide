# Deuteronomy — book handoff

Last updated: 2026-12-04 (America/Boise). Status: first **Deuteronomy 1–4 manuscript/audit/source-record/register-proposal/visual-plan checkpoint** complete as an initial author draft. Full book: 34 chapters. Assigned range: 1–4, **161 verses**. Owner: `/root/deuteronomy_draft`, explicit successor to stopped launch worker `/root/deuteronomy_pilot`. This handoff follows [TEMPLATE.md](TEMPLATE.md); it does not claim a complete book, independent review, teacher comparison, generated visuals, or a release.

**Coordinator publication snapshot:** [`ea8c3065a2d0a72ff936414ea97db2086a57c382`](https://github.com/bentlema/bible-study-guide/commit/ea8c3065a2d0a72ff936414ea97db2086a57c382) on `book/05-deuteronomy`; verified tree `fb865e0e4017bfd4fe2bd3da3d8255a16f899ee2`. The local branch and remote commit were equal and the book worktree was clean after publication. Manuscripts and data fragments named below are on that book branch; they are not integrated into main's edition. [First-draft evidence](../qa/pilot-drafts-2026-12-04.json) records the exact validated inputs. Follow [the independent-review assignment](../PILOT-REVIEW.md) next.

Read [AGENTS.md](../../AGENTS.md), [PROJECT-CONTEXT.md](../PROJECT-CONTEXT.md), [STATUS.md](../STATUS.md), [WORKFLOW.md](../WORKFLOW.md), [PILOT-READINESS.md](../PILOT-READINESS.md), [PILOT-VALIDATION.md](../PILOT-VALIDATION.md), [source/PROJECT-PLAN.md](../../source/PROJECT-PLAN.md), and this handoff. Inspect live branches, PRs, worktrees, and local changes before resuming. Preserve newer work; every recorded SHA is a historical checkpoint, never a reset instruction.

## 1. Starting version

- Historical edition 1.3.0 import: `56433c805834a151bf970dae9e9d2596bd91df5a`. Migration PR #1 merged at `2d580dc1f0c2f819d7e196d1d40e283d6363155e`.
- Pilot tooling source: `2234e00ec48c9dd77e051ad3bc826fce22748272`; tooling PR #2 merged at `954519ecdcd92d25eb2121eedff5fa07a17d6e98`. The pilot branch was originally created from that merge.
- **Live content-starting SHA:** `b95c1a6fd75c8ba461b06b26a108d60211a8baae`. Before drafting, the coordinator inspected live GitHub main and all three pilot branches at this SHA, with no open PRs. The successor independently confirmed this branch, local HEAD, and clean worktree.
- **Actual branch/worktree:** `book/05-deuteronomy`; `/workspace/scratch/6b3ec4fc30aa/book-05-deuteronomy`. This hosted workspace was inspected; no access to the owner's MacBook was assumed. Recreate a worktree safely from the inspected published branch if this path is unavailable.
- **Ownership transfer:** `/root/deuteronomy_pilot` stopped after the read-only launch check. `/root/deuteronomy_draft` recorded successor ownership, live content-starting SHA, exact owned paths, and the planned SVG path in this file before independent chapter edits.
- **Published checkpoint identity:** consult the [book branch history](https://github.com/bentlema/bible-study-guide/commits/book/05-deuteronomy) and the coordinator's main-branch checkpoint/evidence. The coordinator records the final published SHA after exact-tree publication and remote verification; a commit cannot embed its own final hash.

Owned first-batch paths:

| Deliverable | Exact path |
|---|---|
| Four chapter manuscripts | `source/deuteronomy-chapters/01.md`, `02.md`, `03.md`, `04.md` |
| Initial author audit | `source/data/deuteronomy-audit-01-04.json` |
| Reviewed sources | `source/data/research-deuteronomy-01-04.json` |
| Register proposals | `source/data/prophecy-deuteronomy-01-04.json` |
| Four painting plans | `source/data/artwork-plan-deuteronomy-01-04.json` |
| Diagram plan | `source/data/visuals-deuteronomy-01-04.json` |
| This handoff | `docs/handoffs/05-deuteronomy.md` |

Reserved future SVG path: `assets/deuteronomy-01-04-covenant-journey.svg`. The path was recorded before creation; the asset does not yet exist. The coordinator has reserved `source/data/review-deuteronomy-01-04.json` for a later independent reviewer; this author did not create it. Future paintings remain `assets/paintings/deuteronomy-01.jpg` through `deuteronomy-04.jpg`, with masters named `deuteronomy-01.png` through `deuteronomy-04.png`. Global scripts, registrations, configuration, edition outputs, and aggregate records remain coordinator-owned. The original overview and its book painting remain untouched.

## 2. Completed work

| Deliverable | Actual completed scope | Evidence |
|---|---|---|
| Scripture reading | Every assigned verse read directly from immutable KJV: chapter counts 46, 37, 29, 49; supporting ranges read and enumerated | `DEU-01-04-KJV` reviewed-source record; corpus SHA below |
| Manuscripts | Four substantive studies, approximately 7,400 whitespace-delimited words, with exact-once reading maps, exposition of every reading unit, difficult passages, classified connections, cross-references, questions, and scoped source notes | Four Markdown paths above |
| Initial author audit | 161 individual verse declarations and 30 grouped findings: 7, 7, 6, and 10 by chapter | `deuteronomy-audit-01-04.json`; an author audit is not independent review |
| Reviewed-source records | Three records: actual KJV reading, preserved Deuteronomy overview, and existing entry P0674 | `research-deuteronomy-01-04.json`; exact ranges, medium, date, locators, use and limits supplied |
| Register proposals | Five distinct candidate additions and one explicit in-place refinement proposal for P0674 | `prophecy-deuteronomy-01-04.json`; no canonical IDs assigned or modified |
| Painting plans | Four distinct chapter-opening scenes in the exact established style, with anchors, prompts, captions, alt text, and uncertainty | All four have `status: planned`; no generation or visual-review claim |
| Diagram plan | Textual journey/covenant sequence, separating narrated history from prospective warning and mercy | `visuals-deuteronomy-01-04.json`; one planned SVG, no precise geographical reconstruction |
| Validation | Explicit assigned-range structural PASS: 161 expected, 161 mapped, 161 audited; 429 reference strings; 14 checked inputs; zero issues | External pilot report and preservation record below |
| Diff/self-check | Only the ten assigned source/handoff files changed; author inspected manuscripts, structured fragments, source scope, and staged diff | Shared source/assets and immutable Scripture retained |

The coordinator also performed a limited draft-acceptance reading of the four manuscripts and reported no concrete manuscript blocker. One concrete diagram-plan refinement was resolved: Esau/Moab instructions now precede Zered, the thirty-eight-year interval ends at that crossing, and Ammon follows it. The explicit validator passed again on the revised plan. That inspection does **not** complete the separately assigned independent editorial review.

## 3. Outstanding work

- Independent editorial review of these four drafts, first in the next coordinator review batch with Numbers retaining canonical priority. The reserved review record must identify actual reviewer, scope, findings, resolutions, and unresolved questions.
- Review priorities: the conditional return language and future-restoration synthesis in Deuteronomy 4:25–31; the precise force of Deuteronomy 4:19; the qualified reconciliation of Deuteronomy 2:29 with Numbers 20:14–21; conquest/judgment exposition; the temporal grouping of Moses' exclusion; and the explicit-versus-inferred status of rest/Christological connections.
- Specific official Breaker/Missler comparisons, and Morris/CMI where relevant. No new teacher content was reviewed, and access to a particular recording or note set was not assessed. Missing comparison does not invalidate the explicitly Scripture-grounded draft.
- Four original paintings, actual diagram production, provenance, visual inspection, and original-master preservation. A plan is not a generated asset or reviewed illustration.
- Chapters 5–34 remain unassigned to this worker and undrafted by this checkpoint. Do not expand the scope before the coordinator's next bounded assignment.
- Complete-book integration and shared registrations, offline HTML/PDF rendering and layout review, and a new release remain pending. Deuteronomy stays outside `edition-config.json`.
- Incremental private bundle, two independent copies, checksum manifest, and backup/restore verification remain separate and unperformed. This checkpoint acquired no private source copies or artwork masters, so no new non-Git dependency is being represented as backed up.

## 4. Editorial decisions

| Decision | Evidence and rationale | Status / limit |
|---|---|---|
| Retain original covenant audience and land | The oath to the fathers grounds the command to possess; divine gifts to Esau, Moab and Ammon also limit Israel | Adopted; no blanket personal-property or contemporary-conquest guarantee |
| Preserve Moses' own responsibility | Deuteronomy recalls exclusion “for your sakes”; Numbers 20:1–13 identifies his unbelief at Meribah | Adopted; thematic retelling is not treated as a complete chronology of Kadesh events |
| Keep measured dimensions distinct from inference | Deuteronomy 3:11 measures Og's bedstead | Adopted; no direct bodily height, unsupported modern conversion, or speculative ancestry |
| State severe judgment honestly | Deuteronomy 2:34 and Deuteronomy 3:6 include women and children; Deuteronomy 9:4–6 denies Israel's superior righteousness | Adopted; individual destinies are not disclosed, and Israel's particular commission is not transferred to modern violence |
| Preserve P0674 | Its existing primary range is Deuteronomy 4:25–31 | Proposed refinement only; no duplicate or canonical-ID reassignment |
| Separate explicit warning/mercy from later synthesis | The chapter predicts scattering and promises mercy to wholehearted return; Deuteronomy 30:1–10 and Romans 11:25–29 develop the wider context | Future national turning/restoration is the declared framework synthesis; “latter days” does not itself supply a seven-year timetable |
| Limit Christological claims to their evidence | Hebrews develops wilderness unbelief/rest and uses consuming-fire language; John speaks of revelation in the Son | Explicit New Testament connections distinguished from conjectural detailed allegory |
| Use a textual diagram instead of invented cartography | The chapters supply routes, commands, intervals, boundaries and conditional teaching but not surveyed coordinates | Plan only; past events and future warnings will be visually separated |

No statement is attributed to Breaker, Missler, Morris, or CMI without actual review. No teacher agreement is assumed. The guide's broader young-earth/no-gap, dispensational, pretribulational, and premillennial framework is retained without forcing an unstated timetable into these chapters.

## 5. Source records

| Reviewed material | Actual locator and scope | Date / medium | Use and limits |
|---|---|---|---|
| KJV Pure Cambridge Edition | Deuteronomy 1:1–4:49 in full, plus every supporting range enumerated in `DEU-01-04-KJV` | 2026-12-04; immutable Windows-1252 source read directly | Primary exposition and verse audit; no corpus changes or independent-review claim |
| Preserved book overview | Entire `source/books/05-deuteronomy.md` at content start | 2026-12-04; local Markdown | Continuity of framework and latter-days qualification; existing editorial synthesis, not a teacher source |
| Canonical passage register | P0674 only, including all its fields | 2026-12-04; local JSON | Prevent duplication and propose a scoped refinement; not a new audit of the entire register |
| Existing Leviticus examples | `source/leviticus-chapters/01.md`, first two chapter records in `leviticus-audit-01-14.json`, first two records in `research-leviticus-early.json`; existing artwork/visual schema examples | 2026-12-04; local source | Formatting and provenance models only; their teacher quotations were not reused as evidence for Deuteronomy |
| Project contracts | AGENTS, context/status/workflow/plan, continuity, pilot readiness and exact validation contract, own handoff | 2026-12-04; tracked documentation | Operating scope and preservation requirements |

The raw Scripture SHA-256 is `ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5`. No raw private teaching material, external download, audio/video/caption review, or vidIQ usage occurred in this author task.

## 6. Next action

The coordinator should assign an **independent editorial review of Deuteronomy 1–4**, after the Numbers review in canonical priority, on an isolated worktree based on the inspected published book checkpoint. Record the reviewer and live starting SHA before edits. Read all 161 assigned verses, the four manuscripts, audit, source records, proposals, and visual plans. Create `source/data/review-deuteronomy-01-04.json` only for work actually performed; document findings and resolutions, including the priorities in section 3, and re-run the explicit pilot validator after any revision. Stop at a review checkpoint. Do not register an incomplete book or imply that teacher comparison, painting generation, offline rendering, or private preservation has been completed.

The current draft's publisher records its final source SHA in coordinator evidence after verifying exact-tree publication. At the next completed milestone, update all six handoff fields, commit/publish coherent changes with existing authorization, and provide a ready-to-paste next-chat prompt with actual coordinator/book checkpoints, live-state inspection instructions, preservation requirements, and the next bounded action.

## Verification and preservation checkpoint

Command actually run from this worktree:

```bash
node source/scripts/validate-pilot.mjs --book Deuteronomy --chapters 1-4 --report-dir /workspace/scratch/52d6b2f661ce/qa/deuteronomy
```

- Report: `pilot-deuteronomy-1-4.json`, outside the repository. SHA-256: `94f0a88d57c20809217fc18f0518409d96d3b5680434cc127a32f4cecdfe4776`.
- Result: `PASS`, `validation_mode: pilot-draft`, 161/161 mapped and audited verses, 429 reference strings, 14 inputs with identities, zero issues. Four paintings planned, none generated/reviewed. `complete_book: false`; `release_ready: false`.
- Checked input hashes are retained by the report and summarized in coordinator evidence. The handoff itself is not a validator input; its update does not change the checked manuscript/data bytes.
- Source integrity: original KJV bytes/hash, existing overview, book-opening painting, canonical P0674/global register, edition configuration, generated assets, shared outputs, frozen rebuild/tag identities, and historical evidence are unchanged by this task.
- The ordinary full-edition validator and already verified tooling tests were not repeated because no shared implementation or registered edition input changed. Their previous results are historical evidence and do not substitute for this explicit range PASS.
- Unperformed work remains visible above: independent editorial review, teacher comparison, actual art/diagram generation and visual review, offline chapter edition, complete book/release, and new private bundle/restore verification.
- Newly created non-Git dependencies: none. Temporary reproducible author helpers and external QA reports are not unique artwork or private source dependencies. No claim of a new private archive is made.
- Resume from Git source and coordinator evidence, not from the availability of this hosted filesystem. Do not alter the frozen `Bible-Study-Guide-1.3.0-rebuild-2026-12-04.zip` (SHA-256 `279b4829b4152bf74f20f9888222ae44b87b1e2f3d4498a8cfd4e3493097728d`, source `9de1d979154857b741279bcd55511ee9fa8fd272`).
