## Why this acceptance is needed

PR #16 published the independently accepted 1 Samuel 29–31 studies and passed full published-file readback and fresh static verification. The only remaining reader gate was fresh browser execution and independent inspection of its evidence.

The owner has now supplied that fresh run. This PR preserves the results, records the actual independent acceptance, updates current continuity, and prepares the next bounded prompt. It changes no manuscript, Scripture, reader implementation, artwork, font or SVG.

## Actual tested reader and browser

| Item | Verified value |
|---|---|
| Tested published main | `f9ea625c76c51b108b8b6978c9229030e16f71b1` |
| Tested tree | `7d2baf911223e68ffcdfa6ad024218943c6ba1a2` |
| Original source acceptance | `7e6b224be5df5d497fd5a66873b3c7e275f02cac` |
| Execution operator | Owner-run macOS verification |
| Browser | Google Chrome **158.0.8127.109** |
| Platform | Darwin 27.2.0, arm64 |
| Viewports | **1440×1000** and **390×844** |
| Execution | Fresh local-file checkouts, networking disabled, no rebuild |
| Original archive | **16,389,338 bytes** |
| Archive SHA-256 | `370d9402e73edfc07793b121a1b1de0f96251510b1306c5979b78f050714b64c` |

The hosted browser remained unavailable. The successful run used the owner's existing Chrome and the exact reviewed published runner.

## Acceptance results

- **267/267** source/rendered study texts; every completed Samuel study → complete KJV chapter → chapter index route at both viewports; all **31 chapters / 810 verses**.
- Actual **28↔29** clicks, study navigation stopping at **31**, both indexes and accurate **267 working / 117 illustrated / 31 Samuel** metadata.
- **408 exact runtime inputs**, independently bound to the tested publication and distinguished from the earlier **707 static inputs**.
- **Seven documents**, **540 image placements**, five bundled font faces per document, no reported resource, browser, console or network errors, and no page overflow.
- **220 chart placements** per viewport with the shared **130%** dimensions, keyboard panning/right-edge checks and **220 ordinary print-media comparisons**.
- **All 53 original PNGs actually opened and independently inspected**: 22 Samuel/chart captures and 31 general-document captures. No blocking visual finding remains.

The provenance/machine reviewer completed **40 checks**; public-import review completed **17 checks**; final metadata/preservation review completed **28 checks**. The final review binds all **90 candidate changed paths**. Its exact 66,525-byte receipt is appended unchanged as the sole additional final path.

The original nine accepted editorial files remain exact. These continuation reviews do not repeat substantive manuscript review or reopen the accepted 25–28 milestone. Original execution reports retain their historical review-pending labels alongside the separate actual acceptance.

## Preserved captures and private paths

All 53 screenshots remain byte-for-byte original. No replacement or supplemental capture was generated. The records explicitly retain these actual states:

- The desktop root capture shows the complete Samuel chapter index; the mobile root capture shows navigation and the top of the cover.
- General Scripture-modal captures show Genesis 49; the separately named Samuel captures show chapters 29–31.
- Small mobile chart labels remain distinguishable. The right-panned views intentionally hide the left side.
- The mobile README image shows the initial horizontal code viewport; code panning was not claimed.
- Study 31's footer shows Chapter 30 and Chapter index controls, followed by the existing 2 Samuel overview, with no next chapter study.

The public evidence contains **69 semantic files: 66 exact originals and three separate privacy derivatives**. Only nine private Mac run-directory prefixes were replaced. Every original/public hash and substitution count is recorded. Original component hashes still bind original reports; the original archive and extracted files remain unchanged and separate from public Git.

## Preservation and scope

Of the **2,120** tested baseline files, **2,112** remain wholly unchanged. Seven documents preserve their complete old text as exact suffixes, and the previous current-status JSON is preserved separately and exactly. All **408 runtime** and **707 static** inputs remain unchanged. The owner evidence therefore carries forward to this metadata-only acceptance tree without another browser run or rebuild.

The guide remains **267 working studies**, including all **31 Samuel studies**, and separately **117 illustrated-release registrations**. The original 29–31 content remains **55 verses, 10,166 words and 24 questions**.

Teacher-series, planned artwork/charts/register entries, illustrated/PDF/release, deferred navigation, maps/Visual Bible, historical-source and private archive/restoration gates remain separate. No physical-device, Safari, Firefox or PDF verification is claimed.

## Published task and remaining publication verification

- Acceptance branch: `acceptance/1-samuel-29-31-owner-run`
- Preparation checkpoint: `0b4b90a950ffec39b65e781685bb08f81a02c203`
- Final published task head: `37751ebba003a19c4d7471ce78722174062b1a96`
- Final tree: `5af5f3d1157a9feef759e93046a7e6695fb7d48f`
- Same-tree local final head: `31433215177f9f0c657e076e8306590eb4de7e51`

Publication used verified expected heads and `force: false`. The actual final-main merge parents, full published-tree/file readback and final PR queue will be recorded after those operations. This section does not claim an unobserved merge.

[Accepted evidence](https://github.com/bentlema/bible-study-guide/blob/37751ebba003a19c4d7471ce78722174062b1a96/docs/qa/1-samuel-29-31/owner-run-acceptance/README.md) · [Current acceptance record](https://github.com/bentlema/bible-study-guide/blob/37751ebba003a19c4d7471ce78722174062b1a96/docs/qa/1-samuel-29-31/owner-run-acceptance/acceptance.json) · [Final independent review](https://github.com/bentlema/bible-study-guide/blob/37751ebba003a19c4d7471ce78722174062b1a96/docs/qa/1-samuel-29-31/owner-run-acceptance/final-acceptance-review.json) · [Chapter index](https://github.com/bentlema/bible-study-guide/blob/37751ebba003a19c4d7471ce78722174062b1a96/docs/CHAPTER-STUDIES.md#1-samuel).

`reader_runtime_accepted: true`; `milestone_complete: true`.

**Pause before 2 Samuel 1.** The next prompt assigns **2 Samuel 1–4 only, stopping before 2 Samuel 5**. No 2 Samuel manuscript was begun in this acceptance task.


## Actual final post-merge acceptance — December 8, 2026

**PR #17 is merged. Fresh published-reader acceptance of 1 Samuel 29–31 is complete. There are no remaining blockers for this reader milestone, and no 2 Samuel manuscript was begun.**

| Item | Actual final value |
|---|---|
| Final main / merge commit | `f1a723ff4bd0ed6caa1121b223064d4b63d90931` |
| Full published tree | `5af5f3d1157a9feef759e93046a7e6695fb7d48f` |
| First parent / owner-tested published reader | `f9ea625c76c51b108b8b6978c9229030e16f71b1` |
| Second parent / final acceptance task head | `37751ebba003a19c4d7471ce78722174062b1a96` |
| Acceptance branch | `acceptance/1-samuel-29-31-owner-run` |
| Original integration head, preserved | `e96bdb865ca50e3e9443f2a47a148e6651ffe945` |
| Accepted original source, preserved | `7e6b224be5df5d497fd5a66873b3c7e275f02cac` |
| PR queue | **All PRs 1–17 merged; no open PRs** |
| Final inventory | **38 branches; 58 advertised refs; all 8 current registered worktrees clean** |

### Actual full published-file verification

Separate reviewer `/root/runtime_inventory` completed **23/23** published-task checks and **15/15** final-main checks, with no findings. The actual live API commits, fetched Git commits and fresh detached task/main checkouts agree with the expected ordered parents and the reviewed tree.

The complete API tree is untruncated: **2,353 entries, comprising 2,228 file blobs and 125 subtrees**. Every published task file was read and checked by mode, byte length, SHA-256, recomputed Git blob and actual Git object bytes against that complete tree and the final candidate. Every actual final-main file was then read in full: **323,570,535 bytes**, all equal to the independently audited task. Full tree/API/raw-object verification is explicitly reused because the merge has the identical tree.

The final main preserves all **408 actual runtime inputs**, **707 prior static inputs**, **nine accepted editorial files**, **53 original screenshots**, exact review receipts, **2,112 earlier whole files**, seven complete historical suffixes and the previous reader-status snapshot. The only addition after the independently reviewed 90-path candidate was the exact 66,525-byte final review receipt, Git blob `e09b5a8d682049fb3718b5dcb67e23d796121017`.

This is actual final-main readback and evidence carry-forward, **not another browser execution or a repeat of accepted source/static review**. The fresh browser execution remains the owner's Google Chrome 158.0.8127.109 run against published `f9ea625c76c51b108b8b6978c9229030e16f71b1`, at 1440×1000 and 390×844, without rebuilding and with browser networking disabled. Its exact reader inputs are unchanged on final main.

All earlier advertised refs remain: only main/HEAD advanced, while the acceptance branch and PR #17 head ref were added. No force was used. Historical navigation/Visual Bible branches retain their separate unaccepted status. No retained historical directory was repaired or pruned.

### Preserved independent acceptance and boundaries

All 267 study texts, 31 Samuel routes, 810 canonical verses, 28↔29 boundary, stop at 31, metadata/resources/errors/layout, 130% charts, horizontal panning and ordinary print dimensions passed. All 53 actual screenshots were independently opened, with original capture states and nonblocking observations retained. Original machine pending labels remain historical evidence alongside the separate current acceptance.

`reader_runtime_accepted: true`; `milestone_complete: true`.

The current guide remains **267 working studies**, including **31 Samuel studies**, with separately **117 illustrated-release registrations**. The prior 25–28 acceptance stays complete. No physical-device, Safari, Firefox or PDF test is claimed; teacher-series, planned paintings/charts/register entries, illustrated/PDF/release, deferred navigation, map/Visual Bible, historical-source and private-archive gates remain separate.

[Published chapter index](https://github.com/bentlema/bible-study-guide/blob/f1a723ff4bd0ed6caa1121b223064d4b63d90931/docs/CHAPTER-STUDIES.md#1-samuel) · [Root offline reader](https://github.com/bentlema/bible-study-guide/blob/f1a723ff4bd0ed6caa1121b223064d4b63d90931/index.html) · [Accepted evidence](https://github.com/bentlema/bible-study-guide/blob/f1a723ff4bd0ed6caa1121b223064d4b63d90931/docs/qa/1-samuel-29-31/owner-run-acceptance/README.md) · [Next bounded assignment](https://github.com/bentlema/bible-study-guide/blob/f1a723ff4bd0ed6caa1121b223064d4b63d90931/docs/handoffs/Bible-Study-Guide-After-1-Samuel-29-31-Acceptance.txt).

The actual offline chapter-index target is `index.html#1-samuel-chapter-index`.

**Pause before 2 Samuel 1.** The next ready prompt assigns **2 Samuel 1–4 only, stopping before 2 Samuel 5**.

### Exact post-publication receipts

These reports were generated after publication. They are not falsely described as files inside the already merged commit. Their exact identities and complete combined summary are retained here; the full detailed reports are provided in the separate final verification archive.

- `published-task-readback.json`: 1969027 bytes; SHA-256 `d0b45234f841f7fd068a6f40b637fc6c6ea274ac5929f8b197f4b1c03514efb9`.
- `published-task-api-commit.json`: 1202 bytes; SHA-256 `26a82ed944deda2c1fbdbdf09f4523f3397afd86938fed64ef7981d9e1626ad5`.
- `published-task-api-tree.json`: 635388 bytes; SHA-256 `1ae420722d8e29676d5786190d6b00fe97ee61e0d98b97bb2c568b9a87508bf8`.
- `final-main-readback.json`: 1570850 bytes; SHA-256 `144089fb8e85b3910f942bad2b2b65519ce8a52914686549ba887d35b200948c`.
- `final-main-summary.json`: 2616 bytes; SHA-256 `6df47474233f28661c6f38516c6ba41ab58741347e1c7c2c4c171980471a5605`.
- `final-ref-preservation.json`: 807 bytes; SHA-256 `5a90b83961ef71f6eda0093100298e26ea966f39cf75b0e527930811e432bc13`.
- `final-worktrees.json`: 900 bytes; SHA-256 `9fe12c2b795e897a913e1b249cf5cdfc66409be667ff138e424615443a3a2700`.

<details>
<summary>Complete actual final publication summary</summary>

```json
{
  "schema": 1,
  "status": "PASS_INDEPENDENT_FINAL_MAIN_READBACK",
  "reviewer": "/root/runtime_inventory",
  "reviewed_utc": "2026-12-09T04:26:47+00:00",
  "final_main": "f1a723ff4bd0ed6caa1121b223064d4b63d90931",
  "final_tree": "5af5f3d1157a9feef759e93046a7e6695fb7d48f",
  "ordered_parents": [
    "f9ea625c76c51b108b8b6978c9229030e16f71b1",
    "37751ebba003a19c4d7471ce78722174062b1a96"
  ],
  "published_task_head": "37751ebba003a19c4d7471ce78722174062b1a96",
  "published_task_branch": "acceptance/1-samuel-29-31-owner-run",
  "owner_tested_reader_head": "f9ea625c76c51b108b8b6978c9229030e16f71b1",
  "owner_tested_reader_tree": "7d2baf911223e68ffcdfa6ad024218943c6ba1a2",
  "accepted_source": "7e6b224be5df5d497fd5a66873b3c7e275f02cac",
  "checks": 15,
  "passed": 15,
  "blocking_findings": 0,
  "published_files_fully_read": 2228,
  "published_file_bytes": 323570535,
  "runtime_inputs_exact": 408,
  "static_inputs_exact": 707,
  "accepted_editorial_files_exact": 9,
  "original_screenshots_carried_forward_exact": 53,
  "reader_runtime_accepted": true,
  "milestone_complete": true,
  "chapter_index": "index.html#1-samuel-chapter-index",
  "working_studies": 267,
  "samuel_studies": 31,
  "samuel_chapters": 31,
  "samuel_verses": 810,
  "illustrated_release_studies": 117,
  "fresh_detached_main_checkout": "/workspace/scratch/03284f3d8b99/published-main",
  "rebuilt": false,
  "browser_executed_in_this_readback": false,
  "old_source_or_static_acceptance_repeated": false,
  "tree_object_verification_reused": "Exact same tree and every actual file as independently audited published task; full API/tree/raw-object audit retained in published-task-readback.json.",
  "findings": [],
  "final_clean_states": {
    "published_main": {
      "head": "f1a723ff4bd0ed6caa1121b223064d4b63d90931",
      "tree": "5af5f3d1157a9feef759e93046a7e6695fb7d48f",
      "status": ""
    },
    "published_task": {
      "head": "37751ebba003a19c4d7471ce78722174062b1a96",
      "tree": "5af5f3d1157a9feef759e93046a7e6695fb7d48f",
      "status": ""
    },
    "local_candidate": {
      "head": "31433215177f9f0c657e076e8306590eb4de7e51",
      "tree": "5af5f3d1157a9feef759e93046a7e6695fb7d48f",
      "status": ""
    }
  },
  "scope_limit": "PR status and final all-ref/open-PR inventory are separately checked by coordinator; this report independently establishes actual main and content identities.",
  "detailed_report": {
    "path": "/workspace/scratch/03284f3d8b99/final-main-readback.json",
    "bytes": 1570850,
    "sha256": "144089fb8e85b3910f942bad2b2b65519ce8a52914686549ba887d35b200948c"
  },
  "coordinator_inventory": {
    "merged_pr": 17,
    "all_prs_1_through_17_merged": true,
    "open_prs": [],
    "branches": 38,
    "advertised_refs": 58,
    "prior_ref_preservation": {
      "observed_utc": "2026-12-09T04:26:19.312958+00:00",
      "initial_count": 56,
      "final_count": 58,
      "changed_prior_refs": [
        {
          "ref": "HEAD",
          "before": "f9ea625c76c51b108b8b6978c9229030e16f71b1",
          "after": "f1a723ff4bd0ed6caa1121b223064d4b63d90931"
        },
        {
          "ref": "refs/heads/main",
          "before": "f9ea625c76c51b108b8b6978c9229030e16f71b1",
          "after": "f1a723ff4bd0ed6caa1121b223064d4b63d90931"
        }
      ],
      "added_refs": [
        {
          "ref": "refs/heads/acceptance/1-samuel-29-31-owner-run",
          "sha": "37751ebba003a19c4d7471ce78722174062b1a96"
        },
        {
          "ref": "refs/pull/17/head",
          "sha": "37751ebba003a19c4d7471ce78722174062b1a96"
        }
      ],
      "removed_prior_refs": [],
      "all_other_prior_advertised_refs_unchanged": true,
      "force_used": false
    },
    "all_eight_registered_worktrees_clean": true,
    "no_2_samuel_manuscript_started": true,
    "runtime_acceptance_remaining_blockers": []
  },
  "external_post_publication_receipts": [
    {
      "file": "published-task-readback.json",
      "bytes": 1969027,
      "sha256": "d0b45234f841f7fd068a6f40b637fc6c6ea274ac5929f8b197f4b1c03514efb9"
    },
    {
      "file": "published-task-api-commit.json",
      "bytes": 1202,
      "sha256": "26a82ed944deda2c1fbdbdf09f4523f3397afd86938fed64ef7981d9e1626ad5"
    },
    {
      "file": "published-task-api-tree.json",
      "bytes": 635388,
      "sha256": "1ae420722d8e29676d5786190d6b00fe97ee61e0d98b97bb2c568b9a87508bf8"
    },
    {
      "file": "final-main-readback.json",
      "bytes": 1570850,
      "sha256": "144089fb8e85b3910f942bad2b2b65519ce8a52914686549ba887d35b200948c"
    },
    {
      "file": "final-main-summary.json",
      "bytes": 2616,
      "sha256": "6df47474233f28661c6f38516c6ba41ab58741347e1c7c2c4c171980471a5605"
    },
    {
      "file": "final-ref-preservation.json",
      "bytes": 807,
      "sha256": "5a90b83961ef71f6eda0093100298e26ea966f39cf75b0e527930811e432bc13"
    },
    {
      "file": "final-worktrees.json",
      "bytes": 900,
      "sha256": "9fe12c2b795e897a913e1b249cf5cdfc66409be667ff138e424615443a3a2700"
    }
  ]
}
```

</details>

