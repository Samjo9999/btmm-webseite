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
  const tk = await getTranslations({ locale, namespace: 'common' })
  return (
    <SeitenRahmen>
      <JsonLd daten={[ORGANISATION_LD, breadcrumbLd(['start', 'mitmachen'], locale),
        { '@type': 'ContactPage', name: SEITEN.mitmachen.titel, url: absUrl('mitmachen', locale), description: SEITEN.mitmachen.beschreibung }]} />
      <SeitenKopf titel={tk('kopf.mitmachen.titel')} unterzeile={tk('kopf.mitmachen.unterzeile')}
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
          <p>Wer steckt dahinter? <a href={`/${locale}/ueber-samjo`}>Über Samjo, den Initiator von BtMM →</a></p>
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
        <Abschnitt titel="Wir suchen Meisterinnen und Meister" id="meister">
          <p><Marke art="geplant" /></p>
          <h3>Die Situation</h3>
          <p>Bei BtMM kommen Menschen zusammen, die gut anpacken können: Möbel bauen, renovieren, reparieren. Viele haben dafür das Können und das Werkzeug, aber keinen Meisterbrief und oft auch keine abgeschlossene Ausbildung in genau diesem Gewerk.</p>
          <p>Für zulassungspflichtige Handwerke wie Tischler, Elektro, Sanitär oder Dachdecker erlaubt die Handwerksordnung die selbstständige Arbeit nur einem Betrieb, der in der Handwerksrolle eingetragen ist. Ohne Eintragung bleibt nur unbezahlte Hilfe unter Freunden. Eine Ausbildung in jedem Gewerk ist für die meisten nicht machbar: Sie kostet Jahre, und niemand kann sie für jedes Gewerk machen.</p>
          <h3>Die Lösung</h3>
          <p>Die Eintragung braucht nicht jede Person, sondern der Betrieb. Er braucht eine Betriebsleitung mit Meister oder gleichwertiger Berechtigung (§ 7 HwO). Das gilt auch für eine Genossenschaft. Ist die BtMM-Werkstatt so eingetragen, arbeiten Mitglieder ohne Meisterbrief dort ganz offiziell angestellt mit, unter fachlicher Anleitung und zum gleichen Stundenlohn wie alle. Genau so arbeiten auch Helfer und Quereinsteiger in jedem Meisterbetrieb.</p>
          <h3>Was du als Meisterin oder Meister tust</h3>
          <ul>
            <li>Du leitest die Werkstatt fachlich: Aufträge planen, anleiten, abnehmen, für Qualität und Sicherheit sorgen.</li>
            <li>Du gibst dein Wissen weiter. Wer bei uns lernt, kann sein Können später prüfen lassen, ohne Ausbildung von vorn (§ 37 HwO).</li>
            <li>Arbeiten an Strom, Gas und tragenden Bauteilen bleiben bei Fachleuten.</li>
          </ul>
          <h3>Was du bekommst</h3>
          <ul>
            <li>Den gleichen Stundenlohn wie alle bei BtMM und eine Stimme in der Genossenschaft wie jedes Mitglied.</li>
            <li>Ein Team, das mitanpackt, und Werkzeug, das allen gehört und gemeinsam gepflegt wird.</li>
            <li>Keine Last allein: Ziel ist für jedes Gewerk eine zweite qualifizierte Person.</li>
          </ul>
          <h3>Zwei Wege</h3>
          <ul>
            <li><strong>In der Genossenschaft:</strong> Du bist angestellte Betriebsleitung der BtMM-Werkstatt. Werkzeug, Kunden und Team bleiben in der Genossenschaft.</li>
            <li><strong>Mit deinem eigenen Betrieb:</strong> Bis die Genossenschaft gegründet ist, arbeiten wir mit Partnerbetrieben. Mitglieder arbeiten dort angestellt mit, und du bleibst Inhaber.</li>
          </ul>
          <p>Gesucht sind alle Gewerke, besonders Tischler, Zimmerer, Maler, Elektro und Sanitär. Start in Freiburg, Ziel weltweit.</p>
          <Offen>BtMM ist noch nicht gegründet. Wie viele Stunden die Betriebsleitung mindestens braucht, klären wir mit der Handwerkskammer.</Offen>
          <p><Knopf link={`mailto:${KONTAKT_MAIL}?subject=${encodeURIComponent('Meister für die BtMM-Werkstatt')}`}>Melde dich: {KONTAKT_MAIL}</Knopf></p>
        </Abschnitt>
        <LernVideoBlock nr={3} locale={locale} />
        <WeiterLinks locale={locale} seiten={['lernpfad', 'wasDuSparst', 'kosten', 'faq']} />
      </div>
    </SeitenRahmen>
  )
}
