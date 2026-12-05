# Project decisions and guardrails

These decisions supplement [AGENTS.md](../AGENTS.md) and the [original project plan](../source/PROJECT-PLAN.md). Change them explicitly rather than silently changing the workflow. Reconciled on 2026-12-04 from the owner's instructions, existing repository records and six prior-chat screenshots; see [CONTINUITY-PLAN.md](CONTINUITY-PLAN.md).

| ID | Decision | Rationale |
|---|---|---|
| D001 | Git is canonical for editable source and distributable reading assets. Chats are working conversations with durable checkpoints. | Conversation limits must not lose decisions or work. |
| D002 | Keep the verified 1.3.0 private preservation snapshot immutable; save later supplemental research/masters in incremental private archives. | Git does not back up ignored files, and private source copies stay separate from public deliverables. |
| D003 | Preserve original KJV PCE bytes; check the known SHA-256; no line-ending/encoding normalization. | Scripture integrity. |
| D004 | One book or explicitly assigned chapter range per branch/worktree; coordinator owns shared code, aggregate data and releases. | Isolate edits and integrate one coherent guide. |
| D005 | Book workers supply manuscripts, audits, reviewed-source records, diagrams and artwork/provenance fragments; coordinator integrates shared registrations and outputs. | Global artwork registry and build/validation code are shared. |
| D006 | Track manuscript, initial verse audit, independent review, teacher comparison, illustration review and release review separately. | One milestone does not prove another. |
| D007 | Preserve existing artwork and use matching original paintings for new chapters; use deterministic maps and diagrams for precise structures. | Visual continuity and offline reproducibility. |
| D008 | Retain complete versioned release packages and PDFs separately from source Git, while preserving tracked HTML and reading assets. Source-only checks must remain distinct from full-release checks. | A source checkout is not the complete offline PDF distribution. |
| D009 | Pilot Numbers (36 chapters), Deuteronomy (34) and Joshua (24), with Numbers first in canonical priority. Maintain the remaining-book backlog and scale after the pilot. | Improve integration and audit practice before applying it across many books. |
| D010 | Keep the ChatGPT Bible Study project as the editorial home; use Codex optionally for isolated production/build work; preserve image generation in a capable environment. | Git adoption does not require moving all discussions or illustration work. |
| D011 | Use a Master coordination conversation and fresh book conversations with compact starting briefs; branch chats for alternatives when useful. | Clear ownership and a manageable context boundary. |
| D012 | Every handoff records starting version, completed work, outstanding work, editorial decisions, actually reviewed sources and a concrete next action. Commit/push milestones and preserve non-Git dependencies. | A fresh chat can resume without the earlier conversation. |
| D013 | Continue public repository development. Third-party research may inform the guide's original interpretations and opinions; direct quotations and specific attributions require accurate citations. Preserve notices and respect applicable reuse terms or legal exceptions. | Records the owner's accepted source-use policy; supersedes the earlier blanket rights/visibility prerequisite. |
| D014 | Check actual tool access, concurrency and usage limits in each environment. Internal workers and user-visible conversations are different. | Screenshot descriptions of capabilities are session-specific; no implicit background work or automatic handoff. |
| D015 | Large books such as Psalms may use one book coordinator and separate, explicitly owned chapter-group tasks. | Keep the same integration model at a larger scale. |
| D016 | Keep the published `v1.3.0` source-import tag and `v1.3.0-rebuild-2026-12-04` source-rebuild tag at their verified targets; record the migration merge separately. | Original source, rebuilt source, retained distribution archives and integration history have distinct provenance; see BASELINE-PROVENANCE.md. |
| D017 | Bound the first Numbers, Deuteronomy and Joshua pilots to chapters 1–4 each, with explicit range validation before draft-check completion claims. | Current edition validation only covers configured complete books; partial pilots must not be registered as complete books or inherit an unrelated PASS. |

D005, D008 and D009 describe the production workflow; completion evidence is in [STATUS.md](STATUS.md), [BUILD-VALIDATION.md](BUILD-VALIDATION.md) and [PILOT-READINESS.md](PILOT-READINESS.md). Shared builds and checked packaging are complete; the three pilot tasks have not started. The theological framework is the owner's editorial orientation, not evidence that all cited teachers agree.

D013 replaces the earlier recommendation to prefer private repository access until a general rights review. It does not authorize incidental publication of private notes, full transcripts or supplied source PDFs. Citation identifies a source; it is not a license for unrestricted copying. Any specific reuse issue should be recorded and resolved for the affected passage/asset. See [ASSET-INVENTORY.md](ASSET-INVENTORY.md).
