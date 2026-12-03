// /app-Seite: belegter Funktionsumfang, keine verbotenen Versprechen.
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const page = path.join(root, 'app/[locale]/(seiten)/app/page.tsx')
const deApp = path.join(root, 'messages/de/app.json')

function appJsonDateien() {
  return fs
    .readdirSync(path.join(root, 'messages'), { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => path.join(root, 'messages', e.name, 'app.json'))
    .filter((p) => fs.existsSync(p))
}

const EMOJI_RE =
  /[\u{2300}-\u{23FF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{1F000}-\u{1FAFF}\u{E0020}-\u{E007F}]/gu

const VERBOTEN = [
  'DATEV',
  'Dividende',
  'Hofladen',
  'KI-Generator',
  'Demo-Modus',
  'Selbstregistrierung',
]

test('messages/de/app.json enthält die sechs Themenbereiche und Kernfakten', () => {
  const s = fs.readFileSync(deApp, 'utf8')
  assert.match(s, /Gemeinschaft, Einstieg und Zellen/)
  assert.match(s, /Wissen, Austausch und Entscheidungen/)
  assert.match(s, /Projekte, Werkzeuge und Baukasten/)
  assert.match(s, /Betrieb, Kunden und Termine/)
  assert.match(s, /Alltag, Sprachen, Mobil und Sicherheit/)
  assert.match(s, /Zugang und Rahmen/)
  assert.match(s, /15 Werkzeug-Module/)
  assert.match(s, /11 Sprachen/)
  assert.match(s, /Meinungsbild/)
  assert.match(s, /Einladungscode/)
  assert.match(s, /app\.b-t-m-m\.com/)
  assert.match(s, /keinen Anspruch auf Aufnahme/)
  assert.match(s, /Arbeitsabsprache ohne Rechtswirkung/)
})

test('app/page.tsx bildet alle sechs Bereiche ab und nutzt Lucide-Icons korrekt', () => {
  const s = fs.readFileSync(page, 'utf8')
  for (const k of ['gemeinschaft', 'wissen', 'werkzeuge', 'betrieb', 'alltag']) {
    assert.match(s, new RegExp(`schluessel: '${k}'`))
  }
  assert.match(s, /zugangTitel/)
  assert.match(s, /https:\/\/app\.b-t-m-m\.com/)
  assert.match(s, /color="currentColor"/)
  assert.match(s, /aria-hidden="true"/)
  assert.doesNotMatch(s, /console\./)
})

test('page.tsx und messages/*/app.json bewerben keine verbotenen Begriffe und enthalten keine Emojis', () => {
  const dateien = [page, ...appJsonDateien()]
  assert.ok(dateien.length >= 3, 'mindestens page.tsx sowie de- und en-app.json')
  const treffer = []
  for (const f of dateien) {
    const s = fs.readFileSync(f, 'utf8')
    const rel = path.relative(root, f)
    for (const wort of VERBOTEN) {
      if (s.includes(wort)) treffer.push(`${rel}: ${wort}`)
    }
    const emojis = s.match(EMOJI_RE)
    if (emojis) treffer.push(`${rel}: Emoji ${[...new Set(emojis)].join(' ')}`)
    if (/"Neu"/.test(s) || /'Neu'/.test(s)) treffer.push(`${rel}: Neu-Label`)
  }
  assert.deepEqual(treffer, [])
})

test('alle messages/*/app.json haben dieselbe Schlüsselstruktur wie de', () => {
  const de = JSON.parse(fs.readFileSync(deApp, 'utf8'))
  const baum = (obj, prefix = '') =>
    Object.entries(obj).flatMap(([k, v]) => {
      const p = prefix ? `${prefix}.${k}` : k
      return typeof v === 'object' && v !== null ? [p, ...baum(v, p)] : [p]
    })
  const soll = baum(de)
  const abweichungen = []
  for (const f of appJsonDateien()) {
    const ist = baum(JSON.parse(fs.readFileSync(f, 'utf8')))
    const rel = path.relative(root, f)
    const fehlt = soll.filter((k) => !ist.includes(k))
    const extra = ist.filter((k) => !soll.includes(k))
    if (fehlt.length || extra.length) {
      abweichungen.push(`${rel}: fehlt=${fehlt.join(',') || '–'} extra=${extra.join(',') || '–'}`)
    }
  }
  assert.deepEqual(abweichungen, [])
})

test('der App-öffnen-Link steht im Eingangsbereich vor den Funktionsbereichen', () => {
  const s = fs.readFileSync(page, 'utf8')
  const start = s.indexOf('export default async function Seite')
  assert.ok(start !== -1, 'Seitenkomponente nicht gefunden')
  const jsx = s.slice(start)
  const einleitung = jsx.indexOf("t('einleitung')")
  const bereiche = jsx.indexOf('{BEREICHE.map')
  assert.ok(einleitung !== -1 && bereiche !== -1 && einleitung < bereiche, 'Einleitung steht vor den Funktionsbereichen')
  const hero = jsx.slice(einleitung, bereiche)
  assert.match(hero, /t\('knopfApp'\)/)
  assert.match(hero, /href=\{APP_URL\}|AppOeffnenKnopf/)
  assert.match(s, /https:\/\/app\.b-t-m-m\.com/)
  assert.match(s, /target="_blank"/)
  assert.match(s, /rel="noopener noreferrer"/)
})
