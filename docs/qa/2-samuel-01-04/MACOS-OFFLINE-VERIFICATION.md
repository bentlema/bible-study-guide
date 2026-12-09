# Fresh published-reader verification: 2 Samuel 1–4

Use the exact actual published main SHA and ready command in the integration PR's final post-merge record or completion response. The command downloads this committed runner, verifies its SHA-256, and invokes it with that immutable commit. It creates a new Desktop evidence directory and preserves prior runs.

Runner SHA-256: `739817ba0f104f1b2a5fa2b869444fd2c861ec01e03a21c9ab6dac219d1ade54`. Baseline: `f1a723ff4bd0ed6caa1121b223064d4b63d90931`.

Requirements: existing Google Chrome at `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`, Node.js 24.x, Git and npm. An optional third runner argument can select another existing Google Chrome application executable. The runner does not install a browser, change Gatekeeper or other security settings, or rebuild either checkout.

Preparation uses Git and locked npm package downloads. All browser contexts use local `file://` documents with networking disabled. Test dimensions are 1440×1000 and 390×844; they are viewport emulation, not physical-device testing. Print verification measures ordinary browser print-media chart dimensions, not PDFs or printed pages.

The four component checks cover all 271 source/rendered texts, each new study → complete KJV chapter → index route, all 24 canonical 2 Samuel chapters, both Samuel book-boundary clicks, next-study clicks through chapter 4, absence of study 5, accurate partial-book and 117-study illustrated metadata, seven document resources/errors/layout, all existing chart scales/panning and baseline print dimensions. Screenshots include all four new study openings and KJV dialogs, chapter index, final footer, both sides of the Samuel boundary, outline initial/right views and general document views. Actual capture contents must be inspected; filenames alone do not establish what is visible.

The runner retains component stdout/stderr, actual browser version/platform, tested Git head/tree/parents, complete file identities, runtime input bindings, original PNG hashes, and its final summary even when a component fails. It does not retry a failed or denied browser action. A failed run's evidence must remain unchanged.

Return these two files in ordinary chat attachments (drag them into the chat or use the attachment control):

- `Bible-Study-Guide-2-Samuel-01-04-offline-evidence.tar.gz`
- `Bible-Study-Guide-2-Samuel-01-04-offline-evidence.tar.gz.sha256`

Independent acceptance requires checking archive integrity, actual tested input identities, every report, every actual screenshot and any discrepancy. Preserve original reports/private paths in the private evidence location; any public privacy derivatives need exact original/public mappings. Do not overwrite an original capture to resolve a discrepancy. Keep `reader_runtime_accepted` and `milestone_complete` false until the fresh evidence passes.

Stop before 2 Samuel 5. After acceptance publication/readback, automatically supply the next bounded chapter prompt with actual checkpoints and preservation requirements.
