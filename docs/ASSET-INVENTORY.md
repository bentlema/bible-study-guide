# Asset preservation and storage policy

## Tracked baseline

The verified 1.3.0 source import contains 577 original release source/asset files (131,537,594 bytes), plus AGENTS.md, .gitignore and .gitattributes. Includes 183 chapter/book opening JPEGs, cover art, 100 original SVGs, local font assets/license, seven root HTML documents, reader JS/CSS, the immutable PCE corpus, Markdown manuscripts, JSON/CSV records and 12 build/validation scripts. See source/ASSET-CREDITS.md, source/data/artwork-plan.json and the source data records for details. Finished local reading assets stay with the release.

## Private supplementary archive

The historical seven-part private archive is approximately 2.39 GB and restores 4,781 original paths (3.59 GB logical bytes). The user reported both archive and full restored-directory verification passed. Retain all original ZIP parts, restore script, README, manifest and SHA256SUMS file in a private backup location plus a separate copy. The archive includes raw third-party research and full working transcripts, supplied source PDFs, original PNG image masters/variants, historical release outputs, QA renderings, logs and installed dependency copies. It excludes credentials and top-level hidden workspace directories. It is an immutable baseline, not an automatically updating backup. Do not commit the archive, raw notes, or full transcript texts to this public repository. The owner controls access to the private backup; a new chat cannot read the owner's Mac directly through GitHub.

For each future checkpoint create an incremental private asset bundle with original relative paths, SHA-256, byte sizes, source URL/title or generation provenance, scope and permissions. Preserve original generated art, untracked figures, full research caches, any private supplied materials and useful diagnostic artifacts. Verify and restore-test bundles, store at least two independent copies, and record a non-sensitive bundle ID/checksum and the associated Git commit in the book handoff. Do not place personal paths, raw private source text, credentials or private access links in Git. No new private archival service has been configured; the owner's verified backup and authorized file transfers are the current mechanism. If an asset cannot be durably backed up, mark the milestone as not fully preserved.

## Research use and release output

Owner decision, 2026-12-04: continue public repository development. Consult third-party material to inform the guide's original interpretation and opinions; cite every direct quotation and specific teacher attribution with the reviewed source and appropriate locator. Retain accurate provenance, Scripture source notes and font/license notices. The earlier blanket publication-rights review and recommendation to prefer private repository access are superseded.

Citation identifies the source; reproduction must still fit applicable permissions or legal exceptions. Use limited quotations appropriate to the commentary; do not bundle full private notes, transcripts, supplied PDFs or other non-redistributable source copies. Address any concrete reuse question at the affected passage or asset. General reference: [U.S. Copyright Office fair-use guidance](https://www.copyright.gov/fair-use/) explains that quotation/research uses are evaluated in context, without a universal permitted word count. This policy does not claim a legal certification of every asset.

The original six PDFs and ZIP are in the private snapshot, not Git. Full release packages should be verified and retained separately; the Git baseline alone does not constitute a complete offline PDF distribution. Use versioned release packages for distributable deliverables and private storage for supplemental working material. Never regenerate paintings merely to rebuild HTML or PDF.

## Preservation at a chat boundary

The repository holds the source/reading assets and durable context; the supplementary archive holds the additional working assets. Keep both. The six prior-chat screenshots have been reconciled into [CONTINUITY-PLAN.md](CONTINUITY-PLAN.md), without claiming to reconstruct the full earlier conversation. Existing screenshots remain attachments; the committed text makes their project decisions available without requiring a later worker to see those images.

Before handing off, push the completed source/documentation checkpoint, preserve any new non-Git dependencies, record the tested commit and private bundle ID/checksum, and give the next task its specific handoff. The verified 1.3.0 archive remains unchanged. No backup automation or newly captured asset bundle is implied by a documentation update.

## Incremental pilot bundles — 2026-12-05

The four distinct bundles below each have **one retained private copy saved and its exact version restored**, with the **second independent durable copy pending** and **`fully_preserved: false`**. The three source results are carried forward from their published evidence; they were not retrieved or modified in the Numbers visual milestone. The new visual save/restore was actually performed and independently checked. Public Git, working copies, caches and temporary restores do not supply the second private backup. No independent second destination was available.

| Bundle ID | Published filename | Bytes | SHA-256 | Associated book checkpoint |
|---|---|---:|---|---|
| BSG-NUM-01-04-SOURCES-2026-12-04 | `Bible-Study-Guide-Numbers-01-04-private-sources-2026-12-04.zip` | 229,048 | `ef61d8613bc533b0af965241a5efe023aef90e3d15cb2128a02e0e9a6809825d` | `5b49a18f680658a2082c7ce98318732f427e5160` |
| BSG-DEU-01-04-SOURCES-2026-12-05 | `Bible-Study-Guide-Deuteronomy-01-04-private-sources-2026-12-05.zip` | 249,361 | `7cb5a0f9ddea30deecaff990ac7dd3851ff602dca2ea5f27b163c179d7547bce` | `811a67ea0af78399434df9b20944bf410816e4c7` |
| BSG-JOS-01-04-SOURCES-2026-12-05 | `Bible-Study-Guide-Joshua-01-04-private-sources-2026-12-05.zip` | 541,470 | `00f9e300b0e344696482fc8bded8b3b7f736fda6023bdfd54908cdf6c0fb82d8` | `ac5e0f417804639c94a287b6aad365c18f0657b8` |
| BSG-NUM-01-04-VISUALS-2026-12-05 | `Bible-Study-Guide-Numbers-01-04-private-visuals-2026-12-05.zip` | 34,376,963 | `9daadfbc871da67908cd960d5e19ff46a08b6dd88ed26f6c90a5fdde937fb274` | `26bc82b0fc09135e85557f21bd5e6f650559f686` |

The new Numbers visual bundle preserves four selected and four superseded original PNGs, four prior JPEG candidates, exact eight-call generation prompts/receipts, independent visual review/diagnostic evidence, two actual SVG renders and production/ownership provenance. Every payload records original relative paths, byte sizes and SHA-256. Actual verification passed ZIP identity/CRC and **38 members**, **35 payload files totaling 35,032,781 bytes**, **37 checksum entries**, and all **38 extracted members** from the exact retained backing file/version. Its non-sensitive identity is associated with the published Numbers visual commit above; private retention IDs and access links remain outside Git.

Retrieve an earlier bundle by its exact published filename/inventory only when needed. When an authorized independent private destination becomes available, copy the exact existing ZIP bytes, restore-verify them and append separate evidence without rewriting the immutable bundle. Do not replace an older source bundle with the visual bundle or regenerate original masters. See [current visual evidence](qa/numbers-visuals-2026-12-05.json) and [the Numbers handoff](handoffs/04-numbers.md) for the detailed actual scope and remaining gaps.
