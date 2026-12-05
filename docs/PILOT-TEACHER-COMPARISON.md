# Next bounded milestone: Numbers 1–4 source comparison

This is a future assignment recorded at the independent editorial-review
checkpoint. It does not claim that teacher material has been located, accessed,
read or compared. The actual reviewed book commits and remaining findings are
recorded in [the coordinator handoff](handoffs/00-coordination.md) and
[review evidence](qa/pilot-review-2026-12-04.json).

## Scope and starting point

Begin with **Numbers 1–4 only**, retaining canonical priority. Inspect live
`main`, open PRs, book branches, existing worktrees and local changes. Preserve
newer work. Read current shared instructions from live main, then the actual
Numbers manuscripts, fragments, independent review record and handoff from
live `book/04-numbers`. Record the actual successor, starting commit and exact
paths before edits. A historical reviewer identity is not an active worker.

The next checkpoint establishes access to relevant official Robert Breaker and
Chuck Missler material and completes an initial comparison of the specific
accessible material addressing Numbers 1–4. It must distinguish full chapter
coverage from a selected excerpt or session. Morris/CMI may be consulted for a
specific relevant creation or historical question; relevance and actual review
must be recorded. No source's position may be inferred from its reputation,
catalog listing, title, or another source's account.

Deuteronomy 1–4 and Joshua 1–4 teacher comparisons remain separately pending in
canonical order. Chapter 5 or later manuscripts, new paintings/diagrams,
offline chapter editions, full-book integration and a new release are outside
this next assignment.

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
evidence. This future record does not yet exist. The current pilot validator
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

## Acceptance and stop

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
