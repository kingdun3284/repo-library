# Test a reader's path

## Plan each scenario

1. Before inspecting the layout, record each planned scenario's request,
   entry, prior knowledge, observable success criteria and minimum information
   needed. Name any content the reader should be able to skip. For tests
   prompted by static review, disclose prior exposure in the audit report only.
2. Inspect the layout by tracing links from the entry, noting missing connections.
3. Map the minimum information to files or sections before testing,
   including acceptable alternatives and conditional steps. Mark which
   sections should stay unloaded unless their condition is met.

## Observe independent readers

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

## Evaluate the evidence

1. Inspect tool calls and results directly. In Codex, read the child thread
   with outputs enabled, checking pagination and truncation. Self-reports
   are insufficient.
2. Record ordered paths and returned sections, distinguishing listings,
   search snippets, full reads and automatic context. A script scanning
   a file does not establish that the reader saw it. Check the returned
   text against both the required and skippable content. A reader can
   open only the right files and still receive an entire unused procedure.
3. Rerun with a fresh reader if a trace bypasses the entry or bundles
   document reads. Discard the invalid trace.
4. Mark affected checks unverified if clean sessions or traces are
   unavailable or evidence is missing. If automatic context obscures a
   navigation choice, mark that choice unverified. Still assess the
   content known to have loaded. Retain static findings.
5. Repeat ambiguous detours with a new reader before attributing them to
   the documentation.
6. Compare observed and expected paths, accepting justified detours and
   equivalent routes. Never infer attention from access or score by file
   count alone.
7. Report the controlled navigation test's outcome separately from reading
   efficiency. Cite trace evidence for avoidable reading, guessing or missed
   verification. Distinguish content the layout forces on readers from
   optional detours. This test cannot explain unrestricted batching behaviour.
