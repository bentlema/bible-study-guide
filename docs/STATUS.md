# Project status

Last updated: 2026-12-05 (America/Boise). **Deuteronomy 1–4 now has four paintings and one deterministic SVG independently inspected and accepted**, published at `13771f2371a65e302b4430899739d676a854b6c8`. Numbers retains its accepted four paintings and two SVGs at `26bc82b0fc09135e85557f21bd5e6f650559f686`. The next separately bounded assignment is **Joshua 1–4 visual production and independent visual review**. All 432 assigned verses retain historical review totals of 13 resolved / ten deferred / zero blocking; all three selected-source comparisons remain unchanged. Each of five distinct private bundles has one saved/restored durable copy and a pending second independent copy. Edition 1.3.0 and the frozen rebuild are unchanged. See [current visual evidence](qa/deuteronomy-visuals-2026-12-05.json) and [the coordinator handoff](handoffs/00-coordination.md).

| Scope | Survey | Expanded chapters | Initial verse review | Further review |
|---|---|---:|---|---|
| Genesis | Complete | 50/50 | 1,533/1,533 verses | 50 claim reviews; 34/34 Breaker available-caption comparisons; full Missler and audiovisual comparison pending |
| Exodus | Complete | 40/40 | 1,213/1,213 verses | Independent review record present; full Breaker/Missler comparison pending |
| Leviticus | Complete | 27/27 | 859/859 verses | Independent review record present; selected sources checked; full Breaker/Missler comparison pending |
| Numbers | Complete | 4/36 drafted on pilot branch | 188/188 assigned verses, chapters 1–4 | Independent editorial review and initial selected-source comparison complete; four paintings and two diagrams independently accepted; 6 deferred findings, fuller source access and independent-copy gaps remain; [handoff](handoffs/04-numbers.md) |
| Deuteronomy | Complete | 4/34 drafted on pilot branch | 161/161 assigned verses, chapters 1–4 | Independent editorial review and initial selected-source comparison complete; four paintings and one diagram independently accepted; 2 deferred findings, fuller source access and independent-copy gaps remain; [handoff](handoffs/05-deuteronomy.md) |
| Joshua | Complete | 4/24 drafted on pilot branch | 83/83 assigned verses, chapters 1–4 | Independent review and initial selected-source comparison complete; 2 deferred findings, fuller source access and second durable copy pending; [handoff](handoffs/06-joshua.md) |
| Remaining 60 books | Complete | 0 | Pending | See the canonical list in source/PROJECT-PLAN.md |

Integrated edition totals remain 66/66 surveys, 117 expanded chapters, 183 opening paintings and 1,313 canonical passage-register entries. The isolated pilot branches contain 12 draft chapters (129 chapters with manuscripts across all branches; 1,060 not yet drafted), 432 initially audited verses, and the twelve painting/four diagram plans. Four Numbers paintings and both Numbers diagrams have now been produced and independently inspected; the other eight paintings and two diagrams remain plans. No pilot chapter, proposed register entry or produced pilot asset is registered in the reading edition. Initial audits and historical independent reviews retain their original authorship. No human theological certification is claimed.

## Migration and production checklist

- [x] Git repository connected; initial AGENTS.md committed.
- [x] Private preservation snapshot created; user reports archive and restored-directory verification passed (4,781 paths).
- [x] Import 577 release files plus three Git control files, byte-equivalent Git tree verified.
- [x] Rerun existing full-release structural validation against recovered 1.3.0 ZIP: PASS.
- [x] Durable context, workflow, decisions, asset policy, migration verification and pilot handoffs recorded.
- [x] Preserve the six-screenshot operating plan, explicit coordinator handoff and reusable six-field book handoff template.
- [x] Record the owner's source-use decision: continue public development, consult third-party work for original synthesis, and cite direct quotations. The earlier blanket visibility/publication-rights prerequisite is superseded.
- [x] Distinguish source-only validation from strict full-release validation; 10 isolated regression probes passed, with 10,807 references and all existing artwork checked. See [BUILD-VALIDATION.md](BUILD-VALIDATION.md).
- [x] Generalize shared assembly and validation through `edition-config.json`; preserve baseline coverage and output, with 18 regression tests passing and independent review completed.
- [x] Rebuild all seven HTML documents from source using the available runtime; retain all source/assets and correct the welcome section's omitted Leviticus scope/link.
- [x] Establish locked clean dependency installation, preserve finished assets during normal builds, rebuild HTML, and verify all seven documents offline at desktop/mobile sizes. See [BUILD-DEPENDENCIES.md](BUILD-DEPENDENCIES.md) and [BUILD-VALIDATION.md](BUILD-VALIDATION.md).
- [x] Render all six PDFs and verify complete-page machine checks, representative visual layout, embedded fonts and portable links; final offline browser check passed again.
- [x] Implement shared-inventory packaging, independent private/cache exclusions and explicit rebuild provenance; all 13 packaging boundary probes passed.
- [x] Produce and preserve a checked rebuild package from a clean published source checkpoint; verify the extracted archive and all checksums, repeatable real packaging and relocated offline interaction.
- [x] Complete migration review and merge PR #1 into main at `2d580dc1f0c2f819d7e196d1d40e283d6363155e`; publish separate original/rebuild tags and record [baseline provenance](BASELINE-PROVENANCE.md).
- [x] Record bounded chapters 1–4 scopes, exact ownership proposals and acceptance criteria for the three pilots; [readiness requirements](PILOT-READINESS.md) remain distinct from started work.
- [x] Supply range-scoped pilot validation with meaningful success/failure checks and isolate unfinished research/prophecy fragments from normal edition assembly. See [PILOT-VALIDATION.md](PILOT-VALIDATION.md).
- [x] Establish/publish all three isolated pilot branches/worktrees from reviewed tooling merge `954519ecdcd92d25eb2121eedff5fa07a17d6e98`; record actual worker/start/path acknowledgments.
- [x] Assign actual workers and bounded first-draft handoffs for Numbers (canonical priority), Deuteronomy and Joshua, chapters 1–4 each.
- [x] Publish the first manuscript/audit/source-record/register-proposal/visual-plan checkpoint on each isolated pilot branch: 12 chapters, 432 verses, three exact-range PASS results.
- [x] Complete and publish independent editorial reviews and scoped corrections under [PILOT-REVIEW.md](PILOT-REVIEW.md), with all ten deferred questions and their next actions retained.
- [x] Publish the bounded [Numbers 1–4 official source access and initial comparison](PILOT-TEACHER-COMPARISON.md), preserving all six deferred findings and actual access limitations.
- [x] Save the first incremental private research bundle and verify restoration of the same saved version.
- [ ] Make and restore-verify a second independent durable copy; the Numbers source checkpoint is not fully preserved.
- [x] Publish and verify the separately bounded Deuteronomy 1–4 initial source comparison, preserving both deferred findings and historical review.
- [x] Save and restore-verify the exact new Deuteronomy private source bundle.
- [ ] Make and restore-verify a second independent durable Deuteronomy copy; Numbers also retains its separate second-copy gap.
- [x] Publish and verify the separately bounded Joshua 1–4 initial source comparison, preserving both findings and historical review.
- [x] Save and exact-version restore-verify the new Joshua private source bundle.
- [ ] Make and restore-verify its second independent durable copy; Numbers and Deuteronomy retain the same separate gaps.
- [x] Produce four Numbers 1–4 paintings and two deterministic SVGs; obtain separate actual visual inspection and acceptance.
- [x] Final Numbers visual publication/validation/preservation results: `26bc82b0fc09135e85557f21bd5e6f650559f686`; **PASS: 188 expected/mapped/audited verses, 534 reference strings, 21 checked input identities and zero issues**; exit 0 from the explicit Numbers 1–4 command, raw report SHA-256 `84d6ba3b65a3bad95a64e82297e12e9d832aaa443451c6b7ec67afc3ff9bf378`; **one retained private copy saved and its exact backing file/version restored and verified**; **34,376,963 bytes**, SHA-256 `9daadfbc871da67908cd960d5e19ff46a08b6dd88ed26f6c90a5fdde937fb274`; **38 ZIP members**, **35 payload files / 35,032,781 bytes**, **37 checksum entries**, and all 38 extracted members verified.
- [ ] Make and restore-verify a second independent durable copy of the new private visual bundle; all three earlier source bundles retain their separate second-copy gaps.
- [ ] Begin **Deuteronomy 1–4 visual production and independent visual review** in a later session, unless newly supplied authorized missing teacher evidence takes canonical priority.

Current coordinator documentation records the verified Numbers, Deuteronomy and Joshua source checkpoints below; migration PR #1 and tooling PR #2 remain historical merged work. Existing independent-review evidence remains complete-with-open-findings. The historical Numbers source comparison is limited to selected captions and one written article/static illustration; it is not human theological approval, audiovisual review or an integrated edition. Source researchers and the separate evidence reviewer completed their recorded assignments; no background execution is implied. Earlier dependency/browser/PDF/archive evidence is reused because the registered edition and implementation did not change.

The source-validation checkpoint was published as `b03ff5aea21c500b63c047a7ac7f7f81b249ad3f`. The subsequent shared-refactor checkpoint retains the historical release report and adds generic per-book reporting. The current strict release check includes all six PDFs and passes 10,807 references, all 117 existing expanded chapters, 183 paintings, 609 file links, 3,576 fragments and five CSS asset links. Its `release_ready` flag concerns structural checks; visual and editorial scope are recorded separately. See [BUILD-VALIDATION.md](BUILD-VALIDATION.md) for exact environment, commands and evidence.

Checkpoint 3 resumed from `16aff04adba6a7f643363555a854c72c94b54d12`; all 18 source tests and all seven offline browser documents passed. The six reading HTML documents, manuscripts, existing source records and finished visual/font assets remain unchanged. Only the README output and screen-only long-code containment changed in the reader delivery.

Checkpoint 3 was published as `dc84cacb4d627c796457eebfbeb0f58d0f42c40d`. Checkpoint 4 adds shared six-volume rendering, strict local-resource/link handling, print table wrapping and PDF/package verification tools. All 27 Python tests and the existing 18 Node source probes passed. The final PDFs contain 2,597 pages and all 5,943 expected source headings. All-page machine checks and visual inspection of 40 selected pages found no blocking issue; two nominal margin warnings were visually checked and did not clip text. The final seven-document offline run passed. No claim is made that every PDF page was visually read, that remote links were fetched, or that outstanding teacher comparisons are complete.

Checkpoint 4 was published as `9de1d979154857b741279bcd55511ee9fa8fd272`. The completed rebuild archive identifies that clean source commit/tree. It contains 628 files; all 627 payload checksums passed before and after extraction, strict validation and relocated browser checks. A second real ZIP was byte-identical. Archive SHA-256: `279b4829b4152bf74f20f9888222ae44b87b1e2f3d4498a8cfd4e3493097728d`. See [package evidence](qa/package-2026-12-04.json) and [delivery references](qa/artifact-delivery-2026-12-04.json). Subsequent documentation records the archive's verification and delivery; it does not change the frozen source snapshot inside the ZIP.

## Integration checkpoint and next scope

PR #1 merged reviewed head `fc485cb97771868731d108150aee085178c0468a` with an
expected-head check, retaining its history. The merge tree is identical to that
reviewed head. Main was unprotected with no required reviews or CI gates;
coordinator and independent automated implementation/provenance reviews found
no concrete blocker. Fresh source validation and all 13 packaging tests passed.
Existing PDF/offline/archive evidence was reused after checking matching input
hashes and consistent artifact identities. See [integration evidence](qa/integration-2026-12-04.json).

Published lightweight tags: `v1.3.0` → `56433c8` (original import) and
`v1.3.0-rebuild-2026-12-04` → `9de1d97` (frozen rebuild source). Their source
downloads differ from the retained full distribution archives. Original
manuscripts, source data/reviews, artwork, diagrams, fonts/notices and KJV bytes
remain unchanged; no teacher comparison was advanced by this milestone.

The explicit pilot validator now checks assigned manuscripts, reading maps,
audits, source identities, passage references and visual-plan fragments. Its
PASS remains a draft structural result, never complete-book or release approval.
Existing full-edition validation and all 18 source regression tests passed; the
builder retained byte-identical output with all three pilot fragment pairs.
See [pilot tooling evidence](qa/pilot-tooling-2026-12-04.json).

Tooling PR #2 merged at `954519ecdcd92d25eb2121eedff5fa07a17d6e98`, and its
tree exactly matches reviewed source `2234e00ec48c9dd77e051ad3bc826fce22748272`.
All three pilot branches were created from that main descendant. Their assigned
workers verified clean local/remote starts, exact canonical counts and expected
missing-draft failures. See [launch evidence](qa/pilot-launch-2026-12-04.json)
and the book handoffs for actual ownership and paths.

## Historical first-draft checkpoints

| Book | Published branch | Published draft checkpoint | Verses |
|---|---|---|---:|
| Numbers | `book/04-numbers` | [`2517f233748c87eeb9a2ca908419875eb5d269bb`](https://github.com/bentlema/bible-study-guide/commit/2517f233748c87eeb9a2ca908419875eb5d269bb) | 188 |
| Deuteronomy | `book/05-deuteronomy` | [`ea8c3065a2d0a72ff936414ea97db2086a57c382`](https://github.com/bentlema/bible-study-guide/commit/ea8c3065a2d0a72ff936414ea97db2086a57c382) | 161 |
| Joshua | `book/06-joshua` | [`5cc7db974e84d3ef628826316a72977967e1aba5`](https://github.com/bentlema/bible-study-guide/commit/5cc7db974e84d3ef628826316a72977967e1aba5) | 83 |

All three report `complete_book: false` and `release_ready: false`. The combined
work contains 72 classified initial-audit findings, 11 local reviewed-source
records and 17 register proposals. Existing IDs remain unchanged. No unreviewed
teacher source is attributed. Exact input hashes, publication trees, source
scope and preserved-work checks are in [first-draft evidence](qa/pilot-drafts-2026-12-04.json).

## Published independent reviews

| Book | Published branch | Published reviewed checkpoint | Resolved / deferred |
|---|---|---|---:|
| Numbers | `book/04-numbers` | [`7a2c94b1e6a283eee390b2faea5bc377c37c6baf`](https://github.com/bentlema/bible-study-guide/commit/7a2c94b1e6a283eee390b2faea5bc377c37c6baf) | 5 / 6 |
| Deuteronomy | `book/05-deuteronomy` | [`c7b2d8335dc837dfba27bc617a2217b57e1feb24`](https://github.com/bentlema/bible-study-guide/commit/c7b2d8335dc837dfba27bc617a2217b57e1feb24) | 4 / 2 |
| Joshua | `book/06-joshua` | [`c1fb0bbf03ac0bc816afce50332bc98be47ef970`](https://github.com/bentlema/bible-study-guide/commit/c1fb0bbf03ac0bc816afce50332bc98be47ef970) | 4 / 2 |

All three assigned independent agent reviews are complete with explicitly open findings. The reviewers read every assigned KJV verse, all four manuscripts per book and their actual cited supporting passages; inspected audits, source records, register proposals and visual plans; and recorded exact pre-correction input identities. Thirteen of 23 findings were resolved. Ten questions remain deferred, including major finding **NUM-REV-006**, the 22,300 family subtotal versus the stated 22,000 total. No blocking finding was recorded. This does not claim human theological approval or resolution of every question.

Fresh explicit range validation passed after the final corrections: Numbers **188 verses / 531 reference strings**, Deuteronomy **161 / 430**, and Joshua **83 / 398**, all with zero issues. The validator does not inspect the additional editorial review JSON and retains its generic independent-review pending label; actual review status is documented separately. All 42 final checked-input hashes match the published trees.

See [review evidence](qa/pilot-review-2026-12-04.json), the three book handoffs and the preserved [review contract](PILOT-REVIEW.md). Main contains publication snapshots; reviewed manuscript/data source remains on the book branches. Canonical IDs, partial-book isolation, immutable KJV, finished assets, shared generated output and the frozen rebuild are unchanged.

## Published Numbers initial source-comparison checkpoint

Numbers `book/04-numbers` now publishes [`5b49a18f680658a2082c7ce98318732f427e5160`](https://github.com/bentlema/bible-study-guide/commit/5b49a18f680658a2082c7ce98318732f427e5160), tree `87c40432245201ad49fa50b8bd960e690d24af88`. The actual remote commit, parent and tree were fetched and verified; the separate Numbers worktree is clean. This is **initial-comparison-with-open-findings**, with two content sources and seven metadata/access-only inventory entries. Read [coordinator evidence](qa/numbers-teacher-comparison-2026-12-04.json) and the [book comparison record](https://github.com/bentlema/bible-study-guide/blob/5b49a18f680658a2082c7ce98318732f427e5160/source/data/comparison-numbers-01-04.json); the historical independent review remains unchanged.

The selected Breaker English captions cover **11:41–14:57** of *The 7 Priesthoods in the Bible*, with no audio/video review. The Missler comparison covers *The Wilderness Wanderings*, “The Camp of Israel,” actual HTML text paragraphs **1–5** and the selected `bigcamp_400x369.jpg` static image. Five comparisons address the Aaronic/Levitical distinction, a caption-qualified aside, inferred camp geometry, banner/citation limits and exact totals. Missler’s own assumptions and inference are explicitly retained. No complete chapter, commentary session or series comparison is claimed; Missler Sessions 1–2 and handbook contents remain inaccessible through the attempted routes.

All six deferred Numbers findings remain open, including major NUM-REV-006. Every manuscript byte before `## Source notes` is unchanged. The four source notes, audit comparison metadata and two appended research records accurately describe the limited new work. Fresh explicit Numbers validation passed **188 verses / 534 reference strings / zero issues**; a separate named evidence reviewer accepted the comparison record and preservation limits. The validator does not validate the comparison JSON or certify interpretation.

Private bundle `BSG-NUM-01-04-SOURCES-2026-12-04` is 229,048 bytes, SHA-256 `ef61d8613bc533b0af965241a5efe023aef90e3d15cb2128a02e0e9a6809825d`. One retained private copy was saved and its same version restored successfully: all 37 archive members and 34 payload files (584,897 bytes) were verified. A second independent durable copy remains pending; **`fully_preserved: false`**. Temporary local/restored copies and public Git do not satisfy that requirement.

At the Numbers checkpoint, the next assignment was **Deuteronomy 1–4 official teacher-source access and initial comparison**, following [PILOT-TEACHER-COMPARISON.md](PILOT-TEACHER-COMPARISON.md). Numbers retains priority for a targeted follow-up if an authorized missing source becomes available first, and its second-copy preservation gap remains actionable. Do not repeat unchanged failed access searches without a new route. Joshua, later chapters, visual production, offline rendering, full-book integration and release work remain separate. That session stopped at the published Numbers access/comparison checkpoint; the later checkpoints below govern continuation.

## Published Deuteronomy initial source-comparison checkpoint

Deuteronomy `book/05-deuteronomy` publishes [`811a67ea0af78399434df9b20944bf410816e4c7`](https://github.com/bentlema/bible-study-guide/commit/811a67ea0af78399434df9b20944bf410816e4c7), tree `bc45eb8b213f49c52eb84c3cb443036bb5422fc9`. The actual remote commit, parent and tree were fetched and verified. Read [coordinator evidence](qa/deuteronomy-teacher-comparison-2026-12-05.json) and the [book comparison record](https://github.com/bentlema/bible-study-guide/blob/811a67ea0af78399434df9b20944bf410816e4c7/source/data/comparison-deuteronomy-01-04.json). This is **initial-comparison-with-open-findings**: ten inventory entries, **three reviewed teaching-content sources**, **seven discovery/access-only entries**, and **six comparisons**.

Actual scope: Robert Breaker's *Established Covenant with Israel LIVESTREAM on Uptime Community Church Youtube Channel*, five English caption entries beginning **27:58, 28:14, 28:30, 28:45 and 29:01** (next entry 29:19); Chuck Missler's official written adaptations *Deuteronomy: The Value of Trust*, article-body **p46–49**, and *Deuteronomy: The Source of Our Confidence*, **p50–56**. Caption timestamps are entry starts; utterance endpoints were not verified. No audio/video, source image, complete chapter/session/series comparison or actual chapter 3 teaching review is claimed. Missler Sessions 1–2 and handbook contents remain unaccessed; official access/catalog pages were inspected.

The six comparisons retain the distinction between scouting and refusal, exact wilderness intervals, the qualified Esau/supplies explanation, narrated hardening versus further inference, covenant mercy, and Daniel-based eschatological synthesis. Both **DEU-REV-005** and **DEU-REV-006** remain minor/deferred. No evidence-supported exposition correction was needed. All manuscript bytes before Source notes and the historical independent review remain unchanged. The four source notes, later audit metadata, three appended research records and new comparison evidence record are the only source-maintenance changes apart from the handoff.

Fresh explicit Deuteronomy validation passed **161 verses / 429 reference strings / zero issues**, with 14 exact checked-input identities. Separate source/evidence/preservation review by `/root/continuity_audit` passed with the explicitly documented independent-copy gap. The validator does not load the new comparison record or certify interpretation. Actual vidIQ use was **three searches and one caption retrieval**, four receipts explicitly reporting five credits each (**20 observed total**); no budget or remaining balance is inferred.

Private bundle **BSG-DEU-01-04-SOURCES-2026-12-05**: **249,361 bytes**, SHA-256 **`7cb5a0f9ddea30deecaff990ac7dd3851ff602dca2ea5f27b163c179d7547bce`**. One retained private copy was saved, then its exact backing file/version restored. All **43 ZIP members**, **40 payload files / 778,635 bytes**, and **42 checksum-list entries** verified. A second independent durable copy remains pending: **`fully_preserved: false`**. The separate Numbers bundle retains the same one-copy gap; temporary files and public Git do not satisfy either second-copy requirement.

At the Deuteronomy checkpoint, Joshua 1–4 source access and initial comparison was the next separate assignment; that session stopped without beginning it. The later Joshua checkpoint below completes that bounded assignment and records the new next action. Newly supplied authorized earlier-book evidence still takes canonical priority for a targeted follow-up; do not repeat unchanged failed access routes without a new route.

## Published Joshua initial source-comparison checkpoint

Joshua `book/06-joshua` publishes [ac5e0f417804639c94a287b6aad365c18f0657b8](https://github.com/bentlema/bible-study-guide/commit/ac5e0f417804639c94a287b6aad365c18f0657b8), parent `c1fb0bbf03ac0bc816afce50332bc98be47ef970`, tree `06c83273ace4d2af15b5787f44d936faf7703f5a`. The actual remote ref, commit, parent and tree were fetched and verified against the reviewed local tree. Read [coordinator evidence](qa/joshua-teacher-comparison-2026-12-05.json), the [book comparison record](https://github.com/bentlema/bible-study-guide/blob/ac5e0f417804639c94a287b6aad365c18f0657b8/source/data/comparison-joshua-01-04.json) and [Joshua handoff](handoffs/06-joshua.md). This is **initial-comparison-with-open-findings**: thirteen inventory entries, **three reviewed teaching-content sources**, **ten discovery/access-only entries**, and **five comparisons**.

Actual teaching scope: Robert Breaker / The Cloud Church, *James 2:21 to 26*, English-caption entries beginning **57:41, 58:00, 58:17 and 58:34**; next entry **58:49**. Fourteen immediate-context entries beginning **56:03 through 59:39** were separately inspected. Chuck Missler / Koinonia House, *The Conquering Hero - Joshua*, article-body **p3–4, p17, p19 and Notes 1–2**; and *According To The Scriptures*, **p10–20**, with the opening transition in p10 treated as context. Exact HTML paragraph numbering, source URLs, original hashes and extraction provenance are in the book record. Caption starts are not verified utterance endpoints; uncertain strings remain uncertainties, not proof of speaker error.

The comparisons distinguish the qualified ethical argument about Rahab, cord/three-day allusion, two memorial settings and further typology, a later memorial/site identification, and explicit genealogy/household rescue. **JOS-REVIEW-005** (Rahab deception/war ethics) and **JOS-REVIEW-006** (three-day notices and spy chronology) remain **minor/deferred** with concrete source-specific next actions. No evidence-supported exposition correction was required. All manuscript bytes before Source notes and the historical independent review remain unchanged.

No audio/video, whiteboard, source image, complete chapter/session/series or full-article theological review occurred. No actual chapter 1 teacher exposition was compared; chapter 3 coverage is limited to related crossing/memorial interpretation. Missler Sessions 1–2 instructional media and handbook contents remain unaccessed; official catalogs/access pages were inspected. No independent Hebrew lexical or archaeological verification is claimed.

Fresh explicit Joshua validation passed **83 verses / 398 reference strings / zero issues**. All fourteen input identities and three implementation identities still match. Separate evidence review passed **64 checks**; final mechanical acceptance confirmation passed **7 checks**. The pilot validator does not load the new comparison JSON or certify interpretation. Actual vidIQ use was **three searches and one caption retrieval**, four receipts explicitly reporting five credits each: **20 observed credits**; no budget or balance inferred.

Private bundle **BSG-JOS-01-04-SOURCES-2026-12-05**, filename `Bible-Study-Guide-Joshua-01-04-private-sources-2026-12-05.zip`: **541,470 bytes**, SHA-256 **`00f9e300b0e344696482fc8bded8b3b7f736fda6023bdfd54908cdf6c0fb82d8`**. One retained private copy was saved and its exact version restored. All **52 ZIP members**, **49 payload files / 2,196,655 bytes**, and **51 checksum-list entries** verified. The second independently durable copy remains pending; **`fully_preserved: false`**. Numbers and Deuteronomy each retain their separate one-copy gap; temporary restores and public Git do not count as second backups.

Stop at this published Joshua source milestone. The next separately bounded assignment is **Numbers 1–4 visual production and independent visual review**, under the [current continuation contract](PILOT-TEACHER-COMPARISON.md#next-separately-bounded-assignment-numbers-14-visuals). Newly supplied authorized missing teacher evidence takes canonical priority for a specifically bounded follow-up. No visual production, later chapter, offline edition, integration or release work was begun in this milestone.

## Numbers 1–4 visual production and review checkpoint — 2026-12-05

Numbers visual publication reference: `26bc82b0fc09135e85557f21bd5e6f650559f686`. Four final reader JPEGs and both deterministic SVGs have been independently inspected and accepted by `/root/visual_reviewer` against the actual plans, manuscripts and Scripture. The painting work used **eight actual image-generation calls: four new images and four edits**. Generation records identify the original PNG masters and the final reader asset hashes. The separate generator review passed **17 checks**; deterministic regeneration reproduced both SVGs byte-for-byte. Read [the visual evidence](qa/numbers-visuals-2026-12-05.json) and [Numbers handoff](handoffs/04-numbers.md) for the exact production, correction, inspection and publication scope.

Validation: **PASS: 188 expected/mapped/audited verses, 534 reference strings, 21 checked input identities and zero issues**; exit 0 from the explicit Numbers 1–4 command, raw report SHA-256 `84d6ba3b65a3bad95a64e82297e12e9d832aaa443451c6b7ec67afc3ff9bf378`. The validator's generic pending labels remain unchanged; actual visual acceptance is established by the named review and the book's `artwork-validation-numbers-01-04.json` plus each diagram's `review` object. Inkscape rendered the two standalone SVGs; neither this rendering nor the image checks constitute offline chapter-edition rendering. The optional local Chromium check could not launch because the available wrapper/configuration had no executable browser binary.

All four Numbers manuscripts, the historical independent review, and the selected-source comparison remain byte-identical. Their older source-task notes about pending artwork are historical scope statements; the current visual record and handoff establish the later work without rewriting those manuscripts. All six Numbers findings remain deferred, including major NUM-REV-006. No source comparison, demographic model, name normalization, age reconciliation, or single reconstructed procession was added by making the visuals.

New incremental private visual bundle: `BSG-NUM-01-04-VISUALS-2026-12-05`, filename `Bible-Study-Guide-Numbers-01-04-private-visuals-2026-12-05.zip`. Private visual preservation: **one retained private copy saved and its exact backing file/version restored and verified**; **34,376,963 bytes**, SHA-256 `9daadfbc871da67908cd960d5e19ff46a08b6dd88ed26f6c90a5fdde937fb274`; **38 ZIP members**, **35 payload files / 35,032,781 bytes**, **37 checksum entries**, and all 38 extracted members verified. A second independently durable private copy remains required; `fully_preserved: false` until both independent copies are verified. The three earlier source bundles retain their separate one-copy gaps. Temporary restores, worktrees and public Git do not close those gaps.

This milestone stops at Numbers visuals. The next separately bounded assignment is **Deuteronomy 1–4 visual production and independent visual review**, under the [current continuation contract](PILOT-TEACHER-COMPARISON.md#next-separately-bounded-assignment-deuteronomy-14-visuals). Newly supplied authorized missing teacher evidence takes canonical priority for a bounded follow-up in Numbers, then Deuteronomy, then Joshua. No Deuteronomy/Joshua production, later chapter, offline pilot edition, complete-book integration or release began here. The integrated edition, canonical IDs P0674/P0687/P0688, immutable KJV, completed assets/fonts, historical evidence/tags/archives and frozen rebuild remain unchanged.

## Deuteronomy 1–4 visual production and review checkpoint — 2026-12-05

Published book checkpoint: [`13771f2371a65e302b4430899739d676a854b6c8`](https://github.com/bentlema/bible-study-guide/commit/13771f2371a65e302b4430899739d676a854b6c8), parent `811a67ea0af78399434df9b20944bf410816e4c7`, tree `94095f505361802cfff95a197ca8ca3e3e4bef12`. The connected GitHub Git-data API published the exact reviewed tree with an expected-head check and no force after ordinary HTTPS push lacked credentials. The fetched remote commit/parent/tree and live branch matched. Local reviewed sibling `af52c864e17ac028819681ef93e07c2292306c1c` is retained; the current published Deuteronomy worktree is clean. Read [the actual visual QA](qa/deuteronomy-visuals-2026-12-05.json) and [the current book handoff](handoffs/05-deuteronomy.md).

Four final reader JPEGs and the **one** deterministic `deuteronomy-01-04-covenant-journey.svg` were actually inspected and accepted by separately named reviewer `/root/visual_reviewer`. The reviewer read 161 assigned and 71 supporting KJV verses, **232 unique verses**. There were **zero new independent visual/textual defects**. Three diagram producer corrections and one generator guard correction were resolved separately; they do not change the historical 13 resolved / ten deferred / zero blocking findings across 432 assigned verses. Both Deuteronomy findings remain minor/deferred, all six Numbers findings remain deferred including major NUM-REV-006, and both Joshua findings remain minor/deferred.

Production used **four actual built-in image-generation calls, zero edits**. All four original PNG masters are retained privately; the JPEGs are 1672 × 941 RGB encodings without resizing, cropping or retouching. The precise SVG is a textual sequence, with eleven days Horeb–Kadesh, thirty-eight years Kadesh–Zered and the wider forty-year summary visibly distinct. Protected possessions, conquest, eastern allotments and duty to help the brethren remain clear. The separate prospective covenant panel retains wholehearted seeking, turning/obedience, mercy and the sworn oath. The Pisgah painting visualizes the command in 3:23–28, not an execution narrated there. Scene/caption/alt-text limits are preserved.

Explicit validation: **PASS: 161 expected/mapped/audited verses, 430 reference strings, 20 checked input identities and zero issues**; exit 0. Raw report SHA-256 `07d8031fdee23028752f45ff5426ba64c5bed99042329333d6f6d24031cd562b`. The prior 429-reference source checkpoint is unchanged; the new visual fragment adds a supporting Numbers 20:14–21 reference. All 20 final input and three implementation identities match. The validator's generic pending labels remain unchanged; actual acceptance is documented in the book artwork-validation record and diagram review object. Inkscape 1.4 rendered the standalone SVG; **no offline chapter-edition, browser, PDF or release rendering was performed**. Generator review passed **13 checks**, book-input evidence review **25**, and book publication/preservation review **20**, all with zero failures. No new teacher-source access or vidIQ call occurred; no image model identity, cost or credit consumption was reported or inferred.

New separate bundle **BSG-DEU-01-04-VISUALS-2026-12-05**, filename `Bible-Study-Guide-Deuteronomy-01-04-private-visuals-2026-12-05.zip`: **15,368,432 bytes**, SHA-256 `ce5b0c0d7c9f60025f319bf8dfa0be3e8137b6de963acbea342e235d56d7fd3c`; **28 ZIP members**, **25 payload files / 15,804,344 bytes**, **27 checksum-list entries**, and all **28 extracted members** verified from the exact saved backing file/version. One independently durable copy is saved/restored; a second remains pending and **`fully_preserved: false`**. Manifest SHA-256 `31f39504a55f0d30cce14ee37e7adb35e27c8885cc5deac18346410cea364350`. One frozen manifest original-path field describes hashed implementation inputs rather than the generated identity record's originating path; the later preservation supplement supplies `private-deuteronomy-visuals/validation/implementation-identities.json` for archive member `validation/implementation-identities.json`. The immutable ZIP and payload hashes are unchanged. The four earlier bundles were not retrieved or modified; **all five bundles retain separate second-copy gaps**.

All four entire Deuteronomy manuscripts, its historical review/comparison and unowned book files remain unchanged. Their earlier source-task pending-art notes remain historical. The new book branch remains intentionally unmerged into main. Partial books stay outside edition configuration, canonical aggregates and shared generated outputs. P0674/P0687/P0688, immutable KJV, completed assets/fonts, historical evidence/tags/archives and the frozen rebuild are preserved.

The next separately bounded assignment is **Joshua 1–4 visual production and independent visual review**, under [the current contract](PILOT-TEACHER-COMPARISON.md#next-separately-bounded-assignment-joshua-14-visuals). Newly supplied authorized missing teacher evidence takes canonical priority for a bounded Numbers, then Deuteronomy, then Joshua follow-up. This milestone stops at Deuteronomy; no Joshua assets, later chapters, offline pilot editions, full-book integration or release were begun.
