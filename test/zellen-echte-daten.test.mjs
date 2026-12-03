// Verhindert erfundene Sample-Daten auf /zellen (keine Berlin-Zelle, keine erfundenen Mitgliederzahlen).
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const pagePfad = path.join(root, 'app/[locale]/(seiten)/zellen/page.tsx')
const messagesDir = path.join(root, 'messages')

function zellenJsonPfade() {
  return fs
    .readdirSync(messagesDir, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => path.join(messagesDir, e.name, 'zellen.json'))
    .filter((p) => fs.existsSync(p))
}

function lese(p) {
  return fs.readFileSync(p, 'utf8')
}

const VERBOTEN = [
  [/Sample cell data/i, 'Sample cell data'],
  [/\bBerlin\b/, 'Berlin'],
  [/4 Aktive Mitglieder/, '4 Aktive Mitglieder'],
  [/4 Mitglieder/, '4 Mitglieder'],
  [/2 Zellen/, '2 Zellen'],
  [/5 Fachbereiche/, '5 Fachbereiche'],
]

test('zellen/page.tsx und alle messages/*/zellen.json: keine Sample-Daten', () => {
  const dateien = [pagePfad, ...zellenJsonPfade()]
  assert.ok(zellenJsonPfade().length >= 11, 'Es fehlen Locale-Dateien messages/*/zellen.json')
  const treffer = []
  for (const datei of dateien) {
    const text = lese(datei)
    for (const [muster, name] of VERBOTEN) {
      if (muster.test(text)) treffer.push(`${path.relative(root, datei)}: ${name}`)
    }
  }
  assert.deepEqual(treffer, [])
})

test('zellen/page.tsx: kein erfundener Zellen-Status Aktiv, kein Sample-Array', () => {
  const src = lese(pagePfad)
  assert.doesNotMatch(src, /Sample cell data/i)
  assert.doesNotMatch(src, /status:\s*['"]aktiv['"]/)
  assert.doesNotMatch(src, /status_aktiv/)
  assert.doesNotMatch(src, />\s*Aktiv\s*</)
  assert.match(src, /href\(locale,\s*['"]mitmachen['"]\)/)
})

test('messages/de/zellen.json: ehrliche Gründungsfakten', () => {
  const de = lese(path.join(messagesDir, 'de', 'zellen.json'))
  const daten = JSON.parse(de)
  assert.match(de, /Freiburg im Breisgau/)
  assert.match(de, /In Vorbereitung/)
  assert.match(de, /§ 4 GenG/)
  assert.equal(daten.overview.status_wert, 'In Gründungsvorbereitung')
  assert.equal(daten.overview.standort_wert, 'Freiburg im Breisgau')
  assert.equal(daten.overview.keim_wert, 'Ab 3 Menschen')
  assert.equal(daten.freiburg.titel, 'Freiburg im Breisgau (Gründungsstandort)')
  assert.equal(daten.freiburg.status, 'In Vorbereitung')
  assert.match(daten.freiburg.text, /Wir suchen rund 13 Gründungsmitglieder/)
  assert.match(daten.freiburg.text, /sobald mindestens drei Mitglieder da sind \(§ 4 GenG\)/)
  assert.doesNotMatch(daten.freiburg.text, /20\d{2}/)
  assert.doesNotMatch(daten.freiburg.text, /\b(Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember)\b/)
  assert.equal(daten.freiburg.fachbereiche, 'Offen für alle Fachbereiche')
  assert.equal(daten.zellenliste.neue_zelle_titel, 'Neue Zelle an deinem Ort')
  assert.doesNotMatch(de, /rund um die Welt/)
  assert.doesNotMatch(JSON.stringify(daten), /"Aktiv"/)
})

test('alle messages/*/zellen.json: kein Berlin, kein Aktiv-Status, keine Welt-Behauptung', () => {
  const treffer = []
  for (const datei of zellenJsonPfade()) {
    const text = lese(datei)
    const daten = JSON.parse(text)
    const rel = path.relative(root, datei)
    if (/\bBerlin\b/.test(text)) treffer.push(`${rel}: Berlin`)
    if (daten.details?.status_aktiv) treffer.push(`${rel}: status_aktiv`)
    if (/"Aktiv"/.test(text) || /"Active"/.test(text)) treffer.push(`${rel}: Aktiv/Active`)
    const desc = daten.meta?.description ?? ''
    if (/rund um die Welt|around the world|حول العالم|世界各地|世界中|mundo entero|mundo todo|по всему миру|autour du monde|বিশ্বব্যাপী/i.test(desc)) {
      treffer.push(`${rel}: weltweite Zellen in meta.description`)
    }
    if (!/Freiburg im Breisgau/.test(text)) treffer.push(`${rel}: Freiburg im Breisgau fehlt`)
  }
  assert.deepEqual(treffer, [])
})
