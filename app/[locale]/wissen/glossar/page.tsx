/* eslint-disable @typescript-eslint/no-unused-vars */
// BTMM-ADD-GLOSSAR-IMPORT-START
import { BildKopf } from '@/components/btmm/BildKopf'
import { AktuellerDokumentenstand } from '@/components/btmm/AktuellerDokumentenstand'
// BTMM-ADD-GLOSSAR-IMPORT-END
import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { Abschnitt, Karte, Offen, Rechnung, Knopf, WeiterLinks, JsonLd, SeitenRahmen, Marke } from '@/components/btmm/Bausteine'
import { seitenMeta, breadcrumbLd, absUrl, href, ORGANISATION_LD, KONTAKT_MAIL, SEITEN } from '@/lib/seiten'

import { GLOSSAR } from '@/lib/inhalte/glossar'
type P = { params: { locale: string } }
export function generateMetadata({ params }: P): Metadata { return seitenMeta('glossar', params.locale) }

export default function Seite({ params: { locale } }: P) {
  setRequestLocale(locale)
  return (
    <SeitenRahmen>
      <JsonLd daten={[ORGANISATION_LD, breadcrumbLd(['start', 'wissen', 'glossar'], locale),
        { '@type': 'DefinedTermSet', name: 'BtMM-Glossar', url: absUrl('glossar', locale),
          hasDefinedTerm: GLOSSAR.map((b) => ({ '@type': 'DefinedTerm', name: b.begriff, description: b.erklaerung })) }]} />
      <BildKopf h="h16" titel="Glossar" unterzeile="Die wichtigsten Begriffe von BtMM, nach der Satzung der geplanten BtMM eG (Entwurf v9.1.4, Stand 24. November 2026). Noch nicht beschlossen, kann sich ändern. BtMM ist noch nicht gegründet." />
      <div className="btmm-inhalt">
{/* BTMM-ADD-GLOSSAR-STAND-START */}
<AktuellerDokumentenstand locale={locale} thema="wirtschaft" />
{/* BTMM-ADD-GLOSSAR-STAND-END */}
        <Abschnitt>
          <dl className="btmm-raster">
            {GLOSSAR.map((b) => (
              <div key={b.begriff} className="btmm-karte" id={b.begriff.toLowerCase().replace(/[^a-z0-9äöü]+/g, '-')}>
                <dt><h3>{b.begriff}</h3></dt>
                <dd><p>{b.erklaerung}</p><p style={{ fontSize: '0.95rem', opacity: 0.7, marginTop: '.4rem' }}>Quelle: {b.quelle}</p></dd>
              </div>
            ))}
          </dl>
        </Abschnitt>
        <WeiterLinks locale={locale} seiten={['lernpfad', 'faq', 'mitmachen']} />
      </div>
    </SeitenRahmen>
  )
}
