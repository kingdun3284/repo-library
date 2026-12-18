---
read-when: When adopting repo-library, migrating a project or enabling its audit skill.
---

# Set up or migrate a project

Use Git and Node.js 20 or later. Work from the target repository root.
Check each destination before copying. If it exists, compare it with the
upstream version and preserve local work as described below.

## Project rules

Keep upstream components unchanged. Add project requirements without
overriding upstream rules. Use the root `AGENTS.md` outside the catalog
block or project documents with [covers](specification.md) that tell
readers when the rules apply.

If you customised a component, move your additions into those project
files once before replacing it.

If a project rule conflicts with an upstream rule, ask whether the upstream
rule applies to every project. If it does, adjust the project rule.
Otherwise, propose a change in repo-library.

## First adoption

1. Copy all three [project components](#project-components).
2. Read the local design guide before editing documentation, including `AGENTS.md`.
3. Create the root `AGENTS.md` if missing.
4. Place this pair once where the
   catalog should appear. Keep project instructions outside it.

   ```markdown
   <!-- repo-library:begin -->
   <!-- repo-library:end -->
   ```

5. Add [covers](specification.md) to the remaining documents in scope.
6. [Refresh and verify](#refresh-and-verify).

## Manual migration

Keep your version if you need no changes. To update, replace the selected
[project components](#project-components) with exact copies from upstream.
Select all three for a full update or choose by need.

- **Guide only (4.x)**. Add the [design guide](documentation-design.md)
  at the same path. Keep your existing script.
- **Audit skill**. Copy the entire [skill directory](../.agents/skills/minimalist-audit/)
  and the design guide. No generator upgrade is needed.
- **Catalog rules**. Update [the script](../repo-library.mjs) and regenerate
  the catalog to restore the instruction to read matching documents before
  starting a task.

For **any generator upgrade from 2.x or 3.x**, including a full update,
give each former collection item its own [cover](specification.md).
The catalog no longer uses `until`. Move any condition readers still
need into the body. Other tools may keep using the field.

[Refresh and verify](#refresh-and-verify) the components you adopted.

## Project components

Create missing directories. Copy from the selected upstream revision.

| Source | Target path |
| --- | --- |
| [Generator](../repo-library.mjs) | `scripts/repo-library.mjs` or your existing script path |
| [Design guide](documentation-design.md) | `docs/documentation-design.md` |
| [Audit skill including references](../.agents/skills/minimalist-audit/) | `.agents/skills/minimalist-audit/` |

Codex and Cursor use the project skill directly. For Claude Code, link
`.claude/skills/minimalist-audit` to `../../.agents/skills/minimalist-audit`
from its parent directory. If links are unavailable, copy the skill directory
there and refresh that copy when updating. Avoid duplicate registrations.

## Refresh and verify

After changing the script, file paths or covers, run both commands.
If your script lives elsewhere, substitute its actual path in both.

```sh
node scripts/repo-library.mjs write
node scripts/repo-library.mjs check
```

If adopting the guide, check its local catalog link. The checker does
not verify skill discovery. If adopting the skill, open a fresh
session in the target project and run `$minimalist-audit` in Codex or
`/minimalist-audit` in Claude Code on a reference document or a concrete task.
Confirm the client loads the project copy, the design guide, applicable
project rules and the relevant instructions under `references/`.

Review the diff. Commit the selected files, including any hidden skill paths.
Use `check` in CI to detect stale entries.
