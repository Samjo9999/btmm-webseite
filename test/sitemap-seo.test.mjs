import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { baueSitemap, sitemapAlsXml, SITEMAP_PFADE, SITE_URL } from '../lib/sitemap-daten.mjs'
import { slugs as dokumentSlugs } from '../lib/dokumente-web.mjs'
import { interessenlisteAktiv } from '../lib/interessenliste.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

function lese(rel) {
  return readFileSync(join(root, rel), 'utf8')
}

function vertiefungPfade() {
  const src = lese('lib/inhalte/vertiefungen.ts')
  return [...src.matchAll(/"slug":\s*"([^"]+)"/g)].map((m) => `/wissen/${m[1]}`)
}

function eintraege() {
  return baueSitemap({
    pfade: [...SITEMAP_PFADE, ...vertiefungPfade()],
    dokumentPfade: dokumentSlugs().map((s) => `/dokumente/${s}`),
    interesseAktiv: interessenlisteAktiv(),
  })
}

test('Sitemap liefert gültiges urlset-XML mit HTTP-200-tauglichen DE-URLs', () => {
  const liste = eintraege()
  assert.ok(liste.length >= SITEMAP_PFADE.length, 'erwartet mindestens die Kernpfade')

  const urls = liste.map((e) => e.url)
  assert.ok(urls.includes(`${SITE_URL}/de`))
  assert.ok(urls.includes(`${SITE_URL}/de/impressum`))
  assert.ok(urls.includes(`${SITE_URL}/de/dokumente`))
  assert.ok(urls.some((u) => u.startsWith(`${SITE_URL}/de/dokumente/`)))
  assert.ok(urls.some((u) => u.startsWith(`${SITE_URL}/de/wissen/`)))

  for (const e of liste) {
    assert.match(e.url, /^https:\/\/b-t-m-m\.com\/de(\/|$)/)
    assert.equal(new URL(e.url).origin, SITE_URL)
  }

  const xml = sitemapAlsXml(liste)
  assert.match(xml, /^<\?xml version="1\.0" encoding="UTF-8"\?>/)
  assert.match(xml, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9"/)
  assert.match(xml, /<\/urlset>/)
  assert.match(xml, /<loc>https:\/\/b-t-m-m\.com\/de<\/loc>/)
  assert.match(xml, /<loc>https:\/\/b-t-m-m\.com\/de\/impressum<\/loc>/)

  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
  assert.equal(locs.length, liste.length)
  assert.equal(xml.includes('<url>'), true)
})

const ALLE_SPRACHEN = ['de', 'en', 'zh', 'es', 'hi', 'ar', 'bn', 'pt', 'ru', 'ja', 'fr']

test('Sitemap-hreflang nennt alle 11 Sprachen plus x-default (auf Deutsch)', () => {
  const liste = eintraege()
  const xml = sitemapAlsXml(liste)
  for (const e of liste) {
    if (!e.alternates) continue
    const sprachen = Object.keys(e.alternates.languages)
    assert.deepEqual(sprachen.sort(), [...ALLE_SPRACHEN, 'x-default'].sort())
    assert.equal(e.alternates.languages.de, e.url)
    assert.equal(e.alternates.languages['x-default'], e.url)
    for (const lang of ALLE_SPRACHEN) {
      assert.equal(e.alternates.languages[lang], e.url.replace(`${SITE_URL}/de`, `${SITE_URL}/${lang}`))
    }
  }
  assert.match(xml, /hreflang="x-default"/)
  for (const lang of ALLE_SPRACHEN) assert.match(xml, new RegExp(`hreflang="${lang}"`))
})

test('sitemap.ts ist statisch und nutzt baueSitemap, kein force-dynamic', () => {
  const src = lese('app/sitemap.ts')
  assert.match(src, /baueSitemap/)
  assert.match(src, /export const dynamic = 'force-static'/)
  assert.doesNotMatch(src, /export const dynamic = 'force-dynamic'/)
  assert.doesNotMatch(src, /toISOString\(\)\.split/)
})

test('Interessenliste steht nur in der Sitemap, wenn der Schalter an ist', () => {
  const aus = baueSitemap({ interesseAktiv: false }).map((e) => e.url)
  const an = baueSitemap({ interesseAktiv: true }).map((e) => e.url)
  assert.equal(aus.includes(`${SITE_URL}/de/gruendung/interesse`), false)
  assert.equal(an.includes(`${SITE_URL}/de/gruendung/interesse`), true)
})

test('Layout setzt og-image, twitter-image, Favicon und apple-touch-icon', () => {
  const layout = lese('app/[locale]/layout.tsx')
  const seiten = lese('lib/seiten.ts')
  assert.match(seiten, /OG_BILD_URL = `\$\{SITE_URL\}\/og-image\.png`/)
  assert.match(seiten, /icon: \[\{ url: '\/favicon\.ico'/)
  assert.match(seiten, /apple: \[\{ url: '\/logo\.png'/)
  assert.match(layout, /icons: SITE_ICONS/)
  assert.match(layout, /images: \[OG_BILD\]/)
  assert.match(layout, /twitter: twitterFuer\(\)/)
  assert.doesNotMatch(layout, /url: 'https:\/\/b-t-m-m\.com'/)
  assert.equal(existsSync(join(root, 'public/og-image.png')), true)
  assert.equal(existsSync(join(root, 'public/favicon.ico')), true)
  assert.equal(existsSync(join(root, 'public/logo.png')), true)
})

test('seitenMeta und Impressum setzen seitenbezogene og:url inkl. Share-Bild', () => {
  const seiten = lese('lib/seiten.ts')
  assert.match(seiten, /openGraph: openGraphFuer\(\{ title: titel, description: beschreibung, url \}\)/)
  const impressum = lese('app/[locale]/(seiten)/impressum/page.tsx')
  assert.match(impressum, /generateMetadata/)
  assert.match(impressum, /\$\{SITE_URL\}\/\$\{params\.locale\}\/impressum/)
  assert.match(impressum, /openGraphFuer/)
})

test('Middleware und Kopf-Links nennen hreflang für alle 11 Sprachen plus x-default', () => {
  const src = lese('middleware.ts')
  assert.match(src, /alternateLinks:\s*false/)
  assert.match(src, /locales\.map/)
  assert.match(src, /hreflang="x-default"/)
  const layout = lese('app/[locale]/layout.tsx')
  assert.match(layout, /HreflangLinks/)
  const links = lese('components/btmm/HreflangLinks.tsx')
  assert.match(links, /locales\.map/)
  assert.match(links, /hrefLang="x-default"/)
})

test('Datenschutz-Redirects sind permanent, X-Powered-By ist aus', () => {
  const src = lese('next.config.mjs')
  assert.match(src, /poweredByHeader:\s*false/)
  assert.match(src, /source: '\/de\/datenschutz'/)
  assert.match(src, /source: '\/datenschutz'/)
  assert.match(src, /destination: '\/de\/impressum#datenschutz'/)
  assert.match(src, /permanent: true/)
})
