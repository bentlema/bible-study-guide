# Accepted published-reader verification: 1 Samuel 29–31

**Fresh owner-run browser execution and independent evidence/screenshot review passed.** The accepted reader was already published at main `f9ea625c76c51b108b8b6978c9229030e16f71b1`, tree `7d2baf911223e68ffcdfa6ad024218943c6ba1a2`. Publication and fresh static verification under PR #16 remain complete. The preceding 25–28 milestone remains accepted.

The separate [acceptance record](acceptance.json) sets `reader_runtime_accepted: true` and `milestone_complete: true` for this bounded reader milestone. Actual final acceptance-metadata main/tree/task/PR identities and publication readback belong to the acceptance PR's final record; this file does not pretend to contain its own final commit SHA.

## Actual execution

| Item | Observed value |
|---|---|
| Operator | Owner-run macOS verification |
| Browser | Google Chrome 158.0.8127.109 |
| Platform | Darwin 27.2.0, arm64 |
| Node / npm / Playwright | v24.17.0 / 11.13.0 / 1.62.1 |
| Viewports | Desktop 1440×1000; mobile 390×844 |
| Inputs | Fresh published and baseline checkouts; no rebuild |
| Browser networking | Disabled; local `file://` documents |
| Original archive | 16,389,338 bytes |
| Archive SHA-256 | `370d9402e73edfc07793b121a1b1de0f96251510b1306c5979b78f050714b64c` |
| Finished | 2026-12-09T04:00:30.468Z, December 8 in America/Boise |

The independently reviewed existing runner and all four executed harnesses match the published script identities. The hosted environment still has no usable browser; the actual successful execution occurred on the owner's Mac.

## Verified results

- All **267/267** source/rendered study texts match.
- All **31 Samuel study → complete KJV chapter → chapter index routes** pass at both viewports; all **810 Samuel verses** are checked.
- The **28↔29** boundary works in both directions, and chapter-study navigation stops at **31**.
- Both indexes and count metadata distinguish **267 working studies**, **31 Samuel studies / canonical chapters**, and **117 illustrated-release studies**.
- All **408 actual runtime inputs** bind to the published Git files; these are a defined subset of the earlier **707 static inputs**.
- The tested publication contains **2,120 files / 304,152,384 bytes**, all independently verified. Seven historical suffixes and 1,862 protected baseline files also match.
- Seven HTML documents, 540 image placements, five bundled font faces per document, browser/network errors and viewport geometry pass.
- **220 chart placements** at each viewport retain the shared **130%** sizing. Keyboard panning and right-edge reach pass. **220 ordinary print-media chart comparisons** pass.
- All **53 original screenshots** have exact identity/dimension/settlement verification and actual independent visual inspection. No blocking visual finding remains.

[Independent provenance and machine review](owner-provenance-review.json) records 40 passed checks and zero blocking findings. [Samuel/chart review](samuel-screenshot-review.json) individually inspects 22 PNGs; [general-document review](general-screenshot-review.json) individually inspects the other 31. Their roles and scope remain separate from original source authorship and substantive manuscript review.

## Original captures and observations

All 53 PNGs are preserved byte-for-byte under [public-evidence](public-evidence/). No replacement or supplemental capture was generated.

- The desktop root capture shows the **complete Samuel chapter index**; the mobile root capture shows navigation and the top of the guide cover. They are different actual page states.
- The general Scripture-modal captures show **Genesis 49**. The separately named Samuel modal captures show chapters **29, 30 and 31**.
- The mobile Samuel chart labels remain considerably smaller than prose but distinguishable, with no collision. Right-panned captures intentionally hide the left side.
- The mobile README command capture shows the initial horizontal code viewport; long commands extend to its right. Published CSS makes the code block horizontally scrollable, and the body remains within 390 pixels. No code-block pan is claimed.
- Chapter 31's footer shows Chapter 30 and Chapter index controls, followed by the existing **2 Samuel overview**. No 2 Samuel chapter study was drafted.

The original machine summary and reports keep their `REVIEW_PENDING` labels. They are original execution evidence; the separate acceptance record supplies the later actual review. Prior PR #11/#12 discrepancies, all earlier 25–28 capture descriptions and the earlier small-chart observation remain untouched.

## Exact originals and public privacy derivatives

The original uploaded archive and extracted files remain unchanged. This public payload contains **69 semantic files**: **66 exact originals**, including every PNG, and **three separately identified text derivatives**. Only nine occurrences of the owner's private Mac run-directory prefix were replaced with `<OWNER_RUN_DIRECTORY>`.

The [publication file map](publication-file-map.json) records every original/public byte count, SHA-256, Git blob and substitution count. Original component hashes continue to identify original reports; they were not rewritten to pretend the derivatives are originals. The [archive inventory](archive-inventory.json) also records the 73 AppleDouble metadata members omitted from the public semantic payload. This is not a claim that private archives or independent backups were restored.

## Preserved gates and next assignment

All accepted manuscripts, the complete accepted Samuel handoff, immutable KJV text, original review evidence, reader implementation, artwork, fonts and SVG sources remain unchanged. The final metadata publication must preserve the exact tested runtime/static inputs, with its actual check recorded separately.

This acceptance does not complete teacher-series comparison, planned paintings/charts, register proposals, illustrated/PDF/release work, deferred navigation, maps/Visual Bible, historical source findings or private second-copy/restoration work. It does not claim physical-device, Safari, Firefox or PDF testing.

**This task pauses before 2 Samuel 1.** The [next ready assignment](../../../handoffs/Bible-Study-Guide-After-1-Samuel-29-31-Acceptance.txt) covers **2 Samuel 1–4 only, stopping before 2 Samuel 5**. No next-book manuscript has begun.
