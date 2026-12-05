# Numbers 1–4 delivered-pilot evaluation

Evaluation date: **2026-12-05 (America/Boise)**. Actual coordinator: `/root`. Status: **bounded evaluation complete; Scripture-navigation follow-up proposed, not implemented**. Publication and final preservation verification are recorded after the containing commit in a separate receipt and the next-chat prompt.

## Decision

Keep the accepted Numbers 1–4 reader as the current review edition. Its chapter structure, accepted illustrations, reading maps, Scripture separation and explicit source qualifications give it a useful foundation for study. The most concrete next improvement is the trip from a citation to each of its passages and back to the exact reading location.

This evaluation records **two medium-priority navigation improvements and one low-priority suggestion**. These are new presentation findings, not changes to the historical theological findings or a reversal of production acceptance. The single proposed subsequent assignment addresses **NUM-PRES-001 and NUM-PRES-002**, including an index to the existing Scripture chapter groups. The chapter-section/diagram shortcut suggestion, NUM-PRES-003, remains outside that assignment. See the [separate follow-up contract](NUMBERS-PILOT-FOLLOWUP-CONTRACT.md).

No reading feedback from Mark was supplied during this evaluation. Statements about likely reader effort are coordinator judgments from the actual document and its links, not measured user outcomes or a claim of human approval.

## 1. Starting state, ownership and acceptance

Before repository edits, `/root` recorded the assignment, inspected starts, owned paths, reviewers, acceptance contract and exclusions in a scratch pre-edit record. Its exact contents and identity are retained in [the evaluation QA](qa/numbers-01-04-pilot-evaluation-2026-12-05.json). A new, separate coordinator worktree/branch, `coordinator/numbers-pilot-evaluation-01-04`, was then created from the inspected live main. Existing checkouts were not reset or reused for edits.

| Inspected input | Commit |
|---|---|
| Live main / evaluation start | `dbddd5bb0b167fa50e8fc1b56f80dc3b8c18dcc1` |
| Main parent / published pilot tooling | `d38cb1cd5a2a70f4a9089702cfab9b67cdf1c30c` |
| Main tree | `5f93596440400ceb3a72646e88248e8586dac3cf` |
| Numbers book input | `26bc82b0fc09135e85557f21bd5e6f650559f686` |
| Deuteronomy preservation reference | `13771f2371a65e302b4430899739d676a854b6c8` |
| Joshua preservation reference | `a0fb8b249a2bc5c49d1815b0112e6611de164475` |
| Shared content pin | `23982e4bc230ff6d4012480b74a80610a121f6d7` |

The initial inspection found no open PRs, seven advertised remote branches, two historical PR head refs and two tags. It recorded all sixteen actual worktree registrations: four available and twelve unavailable; nineteen original local head/tag refs; seven remote-tracking refs; and four preexisting changed files. The nine supplied historical local objects were absent; no recovery is claimed. The one evaluation worktree is an actual addition, bringing the current registration count to seventeen, five available and twelve unavailable. Earlier environments' registration counts are not reconstructed.

Only these nine repository paths were assigned:

```text
docs/NUMBERS-PILOT-EVALUATION.md
docs/NUMBERS-PILOT-FOLLOWUP-CONTRACT.md
docs/qa/numbers-01-04-pilot-evaluation-2026-12-05.json
docs/PROJECT-CONTEXT.md
docs/STATUS.md
docs/WORKFLOW.md
source/PROJECT-PLAN.md
docs/handoffs/00-coordination.md
docs/NUMBERS-PILOT-EDITION.md
```

Acceptance for this task required exact delivered-artifact identification, inspection of current authority and actual Numbers inputs, evidence-based usability/content-presentation findings, honest separation of static/retained-render/fresh-runtime evidence, exactly one proposed successor contract, independent documentation/preservation review, a bounded allowed-path diff, expected-head/no-force publication and a complete handoff. All implementation, manuscripts, book handoffs, assets, historical QA, aggregate data and existing artifacts remained read-only. No full accepted offline/release suite was rerun.

## 2. Exact artifact and evaluation method

The original delivered version was restored and freshly extracted; it was not rebuilt or repackaged.

| Item | Exact identity |
|---|---|
| Reader ZIP | `Bible-Study-Guide-Numbers-01-04-HTML-Pilot-2026-12-05.zip` |
| ZIP size / SHA-256 | 5,529,960 bytes / `ac289a5c5e5cfdedfa1a1cba667feefadcdb2de9156cb8df93b7f08e6d202de6` |
| Saved item / backing version | `libfile_2a025976e85c8191b450d41459f288fe` / `file_0000000089a881fdb56c96c80e0bb0cc`, version 0 |
| Extracted HTML | 367,075 bytes / `cf3eeec5134825e87b9789db569be540a96e89600298ad8d5535f2e726c6ace2` |
| Payload | Nineteen regular files, 7,119,160 bytes; no enclosing folder |
| Published tooling named by artifact | `d38cb1cd5a2a70f4a9089702cfab9b67cdf1c30c` |
| Public review-evidence ZIP | 10,066,147 bytes / `316ca6cfa968f6b2e93bfd8dafeb61de01af20257157813e3837195c74143be3` |
| Public review-evidence saved version | `libfile_11476a72c2008191bb936eede4193b22`, version 0 |

Fresh checks matched all nineteen extracted member identities to both the before/after inventories of the retained final browser report and the final independent layout report. All five implementation files named by that report match live main. Twenty-two selected retained PNGs were matched to their original report/index hashes and directly inspected by `/root`. Their exact member names, hashes and inspection notes are in the QA. These were **historical captures viewed again**, not new screenshots or a new browser run.

The read-only authority reviewer `/root/authority_review` read 29 current-main authority/template/handoff blobs and parsed all eight requested QA documents, including all three teacher-comparison and all three visual records. Repetitive historical identity arrays were inspected structurally; their old checks were not rerun. The independent content reviewer `/root/content_presentation_review` read all four actual Numbers manuscripts and their audit/research/review/comparison/artwork/visual/acceptance/handoff records from the live Numbers commit, then inspected the exact delivered HTML and CSS. Main's handoffs were treated as publication snapshots, not substitutes for the book source.

### Runtime limits

The connected Browser tool could not run without an originating connected-browser context. The cloud browser rejected the local `file://` URL under its URL security policy. No alternate route was used to bypass that denial. A local launcher was present, but its underlying Chromium executable was absent; it was not launched or installed. No dependencies or lockfiles were changed.

**Fresh interactive/browser evaluation remains unavailable and unperformed in this session.** It is not marked PASS or silently skipped. The prior accepted Chromium 158.0.8127.0, network-blocked 1440 × 1000 and 390 × 844 results remain historical evidence bound to these exact bytes. This review adds no Safari, Firefox, physical-device, keyboard-use, touch-use, accessibility-conformance or fresh offline-runtime certification. Static link facts and direct observations of retained images are sufficient for the bounded findings below; an implementation revision must obtain new actual acceptance for its changed output.

## 3. Findings

### NUM-PRES-001 — medium: reach every passage in a grouped citation

The exact HTML has 306 Scripture-link anchors. Twenty-eight contain semicolons and eight additional anchors contain commas; there is no overlap. Thus **36 anchors have those textual passage-list delimiters**. Seven comma cases are same-book/chapter lists; the eighth is the named-book form `Isaiah 6, Ezekiel 1`. This is a defined delimiter inventory, not an exhaustive new reference parser or a count of missing passages.

Each of those anchors has one destination: its first declared verse. All declared verse targets are present. For example, `#reference-97` displays **Genesis 49:8–10; Hebrews 7:11–17** but links to `#verse-1-49-8`. Hebrews 7:11 is included at `#verse-58-7-11`, but its return menu does not lead back to `#reference-97`. A reader comparing the two passages must find the second location separately. `#reference-80` lists 1 Corinthians 14:40 before 1 Corinthians 12:14–26, so canonical appendix order can also require moving backward. `#reference-14` has the same issue within Numbers 1:2–3, 44–49.

The appendix has 38 existing book/chapter headings and no local index links to those headings. Its introductory explanation is clear, but a reader opening the appendix directly has no chapter selector. The retained mobile Scripture-opening image shows the introduction followed by Genesis 12, consistent with the static structure.

**Proposed outcome:** make the distinct cited passage groups directly reachable, preserve their original text and complete verse coverage, supply a route back to the originating citation from the newly exposed passages, and offer a compact local index of the existing 38 Scripture groups. Use the unchanged authoritative resolver. This is a navigation improvement; no omitted verse, broken current target or false historical acceptance is alleged.

### NUM-PRES-002 — medium: distinguish return destinations

Thirty-three verse return menus contain identical visible labels for different citation destinations. At `#verse-4-1-1`, four links read **Chapter 1 — Numbers 1** but point to `#reference-2`, `#reference-41`, `#reference-54` and `#reference-55`. At `#verse-4-4-1`, six destinations share **Chapter 4 — Numbers 4**. The largest observed menu, at `#verse-4-2-1`, has eighteen entries.

The current menus contain distinct functional destinations, and the page also tells readers to use browser Back. The problem is choosing a particular destination from its label after reading or comparing more than one passage. A chapter name and repeated reference do not identify the paragraph, question or section to which the reader will return.

**Proposed outcome:** include actual section/source context and a stable occurrence discriminator where needed. Distinct destinations in one return menu must have distinguishable visible and accessible labels. Later passages exposed by NUM-PRES-001 need equally clear returns. No runtime timing, touch-target usability or subjective annoyance was measured here.

### NUM-PRES-003 — low: optional chapter-section and diagram shortcuts

The four manuscripts expose 49 heading IDs, and the reader has five diagram-placement IDs; none is offered as a local inbound navigation choice. Existing chapter cards lead to chapter openings, and chapter navigation follows the chapter and its diagrams. This is coherent for linear reading, but returning to a study question or diagram requires scrolling or browser Find.

Possible later shortcuts could target difficult passages, questions, source notes and diagrams without changing content order. **This suggestion is recorded only and excluded from the single proposed next assignment.** Mark's actual reading feedback may change its priority.

## 4. What the evaluation supports keeping

| Area | Observation and implication |
|---|---|
| Scope and major uncertainty | The opening explicitly says partial, four of 36 chapters, with 188 assigned verses and six open editorial questions. The 22,300-versus-22,000 question is emphasized before contents and again in the findings section. Preserve that prominence. |
| Chapter reading | All four retained mobile openings show the matching painting, qualified caption and clear chapter heading. Desktop/mobile prose samples show consistent spacing and distinct Scripture links. No broad typography or artwork redesign is supported by this evaluation. |
| Reading maps and questions | Retained two-column maps keep verse ranges beside their explanations. The sampled six chapter-3 questions remain distinct. Wider census rows become labeled cards at narrow width; that trades side-by-side comparison for vertical reading, without losing the labels. |
| Source boundaries | The visible source summary clearly distinguishes two reviewed content sources, seven access-only entries and five comparisons. Selected caption/article locators and missing coverage remain explicit. The separate current-status note explains historical manuscript wording. |
| Scripture | The local appendix distinguishes Scripture from commentary, explains supplied-word italics, and warns that some supporting chapters contain only cited ranges. Preserve that warning when adding an index. The prior complete 487-verse text/italics check is historical; it was not repeated here. |
| Diagrams | The retained desktop camp diagram shows relationships and qualifications clearly. Narrow embedded captures show part of a wide diagram, with explicit panning instructions and a local full-size link. This accepted interaction tradeoff is not a newly tested mobile gesture and does not justify regenerating artwork. |

Retained viewport edges sometimes cut through preceding navigation or text because of the historical scroll position. They are not evidence that content was removed. The mobile opening places the contents below the initial viewport; without Mark's reading feedback, this review does not assign a landing-page redesign.

## 5. Editorial, source and preservation continuity

All historical findings remain unchanged: **13 resolved / ten deferred / zero blocking across 432 verses** in that historical scope. Numbers NUM-REV-006–011 remain deferred, with 006 major. Deuteronomy DEU-REV-005/006 and Joshua JOS-REVIEW-005/006 remain minor/deferred. Presentation IDs in this document are separate from those editorial IDs.

Preserve the Numbers count discrepancy without an invented 300-person category; demographic uncertainty; Deuel/Reuel; service-age qualifications; both 603,550 statements; and the general/specific march and ark notices. Four paintings remain unchanged, including Numbers 4 at 1671 × 941 and the other three at 1672 × 941. Camp/departure placements remain chapters 2 and 3, and counts/service placements 1, 3 and 4.

Numbers source scope remains **2 reviewed / 7 access-only / 5 comparisons**: Breaker selected English captions 11:41–14:57; Missler “The Camp of Israel,” actual HTML paragraphs 1–5 plus the selected static image. There is no chapter-specific teacher comparison for Numbers 1 or 4. Caption starts are not utterance endpoints; selected passages are not complete articles, chapters, sessions, series or audiovisual comparisons. Missler Sessions 1–2 instructional media and handbook contents remain unaccessed for all three books. Deuteronomy's 3/7/6 and Joshua's 3/10/5 exact locators, gaps, and JOS-REVIEW-005/006 qualifications remain in the unchanged authority records and the evaluation QA.

All six distinct private bundles retain one historically saved, exact-version-restored copy each. Every second independent durable copy is pending and all `fully_preserved` flags remain false. The public reader, public evidence, this evaluation and temporary restores close none of those gaps. The separate frozen Deuteronomy manifest clarification and Joshua's pre-freeze clarifications are unchanged.

Canonical IDs P0674/P0687/P0688, the immutable KJV SHA-256 `ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5`, and frozen rebuild SHA-256 `279b4829b4152bf74f20f9888222ae44b87b1e2f3d4498a8cfd4e3493097728d` at archive source `9de1d979154857b741279bcd55511ee9fa8fd272` remain preserved. No private bundles, frozen rebuild, new teacher sources, audio/video or instructional handbooks were accessed. Image-generation/edit calls and vidIQ calls were zero; no consumption claim is made.

## 6. One proposed next assignment and stopping point

The proposed assignment is **Numbers 1–4 static Scripture navigation refinement** under the [follow-up contract](NUMBERS-PILOT-FOLLOWUP-CONTRACT.md): per-passage access, clear return context and an index of the existing Scripture groups. It has its own exact ownership, immutable inputs, fresh changed-output browser/layout gates and distinct artifact identity requirements. It has not begun. A future successor must inspect live state and record actual starts/ownership before editing.

This evaluation stops after its documentation/evidence, independent review, publication verification and handoff. No PDF, chapter 5+, another book's production, artwork, complete-book integration, edition-config registration, canonical aggregate update or integrated release is assigned. Newly supplied missing source evidence or an independent private-copy destination requires its own separately bounded scope; neither was supplied here.

At completion, automatically provide a ready-to-paste next-chat prompt with actual latest coordinator/book/tooling checkpoints, live inspection and preservation requirements, the next recorded bounded action and this continuing prompt-at-completion instruction. Checkpoints are references, never reset instructions.
