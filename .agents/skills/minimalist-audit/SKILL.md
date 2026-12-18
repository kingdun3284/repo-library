---
name: minimalist-audit
description: Audit procedures and references statement by statement. Test reader navigation with clean-context readers and session traces when warranted.
---

# Minimalist audit

Keep the audit read-only unless changes were requested. Resolve links
relative to each file's real location after following symlinks.

1. Read the project's `AGENTS.md` if present. Use its catalog, when available,
   to find applicable rules. Read them in full alongside the
   [design guide](../../../docs/documentation-design.md).
2. Before inspecting the layout, classify each reader need in the request
   as a task or a reference need. Never invent tasks for testing.
3. Load only the applicable instructions for each purpose,
   [procedure](references/procedure.md) or [reference](references/reference.md).
   Load the other guide if its purpose emerges during review.
4. Audit every part under its own instructions and the design guide. Cover
   every section and sentence, including lists, tables and examples. Treat
   wrapped lines as one statement. Check clarity, relevance, placement, ease
   of isolated updates and duplication across documents and code.
5. Check every part for human readability even when an agent succeeds.
   Look for passages that force rereading. Check for buried main points,
   long chains of clauses and ideas scattered across several bullets.
6. Verify each claim against the authoritative sources for its subject.
   Flag conflicts and anything you cannot verify.
7. For independent purposes in one document, including mixed procedures and
   references, propose a split showing what goes where and how to link the parts.
8. Lead with the verdict. Report human readability separately from
   accuracy and task success. Any readability issue prevents a pass.
9. For content, list only issues unless a full account was requested.
   For each finding, cite the file and line range, explain exactly what
   trips the reader up and suggest the smallest change that would help.
10. After fixes, repeat affected checks with fresh context for reader tests.
