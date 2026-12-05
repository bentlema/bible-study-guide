# Bible Study Guide — durable project context

Last updated: 2026-12-04 (baseline migration).
Start with [AGENTS.md](../AGENTS.md), then [STATUS.md](STATUS.md), [WORKFLOW.md](WORKFLOW.md), the [continuing editorial plan](../source/PROJECT-PLAN.md), and the assigned book handoff. These files, the actual source and reviewed records, rather than any particular conversation, are the durable context for continuing work.

## Purpose and editorial standards

Build a substantial, illustrated study guide covering all 66 KJV books and 1,189 chapters. Preserve Scripture apart from editorial commentary. The preferred framework is young-earth, no-gap creationism, dispensationalism, pretribulational and premillennial eschatology. Compare relevant official Robert Breaker and Chuck Missler teaching, and Henry M. Morris and Creation Ministries International for creation. Do not assume agreement or attribute a claim without reviewing its source. Distinguish direct prediction, promises, warnings, New Testament interpretation/fulfillment, typology, historical context and further inference. Document uncertainty and alternative readings where useful. Cover every verse range, difficult passages, cross-references, study questions and visual explanations. The exact KJV Pure Cambridge Edition bytes are immutable.

## Existing edition

Edition 1.3.0 contains the complete 66-book survey, 117 expanded chapter studies (Genesis 50, Exodus 40, Leviticus 27), initial verse reviews for those chapters, 183 opening paintings (66 book + 117 chapter), a cover painting, 100 SVG diagrams/maps, the Leviticus visual atlas, and 1,313 classified passage-register entries. All 34 officially linked Breaker Genesis available-caption sessions have comparison records; this was caption review, not audiovisual review. Full Missler Genesis comparison and full Breaker/Missler Exodus and Leviticus comparisons remain pending. Consult existing chapter audit files, reviews and source records for specific scope.

## Visual and delivery continuity

Use the exact existing chapter and overview structure and the artwork style in source/data/artwork-plan.json. Each expanded chapter needs a matching original watercolor opening; retain existing artwork. Use precise deterministic diagrams when useful. Keep local image/font/script/Scripture assets and source notes. Release deliverables are complete offline HTML, full guide PDF, expanded book PDFs, prophecy Scripture companion, relevant visual atlases and versioned editable-source ZIP. New assets and research are never preserved merely by referring to them in a conversation.

## Migration and integrity

The 1.3.0 original release ZIP has SHA-256 59e7742a85f0833c99f989701f0ffe42b07fe55a282491de859178ec646357d3.
Original KJV PCE SHA-256: ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5 (Windows-1252).
Imported source commit: 56433c805834a151bf970dae9e9d2596bd91df5a.
Imported tree: 2354dd27733e15665f6b92ea9aa97f5f5ad5deb3.
The tree was independently reconstructed from the original ZIP plus three Git control files and matched the pushed tree. The user reported successful verification/restoration of all 4,781 inventoried workspace paths from the seven-part private preservation snapshot. See [verification](MIGRATION-VERIFICATION.md) and [asset policy](ASSET-INVENTORY.md). Preserve the pre-migration backup unchanged; it is not a substitute for later backups.

## Coordination and remaining blockers

The migration branch is under review. The repository is public at the time of inspection; do not add private/copyrighted working research or unrestricted publication of assets without a rights review. Do not publish a release or assert redistribution rights based on technical validation. Complete the shared build/validation generalization and source-only validation mode before integrating new expanded books. Use distinct per-book branches and handoffs. Begin with Numbers, then Deuteronomy and Joshua as a pilot; wider parallelism follows stable integration. Keep shared generated outputs and indexes under coordinator control.

At each milestone update the assigned handoff; coordinator updates this context and STATUS.md when integrated state changes. No future work is assumed to occur outside an active session or separately configured execution task.
