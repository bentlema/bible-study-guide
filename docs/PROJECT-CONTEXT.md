# Bible Study Guide — durable project context

Last updated: 2026-12-04 (locked installation, six-PDF rendering/review, offline verification and checked rebuild delivery complete; migration integration review next).
Start with [AGENTS.md](../AGENTS.md), then [STATUS.md](STATUS.md), [WORKFLOW.md](WORKFLOW.md), the [continuing editorial plan](../source/PROJECT-PLAN.md), and the assigned book handoff. The [continuity plan](CONTINUITY-PLAN.md) preserves the six screenshots of the earlier conversation; [coordinator handoff](handoffs/00-coordination.md) records the current integration task. These files, the actual source and reviewed records, rather than any particular conversation, are the durable context for continuing work.

## Purpose and editorial standards

Build a substantial, illustrated study guide covering all 66 KJV books and 1,189 chapters. Preserve Scripture apart from editorial commentary. The preferred framework is young-earth, no-gap creationism, dispensationalism, pretribulational and premillennial eschatology. Compare relevant official Robert Breaker and Chuck Missler teaching, and Henry M. Morris and Creation Ministries International for creation. Do not assume agreement or attribute a claim without reviewing its source. Distinguish direct prediction, promises, warnings, New Testament interpretation/fulfillment, typology, historical context and further inference. Document uncertainty and alternative readings where useful. Cover every verse range, difficult passages, cross-references, study questions and visual explanations. The exact KJV Pure Cambridge Edition bytes are immutable.

## Working arrangement

The ChatGPT Bible Study project remains the editorial home for discussion, interpretation, research and visual review. Git is the canonical source history for manuscripts, reviewed records, distributable assets and scripts. Codex is optional for isolated book tasks and build work; supply an explicit handoff when changing environments. Keep illustration generation in an environment with the required image-generation capability. Fresh book conversations use committed instructions and handoffs; neither project memory nor a previous chat's filesystem is a recovery plan. See the continuity plan for conversation roles and the first parallel batch.

## Existing edition

Edition 1.3.0 contains the complete 66-book survey, 117 expanded chapter studies (Genesis 50, Exodus 40, Leviticus 27), initial verse reviews for those chapters, 183 opening paintings (66 book + 117 chapter), a cover painting, 100 SVG diagrams/maps, the Leviticus visual atlas, and 1,313 classified passage-register entries. All 34 officially linked Breaker Genesis available-caption sessions have comparison records; this was caption review, not audiovisual review. Full Missler Genesis comparison and full Breaker/Missler Exodus and Leviticus comparisons remain pending. Consult existing chapter audit files, reviews and source records for specific scope. Detailed expansion remains for 63 books and 1,072 chapters. The existing source and verified 1.3.0 ZIP are the starting point; do not reconstruct completed books from chat.

## Visual and delivery continuity

Use the exact existing chapter and overview structure and the artwork style in source/data/artwork-plan.json. Each expanded chapter needs a matching original watercolor opening; retain existing artwork. Use precise deterministic diagrams when useful. Keep local image/font/script/Scripture assets and source notes. Release deliverables are complete offline HTML, full guide PDF, expanded book PDFs, prophecy Scripture companion, relevant visual atlases and versioned editable-source ZIP. New assets and research are never preserved merely by referring to them in a conversation.

## Migration and integrity

The 1.3.0 original release ZIP has SHA-256 59e7742a85f0833c99f989701f0ffe42b07fe55a282491de859178ec646357d3.
Original KJV PCE SHA-256: ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5 (Windows-1252).
Imported source commit: 56433c805834a151bf970dae9e9d2596bd91df5a.
Imported tree: 2354dd27733e15665f6b92ea9aa97f5f5ad5deb3.
The tree was independently reconstructed from the original ZIP plus three Git control files and matched the pushed tree. The user reported successful verification/restoration of all 4,781 inventoried workspace paths from the seven-part private preservation snapshot. See [verification](MIGRATION-VERIFICATION.md) and [asset policy](ASSET-INVENTORY.md). Preserve the pre-migration backup unchanged; it is not a substitute for later backups.

## Source-use decision

The owner confirmed continued public development and the use of third-party research to inform original interpretations and opinions. Cite direct quotations and specific source attributions accurately. The earlier blanket publication-rights/visibility blocker is superseded; this decision does not add private source copies to the public repository. Preserve license notices, use quotations within applicable permissions or legal exceptions, and address any concrete reuse issue at the affected passage or asset. See [decisions](DECISIONS.md) and [asset policy](ASSET-INVENTORY.md).

## Coordination and next work

The current working branch is `migration/v1.3.0`, in [draft PR #1](https://github.com/bentlema/bible-study-guide/pull/1); `main` does not yet contain the migrated source or these documents. Source-only validation was published as `b03ff5aea21c500b63c047a7ac7f7f81b249ad3f`. Shared expanded-book assembly/validation now uses `source/data/edition-config.json`; all 18 regression tests pass, with 10,807 references and all existing artwork verified. A baseline comparison and rebuild of all seven HTML documents preserved output apart from correcting the welcome's omitted Leviticus text/link. Manuscripts, paintings/fonts, Scripture, coverage ledgers, manifest and historical full-release report are unchanged. See [BUILD-VALIDATION.md](BUILD-VALIDATION.md).

The resumed checkpoint at `16aff04adba6a7f643363555a854c72c94b54d12` established clean npm and hashed Python installations, published as `dc84cacb4d627c796457eebfbeb0f58d0f42c40d`. All seven HTML documents were rebuilt and tested offline in Chromium at desktop/mobile sizes. Normal builds preserve finished artwork and fonts. The README instructions and its screen-only long-code overflow were corrected; the six reading HTML files remain unchanged. See [BUILD-DEPENDENCIES.md](BUILD-DEPENDENCIES.md).

All six PDFs have now been freshly rendered with WeasyPrint 70.0: 2,597 Letter pages, with 5,943/5,943 source headings found, embedded fonts and valid internal/relative links. Forty selected pages were visually reviewed, including corrected whole-word table wrapping; this is not an exhaustive visual or editorial audit. Final offline verification again passed all seven documents. The renderer uses the shared inventory and fails on unavailable resources/print anchors; browser-only Scripture lookup actions are omitted from PDF annotations while their text remains. Shared-inventory packaging and its independent private/cache exclusions pass 13 boundary tests. This rendering/packaging source was published as `9de1d979154857b741279bcd55511ee9fa8fd272`.

The clean published source produced `Bible-Study-Guide-1.3.0-rebuild-2026-12-04.zip` (628 files; 292,022,482 bytes; SHA-256 `279b4829b4152bf74f20f9888222ae44b87b1e2f3d4498a8cfd4e3493097728d`). All 627 payload hashes, exact membership, exclusions and source provenance were verified. A second real package was byte-identical. Strict validation and all seven offline browser checks passed after extraction; all payload hashes still matched afterward. The ZIP and six PDFs have confirmed saved artifact IDs in [the delivery record](qa/artifact-delivery-2026-12-04.json). The archive is frozen at source commit `9de1d97`; this subsequent documentation checkpoint records its completed verification/delivery. Exact hashes, review limits and evidence are in [BUILD-VALIDATION.md](BUILD-VALIDATION.md); packaging is described in [RELEASE-PACKAGING.md](RELEASE-PACKAGING.md). Next complete migration review/integration and establish baseline-tag provenance, then record the pilot integration base. These are separate from the completed rebuild milestone.

The first production batch is Numbers (36 chapters), Deuteronomy (34) and Joshua (24), with Numbers first in canonical priority. Use separate branches/worktrees and handoffs from a recorded integration commit. These tasks have not started. A coordinator owns shared configuration, edition numbering, navigation, combined indexes/prophecy register, builds and release packaging. Maintain the backlog for all remaining books; expand concurrency only after the pilot process and review capacity support it.

At each milestone update the assigned handoff; coordinator updates this context and STATUS.md when integrated state changes. No future work is assumed to occur outside an active session or separately configured execution task.

Standing handoff preference: after completing a milestone, automatically provide a ready-to-paste next-chat prompt with the latest published checkpoint, live-state inspection instructions and the next recorded milestone. This requirement is also in AGENTS.md and WORKFLOW.md so it survives a new conversation.
