# Agent instructions

## This repository

Change the script and its tests together and run `node --test`. When the rules or generated block change,
update `EDITION` and the specification together. Regenerate the catalog and run
`node repo-library.mjs check`. For each new edition, create an annotated
`v<EDITION>` tag on the tested release commit and push it with the branch.
Verify both remote refs. Never move an existing release tag.

## Before committing documentation in this repository

1. Run this checkout's [minimalist audit](.agents/skills/minimalist-audit/SKILL.md)
   on every new or edited document, including `AGENTS.md` and the skill's own files.
2. Fix findings that warrant a change.
3. Repeat affected checks with fresh readers where required. Continue until
   no warranted fixes remain.

<!-- repo-library:begin -->
<!-- repo-library 4.6.0 | Regenerate with `node repo-library.mjs write`. -->

## Catalog

- Before starting a task, read matching documents in full. Skip the rest. For search hits, check `read-when` first.
- Write only what existing sources leave unexplained. Link to code or other documents instead of repeating them.

Start each Markdown file under `docs/` and each nested `AGENTS.md` with a `read-when` cover.

- When adopting repo-library, migrating a project or enabling its audit skill. [`docs/adoption.md`](docs/adoption.md)
- Before working on documentation: design, writing, revision or review. [`docs/documentation-design.md`](docs/documentation-design.md)
- When adding or changing a cover or maintaining the repo-library rules. [`docs/specification.md`](docs/specification.md)
<!-- repo-library:end -->
