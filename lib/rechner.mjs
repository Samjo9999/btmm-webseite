// BtMM-Rechner (Excel) auf /rechner. Texte je Sprache: messages/<locale>/rechner.json (Namespace "rechner").
// Neue Fassung einer Datei: Datei in public/downloads/rechner/ ersetzen und hier Dateiname, Größe und
// Blattzahl nachziehen (test/rechner.test.mjs prüft die Größe gegen die Datei).
// Quelle der Dateien: Google Drive (BtMM-Ordner, Stand 09.11.2026), Rechner 09 zusätzlich /workspace/projekte/btmm.
// Rechner 19: Excel v1.23.1 = v1.18.0 mit Texten nach Dokument 19 v1.23.1 (Formeln und Zahlen unverändert).
// Rechner 20 (Berufe ohne Abschluss) bewusst nicht aufgeführt (Entscheidung 04.12.2026).

export const RECHNER_DIR = '/downloads/rechner'

/** @type {{ id: string, datei: string, bytes: number, blaetter: number, dokument: { slug: string, nr: string } }[]} */
export const RECHNER = [
  { id: 'einfach', datei: '00_BtMM_einfach_gerechnet_v1_2_0.xlsx', bytes: 16912, blaetter: 4, dokument: { slug: '00-einfach-erklaert', nr: '00' } },
  { id: 'rechner09', datei: '09_BtMM_Rechner_v2_14_2.xlsx', bytes: 143428, blaetter: 21, dokument: { slug: '07-konzept', nr: '07' } },
  { id: 'keim', datei: '14_BtMM_Keim_Tagebuch_v1_1_0.xlsx', bytes: 29058, blaetter: 6, dokument: { slug: '29-der-keim', nr: '29' } },
  { id: 'einnahmen', datei: '16_BtMM_Schnelle_Einnahmen_v2_1_0.xlsx', bytes: 33810, blaetter: 7, dokument: { slug: '16-schnelle-einnahmen', nr: '16' } },
  { id: 'fahrplan', datei: '17_BtMM_Grosser_Fahrplan_v1_0_0.xlsx', bytes: 30581, blaetter: 8, dokument: { slug: '17-grosser-fahrplan', nr: '17' } },
  { id: 'demokratie', datei: '18_BtMM_Demokratie_Schluessel_v1_2_0.xlsx', bytes: 43130, blaetter: 7, dokument: { slug: '18-demokratie-schluessel', nr: '18' } },
  { id: 'soziale', datei: '19_BtMM_Soziale_Zahlen_v1_23_1.xlsx', bytes: 324015, blaetter: 25, dokument: { slug: '19-soziale-zahlen', nr: '19' } },
  { id: 'bildung', datei: '21_BtMM_Bildung_finanzieren_v1_2_0.xlsx', bytes: 39077, blaetter: 10, dokument: { slug: '21-bildung-finanzieren', nr: '21' } },
  { id: 'ausfall', datei: '23_BtMM_Ausfall_Check_v1_0_1.xlsx', bytes: 18087, blaetter: 5, dokument: { slug: '23-ausfall-versorgung', nr: '23' } },
  { id: 'wegstufen', datei: '24_BtMM_Wegstufen_Check_v1_1_0.xlsx', bytes: 20169, blaetter: 5, dokument: { slug: '24-partner-werden', nr: '24' } },
  { id: 'kreislauf', datei: '27_BtMM_Kreislauf_Rechner_v1_1_0.xlsx', bytes: 197503, blaetter: 8, dokument: { slug: '27-kreislauf', nr: '27' } },
]

export function downloadPfad(r) {
  return `${RECHNER_DIR}/${r.datei}`
}

/** Größe in KB, immer mit lateinischen Ziffern (gleiche Darstellung in allen Sprachen). */
export function groesseKb(bytes, locale = 'de') {
  const zahl = new Intl.NumberFormat(`${locale}-u-nu-latn`, { maximumFractionDigits: 1, minimumFractionDigits: 1 }).format(bytes / 1024)
  return `${zahl} KB`
}
