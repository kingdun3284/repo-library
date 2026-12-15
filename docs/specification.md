---
read-when: When adding or changing a cover or maintaining the repo-library rules.
---

# repo-library 4.2.0

**Design for the reader.** Before creating, changing or reviewing documentation,
follow the [design guide](documentation-design.md).

**Read only what you need.** Give the reader enough information to decide whether to open a document.
Start every Markdown file under `docs/` and every nested `AGENTS.md` with a cover like this:

```markdown
---
read-when: "Before editing API: refunds."
---
```

The cover accepts only one field, `read-when`. Name the task on one line.
Quote the whole value if it contains a colon followed by a space, as above,
or other YAML-sensitive punctuation such as a space followed by `#`.

The root `AGENTS.md` lists each condition and its file. Before starting a task,
read matching documents in full. For a search result, check the cover first.

**Write only what is missing.** Link to the source that already explains a fact.
If the code shows how refunds are rounded, document only the reason for that choice if it is missing.
