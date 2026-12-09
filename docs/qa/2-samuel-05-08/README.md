# 2 Samuel 5–8: accepted source and working-reader integration

**Scope: chapters 5–8 only. Stop before 2 Samuel 9.** The source is independently accepted. The working reader contains all four new studies. Fresh browser acceptance for this new range is pending; its runtime and milestone gates remain false.

## Source and ownership

Starting main was `d7c1d5a0aedb266734b08cc573d65a3f47197a37`, tree `d404756c213b7434fe916d6fbe2b6aff3b429ad5`. The preceding 2 Samuel 1–4 source and reader milestone remains accepted under [PR #19](https://github.com/bentlema/bible-study-guide/pull/19). Initial inspection covered all 41 branches, 63 advertised refs, PRs 1–19 and retained local worktrees. No reset, pruning or force was used.

Author `/root/book_author`, substantive reviewer `/root/content_review`, coordinator `/root`, and implementation/publication/evidence reviewer `/root/implementation_review` have separate recorded ownership. The source reviewer read all manuscripts, five fragments, complete book handoff and cited Scripture. The implementation reviewer does not replace that editorial review.

Accepted source: `8342058311a9c84a2572171a37e84a566e5279fc`; tree `fb66b0e85a1c459b940b08b09b1366f676668260`. The ten accepted editorial files remain unchanged through integration.

| Chapter | Study | Verses | Complete-Markdown words | Questions |
| --- | --- | ---: | ---: | ---: |
| 5 | The Shepherd King Established in Zion | 25 | 3,519 | 8 |
| 6 | Holy Presence and Ordered Joy | 23 | 3,761 | 8 |
| 7 | The House the LORD Will Build | 29 | 4,670 | 8 |
| 8 | Victories, Dedicated Wealth, and Justice | 18 | 3,917 | 8 |
| Total | | 95 | 15,867 | 32 |

The independent reviewer personally read 573 unique verses: 95 assigned and 478 supporting. The final substantive cited/declared union is separately 548 verses; all are covered by the reading. Three minor findings were corrected: the Michal/Adriel KJV parallel, the shepherd-charge locator and precise supporting-citation scopes. The later Psalm occurrence of finding 003 has its own original finding and verification. No unresolved content finding remains. [Substantive review and original evidence](content-review/README.md) preserve these distinctions.

Unchanged focused validation passed with explicit root, book `2 Samuel` and range `5-8`: 95 expected/mapped/audited verses, 495 reference strings, 15 report-bound inputs and zero issues. The full 17 validation dependencies and 18-path content/validation union are bound to exact accepted file identities. Original machine review-pending labels remain unchanged.

## Reader and independent verification

The working guide now has **275 studies**. Both indexes include 2 Samuel 1–8, covering 205 study verses; the metadata correctly says **8 of 24**. All 24 complete canonical chapters and 695 verses remain available. Study navigation crosses 4↔5, proceeds through 8 and stops before 9. Both 1 Samuel 31↔2 Samuel 1 links remain. Illustrated-release registration stays separately **117**.

The direct reader build and all ten existing HTML-review tests passed. The existing test fixtures for a four-study selection remain general fixtures; only the current configuration assertion was changed to eight selected 2 Samuel studies. Shared build, navigation and chart implementation is unchanged. Build logs are in [coordinator-evidence/reader-build](coordinator-evidence/reader-build/).

The [independent static/implementation review](implementation-review/reader-integration/independent-reader-review.json) passed: all **275** source/rendered studies and all **723 distinct static input paths** were independently checked and bound to Git. All 270 other prior article DOMs are exact; the prior study 4 differs only in its added next-study link. All ten accepted editorial identities, all 57 content-review files, all 41 author-evidence files and seven complete historical suffixes remain exact. Its original machine report remains separate from the independent acceptance receipt. Static analysis covers source/rendered text, indexes, navigation links, metadata and local resource references. It does not measure layout, decode images, load fonts, click UI controls, pan charts, emulate ordinary print dimensions or produce screenshots.

The first independent test invocation could not resolve the installed `marked` package from its clean checkout. That original failure remains intact. A separate supplemental execution temporarily linked the existing dependencies, passed all ten tests, removed the link and left the checkout clean. No product change was needed.

[Integration PR #20](https://github.com/bentlema/bible-study-guide/pull/20) records actual published task/main/tree identities, ordered parents, full tree and every-file readback, and the final published static run. Those containing-commit identities cannot be self-referentially embedded in this file. The exact source branch, source merge and each local-to-published checkpoint mapping are retained in [publication](publication/).

## Fresh browser acceptance remains pending

`reader_runtime_accepted: false`; `milestone_complete: false` for 2 Samuel 5–8. [reader.json](reader.json) states the current gates and scope. The installed Chromium launcher targets an absent binary, and read-only discovery found no usable installed engine or retained archive. No browser launch, download, retry or rerouting occurred in this task. There are no new actual browser screenshots to inspect yet.

Use the [existing-Google-Chrome/Node-24 owner runner](MACOS-OFFLINE-VERIFICATION.md), pinned by the exact final-main SHA and runner SHA-256 in PR #20 and the completion response. It tests actual published checkouts without rebuilding, local files, disabled browser networking, desktop 1440×1000 and mobile 390×844. Required checks include all 275 rendered studies, all new routes, 4↔5, navigation through 8, no study 9, the Samuel boundaries, canonical data, resources/errors/layout, shared 130% SVG scale, panning and ordinary print dimensions. Every actual report/input and screenshot must pass separate inspection before the two gates become true.

Original capture states, small-chart observations and any discrepancy must remain intact. Supplemental captures require separate filenames and review. Raw private reports and any public privacy derivatives require an explicit original-to-public identity map. The prior accepted runtime union of 416 inputs and static union of 716 remain historical scopes; new reader changes are not falsely declared identical to them.

## Preservation and separate gates

The immutable Windows-1252 `source/data/TEXT-PCE.txt` SHA-256 remains `ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5`. Earlier source/reviews/QA, every original screenshot, artwork, fonts, SVGs, canonical register and complete historical suffixes remain protected. The accepted book handoff is whole-file exact, including its 22,486-byte baseline suffix. The six shared current documents preserve their entire earlier content below additive records.

KJV, young-earth/no-gap, dispensational, pretribulational and premillennial commitments remain. Full teacher-series comparison, four painting plans, four chart plans, thirteen local register proposals, illustrated/PDF/release, deferred navigation, maps/Visual Bible, historical-source and private archive/restore gates are separate. No new artwork, chart, PDF or private restore acceptance is claimed.

## Next action

Complete only fresh 2 Samuel 5–8 reader acceptance using [the bounded continuation assignment](../../handoffs/Bible-Study-Guide-After-2-Samuel-05-08-Review.txt). Preserve the accepted sources and earlier milestones. Automatically provide the next ready-to-paste prompt with actual final main/tree/task/PR checkpoints, and carry that requirement forward. **Do not begin 2 Samuel 9 in this task.**
