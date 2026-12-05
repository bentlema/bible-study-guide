# Explicit chapter-range validation

The pilot validator checks an assigned draft without registering an incomplete
book in the edition. Read [PILOT-READINESS.md](PILOT-READINESS.md) and the assigned
book handoff first. The established `validate.mjs --source` command still checks
only the integrated edition; its PASS says nothing about an unregistered draft.

## Commands and result scope

Run from the assigned worktree after creating its manuscript and data fragments:

```bash
node source/scripts/validate-pilot.mjs --book Numbers --chapters 1-4 --report-dir /tmp/bsg-numbers-pilot
node source/scripts/validate-pilot.mjs --book Deuteronomy --chapters 1-4 --report-dir /tmp/bsg-deuteronomy-pilot
node source/scripts/validate-pilot.mjs --book Joshua --chapters 1-4 --report-dir /tmp/bsg-joshua-pilot
```

Use the command for your assigned book. `--root DIRECTORY` selects another
checkout or a disposable fixture; otherwise the script uses its repository.
Omitting `--report-dir` writes JSON to stdout without creating a report file.
Report directories must resolve outside both the selected input repository and
the validator checkout. Keep temporary
reports outside Git, then commit the relevant verification summary and input
identities with the milestone. Historical reports and coverage ledgers are not
outputs of this command.

Exit status 0 means the selected structural contract passed; 1 means validation
failed; 2 means command-line usage or report-location selection is invalid.
The report identifies the selected range and checked inputs. It always labels
the result `pilot-draft`, with `complete_book: false` and `release_ready: false`.
The first three ranges contain 188, 161 and 83 verses respectively.
For Numbers 1–4 the report filename is `pilot-numbers-1-4.json`.

No manuscript files are supplied by the readiness milestone. Running the command
on an untouched pilot branch must fail for missing assigned material. Synthetic
test fixtures establish validator behavior only; they are not chapter drafts,
verse reviews, or evidence of source reading.

## Manuscripts and reading maps

For the first Numbers range, the exact manuscript paths are
`source/numbers-chapters/01.md` through `04.md`; substitute the other book slug
as assigned. Titles use `# Numbers 1: <chapter title>` and the corresponding
chapter number. The audit's `chapter_title` must match the title suffix.
Alternate numeric names such as `1.md` cannot stand in for `01.md`.

Follow the existing Leviticus chapter example: include a Reading map,
Exposition, Prophecy and Messianic connections, Cross-references, Study questions
and Source notes. Populate each section with actual work. Section presence is
a structural check, not a measurement of explanatory quality.

Use one fully named, contiguous verse range per reading-map table row or bullet.
For example, `Numbers 1:1–4` is valid syntax. A map for chapter 1 must account for
Numbers 1:1 through 1:54 exactly once, across as many meaningful rows as needed.
Do not combine comma-separated or semicolon-separated ranges inside one map
cell. The shared Scripture resolver deduplicates compound expressions; rejecting
compound coverage cells makes an accidental within-cell overlap visible.
Ordinary cross-references may use the resolver's supported compound syntax.

An explicit reference's canonical bounds are checked. Human review still must
identify ambiguous or implicit citations and determine whether a reference
actually supports the surrounding statement.

## Audit and passage fragments

`source/data/<slug>-audit-01-04.json` contains exactly four chapter objects.
Each has:

- Integer `chapter` and nonempty `chapter_title` matching its manuscript.
- `reviewed_verses`: an explicit array of individual, fully named references,
  such as `"Numbers 1:1"`. Include every verse of that chapter exactly once.
- `passages`: an array of classified findings. An empty array requires a
  reasoned `no_new_prediction_note`.
- Nonempty `source_ids` referring to records in this range's research fragment.
- `teacher_sources`: reviewed research IDs or recorded source URLs; an empty
  array is valid when teacher comparisons remain pending.
- `teacher_source_scope`: an honest description of the material actually
  compared and the remaining gaps.

Each passage requires `book`, `reference`, `kind`, `focus`, `explanation`,
`cross_references` (array), `status` and `confidence`. Its primary reference must
stay inside its assigned audit chapter. Cross-references may point elsewhere
in the canonical Bible. If `source_ids` is supplied, each ID must resolve.

`source/data/prophecy-<slug>-01-04.json` is a separate array of proposed register
entries, using the same passage fields and an in-range primary reference.
New canonical `P####` IDs belong to the coordinator. Use the handoff's recorded
existing IDs when discussing refinements; do not silently add duplicates.
Optional `proposal_id` values are unique local IDs, never `P####` IDs. Optional
`existing_entry_ids` is an array checked against the preserved register. Do not
put a canonical `id` field on a proposal.
An empty proposal array is acceptable when every audit explains it with
`no_new_prediction_note` or `no_new_register_proposal_note`.

## Reviewed sources

`source/data/research-<slug>-01-04.json` contains actual reviewed sources.
Every record needs a unique stable `id`, `title`, `used_for`, a `url` or `path`,
and `source_metadata` describing review date, medium, exact reviewed range and
limitations. Preserve applicable `author` information and exact locators for
quotations or teacher attributions. Suggested disjoint prefixes are
`NUM-01-04-`, `DEU-01-04-` and `JOS-01-04-`.

The exact metadata keys and types are:

| Key | Required value |
|---|---|
| `source_metadata.reviewed` | Actual review date as a real `YYYY-MM-DD` string |
| `source_metadata.medium` | Nonempty string identifying the medium actually reviewed |
| `source_metadata.range_read` | Nonempty string identifying the reviewed scope; for the KJV, a resolvable Scripture range including all assigned verses |
| `source_metadata.limitations` | Nonempty string or nonempty array of nonempty strings |
| `source_metadata.locators` | Nonempty string array for teacher sources, quotations, or specific attributions; page, section, or timestamp details |

Use `[source:NUM-01-04-KJV]` in Markdown to reference a record ID; the conventional
`[NUM-01-04-KJV]` form is also recognized. Unknown recognized IDs fail. The audit's
`source_ids` is always required; passage and artwork `source_ids` is optional but
checked when present. Diagram `source_ids` is required. Source URLs are checked
for HTTP(S) syntax, not fetched. Raw private source paths identify provenance;
this validation does not retrieve or preserve them.

The primary Scripture record must identify `source/data/TEXT-PCE.txt`,
Windows-1252 encoding and SHA-256
`ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5`.
Put these in the top-level `path`, `encoding` and `sha256` fields of that record.
The validator checks the original bytes and the derived canonical data before
using the existing Scripture resolver. A record's shape cannot prove that
anyone actually read a source.

Record unavailable teacher material as pending access or review in the audit
scope and handoff. Original Scripture-grounded drafting does not require
inventing a reviewed Breaker or Missler record. Catalog discovery, caption
review and audiovisual review remain distinct.

## Artwork and diagram plans

`source/data/artwork-plan-<slug>-01-04.json` is an object with `style` copied
exactly from the global artwork plan and an `artworks` array. Supply one entry
per assigned chapter with `id`, `book`, integer `chapter`, `title`, `scene`,
`biblical_basis`, `filename`, `kind: "chapter"`, `prompt`, and actual `status`.
Master filenames are `<slug>-01.png` through `04.png`; eventual reader assets
are `assets/paintings/<slug>-01.jpg` through `04.jpg`. Do not alter the global
artwork registry or create false image-review PASS records to validate a plan.

Use `status: "planned"` for the first visual-plan milestone. Planned images
need not exist. Generated or reviewed status requires additional asset and
review evidence; it cannot be established by filling in a plan.

The later `generated` painting status requires the actual reader JPEG,
`asset_sha256`, and `generation_provenance` with `tool`, real `date`,
`master_reference` and `master_sha256`. A `reviewed` painting additionally needs
`artwork-validation-<slug>-01-04.json`: `status: "PASS"`, `reviewer`, real
`reviewed` date, `scope` and an `artworks` evidence array. Each reviewed image's
entry identifies `id`, `path`, `sha256`, `findings` and `resolution`. Findings and
resolution are nonempty strings or nonempty arrays of nonempty strings.
These fields record declared work; the draft validator cannot perform a visual
inspection or verify that private masters have independent backup copies.

`source/data/visuals-<slug>-01-04.json` contains a `visuals` array; an empty
array is valid when no additional diagram is useful. Each proposed diagram
needs a safe book-prefixed SVG basename, title, caption, Scripture basis,
chapter placements, type, limitations, source IDs and actual status. Record
the exact SVG path in the book handoff before creating the asset.
Use `scripture_basis` and `limits` as nonempty string arrays, and
`chapter_placements` as a nonempty array of unique assigned chapter integers.
Later generated diagrams require the file, its `sha256` and a nonempty
`provenance` string; reviewed diagrams also require a `review` object with
`reviewer`, `reviewed`, `scope`, `findings` and `resolution`.

A structural PASS never certifies visual accuracy. Painting generation and
inspection, independent editorial review, teacher comparisons, offline chapter
rendering, and private-master backup/restore remain separately recorded work.

## Edition isolation and verification

The normal builder excludes `research-<canonical-slug>-NN-NN.json` and
`prophecy-<canonical-slug>-NN-NN.json` when that book is not registered in
`edition-config.json`. Existing survey segments and registered-book fragments
retain their previous behavior. This prevents unfinished pilot proposals from
entering the global sources or passage register during a rebuild. It does not
permit workers to edit shared generated output or register partial books.

Run the relevant tests from the repository root:

```bash
node --test source/scripts/tests/validate-pilot.test.mjs
node --test source/scripts/tests/build-pilot-isolation.test.mjs
node --test source/scripts/tests/validate-source.test.mjs
node source/scripts/validate.mjs --source --report-dir /tmp/bsg-existing-edition
```

The pilot tests use disposable synthetic structural fixtures. Build isolation
uses the installed locked Marked dependency and a disposable copy of the real
edition. Neither test suite adds placeholder chapter manuscripts to production.
Exact executed results, review findings and preservation evidence belong in the
new checkpoint record; earlier release reports remain historical evidence.
