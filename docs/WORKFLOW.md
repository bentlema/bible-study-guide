# Session, branch and integration workflow

## Start a session

Read AGENTS.md, PROJECT-CONTEXT.md, STATUS.md, source/PROJECT-PLAN.md and the assigned book handoff. Inspect the actual branch and commit, prior diffs and current files. Confirm that Git access, image generation, transcript tools and the private assets needed for the task are actually available. A different chat does not share the previous chat's live filesystem. Ask for/access a verified private asset bundle only if needed. Never recreate existing finished art to compensate for missing cache access.

## Book workers

After the coordinator establishes the approved integration base, work on book/04-numbers, book/05-deuteronomy or book/06-joshua (or another assigned book/range). Record base SHA, owned paths and milestone in the handoff. Use small chapter batches (proposed 4–8 chapters; adapt to complexity). Reuse the actual chapter Markdown style in source/leviticus-chapters/01.md. Keep a complete reading map, exposition, prophecy/Messianic classifications, cross-references, study questions and specific source notes. Confirm all Scripture anchors against the immutable KJV.

Existing source conventions:
- source/<slug>-chapters/NN.md with two-digit chapter names and heading '# <Book> <chapter>: <title>'.
- source/data/<slug>-audit-NN-NN.json: chapter objects with chapter, chapter_title, reviewed_verses, passages; model on the audited Leviticus files.
- source/data/research-<slug>-NN-NN.json: array of source records with actual review scope, stable IDs and locators.
- source/data/prophecy-<slug>-NN-NN.json: candidate register arrays; check existing overlapping entries before integration; coordinator resolves duplicates and IDs.
- assets/paintings/chapter-<book identifier>-<chapter>.jpg: follow the exact existing naming convention in artwork-plan.json (confirm actual filenames before creating new ones); preserve private PNG masters separately.
- Book-specific review records, deterministic visuals and provenance files. Keep proposed artwork registrations and visual placements in book-specific handoff/fragments, not the shared artwork-plan.json.
- Existing book overview source/books/NN-<slug>.md is editable only in coordination with the assigned owner.

Before each checkpoint: verify verse coverage/reference bounds, audit records, attribution, image content and asset filenames; inspect git diff; record missing sources and uncertainty; commit the coherent completed batch. Update handoff with last verified milestone, outstanding issues, file/commit list and exact next action. Transfer any newly generated masters, raw research or other untracked dependencies into a durable private backup with a manifest/checksum before declaring the checkpoint preserved. A file left only in an ephemeral workspace is not a backup.

## Coordinator-owned paths

Shared source/scripts/*; assets/style.css, app.js, guide-data.js, kjv-data.js; global artwork-plan.json and common source metadata; aggregated prophecy-register.*, chapter-coverage.*, books.json, reading-plan.json, sources.json, registered-verse-keys.json and validation-report.json; root manifest and common generated HTML; README, edition, release metadata and project-wide docs. Coordinate changes with book workers; don't commit regenerated global outputs from parallel book branches.

The current build lists only Genesis, Exodus and Leviticus in EXPANDED_BOOKS and contains book-specific assembly/manifest logic. validate.mjs has separate audit functions and hard-coded volume/artwork counts. Refactor these through common configuration before generalizing. Keep the existing 1.3.0 release tests passing. A source-only check must distinguish intentionally excluded generated PDFs from broken links to required HTML/images/fonts; a strict release check must continue to require PDFs. Avoid bypassing genuine missing assets. Keep publication rights and full teacher comparison separate from technical validation.

## Release gate

Review independent editorial findings and resolve/document them; check source corpus hash, complete chapter coverage, references, illustrations, HTML navigation and offline use. Render all required PDFs, visually review layout, regenerate manifest and checksum inventory, build versioned ZIP, and verify the archive. Existing release artifacts and master art are preserved privately; release packages are separate outputs. Do not tag a source-only checkout as a newly reproduced release without the applicable checks. Record verified vs pending.

## New-chat starter

Continue Bible Study Guide in bentlema/bible-study-guide. Read AGENTS.md, docs/PROJECT-CONTEXT.md, docs/STATUS.md, docs/WORKFLOW.md, source/PROJECT-PLAN.md and the assigned handoff. Inspect the approved branch and commit. Continue only the assigned book or coordinator task. Preserve source/asset integrity and private research. Commit and update handoff at every verified milestone; record any unavailable tools/assets and unfinished checks. Do not depend on a prior conversation.
