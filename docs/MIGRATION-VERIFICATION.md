# Edition 1.3.0 migration verification

Date: 2026-12-04. User-reported Mac preservation verification and independent comparison of imported source performed in the migration coordination session.

## Exact source baseline

- Original release ZIP SHA-256: 59e7742a85f0833c99f989701f0ffe42b07fe55a282491de859178ec646357d3 (recomputed on recovered Library ZIP).
- Imported source commit: 56433c805834a151bf970dae9e9d2596bd91df5a.
- Git tree SHA-1: 2354dd27733e15665f6b92ea9aa97f5f5ad5deb3.
- Independently calculated Git blob IDs for all 577 original non-PDF, non-SHA256SUMS release files; built the corresponding Git tree with the three repository control blobs. Expected root tree ID matched the remote commit's root tree ID exactly. This verifies file paths/content and tracked modes for the baseline, not a publication-rights audit.
- Original release source/assets: 577 files, 131,537,594 bytes. Full imported tree: 580 files, 131,543,172 bytes.
- Original PCE SHA-256 recomputed: ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5. Matching remote Git blob ID: 6d599524ddd617893056b37e66894ac87430d06d.

## Actual test runs

Ran node source/scripts/validate.mjs with Node 22.16.0 on a temporary extraction of the verified complete original 1.3.0 release. Exit 0 / PASS. 66 books, 1,189 chapters, 31,102 KJV verses, 117 chapter manuscripts and initial reviews, 183 opening paintings, 1,313 register entries; 10,807 reference strings checked, 607 local asset links, 3,575 HTML fragment links, five CSS asset links; zero reported errors. This checks existing generated output, source references and declared review scope. It is not a fresh build or independent proof of theological/exhaustive review.

Repeated with the six generated PDFs temporarily removed to simulate source-only inventory. Exit 1 / FAIL: the sole reported error was missing local references to Bible-Study-Guide.pdf, Genesis-Study.pdf, Exodus-Study.pdf, Leviticus-Study.pdf, Leviticus-Visual-Atlas.pdf and KJV-Prophecy-Passages.pdf. Restored the six PDFs in the temporary extraction and reran; exit 0. No original release or Git source modified by these checks.

## Remaining work at the original migration checkpoint

The following paragraph records the original migration session's state. Later
completed checkpoints are identified in the subsequent-status section below.

Fresh dependency installation and HTML/PDF rebuild not performed. Existing source has exact direct Node dependency pins but no lockfile in the imported tree; Python requirements include ranges and WeasyPrint 70.0. The temporary environment has WeasyPrint 68.0 and lacks the pinned Node packages. Use the documented build prerequisites, pin dependency resolution and record actual rebuild/test results. Review existing hard-coded expansion configuration and validation before adding more books. Keep full-release validation strict while introducing source-only mode. No new release or new book completion claimed.

## Subsequent policy and continuity update — 2026-12-04

The owner accepted continued public development, third-party research informing original interpretations, and accurate citations for direct quotations. This supersedes the earlier blanket rights/access prerequisite for merge, tagging or development; private source copies remain in the supplementary archive and existing notices remain intact. See [DECISIONS.md](DECISIONS.md), D013.

Six screenshots of the earlier plan were reconciled into [CONTINUITY-PLAN.md](CONTINUITY-PLAN.md), with a reusable handoff template and coordinator checkpoint. That was a documentation update. The validation runs above remain the original migration-session results; they have not been represented as a new build or new asset-backup verification. Fresh build and generalized integration work were still open at that documentation checkpoint.

## Subsequent completed work and baseline references — 2026-12-04

[BUILD-VALIDATION.md](BUILD-VALIDATION.md), checkpoints 1–5, records the later
source validation, shared assembly, locked clean installation, fresh HTML/PDF
builds, offline review and verified rebuild delivery. Those completed milestones
supersede the historical remaining-work paragraph without changing its evidence.

PR #1 is now merged into `main` at
`2d580dc1f0c2f819d7e196d1d40e283d6363155e`. The published `v1.3.0` tag points to
the original imported source `56433c805834a151bf970dae9e9d2596bd91df5a`;
`v1.3.0-rebuild-2026-12-04` points to the exact frozen rebuild source
`9de1d979154857b741279bcd55511ee9fa8fd272`. See
[BASELINE-PROVENANCE.md](BASELINE-PROVENANCE.md) for verified remote ref types,
source trees, separate archive identities and integration review. The original
archive and historical private preservation snapshot remain unchanged.
