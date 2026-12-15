---
name: minimalist-audit
description: Run a minimalist documentation audit with clean-context readers and session traces. Use to audit reader journeys and the necessity of individual statements.
---

# Minimalist audit

Only audit scenarios where the reader has a specific
task with a verifiable outcome.

Exclude open-ended exploration and familiarisation.
Do not invent tasks merely to make a scenario auditable.

For each qualifying task, run all three phases using the
[design guide](../../docs/documentation-design.md)
or the target project's `docs/documentation-design.md` if installed separately.
Keep the audit read-only unless changes were requested.

## 1. Define and inspect the journeys

Before inspecting the layout, record each reader's entry, prior knowledge,
realistic request, observable success criteria and minimum information needed.
Compare contrasting tasks when the scope includes them.

Follow the links from each entry. Map the minimum information to files or
sections. Record acceptable alternatives and conditional steps **before**
testing. Flag missing links and distinguish upstream material from what
an adopting project actually receives.

## 2. Audit content line by line

Review every section and sentence in scope, including instructions in
lists, tables and examples. Treat wrapped lines as one statement.
For each, identify who needs it, why here and what removal would cost.
Check for gaps, duplication and misplaced information.

For procedural content, list the actions and decisions first. Map each
statement to the step it supports, including prerequisites, conditions,
cautions and verification. For other content, judge how it serves what
the reader needs to find or understand. Do not impose a sequence of actions.

## 3. Observe independent readers

Spawn one fresh subagent per scenario with no inherited conversation.
Give it the request, entry point, relevant prior knowledge the reader
already has, safety boundaries and this protocol:

> Read the supplied entry first, even if it is a catalogued document.
> Wait for each result before choosing the next read. If you need another
> document, consult the catalog first when available.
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

Lead with the verdict. For the content review, report only issues unless
a full line-by-line account was requested. Cite the file and line range,
the affected action or reader need, the cost and the smallest useful
change. After a fix, rerun the affected scenario with fresh context.
