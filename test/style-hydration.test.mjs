import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

// React maskiert Textkinder von <style> auf dem Server. CSS mit ">" gehört
// deshalb in dangerouslySetInnerHTML, sonst bricht die Hydration.
test('Geldfluss-CSS wird unmaskiert eingesetzt', () => {
  const quelle = readFileSync(new URL('../components/btmm/GeldflussDiagramm.tsx', import.meta.url), 'utf8')
  assert.match(quelle, /<style dangerouslySetInnerHTML=\{\{ __html: css \}\} \/>/)
  assert.doesNotMatch(quelle, /<style>\{css\}<\/style>/)
})
