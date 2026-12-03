// /app-Seite: kurze Anpreisung, echte Screenshots, keine verbotenen Versprechen.
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const page = path.join(root, 'app/[locale]/(seiten)/app/page.tsx')
const deApp = path.join(root, 'messages/de/app.json')
const bilderDir = path.join(root, 'public/images/app')

const BILDER = [
  'dashboard-sidebar.webp',
  'werkzeuge.webp',
  'entscheidungen.webp',
  'wissen.webp',
  'aufgaben.webp',
]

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

test('messages/de/app.json bleibt kurz, ehrlich und ohne erfundene Zahlen', () => {
  const s = fs.readFileSync(deApp, 'utf8')
  assert.match(s, /15 Werkzeuge/)
  assert.match(s, /11 Sprachen/)
  assert.match(s, /Meinungsbild/)
  assert.match(s, /Neue Konten brauchen immer einen Zugangscode\./)
  assert.match(s, /app\.b-t-m-m\.com/)
  assert.match(s, /Arbeitsabsprache ohne Rechtswirkung/)
  assert.match(s, /Zur App öffnen/)
  assert.doesNotMatch(s, /Sample cell data/)
  assert.doesNotMatch(s, /4 Aktive Mitglieder/)
  assert.doesNotMatch(s, /Berlin/)
})

test('app/page.tsx hat den App-öffnen-Knopf im Hero vor den Screenshots', () => {
  const s = fs.readFileSync(page, 'utf8')
  const start = s.indexOf('export default async function Seite')
  assert.ok(start !== -1, 'Seitenkomponente nicht gefunden')
  const jsx = s.slice(start)
  const knopf = jsx.indexOf("t('knopfApp')")
  const heroBild = jsx.indexOf('dashboard-sidebar.webp')
  const screens = jsx.indexOf('{SCREENS.map')
  assert.ok(knopf !== -1 && heroBild !== -1 && screens !== -1)
  assert.ok(knopf < heroBild, 'Knopf steht vor dem Haupt-Screenshot')
  assert.ok(heroBild < screens, 'Haupt-Screenshot steht vor den Funktions-Screens')
  assert.match(s, /https:\/\/app\.b-t-m-m\.com/)
  assert.match(s, /target="_blank"/)
  assert.match(s, /rel="noopener noreferrer"/)
  assert.match(s, /className="btmm-knopf"/)
  assert.doesNotMatch(s, /console\./)
})

test('alle eingebundenen App-Screenshots existieren und sind nicht leer', () => {
  const s = fs.readFileSync(page, 'utf8')
  for (const name of BILDER) {
    assert.match(s, new RegExp(`/images/app/${name.replace('.', '\\.')}`))
    const p = path.join(bilderDir, name)
    assert.ok(fs.existsSync(p), `fehlt: ${name}`)
    assert.ok(fs.statSync(p).size > 1000, `leer oder zu klein: ${name}`)
  }
})

test('page.tsx und messages/*/app.json bewerben keine verbotenen Begriffe und enthalten keine Emojis', () => {
  const dateien = [page, ...appJsonDateien()]
  assert.equal(appJsonDateien().length, 11, 'genau 11 Sprachen')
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

test('neue Konten brauchen immer einen Zugangscode, nicht zurzeit einen Einladungscode', () => {
  const de = fs.readFileSync(deApp, 'utf8')
  assert.match(de, /Neue Konten brauchen immer einen Zugangscode\./)
  const messagesDir = path.join(root, 'messages')
  const treffer = []
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name)
      if (e.isDirectory()) walk(p)
      else if (e.isFile()) {
        const s = fs.readFileSync(p, 'utf8')
        if (s.includes('zurzeit einen Einladungscode') || s.includes('aktuell einen Einladungscode')) {
          treffer.push(path.relative(root, p))
        }
      }
    }
  }
  walk(messagesDir)
  assert.deepEqual(treffer, [])
})
