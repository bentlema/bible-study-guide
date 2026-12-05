# Official teacher-source comparison — evidence contract and checkpoints

Numbers 1–4 initial access and selected comparison is published at [`5b49a18f680658a2082c7ce98318732f427e5160`](https://github.com/bentlema/bible-study-guide/commit/5b49a18f680658a2082c7ce98318732f427e5160). The [new coordinator evidence](qa/numbers-teacher-comparison-2026-12-04.json) and [book record](https://github.com/bentlema/bible-study-guide/blob/5b49a18f680658a2082c7ce98318732f427e5160/source/data/comparison-numbers-01-04.json) identify two content sources, five comparisons, six still-deferred findings and an explicit second-copy preservation gap. Selected Breaker captions and a Missler article/static illustration were reviewed; complete chapters, commentary sessions, audiovisual material and full series were not. The historical [independent review evidence](qa/pilot-review-2026-12-04.json) is unchanged.

Deuteronomy 1–4 initial selected comparison is now published at [`811a67ea0af78399434df9b20944bf410816e4c7`](https://github.com/bentlema/bible-study-guide/commit/811a67ea0af78399434df9b20944bf410816e4c7), with three teaching-content sources, six comparisons, both findings still deferred and an explicit second-copy gap. Read [current evidence](qa/deuteronomy-teacher-comparison-2026-12-05.json). The next separately bounded editorial assignment is **Joshua 1–4 official teacher-source access and initial comparison**, defined at the end. It has not begun. The earlier contracts and performed-scope boundaries below remain durable evidence.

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

The next separately bounded editorial assignment is **Joshua 1–4 official teacher-source access and initial comparison**. It has not begun. If authorized missing Numbers material is supplied first, give a specifically bounded Numbers follow-up canonical priority; apply the same rule to newly supplied Deuteronomy material. Do not repeat unchanged failed access routes without new evidence. Later chapters, artwork production, offline rendering, full-book integration and a release remain separate. Stop this session at the published Deuteronomy checkpoint.

## Next separately bounded assignment: Joshua 1–4

This assignment is pending. Inspect live main, open PRs, all book refs, recent commits, worktrees and local changes before selecting or safely recreating a worktree from live `book/06-joshua`. Its last published reviewed reference is `c1fb0bbf03ac0bc816afce50332bc98be47ef970`; never reset to it over newer work. Read current shared coordination from live main and actual four Joshua manuscripts, book-specific fragments, historical review and handoff from the live book branch. Record the real successor, actual starting commit and exact owned paths before edits.

Locate relevant official Breaker/Missler material and establish actual access. Compare only specifically accessed content with the immutable KJV and reviewed manuscripts. Morris/CMI requires a specific relevant question. Existing vidIQ authorization persists; distinguish actual calls/explicit receipts from assumed budgets or balances. Source discovery, access, caption review, audio/video review, selected coverage and complete-series comparison remain separate.

After live inspection establish the book-specific contract for anticipated `source/data/comparison-joshua-01-04.json`, using `book: Joshua`, chapters `[1, 2, 3, 4]`, distinct source/comparison IDs and the actual deferred findings. Preserve historical review bytes; record later dispositions in the new evidence. Do not infer teacher positions from titles, reputation, catalog or secondhand accounts. Correct only evidence-supported defects within exact assigned paths. If content is inaccessible, publish an honest access-and-limitations checkpoint and preserve the existing exposition.

Validate changed inputs with `node source/scripts/validate-pilot.mjs --book Joshua --chapters 1-4 --report-dir <outside-repository>`. The validator does not read the added comparison record or certify interpretation. Independently review attribution, exact source locators, input identities, full allowed-path diff and actual private preservation. Update all six handoff fields, publish the coherent book checkpoint, verify its remote commit/parent/tree, then update coordinator status and stop.

Keep Numbers' six and Deuteronomy's two deferred findings and both fuller-access backlogs visible. If authorized missing Numbers content is supplied first, prioritize a specifically bounded Numbers follow-up; apply the same principle to newly supplied Deuteronomy content before Joshua. Do not repeat unchanged failed access searches without a new route. Copy and restore-verify either exact earlier bundle to a second independently durable private destination when authorized access exists; temporary files and public Git are not a second backup. New unique dependencies require their own accurate inventory and actual preservation/restore evidence.

No chapter 5+, artwork production, offline pilot rendering, full-book integration or release belongs to this assignment. Keep partial books outside edition configuration, canonical aggregates and shared outputs; preserve P0674, P0687, P0688, KJV bytes, finished assets, historical records/tags/archives and the frozen rebuild. At completion automatically supply the next-chat prompt with actual published checkpoints and the next recorded action.
