/* eslint-disable @typescript-eslint/no-unused-vars */
// BTMM-ADD-SO-FUNKTIONIERTS-IMPORT-START
import { LernVideoBlock } from '@/components/btmm/LernVideo'
import { AktuellerDokumentenstand } from '@/components/btmm/AktuellerDokumentenstand'
// BTMM-ADD-SO-FUNKTIONIERTS-IMPORT-END
import type { Metadata } from 'next'
import { HERO } from '@/lib/heroBilder'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { SeitenKopf, Abschnitt, Karte, Offen, Rechnung, Knopf, WeiterLinks, JsonLd, SeitenRahmen, Marke } from '@/components/btmm/Bausteine'
import { seitenMeta, breadcrumbLd, absUrl, href, ORGANISATION_LD, KONTAKT_MAIL, SEITEN } from '@/lib/seiten'

type P = { params: { locale: string } }
export function generateMetadata({ params }: P): Metadata { return seitenMeta('soFunktionierts', params.locale) }

const STUFEN = [
  { name: 'Klein anfangen, ab 3 Leuten', text: 'Jede:r bleibt selbstständig und schreibt eigene Rechnungen. Wir arbeiten zusammen, aber niemand ist angestellt.' },
  { name: 'Gemeinsam einkaufen und teilen', text: 'Wir kaufen zusammen ein und teilen Auto, Raum und Werkzeug. Hilfe tauschen wir in Stunden, notiert auf einer einfachen Liste. Jede:r kauft auf eigene Rechnung; eine gemeinsame Kasse gibt es nicht.' },
  { name: 'Gründen, sobald es geht', text: 'Wenn es trägt, gründen wir die Genossenschaft, also einen gemeinsamen Betrieb, der allen gehört. Vorher lassen wir uns kostenlos von Fachleuten beraten.' },
]

export default async function Seite({ params: { locale } }: P) {
  setRequestLocale(locale)
  const tHero = await getTranslations('heroBilder')
  return (
    <SeitenRahmen>
      <JsonLd daten={[
        ORGANISATION_LD,
        breadcrumbLd(['start', 'soFunktionierts'], locale),
        { '@type': 'HowTo', name: 'Wie gründet man eine kleine Genossenschaft? Der BtMM-Weg in drei Stufen', url: absUrl('soFunktionierts', locale),
          step: STUFEN.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text })) },
      ]} />
      <SeitenKopf titel="So funktioniert's" unterzeile="In drei Stufen von drei Leuten zur Genossenschaft – klein anfangen, teilen, gründen."
        bild={HERO.h06} bildAlt={tHero('h06')} />
      <div className="btmm-inhalt">
{/* BTMM-ADD-SO-FUNKTIONIERTS-STAND-START */}
<AktuellerDokumentenstand locale={locale} thema="grundlagen" />
{/* BTMM-ADD-SO-FUNKTIONIERTS-STAND-END */}
        <Abschnitt titel="Wie gründet man eine kleine Genossenschaft?">
          <p>Wir fangen nicht mit einer Gründung an, sondern mit dem Teilen. Erst wenn es im Alltag trägt, kommt die eingetragene Genossenschaft (eG).</p>
        </Abschnitt>
        <Abschnitt titel="Die drei Stufen">
          <div className="btmm-raster">
            {STUFEN.map((s, i) => (
              <Karte key={s.name} titel={`${i + 1}. ${s.name}`}><p>{s.text}</p></Karte>
            ))}
          </div>
        </Abschnitt>
        <Abschnitt titel="Was ist das Ziel?">
          <p>Später wollen wir gemeinsame Betriebe und Häuser in der geplanten Genossenschaft. Wie ein Betriebsüberschuss verteilt werden soll, beschreibt das Konzept; in der Außen-Satzung v9.1.4 steht das nicht. Entwurf, keine Zusage.</p>
          <Offen>Wie wir vor der Gründung zusammenarbeiten, ohne aus Versehen gemeinsam für Schulden zu haften, klären wir mit Fachleuten. Die Satzung der geplanten BtMM eG (Entwurf v9.1.4) ist noch nicht beschlossen und kann sich ändern. BtMM ist noch nicht gegründet, eine Mitgliedschaft ist derzeit nicht möglich.</Offen>
        </Abschnitt>
        <p style={{ marginTop: '2rem' }}><Knopf link={href(locale, 'mitmachen')}>Mitmachen</Knopf></p>
        <LernVideoBlock nr={4} locale={locale} />
        <WeiterLinks locale={locale} seiten={['wasDuSparst', 'kosten', 'offeneFragen', 'glossar']} />
      </div>
    </SeitenRahmen>
  )
}
