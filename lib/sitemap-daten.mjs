// Öffentliche Sitemap-Pfade und Bau der Einträge.
// Die Sitemap selbst wird zur Build-Zeit erzeugt (kein force-dynamic),
// damit readdirSync auf content/dokumente-web nicht zur Laufzeit in der
// Serverless-Funktion scheitert (Ursache des HTTP-500 auf /sitemap.xml).

export const SITE_URL = 'https://b-t-m-m.com'

// Öffentliche Seiten (ohne Körperarbeit-Unterseiten und /vorschau).
// Vertiefungen unter /wissen/[slug] und Dokument-Slugs werden vom Aufrufer ergänzt.
export const SITEMAP_PFADE = [
  '',
  '/was-du-sparst',
  '/kosten',
  '/offene-fragen',
  '/geldfluss',
  '/konzept',
  '/konzept/wirtschaft',
  '/konzept/gemeinschaft',
  '/konzept/international',
  '/nachhaltigkeit',
  '/angebote',
  '/ueber-samjo',
  '/angebote/back-to-balance',
  '/mitmachen',
  '/app',
  '/gruendung',
  '/zellen',
  '/erfahrungen',
  '/dokumente',
  '/rechner',
  '/im-kern',
  '/lernpfad',
  '/wissen',
  '/wissen/glossar',
  '/faq',
  '/presse',
  '/impressum',
]

/** Alle 11 Sprachen der Webseite (gleiche Reihenfolge wie i18n.ts). */
export const SPRACHEN = ['de', 'en', 'zh', 'es', 'hi', 'ar', 'bn', 'pt', 'ru', 'ja', 'fr']

/**
 * hreflang: jede Seite nennt alle 11 Sprachfassungen; x-default zeigt auf die deutsche Quelle.
 * Oberfläche (Kopf, Fuß, Startseite, Seitenköpfe) ist übersetzt; einzelne Fachseiten sind
 * bewusst nur auf Deutsch und sagen das auf der Seite selbst.
 */
export function hreflangEintraege(pfad) {
  const eintraege = {}
  for (const lang of SPRACHEN) eintraege[lang] = `${SITE_URL}/${lang}${pfad}`
  eintraege['x-default'] = `${SITE_URL}/de${pfad}`
  return eintraege
}

/**
 * @typedef {{ url: string, changeFrequency: 'weekly'|'monthly', priority: number, alternates?: { languages: Record<string, string> } }} SitemapEintrag
 * @param {{ pfade?: string[], dokumentPfade?: string[], interesseAktiv?: boolean }} [opts]
 * @returns {SitemapEintrag[]}
 */
export function baueSitemap(opts = {}) {
  const basis = opts.pfade ?? SITEMAP_PFADE
  const pfade = opts.interesseAktiv ? [...basis, '/gruendung/interesse'] : basis
  const seiten = pfade.map((pfad) => ({
    url: `${SITE_URL}/de${pfad}`,
    changeFrequency: 'weekly',
    priority: pfad === '' ? 1 : 0.7,
    alternates: { languages: hreflangEintraege(pfad) },
  }))
  const dokumente = (opts.dokumentPfade ?? []).map((pfad) => ({
    url: `${SITE_URL}/de${pfad}`,
    changeFrequency: 'monthly',
    priority: 0.5,
  }))
  return [...seiten, ...dokumente]
}

/** Sitemap-XML im üblichen urlset-Format (inkl. xhtml:link für hreflang). */
export function sitemapAlsXml(eintraege) {
  const koerper = eintraege
    .map((e) => {
      const zeilen = [`  <url>`, `    <loc>${escapeXml(e.url)}</loc>`]
      const sprachen = e.alternates?.languages ?? {}
      for (const [lang, href] of Object.entries(sprachen)) {
        zeilen.push(
          `    <xhtml:link rel="alternate" hreflang="${escapeXml(lang)}" href="${escapeXml(href)}"/>`,
        )
      }
      zeilen.push(`  </url>`)
      return zeilen.join('\n')
    })
    .join('\n')
  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" ` +
    `xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
    `${koerper}\n` +
    `</urlset>\n`
  )
}

function escapeXml(wert) {
  return String(wert)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}
