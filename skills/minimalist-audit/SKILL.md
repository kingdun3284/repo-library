---
name: minimalist-audit
description: Run a minimalist documentation audit with clean-context readers and session traces. Use to test documentation navigation, not ordinary writing or layout advice.
---

# Minimalist audit

Only audit reading paths against a defined outcome, such as installing a
tool or answering a specific question. For open-ended exploration or
familiarisation, reading everything is legitimate. Mark reading efficiency
as **not applicable** and skip that scenario. Never invent an outcome to
make a request auditable.

For each qualifying task, run both phases using the [design guide](../../docs/documentation-design.md)
or the target project's `docs/documentation-design.md` if installed separately.
Keep the audit read-only unless changes were requested.

## 1. Define and inspect the journeys

Before inspecting the layout, record each reader's entry, prior knowledge,
realistic request, observable success criteria and minimum information needed.
Compare contrasting tasks when the scope includes them.

Follow the links from each entry. Map the minimum information to files or
sections. Record acceptable alternatives and conditional steps **before**
testing. Flag missing links, repeated facts, misplaced cautions and content
that serves no reader. Distinguish the upstream repository from what an
adopting project actually receives.

## 2. Observe independent readers

Spawn one fresh subagent per scenario with no inherited conversation.
Give it the reader's request, entry point, safety boundaries and this protocol:

> Read the entry by itself. Wait for the result before choosing what to
> open next. Read the catalog before opening documents it lists.
> Return content from one file at a time. Do not parallelise reads or
> batch previews. File listings and normal tools that scan multiple files
> but return only status or diagnostics are allowed.

Keep the rubric, expected path and suspected problems out of the prompt.
Use disposable copies for changes. Keep real accounts and projects untouched.

Inspect each test session's tool calls **and results**. In Codex, read the
child thread with outputs enabled. Follow pagination and check truncation.
Record the ordered paths and the sections returned. Separate listing names,
search snippets, full reads and automatic context. A script scanning a file
does not mean the reader saw its contents. Do not rely on self-reports.

Reject traces that bypass the entry or bundle document reads. Rerun with
a fresh reader. If preloaded content or missing evidence obscures a choice,
mark that step unverified. Report this as a controlled navigation test.
It cannot explain how or why an unrestricted reader batches files.

## Judge each journey

Report the outcome and reading efficiency separately. Compare the expected
path with the observed trace. Cite the evidence for any avoidable reading,
guesswork or missed verification. Accept justified detours and equivalent
routes. Never infer attention from file access or score by file count alone.

If clean sessions or traces are unavailable, report the affected checks as
unverified. Retain the static findings. For an ambiguous detour, repeat
with a new reader before attributing it to the documentation.

Lead with the verdict. For each material gap, show where the reader got
stuck, the cost and the smallest useful change. After a fix, rerun the
affected scenario with fresh context.
