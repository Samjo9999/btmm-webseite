// BTMM-ADD-FAQ-IMPORT-START
import { AktuellerDokumentenstand } from '@/components/btmm/AktuellerDokumentenstand'
// BTMM-ADD-FAQ-IMPORT-END
import type { Metadata } from 'next'
import { HERO } from '@/lib/heroBilder'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { SeitenKopf, Abschnitt, Karte, Offen, Rechnung, Knopf, WeiterLinks, JsonLd, SeitenRahmen, Marke } from '@/components/btmm/Bausteine'
import { seitenMeta, breadcrumbLd, absUrl, href, ORGANISATION_LD, KONTAKT_MAIL, SEITEN } from '@/lib/seiten'

import { FAQ } from '@/lib/inhalte/faq'
import { FaqLohn } from '@/components/btmm/FaqLohn'
import { KonzeptFragen } from '@/components/btmm/KonzeptFragen'
import { KONZEPT_FRAGEN, antwortText } from '@/lib/inhalte/konzept-fragen'
import { lueckenTexte } from '@/lib/inhalte/tuer-luecken'
type P = { params: { locale: string } }
export function generateMetadata({ params }: P): Metadata { return seitenMeta('faq', params.locale) }

export default async function Seite({ params: { locale } }: P) {
  setRequestLocale(locale)
  const tHero = await getTranslations('heroBilder')
  const tk = await getTranslations({ locale, namespace: 'common' })
  // PR #38 r4: „Wie wird Arbeit bezahlt?“ (FaqLohn) steht zuerst, auch im FAQPage-JSON-LD
  const { lohn } = lueckenTexte(locale)
  return (
    <SeitenRahmen>
      <JsonLd daten={[ORGANISATION_LD, breadcrumbLd(['start', 'faq'], locale),
        { '@type': 'FAQPage', url: absUrl('faq', locale),
          mainEntity: [
            ...[lohn, ...FAQ].map((f) => ({ '@type': 'Question', name: f.frage, acceptedAnswer: { '@type': 'Answer', text: f.antwort } })),
            ...KONZEPT_FRAGEN.flatMap((t) => t.fragen).map((f) => ({ '@type': 'Question', name: f.frage, acceptedAnswer: { '@type': 'Answer', text: antwortText(f) } })),
          ] }]} />
      <SeitenKopf titel={tk('kopf.faq.titel')} unterzeile={tk('kopf.faq.unterzeile')}
        bild={HERO.h13} bildAlt={tHero('h13')} />
      <div className="btmm-inhalt">
{/* BTMM-ADD-FAQ-STAND-START */}
<AktuellerDokumentenstand locale={locale} thema="kosten" />
{/* BTMM-ADD-FAQ-STAND-END */}
        <Abschnitt>
          <FaqLohn locale={locale} />
          <div className="btmm-faq">
            {FAQ.map((f) => (
              <details key={f.frage}>
                <summary>{f.frage}</summary>
                <p>{f.antwort}</p>
              </details>
            ))}
          </div>
        </Abschnitt>
        {/* Fragenkatalog zum Konzept (10.12.2026), Quellen in lib/inhalte/konzept-fragen.ts */}
        <KonzeptFragen locale={locale} />
        <WeiterLinks locale={locale} seiten={['offeneFragen', 'kosten', 'glossar', 'mitmachen']} />
      </div>
    </SeitenRahmen>
  )
}
