# Independent review of the first chapter pilots

This bounded editorial milestone reviewed Numbers 1–4, Deuteronomy 1–4 and
Joshua 1–4 on their respective book branches. Numbers retains canonical
priority. The draft checkpoints and exact published commits are recorded in
[the coordinator handoff](handoffs/00-coordination.md) and the corresponding
book handoffs. A structural validator PASS does not complete this review.

**Completed checkpoint:** all three actual independent agent reviews are published
with `complete-with-open-findings`: 13 findings resolved, 10 deferred, no blocking
finding. NUM-REV-006 remains major and deferred. See
[the review evidence](qa/pilot-review-2026-12-04.json) for exact commits, hashes
and reviewer scope. The instructions below preserve the contract followed; they
do not assign another review of unchanged inputs. At that historical checkpoint, Numbers 1–4 source comparison was next. The three subsequent initial comparisons and all three visual checkpoints are now complete; see the [completed coordinator readiness assessment](PILOT-READINESS-REVIEW.md) and [current assignment in STATUS](STATUS.md). The next bounded Numbers HTML pilot has its own contract; it does not assign another review of unchanged book content. Historical editorial review records remain unchanged; later source dispositions and actual visual findings live in separately attributed evidence. The four previously resolved Numbers visual findings, three Deuteronomy producer corrections and one generator correction do not change the historical 13 resolved / ten deferred totals. Deuteronomy’s independent final visual inspection found zero new defects. Joshua’s later visual review resolved one new minor stone-scale finding and accepted all four final JPEGs and its rendered SVG; its separate producer diagram layout correction and later visual findings do not change the historical editorial totals. Read [Joshua visual evidence](qa/joshua-visuals-2026-12-05.json).

Read current shared coordination documents from live `main`, then read each
book's manuscript, data fragments and author handoff from its published book
branch. The isolated book branches retain the shared documents that existed at
their content-starting commit; those older copies do not supersede main's new
review assignment. The coordinator's main handoff snapshots identify the exact
book commits and explain this separation.

## Ownership and stopping point

Inspect live main, open PRs, book branches, worktrees and local changes before
choosing a branch. Preserve newer work. Assign one actual independent reviewer
per book, each in a separate worktree, and record the reviewed starting commit,
reviewer identity and owned paths before edits. The reviewer must not be the
author of the draft being reviewed. The first-draft author identities are
`/root/numbers_draft`, `/root/deuteronomy_draft` and `/root/joshua_draft`.
Those workers are historical session identities, not a promise of continued
execution or future availability.

Each reviewer may correct the four assigned manuscripts and their audit,
research, proposal and visual-plan fragments, update the book handoff, and add
the assigned review record below. Shared configuration, scripts, registers,
generated output, original overviews and finished assets remain outside this
assignment. No chapter 5 or later expansion belongs to this review milestone.

| Book | Branch | Assigned review record | Verses |
|---|---|---|---:|
| Numbers | `book/04-numbers` | `source/data/review-numbers-01-04.json` | 188 |
| Deuteronomy | `book/05-deuteronomy` | `source/data/review-deuteronomy-01-04.json` | 161 |
| Joshua | `book/06-joshua` | `source/data/review-joshua-01-04.json` | 83 |

Stop after recording the independent review, resolving concrete draft defects
within the assignment, rerunning the explicit chapter-range validator where
inputs changed, inspecting the diff, and publishing coherent book checkpoints
and updated coordinator records. Any unresolved finding remains visible; do
not label a partial review complete. Teacher comparisons, generated/reviewed
artwork, offline chapter rendering and full-book integration remain separate.

## Review work

1. Read every assigned verse in the immutable KJV and the complete four chapter
   manuscripts. Check each reading-map range against the exposition and the
   initial audit; a declared verse list alone does not establish good coverage.
2. Read the actual cited cross-reference passages. Verify quotations against
   the preserved corpus, and distinguish a supporting passage from a loosely
   related topic. Keep Scripture and editorial synthesis separate.
3. Check difficult passages and the distinctions among explicit narrative,
   direct prediction, covenant promise, warning, explicit New Testament
   interpretation, typology and further inference. Apply the project's stated
   theological framework without presenting its deductions as words spoken by
   the biblical text.
4. Inspect reviewed-source records, their exact locators, actual medium and
   limitations. Existing format examples are not newly reviewed teacher
   sources. Do not add teacher attributions or comparisons without reviewing
   the specific material. Record unavailable material honestly.
5. Inspect register proposals against existing entries. Preserve `P0674`,
   `P0687` and `P0688`; proposed refinements are not replacement canonical IDs.
   Check that proposed additions are distinct and classifications are scoped.
6. Review visual plans against their Scripture basis. Check the intended scene,
   caption, alt-text description, diagram placements and stated uncertainties.
   Reviewing a plan is not visual inspection of a generated painting or SVG.
7. Record findings and their resolution in the assigned file and all six
   handoff fields. Use the existing explicit validator; do not register a
   partial book to make ordinary edition validation include it.

## Specific questions to revisit

| Book | Initial review priorities |
|---|---|
| Numbers | Census eligibility and arithmetic; the 22,300 family subtotal versus the stated 22,000 in chapter 3; Deuel/Reuel; service ages in Numbers 4 and 8; priestly versus Levitical duties; camp directions versus an inferred aerial shape. |
| Deuteronomy | Retelling and chronology; Moses' responsibility for exclusion; Sihon, Og and conquest judgment; bed dimensions versus bodily height; memory and image prohibition; exile/restoration language and the limits of a proposed timetable. |
| Joshua | Joshua's particular commission and prosperity language; Rahab's faith, deception and the limits of scarlet-cord typology; crossing forecast and fulfillment; the river and Gilgal memorial stones; narrative sequence and geographical uncertainty. |

These priorities do not pre-decide the reviewer's conclusions or replace a
reading of the whole assigned scope.

## Review-record contract

The review file is one JSON object with the following fields. This is a human
editorial evidence contract; the current pilot validator does not validate this
additional review record or certify its conclusions.

| Field | Required content |
|---|---|
| `schema_version` | Integer `1`. |
| `book`, `chapters` | Canonical book name and the array `[1, 2, 3, 4]`. |
| `reviewed_source_commit` | Full, actually inspected published book commit before review edits. |
| `reviewer`, `author_worker` | Actual reviewer identity and the separately identified draft author. |
| `reviewed`, `timezone` | Actual `YYYY-MM-DD` review date and `America/Boise`. |
| `scope`, `limitations` | Nonempty descriptions of work actually done and work not established. |
| `inputs` | Array of inspected relative paths and their SHA-256 values before corrections. |
| `scripture_read` | Exact Scripture ranges actually read, including the four assigned chapters. |
| `findings` | Array of findings with unique `finding_id`, `severity`, `path`, `locator`, `reference`, `issue`, `resolution`, and `status`. Use `blocking`, `major` or `minor` for severity and `open`, `resolved` or `deferred` for status. |
| `result` | `complete-no-open-blockers`, `complete-with-open-findings`, or `partial`; state the actual outcome. |
| `validation` | Exact executed command, status and checked-input identities, or an explicit reason a prior identical-input result applies. |
| `remaining_milestones` | Teacher comparison, painting/diagram production and visual review, offline rendering, private-asset preservation and complete-book integration, as applicable. |

An empty findings array is legitimate only after the described review actually
occurs. A deferred issue needs an explanation and a concrete next action. The
review cannot contain its own final commit hash; the later coordinator record
identifies the published reviewed checkpoint.

## Preservation and continuation

Keep reports outside the repository, except the deliberately authored review
record and concise checkpoint evidence. Preserve the frozen rebuild and all
existing source/assets. If a later task acquires private teacher material or
creates artwork masters, inventory it, preserve it privately and record the
actual backup/restore result. This review does not establish that such a bundle
already exists.

At completion, update the coordinator with actual published book checkpoints,
outstanding findings and the next bounded action. Automatically provide a
ready-to-paste next-chat prompt containing those commits and live-state
inspection instructions; no historical SHA authorizes resetting newer work.
