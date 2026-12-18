---
name: minimalist-audit
description: Audit procedures and references statement by statement. Test reader navigation with clean-context readers and session traces when warranted.
---

# Minimalist audit

Keep the audit read-only unless changes were requested. Resolve links
relative to each file's real location after following symlinks.

1. Read the [design guide](../../../docs/documentation-design.md).
2. Before inspecting the layout, classify each reader need in the request
   as a task or a reference need. Never invent tasks for testing.
3. Load only the applicable instructions for each purpose,
   [procedure](references/procedure.md) or [reference](references/reference.md).
   Load the other guide if its purpose emerges during review.
4. Audit every part under its own instructions and the design guide. Cover
   every section and sentence, including lists, tables and examples. Treat
   wrapped lines as one statement. Check clarity, relevance, placement, ease
   of isolated updates and duplication across documents and code.
5. Verify claims against implementation and approved decisions, flagging
   conflicts and anything that cannot be verified.
6. For independent purposes in one document, including mixed procedures and
   references, propose a split showing what goes where and how to link the parts.
7. Report the verdict first. For content, list only issues unless a full
   account was requested. Cite file and line range for each finding.
8. After fixes, repeat affected checks with fresh context for reader tests.
