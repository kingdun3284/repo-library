import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { after, test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { BEGIN, EDITION, END, main, parseCover, replaceBlock } from './repo-library.mjs'

const script = fileURLToPath(new URL('./repo-library.mjs', import.meta.url))
const roots = []
after(() => {
  for (const root of roots) rmSync(root, { recursive: true, force: true })
})

function repository(files) {
  const root = mkdtempSync(path.join(tmpdir(), 'repo-library-'))
  roots.push(root)
  execFileSync('git', ['init', '-q'], { cwd: root })
  for (const [file, text] of Object.entries(files)) {
    mkdirSync(path.dirname(path.join(root, file)), { recursive: true })
    writeFileSync(path.join(root, file), text)
  }
  return root
}

function run(root, mode) {
  try {
    return { code: 0, output: execFileSync('node', [script, mode], { cwd: root, encoding: 'utf8', stdio: 'pipe' }) }
  } catch (error) {
    return { code: error.status, output: `${error.stdout}${error.stderr}` }
  }
}

const cover = (trigger) => `---\nread-when: ${trigger}\n---\n\n# Title\n`

test('a cover gives one nonempty reading condition', () => {
  assert.deepEqual(parseCover(cover('Before deployment.')), { trigger: 'Before deployment.' })
  assert.match(parseCover('# Title').error, /missing cover/)
  assert.match(parseCover('---\n---').error, /no read-when/)
  assert.match(parseCover('---\nread-when: A.').error, /not closed/)
  assert.match(parseCover(cover('  ')).error, /empty/)
  assert.match(parseCover(cover('A.\nread-when: B.')).error, /repeats/)
  assert.match(parseCover(cover('A.\ntitle: Test\nread-when: B.')).error, /repeats/)
  assert.match(parseCover(cover('|\n  Multiple lines.')).error, /quote/)
  assert.match(parseCover(cover('>\n  Multiple lines.')).error, /quote/)
  assert.match(parseCover('---\nmetadata:\n  read-when: Nested.\n---').error, /no read-when/)
  assert.match(parseCover('---\ntitle: Only\n---\nread-when: In body.').error, /no read-when/)
})

test('a plain reading condition cannot silently continue onto another line', () => {
  assert.match(parseCover(cover('When editing payments\n  and refunds.')).error, /single-line/)
  assert.match(parseCover(cover('When editing payments\n\n  and refunds.')).error, /single-line/)
  assert.deepEqual(parseCover(cover('When editing.\n  # note\ninfo:\n  owner: Sam')), { trigger: 'When editing.' })
})

test('only the top-level read-when controls the catalog', () => {
  const document = `---
title: Refund policy
# read-when: Comment
tags:
  - payments
metadata:
  read-when: Nested condition
read-when: "When editing API: refunds."
until: Legacy condition
summary: |
  read-when: Part of the summary
---

# Refunds
`
  const root = repository({
    'AGENTS.md': `${BEGIN}\n${END}\n`,
    'docs/refunds.md': document,
  })
  assert.equal(run(root, 'write').code, 0)
  const catalog = readFileSync(path.join(root, 'AGENTS.md'), 'utf8')
  assert.match(catalog, /- When editing API: refunds\. \[`docs\/refunds.md`\]/)
  assert.doesNotMatch(catalog, /Refund policy|Legacy condition|Nested condition|Part of the summary/)
  assert.equal(run(root, 'check').code, 0)
  assert.equal(readFileSync(path.join(root, 'docs/refunds.md'), 'utf8'), document)
})

test('unrelated malformed metadata does not affect the reading condition', () => {
  const source = '---\ntags: [broken\nread-when: When editing.\nother: "unclosed\n---'
  assert.deepEqual(parseCover(source), { trigger: 'When editing.' })
  assert.match(parseCover(source.replace('When editing.', '""')).error, /empty/)
})

test('quoted triggers preserve punctuation', () => {
  assert.match(parseCover(cover('Before deploys: API only.')).error, /quote this value/)
  assert.equal(parseCover(cover('"Before deploys: API only."')).trigger, 'Before deploys: API only.')
  assert.equal(parseCover(cover("'It''s: quoted.'")).trigger, "It's: quoted.")
})

test('the documented cover preserves punctuation in the generated catalog', () => {
  const spec = readFileSync(new URL('./docs/specification.md', import.meta.url), 'utf8')
  const example = spec.match(/```markdown\r?\n([\s\S]*?)```/)?.[1]
  assert.ok(example, 'missing cover example in the specification')
  const expected = JSON.parse(example.match(/^read-when: (.+)$/m)[1])
  assert.ok(expected.includes(': '))
  const root = repository({
    'AGENTS.md': `${BEGIN}\n${END}\n`,
    'docs/api.md': example,
  })
  assert.equal(run(root, 'write').code, 0)
  const catalog = readFileSync(path.join(root, 'AGENTS.md'), 'utf8')
  assert.ok(catalog.includes('- ' + expected + ' [`docs/api.md`](docs/api.md)'))
  assert.equal(run(root, 'check').code, 0)
})

test('every document has its own entry, even next to a nested AGENTS.md', () => {
  const root = repository({
    'AGENTS.md': `${BEGIN}\n${END}\n`,
    'README.md': '# Project',
    'docs/parity/AGENTS.md': cover('When porting.'),
    'docs/parity/receipt.md': '# Receipt',
    'patches/AGENTS.md': cover('When patching.'),
    'patches/README.md': '# Patches',
  })
  assert.match(run(root, 'write').output, /docs\/parity\/receipt\.md: missing cover/)
  writeFileSync(path.join(root, 'docs/parity/receipt.md'), cover('When printing.'))
  assert.equal(run(root, 'write').code, 0)
  const text = readFileSync(path.join(root, 'AGENTS.md'), 'utf8')
  for (const [trigger, file] of [
    ['When porting.', 'docs/parity/AGENTS.md'],
    ['When printing.', 'docs/parity/receipt.md'],
    ['When patching.', 'patches/AGENTS.md'],
  ]) {
    assert.ok(text.includes(`- ${trigger} [\`${file}\`](${file})`))
  }
  assert.doesNotMatch(text, /README/)
})

test('the block replaces only the text between the markers', () => {
  assert.deepEqual(replaceBlock(`intro\n${BEGIN}\nold\n${END}\noutro\n`, `${BEGIN}\nnew\n${END}`), {
    text: `intro\n${BEGIN}\nnew\n${END}\noutro\n`,
  })
  assert.match(replaceBlock('no markers', 'x').error, /add the lines/)
  assert.match(replaceBlock(`${BEGIN}${END}${BEGIN}${END}`, 'x').error, /more than once/)
})

test('write fills the block from the covers and check then passes', () => {
  const root = repository({
    'AGENTS.md': `# Agent instructions\n\n${BEGIN}\n${END}\n`,
    'docs/guide.md': cover('Before changing anything.'),
  })
  assert.equal(run(root, 'check').code, 1)
  assert.equal(run(root, 'write').code, 0)
  const text = readFileSync(path.join(root, 'AGENTS.md'), 'utf8')
  assert.match(text, /^# Agent instructions\n\n<!-- repo-library:begin -->/)
  assert.match(text, /- Before changing anything\. \[`docs\/guide\.md`\]/)
  assert.deepEqual(run(root, 'check'), { code: 0, output: 'repo-library: covers and catalog are up to date\n' })
})

test('check fails on an invalid cover and names the file', () => {
  const root = repository({
    'AGENTS.md': `${BEGIN}\n${END}\n`,
    'docs/guide.md': '# No cover\n',
  })
  const result = run(root, 'check')
  assert.equal(result.code, 1)
  assert.match(result.output, /docs\/guide\.md: missing cover/)
})

test('check fails when a cover changed after the block was written', () => {
  const root = repository({
    'AGENTS.md': `${BEGIN}\n${END}\n`,
    'docs/guide.md': cover('Before changing anything.'),
  })
  run(root, 'write')
  writeFileSync(path.join(root, 'docs/guide.md'), cover('Before changing the guide.'))
  const result = run(root, 'check')
  assert.equal(result.code, 1)
  assert.match(result.output, /out of date/)
})

test('ignored files stay out of the catalog', () => {
  const root = repository({
    '.gitignore': 'docs/private/\n',
    'AGENTS.md': `${BEGIN}\n${END}\n`,
    'docs/guide.md': cover('Before changing anything.'),
    'docs/private/notes.md': '# No cover\n',
  })
  assert.equal(run(root, 'write').code, 0)
  assert.doesNotMatch(readFileSync(path.join(root, 'AGENTS.md'), 'utf8'), /private/)
})

test('an unknown command prints the usage', () => {
  assert.equal(main('list'), 2)
})

test('replacing upstream components keeps project rules and the audit links intact', () => {
  const directory = '.agents/skills/minimalist-audit'
  const skill = path.join(directory, 'SKILL.md')
  const guide = 'docs/documentation-design.md'
  const original = readFileSync(new URL(guide, import.meta.url), 'utf8')
  const policy = 'docs/review.md'
  const rules = cover('Before reviewing documentation.') + '\nLocal review practice.\n'
  const root = repository({
    'AGENTS.md': `Project rules\n${BEGIN}\n${END}\n`,
    'scripts/repo-library.mjs': readFileSync(script, 'utf8'),
    [policy]: rules,
    [guide]: cover('Before writing documentation.'),
    [skill]: 'Previous audit skill',
  })
  const local = mode => execFileSync('node', ['scripts/repo-library.mjs', mode], { cwd: root })
  local('write')

  cpSync(new URL(guide, import.meta.url), path.join(root, guide))
  cpSync(new URL(directory, import.meta.url), path.join(root, directory), { recursive: true })
  local('write')
  local('check')
  assert.equal(readFileSync(path.join(root, policy), 'utf8'), rules)
  const catalog = readFileSync(path.join(root, 'AGENTS.md'), 'utf8')
  assert.ok(catalog.startsWith('Project rules\n'))
  assert.ok(catalog.includes(`- ${parseCover(rules).trigger} [\`${policy}\`](${policy})`))
  assert.ok(catalog.includes(`repo-library ${EDITION}`))
  assert.match(catalog, /Before starting a task, read matching documents in full/)
  assert.doesNotMatch(catalog, /\.agents\/skills/)
  const installed = readFileSync(path.join(root, skill), 'utf8')
  assert.equal(readFileSync(path.join(root, guide), 'utf8'), original)
  assert.equal(installed, readFileSync(new URL(skill, import.meta.url), 'utf8'))
  assert.match(installed, /^name: minimalist-audit$/m)
  const links = Array.from(installed.matchAll(/\]\(([^)]+)\)/g),
    match => path.resolve(root, directory, match[1]))
  assert.ok(links.includes(path.join(root, guide)))
  for (const name of ['procedure.md', 'reference.md']) {
    const instructions = path.join(root, directory, 'references', name)
    assert.ok(links.includes(instructions))
    const source = new URL(directory + '/references/' + name, import.meta.url)
    const contents = readFileSync(instructions, 'utf8')
    assert.equal(contents, readFileSync(source, 'utf8'))
    assert.match(contents, /\]\(reader-test\.md\)/)
  }
  const protocol = path.join(directory, 'references/reader-test.md')
  const expected = readFileSync(new URL(protocol, import.meta.url), 'utf8')
  assert.ok(expected.trim())
  assert.equal(readFileSync(path.join(root, protocol), 'utf8'), expected)
  assert.ok(catalog.includes(`- ${parseCover(original).trigger} [\`${guide}\`](${guide})`))
})

test('the specification and committed catalog identify the current edition', () => {
  const catalog = readFileSync(new URL('./AGENTS.md', import.meta.url), 'utf8')
  const header = `<!-- repo-library ${EDITION} | Regenerate with \`node repo-library.mjs write\`. -->`
  assert.ok(catalog.split(/\r?\n/).includes(header))
  const spec = readFileSync(new URL('./docs/specification.md', import.meta.url), 'utf8')
  assert.ok(spec.split(/\r?\n/).includes(`# repo-library ${EDITION}`))
})

test('a leading UTF-8 BOM is ignored without relaxing cover validation', () => {
  for (const eol of ['\n', '\r\n']) {
    const text = '\uFEFF' + cover('When editing.').replaceAll('\n', eol)
    assert.deepEqual(parseCover(text), { trigger: 'When editing.' })
  }
  assert.match(parseCover('\uFEFF# No cover').error, /missing cover/)
  assert.match(parseCover('\uFEFF' + cover('')).error, /empty/)
})

test('replacing a CRLF block keeps surrounding bytes and never doubles carriage returns', () => {
  const text = `intro\r\n${BEGIN}\r\nold\r\n${END}\r\nfooter\n`
  const block = `${BEGIN}\r\nnew\r\n${END}`
  assert.equal(replaceBlock(text, block).text, text.replace('old', 'new'))
})

test('a CRLF checkout passes check and a real catalog update preserves CRLF', () => {
  const root = repository({
    'AGENTS.md': `\uFEFFLocal rules\n${BEGIN}\n${END}\nFooter\n`,
    'docs/guide.md': cover('When editing.'),
  })
  const file = path.join(root, 'AGENTS.md')
  assert.equal(run(root, 'write').code, 0)
  const checkout = readFileSync(file, 'utf8').replaceAll('\n', '\r\n')
  writeFileSync(file, checkout)
  assert.equal(run(root, 'check').code, 0)
  assert.match(run(root, 'write').output, /already up to date/)
  assert.equal(readFileSync(file, 'utf8'), checkout)

  const guide = path.join(root, 'docs/guide.md')
  const changed = '\uFEFF' + cover('When reviewing.').replaceAll('\n', '\r\n')
  writeFileSync(guide, changed)
  assert.match(run(root, 'check').output, /out of date/)
  assert.equal(run(root, 'write').code, 0)
  assert.equal(readFileSync(file, 'utf8'), checkout.replace('When editing.', 'When reviewing.'))
  assert.equal(readFileSync(guide, 'utf8'), changed)
  assert.equal(run(root, 'check').code, 0)
})
