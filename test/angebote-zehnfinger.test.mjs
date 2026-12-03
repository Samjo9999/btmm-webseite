// /angebote: 10-Finger-Trainer als Windows-Download, direkter Installer-Link, alle 11 Sprachen.
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const page = path.join(root, 'app/[locale]/(seiten)/angebote/page.tsx')
const komponente = path.join(root, 'components/ZehnfingerTrainerKarte.tsx')
const accordion = path.join(root, 'components/AngeboteAccordion.tsx')
const suche = path.join(root, 'components/AngeboteSuche.tsx')
const deAngebote = path.join(root, 'messages/de/angebote.json')
const installer = path.join(root, 'public/downloads/10-Finger_0.1.0_x64-setup.exe')

const INSTALLER_HREF = '/downloads/10-Finger_0.1.0_x64-setup.exe'
const INSTALLER_FILENAME = '10-Finger_0.1.0_x64-setup.exe'
const VERBOTENE_URL = 'zehnfinger-trainer.vercel.app'

const EMOJI_RE =
  /[\u{2300}-\u{23FF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{1F000}-\u{1FAFF}\u{E0020}-\u{E007F}]/gu

const TRAINER_KEYS = ['titel', 'status', 'beschreibung', 'cta']

const VERBOTEN = [
  'fly.io',
  'fly.dev',
  '.fly.dev',
  'myshopify.com',
  'Jetzt kaufen',
  'Buy now',
  'zehnfinger-trainer.vercel.app',
]

function angeboteJsonDateien() {
  return fs
    .readdirSync(path.join(root, 'messages'), { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => path.join(root, 'messages', e.name, 'angebote.json'))
    .filter((p) => fs.existsSync(p))
}

function baum(obj, prefix = '') {
  return Object.entries(obj).flatMap(([k, v]) => {
    const p = prefix ? `${prefix}.${k}` : k
    return typeof v === 'object' && v !== null ? [p, ...baum(v, p)] : [p]
  })
}

function trainerText(obj) {
  return TRAINER_KEYS.map((k) => obj.zehnfinger[k]).join('\n')
}

test('genau 11 Locale-Dateien messages/*/angebote.json existieren', () => {
  assert.equal(angeboteJsonDateien().length, 11, 'genau 11 Sprachen')
})

test('messages/de/angebote.json beschreibt den Windows-Download ehrlich und vollständig', () => {
  const de = JSON.parse(fs.readFileSync(deAngebote, 'utf8'))
  assert.equal(de.zehnfinger.titel, '10-Finger-Trainer')
  assert.equal(de.zehnfinger.status, 'Windows-Download')
  assert.match(de.zehnfinger.beschreibung, /Kostenloser 10-Finger-Schreibtrainer/)
  assert.match(de.zehnfinger.beschreibung, /Windows/)
  assert.match(de.zehnfinger.beschreibung, /64-Bit-Installer/)
  assert.match(de.zehnfinger.beschreibung, /2,2 MB/)
  assert.match(de.zehnfinger.beschreibung, /QWERTZ/)
  assert.match(de.zehnfinger.beschreibung, /farbiger Fingerführung/)
  assert.match(de.zehnfinger.beschreibung, /aktuell zu tippenden Buchstaben/)
  assert.match(de.zehnfinger.beschreibung, /ohne Anmeldung/)
  assert.match(de.zehnfinger.beschreibung, /lokal/)
  assert.doesNotMatch(de.zehnfinger.beschreibung, /Browser/)
  assert.equal(de.zehnfinger.cta, 'Für Windows herunterladen (EXE)')
})

test('alle messages/*/angebote.json haben dieselbe Schlüsselstruktur wie de', () => {
  const de = JSON.parse(fs.readFileSync(deAngebote, 'utf8'))
  const soll = baum(de)
  const abweichungen = []
  for (const f of angeboteJsonDateien()) {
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

test('alle Trainer-Texte enthalten Pflichtbegriffe, keine leeren Werte', () => {
  const abweichungen = []
  for (const f of angeboteJsonDateien()) {
    const obj = JSON.parse(fs.readFileSync(f, 'utf8'))
    const rel = path.relative(root, f)
    for (const k of TRAINER_KEYS) {
      const v = obj.zehnfinger?.[k]
      if (typeof v !== 'string' || !v.trim()) abweichungen.push(`${rel}: leerer Key zehnfinger.${k}`)
    }
    const text = trainerText(obj)
    if (!text.includes('QWERTZ')) abweichungen.push(`${rel}: QWERTZ fehlt`)
    if (!text.includes('Windows')) abweichungen.push(`${rel}: Windows fehlt`)
    if (!/\bEXE\b/.test(text) && !text.includes('（EXE）')) {
      abweichungen.push(`${rel}: EXE fehlt im CTA`)
    }
  }
  assert.deepEqual(abweichungen, [])
})

test('Trainer-Texte, Komponente und Seite ohne verbotene Links, Neu-Labels und Emojis', () => {
  const dateien = [page, komponente, ...angeboteJsonDateien()]
  const treffer = []
  for (const f of dateien) {
    const s = fs.readFileSync(f, 'utf8')
    const rel = path.relative(root, f)
    for (const wort of VERBOTEN) {
      if (s.toLowerCase().includes(wort.toLowerCase())) treffer.push(`${rel}: ${wort}`)
    }
    const emojis = s.match(EMOJI_RE)
    if (emojis) treffer.push(`${rel}: Emoji ${[...new Set(emojis)].join(' ')}`)
    if (/"Neu"/.test(s) || /'Neu'/.test(s) || />Neu</.test(s)) treffer.push(`${rel}: Neu-Label`)
  }
  assert.deepEqual(treffer, [])
})

test('Seite bindet die Trainer-Karte ein; Komponente verlinkt auf den Windows-Installer-Download', () => {
  const seite = fs.readFileSync(page, 'utf8')
  assert.match(seite, /ZehnfingerTrainerKarte/)
  assert.doesNotMatch(seite, /console\./)
  assert.doesNotMatch(seite, /zehnfinger-trainer\.vercel\.app/)

  const s = fs.readFileSync(komponente, 'utf8')
  assert.match(s, /zehnfinger\.status/)
  assert.match(s, /zehnfinger\.titel/)
  assert.match(s, /zehnfinger\.beschreibung/)
  assert.match(s, /zehnfinger\.cta/)
  assert.match(s, /Keyboard/)
  assert.match(s, /Download/)
  assert.match(s, /aria-hidden="true"/)
  assert.doesNotMatch(s, /target="_blank"/)
  assert.doesNotMatch(s, /ExternalLink/)
  assert.doesNotMatch(s, /zehnfinger-trainer\.vercel\.app/)
  assert.match(s, /href=\{ZEHNFINGER_INSTALLER_HREF\}/)
  assert.match(s, /download=\{ZEHNFINGER_INSTALLER_FILENAME\}/)
  assert.ok(s.includes(INSTALLER_HREF), `exakter Pfad ${INSTALLER_HREF}`)
  assert.ok(s.includes(INSTALLER_FILENAME), `exakter Dateiname ${INSTALLER_FILENAME}`)
  assert.doesNotMatch(s, /fly\.io/)
  assert.doesNotMatch(s, /fly\.dev/)
  assert.doesNotMatch(s, /console\./)
})

test('kein Fly.io-, Vercel- oder Preview-Link im angebote-relevanten Quellcode', () => {
  const treffer = []
  const kandidaten = [page, komponente, accordion, suche, ...angeboteJsonDateien()]
  for (const f of kandidaten) {
    const s = fs.readFileSync(f, 'utf8')
    const rel = path.relative(root, f)
    if (/fly\.io|fly\.dev/i.test(s)) treffer.push(`${rel}: Fly.io`)
    if (s.includes(VERBOTENE_URL)) treffer.push(`${rel}: ${VERBOTENE_URL}`)
    const urls = s.match(/https?:\/\/[^\s"'`]+/g) || []
    for (const u of urls) {
      if (/zehnfinger/i.test(u)) treffer.push(`${rel}: verbotene Trainer-URL ${u}`)
    }
  }
  assert.deepEqual(treffer, [])
})

test('public/downloads/10-Finger_0.1.0_x64-setup.exe existiert und ist groesser als 1.000.000 Bytes', () => {
  assert.ok(fs.existsSync(installer), `Installer fehlt: ${installer}`)
  const groesse = fs.statSync(installer).size
  assert.ok(groesse > 1_000_000, `Installer zu klein: ${groesse} Bytes`)
})
