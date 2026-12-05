# Edition 1.3.0 baseline and integration provenance

Recorded: 2026-12-04, America/Boise. [PR #1](https://github.com/bentlema/bible-study-guide/pull/1)
is merged. The original imported edition, frozen rebuild source, retained
distribution archive and integration commit have separate identities.

## Published source references

| Purpose | Published reference | Exact source commit | Git tree |
|---|---|---|---|
| Original edition 1.3.0 source import | [`v1.3.0`](https://github.com/bentlema/bible-study-guide/releases/tag/v1.3.0) | `56433c805834a151bf970dae9e9d2596bd91df5a` | `2354dd27733e15665f6b92ea9aa97f5f5ad5deb3` |
| Exact source of the frozen rebuild | [`v1.3.0-rebuild-2026-12-04`](https://github.com/bentlema/bible-study-guide/releases/tag/v1.3.0-rebuild-2026-12-04) | `9de1d979154857b741279bcd55511ee9fa8fd272` | `63f3c0ab5059e343cef918657a97d353f464edd7` |
| Migration integrated into `main` | [PR #1 merge](https://github.com/bentlema/bible-study-guide/commit/2d580dc1f0c2f819d7e196d1d40e283d6363155e) | `2d580dc1f0c2f819d7e196d1d40e283d6363155e` | `fa68f7314cfdda13d723013be5b2b8ed0a0110d2` |

Both tags are **lightweight Git tags**: the remote ref object type is `commit`,
and its SHA is the source commit shown above. There is no separate annotated-tag
object or tag signature. GitHub's official release interface created the tags
and the accompanying provenance records; their descriptions and this document
retain the archive associations. The GitHub release IDs are `469955051` for the
original and `469955735` for the rebuild. Both are published, with no attached
distribution binaries. Remote ref endpoints and `git ls-remote --tags` were
independently checked after publication.

Keep these targets fixed. A later correction or rebuild needs a distinct
reference and artifact identity. Do not move a historical tag to the current
branch head or replace a lightweight tag with an annotated object after
publication. This is a project preservation rule; no claim of GitHub-enforced
immutable-release settings or tag protection is made.

## Original imported edition

- Historical archive: `Bible-Study-Guide-1.3.0.zip`.
- Historical archive SHA-256:
  `59e7742a85f0833c99f989701f0ffe42b07fe55a282491de859178ec646357d3`.
- Imported tree: 577 original release source/asset files plus three repository
  control files, 580 tracked files in total.
- Historical PDFs and archive/checksum files are retained separately from Git.

[MIGRATION-VERIFICATION.md](MIGRATION-VERIFICATION.md) records the independent
source-tree reconstruction and the checks of the original complete edition.
Those historical results and the owner's verified private preservation snapshot
remain unchanged. No historical archive was retrieved or rebuilt in this
integration milestone.

## Frozen rebuild distribution

- Archive: `Bible-Study-Guide-1.3.0-rebuild-2026-12-04.zip`.
- Archive SHA-256:
  `279b4829b4152bf74f20f9888222ae44b87b1e2f3d4498a8cfd4e3493097728d`.
- Size: 292,022,482 bytes; 628 members.
- Payload: 620 indexed source files at `9de1d97`, six rendered PDFs, provenance
  and checksum manifests. Staged validation refreshes the release report inside
  the payload; its provenance records that operation.
- Saved archive reference: `libfile_47c32e662c588191abd0e7e527d99c9a`.

The [package verification](qa/package-2026-12-04.json) and
[artifact delivery record](qa/artifact-delivery-2026-12-04.json) agree on the
source commit/tree, archive hash and size. They retain the six PDF identities
and saved references. [BUILD-VALIDATION.md](BUILD-VALIDATION.md), checkpoints
3–5, records installation, HTML/PDF/offline checks, the actual archive's
extraction and checksum verification, and observed byte-for-byte repeatability.

GitHub's automatically generated **Source code (zip)** and **Source code
(tar.gz)** downloads represent a tagged Git tree. They omit the separately
rendered PDFs and generated distribution manifests. The archive checksums above
apply only to their named retained distribution files, not to GitHub's automatic
source downloads.

The rebuild archive remains frozen at `9de1d97`. Later verification, delivery,
handoff and integration documents are subsequent history; they were not
retroactively inserted into it. A Git tag does not reproduce a PDF toolchain or
establish a new archive checksum.

## Integration review and preservation

The task began at published head `fc485cb97771868731d108150aee085178c0468a`.
PR #1 was open/draft and had no newer work. The coordinator and separate
implementation and provenance reviewers found no concrete merge blocker.
GitHub reported `main` unprotected, no repository rulesets, no requested
reviewers/reviews/review threads, no commit statuses/check runs, and no push or
pull-request workflow runs for that head. No required review or CI gate was
bypassed. These are automated review findings, not a human GitHub approval.

After the review summary was recorded in the PR, it was marked ready and merged
with an expected-head check. The merge retains both parents:

- `7e3ff89bea71abc5f227aa39898169e9be7b6197` — prior `main`.
- `fc485cb97771868731d108150aee085178c0468a` — reviewed migration head.

The merge tree exactly equals the reviewed migration tree. Import → rebuilt
source → reviewed head → integration merge ancestry is intact. All 580 original
paths remain present; 564 retain their original bytes and modes. The 16
intentional original-path changes concern instructions, README/index/CSS and
build tooling. Original manuscripts, original source data and reviews, artwork,
cover, SVGs, fonts/notices and source credits remain unchanged.

The immutable KJV corpus remains Windows-1252 with SHA-256
`ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5`
and Git blob `6d599524ddd617893056b37e66894ac87430d06d`.

Fresh source validation passed 10,807 reference strings, all 117 expanded
chapters / 3,605 mapped and initially reviewed verses, 183 opening paintings,
609 local file links, 3,576 fragments and five CSS URLs. All 13 packaging
boundary tests passed again. All seven current HTML hashes and four recorded
reading-asset hashes match the completed offline report; the six PDF identities
agree across render, machine-check and delivery records. This supports reuse
of the completed rebuild evidence without rerendering or repackaging.

The machine-readable record is
[qa/integration-2026-12-04.json](qa/integration-2026-12-04.json). New work in this
checkpoint is limited to integration, published references and documentation.
Full teacher comparisons, further editorial review, exhaustive PDF visual
review, Firefox/Safari checks and a first new private-asset backup/restore test
remain outside its completion claim.

## Pilot base and next bounded milestone

The recorded migration integration base is `2d580dc1f0c2f819d7e196d1d40e283d6363155e`.
The coordinator documentation checkpoint follows it on `main`. At pilot launch,
inspect live state and record the actual starting descendant that includes the
handoffs and pilot checking support. Do not reset newer work to this historical
base.

[PILOT-READINESS.md](PILOT-READINESS.md) and the three book handoffs bound the
first work to Numbers 1–4, Deuteronomy 1–4 and Joshua 1–4. The next coordinator
milestone supplies explicit range validation and establishes the three isolated
branches/worktrees and worker ownership. Partial books remain outside
`edition-config.json`; the current full-edition validator alone does not check
their drafts. No pilot manuscript, new artwork or worker execution is claimed
by this integration record.
