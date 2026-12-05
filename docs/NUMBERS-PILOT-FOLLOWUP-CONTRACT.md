# Proposed follow-up — Numbers 1–4 static Scripture navigation refinement

Established by the coordinator evaluation on **2026-12-05 (America/Boise)**. **Proposal only; implementation has not begun.** This document defines one future bounded assignment. Its existence does not start that assignment or authorize it within the completed evaluation turn.

Read the [evaluation](NUMBERS-PILOT-EVALUATION.md), [evaluation QA](qa/numbers-01-04-pilot-evaluation-2026-12-05.json), current-main AGENTS/context/status/workflow/plan and coordinator handoff, plus the unchanged [production contract](NUMBERS-PILOT-EDITION-CONTRACT.md), [production record](NUMBERS-PILOT-EDITION.md) and production QA.

## 1. Purpose and precise outcome

Improve the Scripture-reading round trip in the isolated Numbers 1–4 pilot while preserving every manuscript word, all Scripture text and all source/interpretive qualifications.

The only user-facing changes assigned are:

1. **Passage access:** a reader can deliberately reach each distinct constituent passage in a compound or discontiguous citation, including semicolon lists, same-chapter comma lists, named-book comma lists and backward canonical order. Preserve the original citation text and its complete meaning; use additional static controls or faithful link segmentation without rewriting the manuscript.
2. **Return context:** from the newly exposed passages and existing return menus, the reader can identify and return to the originating reading location. Use actual chapter/section/source context and stable occurrence labels when needed. Two distinct destinations in a menu must not have indistinguishable visible or accessible labels.
3. **Scripture index:** a compact, keyboard-accessible local book/chapter index reaches exactly the existing 38 Scripture groups. Retain the distinction between complete assigned Numbers chapters and supporting chapters that contain only cited ranges.

These changes address NUM-PRES-001 and NUM-PRES-002. They do not include NUM-PRES-003 chapter-section/diagram shortcuts, a broader navigation redesign, typography changes unrelated to the new controls, persistent reading progress, search, a new application runtime or additional content.

## 2. Starting authority and immutable inputs

Inspect actual live main, open PRs, all branches, recent commits, every actual worktree registration and all local changes before choosing a separate task worktree. Preserve original heads, retained siblings, existing registrations, unavailable worktrees, preexisting changes, other remote heads, historical PR refs and tags. Do not reset to a supplied SHA, prune registrations or reconstruct an earlier filesystem.

The evaluation began at main `dbddd5bb0b167fa50e8fc1b56f80dc3b8c18dcc1`. Its containing publication is a later checkpoint identified in the next-chat prompt and publication receipt. A future implementation starts from **then-inspected live main containing this contract**, preserving newer work; it must record its actual successor and starting SHA before any implementation edit. Suggested branch name, not created by the evaluation: `tooling/numbers-pilot-scripture-navigation-01-04`.

| Input | Required baseline |
|---|---|
| Accepted tooling/content behavior | `d38cb1cd5a2a70f4a9089702cfab9b67cdf1c30c`, tree `83f8238b0a394b2b2807856063bfb48aacfb3eb8` |
| Numbers manuscripts/data/assets | `26bc82b0fc09135e85557f21bd5e6f650559f686` |
| Shared Scripture/parser/style/fonts/content | `23982e4bc230ff6d4012480b74a80610a121f6d7` |
| Deuteronomy / Joshua preservation | `13771f2371a65e302b4430899739d676a854b6c8` / `a0fb8b249a2bc5c49d1815b0112e6611de164475` |
| Original delivered ZIP | 5,529,960 bytes; SHA-256 `ac289a5c5e5cfdedfa1a1cba667feefadcdb2de9156cb8df93b7f08e6d202de6` |
| Original delivered HTML | SHA-256 `cf3eeec5134825e87b9789db569be540a96e89600298ad8d5535f2e726c6ace2` |

Use the original exact reader as the comparison baseline. Preserve its nineteen files and saved version 0 unchanged. Main's publication snapshots do not replace actual book inputs. Verify required input identities before consuming them; if they differ, record the changed scope rather than silently repinning or resetting a branch.

## 3. Exact future ownership — twelve paths

The future coordinator owns only these four implementation paths and eight documentation/evidence paths:

```text
source/scripts/build-pilot.mjs
source/scripts/check-pilot-offline.mjs
source/scripts/tests/build-pilot.test.mjs
source/pilots/pilot.css
docs/NUMBERS-PILOT-NAVIGATION-REVISION.md
docs/qa/numbers-01-04-pilot-navigation-revision.json
docs/PROJECT-CONTEXT.md
docs/STATUS.md
docs/WORKFLOW.md
source/PROJECT-PLAN.md
docs/handoffs/00-coordination.md
docs/NUMBERS-PILOT-EDITION.md
```

This proposal, the evaluation record and all historical QA remain historical evidence; new results belong in the revision record. The unchanged `source/pilots/numbers-01-04.json` continues to define input pins, canonical Numbers/4 identity, 36 canonical chapters, selected chapters 1–4 and nineteen output filenames. No configuration repinning is assigned.

All book manuscripts, book handoffs, audits/reviews/comparisons, proposed/canonical registers, accepted JPEG/SVG assets, shared `assets/style.css`, fonts/license, `assets/app.js`, `source/scripts/scripture.mjs`, the existing validator, lockfiles, full-edition scripts, edition configuration, root manifest and generated integrated outputs are read-only. Record any genuinely needed ownership change before editing; no shortcut through shared assembly is authorized.

## 4. Implementation boundaries

Keep the reader static and fully local. Use the existing authoritative resolver at build time for all book/chapter/verse/range semantics; do not implement a competing reference parser. Any passage-grouping or label generation must be derived from and checked against that resolver's complete output. The existing named-book comma normalization must retain its bounded semantics. Retain original reference text, supplied-word italics and canonical verse identity; do not add Scripture merely to simplify navigation.

Preserve all 487 unique displayed verse keys, their exact KJV text and italics, including 188 assigned and 299 supporting verses. Preserve all original manuscript paragraphs, tables, questions, historical notes and qualified conclusions. Navigation annotations must remain distinguishable from original manuscript text. Preserve all existing fragment IDs or supply stable aliases so saved links and original source/verse return targets do not silently change meaning. New link IDs must be unique and must not create nested anchors.

Keep the six Numbers findings, source-summary scope, qualifications and current-status explanations. Make the 22,300-versus-22,000 question at least as prominent as in the original. Keep four accepted paintings, exact captions/alt text/dimensions, both SVGs, their five placements and full-size local links unchanged. Do not change the accepted diagram panning or table layout except for a concrete conflict caused by an assigned navigation control, which must be documented and reviewed.

Use native anchors/details and the existing CSP. Do not add scripts, network dependencies, remote fonts, storage/progress state, full-guide controls or a new payload file. Outputs, temporary dependencies, reports and archives stay outside all checkouts; the ZIP stays outside its payload. Preserve earlier files with exclusive/new destinations.

## 5. Meaningful acceptance gates

### A. Preflight and protected scope

Record actual successor, current live starts, worktree/branch, all twelve owned paths, acceptance contract and baseline preservation inventory before edits. Verify original artifact identity and needed input/tooling identities. Check a permitted actual browser/rendering route early; the evaluation's connected browser was unavailable and its cloud browser rejected local file URLs. Do not bypass a denial or assume a prior binary/device remains accessible.

If a fresh browser route cannot be established, report the fresh-runtime gate as unmet. Safe implementation work may be retained as an explicitly incomplete checkpoint, but a revised reader must not be accepted or delivered as verified on static analysis or old screenshots alone.

### B. Navigation behavior and preservation tests

Check all 306 original citation occurrences against the baseline, with specific coverage of the 36 delimiter-bearing anchors and any other affected resolved group. The old numeric link count is a baseline inventory, not a required count after adding links.

Test ordinary single references, semicolon lists, seven same-chapter comma lists, the named-book comma case, full-chapter/multiple-chapter references, repeated verse use and backward canonical order. At minimum include original `#reference-97` (Genesis/Hebrews), `#reference-80` (backward Corinthians order), `#reference-14` (discontiguous Numbers), `#reference-219` (five listed passages), `#reference-231` (major-finding support) and `#reference-297` (named-book comma).

Verify that each assigned passage group has a correct local destination and a return to its actual origin. All 33 originally ambiguous verse menus must have distinguishable destination labels, with no new ambiguities elsewhere. Include the four original Chapter 1/Numbers 1 destinations at `#verse-4-1-1` and the larger menus at Numbers 2:1 and 4:1. The 38-group index must have exactly the existing groups, no nonexistent/full-chapter promises and correct local targets. Keyboard-focus and target highlighting must remain usable.

Use focused navigation tests and the affected builder/isolation tests. Compare all four complete manuscript structures/content against the original while excluding only explicitly identified new controls; preserve all 24 questions and all source notes. Independently verify all 487 verse keys/text/italics and unchanged copied assets/fonts, source qualifications and finding statuses. Historical complete-source validation may be reused only for unchanged matching inputs; new compiler output requires fresh composition checks. Do not invoke unchanged full-guide release suites.

### C. Actual changed-output reading and named layout review

With a permitted working browser and network blocked, open the **new** local reader at least at 1440 × 1000 and 390 × 844. Exercise passage selection, second/later passages, backward-order cases, returns after multiple passage visits, all index targets, browser Back, focus visibility and representative source/diagram links. Require no external runtime requests, failed local resources, browser/console errors, horizontal page overflow or clipped assigned controls. Record actual browser/tool versions and exact output hashes.

A separate named reviewer must inspect the rendered changed controls in realistic chapter/finding/source/appendix contexts at both sizes, including expanded return menus. Existing artwork acceptance is reused honestly. Historical screenshots cannot accept changed HTML/CSS. Viewport checks do not establish physical-device/Safari compatibility; report only actual coverage. Incorporate Mark's reading feedback if supplied without inventing it.

### D. Distinct transport, publication and handoff

Create a distinctly named navigation-revision artifact, for example `Bible-Study-Guide-Numbers-01-04-HTML-Pilot-Navigation-Revision-1-YYYY-MM-DD.zip`, using the actual Boise production date. It is still an isolated partial pilot, not an integrated edition or version bump. Its payload retains exactly the nineteen filenames in the unchanged pilot configuration, with no enclosing folder or private/cache/dependency files.

Require identical repeat payloads/ZIPs with explicit build metadata, exact member/checksum checks, fresh extraction and targeted relocated offline checks of the changed output. Verify all nineteen hashes afterward. Preserve the original accepted ZIP and public evidence untouched; give the revision new provenance, checksums, durable delivery and acceptance receipts.

Obtain independent implementation/content/layout/evidence review appropriate to the changed scope. Inspect the exact allowed diff, publish with an inspected expected head and force disabled, verify actual commit/parent/tree/blob identities and preserved refs/worktrees/changes, and update all six continuity fields. Keep local reviewed and published metadata siblings distinct if their commits differ.

## 6. Stopping point and preserved limits

Stop after the navigation revision has its own actual acceptance, verified publication and exact delivery, or after an explicitly incomplete checkpoint identifying a genuine unmet gate. Do not continue automatically to PDF, later chapters, another book, new artwork, complete-book integration, edition registration, canonical aggregate changes, a full release, or NUM-PRES-003.

All ten historical deferred editorial findings and exact source coverage/locators remain unchanged. All six private bundles still require a second independent durable copy and remain `fully_preserved: false`. No private-source retrieval or source-access assignment is included. Newly supplied authorized missing evidence takes a separately contracted Numbers, Deuteronomy, Joshua priority; an independent backup destination needs its own immutable-byte copy/restore scope.

Preserve canonical P0674/P0687/P0688, immutable KJV SHA-256 `ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5`, and frozen rebuild SHA-256 `279b4829b4152bf74f20f9888222ae44b87b1e2f3d4498a8cfd4e3493097728d` at source `9de1d979154857b741279bcd55511ee9fa8fd272`. Keep frozen provenance clarifications separate from their archives.

After this future milestone, automatically provide a ready-to-paste next-chat prompt with actual latest coordinator/book/tooling checkpoints, live-state inspection, preservation requirements and one newly recorded next bounded action. Checkpoints are references, never reset instructions.
