---
read-when: When adopting repo-library or deciding how to migrate an existing project.
---

# Set up or migrate a project

Use Git and Node.js 20 or later. Work from the target repository root.
Keep your copies in the project so a fresh clone has everything it needs.

## First adoption

1. Create `scripts/` and `docs/` if missing.
   Copy [repo-library.mjs](../repo-library.mjs) to `scripts/repo-library.mjs`
   and [the design guide](documentation-design.md) to `docs/documentation-design.md`.
   If either path is occupied, compare the files before merging.
2. Create the root `AGENTS.md` if needed. Place this pair once where the
   catalog should appear. Keep project instructions outside the markers.

   ```markdown
   <!-- repo-library:begin -->
   <!-- repo-library:end -->
   ```

3. Read the local design guide before editing documentation. Add
   [covers](specification.md) to the remaining documents in scope.
   Then [refresh and verify](#refresh-and-verify).

## Manual migration

Your project controls its copies. Compare them with the upstream files
linked above. Keep your version, merge selected changes or adopt the full
update. Preserve local instructions and review the diff before committing.
If you keep your version, stop here.

- **From 4.0** — To adopt just the design guide, copy it into `docs/`.
  [Refresh and verify](#refresh-and-verify) with your existing script.
- **From 3.x** — If moving to the 4.x script, give each former collection
  item its own cover. Remove `until` from covers and move any still-relevant
  conditions into the document body.

For a full update, merge both files at the paths in [first adoption](#first-adoption).

## Refresh and verify

After changing the script, file paths or covers, run:

```sh
node scripts/repo-library.mjs write
node scripts/repo-library.mjs check
```

If adopting the guide, confirm its reading condition appears in the root
catalog and the link opens the local copy. Commit the selected files and
refreshed catalog together. Use `check` in CI to detect stale entries.
