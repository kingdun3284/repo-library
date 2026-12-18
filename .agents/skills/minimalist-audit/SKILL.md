---
name: minimalist-audit
description: Audit procedures and references statement by statement. Test reader navigation with clean-context readers and session traces when warranted.
---

# Minimalist audit

Keep the audit read-only unless changes were requested.

1. Follow symlinks before resolving the [design guide](../../../docs/documentation-design.md)
   and other links from each file's real location. Read the design guide.
2. Before inspecting the layout, identify what readers need from the request.
   Only for concrete reader tests, record the entry, prior knowledge, observable
   success criteria and minimum information needed.
3. Load only the guide for each intended purpose, [procedure](references/procedure.md)
   or [reference](references/reference.md). Never invent a task for testing.
4. Flag independent purposes in one document, including mixed procedures and
   references. Propose a split with links. Audit every part under its own guide.
5. Check every section and sentence, including lists, tables and examples.
   Treat wrapped lines as one statement. Check necessity, relevance, placement,
   clarity, ease of isolated updates, gaps and duplication including code.
6. Verify claims against implementation and approved decisions, flagging
   conflicts and anything that cannot be verified.
7. Lead with the verdict. Report only content issues unless a full account was
   requested. Cite file and line range, reader need, cost and smallest useful fix.
8. After fixes, repeat affected checks with fresh context for reader tests.
