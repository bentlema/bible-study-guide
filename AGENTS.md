# Bible Study Guide: instructions for every task

## Active owner priority — detailed chapter expansion

On 2026-12-05 Mark directed the project to prioritize detailed chapter expansion for all Bible books and defer the other discussed issues for his later study. Read [CHAPTER-EXPANSION-PRIORITY.md](docs/CHAPTER-EXPANSION-PRIORITY.md) and the latest coordinator handoff before selecting work. This new owner direction supersedes historical navigation-first scheduling and its prohibition on starting later chapter manuscripts. The incomplete navigation candidate remains deferred and unaccepted; its tests and final reading-edition requirements are not waived.

Use bounded manuscript batches with complete verse coverage, substantive exposition, checked references, study questions, honest source notes and focused source review. Browser/CI setup, full teacher-series comparisons, new reading-edition production and second-copy archive work do not block this manuscript stage. Their separate completion requirements remain recorded. Separately authorized Visual Bible and map tasks retain their own ownership; preserve their work.

## Start here

Read `docs/PROJECT-CONTEXT.md`, `source/PROJECT-PLAN.md`, and the handoff for the assigned book before changing files. Confirm the current Git branch/commit and inspect existing changes. Treat source files, reviewed records, and explicit user instructions as authoritative; do not rely on a previous chat being available. Update the task's handoff at each completed milestone and before ending a turn that leaves work unfinished. Use `docs/handoffs/TEMPLATE.md` for the six required continuity fields. The accepted ChatGPT/Git/optional-Codex plan and prior-chat provenance are in `docs/CONTINUITY-PLAN.md`.

At every completed-milestone handoff, include a ready-to-paste next-chat prompt in the final response without waiting for the user to ask. Include the repository, latest published checkpoint SHA, last inspected branch/PR, required continuity documents, and the concrete next milestone. Tell the next session to inspect live PR/branch state and preserve newer work; the recorded SHA is a reference, not an instruction to reset. Carry this prompt-at-completion instruction into the next-chat prompt.

## Editorial requirements

- Title: **Bible Study Guide**. Develop substantial studies for all 66 KJV books, with chapter explanations, contextual reading maps, prophetic and Messianic coverage, difficult passages, cross-references, and study questions.
- Preserve `source/data/TEXT-PCE.txt` byte-for-byte, including Windows-1252 encoding. Required SHA-256: `ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5`. Keep editorial commentary separate from Scripture. Do not correct spelling, punctuation, headings, or supplied-word notation in the original corpus.
- Favor the user's young-earth, no-gap, dispensational, pretribulational, and premillennial framework. Use exact source evidence for teacher attribution. Do not imply Robert Breaker, Chuck Missler, Henry M. Morris, and CMI agree on every question.
- Distinguish the biblical text, explicit New Testament interpretation/fulfillment, direct prediction, covenant promise, warning, type, and further interpretive inference. Do not present conjectural chronology, geography, numerology, or typology as explicit prophecy.
- Read each assigned chapter and account for every verse range. A complete survey, a chapter draft, an initial verse audit, an independent review, and a complete teacher-series comparison are separate milestones.
- Cite the specific source actually reviewed. A catalog entry is not evidence of a recording's contents. Caption review is not audio/video review. Preserve timestamps/page numbers and document unavailable materials and uncertain captions.
- Prefer primary biblical and teacher/ministry sources. Consult third-party material to inform original interpretations and opinions; retain research provenance and identify the guide's own synthesis. Cite every direct quotation and any specific teacher attribution with the reviewed source and an appropriate page, section or timestamp. Quote sparingly and respect applicable reuse terms or legal exceptions; citation alone does not authorize unrestricted reproduction. The owner has accepted continued public repository development; ordinary research and original synthesis do not require a blanket publication-rights approval step. Preserve existing license notices and keep private source copies in the supplementary archive.

## Visual and delivery requirements

The user is strongly visual. Preserve all existing paintings, fonts, diagrams, source records, and scripts. Every expanded chapter needs a matching opening painting in the established visual style. Generate artistic illustrations with the image tool available in the working environment; use deterministic SVG/plotting/layout tools for precise charts, maps, and diagrams. Include captions, Scripture anchors, provenance, alt text, and explicit uncertainty where warranted.

Render guide SVG charts with the shared `chartFigure` helper in `source/scripts/chart-figure.mjs`. Mark’s screen default is 130% of the previous reading-column size. Keep the chart pannable when space is limited and its caption in the reading column. Preserve the SVG source and print sizing.

Finished reading must work offline. Bundle every required asset with the HTML. Deliver the full PDF, standalone expanded-book PDFs when built, editable source, and a versioned ZIP. Existing artwork is a finished dependency: do not regenerate it merely to rebuild HTML/PDF.

For future Bible maps, use the user-approved **Painted Atlas v1** style in
`docs/maps/STYLE-GUIDE.md` and `source/maps/painted-atlas-v1/README.md` unless
Mark requests a different design. Read `docs/handoffs/maps.md` for the current
map assignment. Preserve the approved sample as the visual reference; select
and verify geographic projection and scale separately for each new region.

## Ownership and parallel work

- One worker owns one assigned book or explicitly assigned chapter range. Use a separate branch/worktree for independent tasks. Record the starting commit and owned paths in the handoff.
- Book workers own their chapter Markdown, book-specific audits/research, diagrams/assets, and handoff. Coordinate edits to a shared book overview before modifying it.
- The coordinator owns shared build scripts, CSS/navigation, global configuration and artwork registration, aggregated registers/ledgers, edition metadata, and combined release artifacts. Submit book changes and integration instructions without overwriting these shared outputs.
- Commit coherent completed milestones and inspect the diff. Do not force-push or discard another task's changes. Respect existing user authorization for routine reversible work; do not repeatedly ask permission to perform already-approved steps.
- Existing permission to use vidIQ for this project persists. Record actual usage and source scope; do not invent a credit budget or claim credits were spent without evidence. Tool availability in one chat does not establish availability in another.

## Preservation and verification

Keep a single canonical Git source. Preserve downloaded research, supplied notes, transcripts, original generated image masters, and release packages in the documented supplementary archive when they are not tracked in Git. Never describe an ignored or untracked file as backed up merely because a commit exists. Do not upload private research materials to a public repository as an incidental part of a source migration.

Before claiming a milestone complete, check the relevant Scripture references, verse coverage, source attribution, asset links, and offline rendering. For a release, check HTML/PDF layout, source integrity, archive contents, and checksums. Use meaningful checks targeted to the changed scope. Report verified results and remaining gaps plainly. Update `docs/PROJECT-CONTEXT.md` and the book handoff whenever project state changes materially.

## Engineering standards

For software, tests, automation and their documentation, consult the owner's **Engineering Standards** (edition `1.0.0-draft.2`, file `docs/ENGINEERING-STANDARDS.md`) when available through authorized access. Keep the source private. Anyone without access can work from the guidance below.

- Start with the intended behavior and a focused test when practical. Preserve existing contracts while refactoring. Exercise a likely failure and report what was verified.
- Follow Robert C. Martin’s testing and dependency practices. Favor John Ousterhout’s approach when design advice conflicts. Hide complexity behind a clear interface and explain non-obvious constraints.
- Apply Mark Bentley’s principle independently. Favor KISS over DRY if eliminating repetition would make the code harder to follow, test or change.
- Use the same terms for each concept in identifiers, comments, tests, architecture diagrams, overviews and runbooks. Name different operations separately and update related references in the same change.
- Update affected documentation with the change. All project instructions, editorial decisions, approvals and operational limits remain in effect.
