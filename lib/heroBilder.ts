// KI-Kopfbilder der Seiten (1600x900, webp mit jpg-Datei daneben). Alt-Texte: messages/<sprache>/heroBilder.json (Schlüssel h01 bis h16).
// Nachweis: data/bildnachweise.json (Abschnitt ki), Impressum.
export const HERO = {
  // h01 ist ein echtes Foto (Unsplash, Waldboden als Ökosystem), kein KI-Bild; Samjos Wahl 05.12.2026.
  h01: '/images/oekosystem-wald.webp',
  h02: '/images/hero/h02-landschaft-schwarzwald.webp',
  h03: '/images/hero/h03-gemeinschaft-garten.webp',
  h04: '/images/hero/h04-wirtschaft-werkstatt.webp',
  h05: '/images/hero/h05-nachhaltigkeit-garten.webp',
  h06: '/images/hero/h06-gruendung-anfang.webp',
  h07: '/images/hero/h07-angebote-hof.webp',
  h08: '/images/hero/h08-sparen-teilen.webp',
  h09: '/images/hero/h09-koerperarbeit-raum.webp',
  h10: '/images/hero/h10-koerperarbeit-begleitung.webp',
  h11: '/images/hero/h11-koerperarbeit-natur.webp',
  h12: '/images/hero/h12-chronik.webp',
  h13: '/images/hero/h13-fragen-dreisam.webp',
  h14: '/images/hero/h14-mitmachen.webp',
  h15: '/images/hero/h15-zellen.webp',
  h16: '/images/hero/h16-wissen.webp',
} as const

export type HeroSchluessel = keyof typeof HERO
