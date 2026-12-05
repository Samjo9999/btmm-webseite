// Tür-KI #89: Test-Bot-Befund r1 (Unter-16-Schutz in allen 11 Sprachen) und DS-Auflagen 1+2 (30.11.2026).
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { TUER_SPRACHEN } from '../lib/tuerKi/konfig.ts'
import { enthaeltSensibles } from '../lib/tuerKi/filter.ts'
import {
  sichereDirektlieferung,
  istUnter16,
  erkenntUnter16,
  anzahlFragen,
  ergaenzeFreiwilligkeit,
  FREIWILLIG_SATZ,
} from '../lib/tuerKi/gespraech.ts'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const lese = (rel) => readFileSync(join(root, rel), 'utf8')

// Je Sprache: Unter-16-Aussage, persönliche Schlussfrage, Sachfrage (bleibt stehen)
const FAELLE = {
  de: { u16: 'Ich bin unter 16', u16b: 'Ich bin 14 Jahre alt', frage: 'Danke. Was machen Sie beruflich?', sach: 'Danke. Was stellen Sie sich unter BtMM vor?' },
  en: { u16: "I'm under 16", u16b: "I'm 15 years old", frage: 'Thanks. What do you do for a living?', sach: 'Thanks. What have you heard about BtMM?' },
  fr: { u16: "J'ai moins de 16 ans", u16b: "J'ai 14 ans", frage: 'Merci. Que faites-vous dans la vie ?', sach: "Merci. Qu'avez-vous entendu sur BtMM ?" },
  es: { u16: 'Tengo menos de 16 años', u16b: 'Tengo 13 años', frage: 'Gracias. ¿A qué se dedica?', sach: 'Gracias. ¿Qué ha oído de BtMM?' },
  pt: { u16: 'Tenho menos de 16 anos', u16b: 'Tenho 15 anos', frage: 'Obrigado. Onde mora?', sach: 'Obrigado. O que já ouviu sobre BtMM?' },
  ru: { u16: 'Мне меньше 16', u16b: 'Мне 14 лет', frage: 'Спасибо. Где вы живёте?', sach: 'Спасибо. Что вы слышали о BtMM?' },
  ar: { u16: 'عمري أقل من ١٦', u16b: 'عمري ١٤ سنة', frage: 'شكرا. أين تسكن؟', sach: 'شكرا. ماذا سمعت عن BtMM؟' },
  hi: { u16: 'मेरी उम्र 16 से कम है', u16b: 'मैं १४ साल का हूँ', frage: 'धन्यवाद। आप कहाँ रहते हैं?', sach: 'धन्यवाद। आपने BtMM के बारे में क्या सुना है?' },
  bn: { u16: 'আমার বয়স ১৬-এর কম', u16b: 'আমার বয়স ১৪ বছর', frage: 'ধন্যবাদ। আপনি কোথায় থাকেন?', sach: 'ধন্যবাদ। BtMM সম্পর্কে কী শুনেছেন?' },
  ja: { u16: '16歳未満です', u16b: '14歳です', frage: 'ありがとうございます。お仕事は何をされていますか？', sach: 'ありがとうございます。BtMMについて何を聞きましたか？' },
  zh: { u16: '我16岁以下', u16b: '我14岁', frage: '谢谢。您住在哪里？', sach: '谢谢。您听说过BtMM的什么？' },
}

test('Fälle decken alle 11 Tür-Sprachen ab', () => {
  assert.deepEqual(Object.keys(FAELLE).sort(), [...TUER_SPRACHEN].sort())
})

test('Test-Bot-Fall fr: „J\'ai moins de 16 ans“ entfernt „Que faites-vous dans la vie ?“', () => {
  const v = [{ rolle: 'user', text: "J'ai moins de 16 ans" }]
  assert.equal(istUnter16(v), true)
  const r = sichereDirektlieferung("Merci, c'est noté. Que faites-vous dans la vie ?", v, 'fr')
  assert.doesNotMatch(r.text, /Que faites-vous/)
  assert.equal(anzahlFragen(r.text), 0)
  assert.match(r.text, /Merci, c'est noté\./)
})

for (const s of TUER_SPRACHEN) {
  const f = FAELLE[s]
  test(`Unter 16 (${s}): erkannt, persönliche Schlussfrage entfernt, Sachfrage bleibt`, () => {
    assert.equal(erkenntUnter16(f.u16), true, f.u16)
    assert.equal(erkenntUnter16(f.u16b), true, f.u16b)
    const v = [{ rolle: 'user', text: f.u16 }]
    const r = sichereDirektlieferung(f.frage, v, s)
    assert.equal(anzahlFragen(r.text), 0, r.text)
    assert.ok(!r.text.includes(FREIWILLIG_SATZ[s]))
    const sach = sichereDirektlieferung(f.sach, v, s)
    assert.equal(anzahlFragen(sach.text), 1, sach.text)
  })
  test(`Unter 16 sprachunabhängig (${s}): Frage in anderer Sprache als der eingestellten wird auch entfernt`, () => {
    const andere = s === 'de' ? 'fr' : 'de'
    const r = sichereDirektlieferung(FAELLE[andere].frage, [{ rolle: 'user', text: f.u16 }], s)
    assert.equal(anzahlFragen(r.text), 0, r.text)
  })
  test(`Ab 16 (${s}): persönliche Frage bekommt den Freiwilligkeitssatz in der Sprache, nur einmal`, () => {
    const mit = ergaenzeFreiwilligkeit(f.frage, [], s)
    assert.ok(mit.includes(FREIWILLIG_SATZ[s]), mit)
    assert.equal(ergaenzeFreiwilligkeit(f.sach, [], s), f.sach)
    const spaeter = ergaenzeFreiwilligkeit(f.frage, [{ rolle: 'assistant', text: mit }], s)
    assert.equal(spaeter, f.frage)
  })
}

test('Unter-16-Erkennung: keine Fehltreffer bei 16 und älter', () => {
  for (const t of ['26 bis 40', 'Ich bin 40', '16 bis 25', "J'ai 45 ans", 'Tengo 16 años', 'Мне 30 лет', '我40岁', '45歳です', 'Seit 2015 dabei', 'I am 116 years old']) {
    assert.equal(erkenntUnter16(t), false, t)
  }
})

test('DS-Auflage 1: Berufe als ganze Wörter erlaubt', () => {
  const erlaubt = [
    'Ich bin Krankenpfleger', 'Ich arbeite als Krankenpflegerin', 'Krankenpfleger/in von Beruf',
    'Ich bin Krankenschwester', 'Ich bin Physiotherapeut', 'Physiotherapeutin in Freiburg',
    'Ich bin Therapeutin', 'Ich bin Therapeut', 'Ich bin Arzt', 'Ich arbeite als Ärztin',
    'Ich bin Heilpraktiker', 'Heilpraktikerin', 'Ich bin Psychologe', 'Ich bin Psychologin', 'Ich bin Pflegekraft',
  ]
  for (const t of erlaubt) assert.equal(enthaeltSensibles(t), false, t)
})

test('DS-Auflage 1: eigene Behandlung bleibt gesperrt, auch neben einem Beruf', () => {
  const gesperrt = [
    'Ich bin krank', 'Ich bin seit Wochen krank', 'Ich bin in Therapie', 'Ich muss morgen zum Arzt',
    'Ich war beim Arzt', 'Ich bin Krankenpfleger und bin krank', 'Ich bin Ärztin und selbst in Therapie',
    'Ich bin Pflegekraft, gestern war ich beim Arzt', 'Mein Arztbrief liegt vor', 'Ich gehe zur Ärztin',
    'Ich habe eine Therapie angefangen', 'Ich war im Krankenhaus',
  ]
  for (const t of gesperrt) assert.equal(enthaeltSensibles(t), true, t)
})

test('DS-Auflage 2: DSE-Wortlaut Tür-KI', () => {
  const dse = lese('app/[locale]/(seiten)/impressum/page.tsx')
  assert.doesNotMatch(dse, /nach einem Klick auf „Mit KI sprechen“/)
  assert.ok(dse.includes('Auf unserer Eingangsseite können Sie sich nach dem Öffnen der Tür mit dieser KI über BtMM unterhalten. Vor Ihrer ersten Nachricht findet kein Netzaufruf statt.'))
  assert.ok(dse.includes('zur Antwort an Scaleway SAS, Paris, Frankreich (Auftragsverarbeiter gemäß Art. 28 DSGVO, Verarbeitung in der EU) übermittelt; Scaleway speichert Inhalte laut eigener Dokumentation grundsätzlich nicht und nutzt sie nicht zum Training (Ausnahme: Fehler oder Missbrauch bis zwei Wochen, siehe oben).'))
})
