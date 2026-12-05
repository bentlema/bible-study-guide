# Next implementation contract — Numbers 1–4 offline HTML review pilot

Established by the coordinator readiness checkpoint on 2026-12-05 (America/Boise). **Status: assigned for the next separately bounded milestone; implementation has not begun.** Read the [readiness assessment](PILOT-READINESS-REVIEW.md), [identity/evidence record](qa/pilot-readiness-review-2026-12-05.json), current [coordinator handoff](handoffs/00-coordination.md), and live main's AGENTS/context/status/workflow/plan before starting.

## 1. Outcome and authority

Create a usable, explicitly partial **Numbers chapters 1–4 HTML review pilot** from the accepted manuscript and visual inputs. Deliver a self-contained local folder and a transport ZIP containing exactly that folder's nineteen files. The transport archive makes the HTML and its assets downloadable together; it is not a new version of the integrated guide or a complete-book release.

This assignment includes isolated assembly, meaningful implementation checks, actual offline browser/layout inspection, exact-member/hash verification and relocation of the output, publication of the additive tooling/evidence, and delivery of the resulting pilot. It does not include a PDF, a full-guide or expanded-book rebuild, a version bump, later chapters, new artwork, new teacher research, canonical proposal integration or another book's pilot. No change to the accepted book inputs is assigned.

Before implementation, inspect actual live refs, open PRs, commits, all worktree registrations and local changes. Preserve newer work, original heads, observed registrations, unavailable worktrees and preexisting changes. Record the actual successor, current coordinator start, inspected book head, fifteen owned paths below and acceptance contract. Do not assume a previous filesystem, MacBook, active worker, browser binary or private cache.

Newly supplied authorized missing teacher evidence retains bounded canonical priority: Numbers, then Deuteronomy, then Joshua. If such evidence is actually available, record its new route and a separately bounded source contract before changing the assignment. Do not repeat unchanged failed access searches. An authorized independent private-copy destination likewise requires its own exact-byte copy/restore scope; it does not silently expand this HTML implementation.

## 2. Exact source commits and read-only inputs

| Input | Pinned content commit | Rule |
|---|---|---|
| Shared Scripture, parser, style, fonts, runtime lockfiles and evidence | `23982e4bc230ff6d4012480b74a80610a121f6d7` | Read-only content baseline. The new tooling branch starts from the subsequently published readiness checkpoint containing this contract, whose actual SHA is supplied in the continuation prompt. |
| Numbers 1–4 manuscript, audit, source/review records and accepted assets | `26bc82b0fc09135e85557f21bd5e6f650559f686` | Read from a clean isolated Numbers checkout or verified exact Git-object snapshot; never merge its stale shared documents into main. |
| Deuteronomy/Joshua preservation references | `13771f2371a65e302b4430899739d676a854b6c8` / `a0fb8b249a2bc5c49d1815b0112e6611de164475` | Preserve; no implementation inputs or edits assigned. |

All nineteen Numbers input paths and seventeen shared input paths have byte sizes/SHA-256 in `implementation_contract.inputs` of the readiness QA. Recheck identities before consuming them. Later main documentation may differ from the shared content baseline; shared code/data/assets must still match their pinned identities. If actual book content or a required shared implementation changes, document the changed scope and applicable evidence before using it. Never reset a live branch to satisfy a pin or silently substitute an older/newer input.

Numbers inputs are exactly:

```text
source/numbers-chapters/01.md
source/numbers-chapters/02.md
source/numbers-chapters/03.md
source/numbers-chapters/04.md
source/data/numbers-audit-01-04.json
source/data/research-numbers-01-04.json
source/data/prophecy-numbers-01-04.json
source/data/review-numbers-01-04.json
source/data/comparison-numbers-01-04.json
source/data/artwork-plan-numbers-01-04.json
source/data/artwork-validation-numbers-01-04.json
source/data/visuals-numbers-01-04.json
docs/handoffs/04-numbers.md
assets/paintings/numbers-01.jpg
assets/paintings/numbers-02.jpg
assets/paintings/numbers-03.jpg
assets/paintings/numbers-04.jpg
assets/numbers-camp-and-departure-order.svg
assets/numbers-levitical-service-and-counts.svg
```

Shared inputs are exactly:

```text
source/data/TEXT-PCE.txt
assets/kjv-data.js
source/data/artwork-plan.json
source/data/prophecy-register.json
source/scripts/validate-pilot.mjs
source/scripts/scripture.mjs
assets/app.js
assets/style.css
assets/fonts/DejaVuSerif.ttf
assets/fonts/DejaVuSerif-Bold.ttf
assets/fonts/DejaVuSerif-Italic.ttf
assets/fonts/DejaVuSans.ttf
assets/fonts/DejaVuSans-Bold.ttf
assets/fonts/LICENSE.txt
source/ASSET-CREDITS.md
source/package.json
source/package-lock.json
```

The book handoff, audit/review/comparison records, global artwork plan and canonical register are evidence inputs, not authorization to copy a complete guide or to integrate proposals. Retain all five Numbers proposal IDs as proposals; preserve P0674/P0687/P0688 and the complete canonical register bytes.

Use the recorded Node 24/npm/lockfile environment. The root Node version file and existing `source/browser-fallback/package.json`, `source/browser-fallback/package-lock.json`, and `source/browser-fallback/executable.mjs` are additional read-only runtime inputs with identities in the QA; the fallback is optional and its availability is not proven by this contract. No lockfile change or dependency upgrade is assigned. The current environment's Chromium wrapper lacks its underlying executable. A permitted functioning browser route must be verified in the implementation session; missing-browser acceptance must remain blocked if none is available.

## 3. Exact ownership — fifteen repository paths

Five new additive implementation paths:

```text
source/scripts/build-pilot.mjs
source/scripts/check-pilot-offline.mjs
source/scripts/tests/build-pilot.test.mjs
source/pilots/numbers-01-04.json
source/pilots/pilot.css
```

Ten coordinator documentation/evidence paths:

```text
docs/NUMBERS-PILOT-EDITION.md
docs/qa/numbers-01-04-pilot-html.json
docs/PROJECT-CONTEXT.md
docs/STATUS.md
docs/WORKFLOW.md
source/PROJECT-PLAN.md
docs/handoffs/00-coordination.md
docs/PILOT-READINESS.md
docs/PILOT-TEACHER-COMPARISON.md
docs/BUILD-VALIDATION.md
```

This contract and the readiness QA become historical evidence and are not assigned for rewriting. Book files/handoffs, existing scripts, common CSS/JavaScript, fonts, `source/data/edition-config.json`, global artwork registration, source/coverage/research/prophecy aggregates, root manifest and existing generated HTML/PDF are read-only. Any necessary additional path must be explicitly scoped in coordinator ownership before editing; a convenient shortcut through the full-edition builder is not an ownership extension.

## 4. Isolated builder and output contract

Implement an explicit command interface along these lines, documenting the actual final commands:

```text
node source/scripts/build-pilot.mjs --config source/pilots/numbers-01-04.json --book-root <clean-pinned-Numbers-root> --shared-root <verified-shared-root> --output-dir <new-directory-outside-all-checkouts>
node source/scripts/check-pilot-offline.mjs --pilot-dir <that-directory> --report-dir <separate-evidence-directory> --executable-path <actual-working-browser>
node --test source/scripts/tests/build-pilot.test.mjs
```

The pilot configuration must declare canonical book identity **Numbers/4**, canonical chapter count **36**, selected chapters **[1,2,3,4]**, the exact input commits/hashes, the accepted visual fragments and a visible partial/draft status. Reject a complete-book claim or a fake canonical count of four. Do not add Numbers to `edition-config.json` or alter the standard build inventory.

Require an output directory outside every input checkout and outside protected repository output locations. Reject input/output aliases, symlink escapes and nonempty destinations rather than deleting or overwriting existing work. Validate all selected inputs before writing. The builder must neither modify the Numbers root nor call `build.mjs`, `expansion.mjs` assembly, `make_companion.mjs`, full-edition PDF/package commands or canonical-register generation. Preserve all input bytes; render annotations and navigation in the new output only.

The output folder has exactly these **nineteen files**:

```text
Numbers-01-04-Pilot.html
README.txt
PILOT-PROVENANCE.json
SHA256SUMS.txt
ASSET-CREDITS.md
assets/style.css
assets/pilot.css
assets/paintings/numbers-01.jpg
assets/paintings/numbers-02.jpg
assets/paintings/numbers-03.jpg
assets/paintings/numbers-04.jpg
assets/numbers-camp-and-departure-order.svg
assets/numbers-levitical-service-and-counts.svg
assets/fonts/DejaVuSerif.ttf
assets/fonts/DejaVuSerif-Bold.ttf
assets/fonts/DejaVuSerif-Italic.ttf
assets/fonts/DejaVuSans.ttf
assets/fonts/DejaVuSans-Bold.ttf
assets/fonts/LICENSE.txt
```

Copy common CSS, fonts/license, the six accepted assets and upstream `source/ASSET-CREDITS.md` unchanged. Generate pilot CSS from its owned source. Put current pilot-specific credits/status in the HTML and README so the retained upstream credits are not mistaken for a claim that all historical edition assets are included. Do not copy raw teacher captions/HTML, private archive receipts, PNG masters, untracked files, dependency directories or caches into the output.

`PILOT-PROVENANCE.json` records actual book/shared input commits, all consumed path/hash identities, the new tooling commit/tree, configuration identity, actual tool versions, output scope and unresolved gates. A local candidate and a published same-tree sibling must be identified honestly if publication produces different commit metadata. A subsequent delivery receipt maps the exact tested output to the actual published tooling. `SHA256SUMS.txt` covers the other eighteen files; its own hash is recorded in external delivery evidence. Avoid self-referential hashes and uncontrolled timestamps. Rebuilding with identical inputs/tooling and explicit build metadata must give identical output payloads.

Create `Bible-Study-Guide-Numbers-01-04-HTML-Pilot-YYYY-MM-DD.zip` using the actual production date in America/Boise. The ZIP itself must be outside all input checkouts and outside the nineteen-file payload folder. Its members are exactly the relative paths above, with no enclosing folder prefix, directory-only members, absolute/traversal paths, symlinks or extra payload. Document a standard-library ZIP recipe with sorted members and normalized timestamps/modes in `docs/NUMBERS-PILOT-EDITION.md`; do not use or alter the full-release packager. Record ZIP size, SHA-256, exact membership and extraction verification separately from the payload checksum list. Preserve earlier artifacts instead of overwriting them. This transport file and review evidence stay outside Git; retain/deliver the exact artifact using an available authorized durable file facility. Its retention does not count as a second private-source backup.

## 5. Reader behavior and visible limitations

The title, introduction and navigation must identify **Numbers 1–4 only**, a partial review pilot. Render every paragraph, reading-map row, table, question, source note and qualified conclusion from the four frozen manuscripts. All four accepted paintings precede their matching chapters. Use accepted captions/alt text and the actual visual fragment placements: camp/departure SVG in chapters **2 and 3**; counts/service SVG in **1, 3 and 4**. Provide clear local full-size links for both tall diagrams, with readable embedded layouts. Preserve Numbers 4's accepted 1671 × 941 image and the other three 1672 × 941 images without normalization, cropping or regeneration.

Use the existing `scripture.mjs` resolver, with its unchanged `assets/app.js` parser source and complete verified KJV data, **at build time only**. Produce static local links and an appendix containing the 188 assigned verses and every resolved supporting verse needed by the manuscripts, reading maps, visual captions and displayed source/finding notes. Deduplicate verse keys without dropping context from referenced ranges. Preserve exact KJV words and supplied-word markup semantics; retain the original Windows-1252 corpus bytes and required SHA-256. Do not introduce an independent reference parser. Source-record markers must resolve to a local public source appendix with the actual reviewed scopes/locators. All in-page reference targets and return navigation must work offline.

Do not load `assets/app.js`, `GUIDE_DATA`, full-guide search/register/progress controls or network resources at runtime. All required reading content, diagrams, fonts and Scripture are local. Teacher URLs remain clearly labeled external citations that require internet only when deliberately opened; the guide must not fetch them automatically. Do not present absent PDFs, other chapter studies or full-volume controls as available.

Show a separate current-status note beside the retained source notes: the manuscript's older pending-art wording describes its source-comparison stage; four paintings/two diagrams are now accepted, while this new page layout is a separate check. Do not silently rewrite those manuscript bytes or historical review statuses.

Display the six Numbers deferred findings and source limits accessibly, with **major NUM-REV-006 prominent**. Preserve 22,300 versus 22,000 without inventing a 300-person category; firstborn demographic uncertainty; Deuel/Reuel; thirty versus twenty-five service thresholds; the two 603,550 statements; and the qualified march/ark notices. No scale-derived cross-shaped camp, household multiplier, normalized name, asserted apprenticeship or single reconstructed procession may be introduced by layout.

The local source appendix must retain **two reviewed content sources / seven access-only entries / five comparisons**, the exact Breaker and Missler locators in the readiness review, no chapter-specific teacher comparison for Numbers 1 or 4, and selected topics only for chapters 2 and 3. Caption timing is not audiovisual or utterance-end verification; the Missler selection is not a complete article/session comparison. Missler Sessions 1–2 media and handbook contents remain unaccessed. All ten project deferred findings and all six separate private-copy gaps remain recorded in coordinator evidence; the pilot does not resolve them.

## 6. Meaningful acceptance gates

1. **Pinned inputs and unchanged protected scope.** Verify all consumed identities, immutable KJV, six accepted assets and the nineteen Numbers evidence inputs. Check complete input-tree status/diffs before and after. Preserve all book heads, canonical IDs/data, registered edition outputs, original local heads/tags and observed worktrees/changes. Historical pilot validation may be reused only when its inputs and implementation still match; otherwise run the explicit changed-scope Numbers range check outside the checkout.
2. **Isolation and failure behavior.** Test wrong book/range/canonical count, unexpected/missing manuscript, altered accepted asset, bad source-marker/reference, missing font/dependency, unsafe/symlink/nonempty output destination and attempts to include private/unlisted payload. Verify failures leave input trees and existing destination contents unchanged. No mirrors of trivial implementation details are required.
3. **Complete faithful composition.** Check all four chapter headings/reading maps/questions/source notes, exact manuscript content, all six open findings, local source records, all 188 assigned Scripture verses and every displayed supporting reference. Check all local links, unique anchors, backlinks, image/caption/alt mappings, exact output membership and copied-asset/font hashes. Fresh compiler checks are required even when author/source validation is reused.
4. **Actual offline reading.** With a working browser and network blocked, open the local HTML at desktop and mobile sizes (at least 1440 × 1000 and 390 × 844). Exercise chapter navigation, Scripture/source links, return links and both full-size diagrams. Require zero external runtime requests, missing local resources and browser errors. Verify font/image loading, no horizontal page overflow and no clipped material. A missing executable is a failed/unmet gate, not a skip that counts as PASS.
5. **Separate actual layout inspection.** A named independent reviewer inspects the rendered status/source/finding sections, all four chapter openings, representative prose/tables/questions, Scripture appendix and both SVGs at usable size on desktop/mobile. Record actual inspected screenshots/output hashes, scope and fixes. Existing artwork acceptance is reused; this is new page-layout inspection, not another visual-production or theological-review claim. Preserve historical artwork/review records; record presentation findings in the new pilot QA.
6. **Portable output and transport verification.** Rebuild the nineteen-file folder with identical explicit metadata and compare payload hashes. Verify exact transport ZIP membership, exclusions and checksums; extract to a fresh location outside every checkout, then verify all nineteen files and rerun the focused offline/local-link check on the relocated HTML. Verify all nineteen extracted file hashes again after that check. Record artifact identity and actual durable delivery. No full-guide release suite is required for unchanged scope.
7. **Review, publication and handoff.** Inspect the full fifteen-path allowed diff, obtain independent implementation/evidence review, update all six coordinator continuity fields, publish only the coherent additive pilot tooling/evidence with expected-head/no-force semantics, and verify the actual remote commit/parent/tree and preserved refs. Distinguish local output acceptance, published source identity and delivery receipt; none substitutes for the others.

## 7. Stopping point and subsequent action

Stop after the Numbers 1–4 HTML review pilot is actually accepted, its additive tooling/evidence is published and verified, and its exact portable output is delivered. If an essential runtime/delivery gate cannot be met, finish safe authorized implementation work and publish an explicitly incomplete checkpoint with the precise remaining blocker; do not claim offline acceptance or silently expand into another milestone.

No chapter 5+, Deuteronomy/Joshua production, PDF, complete-book merge, edition-config registration, canonical aggregate update, artwork regeneration, private-archive rewrite or integrated release belongs to this assignment. After successful acceptance, the next coordinator decision should evaluate the actual Numbers pilot before assigning PDF work or reusing the new tooling for another book; this contract does not pre-authorize either.

Preserve all six exact private bundle identities and second-copy gaps in [ASSET-INVENTORY.md](ASSET-INVENTORY.md) and the readiness QA; keep the Deuteronomy frozen-manifest clarification separate from Joshua's pre-freeze clarifications. Preserve the frozen rebuild SHA-256 `279b4829b4152bf74f20f9888222ae44b87b1e2f3d4498a8cfd4e3493097728d` at archive source `9de1d979154857b741279bcd55511ee9fa8fd272`, and immutable KJV `ff6be20054adb077ab4e3ba27268a81ad9bf17fed02009393f5ce237f9c424e5`.

After every completed milestone, automatically provide a ready-to-paste next-chat prompt with actual latest coordinator/book checkpoints, live-state inspection, preservation requirements and the next recorded bounded action. Checkpoint SHAs never authorize a reset.
