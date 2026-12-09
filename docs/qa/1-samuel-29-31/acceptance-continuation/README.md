# 1 Samuel 29–31: remaining published-reader acceptance

Status: **awaiting fresh owner-run Chrome evidence and independent review**. Source acceptance, publication, full published-file readback and fresh published static verification are already complete under [PR #16's final post-merge record](https://github.com/bentlema/bible-study-guide/pull/16). Earlier pending-publication wording is retained as historical evidence, not an unresolved requirement.

## Actual published reader to test

- Main: `f9ea625c76c51b108b8b6978c9229030e16f71b1`
- Tree: `7d2baf911223e68ffcdfa6ad024218943c6ba1a2`
- Integration branch: `integration/1-samuel-29-31`
- Integration task head: `e96bdb865ca50e3e9443f2a47a148e6651ffe945`
- Accepted source: `7e6b224be5df5d497fd5a66873b3c7e275f02cac`
- PR #16 is merged. The initial live inspection found all PRs 1–16 merged, no open PRs, 37 branches and 56 advertised refs.

This continuation uses a separate `acceptance/1-samuel-29-31-owner-run` branch for evidence and additive handoff text. It keeps main fixed while the owner runs the reviewed command. A later checkpoint or merge must record its actual identities separately.

## Completed checks and preservation

The fresh environment inventory found the installed Chromium launcher cannot execute its missing `/usr/lib/chromium/chromium` target; the version probe exited 127. The inspected standard locations and Playwright-reported paths established no usable browser engine. No browser download, installation, denied-action retry or remote-browser routing occurred. [Actual inventory and limitations](current-runtime-inventory.json).

A separate reviewer read the full runner and four component harnesses, checked their identities against the already published review, and found no blocking issue. This is code review, not browser execution. [Actual review](runner-review.json).

The eleven retained original PR #16 post-merge receipts are preserved under [pr16-postmerge](pr16-postmerge/), with their recorded byte lengths and hashes checked against the final PR record. The original final summary's entire JSON content matches the embedded public record. [Receipt identities](pr16-receipt-preservation.json) · [PR #16 body snapshot](pr16-final-record.md) · [PR metadata](pr16-metadata.json).

Those existing results establish 267/267 source/rendered study texts, 31 Samuel studies, 31 complete KJV chapters / 810 verses, 707 static inputs, seven documents and 308 resources. The illustrated-release registration remains 117. Their preservation does not claim a repeated static run or a new substantive manuscript review.

## Run the already published runner on macOS

Prerequisites are Node.js 24.x, npm, Git and the existing Google Chrome application. The setup uses the network for Git and pinned npm dependencies; the browser tests use local files with networking disabled and never rebuild the published checkout.

```bash
(
  set -e
  BSG_CHECKPOINT='f9ea625c76c51b108b8b6978c9229030e16f71b1'
  BSG_RUNNER_DIR="$(mktemp -d)"
  curl --fail --location \
    "https://raw.githubusercontent.com/bentlema/bible-study-guide/$BSG_CHECKPOINT/docs/qa/1-samuel-29-31/run-macos-offline.mjs" \
    --output "$BSG_RUNNER_DIR/run-macos-offline.mjs"
  node "$BSG_RUNNER_DIR/run-macos-offline.mjs" \
    "$BSG_CHECKPOINT" \
    "$HOME/Desktop/BSG-1-Samuel-29-31-QA-$(date +%Y%m%d-%H%M%S)" \
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
)
```

Follow the [published Mac instructions](../MACOS-OFFLINE-VERIFICATION.md). Upload `Bible-Study-Guide-1-Samuel-29-31-offline-evidence.tar.gz` and `Bible-Study-Guide-1-Samuel-29-31-offline-evidence.tar.gz.sha256` from the newly created Desktop folder. If execution fails, preserve and return the available failure evidence; do not silently replace it or retry a denied action through another route.

## Remaining acceptance

The intended viewports are desktop 1440×1000 and mobile 390×844. The runner covers all completed Samuel study → complete KJV chapter → chapter index routes, 28↔29, the stop at study 31, all 267 source/rendered texts, metadata, resources, browser errors, layout, 130% charts, panning and ordinary print-media dimensions.

Actual fresh browser sessions in this continuation: **0**. Actual screenshots produced or independently inspected: **0**. Actual browser/version/viewports: **none**. A prepared runner and the earlier 25–28 run do not satisfy this gate.

Independent review must inspect provenance, exact input identities, every machine report and every actual screenshot. Preserve original discrepancies and use separate files for supplements. A machine pass remains `MACHINE_CHECKS_PASSED_REVIEW_PENDING` until that review completes.

`reader_runtime_accepted: false`; `milestone_complete: false`.

## Preservation and stop

The accepted nine editorial files, complete Samuel book handoff, immutable KJV text, original review evidence, previous screenshots, artwork, fonts, SVGs and shared implementation remain unchanged. Prior 25–28 acceptance remains complete. The project's KJV, young-earth/no-gap, dispensational, pretribulational and premillennial framework remains intact.

Painting/chart production, proposed register entries, teacher-series comparisons, illustrated/PDF/release, deferred navigation, maps/Visual Bible, historical source findings and private archive/restoration gates remain separate. No physical-device, Safari, Firefox or PDF verification is claimed.

**Pause before 2 Samuel 1.** Once actual 29–31 runtime and independent evidence acceptance pass, provide the next ready-to-paste prompt for **2 Samuel 1–4 only, stopping before 2 Samuel 5**, without starting those manuscripts in this task.
