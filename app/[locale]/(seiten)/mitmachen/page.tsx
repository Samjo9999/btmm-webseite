/* eslint-disable @typescript-eslint/no-unused-vars */
import { LernVideoBlock } from '@/components/btmm/LernVideo'
import type { Metadata } from 'next'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { Foto, SeitenKopf, Abschnitt, Karte, Offen, Rechnung, Knopf, WeiterLinks, JsonLd, SeitenRahmen, Marke } from '@/components/btmm/Bausteine'
import { HymnePlayer } from '@/components/btmm/HymnePlayer'
import { seitenMeta, breadcrumbLd, absUrl, href, ORGANISATION_LD, KONTAKT_MAIL, SEITEN } from '@/lib/seiten'
import { HERO } from '@/lib/heroBilder'

type P = { params: { locale: string } }
export function generateMetadata({ params }: P): Metadata { return seitenMeta('mitmachen', params.locale) }

export default async function Seite({ params: { locale } }: P) {
  setRequestLocale(locale)
  const tHero = await getTranslations('heroBilder')
  return (
    <SeitenRahmen>
      <JsonLd daten={[ORGANISATION_LD, breadcrumbLd(['start', 'mitmachen'], locale),
        { '@type': 'ContactPage', name: SEITEN.mitmachen.titel, url: absUrl('mitmachen', locale), description: SEITEN.mitmachen.beschreibung }]} />
      <SeitenKopf titel="Mitmachen" unterzeile="Start in Freiburg: Wir suchen die ersten drei. Kein Investment, keine Vorkasse."
        bild={HERO.h14} bildAlt={tHero('h14')} />
      <div className="btmm-inhalt">
        <Abschnitt titel="Hör rein">
          <figure className="btmm-lernvideo">
            <video controls preload="none" playsInline poster="/video/hymne/refrain.jpg" aria-label="Video: Refrain der Hymne, gesungen vom Avatar">
              <source src="/video/hymne/refrain.mp4" type="video/mp4" />
            </video>
            <figcaption>Der Refrain als Video (27 Sekunden). Avatar von Johannes-Samuel Gartzke und Musik mit KI erstellt, englische Untertitel.</figcaption>
          </figure>
          <HymnePlayer />
        </Abschnitt>
        <Abschnitt titel="Dein nächster Schritt">
          <div className="btmm-raster">
            <Karte titel="Offener Abend" bild="/tuer/bilder/weg/sinn.webp"><p>Komm zu einem offenen Abend und lern uns kennen. Den nächsten Termin schicken wir dir auf Nachfrage.</p></Karte>
            <Karte titel="Einfach melden" bild="/tuer/bilder/weg/vorbei.webp"><p>Sag uns, dass du mitmachen willst – mehr braucht es am Anfang nicht.</p></Karte>
          </div>
          <p style={{ marginTop: '1.5rem' }}><Knopf link={`mailto:${KONTAKT_MAIL}`}>Schreib uns: {KONTAKT_MAIL}</Knopf></p>
        </Abschnitt>
        <Abschnitt titel="Was dich erwartet">
          <Foto src="/tuer/bilder/weg/sparen.webp" alt="Gemüse beim gemeinsamen Einkauf" />
          <ul>
            <li>Du bleibst am Anfang selbstständig, niemand ist angestellt.</li>
            <li>Wir kaufen gemeinsam ein und teilen Auto, Raum und Werkzeug.</li>
            <li>Erst mit der Genossenschaft kommt ein Anteil von 100 €, auf Wunsch in Raten ab 10 €.</li>
          </ul>
          <Offen>Haftung am Anfang, Rückzahlung des Anteils, Rente und Lohn – siehe <a href={href(locale, 'offeneFragen')}>Offene Fragen</a>.</Offen>
        </Abschnitt>
        <LernVideoBlock nr={3} locale={locale} />
        <WeiterLinks locale={locale} seiten={['lernpfad', 'wasDuSparst', 'kosten', 'faq']} />
      </div>
    </SeitenRahmen>
  )
}
