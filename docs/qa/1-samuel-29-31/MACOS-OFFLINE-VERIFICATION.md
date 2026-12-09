# Optional macOS verification of the published 1 Samuel 29–31 reader

This runner uses your **existing Google Chrome application** to test the exact published guide from local files at **1440 × 1000** and **390 × 844**. It creates fresh checkouts of the supplied published commit and the preceding main checkpoint, then runs the committed verification scripts without rebuilding either checkout.

The current hosted task has no working local browser executable and cannot execute the browser installed on your Mac directly. This new-range runner requires separate code review; **it has not been executed on macOS or accepted as runtime evidence**. Installing `playwright-cli` or `playwright-mcp` does not by itself connect that Mac process to this conversation. The runner uses the repository’s pinned Playwright package directly.

## Requirements

- macOS with an already installed Google Chrome application.
- Git, **Node.js 24.x**, and npm available in Terminal. The runner records the actual versions; the project records npm 11.19.1.
- The actual **40-character published main commit SHA** supplied at this milestone’s publication. Do not substitute an unmerged candidate or an earlier checkpoint.
- A new output directory with room for two source checkouts, pinned dependencies and evidence. Existing directories are never overwritten or cleaned up.

The runner copies the published `source/package.json` and `source/package-lock.json` into a separate runtime folder and uses `npm ci --ignore-scripts --no-audit --no-fund` with `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1`. Git/package preparation uses the network. The actual browser tests use `file://` pages in fresh offline browser contexts.

No browser is downloaded, no Homebrew Chromium installation is required, and no Gatekeeper or other macOS security setting is changed. Google Chrome’s sandbox is enabled for these macOS launches. The tests use fresh temporary browser profiles rather than your existing signed-in profile.

## Run from Terminal after publication

Replace the placeholder below with the published SHA given in the completion response. Use the exact committed runner from that SHA.

```bash
BSG_CHECKPOINT='PASTE_THE_ACTUAL_40_CHARACTER_PUBLISHED_MAIN_SHA'
BSG_RUNNER_DIR="$(mktemp -d)"
curl --fail --location \
  "https://raw.githubusercontent.com/bentlema/bible-study-guide/$BSG_CHECKPOINT/docs/qa/1-samuel-29-31/run-macos-offline.mjs" \
  --output "$BSG_RUNNER_DIR/run-macos-offline.mjs"
node "$BSG_RUNNER_DIR/run-macos-offline.mjs" \
  "$BSG_CHECKPOINT" \
  "$HOME/Desktop/BSG-1-Samuel-29-31-QA"
```

The default executable is `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`. If your existing Chrome is elsewhere, pass its actual executable path as the optional final argument. Do not install an alternative browser or change security settings in response to a denied launch.

If the Desktop output directory already exists, choose a different new directory. The runner stops on an unmet prerequisite or failed check and preserves its logs; it does not retry a denied browser action.

## What it checks

- The requested commit is reachable from live `main`; the fresh published checkout matches that exact commit and full Git tree.
- All **267 chapter studies** match their rendered source text under the recorded normalization.
- Contents → 1 Samuel → every completed study 1–31 → its complete KJV chapter → chapter index at both viewports; the 28/29 boundary and study stop at 31; all **31 KJV chapters / 810 verses**.
- The Markdown and HTML chapter indexes and the manifest, book, reading-plan, runtime and visible count metadata distinguish **31 studies**, **31 canonical chapters**, **267 working studies** and **117 illustrated-release studies**.
- Seven local HTML documents, their images and bundled fonts, browser errors, network attempts and page geometry.
- Shared 130% SVG sizing, keyboard panning, right-edge captures and print-media dimensions compared with the clean preceding main checkout.
- Exact Git blobs and SHA-256 digests for runtime inputs and every final file; protected starting files, seven complete historical suffixes and unchanged Scripture bytes.

Reports distinguish the script author from the **owner-run macOS verification** operator, and keep independent evidence/screenshot review pending. The runner records the actual **Google Chrome** application identity, fresh browser protocol product/version, operating system, viewports, commit/tree, script hashes, input hashes and screenshots. It does not reuse the preceding milestone’s Chromium version or runtime result.

## Return the evidence for independent review

At the end, Terminal prints the result and the archive location:

```text
BSG-1-Samuel-29-31-QA/
  Bible-Study-Guide-1-Samuel-29-31-offline-evidence.tar.gz
  Bible-Study-Guide-1-Samuel-29-31-offline-evidence.tar.gz.sha256
```

Upload those **two files** in this conversation. A successful run reports `MACHINE_CHECKS_PASSED_REVIEW_PENDING`. That status is deliberate: the reports and every actual screenshot still require separate inspection before the published-reader gate can be accepted. An unsuccessful run’s evidence can also be uploaded to diagnose the specific blocker.

Keep all original captures and reports. If a capture shows a discrepancy, any later supplemental capture must use a separate file and retain the original observation. In particular, preserve PR #11’s original discrepancy/supplement and PR #12’s mobile-cover wording correction; neither is rewritten by this run.

These tests do not establish physical-device, Safari, Firefox or PDF verification. Print checks concern browser print-media dimensions. This Mac check compares fresh published Git files with the starting main; it cannot verify inaccessible hosted worktrees or private archive copies. Those preservation scopes remain separate.
