// Cloudflare Pages runs this check before publishing public/.
import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { Script } from 'node:vm'

const read = name => readFileSync(join('public', name), 'utf8')
const html = read('index.html')
const css = read('site.css')
const matches = (text, pattern) => Array.from(text.matchAll(pattern), m => m[1])
const ids = matches(html, /\bid="([^"]+)"/g)
assert.equal(new Set(ids).size, ids.length, 'Duplicate HTML ID')
assert.match(html, /<h1\b/)
assert.match(html, /<link rel="canonical" href="https:\/\/houseofgyi\.com\/">/)
assert.doesNotMatch(html, /\bnoindex\b/i)

const references = [
  ...matches(html, /\b(?:src|href)="([^"]+)"/g),
  ...matches(css, /url\(\s*["']?([^"')]+)/g)
]
for (const ref of references) {
  if (ref.startsWith('#')) {
    assert.ok(ids.includes(ref.slice(1)), 'Missing target ' + ref)
    continue
  }
  if (/^(https:|mailto:|data:)/i.test(ref)) continue
  const file = ref.split(/[?#]/)[0]
  assert.ok(!file.split('/').includes('..'), 'Path outside site ' + file)
  const stat = statSync(join('public', file))
  assert.ok(stat.isFile() && stat.size, 'Empty asset ' + file)
}
const scripts = matches(html, /<script\b[^>]*\bsrc="([^"]+)"/g)
for (const file of scripts) new Script(read(file), { filename: file })
const cases = read('cases.js').match(/const caseFiles\s*=\s*(\[[\s\S]*\]);\s*$/)
assert.ok(cases, 'Missing case library')
const briefs = JSON.parse(cases[1])
assert.ok(briefs.length, 'Empty case library')
for (const index of matches(html, /data-brief="(\d+)"/g)) {
  assert.ok(briefs[index], 'Missing brief ' + index)
}
for (const brief of briefs) {
  for (const finding of brief.findings) {
    for (const n of finding.cites) {
      assert.ok(brief.evidence[n - 1], 'Missing citation in ' + brief.title)
    }
  }
}
console.log('Site checks passed for', references.length, 'references,', scripts.length, 'scripts and', briefs.length, 'briefs.')
