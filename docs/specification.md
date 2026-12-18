---
read-when: When adding or changing a cover or maintaining the repo-library rules.
---

# repo-library 4.7.1

**Design for the reader.** Before creating, changing or reviewing documentation,
follow the [design guide](documentation-design.md) and applicable project rules.
repo-library contains only rules that apply across projects. Keep additional
[project requirements](adoption.md#project-rules) separate.

**Read only what you need.** Give the reader enough information to decide whether to open a document.
In every Markdown file under `docs/` and every nested `AGENTS.md`, add `read-when`
to the existing YAML front matter or create a block at the top:

```markdown
---
title: Refund API
read-when: "Before editing API: refunds."
---
```

Use exactly one unindented `read-when:` line with a nonempty condition.
Only this field is required. Other metadata is ignored, not validated.
Quote the whole value if it contains a colon followed by a space, as above,
or other YAML-sensitive punctuation such as a space followed by `#`.

The root `AGENTS.md` lists each condition and its file. Before starting a task,
read matching documents in full. For a search result, check the cover first.

**Write only what is missing.** Link to the source that already explains a fact.
If the code shows how refunds are rounded, document only the reason for that choice if it is missing.
