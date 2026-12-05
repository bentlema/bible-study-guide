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
