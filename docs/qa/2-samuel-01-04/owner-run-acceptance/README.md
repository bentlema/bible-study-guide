# Accepted published-reader verification: 2 Samuel 1–4

**Fresh owner-run browser execution and independent machine/screenshot review passed.** The tested reader was published at main `3452183925235f4c160c3a37341f3c6bf4c94049`, tree `45c941d7651483ea675ec83479b8ba5ac054fe89`, under PR #18. The four source studies and earlier publication/static verification remain accepted. This task stops before **2 Samuel 5**.

The separate [acceptance record](acceptance.json) sets `reader_runtime_accepted: true` and `milestone_complete: true` for this bounded reader milestone. Actual final acceptance-metadata commit/tree/task/parents and full published-file readback belong to the acceptance PR's final post-merge record; this file does not invent its own containing commit hash.

## Actual execution and independent acceptance

The owner ran the exact independently reviewed runner with **Google Chrome 158.0.8127.109**, Node **v24.17.0**, npm **11.13.0**, Playwright **1.62.1**, and Darwin 27.2.0 arm64. The run finished at **2026-12-09T13:25:16.219Z**, December 9 at 6:25 a.m. America/Boise. It used fresh published/baseline checkouts, local files, disabled browser networking, no rebuilding, and desktop **1440×1000** / mobile **390×844** viewports.

Original archive: **17,634,228 bytes**, SHA-256 `5c69dcb7855c6cc31451a4feeabd9856c2c5be262a7b2691e5f949c51d672375`. All original bytes, checksum, tar headers/members and extraction were independently checked. The archive contains 75 substantive files: seven JSON reports, nine successful stdout logs and 59 PNGs. Its 79 AppleDouble metadata files are retained in the private original archive. All nine runner commands exited zero. The runner retains stderr on caught failures; successful-process stderr was not retained and is not claimed empty.

The [machine/provenance review](independent/machine/machine-acceptance-review.json) accepts the original machine evidence with zero blocking findings. The [Samuel/chart reviewer](independent/samuel/samuel-screenshot-review.json) directly opened all 28 assigned PNGs, and the [general-document reviewer](independent/offline/offline-screenshot-review.json) directly opened the other 31. **All 59 actual screenshots were inspected.** No blocking visual finding or need for supplemental capture remains. The coordinator did not substitute machine PASS for visual review.

## Verified behavior and exact inputs

- **271/271** complete source/rendered study texts match, with all prior studies retained.
- Every new study **1–4 → complete KJV chapter → index** route passes at both viewports. All **24 canonical 2 Samuel chapters / 695 verses** match. Each study retains eight questions, covering 27 / 32 / 39 / 12 assigned verses.
- Both actual **1 Samuel 31 ↔ 2 Samuel 1** boundary clicks pass. Navigation proceeds through study 4 and has no study 5. All 31 prior 1 Samuel routes pass.
- Both indexes and metadata correctly distinguish **271 working studies**, **4 of 24 reviewed 2 Samuel studies**, and **117 illustrated-release registrations**.
- Seven documents, **540 loaded image placements**, five loaded font faces per document, document widths and resource/script/console/network checks pass.
- **220 chart placements at each viewport** pass shared **130%** sizing, focusability and right-edge reach checks. Actual keyboard panning passes separately on the **2 Samuel outline at both viewports**. **220 ordinary print-media chart comparisons across five documents** match the baseline.
- All **416 exact runtime-union inputs** were independently reconstructed and matched to published Git. The earlier **716 static inputs** retain their separate scope; final metadata publication must preserve both unions.
- The independent reviewer read all **2,421 published files / 339,012,419 bytes**, matched the complete **2,585-entry Git tree**, and verified the 2,206 protected baseline files, six historical suffixes, nine accepted editorial files and exact **12,145-byte accepted book-handoff suffix**. [Complete independent readback](independent/machine/published-complete-file-readback.json).

## Original captures and retained observations

All 59 PNGs remain byte-for-byte original. No replacement or supplemental screenshot was created.

**2SAM-VIS-001, nonblocking:** mobile outline labels are small but distinguishable at the captured scale. The right-panned views intentionally hide the left title/range labels while revealing the right edge. This observation is preserved without changing the shared chart implementation.

The general `index-desktop.png` shows the KJV reader at **2 Samuel 24**, after canonical-chapter checks; its original settlement and script capture order explain the state. It is not described as a homepage screenshot. Separate reading and mobile cover captures remain available. General Scripture-modal captures show Genesis 49, while the specifically named Samuel captures show chapters 1–4.

The mobile README command capture shows the initial horizontal code-block position. It does not establish code-block panning or right-edge command visibility. The required chart panning is established separately. Scripture modal images show viewport portions; complete chapter text and actual click events are separate machine checks.

Study 4's stopping footer has Chapter 3 and Chapter index controls, followed by the existing 1 Kings overview/painting. The chapter-4 modal captures show source-note context behind the correctly titled foreground. The identical mobile boundary-arrival and chapter-1 images were both opened individually. Original pending labels and historical discrepancies remain unchanged.

## Originals, privacy and publication

The exact original upload remains separate from this public evidence. [The file map](publication-file-map.json) records all original/public byte counts, SHA-256 values, Git blobs and substitution counts. The public payload has **72 exact original files**, including every PNG, and **three text privacy derivatives**. Exactly nine instances of the owner's private run-directory prefix were replaced by `<OWNER_RUN_DIRECTORY>`. Original component-hash fields continue to identify the originals and were not rewritten. [Independent import review](independent/publication/evidence-import-review.json).

Acceptance edits add current metadata above complete historical documents. They preserve every prior source study/report/screenshot/privacy derivative, all paintings/fonts/SVGs, immutable Windows-1252 Scripture, accepted implementation files and the tested reader bytes. The actual final publication verification must establish these identities against the complete remote tree and every file; no browser rerun is implied by metadata-only publication.

## Separate gates and next assignment

Prior 1 Samuel milestones remain accepted under PRs #15 and #17. The four 2 Samuel studies remain 110 verses, 14,503 words and 32 questions. Teacher-series comparisons, four painting plans, four chart plans, nine register proposals, illustrated/PDF/release work, deferred navigation, maps/Visual Bible, historical source findings and private second-copy/restore gates remain separate.

No physical-device, Safari, Firefox, PDF or independent private-archive restoration is claimed. The next [ready assignment](../../../handoffs/Bible-Study-Guide-After-2-Samuel-01-04-Acceptance.txt) covers **2 Samuel 5–8 only, stopping before 2 Samuel 9**. That future assignment does not start here. Automatically provide the next prompt with actual final checkpoints and carry the prompt-at-completion instruction forward.
