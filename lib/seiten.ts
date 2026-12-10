// Zentrales Seiten-Register (Seitenstruktur SEO & AEO Desk, 27.10.2026).
// Neue Seiten: hier eintragen, Ordner unter app/[locale]/ anlegen, fertig.
// Titel, Meta-Description, Canonical und interne Links kommen alle von hier.
import type { Metadata } from 'next'
import { BRAND_FULL } from '@/lib/brand'

export const SITE_URL = 'https://b-t-m-m.com'
export const KONTAKT_MAIL = 'office@b-t-m-m.com'

export const OG_BILD_URL = `${SITE_URL}/og-image.png`
export const OG_BILD = { url: OG_BILD_URL, width: 1200, height: 630 }

export const SITE_ICONS: NonNullable<Metadata['icons']> = {
  icon: [{ url: '/favicon.ico', sizes: 'any', type: 'image/x-icon' }],
  apple: [{ url: '/logo.png', sizes: '512x512', type: 'image/png' }],
}

export function openGraphFuer(opts: { title: string; description: string; url: string }): NonNullable<Metadata['openGraph']> {
  return {
    type: 'website',
    locale: 'de_DE',
    siteName: BRAND_FULL,
    title: opts.title,
    description: opts.description,
    url: opts.url,
    images: [OG_BILD],
  }
}

export function twitterFuer(): NonNullable<Metadata['twitter']> {
  return { card: 'summary_large_image', images: [OG_BILD_URL] }
}

export type Seite = {
  pfad: string
  titel: string
  beschreibung: string
  /** kurzer Linktext für Karten und Navigation */
  kurz: string
  bereich: 'kern' | 'wissen' | 'geplant'
}

export const SEITEN = {
  start: {
    pfad: '/',
    titel: 'Eine Wirtschaft, in der Sinn mehr zählt als Gewinn. Start in Freiburg, Ziel weltweit.',
    beschreibung:
      'BtMM – Back to Meaning Maximization. Eine Wirtschaft, in der Sinn mehr zählt als Gewinn. Start in Freiburg, Ziel weltweit. Klein anfangen ab 3 Leuten, kein Investment.',
    kurz: 'Start',
    bereich: 'kern',
  },
  wasDuSparst: {
    pfad: '/was-du-sparst',
    titel: 'Was du sparst – Rechenbeispiele für gemeinsames Einkaufen und Teilen',
    beschreibung:
      'Was bringt es, Einkauf, Auto, Raum und Werkzeug zu teilen? Rechenbeispiele aus dem BtMM-Rechner: rund 240 € pro Person im Monat, wenn drei teilen – als Rechnung, nicht als Zusage.',
    kurz: 'Was du sparst',
    bereich: 'kern',
  },
  kosten: {
    pfad: '/kosten',
    titel: 'Kosten – kein Investment, Anteil 100 € erst ab Gründung',
    beschreibung:
      'Was kostet ein Genossenschaftsanteil bei BtMM? Kein Investment, keine Vorkasse. Erst nach der Gründung der geplanten eG 100 € Anteil, auf Wunsch in Raten ab 10 €. BtMM ist noch nicht gegründet, eine Mitgliedschaft ist derzeit nicht möglich.',
    kurz: 'Kosten',
    bereich: 'kern',
  },
  offeneFragen: {
    pfad: '/offene-fragen',
    titel: 'Offene Fragen – was bei BtMM noch nicht geklärt ist',
    beschreibung:
      'Ehrlich offen: Haftung am Anfang, Rückzahlung des Anteils, Rente und Lohn. Was BtMM noch mit Fachleuten klärt, bevor mehr Menschen dazukommen.',
    kurz: 'Offene Fragen',
    bereich: 'kern',
  },
  backToBalance: {
    pfad: '/angebote/back-to-balance',
    titel: 'Back to Balance – Körperarbeit in Freiburg',
    beschreibung:
      'Back to Balance: Körperarbeit in Freiburg als Teil von BtMM. Ablauf, Kontakt und wie das Angebot zur Genossenschaft gehört – ohne Heilversprechen.',
    kurz: 'Back to Balance',
    bereich: 'kern',
  },
  faq: {
    pfad: '/faq',
    titel: 'FAQ – Häufige Fragen zu BtMM',
    beschreibung:
      'Kurze Antworten zu BtMM: Haftung, Anteil und Kündigung, BtMM-Coin, Mitmachen ab 18 und was noch offen ist.',
    kurz: 'FAQ',
    bereich: 'kern',
  },
  mitmachen: {
    pfad: '/mitmachen',
    titel: 'Mitmachen – komm zu einem offenen Abend',
    beschreibung:
      'Mitmachen bei BtMM in Freiburg: Komm zu einem offenen Abend oder schreib uns, dass du dabei sein willst. Kein Investment, keine Vorkasse. Eine Mitgliedschaft ist derzeit nicht möglich.',
    kurz: 'Mitmachen',
    bereich: 'kern',
  },
  wissen: {
    pfad: '/wissen',
    titel: 'Wissen – Ratgeber zu Genossenschaft, Teilen und Gemeinschaft',
    beschreibung:
      'Ratgeber von BtMM: Genossenschaft gründen, gemeinsam einkaufen, Auto und Werkzeug teilen, gemeinschaftlich wohnen und ein Glossar der Begriffe.',
    kurz: 'Wissen',
    bereich: 'wissen',
  },
  app: {
    pfad: '/app',
    titel: 'Die BtMM-App – Arbeits- und Gemeinschaftsraum',
    beschreibung:
      'Die BtMM-App ist der digitale Arbeits- und Gemeinschaftsraum der geplanten Genossenschaft BtMM. Gemeinschaft, Wissen, 15 Werkzeuge und Betrieb, in 11 Sprachen. Login unter app.b-t-m-m.com; neue Konten brauchen immer einen Zugangscode.',
    kurz: 'App',
    bereich: 'kern',
  },
  glossar: {
    pfad: '/wissen/glossar',
    titel: 'Glossar – Begriffe von BtMM einfach erklärt',
    beschreibung:
      'Zelle, Geschäftsanteil, geplante eG und BtMM-Coin: die wichtigsten Begriffe von BtMM kurz erklärt, nach der Satzung der geplanten BtMM eG (Entwurf v9.1.4).',
    kurz: 'Glossar',
    bereich: 'wissen',
  },
  ueberSamjo: {
    pfad: '/ueber-samjo',
    titel: 'Über Samjo – wie BtMM entstanden ist',
    beschreibung:
      'Samjo, Initiator von Back to Meaning Maximization: aufgewachsen auf der Happy Farm am Schwarzwald, Handwerker, offen mit seiner Diagnose. Wie die Idee zu BtMM entstand.',
    kurz: 'Über Samjo',
    bereich: 'kern',
  },
  imKern: {
    pfad: '/im-kern',
    titel: 'BtMM im Kern verstehen – das Wichtigste einfach und kurz erklärt',
    beschreibung:
      'BtMM auf einer Seite: gleicher Stundenlohn, drei Säulen, wie das Geld verteilt wird, Coin, Mitentscheiden, Gründung ab drei und was noch offen ist. Einfach erklärt. BtMM ist noch nicht gegründet.',
    kurz: 'Im Kern verstehen',
    bereich: 'kern',
  },
  lernpfad: {
    pfad: '/lernpfad',
    titel: 'Lernpfad – BtMM in neun Schritten verstehen',
    beschreibung:
      'Neun kurze Videos mit Beispielen: Teilen, Gründung, gleicher Stundenlohn, Überschuss, Coins, Mitentscheiden, Konsequenzen und Ausfall. BtMM ist noch nicht gegründet.',
    kurz: 'Lernpfad',
    bereich: 'wissen',
  },
  rechner: {
    pfad: '/rechner',
    titel: 'Rechner – BtMM-Excel-Tabellen zum Herunterladen und Ausprobieren',
    beschreibung:
      'Alle BtMM-Rechner als Excel-Datei zum Herunterladen: was jeder Rechner berechnet und wie du ihn benutzt. Modellrechnungen mit offenen Annahmen, keine Zusage. BtMM ist noch nicht gegründet.',
    kurz: 'Rechner',
    bereich: 'wissen',
  },
} as const satisfies Record<string, Seite>

export type SeitenSchluessel = keyof typeof SEITEN

/** Die acht Kernseiten in Navigationsreihenfolge */
export const KERNSEITEN: SeitenSchluessel[] = [
  'imKern',
  'lernpfad',
  'wasDuSparst',
  'kosten',
  'offeneFragen',
  'faq',
  'mitmachen',
]

export function href(locale: string, s: SeitenSchluessel) {
  const p = SEITEN[s].pfad
  return p === '/' ? `/${locale}` : `/${locale}${p}`
}

export function absUrl(s: SeitenSchluessel, locale = 'de') {
  return `${SITE_URL}${href(locale, s)}`
}

/** Metadata (Titel, Description, Canonical, OpenGraph) aus dem Register */
export function seitenMeta(
  s: SeitenSchluessel,
  locale = 'de',
  /** Übersetzte Texte (z. B. Englisch), sonst gilt der deutsche Register-Text */
  text?: { titel: string; beschreibung: string },
): Metadata {
  const seite = SEITEN[s]
  const titel = text?.titel ?? seite.titel
  const beschreibung = text?.beschreibung ?? seite.beschreibung
  const url = absUrl(s, locale)
  return {
    title: { absolute: `${titel} | ${BRAND_FULL}` },
    description: beschreibung,
    alternates: { canonical: url },
    openGraph: openGraphFuer({ title: titel, description: beschreibung, url }),
    twitter: twitterFuer(),
  }
}

/** BreadcrumbList-JSON-LD für eine Seite */
export function breadcrumbLd(kette: SeitenSchluessel[], locale = 'de') {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: kette.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: SEITEN[s].kurz,
      item: absUrl(s, locale),
    })),
  }
}

export const ORGANISATION_LD = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organisation`,
  name: 'BtMM',
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  email: KONTAKT_MAIL,
  address: { '@type': 'PostalAddress', addressLocality: 'Freiburg im Breisgau', addressCountry: 'DE' },
  description: 'Eine Wirtschaft, in der Sinn mehr zählt als Gewinn. Start in Freiburg, Ziel weltweit. BtMM ist eine geplante Genossenschaft und noch nicht gegründet.',
  // foundingDate erst nach Eintragung setzen — öffentlich kein Gründungsdatum.
}
