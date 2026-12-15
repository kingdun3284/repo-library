# Agent instructions

## This repository

Change the script and its tests together and run `node --test`. When the rules or generated block change,
update `EDITION` and the specification together.

To test what readers actually open, run the [minimalist audit](skills/minimalist-audit/SKILL.md).

<!-- repo-library:begin -->
<!-- repo-library 4.1.3 | Regenerate with `node repo-library.mjs write`. -->

## Catalog

- Read matching documents in full. Skip the rest. For search hits, check `read-when` first.
- Write only what existing sources leave unexplained. Link to code or other documents instead of repeating them.

Start each Markdown file under `docs/` and each nested `AGENTS.md` with a `read-when` cover.

- When adopting repo-library or deciding how to migrate an existing project. [`docs/adoption.md`](docs/adoption.md)
- Before working on documentation: design, writing, revision or review. [`docs/documentation-design.md`](docs/documentation-design.md)
- When adding or changing a cover or maintaining the repo-library rules. [`docs/specification.md`](docs/specification.md)
<!-- repo-library:end -->
