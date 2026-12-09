# Fresh published-reader verification: 2 Samuel 5–8

The hosted environment has a Chromium launcher but its executable is absent. Read-only discovery found no usable installed browser or retained archive. No browser was launched, downloaded, retried or reached through an alternate route. The new range's `reader_runtime_accepted` and `milestone_complete` remain false until actual published evidence passes independent review.

## Existing tools and exact published inputs

Use the Mac's existing Google Chrome application and Node.js **24.x**. The runner checks both before starting. It does not install a browser or alter macOS security settings. The completion response and integration PR provide the actual full published-main SHA and a ready command that retrieves the exact committed runner and checks its SHA-256 before executing it.

The runner interface is:

```text
node run-macos-offline.mjs PUBLISHED_MAIN_SHA NEW_OUTPUT_DIRECTORY [EXISTING_GOOGLE_CHROME_EXECUTABLE]
```

The default existing executable is `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`. The output directory must not exist. Preserve previous run directories and use a new directory for any separately authorized later run. Do not retry or reroute a denied browser action.

Git and npm use the network during preparation. The runner clones the repository, verifies that the exact requested commit belongs to published main's history, checks out that commit, and creates a separate baseline checkout of `d7c1d5a0aedb266734b08cc573d65a3f47197a37`. It never rebuilds either checkout. It installs the committed locked Node dependencies outside both checkouts with lifecycle scripts and browser downloads disabled. Actual browser contexts use local `file://` files with networking disabled.

## Required evidence

The new checks compare all **275** registered source/rendered study texts. They verify both indexes, **8-of-24** study metadata, all **24 complete canonical 2 Samuel chapters / 695 verses**, four new study/KJV/index routes, actual **5 → 4 → 5** clicks, navigation **5 → 6 → 7 → 8**, no study 9, and both **1 Samuel 31 ↔ 2 Samuel 1** boundary clicks. Accepted 1–4 source and all earlier protected files remain intact. The illustrated-release count stays separately **117**.

Desktop is **1440×1000**, and mobile is **390×844**. Shared resource/error/layout checks cover all seven reader documents. All chart placements receive 130% geometry, focusability and programmatic right-edge checks; actual keyboard panning is tested separately on the selected 2 Samuel outline. Ordinary browser print-media chart dimensions are compared with the unchanged baseline. These are viewport and browser print-media checks; no physical-device, Safari, Firefox or PDF acceptance is implied.

The runner retains stdout and stderr for its nine named execution stages, all component reports, exact runtime-input identities, a complete published-file readback, protected-file identities, seven entire historical suffixes, and every actual screenshot. Internal Git inspection calls and archive creation are not separate logged execution stages. The normal successful path is expected to produce 63 PNGs; the actual returned inventory determines the review scope.

Original capture states and discrepancies must remain intact. The general root-desktop capture follows KJV chapter checks and may show chapter 24; it is not assumed to show the homepage. A modal screenshot shows only its visible portion, while complete chapter text is checked separately. Chart edge captures and keyboard panning have distinct purposes. Supplemental captures, if required, must use new filenames and separate review.

## Return and acceptance

Upload both files produced in the new output directory:

- `Bible-Study-Guide-2-Samuel-05-08-offline-evidence.tar.gz`
- `Bible-Study-Guide-2-Samuel-05-08-offline-evidence.tar.gz.sha256`

The original archive and reports remain private originals. Any public privacy derivatives must have a separate exact original/public identity map. A machine pass is provisional: separate reviewers must inspect every report and input and directly open every actual PNG. Only then may an acceptance-only publication set the new range's runtime and milestone gates true. Preserve the accepted earlier 1 Samuel and 2 Samuel milestones. **Stop before 2 Samuel 9**, and automatically provide the next prompt with actual checkpoints when the bounded task reaches its next handoff.
