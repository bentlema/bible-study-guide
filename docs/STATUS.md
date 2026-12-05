# Project status

As of 2026-12-04. Edition 1.3.0 source and fresh rebuild verified; migration merged into main and original/rebuild baseline tags published. The first four-chapter draft checkpoint is published on each of the three isolated pilot branches. All twelve manuscripts and 432 mapped/initially audited verses passed explicit draft validation; independent editorial review is next. Six prior-chat screenshots have been reconciled into [CONTINUITY-PLAN.md](CONTINUITY-PLAN.md); current coordinator work is in [handoffs/00-coordination.md](handoffs/00-coordination.md). Detailed survey and historical status: [source/PROJECT-PLAN.md](../source/PROJECT-PLAN.md). A survey, chapter manuscript, verse audit, independent review, teacher comparison, illustration review and integrated release are distinct statuses.

| Scope | Survey | Expanded chapters | Initial verse review | Further review |
|---|---|---:|---|---|
| Genesis | Complete | 50/50 | 1,533/1,533 verses | 50 claim reviews; 34/34 Breaker available-caption comparisons; full Missler and audiovisual comparison pending |
| Exodus | Complete | 40/40 | 1,213/1,213 verses | Independent review record present; full Breaker/Missler comparison pending |
| Leviticus | Complete | 27/27 | 859/859 verses | Independent review record present; selected sources checked; full Breaker/Missler comparison pending |
| Numbers | Complete | 4/36 drafted on pilot branch | 188/188 assigned verses, chapters 1–4 | Independent review pending; [handoff](handoffs/04-numbers.md) |
| Deuteronomy | Complete | 4/34 drafted on pilot branch | 161/161 assigned verses, chapters 1–4 | Independent review pending; [handoff](handoffs/05-deuteronomy.md) |
| Joshua | Complete | 4/24 drafted on pilot branch | 83/83 assigned verses, chapters 1–4 | Independent review pending; [handoff](handoffs/06-joshua.md) |
| Remaining 60 books | Complete | 0 | Pending | See the canonical list in source/PROJECT-PLAN.md |

Integrated edition totals remain 66/66 surveys, 117 expanded chapters, 183 opening paintings and 1,313 canonical passage-register entries. The isolated pilot branches add 12 draft chapters (129 chapters with manuscripts across all branches; 1,060 not yet drafted), 432 initially audited verses, 12 painting plans and four diagram plans. No pilot chapter, proposed register entry or planned asset is registered in the reading edition. Initial audits are not independent editorial approval.

## Migration and production checklist

- [x] Git repository connected; initial AGENTS.md committed.
- [x] Private preservation snapshot created; user reports archive and restored-directory verification passed (4,781 paths).
- [x] Import 577 release files plus three Git control files, byte-equivalent Git tree verified.
- [x] Rerun existing full-release structural validation against recovered 1.3.0 ZIP: PASS.
- [x] Durable context, workflow, decisions, asset policy, migration verification and pilot handoffs recorded.
- [x] Preserve the six-screenshot operating plan, explicit coordinator handoff and reusable six-field book handoff template.
- [x] Record the owner's source-use decision: continue public development, consult third-party work for original synthesis, and cite direct quotations. The earlier blanket visibility/publication-rights prerequisite is superseded.
- [x] Distinguish source-only validation from strict full-release validation; 10 isolated regression probes passed, with 10,807 references and all existing artwork checked. See [BUILD-VALIDATION.md](BUILD-VALIDATION.md).
- [x] Generalize shared assembly and validation through `edition-config.json`; preserve baseline coverage and output, with 18 regression tests passing and independent review completed.
- [x] Rebuild all seven HTML documents from source using the available runtime; retain all source/assets and correct the welcome section's omitted Leviticus scope/link.
- [x] Establish locked clean dependency installation, preserve finished assets during normal builds, rebuild HTML, and verify all seven documents offline at desktop/mobile sizes. See [BUILD-DEPENDENCIES.md](BUILD-DEPENDENCIES.md) and [BUILD-VALIDATION.md](BUILD-VALIDATION.md).
- [x] Render all six PDFs and verify complete-page machine checks, representative visual layout, embedded fonts and portable links; final offline browser check passed again.
- [x] Implement shared-inventory packaging, independent private/cache exclusions and explicit rebuild provenance; all 13 packaging boundary probes passed.
- [x] Produce and preserve a checked rebuild package from a clean published source checkpoint; verify the extracted archive and all checksums, repeatable real packaging and relocated offline interaction.
- [x] Complete migration review and merge PR #1 into main at `2d580dc1f0c2f819d7e196d1d40e283d6363155e`; publish separate original/rebuild tags and record [baseline provenance](BASELINE-PROVENANCE.md).
- [x] Record bounded chapters 1–4 scopes, exact ownership proposals and acceptance criteria for the three pilots; [readiness requirements](PILOT-READINESS.md) remain distinct from started work.
- [x] Supply range-scoped pilot validation with meaningful success/failure checks and isolate unfinished research/prophecy fragments from normal edition assembly. See [PILOT-VALIDATION.md](PILOT-VALIDATION.md).
- [x] Establish/publish all three isolated pilot branches/worktrees from reviewed tooling merge `954519ecdcd92d25eb2121eedff5fa07a17d6e98`; record actual worker/start/path acknowledgments.
- [x] Assign actual workers and bounded first-draft handoffs for Numbers (canonical priority), Deuteronomy and Joshua, chapters 1–4 each.
- [x] Publish the first manuscript/audit/source-record/register-proposal/visual-plan checkpoint on each isolated pilot branch: 12 chapters, 432 verses, three exact-range PASS results.
- [ ] Complete independent editorial review and corrections of those chapters under [PILOT-REVIEW.md](PILOT-REVIEW.md).
- [ ] Test incremental private asset backup/restore when the first new private research or artwork masters are created; this draft created none.

Current coordinator documentation follows the migration merge on `main`; [PR #1](https://github.com/bentlema/bible-study-guide/pull/1) is closed and merged. The migration branch is retained as historical work. Pilot authors recorded successor ownership before editing and completed their bounded drafts. Their final published commits are listed below; the clean book worktrees match them. No new generated artwork, teacher comparison, independent editorial approval or private backup/restore is claimed. The drafting workers stopped at their checkpoint; no background execution is implied. Clean dependency installation, offline browser checks, a complete fresh six-PDF render and a verified rebuild ZIP are complete. All seven deliverables have confirmed saved artifact IDs. Original release verification results remain historical results from the migration session; this rebuild has its own provenance and hashes.

The source-validation checkpoint was published as `b03ff5aea21c500b63c047a7ac7f7f81b249ad3f`. The subsequent shared-refactor checkpoint retains the historical release report and adds generic per-book reporting. The current strict release check includes all six PDFs and passes 10,807 references, all 117 existing expanded chapters, 183 paintings, 609 file links, 3,576 fragments and five CSS asset links. Its `release_ready` flag concerns structural checks; visual and editorial scope are recorded separately. See [BUILD-VALIDATION.md](BUILD-VALIDATION.md) for exact environment, commands and evidence.

Checkpoint 3 resumed from `16aff04adba6a7f643363555a854c72c94b54d12`; all 18 source tests and all seven offline browser documents passed. The six reading HTML documents, manuscripts, existing source records and finished visual/font assets remain unchanged. Only the README output and screen-only long-code containment changed in the reader delivery.

Checkpoint 3 was published as `dc84cacb4d627c796457eebfbeb0f58d0f42c40d`. Checkpoint 4 adds shared six-volume rendering, strict local-resource/link handling, print table wrapping and PDF/package verification tools. All 27 Python tests and the existing 18 Node source probes passed. The final PDFs contain 2,597 pages and all 5,943 expected source headings. All-page machine checks and visual inspection of 40 selected pages found no blocking issue; two nominal margin warnings were visually checked and did not clip text. The final seven-document offline run passed. No claim is made that every PDF page was visually read, that remote links were fetched, or that outstanding teacher comparisons are complete.

Checkpoint 4 was published as `9de1d979154857b741279bcd55511ee9fa8fd272`. The completed rebuild archive identifies that clean source commit/tree. It contains 628 files; all 627 payload checksums passed before and after extraction, strict validation and relocated browser checks. A second real ZIP was byte-identical. Archive SHA-256: `279b4829b4152bf74f20f9888222ae44b87b1e2f3d4498a8cfd4e3493097728d`. See [package evidence](qa/package-2026-12-04.json) and [delivery references](qa/artifact-delivery-2026-12-04.json). Subsequent documentation records the archive's verification and delivery; it does not change the frozen source snapshot inside the ZIP.

## Integration checkpoint and next scope

PR #1 merged reviewed head `fc485cb97771868731d108150aee085178c0468a` with an
expected-head check, retaining its history. The merge tree is identical to that
reviewed head. Main was unprotected with no required reviews or CI gates;
coordinator and independent automated implementation/provenance reviews found
no concrete blocker. Fresh source validation and all 13 packaging tests passed.
Existing PDF/offline/archive evidence was reused after checking matching input
hashes and consistent artifact identities. See [integration evidence](qa/integration-2026-12-04.json).

Published lightweight tags: `v1.3.0` → `56433c8` (original import) and
`v1.3.0-rebuild-2026-12-04` → `9de1d97` (frozen rebuild source). Their source
downloads differ from the retained full distribution archives. Original
manuscripts, source data/reviews, artwork, diagrams, fonts/notices and KJV bytes
remain unchanged; no teacher comparison was advanced by this milestone.

The explicit pilot validator now checks assigned manuscripts, reading maps,
audits, source identities, passage references and visual-plan fragments. Its
PASS remains a draft structural result, never complete-book or release approval.
Existing full-edition validation and all 18 source regression tests passed; the
builder retained byte-identical output with all three pilot fragment pairs.
See [pilot tooling evidence](qa/pilot-tooling-2026-12-04.json).

Tooling PR #2 merged at `954519ecdcd92d25eb2121eedff5fa07a17d6e98`, and its
tree exactly matches reviewed source `2234e00ec48c9dd77e051ad3bc826fce22748272`.
All three pilot branches were created from that main descendant. Their assigned
workers verified clean local/remote starts, exact canonical counts and expected
missing-draft failures. See [launch evidence](qa/pilot-launch-2026-12-04.json)
and the book handoffs for actual ownership and paths.

## Published first drafts

| Book | Published branch | Published draft checkpoint | Verses |
|---|---|---|---:|
| Numbers | `book/04-numbers` | [`2517f233748c87eeb9a2ca908419875eb5d269bb`](https://github.com/bentlema/bible-study-guide/commit/2517f233748c87eeb9a2ca908419875eb5d269bb) | 188 |
| Deuteronomy | `book/05-deuteronomy` | [`ea8c3065a2d0a72ff936414ea97db2086a57c382`](https://github.com/bentlema/bible-study-guide/commit/ea8c3065a2d0a72ff936414ea97db2086a57c382) | 161 |
| Joshua | `book/06-joshua` | [`5cc7db974e84d3ef628826316a72977967e1aba5`](https://github.com/bentlema/bible-study-guide/commit/5cc7db974e84d3ef628826316a72977967e1aba5) | 83 |

All three report `complete_book: false` and `release_ready: false`. The combined
work contains 72 classified initial-audit findings, 11 local reviewed-source
records and 17 register proposals. Existing IDs remain unchanged. No unreviewed
teacher source is attributed. Exact input hashes, publication trees, source
scope and preserved-work checks are in [first-draft evidence](qa/pilot-drafts-2026-12-04.json).

The next bounded milestone is independent editorial review of these same twelve chapters, with Numbers first in canonical priority. Follow [PILOT-REVIEW.md](PILOT-REVIEW.md): assign one actual independent reviewer per book in separate worktrees, record the live reviewed commit and exact paths, read the assigned KJV and cited passages, resolve or document findings, and publish the reviewed draft checkpoints. Teacher comparisons, generated/reviewed paintings and diagrams, offline chapter rendering, private-asset backup/restore and complete-book integration remain separate.
