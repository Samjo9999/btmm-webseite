// /was-du-sparst: Meta-Titel, Beschreibung und JSON-LD kommen unter en und fr aus common.json (nicht deutsch).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const lies = (p) => fs.readFileSync(path.join(root, p), 'utf8')
const common = (l) => JSON.parse(lies(`messages/${l}/common.json`))
const DEUTSCH = /Was du sparst|Rechenbeispiele|Was bringt es|Einkauf|Werkzeug|Genossenschaft/

for (const l of ['en', 'fr']) {
  test(`${l}: Meta-Titel und seiten.wasDuSparst.beschreibung, nicht deutsch`, () => {
    const t = common(l).seiten.wasDuSparst
    const titel = lies('lib/seitenTexte.ts').match(new RegExp(`${l}: \\{ wasDuSparst: '([^']+)'`))?.[1]
    assert.ok(titel && titel.length > 10, 'titel fehlt')
    assert.doesNotMatch(titel, DEUTSCH)
    assert.ok(t.beschreibung && t.beschreibung.length > 40, 'beschreibung fehlt')
    assert.doesNotMatch(t.beschreibung, DEUTSCH)
    assert.match(t.beschreibung, /240/, 'Zahl 240 muss stehen bleiben')
  })
}

test('Seite nutzt die übersetzten Texte für Meta und JSON-LD', () => {
  const src = lies('app/[locale]/was-du-sparst/page.tsx')
  assert.match(src, /seitenMeta\('wasDuSparst', params\.locale, seiteMetaText\(/)
  assert.match(src, /meta\?\.titel \?\? SEITEN\.wasDuSparst\.titel/)
  assert.match(src, /meta\?\.beschreibung \?\? SEITEN\.wasDuSparst\.beschreibung/)
})

test('seiteMetaText: Fallback auf Deutsch, wenn der Titel fehlt (kein Sprachmix)', () => {
  const src = lies('lib/seitenTexte.ts')
  assert.match(src, /locale === 'de'\) return undefined/)
  assert.match(src, /titel && beschreibung \? \{ titel, beschreibung \} : undefined/)
})
