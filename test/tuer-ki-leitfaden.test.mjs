// Tür-KI: Gesprächsleitfaden (Nutzerwunsch 30.11.2026) mit fünf Phasen, genau einer Frage pro Antwort
// und Freiwilligkeitshinweis bei persönlichen Fragen (Alter, Wohnort, Beruf).
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { baueSystemprompt, TUER_KI_PROMPT_STAND } from '../lib/tuerKi/systemPrompt.ts'
import { TUER_SPRACHEN, TUER_KI } from '../lib/tuerKi/konfig.ts'
import { enthaeltSensibles } from '../lib/tuerKi/filter.ts'
import {
  sichereDirektlieferung,
  begrenzeAufEineFrage,
  anzahlFragen,
  ergaenzeFreiwilligkeit,
  FREIWILLIG_SATZ,
} from '../lib/tuerKi/gespraech.ts'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const lese = (rel) => readFileSync(join(root, rel), 'utf8')

test('Systemprompt enthält die fünf Leitfaden-Phasen in der richtigen Reihenfolge', () => {
  const p = baueSystemprompt('de')
  const phasen = [
    'Phase 1, Person kennenlernen',
    'Phase 2, Vorstellung und Vorwissen',
    'Phase 3, kurzer Teaser',
    'Phase 4, Zweifel und Vorbehalte',
    'Phase 5, Gemeinschaft und Einstieg',
  ]
  let vorher = -1
  for (const ph of phasen) {
    const i = p.indexOf(ph)
    assert.ok(i > vorher, ph)
    vorher = i
  }
  assert.match(p, /zu welcher Altersgruppe sie gehört/)
  assert.match(p, /wo sie wohnt \(nur Ort oder Region\)/)
  assert.match(p, /in welchem Feld die Person tätig ist/)
  assert.match(p, /was sich die Person unter BtMM vorstellt und was sie schon davon gehört hat/)
  assert.match(p, /welche Zweifel oder Vorbehalte/)
  assert.match(p, /wie sich die Person die Gemeinschaft vorstellt, welche Vorteile sie sich erhofft/)
  assert.equal(TUER_KI_PROMPT_STAND, '2026-11-30-leitfaden')
})

test('Systemprompt: genau eine Frage pro Antwort, kein Verhör, auf Antworten eingehen', () => {
  const p = baueSystemprompt('de')
  assert.match(p, /Stelle in jeder Antwort genau eine Frage, nie zwei oder mehr, und keine Liste von Fragen/)
  assert.match(p, /kein Verhör/)
  assert.match(p, /geh immer zuerst kurz auf die letzte Antwort ein/)
  assert.match(p, /Frag nie etwas, das schon beantwortet ist/)
})

test('Systemprompt: persönliche Fragen freiwillig und datensparsam', () => {
  const p = baueSystemprompt('de')
  assert.match(p, /„Lieber nicht sagen“/)
  assert.match(p, /unter 16, 16 bis 25, 26 bis 40, 41 bis 60, über 60; nenne nie ein genaues Alter/)
  assert.match(p, /Gehört jemand zur Gruppe unter 16, stell keine weiteren persönlichen Fragen/)
  assert.match(p, /der Wohnort nur als Ort oder Region/)
  assert.match(p, /ohne Arbeitgeber/)
  assert.match(p, /Frag nie nach Gesundheit, Einkommen, Lebenslage, Finanzen, Vermögen, Schulden, Familie, Religion, Politik, Herkunft, Arbeitgeber, Namen oder Kontaktdaten/)
  assert.match(p, /auch in Zweifeln oder Hoffnungen, geh nicht darauf ein/)
  assert.match(p, /nicht nachhaken, die Frage nicht wiederholen/)
})

test('Systemprompt: Teaser nur mit erlaubten BtMM-Fakten, kein Gründungsdatum', () => {
  const p = baueSystemprompt('de')
  assert.match(p, /Gegründet werden kann ab drei Mitgliedern; rund 13 Gründungsmitglieder sind eine Zielzahl, keine Bedingung/)
  assert.match(p, /Nenne nie ein Gründungsdatum, Jahr oder Monat/)
  assert.doesNotMatch(p, /\b20\d\d\b/)
  for (const s of TUER_SPRACHEN) assert.doesNotMatch(baueSystemprompt(s), /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]/u, s)
})

test('Systemprompt nennt keine Begriffe, die der Eingangsfilter als sensibel wertet (sonst würde ein Echo das Gespräch blockieren)', () => {
  const p = baueSystemprompt('de')
  const leitfaden = p.split('\n').filter((z) => z.startsWith('Phase ') || z.startsWith('Gesprächsleitfaden'))
  assert.equal(leitfaden.length, 6)
  for (const z of leitfaden) assert.equal(enthaeltSensibles(z), false, z)
  for (const s of Object.values(FREIWILLIG_SATZ)) assert.equal(enthaeltSensibles(s), false, s)
})

test('Typische Antworten auf die persönlichen Fragen lösen den Sensibel-Filter nicht aus', () => {
  for (const t of ['Ich bin um die 40.', 'Ich wohne in Freiburg.', 'Ich bin Schreiner und arbeite in einem kleinen Betrieb.', 'Ich studiere noch.', 'Ich bin 67 und in Rente.', 'Lieber nicht sagen', '26 bis 40', 'Ich arbeite im Handwerk.']) {
    assert.equal(enthaeltSensibles(t), false, t)
  }
})

test('begrenzeAufEineFrage: lässt nur die letzte Frage stehen', () => {
  const t = 'Schön, dass Sie da sind. Wie alt sind Sie? Wo wohnen Sie? Und was machen Sie beruflich?'
  const r = begrenzeAufEineFrage(t)
  assert.equal(anzahlFragen(r), 1)
  assert.match(r, /Und was machen Sie beruflich\?$/)
  assert.match(r, /^Schön, dass Sie da sind\./)
  assert.equal(begrenzeAufEineFrage('Nur Aussage.'), 'Nur Aussage.')
  assert.equal(begrenzeAufEineFrage('Was stellen Sie sich unter BtMM vor?'), 'Was stellen Sie sich unter BtMM vor?')
})

test('ergaenzeFreiwilligkeit: Hinweis bei der ersten persönlichen Frage, nicht doppelt', () => {
  const t = 'Danke. Was machen Sie beruflich? Mehr unter [Einführung](/dokumente/01-einfuehrung).'
  const r = ergaenzeFreiwilligkeit(t, [{ rolle: 'user', text: 'Hallo' }], 'de')
  assert.match(r, /beruflich\? Die Frage ist freiwillig: Sie können sie überspringen oder „Lieber nicht sagen“ antworten\. Mehr unter/)
  const schon = ergaenzeFreiwilligkeit(t, [{ rolle: 'assistant', text: 'Wie alt sind Sie ungefähr? Das müssen Sie nicht sagen.' }], 'de')
  assert.equal(schon, t)
  const mit = 'Wo wohnen Sie ungefähr, wenn Sie möchten?'
  assert.equal(ergaenzeFreiwilligkeit(mit, [], 'de'), mit)
  const sach = 'Was haben Sie schon von BtMM gehört?'
  assert.equal(ergaenzeFreiwilligkeit(sach, [], 'de'), sach)
  assert.match(ergaenzeFreiwilligkeit('Nice. Which age group are you in?', [], 'en'), /optional: you can skip it/)
})

test('sichereDirektlieferung: eine Frage, Freiwilligkeit, Link bleibt', () => {
  const r = sichereDirektlieferung('Willkommen. Wie alt sind Sie? Wo wohnen Sie?', [{ rolle: 'user', text: 'Hallo' }], 'de')
  assert.equal(anzahlFragen(r.text), 1)
  assert.match(r.text, /Wo wohnen Sie\? Die Frage ist freiwillig: Sie können sie überspringen oder „Lieber nicht sagen“ antworten\./)
  assert.match(r.text, /\[Einführung\]\(\/dokumente\/01-einfuehrung\)/)
  // Frage am Ende bleibt auch nach einer früheren Rückfrage stehen (früher entfernt)
  const verlauf = [
    { rolle: 'assistant', text: 'Was führt Sie zu BtMM?' },
    { rolle: 'user', text: 'Neugier' },
    { rolle: 'assistant', text: 'Was machen Sie beruflich? Das müssen Sie nicht sagen.' },
    { rolle: 'user', text: 'Schreiner' },
  ]
  const w = sichereDirektlieferung('Handwerk passt gut. Was stellen Sie sich unter BtMM vor? [Arbeiten](/fuer-dich/berufseinstieg)', verlauf, 'de')
  assert.match(w.text, /Was stellen Sie sich unter BtMM vor\?/)
})

test('Gesprächslänge reicht für die Phasen', () => {
  assert.ok(TUER_KI.maxNutzerRunden >= 12)
  assert.ok(TUER_KI.maxNachrichtenVerlauf >= 16)
})

test('Hinweis vor dem Chat: persönliche Fragen freiwillig, in allen Sprachen der Tür', () => {
  const src = lese('public/tuer/texte-ki.js')
  const ctx = { window: {} }
  new Function('window', src)(ctx.window)
  const T = ctx.window.BTMM_TUER_KI_TEXTE
  for (const s of TUER_SPRACHEN) assert.ok(T[s] && T[s].ds, s)
  assert.match(T.de.ds, /Die KI stellt Ihnen ein paar Fragen \(Altersgruppe, Ort, Tätigkeit, was Sie von BtMM erwarten\), um besser zu antworten\. Jede Antwort ist optional, Sie können jede Frage überspringen\. Bitte keine Gesundheits- oder Finanzangaben\./)
  assert.match(T.de.ds, /Scaleway \(Paris, EU\)/)
  assert.match(T.en.ds, /You can skip any question/)
  for (const s of TUER_SPRACHEN) assert.doesNotMatch(T[s].ds, /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]/u, s)
  const dse = lese('app/[locale]/(seiten)/impressum/page.tsx')
  assert.match(dse, /Diese Angaben sind freiwillig: Sie können jede Frage überspringen oder „Lieber nicht sagen“ antworten/)
  assert.match(dse, /nicht an unsere Interessenliste oder andere Systeme weiter/)
  assert.match(dse, /Rechtsgrundlage ist auch hierfür Art\. 6 Abs\. 1 lit\. f DSGVO/)
})

test('Unter 16: keine weiteren persönlichen Fragen', async () => {
  const { istUnter16 } = await import('../lib/tuerKi/gespraech.ts')
  const v = [{ rolle: 'assistant', text: 'Zu welcher Altersgruppe gehören Sie?' }, { rolle: 'user', text: 'unter 16' }]
  assert.equal(istUnter16(v), true)
  assert.equal(istUnter16([{ rolle: 'user', text: 'Ich bin 14 Jahre alt' }]), true)
  assert.equal(istUnter16([{ rolle: 'user', text: 'Ich bin 40' }]), false)
  assert.equal(istUnter16([{ rolle: 'user', text: '26 bis 40' }]), false)
  const r = sichereDirektlieferung('Danke. Wo wohnen Sie?', v, 'de')
  assert.equal(anzahlFragen(r.text), 0)
  assert.doesNotMatch(r.text, /wohnen/)
  const sach = sichereDirektlieferung('Danke. Was stellen Sie sich unter BtMM vor?', v, 'de')
  assert.match(sach.text, /Was stellen Sie sich unter BtMM vor\?/)
})

test('Knopf „Lieber nicht sagen“ in allen Sprachen und im Client', () => {
  const src = lese('public/tuer/texte-ki.js')
  const w = {}
  new Function('window', src)(w)
  for (const s of TUER_SPRACHEN) assert.ok(w.BTMM_TUER_KI_TEXTE[s].lieberNicht, s)
  assert.equal(w.BTMM_TUER_KI_TEXTE.de.lieberNicht, 'Lieber nicht sagen')
  const ki = lese('public/tuer/tuer-ki.js')
  assert.match(ki, /ki-lieber-nicht/)
  assert.match(ki, /senden\(K\.lieberNicht\)/)
  assert.match(lese('public/tuer/tuer.css'), /\.ki-lieber-nicht\{min-height:44px/)
})

test('Keine Speicherung oder Übergabe: Tür-KI-Code schreibt keine Inhalte in DB, Logs, Interessenliste oder CRM', () => {
  for (const f of ['lib/tuerKi/handler.ts', 'lib/tuerKi/gespraech.ts', 'app/api/tuer-ki/route.ts']) {
    const t = lese(f)
    assert.doesNotMatch(t, /\.from\(|\.insert\(|\.upsert\(/, f)
    assert.doesNotMatch(t, /interessen|hubspot|brevo|mailerlite|crm/i, f)
    assert.doesNotMatch(t, /console\.(log|info|warn|debug)/, f)
  }
  assert.match(lese('app/api/tuer-ki/route.ts'), /console\.error\('tuer-ki'\)/)
})
