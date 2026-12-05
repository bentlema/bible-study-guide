# Project status

As of 2026-12-04. Edition 1.3.0 baseline source verified; migration review pending. Six prior-chat screenshots have been reconciled into [CONTINUITY-PLAN.md](CONTINUITY-PLAN.md); current coordinator work is in [handoffs/00-coordination.md](handoffs/00-coordination.md). Detailed survey and historical status: [source/PROJECT-PLAN.md](../source/PROJECT-PLAN.md). A survey, chapter manuscript, verse audit, independent review, teacher comparison, illustration review and integrated release are distinct statuses.

| Scope | Survey | Expanded chapters | Initial verse review | Further review |
|---|---|---:|---|---|
| Genesis | Complete | 50/50 | 1,533/1,533 verses | 50 claim reviews; 34/34 Breaker available-caption comparisons; full Missler and audiovisual comparison pending |
| Exodus | Complete | 40/40 | 1,213/1,213 verses | Independent review record present; full Breaker/Missler comparison pending |
| Leviticus | Complete | 27/27 | 859/859 verses | Independent review record present; selected sources checked; full Breaker/Missler comparison pending |
| Numbers | Complete | 0/36 | Pending | [Handoff](handoffs/04-numbers.md) |
| Deuteronomy | Complete | 0/34 | Pending | [Handoff](handoffs/05-deuteronomy.md) |
| Joshua | Complete | 0/24 | Pending | [Handoff](handoffs/06-joshua.md) |
| Remaining 60 books | Complete | 0 | Pending | See the canonical list in source/PROJECT-PLAN.md |

Totals: 66/66 surveys; 117/1,189 expanded chapters; 63 books and 1,072 chapters still awaiting detailed expansion; 183 opening paintings; 1,313 passage-register entries. Initial reviews are not claims of exhaustive interpretation.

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
- [ ] Establish pinned clean dependency installation and reproduce all six PDFs, offline interaction and layout checks. HTML assembly verification does not establish a clean installation or a fresh PDF release.
- [ ] Complete migration review and merge into main; record provenance for a baseline v1.3.0 tag.
- [ ] Establish separate branches/worktrees for the three pilot books from a recorded integration commit.
- [ ] Begin the first parallel batch: Numbers (canonical priority), Deuteronomy and Joshua; assign bounded chapter milestones.
- [ ] Test incremental private asset backup and restore for the first new book milestone.

Current work is on `migration/v1.3.0` in [draft PR #1](https://github.com/bentlema/bible-study-guide/pull/1); it has not been merged into `main`. No pilot branch, manuscript expansion, new artwork, new private backup, clean dependency installation, fresh PDF build or new release is claimed. Original release verification results remain historical results from the migration session.

The source-validation checkpoint was published as `b03ff5aea21c500b63c047a7ac7f7f81b249ad3f`. The subsequent shared-refactor checkpoint retains the historical release report and adds generic per-book reporting. It confirms 10,807 references, all 117 existing expanded chapters and 183 paintings, with six expected PDFs omitted; full-release validation still requires them. Packaging's inventory/private-cache exclusions need updating before the next release package is built. See [BUILD-VALIDATION.md](BUILD-VALIDATION.md) for exact environment, commands and evidence.
