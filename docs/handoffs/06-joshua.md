# Joshua — book handoff

Last updated: 2026-12-04 (America/Boise). Status: **first Joshua 1–4 manuscript/audit/source-record/register-proposal/visual-plan draft complete and structurally validated**. Full book: 24 chapters; this assignment covers 4 chapters and 83 verses. Actual successor owner: `/root/joshua_draft`. Independent editorial review, teacher comparisons, visual production and an offline chapter edition remain pending. No continuing background task is implied. This handoff follows [TEMPLATE.md](TEMPLATE.md).

**Coordinator publication snapshot:** [`5cc7db974e84d3ef628826316a72977967e1aba5`](https://github.com/bentlema/bible-study-guide/commit/5cc7db974e84d3ef628826316a72977967e1aba5) on `book/06-joshua`; verified tree `e6fac9ccb82432c224a8ef735eb652e4839500ec`. The local branch and remote commit were equal and the book worktree was clean after publication. Manuscripts and data fragments named below are on that book branch; they are not integrated into main's edition. [First-draft evidence](../qa/pilot-drafts-2026-12-04.json) records the exact validated inputs. Follow [the independent-review assignment](../PILOT-REVIEW.md) next.

Read [AGENTS.md](../../AGENTS.md), [PROJECT-CONTEXT.md](../PROJECT-CONTEXT.md), [STATUS.md](../STATUS.md), [WORKFLOW.md](../WORKFLOW.md), [source/PROJECT-PLAN.md](../../source/PROJECT-PLAN.md), [PILOT-READINESS.md](../PILOT-READINESS.md) and [PILOT-VALIDATION.md](../PILOT-VALIDATION.md). Actual committed records and source, not a prior chat or filesystem path, carry this task forward.

## 1. Starting version

- Historical edition 1.3.0 source baseline: `56433c805834a151bf970dae9e9d2596bd91df5a`.
- Migration integration: `2d580dc1f0c2f819d7e196d1d40e283d6363155e` on main through [PR #1](https://github.com/bentlema/bible-study-guide/pull/1).
- Pilot branch creation baseline: reviewed tooling merge `954519ecdcd92d25eb2121eedff5fa07a17d6e98`, following [PR #2](https://github.com/bentlema/bible-study-guide/pull/2). Tooling source: `2234e00ec48c9dd77e051ad3bc826fce22748272`.
- **Live content-starting commit:** `b95c1a6fd75c8ba461b06b26a108d60211a8baae`, the later published pilot-launch checkpoint. At this session's initial inspection, local `book/06-joshua` was clean at that commit; the coordinator independently confirmed the same remote main/pilot heads and no open PRs. These are historical references, never instructions to reset newer work.
- Branch/worktree: `book/06-joshua`; `/workspace/scratch/6b3ec4fc30aa/book-06-joshua` was actually available in the hosted execution environment. This does not imply MacBook access or guarantee a future session's filesystem.
- **Ownership transfer:** `/root/joshua_draft` explicitly succeeded the stopped launch worker `/root/joshua_pilot` for the same bounded scope. The handoff recorded the successor, clean live start, exact owned paths and planned SVG path **before any chapter or fragment edits**. The prior worker only completed read-only launch acknowledgment.

### Exact owned paths

| Deliverable | Owned path / actual state |
|---|---|
| Four manuscripts | `source/joshua-chapters/01.md` through `04.md` — first drafts |
| Initial author audit | `source/data/joshua-audit-01-04.json` |
| Actual reviewed-source records | `source/data/research-joshua-01-04.json` |
| Register proposals | `source/data/prophecy-joshua-01-04.json` — no canonical IDs assigned |
| Four painting plans | `source/data/artwork-plan-joshua-01-04.json` — planned only |
| Useful diagram plan | `source/data/visuals-joshua-01-04.json` — planned only |
| This handoff | `docs/handoffs/06-joshua.md` |
| Reserved deterministic SVG | `assets/joshua-jordan-memorial-sequence.svg` — exact path recorded before production; file not created |
| Future chapter paintings | `assets/paintings/joshua-01.jpg` through `joshua-04.jpg` — not created |
| Future painting review | `source/data/artwork-validation-joshua-01-04.json` — not created; no review PASS claimed |
| **Reserved independent editorial review** | `source/data/review-joshua-01-04.json` — coordinator-assigned future review record; not created by the author |

The existing `source/books/06-joshua.md`, book-opening painting, immutable KJV and shared files remain unchanged. Shared scripts/configuration, global registrations and registers, navigation, edition metadata, historical evidence and generated/release outputs remain coordinator-owned. A later chapter range requires an explicit updated assignment.

## 2. Completed work

| Deliverable | Exact completed scope | Evidence |
|---|---|---|
| Primary reading | All 83 verses of Joshua 1–4, plus the explicit cross-reference ranges in the KJV source record | Immutable PCE text; `JOS-01-04-KJV` |
| Manuscripts | Four substantive chapters: commission and courage; Rahab; Jordan sign; memorial stones. Each contains a complete reading map, exposition, difficult passages, prophetic/Messianic distinctions, cross-references, study questions and scoped source notes | `source/joshua-chapters/01.md`–`04.md`; 7,212 whitespace-counted words in total |
| Initial author audit | All verses explicitly listed once: chapter counts **18, 24, 17, 24**. Twenty passage findings account for the narrative units and distinguish prediction from other material | `source/data/joshua-audit-01-04.json`; not independent review |
| Reviewed-source records | Four records: actual KJV reading; preserved Joshua overview; Leviticus/artwork format examples with exact scope; existing register rows P0687/P0688 | `source/data/research-joshua-01-04.json` |
| Register proposals | Six local proposal records, including explicit refinements of P0687/P0688 and qualified adjacent/contextual entries | `source/data/prophecy-joshua-01-04.json`; canonical register untouched |
| Visual plan | Four opening-painting plans in the exact established style and one sequence-diagram plan with a separate river-stone inset | Book-specific artwork/visual fragments; all statuses `planned` |
| Structural validation | Explicit Joshua 1–4 validator PASS: **83 expected, 83 mapped, 83 audited, 398 reference strings, zero issues**, four planned paintings | External report and input hashes below; `complete_book: false`, `release_ready: false` |
| Author inspection | Read authored manuscripts, verified reference scope, inspected JSON proposals and diff/path boundaries; fixed a repeated-book comma citation that the resolver rejected | No script or shared-schema change needed |
| Coordinator acceptance inspection | Coordinator reported reading all four manuscripts and finding no concrete drafting blocker; scope was a limited acceptance inspection | Does **not** complete the separately pending independent editorial review |

The preserved launch evidence remains historical: the original missing-draft check correctly failed before these manuscripts existed. It is not replaced or relabeled by this first-draft PASS.

## 3. Outstanding work

- **Next:** independent editorial review of Joshua 1–4 before further expansion, in `source/data/review-joshua-01-04.json`, under the coordinator's assignment. Check verse coverage, claims, cited passages, source scope and the specific questions below.
- Review the ethical discussion of Rahab's deception alongside what Hebrews and James actually commend; compare alternatives without attributing an unreviewed teacher position.
- Review the distinction between the river stones and Gilgal stones, the qualified narrative sequencing, and the limits imposed on map/artwork reconstruction.
- Review land-promise scope, the obedience/success language and the use of Hebrews 4 and Hebrews 13 without transferring Israel's territorial commission to the church.
- Resolve register proposals under coordinator policy: preserve P0687 and P0688; decide whether adjacent statements should become cross-links, refinements or distinct contextual rows. No new P-number has been assigned.
- Assess access to and compare relevant Breaker/Missler teaching and Morris/CMI where relevant. No chapter-specific source from those teachers was accessed in this draft; no caption/audio/video review or usage credit expenditure is claimed.
- Generate the four opening paintings and deterministic diagram, inspect visual accuracy against the stated passages, preserve original masters and record actual provenance/review evidence.
- Produce and verify any required incremental private-master/research backup and restoration; two independent copies and a restore test are **not** established by this draft. No new such private dependency was created here.
- Draft Joshua 5–24 in later bounded assignments after coordinator sequencing; they are unstarted in this branch.
- Complete-book integration, shared registrations, offline HTML/PDF review and a versioned release remain later milestones. Partial Joshua stays outside `edition-config.json`.

## 4. Editorial decisions

| Decision | Rationale and limits |
|---|---|
| Read Joshua 1 in its covenant commission | Named recipients, territory, the fathers' oath and Mosaic continuity govern the promise; courage is directed toward obedience to the law. Success is not an unrestricted wealth formula. |
| Preserve real historical rest and later canonical comparison | Joshua's land-rest is affirmed; Hebrews 4 discusses the rest that still remains. Hebrews 13 supplies presence-language application without transferring a territorial grant. |
| Separate Rahab's lie from the actions explicitly commended | Joshua reports her false statement; Hebrews 11:31 and James 2:25 commend faith expressed in receiving and protecting the messengers. A fuller ethical comparison remains pending. |
| Keep the scarlet line's stated purpose distinct from further typology | Joshua identifies the rescue sign. The reviewed New Testament passages do not identify its color as a prediction of Christ's blood. Matthew 1:5 supplies the genealogical connection retained from the overview. |
| Preserve P0687 and P0688 | These canonical entries already cover Joshua 1:1–9 and Joshua 3:7–13. Local proposals identify refinements and possible cross-links; they never overwrite or duplicate canonical IDs silently. |
| Treat the Jordan announcement as actual prediction and narrated fulfillment | Joshua 3 states the sign and timing; Joshua 3:14–17 and Joshua 4:14, 18 record the crossing and leadership confirmation. No geological mechanism or precise modern site is supplied. |
| Distinguish the two stone settings on the straightforward KJV reading | Joshua 4:8–9 and Joshua 4:20 distinguish carried stones from stones set in the river. Physical arrangement, continuing visibility and modern survival remain unspecified. |
| Retain narrative/calendar limits | Three-day notices are not forced into an unsupported hourly chronology. The tenth-day crossing is read beside Passover dates without constructing an end-times timetable. |
| Keep initial status honest | Manuscripts, initial author audit and planned art are complete only within this bounded draft. No teacher, independent-review, generated-image, offline-edition or release completion is inferred. |

## 5. Source records

| Reviewed source | Actual locator/scope | Medium/date | Use and limits |
|---|---|---|---|
| Supplied KJV PCE | Joshua 1:1–4:24, all 83 verses; 29 additional explicit reference ranges listed in `JOS-01-04-KJV` | Local Windows-1252 text read 2026-12-04 | Original exposition and cross-reference checks; not an audit of every chapter mentioned elsewhere |
| Preserved Joshua overview | Entire `source/books/06-joshua.md` | Tracked Markdown, 2026-12-04 | Continuity; not a newly reviewed teacher source |
| Leviticus and visual examples | Entire Leviticus 1 manuscript; first two audit chapter records and first two early research records; global artwork style/first entry; first Leviticus visual entry | Tracked Markdown/JSON, 2026-12-04 | Structural precedent only; no borrowed claim that its cited teacher notes were reopened |
| Existing passage register | P0687 and P0688 only | Tracked JSON, 2026-12-04 | Identity/overlap preservation; not a fresh audit of the entire register |

Exact metadata, locators, source IDs and limitations are in `source/data/research-joshua-01-04.json`. Every manuscript cites the relevant stable records. No new external teacher material, archaeological report, private transcript, original artwork master or source PDF was retrieved. The source checksum remains `ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5`.

## 6. Next action

The coordinator publishes the exact validated book checkpoint and records its actual remote SHA in coordinator evidence and status. A commit cannot contain its own final SHA; consult the [book branch history](https://github.com/bentlema/bible-study-guide/commits/book/06-joshua) and the latest [coordinator handoff](00-coordination.md) for publication confirmation rather than treating a local file or staged tree as proof of a push.

Then assign an **independent editorial review of Joshua 1–4**, with Numbers retaining canonical priority across the three pilots. Inspect live main, branch/PR state and local changes first; preserve anything newer. Read the four chapters and all 83 assigned verses, check the cited cross-reference/source scope and audit decisions, and create the reserved `source/data/review-joshua-01-04.json` only when that review actually occurs. Record findings, resolutions and remaining uncertainties; rerun the explicit pilot validator if edits change its inputs. Stop at the reviewed 1–4 checkpoint before starting chapters 5–24 or combining unrelated artwork/teacher milestones.

At completion, provide a ready-to-paste continuation prompt with the latest **published** coordinator/book checkpoints, live-state inspection instructions, required records and next action. Preserve this convention in the prompt itself. Historical SHAs never authorize reset or force-push.

## Verification and preservation checkpoint

Command actually run from this book worktree:

```bash
node source/scripts/validate-pilot.mjs --book Joshua --chapters 1-4 --report-dir /workspace/scratch/52d6b2f661ce/qa/joshua
```

- Result: PASS, exit 0; 83/83 mapped and initially audited verses; 398 checked reference strings; four valid reading maps and audits; zero errors; four planned paintings; no generated/reviewed images. `complete_book` and `release_ready` are false.
- External report: `/workspace/scratch/52d6b2f661ce/qa/joshua/pilot-joshua-1-4.json`; SHA-256 `8e37a1aa040743ffe79f798a42c679424e3776f47600750463139b280b048efd`. This hosted scratch report is execution evidence, not a durable private-asset backup. The coordinator records the published summary and input identities.
- The first run rejected one comma-separated citation with repeated full book names. The sentence was changed to separate references in prose and the actual range command rerun successfully. No tool/schema implementation change was made.
- No full-edition rebuild, PDF/ZIP, browser, source regression or build-isolation rerun was needed: this task changes only its 10 owned draft/handoff paths. Existing verified tooling/release evidence remains historical and unchanged.
- Independent editorial review, all teacher comparisons, generated/visually reviewed art, offline chapter rendering and private backup/restore remain unperformed here.
- New finished reading assets and private dependencies: none. New durable work is the book-specific public source checkpoint. Do not claim that the private-asset milestone is complete merely because this source is published.
- All completed manuscripts/assets/fonts, canonical register IDs, generated outputs, historical reports, frozen tags and immutable Scripture are preserved. The frozen rebuild remains `Bible-Study-Guide-1.3.0-rebuild-2026-12-04.zip`, SHA-256 `279b4829b4152bf74f20f9888222ae44b87b1e2f3d4498a8cfd4e3493097728d`, source `9de1d979154857b741279bcd55511ee9fa8fd272`.

### Validated manuscript and fragment identities

| Input path | SHA-256 at successful validation |
|---|---|
| `source/joshua-chapters/01.md` | `b260a1f7eb9d9ef0bf7b52be94e4c944e5aeb824c5a745708769392b068ebdbd` |
| `source/joshua-chapters/02.md` | `7595b2a17f3282207dd26b2e84aac68afd7ef36bf8753fd43b29e264f2fb49c7` |
| `source/joshua-chapters/03.md` | `4782632fc5eb10edbf90bf478fb347383d99e9d2af17b21690cc7a03434e8d98` |
| `source/joshua-chapters/04.md` | `85d351bc3fd52fbd73d51e36c5a69d0d0f867f2cf9927d62f1ac890ec1d8fb91` |
| `source/data/joshua-audit-01-04.json` | `cfbec139758cd6056545c4bdfa7a1cb631c5f59fab360daa48f0349785fcbcee` |
| `source/data/research-joshua-01-04.json` | `3eb5a581a1b057b424aee82bbe7c1c92cbc273eae30a2aea04731bcbd22a3ccd` |
| `source/data/prophecy-joshua-01-04.json` | `7c711283c3b4e5734d3337b736b93d0a20639442a6f33dd319f47d56b7cd5bfd` |
| `source/data/artwork-plan-joshua-01-04.json` | `717a6e4138331026ad818a0609d9c0a97668456cec12a906c064327665385084` |
| `source/data/visuals-joshua-01-04.json` | `b0ed6aaada5e339f885413d84800d95705c1090980f36d48d88d4246c0925241` |

These identities plus the content-starting commit identify the checked scope without a self-referential commit hash. The handoff is the tenth owned path and records the validation; it is not itself a pilot-validator input.
