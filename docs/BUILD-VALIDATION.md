# Build and validation checkpoints

This record distinguishes checks of the preserved 1.3.0 outputs from a new build.
The historical release result in `source/data/validation-report.json` remains
unchanged until a separately recorded full-release validation is performed.

## Commands

From the repository root, with Node.js installed:

```bash
node source/scripts/validate.mjs --source
node --test source/scripts/tests/validate-source.test.mjs
node source/scripts/validate.mjs --release --report-dir /tmp/bible-study-release-check
```

`--source` checks the complete tracked reading edition and all existing editorial
structure. It permits only these generated PDFs to be absent at the release root:

- `Bible-Study-Guide.pdf`
- `Genesis-Study.pdf`
- `Exodus-Study.pdf`
- `Leviticus-Study.pdf`
- `Leviticus-Visual-Atlas.pdf`
- `KJV-Prophecy-Passages.pdf`

Missing HTML, images, fonts, scripts and other local links still fail. An
unregistered PDF, or a familiar PDF basename in another directory, still fails.
Present required PDFs must be regular files with a PDF header. The header check
does not establish valid pagination or rendering.

`--release` is also the default when neither mode is specified. It requires all
six PDFs explicitly, even when no HTML links point to them. Source success always
reports `release_ready: false`. Even a release structural pass requires separate
PDF layout and visual review before delivery.

Source validation writes `validation-source-report.json`; release validation
writes `validation-report.json`. Both also write the chapter-coverage JSON/CSV.
By default these outputs go to `source/data`. Use `--report-dir DIRECTORY` to
keep exploratory results separate. Integration probes copy the source into a
temporary directory and never remove or modify working source/assets.

## Checkpoint 1 — source validation, 2026-12-04

Starting commit: `ebdb812542381b80903bcc4705ad4b0ae5e6ad1e`, on
`migration/v1.3.0`. PR #1 was inspected and remained draft, open and unmerged;
the checkout had no pre-existing changes.

Verified results with the accompanying validator/tests:

| Check | Result |
|---|---|
| Source validation | PASS; six expected generated PDFs omitted |
| Strict release probe | FAIL as expected; every PDF independently required |
| Integration probes | 10 passed, 0 failed |
| Scripture references | 10,807 checked; same category counts as the historical baseline |
| Survey/ledger | 66 books; 1,189 chapters |
| Expanded chapter reading maps | Genesis 50 / 1,533 verses; Exodus 40 / 1,213; Leviticus 27 / 859 |
| Opening paintings | 183 present; expected full-guide and standalone placements retained |
| HTML/CSS references | 607 local file links; 3,575 fragment links; 5 CSS URLs |
| PCE SHA-256 | `ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5` |
| Historical release report and coverage ledgers | Unchanged |

The independent review found no blocking issue in the mode boundary or tests.
This checkpoint changes validator/development commands and documentation. It
does not rebuild HTML/PDF, change manuscripts, alter finished assets, add book
progress, or produce new private dependencies.

## Remaining coordinator work

Generalize assembly and validation through common expanded-book configuration;
verify the established three-book baseline. Then establish reproducible dependency
installation and perform fresh HTML/PDF builds with environment and layout
evidence. Before packaging in any workspace with private caches, tighten
`package_release.py`: its current recursive inclusion does not independently
exclude every private/cache directory in the preservation policy. No packaging
was run in this checkpoint.
