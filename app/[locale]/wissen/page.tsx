/* eslint-disable @typescript-eslint/no-unused-vars */
// BTMM-ADD-WISSEN-IMPORT-START
import { ThemenUeberblick } from '@/components/btmm/ThemenUeberblick'
// BTMM-ADD-WISSEN-IMPORT-END
import type { Metadata } from 'next'
import { HERO } from '@/lib/heroBilder'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { SeitenKopf, Abschnitt, Karte, Offen, Rechnung, Knopf, WeiterLinks, JsonLd, SeitenRahmen, Marke } from '@/components/btmm/Bausteine'
import { seitenMeta, breadcrumbLd, absUrl, href, ORGANISATION_LD, KONTAKT_MAIL, SEITEN } from '@/lib/seiten'

import { RATGEBER } from '@/lib/inhalte/wissen'
type P = { params: { locale: string } }
export function generateMetadata({ params }: P): Metadata { return seitenMeta('wissen', params.locale) }

export default async function Seite({ params: { locale } }: P) {
  setRequestLocale(locale)
  const tHero = await getTranslations('heroBilder')
  return (
    <SeitenRahmen>
      <JsonLd daten={[ORGANISATION_LD, breadcrumbLd(['start', 'wissen'], locale),
        { '@type': 'CollectionPage', name: SEITEN.wissen.titel, url: absUrl('wissen', locale),
          hasPart: RATGEBER.filter((r) => r.status === 'online').map((r) => ({ '@type': 'WebPage', name: r.titel, url: `${absUrl('wissen', locale)}/${r.slug}` })) }]} />
      <SeitenKopf titel="Wissen" unterzeile="Ratgeber rund um Genossenschaft, Teilen und Gemeinschaft. Der Bereich wächst."
        bild={HERO.h16} bildAlt={tHero('h16')} />
      <div className="btmm-inhalt">
{/* BTMM-ADD-WISSEN-THEMEN-START */}
<ThemenUeberblick locale={locale} />
{/* BTMM-ADD-WISSEN-THEMEN-END */}
        <Abschnitt>
          <div className="btmm-raster">
            {RATGEBER.map((r) => (
              <Karte key={r.slug} titel={r.titel} link={r.status === 'online' ? `/${locale}/wissen/${r.slug}` : undefined}>
                <p>{r.status === 'geplant' && <Marke art="geplant" />} {r.kurz}</p>
              </Karte>
            ))}
          </div>
        </Abschnitt>
        <WeiterLinks locale={locale} seiten={['soFunktionierts', 'mitmachen']} />
      </div>
    </SeitenRahmen>
  )
}
