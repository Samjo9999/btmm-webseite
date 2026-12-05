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
const FRAGESATZ = /[^.!?？؟。।\n]*[?？؟]/g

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

/**
 * Persönliche Leitfaden-Fragen (Alter, Wohnort, Beruf/Leben) für alle 11 Tür-Sprachen
 * (Test-Bot-Befund #89 r1: vorher nur de/en).
 */
const PERSOENLICHE_FRAGE: Record<TuerSprache, RegExp> = {
  de: /wie alt|ihr(em)? alter|altersgruppe|wo wohnen|wo leben sie|wohnort|in welcher (stadt|region|gegend)|beruf|beruflich|t[äa]tig|arbeiten sie|im leben/i,
  en: /how old|your age|age group|where do you live|where are you based|which (city|region|area)|your (job|work|profession)|field of work|do for a living|in life/i,
  fr: /quel [âa]ge|votre [âa]ge|tranche d.[âa]ge|o[ùu] (habitez|vivez|r[ée]sidez)|dans quelle (ville|r[ée]gion)|votre (m[ée]tier|profession|travail|activit[ée])|que faites[- ]vous|dans la vie|domaine d.activit[ée]|travaillez[- ]vous/i,
  es: /cu[áa]ntos a[ñn]os|qu[ée] edad|su edad|grupo de edad|franja de edad|d[óo]nde vive|en qu[ée] (ciudad|regi[óo]n)|a qu[ée] se dedica|su (trabajo|profesi[óo]n|oficio)|en la vida|trabaja usted|[áa]mbito laboral/i,
  pt: /quantos anos|que idade|sua idade|faixa et[áa]ria|onde (vive|mora)|em que (cidade|regi[ãa]o)|o que (faz|voc[êe] faz)|sua (profiss[ãa]o|ocupa[çc][ãa]o)|trabalha (em|com)|[áa]rea de atua[çc][ãa]o|na vida/i,
  ru: /сколько вам лет|ваш возраст|возрастн|где вы жив[её]те|в каком (городе|регионе)|кем вы работаете|ваша (профессия|работа)|чем вы занимаетесь|в какой сфере/i,
  ar: /كم عمر|عمرك|عمركم|الفئة العمرية|أين تسكن|أين تعيش|في أي (مدينة|منطقة)|مهنت|ماذا تعمل|عملك|مجال عمل/,
  hi: /आपकी उम्र|कितने साल|आयु वर्ग|उम्र वर्ग|कहाँ रहते|कहां रहते|किस शहर|किस क्षेत्र|क्या करते|पेशा|काम करते/,
  bn: /আপনার বয়স|বয়স কত|বয়সের|কোথায় থাকেন|কোন শহর|কোন অঞ্চল|কী কাজ|কি কাজ|পেশা|কোন ক্ষেত্রে/,
  ja: /何歳|おいくつ|年齢|お住まい|どこに住|どの(都市|地域)|お仕事|職業|何をされて/,
  zh: /多大|年龄|年齡|住在哪|哪个(城市|地区)|哪個(城市|地區)|做什么工作|做什麼工作|职业|職業|从事|從事|工作领域/,
}
const ALLE_PERSOENLICH = Object.values(PERSOENLICHE_FRAGE)

const FREIWILLIG_MARKER = /nicht sagen|freiwillig|[üu]berspringen|wenn sie m[öo]chten|wenn sie wollen|optional|skip|rather not say|don'?t have to|only if you (want|like)|if you like|facultati|ne pas le dire|voluntari|prefiero no|prefiro n[ãa]o|необязательн|не говорить|اختياري|वैकल्पिक|ঐচ্ছিক|任意|答えたくありません|自愿|自願|可选|不想说/i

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

/** Ziffern aus Arabisch-Indisch, Persisch, Devanagari, Bengalisch und Vollbreite auf 0-9 abbilden. */
export function normalisiereZiffern(text: string): string {
  return String(text || '').replace(/[\u0660-\u0669\u06F0-\u06F9\u0966-\u096F\u09E6-\u09EF\uFF10-\uFF19]/g, (z) => {
    const c = z.charCodeAt(0)
    for (const basis of [0x0660, 0x06f0, 0x0966, 0x09e6, 0xff10]) if (c >= basis && c <= basis + 9) return String(c - basis)
    return z
  })
}

/** Alter 1 bis 15 als ganze Zahl (nicht Teil von 115, 2015 usw.). */
const J = String.raw`(?<!\d)(?:[1-9]|1[0-5])(?!\d)`
/**
 * Hat die Person die Altersgruppe unter 16 genannt (oder ein Alter bis 15)? Dann keine weiteren
 * persönlichen Fragen (DS-Auflage 30.11.2026), erkannt in allen 11 Tür-Sprachen.
 */
const UNTER_16: readonly RegExp[] = [
  // de / en
  /unter\s*16|j[üu]nger als 16|under\s*16|younger than 16|below 16|less than 16/i,
  new RegExp(String.raw`\bich bin ${J}(?: jahre)?\b|\bi(?:'m|’m| am) ${J}(?: years)?\b|${J} jahre alt|${J} years old|${J}\s*(?:j\.|jahre)\b`, 'i'),
  // fr
  new RegExp(String.raw`moins de 16|en dessous de 16|j['’]ai ${J} ans`, 'i'),
  // es / pt
  new RegExp(String.raw`menos de 16|menor de 16|tengo ${J} a[ñn]os|tenho ${J} anos|${J} a[ñn]os|${J} anos de idade`, 'i'),
  // ru
  new RegExp(String.raw`младше 16|меньше 16|до 16|мне ${J}\s*(?:лет|год)|${J}\s*(?:лет|год)`, 'i'),
  // ar
  new RegExp(String.raw`أقل من 16|دون 16|تحت 16|عمري ${J}|${J} (?:سنة|سنوات|عاما|عامًا)`),
  // hi
  new RegExp(String.raw`16 से कम|16 साल से कम|${J} साल|${J} वर्ष`),
  // bn
  new RegExp(String.raw`16-এর কম|16 এর কম|16 বছরের কম|${J} বছর`),
  // ja
  new RegExp(String.raw`16歳未満|16才未満|16歳以下|${J}\s*(?:歳|才)`),
  // zh
  new RegExp(String.raw`16岁以下|16歲以下|不到16|未满16|未滿16|${J}\s*(?:岁|歲)`),
]

export function erkenntUnter16(text: string): boolean {
  const t = normalisiereZiffern(String(text || '').normalize('NFKC'))
  return UNTER_16.some((re) => re.test(t))
}

export function istUnter16(verlauf: { rolle: string; text: string }[]): boolean {
  return verlauf.some((n) => n.rolle === 'user' && erkenntUnter16(n.text))
}

/** Persönliche Frage in der eingestellten Sprache. */
export function istPersoenlicheFrage(frage: string, sprache: TuerSprache): boolean {
  const re = PERSOENLICHE_FRAGE[sprache]
  return !!re && re.test(String(frage || ''))
}

/** Persönliche Frage in irgendeiner der 11 Sprachen (sprachunabhängig, für den Unter-16-Schutz). */
export function istPersoenlicheFrageIrgendeineSprache(frage: string): boolean {
  const f = String(frage || '')
  return ALLE_PERSOENLICH.some((re) => re.test(f))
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
  // Unter 16: persönliche Frage am Ende entfernen, sprachunabhängig (Muster aller 11 Sprachen).
  if (istUnter16(verlauf)) {
    const fragen = text.match(FRAGESATZ) || []
    const letzte = fragen[fragen.length - 1]
    if (letzte && istPersoenlicheFrageIrgendeineSprache(letzte)) text = text.replace(letzte, '').replace(/[ \t]{2,}/g, ' ').trim()
  } else {
    text = ergaenzeFreiwilligkeit(text, verlauf, sprache)
  }
  if (!hatInternenLink(text)) {
    const satz = STANDARD_LINK_SATZ[sprache] || STANDARD_LINK_SATZ.de
    text = text ? (text.replace(/[.!?]?$/, (z) => z || '.') + ' ' + satz) : satz
  }
  return { text: text.trim(), weiterleitung: ersteWeiterleitung(text) }
}
