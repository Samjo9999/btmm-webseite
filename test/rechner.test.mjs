import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { RECHNER, RECHNER_DIR, downloadPfad, groesseKb } from '../lib/rechner.mjs'
import { SITEMAP_PFADE } from '../lib/sitemap-daten.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const LOCALES = ['de', 'en', 'zh', 'es', 'hi', 'ar', 'bn', 'pt', 'ru', 'ja', 'fr']
const lese = (rel) => readFileSync(join(root, rel), 'utf8')
const json = (rel) => JSON.parse(lese(rel))

test('jede Rechner-Datei liegt unter public/downloads/rechner, Größe stimmt, gültiges xlsx (ZIP)', () => {
  const dir = join(root, 'public', RECHNER_DIR)
  const ids = new Set()
  for (const r of RECHNER) {
    assert.ok(!ids.has(r.id), `doppelte id ${r.id}`)
    ids.add(r.id)
    assert.match(r.datei, /\.xlsx$/)
    const pfad = join(dir, r.datei)
    assert.ok(existsSync(pfad), `fehlt: ${r.datei}`)
    const bytes = statSync(pfad).size
    assert.ok(bytes > 0)
    assert.equal(bytes, r.bytes, `Größe in lib/rechner.mjs weicht ab: ${r.datei}`)
    assert.equal(readFileSync(pfad).subarray(0, 2).toString('latin1'), 'PK')
    assert.equal(downloadPfad(r), `/downloads/rechner/${r.datei}`)
    assert.ok(existsSync(join(root, 'public', 'pdf', `${r.dokument.slug}.pdf`)), `PDF fehlt: ${r.dokument.slug}`)
  }
  const dateien = readdirSync(dir).filter((f) => /\.(xlsx|xlsm|xls|ods)$/i.test(f)).sort()
  assert.deepEqual(dateien, RECHNER.map((r) => r.datei).sort(), 'Ordner und Liste stimmen nicht überein')
})

test('Es sind genau 11 Rechner; Nr. 20 fehlt bewusst, Nr. 19 ist die Fassung v1.23.1', () => {
  assert.equal(RECHNER.length, 11)
  assert.ok(!RECHNER.some((r) => r.id === 'berufe' || /^20_/.test(r.datei)))
  const soziale = RECHNER.find((r) => r.id === 'soziale')
  assert.equal(soziale.datei, '19_BtMM_Soziale_Zahlen_v1_23_1.xlsx')
  assert.ok(!RECHNER.some((r) => /v1_18_0/.test(r.datei)))
  for (const loc of LOCALES) assert.ok(!('berufe' in json(`messages/${loc}/rechner.json`).items), `berufe noch in ${loc}`)
})

test('Größenanzeige in KB nutzt lateinische Ziffern', () => {
  assert.equal(groesseKb(1024, 'de'), '1,0 KB')
  assert.equal(groesseKb(1024, 'en'), '1.0 KB')
  assert.match(groesseKb(143428, 'ar'), /^[0-9.,]+ KB$/u)
})

test('rechner.json: alle 11 Sprachen haben dieselben Schlüssel und nichts ist leer', () => {
  const ref = json('messages/de/rechner.json')
  const refUi = Object.keys(ref.ui).sort()
  const refItems = RECHNER.map((r) => r.id).sort()
  assert.deepEqual(Object.keys(ref.items).sort(), refItems)
  for (const loc of LOCALES) {
    const m = json(`messages/${loc}/rechner.json`)
    assert.deepEqual(Object.keys(m.ui).sort(), refUi, `ui-Schlüssel ${loc}`)
    assert.deepEqual(Object.keys(m.items).sort(), refItems, `items ${loc}`)
    for (const [k, v] of Object.entries(m.ui)) assert.ok(typeof v === 'string' && v.trim().length > 0, `${loc} ui.${k} leer`)
    for (const id of refItems) {
      assert.deepEqual(Object.keys(m.items[id]).sort(), ['titel', 'was', 'wie'], `${loc} ${id}`)
      for (const f of ['titel', 'was', 'wie']) {
        assert.ok(m.items[id][f].trim().length > 20 || f === 'titel', `${loc} ${id}.${f} zu kurz`)
        assert.doesNotMatch(m.items[id][f], /[{}]/, `${loc} ${id}.${f}: geschweifte Klammern`)
      }
    }
    for (const k of ['blaetter', 'download_aria', 'dokument']) assert.match(m.ui[k], /\{(n|titel|nr)\}/, `${loc} ui.${k} ohne Platzhalter`)
    const nav = json(`messages/${loc}/common.json`).nav.rechner
    assert.ok(nav && nav.length > 0, `nav.rechner fehlt in ${loc}`)
  }
  assert.equal(json('messages/de/common.json').nav.rechner, 'Rechner')
})

test('Texte nennen Zweck und Handhabung, keine Emojis, kein „Neu“-Etikett, kein console', () => {
  const emoji = /\p{Extended_Pictographic}/u
  for (const loc of LOCALES) {
    const roh = lese(`messages/${loc}/rechner.json`)
    assert.doesNotMatch(roh, emoji, `Emoji in ${loc}`)
  }
  const de = json('messages/de/rechner.json')
  assert.match(de.ui.was_titel, /berechnet/)
  assert.match(de.ui.wie_titel, /handhabt|benutz|verwend/i)
  assert.doesNotMatch(JSON.stringify(de), /\bNeu\b/)
  const page = lese('app/[locale]/(seiten)/rechner/page.tsx')
  assert.doesNotMatch(page, /console\./)
  assert.match(page, /download=\{r\.datei\}/)
})

test('/rechner ist in Register, Sitemap, Header, Footer und i18n eingetragen', () => {
  assert.ok(SITEMAP_PFADE.includes('/rechner'))
  assert.match(lese('lib/seiten.ts'), /pfad: '\/rechner'/)
  assert.match(lese('components/Header.tsx'), /href: '\/rechner', label: t\('nav\.rechner'\)/)
  assert.match(lese('components/Footer.tsx'), /href: '\/rechner'/)
  assert.match(lese('i18n.ts'), /loadMessages\('rechner'\)/)
  assert.ok(existsSync(join(root, 'app', '[locale]', '(seiten)', 'rechner', 'page.tsx')))
})
