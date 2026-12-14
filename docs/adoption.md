---
read-when: When adopting or upgrading repo-library.
---

# Setup

Copy [repo-library.mjs](../repo-library.mjs) to `scripts/repo-library.mjs` in your repository.
It requires Git and Node.js 20 or later. Place these markers once in the root `AGENTS.md`:

```markdown
<!-- repo-library:begin -->
<!-- repo-library:end -->
```

Add [covers](specification.md) to your documents. When upgrading from 3.x, give each former
collection item its own cover and remove `until` from covers. Preserve any still-relevant
conditions in the document itself.

Run `node scripts/repo-library.mjs write` to refresh the catalog after file or cover changes.
Use `node scripts/repo-library.mjs check` in CI to catch invalid covers and stale entries.
