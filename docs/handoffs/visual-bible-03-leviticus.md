# Visual Bible — 03 Leviticus handoff

Last updated: 2026-12-05 (America/Boise).
Status: recovery checkpoint; artwork production blocked, gallery integration not begun.
Owner and assigned scope: Leviticus ONLY, chapters 1–27 and all meaningful subsections.
Branch/worktree: remote `visual-bible/03-leviticus`; no local clone or worktree in this session.

Read AGENTS.md, docs/PROJECT-CONTEXT.md, docs/STATUS.md, source/PROJECT-PLAN.md, docs/WORKFLOW.md, docs/visual-bible/README.md, docs/handoffs/visual-bible.md, this handoff, and any applicable manuscript handoff. Recover missing records rather than inventing replacements. User's separate Visual Bible assignment authorizes artwork production; earlier Numbers navigation-only boundaries do not block this book.

## 1. Starting version

- Edition/reference: published study guide 1.3.0; separate Visual Bible collection is not recovered.
- Actual starting live main: `58611adb554a9f019bb5d9939a6bee2d27821c75`.
- Historical collection recovery reference (NOT a reset target): `visual-bible/collection-01` at `5decd300fa710bf9cbf8ca39f6987da44c99cf70`. User's inspected snapshot reports 221 paintings, complete Genesis 1–4 subsection art, 27 Leviticus openings, 177 Leviticus primary subsections, no explicitly registered Leviticus subsection art. These are historical claims, not verified current collection contents.
- The remote branch list lacked both the collection and assigned book branch before this task created the latter. GitHub returned no commit for the historical collection SHA (422), and no collection branch (404). Main lacks `docs/visual-bible/README.md`, `docs/handoffs/visual-bible.md` and `source/visual-bible/` in the inspected locations. Existing recovery worktree is unavailable in this session. Search of accessible conversation/Library files found the prompt pack but no collection archive. Direct Git transport from this runtime failed DNS resolution; remote GitHub connector access worked.
- At branch creation the only open PR was #3, `docs/painted-atlas-v1` at `0183157f789c8561a362081a8da187958d96b794`; no conflicting Leviticus Visual Bible owner appeared in remote refs/PRs. Local changes in inaccessible worktrees cannot be assessed.
- Owned path at this checkpoint: this handoff only. Future book-specific artwork, provenance, scene plans, review files and manifest belong to this task. Shared catalogs, tools, indexes and HTML remain coordinator-owned. Do not replace the collection or alter existing guide, KJV corpus, chapter art, manuscripts or other books.

## 2. Completed work

| Deliverable | Exact completed scope | Evidence |
|---|---|---|
| Manuscript | No edits | Existing `source/leviticus-chapters/01.md`–`27.md` read for Reading maps |
| Primary section inventory | 177 Reading-map ranges, 859 verses, no gaps or overlaps | Appendix; compared ordered expanded ranges with actual verse numbers decoded from the repository corpus |
| Independent review | None | No independent reviewer used |
| Teacher comparison | None | Not within this artwork checkpoint |
| Existing chapter openings | 27/27 JPEG filenames and blob listings verified in published `assets/paintings/`; actual pixels reviewed for Leviticus 1–2 only | All retained untouched; collection-specific registrations and masters not verified |
| Style references | Genesis 1, Genesis 3, Exodus 3, Leviticus 1 and 2 actual JPEGs visually inspected | GitHub base64 asset retrieval, see §5 |
| Subsection artwork | 0 newly generated, 0 explicitly registered in this session, 2 checked reuse candidates | §4. Prior collection's registrations are inaccessible; do not infer a current global count |
| Integration / release | None | No gallery build, no gallery replacement, no new art assets or manifest |

## 3. Outstanding work

- Recover exact prior collection including `visual-bible.html`, `visual-bible/books/03-leviticus.html`, artwork originals/viewing files, shared chapter/section catalogs and stable IDs, manifests, build scripts, review records, applicable handoffs and any newer book contributions. Do not create an empty substitute. User's collection checkpoint is an identification reference, not a reset instruction.
- Image-generation attempt for Leviticus 1:1–2 returned an explicit no-usable-image-target rejection and no rendered file; it instructed against retry without an uploaded or identified usable image target. Actual visual references were inspected via GitHub, but not usable by the generator as a target. No image was accepted, saved, hashed or counted. No alternative generation method was used.
- All 177 subsection registrations remain unverified in the missing collection. Two candidates may reduce production work after reconciliation. All other subsection subjects still need review/painting; 1:1–2 is the first likely uncovered range. Do not skip any section merely to reduce count.
- Restore exact collection and ensure image-generation reference/asset preservation capability; review each exact passage before generation. No semantic review of all 859 verses is claimed; the full-book check was structural. No new original or optimized files to preserve.
- No build, asset-link test, or browser runtime test was run. Those depend on recovered collection. No extra browser testing infrastructure is needed.

## 4. Editorial decisions

| Decision | Rationale and evidence | Status / implications |
|---|---|---|
| Preserve existing Reading maps | Actual published chapter tables total 177 and form an exact partition of all 859 verses | Verified ranges, not reconstructed IDs. Original catalog IDs still unknown. |
| Reuse candidate: Leviticus 1:3–9 | `assets/paintings/leviticus-01.jpg`, blob `bfb37b58ac1c2e530f877351ebf35b7a477416a5`. Visually inspected a worshiper leading a bull toward a linen tabernacle entrance; priest and altar visible. Fits verse 3's presentation, not an exact step-by-step reconstruction of vv. 4–9. | Checked candidate for this range, pending actual collection ID and registration. Proposed caption: "Illustrative enactment of the presentation of a herd burnt offering at the tabernacle (Leviticus 1:3–9, especially v. 3)." Alt: "A worshiper leads a brown bull toward the tabernacle court, where a priest waits near the altar." Do not reuse for flock or birds. |
| Reuse candidate: Leviticus 2:1–3 | `assets/paintings/leviticus-02.jpg`, blob `9335c9e2bb5d9696c5ba48c3c2f22ffecbf26164`. Visually inspected still life of fine flour, oil, resin-like frankincense, salt and camp. Main ingredients match vv. 1–3; salt anticipates v. 13, not explicit in vv. 1–3. No priestly division is shown. | Candidate, not registration. Proposed caption: "Illustrative still life of the grain-offering ingredients (Leviticus 2:1–3); the pictured salt is specified later in v. 13." Alt: "A bowl of flour, jug of oil, resin and salt on a cloth before wilderness tents." Check original asset caption before accepting. |
| First new painting: Leviticus 1:1–2 | The opening call from the tabernacle is distinct from an animal being led to the altar. No human depiction of the LORD. | Planned only; image tool returned no output. |
| Style and difficult material | Traditional watercolor and delicate engraved detail, warm parchment, ochre, muted olive, dusty blue, gentle luminous light, soft edges, landscape around 16:9, no lettering. Distinguish offerings, priestly duties, purity, feasts, ethics, and Day of Atonement. Use restrained illustrative enactments rather than explicit gore or disease imagery, no invented precision; keep ritual sequence distinct from typology. | Follow actual accepted references. Do not fabricate review records, hashes or original masters. |

### Generation instruction attempted (no rendered result)

First painting — Leviticus 1:1–2, The LORD calls to Moses. Depict Moses reverently listening outside the entrance of the wilderness tabernacle, with its cream linen courtyard and blue, purple, and scarlet entrance curtains. The Israelite camp and dusty blue mountains recede behind him. Do not portray God as a human figure or invent a visible manifestation. Use a wide traditional watercolor composition with delicate engraved pen detail, warm ivory parchment, ochre earth, muted olive, luminous gentle light, soft irregular watercolor edges, and no text. This is an illustrative enactment of the LORD speaking from the tabernacle, not a reconstruction of its precise appearance.

The available generator was called for a new wide landscape painting with this conversation instruction; no original, correction, dimension, or hash exists. Preserve actual generation/correction instructions with the returned file when the generation tool is available.

## 5. Source records

| Reviewed source | Locator and scope | Review date/medium | Use and limitations |
|---|---|---|---|
| KJV Pure Cambridge Edition | `source/data/TEXT-PCE.txt`, git blob `6d599524ddd617893056b37e66894ac87430d06d` at starting main | 2026-12-05, base64 bytes decoded in memory | 4,492,936 bytes retrieved; 859 Leviticus verse references verified. Chapter 1 read and 2:1–3 checked for first reuse. Corpus not modified; no fresh SHA-256 computed. |
| Book inventory | `source/data/books.json` book 3 | 2026-12-05, text | Name Leviticus, slug leviticus, 27 chapters |
| Reading maps | `source/leviticus-chapters/01.md`–`27.md`, Reading map tables | 2026-12-05, text | All 177 source ranges transcribed and checked; source titles remain in these manuscripts; do not change IDs from unrecovered catalog |
| Genesis 1 painting | `assets/paintings/genesis-01.jpg`, blob `e7f08ff8085e80ce79e07e6f2fb44563a771e607` | 2026-12-05, actual pixels | Style reference |
| Genesis 3 painting | `assets/paintings/genesis-03.jpg`, blob `2994a384b9e2b252a7504c83f6badc614d8aef1f` | Same | Style reference |
| Exodus 3 painting | `assets/paintings/exodus-03.jpg`, blob `4fd680ebfa08d16e8b8fb6c4fa6f86dff7d3cccd` | Same | Style reference |
| Leviticus 1–2 paintings | See §4 | Same | Two checked candidate reuses; no catalog registration |
| Project instructions | AGENTS.md; current portions of docs/PROJECT-CONTEXT.md, docs/STATUS.md, source/PROJECT-PLAN.md; docs/handoffs/TEMPLATE.md; source/LEVITICUS-VISUAL-ATLAS.md (opening sections) | 2026-12-05, text | Governance, style and limits; historic sections not fully reread. Existing atlas SVGs are not substitute paintings. |

## 6. Next action

Recover and verify the original collection and newer parallel contributions, and attach or identify a usable accepted reference image in a generation-capable environment. Reconcile exact stable IDs and candidate reuse, then produce the first missing scene, Leviticus 1:1–2 (unless a newer accepted painting covers it). Preserve exact generated master, optimized local copy, prompt, caption, alt, passage, section IDs, dimensions, SHA-256 and honest review evidence. Continue 1:3–9 reuse assessment, 1:10–13 and 1:14–17, then chapter 2 onward. Keep all 27 existing openings and primary Reading maps; inspect subsection coverage and all 859 verses as production proceeds. Use an isolated book branch with current-head checks and coordinated integration; one offline `visual-bible.html`, no parallel replacement gallery. Continue in batches; do not declare complete until every chapter and required subsection has inspected artwork. At every checkpoint publish scoped changes, update this six-field handoff and provide a self-contained next-chat prompt without waiting for the owner to ask.

## Verification and preservation checkpoint

- Source change: this handoff only; remote branch `visual-bible/03-leviticus`. Containing commit cannot record its own SHA; consult the branch history and publication receipt.
- Checks actually performed: remote refs and open PR inspection, missing collection ref/SHA lookup, published painting directory enumeration, visual inspection of five actual JPEGs, all 27 Reading maps read, range/verse partition equality check (177 sections, 859 verses, zero errors).
- Unrun: full semantic review, all other opening pixel reviews, independent visual review, SHA-256 recomputation, gallery asset-link/build/browser tests. No generated art files, no private bundle created.
- Integration instructions: do not load this recovery appendix as a substitute shared section catalog. Once prior catalogs are recovered, compare each chapter's section IDs and ranges to the source maps below; preserve actual IDs. Register reviewed exact-range reuse and new art through existing schema in a book-specific `artworks-leviticus.json` or newer equivalent; coordinator rebuilds shared gallery after reconciling other book contributions. Preserve actual source authority for new child divisions. No new registrations in this checkpoint.
- Resume environment: access to original collection or its durable archive, Git write capability, working image tool and way to preserve original bytes, reference images, and local build tools. Do not reset recorded checkpoints. No private machine paths in this public document.

## Appendix: verified published Reading-map partition (not the missing catalog)

The following verse ranges are copied from the chapter Reading maps in the starting main commit. Each range in order was expanded to individual verses and compared with the actual numbered Leviticus verses from the repository's PCE corpus. All 27 chapters, 177 primary sections and 859 verses matched, with no gaps or overlaps. Source titles remain in their existing manuscript tables. This appendix intentionally does not assign IDs or assert that every fine-grained child division has been recovered.

| Chapter | Primary verse ranges | Sections | Verses |
|---:|---|---:|---:|
| 1 | 1–2, 3–9, 10–13, 14–17 | 4 | 17 |
| 2 | 1–3, 4–10, 11–13, 14–16 | 4 | 16 |
| 3 | 1–5, 6–11, 12–16, 17 | 4 | 17 |
| 4 | 1–2, 3–12, 13–21, 22–26, 27–31, 32–35 | 6 | 35 |
| 5 | 1–5, 6–10, 11–13, 14–16, 17–19 | 5 | 19 |
| 6 | 1–7, 8–13, 14–18, 19–23, 24–30 | 5 | 30 |
| 7 | 1–7, 8–10, 11–15, 16–21, 22–27, 28–36, 37–38 | 7 | 38 |
| 8 | 1–5, 6–13, 14–17, 18–21, 22–29, 30–32, 33–36 | 7 | 36 |
| 9 | 1–7, 8–14, 15–21, 22–23, 24 | 5 | 24 |
| 10 | 1–3, 4–7, 8–11, 12–15, 16–20 | 5 | 20 |
| 11 | 1–8, 9–12, 13–19, 20–23, 24–28, 29–38, 39–40, 41–45, 46–47 | 9 | 47 |
| 12 | 1–4, 5, 6–7, 8 | 4 | 8 |
| 13 | 1–8, 9–17, 18–23, 24–28, 29–37, 38–44, 45–46, 47–59 | 8 | 59 |
| 14 | 1–9, 10–20, 21–32, 33–38, 39–47, 48–53, 54–57 | 7 | 57 |
| 15 | 1–12, 13–15, 16–18, 19–24, 25–30, 31–33 | 6 | 33 |
| 16 | 1–5, 6–10, 11–14, 15–19, 20–22, 23–28, 29–34 | 7 | 34 |
| 17 | 1–7, 8–9, 10–12, 13–14, 15–16 | 5 | 16 |
| 18 | 1–5, 6–18, 19–23, 24–28, 29–30 | 5 | 30 |
| 19 | 1–4, 5–8, 9–10, 11–18, 19–22, 23–25, 26–31, 32–34, 35–37 | 9 | 37 |
| 20 | 1–5, 6–8, 9–16, 17–21, 22–24, 25–26, 27 | 7 | 27 |
| 21 | 1–4, 5–9, 10–15, 16–21, 22–24 | 5 | 24 |
| 22 | 1–9, 10–16, 17–25, 26–28, 29–30, 31–33 | 6 | 33 |
| 23 | 1–3, 4–8, 9–14, 15–21, 22, 23–25, 26–32, 33–36, 37–38, 39–43, 44 | 11 | 44 |
| 24 | 1–4, 5–9, 10–12, 13–16, 17–22, 23 | 6 | 23 |
| 25 | 1–7, 8–12, 13–17, 18–22, 23–28, 29–34, 35–38, 39–46, 47–55 | 9 | 55 |
| 26 | 1–2, 3–5, 6–8, 9–13, 14–17, 18–20, 21–22, 23–26, 27–33, 34–39, 40–43, 44–46 | 12 | 46 |
| 27 | 1–8, 9–13, 14–15, 16–21, 22–25, 26–27, 28–29, 30–33, 34 | 9 | 34 |
| **Total** | | **177** | **859** |
