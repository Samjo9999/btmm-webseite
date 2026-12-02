import type { MetadataRoute } from 'next'
import { VERTIEFUNGEN } from '@/lib/inhalte/vertiefungen'
import { slugs as dokumentSlugs } from '@/lib/dokumente-web.mjs'
import { interessenlisteAktiv } from '@/lib/interessenliste.mjs'
import { baueSitemap, SITEMAP_PFADE } from '@/lib/sitemap-daten.mjs'

// Statisch zur Build-Zeit erzeugen. `force-dynamic` plus readdirSync auf
// content/dokumente-web hat in Produktion HTTP 500 ausgelöst, weil der
// Ordner im Serverless-Bundle nicht zuverlässig liegt.
export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const pfade = [...SITEMAP_PFADE, ...VERTIEFUNGEN.map((v) => `/wissen/${v.slug}`)]
  const dokumentPfade = dokumentSlugs().map((s: string) => `/dokumente/${s}`)
  return baueSitemap({
    pfade,
    dokumentPfade,
    interesseAktiv: interessenlisteAktiv(),
  })
}
