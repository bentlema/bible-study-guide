# Official teacher-source comparison — evidence contract and checkpoints

## Numbers 1–4 visual production and review checkpoint — 2026-12-05

Numbers visual publication reference: `26bc82b0fc09135e85557f21bd5e6f650559f686`. Four final reader JPEGs and both deterministic SVGs have been independently inspected and accepted by `/root/visual_reviewer` against the actual plans, manuscripts and Scripture. The painting work used **eight actual image-generation calls: four new images and four edits**. Generation records identify the original PNG masters and the final reader asset hashes. The separate generator review passed **17 checks**; deterministic regeneration reproduced both SVGs byte-for-byte. Read [the visual evidence](qa/numbers-visuals-2026-12-05.json) and [Numbers handoff](handoffs/04-numbers.md) for the exact production, correction, inspection and publication scope.

Validation: **PASS: 188 expected/mapped/audited verses, 534 reference strings, 21 checked input identities and zero issues**; exit 0 from the explicit Numbers 1–4 command, raw report SHA-256 `84d6ba3b65a3bad95a64e82297e12e9d832aaa443451c6b7ec67afc3ff9bf378`. The validator's generic pending labels remain unchanged; actual visual acceptance is established by the named review and the book's `artwork-validation-numbers-01-04.json` plus each diagram's `review` object. Inkscape rendered the two standalone SVGs; neither this rendering nor the image checks constitute offline chapter-edition rendering. The optional local Chromium check could not launch because the available wrapper/configuration had no executable browser binary.

All four Numbers manuscripts, the historical independent review, and the selected-source comparison remain byte-identical. Their older source-task notes about pending artwork are historical scope statements; the current visual record and handoff establish the later work without rewriting those manuscripts. All six Numbers findings remain deferred, including major NUM-REV-006. No source comparison, demographic model, name normalization, age reconciliation, or single reconstructed procession was added by making the visuals.

New incremental private visual bundle: `BSG-NUM-01-04-VISUALS-2026-12-05`, filename `Bible-Study-Guide-Numbers-01-04-private-visuals-2026-12-05.zip`. Private visual preservation: **one retained private copy saved and its exact backing file/version restored and verified**; **34,376,963 bytes**, SHA-256 `9daadfbc871da67908cd960d5e19ff46a08b6dd88ed26f6c90a5fdde937fb274`; **38 ZIP members**, **35 payload files / 35,032,781 bytes**, **37 checksum entries**, and all 38 extracted members verified. A second independently durable private copy remains required; `fully_preserved: false` until both independent copies are verified. The three earlier source bundles retain their separate one-copy gaps. Temporary restores, worktrees and public Git do not close those gaps.

This milestone stops at Numbers visuals. The next separately bounded assignment is **Deuteronomy 1–4 visual production and independent visual review**, under the [current continuation contract](PILOT-TEACHER-COMPARISON.md#next-separately-bounded-assignment-deuteronomy-14-visuals). Newly supplied authorized missing teacher evidence takes canonical priority for a bounded follow-up in Numbers, then Deuteronomy, then Joshua. No Deuteronomy/Joshua production, later chapter, offline pilot edition, complete-book integration or release began here. The integrated edition, canonical IDs P0674/P0687/P0688, immutable KJV, completed assets/fonts, historical evidence/tags/archives and frozen rebuild remain unchanged.

## Joshua evidence contract established before acceptance — 2026-12-05

Live main `91dc996f2460d11348bf7cadc4a9c29cfffcf5fa` and live Joshua `c1fb0bbf03ac0bc816afce50332bc98be47ef970` were inspected with no open PRs. Actual successor `/root` recorded the content start and eight exact owned paths in the book handoff before content changes. Researchers `/root/breaker_joshua_sources` and `/root/missler_joshua_sources` supply privately retained evidence; independent reviewer `/root/evidence_review` checks the completed record separately. Historical workers are not assumed active.

The new `source/data/comparison-joshua-01-04.json` uses the comparison field/acceptance contract below with `schema_version: 1`, `book: Joshua`, `chapters: [1, 2, 3, 4]`, unique `JOS-SRC-*` inventory and `JOS-CMP-*` comparison IDs, actual pre-edit identities and exact owner/collaborator reading scopes. The historical `source/data/review-joshua-01-04.json` must remain byte-for-byte unchanged (SHA-256 `9fd8b5ac918546d495eaad5b3797da4efed0520445d8fffd92fe13b25cf88b1f`), retaining four resolved findings. Exactly two later dispositions are required:

- **JOS-REVIEW-005**, minor/deferred: compare any actually accessed ethical arguments about Rahab's deception. Preserve the distinction between faith/reception/protection explicitly commended in Hebrews 11:31 and James 2:25 and a further judgment on her false report. Do not infer a teacher's ethical argument from discussion of her faith alone.
- **JOS-REVIEW-006**, minor/deferred: compare any actually accessed chronology proposals for Joshua 1:11, Joshua 2:16–23 and Joshua 3:1–5. Preserve the individual notices and mark assumptions; a typological three-day analogy does not establish a dispatch timetable.

Every attribution requires teaching content actually accessed, exact locator within declared scope, relevant KJV passages actually read, manuscript section, comparison, the guide's classified conclusion and correction decision. Discovery, access-page reading, selected captions, audio/video, entire chapters and complete sessions/series remain distinct. Caption starts are not verified utterance endpoints. Inspect the actual selected text, uncertainties, input hashes, source/reference IDs, changed paths, actual tool receipts and save/restore evidence; field presence or a validator PASS does not prove attribution.

Run the explicit Joshua 1–4 validator after changed inputs with reports outside the repository. Its implementation does not validate the added comparison record or certify interpretation. Publish only after separate evidence review and full-diff inspection. Keep private raw copies out of public Git; record non-sensitive provenance, original relative paths, sizes/hashes, bundle identity, actual retained-copy count and exact-version restore results. One saved bundle plus local restores is one durable copy and requires `fully_preserved: false` until a second independently durable copy is verified. Historical evidence, partial-book isolation and all canonical IDs remain unchanged.

Numbers 1–4 initial access and selected comparison is published at [`5b49a18f680658a2082c7ce98318732f427e5160`](https://github.com/bentlema/bible-study-guide/commit/5b49a18f680658a2082c7ce98318732f427e5160). The [new coordinator evidence](qa/numbers-teacher-comparison-2026-12-04.json) and [book record](https://github.com/bentlema/bible-study-guide/blob/5b49a18f680658a2082c7ce98318732f427e5160/source/data/comparison-numbers-01-04.json) identify two content sources, five comparisons, six still-deferred findings and an explicit second-copy preservation gap. Selected Breaker captions and a Missler article/static illustration were reviewed; complete chapters, commentary sessions, audiovisual material and full series were not. The historical [independent review evidence](qa/pilot-review-2026-12-04.json) is unchanged.

Deuteronomy 1–4 initial selected comparison is published at `811a67ea0af78399434df9b20944bf410816e4c7`, with three teaching sources, six comparisons, both findings deferred and a second-copy gap. Joshua now publishes `ac5e0f417804639c94a287b6aad365c18f0657b8` with three teaching sources, five comparisons, both findings deferred and the same independent-copy gap. [Current Joshua evidence](qa/joshua-teacher-comparison-2026-12-05.json) records the actual result. The earlier source contracts below remain historical acceptance evidence. The next separate assignment is **Numbers 1–4 visual production and independent visual review**, defined at the end; no production began in this source milestone.

## Numbers 1–4 assignment and starting point

Begin with **Numbers 1–4 only**, retaining canonical priority. Inspect live
`main`, open PRs, book branches, existing worktrees and local changes. Preserve
newer work. Read current shared instructions from live main, then the actual
Numbers manuscripts, fragments, independent review record and handoff from
live `book/04-numbers`. Record the actual successor, starting commit and exact
paths before edits. A historical reviewer identity is not an active worker.

The bounded Numbers checkpoint establishes access to relevant official Robert Breaker and
Chuck Missler material and completes an initial comparison of the specific
accessible material addressing Numbers 1–4. It must distinguish full chapter
coverage from a selected excerpt or session. Morris/CMI may be consulted for a
specific relevant creation or historical question; relevance and actual review
must be recorded. No source's position may be inferred from its reputation,
catalog listing, title, or another source's account.

At the Numbers assignment, Deuteronomy 1–4 and Joshua 1–4 comparisons were
separately pending in canonical order; the newer Deuteronomy checkpoint below
supersedes that historical scheduling state. Chapter 5 or later manuscripts, new paintings/diagrams,
offline chapter editions, full-book integration and a new release are outside
this Numbers assignment.

## Work and evidence

1. Revisit the independent Numbers review findings and the relevant immutable
   KJV passages. Preserve the stated numbers and names. Separate the text from
   a proposed reconciliation, demographic estimate, typology or later synthesis.
2. Inspect tools actually available in that session. Existing authorization to
   use vidIQ persists; access and consumption must be reported as observed.
   Availability in an earlier chat does not establish current access. Do not
   assume a MacBook, old working directory, transcript cache or private bundle
   is available.
3. Locate specific official source material relevant to the assigned chapters.
   Record title, teacher/ministry, stable URL, session identifier, actual medium,
   access result and exact chapter/page/timestamp scope. A discovery/access
   inventory remains distinct from a reviewed-source record.
4. Read or listen to the actual accessible material and record precise locators
   for each attributed claim. Caption review must be labeled as caption review;
   it does not establish unseen diagrams or every spoken word. Note uncertain
   captions and inaccessible portions. Do not claim a complete series comparison
   when only a selection was reviewed.
5. Compare the relevant claims with the KJV and the reviewed manuscript. Record
   agreement, differences, evidence and the guide's own conclusion. Cite direct
   quotations sparingly and retain specific provenance for teacher attributions.
   If evidence does not settle a deferred issue, retain the explanation and a
   concrete next action. Unavailable material must remain explicitly pending.
6. Correct only evidence-supported defects within the assigned Numbers paths.
   Preserve the historical independent review record; explain subsequent
   dispositions in the new comparison record and handoff rather than silently
   rewriting what that earlier review inspected. Any genuinely necessary
   correction to prior evidence must be explicit and traceable.

If relevant official material is inaccessible, publish an honest access and
limitation checkpoint. Do not invent a teacher record or substitute a discovery
list for a completed comparison. Preserve existing Scripture-grounded content.

## Ownership and preservation

Before starting, confirm the exact allowed paths against live state. The
anticipated scope is the four Numbers manuscripts, their existing audit,
research, proposal and plan fragments, `docs/handoffs/04-numbers.md`, and a new
`source/data/comparison-numbers-01-04.json` recording actual comparison/access
evidence. The Numbers record is now published on its book branch and was separately accepted against the contract below. The current pilot validator
does not validate such an additional comparison record or certify attribution.
The coordinator reviews its evidence contract before acceptance.

Shared overviews, scripts, edition configuration, canonical aggregates, original
artwork, generated reading outputs and historical QA remain outside book-worker
ownership. Register refinements remain proposals until later integration; retain
all canonical IDs, including P0674, P0687 and P0688. Partial books remain outside
`edition-config.json`.

Follow [ASSET-INVENTORY.md](ASSET-INVENTORY.md) for newly acquired private source
copies, transcripts, notes or other unique non-Git dependencies. Keep them out
of public Git. Inventory provenance, relative paths, byte sizes and SHA-256
values; preserve authorized private copies and record the actual bundle and
restore-verification results. A public source commit or temporary cache does
not establish private preservation. If preservation cannot be completed with
available authorized storage, explicitly record the gap; do not claim that
the milestone is fully preserved. The frozen rebuild and older private archives
remain unchanged.

## Comparison evidence contract (established 2026-12-04)

The coordinator and independent evidence reviewer established the following
contract before accepting `source/data/comparison-numbers-01-04.json`. This is
a separately inspected evidence record; `validate-pilot.mjs` does not read it
or certify attribution, interpretation, source completeness or preservation.

| Field | Required content |
|---|---|
| `schema_version`, `book`, `chapters` | Integer `1`, `Numbers`, and `[1, 2, 3, 4]`. |
| `reviewed`, `timezone`, `owner`, `contributors` | Actual date, `America/Boise`, sole book editor, and separately named source researchers/evidence reviewer with exact roles. |
| `coordination_commit`, `content_start_commit`, `owned_paths` | Actually inspected live main and book commits and exact allowed source paths, recorded before edits. No self-referential final commit hash. |
| `inputs`, `historical_review` | Pre-edit relative paths, byte sizes and SHA-256; immutable historical review path/hash/commit, with later dispositions in this new record. |
| `scope`, `scripture_read`, `limitations` | Exact performed work and KJV ranges actually read by the owner; collaborator reading remains separately attributed. Explicit absence of complete-session/series claims. |
| `source_inventory` | Discovery/access entries with unique ID, actual title, teacher/ministry, stable URL, official-identity evidence, original medium, access attempts/outcomes, actual review medium and scope/locators, unavailable portions and uncertainty. Catalog or access-page review does not become teaching-content review. |
| `comparisons` | Unique comparison ID; reviewed-content source ID(s); exact locator within each source's declared scope; concise attributed claim; KJV basis; manuscript path/section; agreement/difference; guide conclusion and explicit text/inference/typology/demographic classification; correction decision. |
| `finding_dispositions` | Exactly NUM-REV-006 through NUM-REV-011; preserved prior severity/status; later status, actual source treatment or its absence, reasoned conclusion, and concrete next action. Unreviewed source silence is never a doctrinal conclusion. |
| `changes` | Exact changed paths and rationale; source-note/status maintenance distinguished from substantive exposition correction. |
| `tool_usage` | Available capabilities and actual calls/outcomes; only observed vidIQ consumption, with no invented budget or remaining balance. |
| `preservation` | Private relative-path inventory with provenance/bytes/hash and permissions/scope; non-sensitive bundle identity/checksum; actual durable-copy count and restore verification; remaining independent-copy gap. No raw transcript, source HTML/image, credential, private link or personal path in public Git. |
| `validation`, `evidence_review` | Explicit Numbers range result with checked input identities; separate contract/reference/diff review with actual reviewer and limits. A pending review is not represented as performed. |
| `result`, `remaining_work`, `next_action` | `initial-comparison-with-open-findings` or `access-and-limitations-only`, truthful completion limits and a bounded next assignment. A discovery list alone cannot receive the comparison result. |

Acceptance checks require unique IDs, actual source-content access for every
attribution, locator containment, six complete later dispositions, correct
pre-edit input hashes and retained historical review bytes, consistency with
actual manuscript/research/audit changes, real private-copy/restore receipts,
and a complete allowed-path diff. Inspect selected source content directly;
field presence alone cannot prove the claims. Keep raw QA outside Git and commit
only its deliberate summary and non-sensitive identities. One durable saved
bundle plus temporary local copies is **not** two independent durable backups.
An honest access/preservation limitation may be published but must remain marked
`fully_preserved: false` until the missing independent copy is verified.

## Numbers acceptance and stop

The checkpoint must identify the actual sources accessed and reviewed, exact
medium/scope/locators, comparisons performed, corrections, unavailable material
and unresolved findings. Read the complete diff and update all six handoff
fields. Validate changed inputs with:

```bash
node source/scripts/validate-pilot.mjs --book Numbers --chapters 1-4 --report-dir <outside-repository>
```

Reuse a prior result only when all relevant checked inputs and implementation
identities match. Validate additional comparison evidence separately. Publish a
coherent checkpoint on the existing book branch, verify the remote commit/tree,
and update coordinator status with the actual source and preservation results.
Stop at that bounded Numbers source-comparison/access checkpoint; no automatic
claim of complete teacher comparison, artwork, offline rendering, later chapters
or integration follows.

At completion, automatically provide a ready-to-paste next-chat prompt containing
the latest published coordinator/book commits, live-state inspection and
preservation instructions, required records and the concrete next action.


## Deuteronomy 1–4 assignment and accepted evidence contract

### Deuteronomy evidence contract established before acceptance — 2026-12-05

Live main `b4aea31f8b90bc9ee70f10c4f3ac1292aa37f108` and live
`book/05-deuteronomy` `c7b2d8335dc837dfba27bc617a2217b57e1feb24` were
inspected with no open PRs. Actual successor `/root` recorded the current
starting commit and exact owned paths in the book handoff before manuscript or
data edits. New local worktrees preserve all prior registrations and changes.

The anticipated `source/data/comparison-deuteronomy-01-04.json` follows the
field and acceptance contract above, with these book-specific requirements:

- `schema_version: 1`, `book: Deuteronomy`, `chapters: [1, 2, 3, 4]`; unique
  `DEU-SRC-*` inventory and `DEU-CMP-*` comparison identities.
- Preserve the historical `source/data/review-deuteronomy-01-04.json` bytes
  (SHA-256 `68e6475af4ac162586dc63eb1da88f88b64d5fa92a4e5b65b806857b1b13e11d`).
  Its four resolved findings remain historical. Exactly `DEU-REV-005` and
  `DEU-REV-006`, both previously minor/deferred, require later dispositions.
- `DEU-REV-005` concerns the possible supplies-based Esau/Edom reconciliation
  at Deuteronomy 2:28–29 beside Numbers 20:14–21. `DEU-REV-006` concerns the
  precise distribution sense in Deuteronomy 4:19; the celestial-worship
  prohibition is clear. Retain qualifications unless actual accessed evidence
  supports a reasoned change. Silence in an unreviewed source is not evidence.
- Record owner and collaborator reading separately, exact selected-content
  locators, discovery/access-only entries, caption uncertainties and portions
  not reviewed. No acquired transcript or accessible article establishes a
  complete chapter, session, audiovisual or series comparison.
- Every comparison must identify reviewed source content, relevant immutable
  KJV passages, the exact manuscript section, agreement/difference, the guide's
  conclusion, classification and correction decision. Any newly cited
  supporting passages must actually be read by the person claiming them.
- Check pre-edit input identities, historical-review immutability, allowed
  paths, all source/reference IDs, source locator containment, actual tool
  usage and private preservation evidence separately from structural validation.
  Read the source selections directly; field presence cannot prove attribution.
- Run the explicit Deuteronomy 1–4 validator after changed inputs. Keep raw
  reports outside the repository. The additional comparison record is not a
  validator input and requires named separate evidence review before acceptance.
- Public evidence records only non-sensitive bundle identity, inventory,
  provenance, hashes and actual save/restore results. One retained bundle plus
  local/restored copies remains one durable copy and `fully_preserved: false`.

The publication must update all six book-handoff fields and verify the actual
remote commit/tree before coordinator acceptance. The performed result can be
`initial-comparison-with-open-findings` only when actual teaching content was
compared; otherwise use `access-and-limitations-only`.

This assignment was pending when recorded at the Numbers checkpoint and is now completed within the selected scope below. Its starting/acceptance instructions remain preserved: Inspect current main, open PRs, recent commits, branches/worktrees and local changes before selecting or safely recreating a worktree from live `book/05-deuteronomy`. The last published independent-review reference is `c7b2d8335dc837dfba27bc617a2217b57e1feb24`; it is not a reset instruction. Read current shared instructions from live main and actual Deuteronomy manuscripts, fragments, independent review and handoff from the live book branch. Record the actual successor, current content-starting commit and exact owned paths before edits.

Apply the source-access, attribution, preservation and evidence rules above to Deuteronomy chapters 1–4 only. Establish the exact contract for the anticipated `source/data/comparison-deuteronomy-01-04.json` after live inspection, with `book: Deuteronomy`, chapters `[1, 2, 3, 4]`, distinct source/comparison IDs and the actual historical Deuteronomy deferred findings. Preserve its independent-review JSON; place later dispositions in the new record. Do not copy Numbers conclusions or infer a teacher position from a title/catalog. Source discovery, captions, audiovisual review, selected content and complete-series review remain distinct.

Seek relevant official Breaker/Missler content and consult Morris/CMI only for a specific relevant question. Existing vidIQ authorization persists, but report actual current access/calls/consumption without assuming tool availability, credits or a prior cache. If official content remains inaccessible, publish an honest access-and-limitations checkpoint and retain the reviewed manuscript. Validate changed inputs with `node source/scripts/validate-pilot.mjs --book Deuteronomy --chapters 1-4 --report-dir <outside-repository>`; separately review the comparison evidence and full allowed-path diff before publication. Update all six handoff fields, verify the actual remote book commit/tree, and update coordinator evidence with the published result.

Keep Numbers’ six findings, missing Sessions 1–2/handbook access and second independent durable copy visibly pending. If a missing authorized Numbers source is supplied first, give a specifically bounded Numbers follow-up canonical priority; do not repeat unchanged failed searches without a new route. When an authorized independent private destination is available, copy and restore-verify the existing Numbers bundle by its published checksum. A new source acquisition needs its own accurate private inventory and actual save/restore results; do not claim complete preservation with only temporary copies.

Stop the Deuteronomy assignment at its initial access/comparison checkpoint. Do not start Joshua comparison, chapter 5 or later, art production, offline rendering, complete-book integration or a release in that assignment. Keep partial books outside `edition-config.json`, aggregate registers and generated outputs; preserve P0674, P0687, P0688, immutable KJV, historical records/assets/tags and the frozen rebuild. Automatically provide the next-chat continuation prompt after publication.

## Published Deuteronomy initial source-comparison checkpoint

Deuteronomy `book/05-deuteronomy` publishes [`811a67ea0af78399434df9b20944bf410816e4c7`](https://github.com/bentlema/bible-study-guide/commit/811a67ea0af78399434df9b20944bf410816e4c7), tree `bc45eb8b213f49c52eb84c3cb443036bb5422fc9`. The actual remote commit, parent and tree were fetched and verified. Read [coordinator evidence](qa/deuteronomy-teacher-comparison-2026-12-05.json) and the [book comparison record](https://github.com/bentlema/bible-study-guide/blob/811a67ea0af78399434df9b20944bf410816e4c7/source/data/comparison-deuteronomy-01-04.json). This is **initial-comparison-with-open-findings**: ten inventory entries, **three reviewed teaching-content sources**, **seven discovery/access-only entries**, and **six comparisons**.

Actual scope: Robert Breaker's *Established Covenant with Israel LIVESTREAM on Uptime Community Church Youtube Channel*, five English caption entries beginning **27:58, 28:14, 28:30, 28:45 and 29:01** (next entry 29:19); Chuck Missler's official written adaptations *Deuteronomy: The Value of Trust*, article-body **p46–49**, and *Deuteronomy: The Source of Our Confidence*, **p50–56**. Caption timestamps are entry starts; utterance endpoints were not verified. No audio/video, source image, complete chapter/session/series comparison or actual chapter 3 teaching review is claimed. Missler Sessions 1–2 and handbook contents remain unaccessed; official access/catalog pages were inspected.

The six comparisons retain the distinction between scouting and refusal, exact wilderness intervals, the qualified Esau/supplies explanation, narrated hardening versus further inference, covenant mercy, and Daniel-based eschatological synthesis. Both **DEU-REV-005** and **DEU-REV-006** remain minor/deferred. No evidence-supported exposition correction was needed. All manuscript bytes before Source notes and the historical independent review remain unchanged. The four source notes, later audit metadata, three appended research records and new comparison evidence record are the only source-maintenance changes apart from the handoff.

Fresh explicit Deuteronomy validation passed **161 verses / 429 reference strings / zero issues**, with 14 exact checked-input identities. Separate source/evidence/preservation review by `/root/continuity_audit` passed with the explicitly documented independent-copy gap. The validator does not load the new comparison record or certify interpretation. Actual vidIQ use was **three searches and one caption retrieval**, four receipts explicitly reporting five credits each (**20 observed total**); no budget or remaining balance is inferred.

Private bundle **BSG-DEU-01-04-SOURCES-2026-12-05**: **249,361 bytes**, SHA-256 **`7cb5a0f9ddea30deecaff990ac7dd3851ff602dca2ea5f27b163c179d7547bce`**. One retained private copy was saved, then its exact backing file/version restored. All **43 ZIP members**, **40 payload files / 778,635 bytes**, and **42 checksum-list entries** verified. A second independent durable copy remains pending: **`fully_preserved: false`**. The separate Numbers bundle retains the same one-copy gap; temporary files and public Git do not satisfy either second-copy requirement.

At the Deuteronomy checkpoint, Joshua 1–4 source access and initial comparison was the next separate assignment; that session stopped without beginning it. The later Joshua checkpoint below completes that bounded assignment and records the new next action. Newly supplied authorized earlier-book evidence still takes canonical priority for a targeted follow-up; do not repeat unchanged failed access routes without a new route.

## Joshua 1–4 assignment — completed within selected scope

The instructions in this section were followed for the later Joshua checkpoint below; they remain the historical bounded assignment. Inspect live main, open PRs, all book refs, recent commits, worktrees and local changes before selecting or safely recreating a worktree from live `book/06-joshua`. Its last published reviewed reference is `c1fb0bbf03ac0bc816afce50332bc98be47ef970`; never reset to it over newer work. Read current shared coordination from live main and actual four Joshua manuscripts, book-specific fragments, historical review and handoff from the live book branch. Record the real successor, actual starting commit and exact owned paths before edits.

Locate relevant official Breaker/Missler material and establish actual access. Compare only specifically accessed content with the immutable KJV and reviewed manuscripts. Morris/CMI requires a specific relevant question. Existing vidIQ authorization persists; distinguish actual calls/explicit receipts from assumed budgets or balances. Source discovery, access, caption review, audio/video review, selected coverage and complete-series comparison remain separate.

After live inspection establish the book-specific contract for anticipated `source/data/comparison-joshua-01-04.json`, using `book: Joshua`, chapters `[1, 2, 3, 4]`, distinct source/comparison IDs and the actual deferred findings. Preserve historical review bytes; record later dispositions in the new evidence. Do not infer teacher positions from titles, reputation, catalog or secondhand accounts. Correct only evidence-supported defects within exact assigned paths. If content is inaccessible, publish an honest access-and-limitations checkpoint and preserve the existing exposition.

Validate changed inputs with `node source/scripts/validate-pilot.mjs --book Joshua --chapters 1-4 --report-dir <outside-repository>`. The validator does not read the added comparison record or certify interpretation. Independently review attribution, exact source locators, input identities, full allowed-path diff and actual private preservation. Update all six handoff fields, publish the coherent book checkpoint, verify its remote commit/parent/tree, then update coordinator status and stop.

Keep Numbers' six and Deuteronomy's two deferred findings and both fuller-access backlogs visible. If authorized missing Numbers content is supplied first, prioritize a specifically bounded Numbers follow-up; apply the same principle to newly supplied Deuteronomy content before Joshua. Do not repeat unchanged failed access searches without a new route. Copy and restore-verify either exact earlier bundle to a second independently durable private destination when authorized access exists; temporary files and public Git are not a second backup. New unique dependencies require their own accurate inventory and actual preservation/restore evidence.

No chapter 5+, artwork production, offline pilot rendering, full-book integration or release belongs to this assignment. Keep partial books outside edition configuration, canonical aggregates and shared outputs; preserve P0674, P0687, P0688, KJV bytes, finished assets, historical records/tags/archives and the frozen rebuild. At completion automatically supply the next-chat prompt with actual published checkpoints and the next recorded action.

## Published Joshua initial source-comparison checkpoint

Joshua `book/06-joshua` publishes [ac5e0f417804639c94a287b6aad365c18f0657b8](https://github.com/bentlema/bible-study-guide/commit/ac5e0f417804639c94a287b6aad365c18f0657b8), parent `c1fb0bbf03ac0bc816afce50332bc98be47ef970`, tree `06c83273ace4d2af15b5787f44d936faf7703f5a`. The actual remote ref, commit, parent and tree were fetched and verified against the reviewed local tree. Read [coordinator evidence](qa/joshua-teacher-comparison-2026-12-05.json), the [book comparison record](https://github.com/bentlema/bible-study-guide/blob/ac5e0f417804639c94a287b6aad365c18f0657b8/source/data/comparison-joshua-01-04.json) and [Joshua handoff](handoffs/06-joshua.md). This is **initial-comparison-with-open-findings**: thirteen inventory entries, **three reviewed teaching-content sources**, **ten discovery/access-only entries**, and **five comparisons**.

Actual teaching scope: Robert Breaker / The Cloud Church, *James 2:21 to 26*, English-caption entries beginning **57:41, 58:00, 58:17 and 58:34**; next entry **58:49**. Fourteen immediate-context entries beginning **56:03 through 59:39** were separately inspected. Chuck Missler / Koinonia House, *The Conquering Hero - Joshua*, article-body **p3–4, p17, p19 and Notes 1–2**; and *According To The Scriptures*, **p10–20**, with the opening transition in p10 treated as context. Exact HTML paragraph numbering, source URLs, original hashes and extraction provenance are in the book record. Caption starts are not verified utterance endpoints; uncertain strings remain uncertainties, not proof of speaker error.

The comparisons distinguish the qualified ethical argument about Rahab, cord/three-day allusion, two memorial settings and further typology, a later memorial/site identification, and explicit genealogy/household rescue. **JOS-REVIEW-005** (Rahab deception/war ethics) and **JOS-REVIEW-006** (three-day notices and spy chronology) remain **minor/deferred** with concrete source-specific next actions. No evidence-supported exposition correction was required. All manuscript bytes before Source notes and the historical independent review remain unchanged.

No audio/video, whiteboard, source image, complete chapter/session/series or full-article theological review occurred. No actual chapter 1 teacher exposition was compared; chapter 3 coverage is limited to related crossing/memorial interpretation. Missler Sessions 1–2 instructional media and handbook contents remain unaccessed; official catalogs/access pages were inspected. No independent Hebrew lexical or archaeological verification is claimed.

Fresh explicit Joshua validation passed **83 verses / 398 reference strings / zero issues**. All fourteen input identities and three implementation identities still match. Separate evidence review passed **64 checks**; final mechanical acceptance confirmation passed **7 checks**. The pilot validator does not load the new comparison JSON or certify interpretation. Actual vidIQ use was **three searches and one caption retrieval**, four receipts explicitly reporting five credits each: **20 observed credits**; no budget or balance inferred.

Private bundle **BSG-JOS-01-04-SOURCES-2026-12-05**, filename `Bible-Study-Guide-Joshua-01-04-private-sources-2026-12-05.zip`: **541,470 bytes**, SHA-256 **`00f9e300b0e344696482fc8bded8b3b7f736fda6023bdfd54908cdf6c0fb82d8`**. One retained private copy was saved and its exact version restored. All **52 ZIP members**, **49 payload files / 2,196,655 bytes**, and **51 checksum-list entries** verified. The second independently durable copy remains pending; **`fully_preserved: false`**. Numbers and Deuteronomy each retain their separate one-copy gap; temporary restores and public Git do not count as second backups.

Stop at this published Joshua source milestone. The next separately bounded assignment is **Numbers 1–4 visual production and independent visual review**, under the [current continuation contract](PILOT-TEACHER-COMPARISON.md#next-separately-bounded-assignment-numbers-14-visuals). Newly supplied authorized missing teacher evidence takes canonical priority for a specifically bounded follow-up. No visual production, later chapter, offline edition, integration or release work was begun in this milestone.

## Next separately bounded assignment: Numbers 1–4 visuals

**Historical assignment contract.** The following instructions record the assignment made at the Joshua source checkpoint. The Numbers visual results are recorded above; the current next assignment is Deuteronomy visuals below. Earlier future-tense statements remain historical.

This assignment has not begun. Resume **Numbers 1–4 visual production and independent visual review** only after inspecting live main, open task PRs, all book refs, recent commits, worktrees and local changes. The last Numbers reference is `5b49a18f680658a2082c7ce98318732f427e5160`, never a reset instruction. Read its actual four manuscripts, historical review, selected-source comparison, painting/diagram plans and handoff from live `book/04-numbers`; read shared instructions from live main. This later coordinator assignment supersedes the completed Numbers source task's statement that artwork was outside its scope. It does not change that historical task or its evidence.

Check actual image-generation, execution, rendering and private-storage tools. Record the real successor, live content-starting commit, exact owned paths and evidence contract before edits. Anticipated ownership is the four existing planned `assets/paintings/numbers-01.jpg` through `numbers-04.jpg`; `assets/numbers-camp-and-departure-order.svg`; `assets/numbers-levitical-service-and-counts.svg`; `source/data/artwork-plan-numbers-01-04.json`; `source/data/visuals-numbers-01-04.json`; new `source/data/artwork-validation-numbers-01-04.json`; and `docs/handoffs/04-numbers.md`. A new deterministic generator under shared `source/scripts/*` requires explicit coordinator ownership before addition. Confirm exact schemas/paths against current live source rather than copying a stale template.

### Production and acceptance boundaries

- Follow each actual painting plan and the existing traditional-watercolor/engraved-pen style, approximately 16:9 landscape, without lettering, captions, watermarks or modern objects. Preserve original generated PNG masters privately and record actual generation provenance. Inspect images rather than inferring success from prompts or receipts.
- Numbers 1 depicts representatives/census preparation; it must not purport to show the exact entire counted population or readable ancient records. Numbers 2 uses four-sided camp relationships with plain standards: no asserted cross-shaped outer boundary, census-proportional areas or invented banner emblems. Numbers 3 depicts redemption silver by weight, not an asserted minted-coin count, human sacrifice or monetary purchase of salvation. Numbers 4 depicts a single moment after coverings are complete: covered ark with blue outer cloth, staves and directed bearers, no exposed holy objects, direct bearer contact or wheels.
- Build diagrams deterministically. The camp figure must be explicitly not to scale, use neutral group boxes, preserve the actual tribe/Levitical-side assignments, distinguish broad camp order from Numbers 10 ranks and Gershon/Merari from Kohath, and keep Numbers 10:33–36 as a separate ark-leading notice with its unresolved relationship. Do not manufacture a second ark or a definitive single reconstructed procession.
- The counts/service figure keeps **22,300 family subtotal** distinct from the stated **22,000**, and shows **22,273 − 22,000 = 273; 273 × 5 = 1,365** separately. Preserve service counts **Kohath 2,750; Gershon 2,630; Merari 3,200; total 8,580**. Distinguish ages **30–50** from Numbers 8's **25** threshold; an apprenticeship explanation is inference. Distinguish priestly covering/appointment, Kohathite carrying, Eleazar's oversight and Ithamar's supervision; do not equate all Levites with priests or infants with burden bearers.
- Record real asset SHA-256, actual master identity/hash, tool/date/provenance and source limitations in the existing fragment contracts. Actual painting acceptance needs the matching new artwork-validation record; actual diagram review belongs in each fragment's `review` object. A separately named reviewer must inspect all four final JPEGs and both rendered SVGs against Scripture and the plans, including legibility, clipping, labels, figures and sequence. A plan, generated status or structural PASS does not establish visual accuracy.
- Preserve all six Numbers findings, including major NUM-REV-006, exact figures/names and source-specific next actions. Visual production must not silently settle firstborn demographics, Deuel/Reuel, ages 25/30, the administrative relation of repeated 603,550, or general departure ranks versus the ark-leading notice. Keep historical review/comparison bytes unchanged; later visual findings need separate evidence.
- Run `node source/scripts/validate-pilot.mjs --book Numbers --chapters 1-4 --report-dir <outside-repository>` after changed inputs. Preserve its generic pending labels and explain actual acceptance separately. Reuse prior checks only for identical inputs/implementation. Asset rendering checks do not constitute offline chapter-edition rendering.
- Follow ASSET-INVENTORY.md for a new incremental private bundle of masters and unique generation/QA dependencies: provenance, original relative paths, bytes, SHA-256, actual durable copies and restore verification. Two independently durable copies are required for full preservation. Keep all three source bundles and the historical archive/frozen rebuild separate; temporary restores and public Git are not independent private backups.

Newly supplied authorized missing teaching evidence takes canonical priority for a separately bounded source follow-up (Numbers, then Deuteronomy, then Joshua). Do not repeat unchanged failed access routes without a new route. If an authorized independent destination is available, copy and restore-verify each exact earlier source bundle by its published filename/hash and record the actual result.

Publish a coherent Numbers visual checkpoint and verify its actual remote commit/parent/tree; update all six handoff fields and coordinator evidence with real visual review, unresolved work and private preservation results. **Stop after that milestone.** Do not start Deuteronomy/Joshua visual production, chapter 5+, offline pilot editions, full-book integration or a release. Keep partial books outside `edition-config.json`, canonical aggregates and shared generated outputs; preserve P0674/P0687/P0688, immutable KJV and all completed manuscripts/assets/fonts and historical tags/archives. Automatically provide the next-chat prompt with actual latest coordinator/book checkpoints and the next recorded action.

## Next separately bounded assignment: Deuteronomy 1–4 visuals

This assignment has not begun. Resume **Deuteronomy 1–4 visual production and independent visual review** only after inspecting live main, open task PRs, all relevant book refs, recent commits, branches/worktrees and local changes. The last Deuteronomy reference is `811a67ea0af78399434df9b20944bf410816e4c7`, never a reset instruction. Read current shared coordination from live main; read all four actual manuscripts, historical independent review, selected-source comparison, artwork/diagram plans and book handoff from live `book/05-deuteronomy`. Current main authorizes this new task; the older handoff's no-art restriction belongs to its completed source-comparison task.

Check image-generation, execution, research, rendering and private-storage capabilities actually available. Do not assume a prior filesystem, MacBook, source cache/private bundle or active worker. Before edits, record the actual successor, live content-starting commit, exact owned paths and acceptance contract. Anticipated ownership is four `assets/paintings/deuteronomy-01.jpg` through `deuteronomy-04.jpg`; **one** existing planned diagram, `assets/deuteronomy-01-04-covenant-journey.svg`; `source/data/artwork-plan-deuteronomy-01-04.json`; `source/data/visuals-deuteronomy-01-04.json`; new `source/data/artwork-validation-deuteronomy-01-04.json`; and `docs/handoffs/05-deuteronomy.md`. Confirm live paths and schemas before production. Any new generator under shared `source/scripts/*` requires explicit coordinator ownership before addition. Keep the completed Numbers assets unchanged.

### Deuteronomy production and acceptance boundaries

- Follow each actual painting plan and the exact established traditional-watercolor/engraved-pen style, approximately 16:9, without lettering, modern objects or watermarks. Preserve each original generated PNG master privately, with exact generation provenance and actual reader JPEG identity. No bodily depiction of God or image offered for worship belongs in these scenes.
- Chapter 1 evokes Moses addressing Israel in Moab; the crowd, clothing and terrain are illustrative, not an exact site or population reconstruction. Chapter 2 evokes commanded movement and restraint; do not invent a pictured treaty, battle, completed trade or precisely surveyed route. Chapter 3's Pisgah image visualizes the command to view the land in Deuteronomy 3:23–28; those verses do not narrate the command's execution. Its precise viewpoint and Moses' posture are artistic choices. Chapter 4 evokes teaching the remembered words to descendants, without a visible divine form or idolatrous image.
- Build the journey/covenant diagram deterministically as the planned textual sequence, **not a geographical map**. Do not assert coordinates, archaeological site identifications, scale or a complete route. Keep **eleven days: Horeb–Kadesh** (Deuteronomy 1:2), **thirty-eight years: Kadesh–Zered** (Deuteronomy 2:14), and the **forty-year wider summary** (Deuteronomy 2:7) visibly distinct; do not turn them into a single interchangeable interval.
- Preserve the historical sequence's protected possessions and transitions: Seir and Moab before Zered; the Kadesh–Zered interval ending at the crossing; protected Ammonite possession beyond Zered; Sihon/Og, eastern allotments and the obligation to help the brethren. A diagram may simplify presentation, but must not manufacture a route, transaction or chronology beyond the text.
- Visually separate the future idolatry/scattering/seeking/return/mercy panel of Deuteronomy 4:25–31 from narrated past events. Preserve the wholehearted seeking and turning conditions and the remembered covenant oath. No added seven-year duration, rapture date, modern political event or automatic one-to-one historical correspondence is authorized by the plan.
- Keep **DEU-REV-005** and **DEU-REV-006** minor/deferred. The supplied-food versus refused-passage question remains qualified, with Deuteronomy 2:28–29 and Numbers 20:14–21 read together; no transaction/treaty/precise itinerary is invented. The precise distribution nuance in Deuteronomy 4:19 remains unresolved while its prohibition of worshiping the heavenly lights stays explicit. Preserve historical review and comparison bytes, exact names/figures/qualifications and their source-specific next actions; record later visual dispositions separately.
- A separately named reviewer must actually inspect all four final JPEGs and the rendered SVG against Scripture and the live plans, checking scene fidelity, caption/alt-text limits, figures, labels, sequence, readability and clipping. Record exact asset and master hashes, actual generation calls, reviewer/date/scope and real findings/resolutions. The artwork-validation record and the diagram fragment's `review` object establish the declared review; a plan, receipt or structural PASS does not prove visual accuracy.
- Run `node source/scripts/validate-pilot.mjs --book Deuteronomy --chapters 1-4 --report-dir <outside-repository>` after changed inputs. Reuse checks only when the relevant inputs and implementation are identical. Preserve the validator's generic pending labels and explain actual visual acceptance separately. Rendering the SVG or inspecting paintings does not constitute offline chapter-edition rendering.
- Follow `docs/ASSET-INVENTORY.md` for a **new separate incremental private bundle** of masters and unique generation/QA dependencies. Record provenance, original relative paths, byte sizes, SHA-256, actual durable copies and exact-version restore results. Two independently durable private copies are required for full preservation; if only one is saved/restored, retain `fully_preserved: false` and the explicit second-copy gap. Do not put raw private material in public Git or count temporary files, working restores or worktrees as durable backups.

Newly supplied authorized missing teacher evidence takes canonical priority for a specifically bounded source follow-up: Numbers, then Deuteronomy, then Joshua. Preserve all six Numbers and both Joshua findings as well. Do not repeat unchanged failed access searches without a new route. Existing vidIQ authorization persists; report only actual access/calls and explicitly reported consumption, without inferring budget or balance. Missing Missler instructional Sessions 1–2 and handbook contents remain unaccessed for all three source milestones unless a new actual acquisition establishes otherwise.

When an authorized independent private destination becomes available, copy and restore-verify the exact earlier source/visual bundle bytes by their published filenames and inventories, retaining their separate identities. Public Git and temporary restores do not satisfy a second private backup. Do not retrieve an unchanged earlier bundle merely to make another temporary copy.

Inspect the full allowed-path diff, update all six Deuteronomy handoff fields, publish a coherent visual checkpoint and verify the actual remote commit, parent and tree. Then update coordinator status with real production/review, validation, unresolved work and preservation results. **Stop at that Deuteronomy visual milestone.** Do not begin Joshua visual production, chapter 5 or later, offline pilot editions, complete-book integration or a new release. Keep partial books outside `edition-config.json`, canonical aggregate registers and shared generated outputs. Preserve P0674/P0687/P0688, immutable KJV, completed manuscripts/assets/fonts, historical evidence/tags/archives and the frozen 1.3.0 rebuild. Automatically provide the next-chat prompt with actual latest coordinator/book checkpoints, live inspection instructions, preservation requirements and the next recorded action.
