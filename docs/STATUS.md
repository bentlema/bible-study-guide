# Project status

As of 2026-12-04. Edition 1.3.0 baseline source verified; migration review pending. Detailed survey and historical status: [source/PROJECT-PLAN.md](../source/PROJECT-PLAN.md). A survey, chapter manuscript, verse audit, independent review, teacher comparison, illustration review and integrated release are distinct statuses.

| Scope | Survey | Expanded chapters | Initial verse review | Further review |
|---|---|---:|---|---|
| Genesis | Complete | 50/50 | 1,533/1,533 verses | 50 claim reviews; 34/34 Breaker available-caption comparisons; full Missler and audiovisual comparison pending |
| Exodus | Complete | 40/40 | 1,213/1,213 verses | Independent review record present; full Breaker/Missler comparison pending |
| Leviticus | Complete | 27/27 | 859/859 verses | Independent review record present; selected sources checked; full Breaker/Missler comparison pending |
| Numbers | Complete | 0/36 | Pending | [Handoff](handoffs/04-numbers.md) |
| Deuteronomy | Complete | 0/34 | Pending | [Handoff](handoffs/05-deuteronomy.md) |
| Joshua | Complete | 0/24 | Pending | [Handoff](handoffs/06-joshua.md) |
| Remaining 60 books | Complete | 0 | Pending | See the canonical list in source/PROJECT-PLAN.md |

Totals: 66/66 surveys; 117/1,189 expanded chapters; 183 opening paintings; 1,313 passage-register entries. Initial reviews are not claims of exhaustive interpretation.

## Migration gates

- [x] Git repository connected; initial AGENTS.md committed.
- [x] Private preservation snapshot created; user reports archive and restored-directory verification passed (4,781 paths).
- [x] Import 577 release files plus three Git control files, byte-equivalent Git tree verified.
- [x] Rerun existing full-release structural validation against recovered 1.3.0 ZIP: PASS.
- [x] Durable context, workflow, decisions, asset policy, migration verification and pilot handoffs recorded.
- [ ] Review repository visibility and publication rights. Repository was public at inspection.
- [ ] Generalize shared assembly and validation from three hard-coded expanded books; distinguish source-only validation from strict full-release validation.
- [ ] Establish pinned dependency installation and reproduce HTML/PDF builds from source. Existing generated output validation is not a clean rebuild.
- [ ] Merge reviewed migration into main; create verified baseline tag v1.3.0.
- [ ] Establish three pilot book branches from approved baseline/integration commit.
- [ ] Begin Numbers chapter expansion; then parallel pilot with Deuteronomy and Joshua.
- [ ] Test incremental private asset backup and restore for the first new book milestone.

No new manuscript progress is claimed in the migration documentation.
