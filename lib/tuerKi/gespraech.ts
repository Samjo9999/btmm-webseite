/**
 * Gesprächsregeln der Tür-KI nach der Modell-Antwort:
 * klare Absicht sofort bedienen, keine Floskel-Entschuldigungen,
 * schon die erste Antwort enthält einen internen Link (Standard: Einführung).
 * Gesprächsleitfaden (30.11.2026): genau eine Frage pro Antwort; persönliche Fragen
 * (Alter, Wohnort, Beruf) tragen beim ersten Mal einen Freiwilligkeitshinweis.
 */
import type { TuerSprache } from './konfig.ts'
import { ersteWeiterleitung, hatInternenLink } from './links.ts'
import { hatRueckfrage } from './filter.ts'

const MEHR_ERFAHREN = /mehr erfahren|mehr (darüber|dazu|wissen)|weitere information|tell me more|know more|en savoir plus|saber m[aá]s|saber mais|узнать больше|معرفة المزيد|और जान|আরও জান|もっと知|了解更多|mehr (über|zu) (die |das |der |btmm)|was ist btmm|worum geht/i
const LINK_WUNSCH = /verlink|verweisen sie|schicken sie (mir )?(den |die )?link|den link|die seite|dokumentenseite|direkt( den link)?|zeig(en)? sie (mir )?(die seite|den link)|link (bitte|schicken|senden)|send (me )?the link|give me the link|lien|enlace|ссылк|رابط|लिंक|লিঙ্ক|リンク|链接/i

const FLOSKEL = /(?:^|[.!?]\s+)(?:entschuldigen sie[^.?!\n]{0,90}(?:missverst[äa]ndnis|falsch verstanden|umst[äa]nde?)[^.?!\n]{0,30}[.!?]\s*)/gi
const FLOSKEL_ANFANG = /^(?:entschuldigen sie[^.?!\n]{0,90}(?:missverst[äa]ndnis|falsch verstanden|umst[äa]nde?)[^.?!\n]{0,30}[.!?]\s*)/i
const FLOSKEL_EN = /(?:sorry|i(?:'m| am) sorry)[^.?!\n]{0,80}misunderstand[^.?!\n]{0,30}[.!?]\s*/gi

export const STANDARD_LINK_PFAD = '/dokumente/01-einfuehrung'

/** Kurzer Hinweis mit Einführungslink, wenn die Antwort noch keinen internen Link hat. */
export const STANDARD_LINK_SATZ: Record<TuerSprache, string> = {
  de: 'Eine kurze Einführung (rund zehn Minuten) finden Sie unter [Einführung](/dokumente/01-einfuehrung).',
  en: 'A short introduction (about ten minutes) is available at [Introduction](/dokumente/01-einfuehrung).',
  fr: 'Une courte introduction (environ dix minutes) se trouve sous [Introduction](/dokumente/01-einfuehrung).',
  es: 'Una breve introducción (unos diez minutos) está en [Introducción](/dokumente/01-einfuehrung).',
  pt: 'Uma breve introdução (cerca de dez minutos) está em [Introdução](/dokumente/01-einfuehrung).',
  ru: 'Краткое введение (около десяти минут) — в [Einführung](/dokumente/01-einfuehrung).',
  ar: 'مقدمة قصيرة (نحو عشر دقائق) تجدونها تحت [Einführung](/dokumente/01-einfuehrung).',
  hi: 'एक संक्षिप्त परिचय (लगभग दस मिनट) [Einführung](/dokumente/01-einfuehrung) पर है।',
  bn: 'একটি সংক্ষিপ্ত ভূমিকা (প্রায় দশ মিনিট) আছে [Einführung](/dokumente/01-einfuehrung)-এ।',
  ja: '短い導入（約10分）は [Einführung](/dokumente/01-einfuehrung) にあります。',
  zh: '一份简短介绍（约十分钟）见 [Einführung](/dokumente/01-einfuehrung)。',
}

export function erkenntMehrErfahren(text: string): boolean {
  return MEHR_ERFAHREN.test(String(text || ''))
}

export function erkenntLinkWunsch(text: string): boolean {
  return LINK_WUNSCH.test(String(text || ''))
}

export function hatKlareAbsicht(verlauf: { rolle: string; text: string }[]): boolean {
  return verlauf.filter((n) => n.rolle === 'user').some((n) => erkenntMehrErfahren(n.text) || erkenntLinkWunsch(n.text))
}

export function entferneFloskeln(text: string): string {
  let t = String(text || '')
  t = t.replace(FLOSKEL_ANFANG, '')
  t = t.replace(FLOSKEL, '. ')
  t = t.replace(FLOSKEL_EN, '')
  return t.replace(/^[.\s]+/, '').replace(/\s{2,}/g, ' ').trim()
}

/** Letzten Fragesatz entfernen, wenn davor noch ein Aussage-Satz steht. */
export function entferneSchlussfrage(text: string): string {
  const t = String(text || '').trim()
  const m = t.match(/^(.*?[.!])\s+([^.!?\n][^?]*\?\s*)$/)
  if (m && m[1].trim()) return m[1].trim()
  return t
}

export function anzahlRueckfragen(verlauf: { rolle: string; text: string }[]): number {
  return verlauf.filter((n) => n.rolle === 'assistant' && hatRueckfrage(n.text)).length
}

/** Erneute Frage nach dem Interesse (nach klarer Absicht unerwünscht). */
const INTERESSE_FRAGE = /was interessiert sie|was m[öo]chten sie (genau|besonders|noch)|wof[üu]r interessieren sie sich|what (are you|interests you)|what (exactly |else )?would you like to know|qu.est-ce qui vous int[ée]resse|qu[ée] le interesa/i

/** Fragesätze (ohne Markdown-Links, die keine Fragezeichen enthalten). */
const FRAGESATZ = /[^.!?？؟。\n]*[?？؟]/g

/** Höchstens eine Frage pro Antwort: alle Fragesätze außer dem letzten entfernen. */
export function begrenzeAufEineFrage(text: string): string {
  const t = String(text || '')
  const fragen = t.match(FRAGESATZ) || []
  if (fragen.length <= 1) return t.trim()
  let rest = fragen.length - 1
  const ohne = t.replace(FRAGESATZ, (z) => {
    if (rest > 0) { rest--; return '' }
    return z
  })
  return ohne.replace(/[ \t]{2,}/g, ' ').replace(/^\s+/, '').replace(/\s+([.!?])/g, '$1').trim()
}

export function anzahlFragen(text: string): number {
  return (String(text || '').match(FRAGESATZ) || []).length
}

/** Persönliche Leitfaden-Fragen (Alter, Wohnort, Beruf/Leben), erkannt für Deutsch und Englisch. */
const PERSOENLICHE_FRAGE: Partial<Record<TuerSprache, RegExp>> = {
  de: /wie alt|ihr(em)? alter|altersgruppe|wo wohnen|wo leben sie|wohnort|in welcher (stadt|region|gegend)|beruf|beruflich|t[äa]tig|arbeiten sie|im leben/i,
  en: /how old|your age|age group|where do you live|where are you based|which (city|region|area)|your (job|work|profession)|field of work|do for a living|in life/i,
}
const FREIWILLIG_MARKER = /nicht sagen|freiwillig|[üu]berspringen|wenn sie m[öo]chten|wenn sie wollen|optional|skip|rather not say|don'?t have to|only if you (want|like)|if you like/i

export const FREIWILLIG_SATZ: Record<TuerSprache, string> = {
  de: 'Die Frage ist freiwillig: Sie können sie überspringen oder „Lieber nicht sagen“ antworten.',
  en: "This question is optional: you can skip it or answer \"I'd rather not say\".",
  fr: 'Cette question est facultative : vous pouvez la passer ou répondre « Je préfère ne pas le dire ».',
  es: 'La pregunta es voluntaria: puede saltarla o responder «Prefiero no decirlo».',
  pt: 'A pergunta é facultativa: pode saltá-la ou responder «Prefiro não dizer».',
  ru: 'Вопрос необязательный: его можно пропустить или ответить «Предпочитаю не говорить».',
  ar: 'السؤال اختياري: يمكنكم تخطيه أو الإجابة «أفضّل ألا أقول».',
  hi: 'यह सवाल वैकल्पिक है: आप इसे छोड़ सकते हैं या „मैं नहीं बताना चाहूँगा“ कह सकते हैं।',
  bn: 'প্রশ্নটি ঐচ্ছিক: আপনি এটি বাদ দিতে পারেন বা „বলতে চাই না“ লিখতে পারেন।',
  ja: 'この質問は任意です。飛ばすか「答えたくありません」とお答えください。',
  zh: '此问题可自愿回答：您可以跳过，或回答“我不想说”。',
}

/** Hat die Person die Altersgruppe unter 16 genannt? Dann keine weiteren persönlichen Fragen (DS-Auflage 30.11.2026). */
const UNTER_16 = /unter\s*16|j[üu]nger als 16|under\s*16|younger than 16|moins de 16|menos de 16|младше 16|до 16|أقل من 16|16 से कम|১৬-এর কম|16歳未満|16岁以下|\bich bin (?:[1-9]|1[0-5])(?: jahre)?\b|\bi(?:'m| am) (?:[1-9]|1[0-5])(?: years)?\b|\b(?:[1-9]|1[0-5]) jahre alt\b|\b(?:[1-9]|1[0-5]) years old\b/i

export function istUnter16(verlauf: { rolle: string; text: string }[]): boolean {
  return verlauf.some((n) => n.rolle === 'user' && UNTER_16.test(String(n.text || '')))
}

export function istPersoenlicheFrage(frage: string, sprache: TuerSprache): boolean {
  const re = PERSOENLICHE_FRAGE[sprache]
  return !!re && re.test(String(frage || ''))
}

/**
 * Stellt die Antwort eine persönliche Frage und kam im Verlauf noch kein Freiwilligkeitshinweis vor,
 * wird der Hinweis direkt an die Frage angehängt.
 */
export function ergaenzeFreiwilligkeit(
  text: string,
  verlauf: { rolle: string; text: string }[],
  sprache: TuerSprache,
): string {
  const fragen = String(text || '').match(FRAGESATZ) || []
  const frage = fragen[fragen.length - 1]
  if (!frage || !istPersoenlicheFrage(frage, sprache)) return text
  if (FREIWILLIG_MARKER.test(text)) return text
  if (verlauf.some((n) => n.rolle === 'assistant' && FREIWILLIG_MARKER.test(n.text))) return text
  const satz = FREIWILLIG_SATZ[sprache] || FREIWILLIG_SATZ.de
  const i = text.lastIndexOf(frage) + frage.length
  return (text.slice(0, i) + ' ' + satz + text.slice(i)).trim()
}

export function sichereDirektlieferung(
  antwort: string,
  verlauf: { rolle: string; text: string }[],
  sprache: TuerSprache,
): { text: string; weiterleitung?: string } {
  let text = begrenzeAufEineFrage(entferneFloskeln(antwort))
  // #76: Nach klarer Absicht (mehr erfahren, Link) keine erneute Frage nach dem Interesse.
  if (hatKlareAbsicht(verlauf)) {
    const fragen = text.match(FRAGESATZ) || []
    const letzte = fragen[fragen.length - 1]
    if (letzte && INTERESSE_FRAGE.test(letzte)) text = entferneSchlussfrage(text)
  }
  // Unter 16: persönliche Frage am Ende entfernen.
  if (istUnter16(verlauf)) {
    const fragen = text.match(FRAGESATZ) || []
    const letzte = fragen[fragen.length - 1]
    if (letzte && istPersoenlicheFrage(letzte, sprache)) text = text.replace(letzte, '').replace(/[ \t]{2,}/g, ' ').trim()
  } else {
    text = ergaenzeFreiwilligkeit(text, verlauf, sprache)
  }
  if (!hatInternenLink(text)) {
    const satz = STANDARD_LINK_SATZ[sprache] || STANDARD_LINK_SATZ.de
    text = text ? (text.replace(/[.!?]?$/, (z) => z || '.') + ' ' + satz) : satz
  }
  return { text: text.trim(), weiterleitung: ersteWeiterleitung(text) }
}
