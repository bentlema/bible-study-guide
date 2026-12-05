# Deuteronomy — book handoff

Last updated: 2026-12-04 (America/Boise). Status: **independent editorial review of Deuteronomy 1–4 complete, with two deferred nonblocking interpretive findings**. Full book: 34 chapters. Reviewed range: 1–4, **161 assigned verses**. Actual independent reviewer: `/root/deuteronomy_review`; original draft author: `/root/deuteronomy_draft`. Four concrete minor findings were corrected; two existing interpretation limits remain qualified. This handoff follows [TEMPLATE.md](TEMPLATE.md). Teacher comparison, generated/visually reviewed artwork, offline rendering, private backup/restore and complete-book integration remain separate pending milestones.

**Coordinator publication snapshot:** [`c7b2d8335dc837dfba27bc617a2217b57e1feb24`](https://github.com/bentlema/bible-study-guide/commit/c7b2d8335dc837dfba27bc617a2217b57e1feb24) on `book/05-deuteronomy`, verified tree `2d82099bd981a989568b65a6339b3bdf1ad71d66`. Exact reviewed source and [independent review record](https://github.com/bentlema/bible-study-guide/blob/c7b2d8335dc837dfba27bc617a2217b57e1feb24/source/data/review-deuteronomy-01-04.json) are on that book branch. The remote commit was fetched, its tree matched the tested tree, and the recreated local review branch was safely fast-forwarded and clean. [Review evidence](../qa/pilot-review-2026-12-04.json) records the published input identities; [the next bounded assignment](../PILOT-TEACHER-COMPARISON.md) begins with Numbers 1–4 source comparison.

Read [AGENTS.md](../../AGENTS.md), [PROJECT-CONTEXT.md](../PROJECT-CONTEXT.md), [STATUS.md](../STATUS.md), [WORKFLOW.md](../WORKFLOW.md), [PILOT-READINESS.md](../PILOT-READINESS.md), [PILOT-VALIDATION.md](../PILOT-VALIDATION.md), [source/PROJECT-PLAN.md](../../source/PROJECT-PLAN.md), and this handoff. Inspect live branches, PRs, worktrees, and local changes before resuming. Preserve newer work; every recorded SHA is a historical checkpoint, never a reset instruction.

## Independent-review ownership recorded before content edits

- Actual independent reviewer: `/root/deuteronomy_review`; draft author: `/root/deuteronomy_draft` (a different, completed historical worker).
- Reviewed/content-starting published commit: `ea8c3065a2d0a72ff936414ea97db2086a57c382`, verified by the coordinator against live `book/05-deuteronomy` and independently confirmed as this clean worktree HEAD before editing.
- Current shared assignment: live main `d2636bdcbcf59dac36cfda5d04237b04597222a3`, read from its separate coordinator worktree; the older shared documents on this book branch do not override it.
- Actual local review branch/worktree: `review/deuteronomy-01-04` in a newly created isolated hosted worktree; publication target remains `book/05-deuteronomy`. Earlier worktrees and their changes are preserved.
- Exact owned paths: `source/deuteronomy-chapters/01.md`, `source/deuteronomy-chapters/02.md`, `source/deuteronomy-chapters/03.md`, `source/deuteronomy-chapters/04.md`, `source/data/deuteronomy-audit-01-04.json`, `source/data/research-deuteronomy-01-04.json`, `source/data/prophecy-deuteronomy-01-04.json`, `source/data/artwork-plan-deuteronomy-01-04.json`, `source/data/visuals-deuteronomy-01-04.json`, `source/data/review-deuteronomy-01-04.json`, and `docs/handoffs/05-deuteronomy.md`.
- Assignment: read and independently review all 161 verses and the four existing drafts plus their actual cross-references, sources, proposals and visual plans; correct concrete defects and record unresolved findings. No chapter 5 or later, shared overview, finished asset, global register, configuration, script or generated output is owned by this review.
- Pre-correction hashes captured before this acknowledgment. No manuscript or fragment edits occurred before ownership was recorded. Review record and publication evidence will distinguish actual completed work from pending teacher, visual, rendering and private-preservation milestones.

## 1. Starting version

- **Independent-review baseline:** published `book/05-deuteronomy` at `ea8c3065a2d0a72ff936414ea97db2086a57c382`, tree `fb865e0e4017bfd4fe2bd3da3d8255a16f899ee2`. The clean new local review worktree and inspected remote matched before edits. Main’s current assignment was `d2636bdcbcf59dac36cfda5d04237b04597222a3`; no open PRs were reported by coordinator inspection. Exact pre-correction inputs, scope and subsequent validation are in `source/data/review-deuteronomy-01-04.json`.

- Historical edition 1.3.0 import: `56433c805834a151bf970dae9e9d2596bd91df5a`. Migration PR #1 merged at `2d580dc1f0c2f819d7e196d1d40e283d6363155e`.
- Pilot tooling source: `2234e00ec48c9dd77e051ad3bc826fce22748272`; tooling PR #2 merged at `954519ecdcd92d25eb2121eedff5fa07a17d6e98`. The pilot branch was originally created from that merge.
- **Original draft content-starting SHA:** `b95c1a6fd75c8ba461b06b26a108d60211a8baae`. Before drafting, the coordinator inspected live GitHub main and all three pilot branches at this SHA, with no open PRs. The successor independently confirmed this branch, local HEAD, and clean worktree.
- **Historical author branch/worktree:** `book/05-deuteronomy`; `/workspace/scratch/6b3ec4fc30aa/book-05-deuteronomy`. This hosted workspace was inspected; no access to the owner's MacBook was assumed. Recreate a worktree safely from the inspected published branch if this path is unavailable.
- **Historical drafting ownership transfer:** `/root/deuteronomy_pilot` stopped after the read-only launch check. `/root/deuteronomy_draft` recorded successor ownership, live content-starting SHA, exact owned paths, and the planned SVG path in this file before independent chapter edits.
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

Reserved future SVG path: `assets/deuteronomy-01-04-covenant-journey.svg`. The path was recorded before creation; the asset does not yet exist. The original author left `source/data/review-deuteronomy-01-04.json` reserved; the distinct independent reviewer has now created it for this actual review. Future paintings remain `assets/paintings/deuteronomy-01.jpg` through `deuteronomy-04.jpg`, with masters named `deuteronomy-01.png` through `deuteronomy-04.png`. Global scripts, registrations, configuration, edition outputs, and aggregate records remain coordinator-owned. The original overview and its book painting remain untouched.

## 2. Completed work

Preserved first-draft deliverables, followed by the current independent-review milestone:

| Deliverable | Actual completed scope | Evidence |
|---|---|---|
| Scripture reading | Every assigned verse read directly from immutable KJV: chapter counts 46, 37, 29, 49; supporting ranges read and enumerated | `DEU-01-04-KJV` reviewed-source record; corpus SHA below |
| Manuscripts | Four substantive studies, approximately 7,400 whitespace-delimited words, with exact-once reading maps, exposition of every reading unit, difficult passages, classified connections, cross-references, questions, and scoped source notes | Four Markdown paths above |
| Initial author audit | 161 individual verse declarations and 30 grouped findings: 7, 7, 6, and 10 by chapter | `deuteronomy-audit-01-04.json`; an author audit is not independent review |
| Reviewed-source records | Three records: actual KJV reading, preserved Deuteronomy overview, and existing entry P0674 | `research-deuteronomy-01-04.json`; exact ranges, medium, date, locators, use and limits supplied |
| Register proposals | Five distinct candidate additions and one explicit in-place refinement proposal for P0674 | `prophecy-deuteronomy-01-04.json`; no canonical IDs assigned or modified |
| Painting plans | Four distinct chapter-opening scenes in the exact established style, with anchors, prompts, captions, alt text, and uncertainty | All four have `status: planned`; no generation or visual-review claim |
| Diagram plan | Textual journey/covenant sequence, separating narrated history from prospective warning and mercy | `visuals-deuteronomy-01-04.json`; one planned SVG, no precise geographical reconstruction |
| Historical author-draft validation | Explicit assigned-range structural PASS: 161 expected, 161 mapped, 161 audited; 429 reference strings; 14 checked inputs; zero issues | Preserved earlier result below; superseded for revised input identities by the current 430-reference result |
| Diff/self-check | Only the ten assigned source/handoff files changed; author inspected manuscripts, structured fragments, source scope, and staged diff | Shared source/assets and immutable Scripture retained |

The coordinator previously performed a limited draft-acceptance reading of the four manuscripts and reported no concrete manuscript blocker. One concrete diagram-plan refinement was resolved: Esau/Moab instructions now precede Zered, the thirty-eight-year interval ends at that crossing, and Ammon follows it. The explicit validator passed again on the revised plan. That earlier inspection did **not** complete independent review. The distinct reviewer has now completed the separately assigned work:

| Independent-review deliverable | Actual completed scope | Evidence |
|---|---|---|
| Scripture and manuscript reading | All four complete manuscripts; all 161 assigned verses and 238 additional unique KJV verses (399 total), including the original broad Joshua 2 pointer | Exact 28 ranges and input identities in `review-deuteronomy-01-04.json` |
| Coverage and interpretation | All 30 reading units matched to exposition and initial audit; retelling, chronology, Moses’ responsibility, hardening/judgment, bedstead dimensions, rest, images, exile/restoration and explicit/inferred connections examined | Per-chapter assessments and quotation/source/register/visual-plan checks in the review record |
| Resolved findings | Four minor corrections: exact Rahab locator; already-received rest versus continuing troop duty; heading for the following discourse; commanded-view painting caption and limits | `DEU-REV-001` through `DEU-REV-004` |
| Deferred findings | Two nonblocking questions retained with precise next actions: Esau/supplies harmonization and Deuteronomy 4:19 distribution language | `DEU-REV-005` and `DEU-REV-006`; no major or blocking finding |
| Current structural validation | Explicit Deuteronomy 1–4 PASS after corrections: 161 mapped/audited verses, **430 reference strings**, 14 checked inputs, zero issues | External report SHA-256 `5f645aafdcede1f771ed6a8e0cc9bb3d04dcd356cc8ae0f048d52915897e7845`; checked hashes retained in the review JSON |

The independent record is a separate AI editorial pass, not the original author’s audit or a claim of human theological certification. No teacher comparison or produced-asset visual review was performed. The existing validator does not load the review JSON; its generic pending list still includes independent editorial review and does not determine the actual separately recorded review status.

## 3. Outstanding work

- **Deferred interpretive findings:** `DEU-REV-005` retains the supplies-based Deuteronomy 2:29 / Numbers 20:14–21 reconciliation as plausible rather than proved; `DEU-REV-006` leaves the precise distribution nuance of Deuteronomy 4:19 unsettled while preserving the clear worship prohibition. The later Deuteronomy 1–4 official teacher-source comparison must carry both questions forward with exact locators; a scoped lexical comparison may be needed for the latter.
- The other stated review priorities have been examined within the review’s recorded source scope. Future teachers may supply additional evidence; no claim of exhaustive theological agreement or settled individual destinies in the conquest judgments is made.
- Register decisions remain coordinator work at integration: five distinct proposed additions and an in-place P0674 refinement remain proposals. No canonical ID or aggregate register changed.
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
| Distinguish received rest from release to return home | Deuteronomy 3:18–20 and Joshua 1:13–15 give the eastern tribes land/rest while their fighting men still owe service | Clarified in the manuscript and audit; Hebrews’ fuller rest remains a later canonical comparison |
| Label the Pisgah scene as the commanded view | Deuteronomy 3:23–28 gives a viewing command; these verses do not narrate its execution | Plan title, prompt, caption and limits clarified; no image generated or visually reviewed |
| Keep two interpretive limits visible | The reviewed KJV establishes the statements but does not settle every detail of the Esau transactions or distribution wording | Deferred findings have exact follow-up actions; completion of this review does not erase uncertainty |

No statement is attributed to Breaker, Missler, Morris, or CMI without actual review. No teacher agreement is assumed. The guide's broader young-earth/no-gap, dispensational, pretribulational, and premillennial framework is retained without forcing an unstated timetable into these chapters.

## 5. Source records

| Reviewed material | Actual locator and scope | Date / medium | Use and limits |
|---|---|---|---|
| KJV Pure Cambridge Edition | Deuteronomy 1:1–4:49 in full, plus every supporting range enumerated in `DEU-01-04-KJV` | 2026-12-04; immutable Windows-1252 source read directly | Primary exposition and verse audit; no corpus changes or independent-review claim |
| Preserved book overview | Entire `source/books/05-deuteronomy.md` at content start | 2026-12-04; local Markdown | Continuity of framework and latter-days qualification; existing editorial synthesis, not a teacher source |
| Canonical passage register | P0674 only, including all its fields | 2026-12-04; local JSON | Prevent duplication and propose a scoped refinement; not a new audit of the entire register |
| Existing Leviticus examples | `source/leviticus-chapters/01.md`, first two chapter records in `leviticus-audit-01-14.json`, first two records in `research-leviticus-early.json`; existing artwork/visual schema examples | 2026-12-04; local source | Formatting and provenance models only; their teacher quotations were not reused as evidence for Deuteronomy |
| Project contracts | AGENTS, context/status/workflow/plan, continuity, pilot readiness and exact validation contract, own handoff | 2026-12-04; tracked documentation | Operating scope and preservation requirements |

The independent reviewer subsequently re-read the actual book-branch materials above and the current shared assignment from live main. The 28 exact Scripture ranges in `review-deuteronomy-01-04.json` include every assigned verse and all actual draft cross-reference passages; the original Joshua 2 chapter-level pointer was read in full before being narrowed to the author’s exact locator. Deuteronomy 5:1–5 was read only to confirm the next-discourse transition; no later chapter was drafted. The reviewer read the complete overview, the complete Leviticus 1 example, the first two Leviticus audit and early research records, the global style/first painting example and first Leviticus visual entry. All Deuteronomy register rows were screened for overlap, with P0674 checked in full; this is not a new whole-register or later-chapter audit. Existing teacher metadata was inspected only as a formatting/provenance example. No underlying teacher PDF, caption, audio or video was reviewed.

The raw Scripture SHA-256 is `ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5`. No raw private teaching material, external download, audio/video/caption review, or vidIQ usage occurred in this author task.

## 6. Next action

The coordinator publishes the exact reviewed/staged Deuteronomy tree to the inspected live `book/05-deuteronomy` branch and records the actual remote checkpoint after verification. The review file cannot contain its own final commit hash. Consult the current main coordinator evidence and [book history](https://github.com/bentlema/bible-study-guide/commits/book/05-deuteronomy) for the verified publication identity.

The next editorial milestone is **official teacher-source access assessment and initial comparison of the same chapters 1–4, with Numbers first in canonical priority**. When the coordinator separately assigns Deuteronomy, locate the relevant official Breaker/Missler material, record what is actually accessible, and compare a bounded first segment with precise page/section/timestamp locators and medium limits. Include `DEU-REV-005` and `DEU-REV-006` in the comparison questions. Keep unavailable material pending; do not infer teaching from catalog listings or imply that caption review equals audiovisual review. Morris/CMI comparison is added only where relevant and actually accessed.

Stop this assignment at its independent-review checkpoint. Chapters 5–34, generated artwork/diagrams, their visual inspection, offline rendering, new private asset preservation and complete-book integration are not started here. Keep Deuteronomy outside `edition-config.json` and preserve P0674. At the completed coordinator handoff, automatically provide a ready-to-paste next-chat continuation prompt with the latest published coordinator/book commits, live-state inspection instructions, required records and concrete next action. Historical SHAs never authorize reset or force-push.

## Verification and preservation checkpoint

Current review command actually run after the manuscript/audit/painting-plan corrections:

```bash
node source/scripts/validate-pilot.mjs --book Deuteronomy --chapters 1-4 --report-dir /workspace/scratch/fb8f0fef7882/qa/deuteronomy
```

- Current result: PASS, exit 0, all 161 mapped/audited verses, 430 reference strings, 14 checked inputs and zero issues. Report SHA-256: `5f645aafdcede1f771ed6a8e0cc9bb3d04dcd356cc8ae0f048d52915897e7845`. All checked input identities are embedded in the separate review record.
- The review JSON and handoff are not pilot-validator inputs; their human evidence contract and six-field continuity were separately inspected. The generic machine pending list is preserved and does not supersede the independent review evidence. `complete_book` and `release_ready` remain false.
- Publication is coordinator-owned: the reviewed checkpoint is prepared as an inspected staged tree at its original HEAD, for exact-tree publication and verified fast-forward. No local-only or staged state is represented as already pushed.

Historical author-draft command and result (unchanged evidence; these hashes apply to the original draft inputs):

```bash
node source/scripts/validate-pilot.mjs --book Deuteronomy --chapters 1-4 --report-dir /workspace/scratch/52d6b2f661ce/qa/deuteronomy
```

- Report: `pilot-deuteronomy-1-4.json`, outside the repository. SHA-256: `94f0a88d57c20809217fc18f0518409d96d3b5680434cc127a32f4cecdfe4776`.
- Result: `PASS`, `validation_mode: pilot-draft`, 161/161 mapped and audited verses, 429 reference strings, 14 inputs with identities, zero issues. Four paintings planned, none generated/reviewed. `complete_book: false`; `release_ready: false`.
- Checked input hashes are retained by the report and summarized in coordinator evidence. The handoff itself is not a validator input; its update does not change the checked manuscript/data bytes.
- Source integrity: original KJV bytes/hash, existing overview, book-opening painting, canonical P0674/global register, edition configuration, generated assets, shared outputs, frozen rebuild/tag identities, and historical evidence are unchanged by this task.
- The ordinary full-edition validator and already verified tooling tests were not repeated because no shared implementation or registered edition input changed. Their previous results are historical evidence and do not substitute for this explicit range PASS.
- Independent editorial review is now complete within the exact scope of its separate record, with two deferred findings. Teacher comparison, actual art/diagram generation and visual review, offline chapter edition, complete book/release, and new private bundle/restore verification remain unperformed.
- Newly created non-Git dependencies: none. Temporary reproducible author helpers and external QA reports are not unique artwork or private source dependencies. No claim of a new private archive is made.
- Resume from Git source and coordinator evidence, not from the availability of this hosted filesystem. Do not alter the frozen `Bible-Study-Guide-1.3.0-rebuild-2026-12-04.zip` (SHA-256 `279b4829b4152bf74f20f9888222ae44b87b1e2f3d4498a8cfd4e3493097728d`, source `9de1d979154857b741279bcd55511ee9fa8fd272`).
