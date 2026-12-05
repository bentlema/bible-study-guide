# Continuity and parallel production plan

Recorded: 2026-12-04. This document reconciles the six screenshots supplied by the owner from the previous Bible Study chat with the current repository documentation. It preserves the visible plan and its rationale; it is not a reconstruction of the entire earlier conversation, a new content audit, or a claim that all proposed tasks have started.

Read [AGENTS.md](../AGENTS.md) for task instructions, [PROJECT-CONTEXT.md](PROJECT-CONTEXT.md) for project orientation, [STATUS.md](STATUS.md) for current progress, [WORKFLOW.md](WORKFLOW.md) for execution, and the relevant [handoff](handoffs/TEMPLATE.md) for the exact next action.

## 1. Accepted arrangement

Keep the ChatGPT **Bible Study** project as the editorial home and use **one canonical Git repository**, [bentlema/bible-study-guide](https://github.com/bentlema/bible-study-guide), for the project source. Adopting Git does not require moving all work into Codex.

| Work | Intended home |
|---|---|
| Discussion with the owner, interpretation, research, editorial decisions and visual review | ChatGPT Bible Study project, with decisions captured in committed records |
| Book/chapter illustration generation | An environment with the established image-generation capability; preserve finished assets and original masters |
| Manuscripts, Scripture references, audits, reviewed-source records, SVG diagrams, asset records and build scripts | Canonical Git source history |
| Isolated book production and shared build-system work | Assigned tasks in separate branches/worktrees; Codex may be used where helpful |
| Complete offline HTML, PDFs and editable-source ZIP packages | Identifiable, versioned release artifacts retained alongside their source provenance |
| Additional raw research, supplied notes, original image masters, historical packages and other non-Git working assets | Verified supplementary private archives, per [ASSET-INVENTORY.md](ASSET-INVENTORY.md) |

An explicit handoff carries project instructions and state between ChatGPT, Codex or another task environment. Do not assume full conversations, live files, tool access or downloaded research follow automatically.

## 2. Make conversation boundaries routine

The screenshots distinguish three constraints:

| Constraint | Operating response |
|---|---|
| Conversation context | Use fresh book conversations and save explicit milestones; earlier details must not be the only record |
| Account usage allowance | Keep the active batch manageable and consult actual account information; another chat is not a plan for obtaining a new allowance |
| Concurrent execution and integration | Give each task a defined scope and use one integration process; separate chats do not automatically coordinate files |

Do not rely on a dependable remaining-message counter or guaranteed warning at an exact limit. Save enough state to resume in a fresh conversation at any milestone. Project memory can assist orientation; the actual instructions, source version, source records and completion requirements must be supplied through files.

Prefer a fresh book conversation with a compact starting brief. Branching a conversation is useful for exploring alternatives to existing work. Proposed user-visible organization:

| Conversation | Purpose |
|---|---|
| **Bible Study Guide — Master** | Overall direction, shared teaching/design standards, progress, integration and releases |
| **04 — Numbers** | Numbers manuscript, passage review, teacher comparisons, artwork and diagrams |
| **05 — Deuteronomy** | The same book-specific work for Deuteronomy |
| **06 — Joshua** | The same book-specific work for Joshua |
| Later book conversations | Created as those books enter active production |

Internal parallel workers are distinct from these user-visible conversations. Their existence does not create chats in the sidebar. No automatic creation of 63 book chats or unattended production schedule is part of this plan.

## 3. First parallel batch and ownership

Maintain a backlog for all remaining books while initially activating three:

| Worker | Scope | Handoff |
|---|---|---|
| Numbers | 36 chapters; first in canonical priority | Chapter studies, passage audit, actual source review, artwork plan/assets, diagrams |
| Deuteronomy | 34 chapters | The same book-specific deliverables |
| Joshua | 24 chapters | The same book-specific deliverables |
| Coordinator | Shared guide | Consistency review, integration, navigation, indexes, combined prophecy register, edition metadata, HTML/PDF builds and release ZIP |

Each worker owns its assigned book files or an explicitly bounded chapter range in a separate branch/worktree. The coordinator owns common configuration, scripts and generated outputs. Worktrees isolate edits; they still need coordinated review and integration. This prevents independent tasks from producing competing "latest" packages that omit one another's changes.

Do not launch all 63 remaining books simultaneously. A small pilot lets us improve passage-audit formats, artwork handling and review practice before reproducing a process across many books. Increase concurrency only when tools, usage allowance and review capacity support it.

For a large book such as Psalms, retain one book-level coordination conversation and assign chapter groups to separate tasks, with explicit ownership and integration responsibility.

These are the accepted production arrangements. As of this documentation checkpoint the three book branches/workers have not been established, and their chapter expansion has not begun.

## 4. Required durable handoff

Every book or coordinator task has six explicit fields, using [handoffs/TEMPLATE.md](handoffs/TEMPLATE.md):

1. **Starting version:** release and actual Git commit used as the task baseline.
2. **Completed work:** drafts, audits, artwork, diagrams and reviews, with precise evidence.
3. **Outstanding work:** unfinished chapters, unavailable sources and unresolved questions.
4. **Editorial decisions:** choices made during development, rationale and limits.
5. **Source records:** what was actually consulted, citations and page/section/timestamp locators.
6. **Next action:** a concrete step another task can take.

Also record the branch/worktree, owner and file scope, checks performed, source commit, asset inventory and private-backup reference. Update the handoff at each meaningful milestone and before handing work to a different conversation. Push committed work and preserve non-Git assets; the conversation itself is not an asset archive.

The resume instruction is: continue the assigned book from the recorded source version; read shared instructions and its handoff first; resume the next incomplete milestone; preserve completed work; update the handoff after the milestone. Ready-to-use current coordinator and book prompts are in [WORKFLOW.md](WORKFLOW.md).

## 5. Editorial and visual requirements retained

The screenshots explicitly preserve the following requirements; AGENTS.md is their operational specification:

- Exact KJV Scripture text, kept distinct from commentary.
- Young-earth creationism and the adopted no-gap reading.
- Dispensational, pretribulational and premillennial interpretation.
- Careful, source-verified use of Robert Breaker, Chuck Missler, Henry M. Morris and CMI.
- Accurate attribution, including disagreements and uncertainty.
- Distinctions among direct prophecy, promises, warnings, New Testament fulfillment, typology and interpretive inference.
- Opening artwork for each book and expanded chapter, plus useful charts, maps and diagrams.
- Offline HTML with every required asset, complete editable source and PDF deliverables.

The owner's subsequent source-use instruction is also preserved: third-party work may inform original interpretations and opinions; direct quotations must receive citations. Keep precise reviewed-source records and private working copies as described in [ASSET-INVENTORY.md](ASSET-INVENTORY.md). The earlier blanket publication-rights/visibility blocker has been removed; applicable notices and limits on reproduction still apply.

## 6. Existing source checkpoint and unfinished review

The screenshots identify edition **1.3.0** and `Bible-Study-Guide-1.3.0.zip` as the existing source checkpoint. The counts below agree with the repository's original [project plan](../source/PROJECT-PLAN.md) and recorded [migration verification](MIGRATION-VERIFICATION.md):

| Item | Edition 1.3.0 position |
|---|---:|
| Book surveys | 66 |
| Expanded Genesis chapters | 50 |
| Expanded Exodus chapters | 40 |
| Expanded Leviticus chapters | 27 |
| Total expanded chapter studies | 117 |
| Books awaiting detailed expansion | 63 |
| Chapters awaiting detailed expansion | 1,072 |

Do not reconstruct Genesis, Exodus or Leviticus from conversation when their preserved source exists. Manuscript completion and initial verse review do not imply a complete review of every teacher's series. The original plan tracks unfinished teacher comparisons separately; that distinction remains in [STATUS.md](STATUS.md).

The screenshots do not prove preservation of every cached file. The verified private snapshot and its restoration record establish the separate historical archive checkpoint; later work needs new backups.

## 7. Screenshot provenance and capability boundaries

The six supplied images are portions of the earlier planning response and the owner's repository-creation message:

| Screenshot capture time, 2026-12-04 | Material preserved here |
|---|---|
| 5:22:42 PM | Chat-length concern; hybrid approach; three different limits; saved-state recovery |
| 5:22:55 PM | Fresh book chats; proposed conversation names; project-memory boundaries; internal workers |
| 5:23:04 PM | Division of work between ChatGPT, Git, optional Codex, image generation and release artifacts |
| 5:23:13 PM | Three-book pilot; coordinator responsibilities; file ownership; reasons for bounded concurrency |
| 5:23:23 PM | Six handoff fields; editorial/visual standards; resuming work; large-book chapter groups |
| 5:23:39 PM | Edition 1.3.0 counts; incomplete teacher reviews; existing ZIP checkpoint; repository identity |

The earlier response also mentioned Codex CLI `/status`, `/compact` and automatic compaction as context-management aids. These are preserved as historical environment-specific guidance, not commands guaranteed to exist in every chat. Similarly, the earlier coordinator-plus-three-workers description was a session capability, not a universal account entitlement. Confirm actual capabilities in the environment used for a task; saved source and handoffs remain the recovery method.

The screenshot's comparison of product usage allowances is not a current billing specification. Consult current official account/product information if a future task needs those details. No reliable countdown, unlimited usage, automatic sidebar-chat creation or implicit cross-environment memory is promised by this plan.
