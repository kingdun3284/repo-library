---
read-when: When adopting repo-library or deciding how to migrate an existing project.
---

# Set up or migrate a project

Use Git and Node.js 20 or later. Work from the target repository root.
Check each destination before copying. If it exists, compare first and
merge only the changes you want. Preserve local customisations.

## First adoption

1. Create `scripts/` and `docs/` if missing. Copy [repo-library.mjs](../repo-library.mjs)
   to `scripts/repo-library.mjs` and [the design guide](documentation-design.md)
   to `docs/documentation-design.md`.
2. Read the local design guide before editing documentation, including
   `AGENTS.md`. Create the root `AGENTS.md` if missing. Place this pair once
   where the catalog should appear. Keep project instructions outside it.

   ```markdown
   <!-- repo-library:begin -->
   <!-- repo-library:end -->
   ```

3. Add [covers](specification.md) to the remaining documents in scope.
   Then [refresh and verify](#refresh-and-verify).

## Manual migration

Keep your current version if you need no changes. Otherwise, compare
the selected files with your local copies before merging.

- **Design guide only (4.x)** — Add [the design guide](documentation-design.md)
  to `docs/documentation-design.md`. Keep your script and
  [refresh and verify](#refresh-and-verify).
- **Selected changes or full update** — Merge the changes you want from
  [the script](../repo-library.mjs) and [the design guide](documentation-design.md)
  into your project copies. Use the [first adoption](#first-adoption) paths
  for missing files.

If upgrading the script from 3.x, give each former collection item its own
[cover](specification.md). Remove `until` from covers and move any
still-relevant conditions into the document body.

## Refresh and verify

After changing the script, file paths or covers, run both commands.
If your script lives elsewhere, substitute its actual path in both.

```sh
node scripts/repo-library.mjs write
node scripts/repo-library.mjs check
```

If adopting the guide, confirm its reading condition appears in the root
catalog and the link opens the local copy. Review the diff and commit the
selected files with the refreshed catalog. Use `check` in CI to detect stale entries.
