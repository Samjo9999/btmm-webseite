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
          mainEntity: [lohn, ...FAQ].map((f) => ({ '@type': 'Question', name: f.frage, acceptedAnswer: { '@type': 'Answer', text: f.antwort } })) }]} />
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
          <p className="btmm-im-kern-mehr">
            Das ganze Modell einfach und kurz erklärt: <a href={href(locale, 'imKern')}>BtMM im Kern verstehen →</a>
          </p>
        </Abschnitt>
        <WeiterLinks locale={locale} seiten={['imKern', 'offeneFragen', 'kosten', 'mitmachen']} />
      </div>
    </SeitenRahmen>
  )
}
