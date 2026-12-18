---
name: minimalist-audit
description: Audit procedures and references statement by statement. Test reader navigation with clean-context readers and session traces when warranted.
---

# Minimalist audit

Keep the audit read-only unless changes were requested.

## Define reader needs before inspecting the layout

1. Classify each intended purpose in the request as procedural or reference
   using the [design guide](../../../docs/documentation-design.md).
   Resolve the link relative to this skill file's real location after
   following symlinks.
2. For each known reader need, record the entry, prior knowledge, request,
   observable success criteria and minimum information needed.
3. Compare contrasting tasks when in scope.

## Inspect all content, even without a scenario

1. Flag every document with independent purposes, including a procedure
   mixed with a standalone reference. All parts remain in scope.
2. For each flagged document, propose a split showing what goes where and
   how to link the parts.
3. Outline the actions and decisions in each procedure or the core messages
   in each reference.
4. Map every section and sentence to its reader need, including lists,
   tables and examples. Treat wrapped lines as one statement. Include
   prerequisites, conditions, cautions and verification at the relevant step.
5. Check each unit against the guide for necessity, relevance, placement,
   one action or message, clarity and ease of updating in isolation.
   What would removal cost? What is missing?
6. Check for duplication across documents and code.
7. Verify claims against implementation and approved decisions, flagging
   conflicts and anything that cannot be verified.

## Plan reader tests

1. Trace the links from each known entry, noting missing connections
   and what an adopting project actually receives from upstream.
2. Map required information to files or sections, including acceptable
   alternatives and conditional steps.
3. Select scenarios for independent readers across all parts.
   - For procedures, test each concrete task with a verifiable outcome.
   - For references, use static review by default. Test only when navigation
     or ambiguity warrants a concrete lookup with a verifiable answer.
   - Exclude exploration and familiarisation from reader tests. Never invent
     a task to justify a test.

## Test each selected scenario

1. Prepare disposable copies for changes. Keep real accounts and projects untouched.
2. Spawn one fresh subagent per scenario without inherited conversation.
   Supply only the request, entry, relevant prior knowledge, safety boundaries
   and the protocol below. Withhold the rubric, expected path and suspicions.

   > Read the supplied entry first, even if it is a catalogued document.
   > Wait for each result before choosing the next read. If you need another
   > document, consult the catalog first when available.
   > Return content from one file at a time. Do not parallelise reads or
   > batch previews. File listings and normal tools that scan multiple files
   > but return only status or diagnostics are allowed.

3. Inspect tool calls and results directly. In Codex, read the child thread
   with outputs enabled, checking pagination and truncation. Self-reports
   are insufficient.
4. Record ordered paths and returned sections, distinguishing listings,
   search snippets, full reads and automatic context. A script scanning
   a file does not establish that the reader saw it.
5. Rerun with a fresh reader if a trace bypasses the entry or bundles
   document reads. Discard the invalid trace.
6. Mark affected checks unverified if clean sessions or traces are
   unavailable, evidence is missing or preloaded content obscures a choice.
   Retain static findings.
7. Repeat ambiguous detours with a new reader before attributing them to
   the documentation.
8. Compare observed and expected paths, accepting justified detours and
   equivalent routes. Never infer attention from access or score by file
   count alone.

## Report

1. Lead with the verdict.
2. Report only content issues unless a full account was requested. Cite
   file and line range, affected action or reader need, cost and smallest
   useful fix, including any split plan.
3. Report each controlled navigation test's outcome separately from reading
   efficiency. Cite trace evidence for avoidable reading, guessing or missed
   verification. This test cannot explain unrestricted batching behaviour.
4. After a fix, repeat affected checks using fresh context for reader tests.
