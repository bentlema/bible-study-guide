# Bible maps — Painted Atlas v1 handoff

Last updated: 2026-12-05 (America/Boise).
Status: approved style recorded; additional map subjects awaiting Mark's list.
Owner and assigned scope: coordinator map-reference task; preserve the approved
Exodus sample and its production details for future consistent maps.
Working branch: `docs/painted-atlas-v1`, created from inspected live `main`.

Read AGENTS.md, docs/PROJECT-CONTEXT.md, docs/STATUS.md, docs/WORKFLOW.md,
source/PROJECT-PLAN.md, [the map style guide](../maps/STYLE-GUIDE.md),
[the reference package](../../source/maps/painted-atlas-v1/README.md), and this
handoff. The sample and source in Git are the reference, not recollection of a chat.

## 1. Starting version

- Integrated edition reference: 1.3.0; this task does not change its numbering.
- Task starting live main: `58611adb554a9f019bb5d9939a6bee2d27821c75`.
- Open PRs at initial inspection: none.
- Owned additions: `docs/maps/STYLE-GUIDE.md`, `docs/handoffs/maps.md`,
  `docs/qa/painted-atlas-v1-recording.json`, and `source/maps/painted-atlas-v1/`.
- Shared documentation pointers: AGENTS.md, README.md, docs/PROJECT-CONTEXT.md,
  docs/STATUS.md and source/ASSET-CREDITS.md.
- Existing Visual Bible worktrees contained separate unpublished work and
  uncommitted assets/pages. This task used a fresh worktree based on live main.
  No unrelated worktree, branch, reader implementation or artifact was adopted.
- The prior Numbers navigation continuation remains a separate assignment;
  Mark's new request explicitly authorizes this map-style preservation task.

## 2. Completed work

| Deliverable | Exact scope | Evidence |
|---|---|---|
| User style decision | Mark approved the sample appearance and requested the same style for future maps | Current task instruction, 5 December 2026 |
| Visual recipe | Palette, relief ramp/lighting, grain, serif typography, page composition, symbols, halos, leaders and HTML appearance | docs/maps/STYLE-GUIDE.md and style-reference.json |
| Accepted reference | Exact approved PNG, SVG, HTML, site records and projection audit | Reference package output/ and reference-manifest.json |
| Production source | Original map and HTML generators retained byte-for-byte, with pinned dependency versions | generator/ and requirements.txt |
| Geographic inputs | Complete public GMRT grid and extracted Natural Earth inputs, notices and source receipts | generator/data/ |
| Fonts | Exact DejaVu Serif family reference files and original license | fonts/ |
| Independent review | Prior cartographic review plus style extraction/check against the actual generators | Original independent projection record and this milestone's QA record |
| Continuity | Future-map default linked from repository instructions, context, status, README and asset credits | Shared documentation changes |

This is a style-reference milestone. No new map subjects, manuscript chapters,
route reconstruction, historical-boundary reconstruction, full edition or PDF
release is included.

## 3. Outstanding work

- **Wait for Mark's map list.** He asked for time to prepare it and will return.
  Do not choose additional subjects, start producing maps or create a schedule.
- For each future requested map, establish its passages, geographic coverage,
  historical period and sources; use Painted Atlas v1 as the default appearance.
- The source generators remain Exodus-specific. The structured recipe documents
  their settings but is not loaded by them. A general batch engine is not claimed.
- Projection parameters and the 0.1363721% distortion result apply only to the
  reference footprint. Every new map needs its own projection and scale check.
- Browser execution and mobile interaction testing were not performed for the
  accepted sample. Its original PNG and cartography were reviewed; its SVG,
  embedded-resource structure and JavaScript syntax were checked.
- No private materials are needed to reproduce this map. The repository contains
  the required public inputs, sources, fonts and approved outputs. The optional
  previously delivered transport ZIP is not a build dependency and is not tracked.

## 4. Editorial decisions

| Decision | Rationale | Status |
|---|---|---|
| Default to Painted Atlas v1 for future Bible maps | Mark explicitly requested a consistent appearance | Adopted |
| Use data for geography and terrain, with artistic color/texture treatment | Preserve measurable geographic scale | Adopted |
| Keep physical coordinates distinct from biblical-identification confidence | A precisely located modern feature does not prove the associated biblical identification | Adopted |
| Mark Jebel Musa traditional and Jabal al-Lawz proposed; Nuweiba modern | Preserve the sample's explicit qualifications | Reference scope |
| Identify modern reference geography versus ancient reconstruction | Shorelines, channels and political boundaries require appropriate period evidence | Adopted |
| Keep the exact sample as reference; choose regional projection separately | Consistent style does not require identical projection parameters everywhere | Adopted |
| Wait for Mark's list | Explicit user instruction | Current next action |

## 5. Source records

The reference package README, HTML source table, site JSON and download receipts
contain the reviewed sources and their limits. Original review occurred during
the preceding map-creation task on 5 December 2026; this recording milestone
preserves those records and does not imply a new review of the external pages.

| Source | Reviewed scope | Use / limit |
|---|---|---|
| GMRT grid service and terms | Downloaded regional ESRI ASCII elevation grid; CC BY 4.0 and dataset documentation | Terrain; exact request/hash retained; uncertain release number not asserted |
| Natural Earth physical data and terms | Land, lakes, rivers, original notices/version records | Generalized reference geography; 1:10 million is map scale, not ten-metre accuracy |
| UNESCO World Heritage Centre | Published reference coordinates for Jerusalem, Jericho, Memphis and Tel Beer Sheba | Reference points, not ancient settlement boundaries |
| Getty TGN | Pi-Ramesses/Qantir record 7033028 | Ancient-settlement reference; does not resolve Exodus chronology |
| GeoNames | Nuweiba 350893, Jebel Musa 351820, Jabal al-Lawz 104720 | Modern physical references; biblical interpretations separately qualified |
| Grisanti and Bolen | Published discussion of Exodus route alternatives | Route/location uncertainty |
| Glen A. Fritz | Primary statement of Arabian Sinai proposal | Proposal attribution, not independent verification |
| PROJ and USGS | Projection documentation/guidance | LCC implementation and projection limits |
| DejaVu font license | Bundled reference-family license | Font redistribution and exact visual continuity |

No uploaded example artwork, full third-party commentary or private source
material is redistributed.

## 6. Next action

**Receive Mark's map list.** When he returns, read this handoff and the style
guide, inspect live repository branches/PRs and preserve newer work. Build only
the maps he requests, matching the approved visual reference and documenting
each map's geographic evidence and scale. No background production is implied.

## Verification and preservation checkpoint

- Exact original reference-output hashes are retained in the style guide and
  `source/maps/painted-atlas-v1/reference-manifest.json`.
- Repository recording, input/asset identities, isolated rebuild and static
  checks are documented in [this task's QA record](../qa/painted-atlas-v1-recording.json).
- The original PCE source checksum is preserved:
  `ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5`.
- No complete-guide rebuild or browser acceptance is claimed for this scoped
  preservation task. The accepted reference bytes are preserved as received.
- The containing commit's actual SHA is recorded by Git history and the final
  publication response. The starting SHA above is a reference, never a reset
  instruction. Verify live main before continuing.
- At the next completed milestone, continue the standing preference to provide
  a ready-to-paste continuation prompt with the actual published checkpoint.
