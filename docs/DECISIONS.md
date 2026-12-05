# Project decisions and guardrails

These decisions supplement AGENTS.md and the original project plan. Change them explicitly rather than silently changing the workflow.

| ID | Decision | Rationale |
|---|---|---|
| D001 | Git is canonical for editable source and distributable reading assets; chats are disposable work sessions. | Conversation length limits must not lose work. |
| D002 | Keep the verified 1.3.0 private preservation snapshot immutable and keep supplemental research/masters in a separate private archive. | Git does not back up ignored files; public redistribution rights vary. |
| D003 | Preserve original KJV PCE bytes; check known SHA-256; no line-ending/encoding normalization. | Scripture integrity. |
| D004 | One book (or explicitly assigned range) per branch; coordinator owns shared code, generated aggregate data and release outputs. | Prevent overlapping edits. |
| D005 | Per-book workers supply local manuscript, audit, source notes and artwork plan fragments; coordinator integrates them. | Current global artwork registry and build/validation code are shared. |
| D006 | Maintain distinct completion flags for manuscript, initial verse audit, independent review, teacher comparison and release review. | Evidence scope must not be overstated. |
| D007 | Preserve existing artwork and use matching original paintings for new chapters; deterministic maps and diagrams for exact structures. | Visual continuity, offline reproducibility. |
| D008 | Keep generated release ZIP/PDF outputs separate from source Git; source-only checks must not imply full-release success. | Avoid unnecessary binary history growth while retaining release integrity. |
| D009 | Pilot Numbers, Deuteronomy and Joshua before broad parallel expansion; no merge/tag until migration gates are reviewed. | Validate generalized integration once before scaling. |

D005, D008 and D009 define the proposed implementation workflow; they are not claims that the shared build refactor or release automation already exists. The theological framework is a requested editorial orientation, not evidence that all cited teachers agree. The repo's current public visibility is not approval to publish private research or every third-party asset. See ASSET-INVENTORY.md.
