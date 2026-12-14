---
read-when: When writing documentation or changing the repo-library rules.
---

# repo-library 4.0.0

**Read only what you need.** Give the reader enough information to decide whether to open a document.
Start every Markdown file under `docs/` and every nested `AGENTS.md` with a cover like this:

```markdown
---
read-when: Before changing how refunds are calculated.
---
```

Use one line naming the task that needs the document. The root `AGENTS.md` lists every condition
and its file. Read matching documents in full. For a search result, check the cover first.

**Write only what is missing.** Link to the source that already explains a fact.
If the code shows how refunds are rounded, document only the reason for that choice if it is missing.
