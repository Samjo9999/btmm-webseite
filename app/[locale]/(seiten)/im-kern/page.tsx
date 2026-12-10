// „BtMM im Kern verstehen“: alles Wichtige einfach und kurz, Details aufklappbar. Inhalte: lib/inhalte/im-kern.ts
import Link from 'next/link'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { BildKopf } from '@/components/btmm/BildKopf'
import { Abschnitt, JsonLd, SeitenRahmen, WeiterLinks } from '@/components/btmm/Bausteine'
import { seitenMeta, breadcrumbLd, absUrl, ORGANISATION_LD, KONTAKT_MAIL } from '@/lib/seiten'
import { IM_KERN_INTRO, FUENF_SAETZE, IM_KERN_THEMEN, EHRLICH_GESAGT, antwortText } from '@/lib/inhalte/im-kern'

export const dynamic = 'force-static'

type P = { params: { locale: string } }

export function generateMetadata({ params }: P) {
  return seitenMeta('imKern', params.locale)
}

export default async function ImKernSeite({ params: { locale } }: P) {
  setRequestLocale(locale)
  const tk = await getTranslations({ locale, namespace: 'common' })
  return (
    <SeitenRahmen>
      <JsonLd
        daten={[
          ORGANISATION_LD,
          breadcrumbLd(['start', 'imKern'], locale),
          {
            '@type': 'FAQPage',
            url: absUrl('imKern', locale),
            mainEntity: IM_KERN_THEMEN.flatMap((t) => t.fragen).map((f) => ({
              '@type': 'Question',
              name: f.frage,
              acceptedAnswer: { '@type': 'Answer', text: antwortText(f) },
            })),
          },
        ]}
      />
      <BildKopf h="h03" titel={tk('kopf.imKern.titel')} unterzeile={tk('kopf.imKern.unterzeile')} />
      <div className="btmm-inhalt btmm-im-kern">
        {locale !== 'de' && (
          <div className="btmm-hinweis btmm-hinweis--offen" role="note">{tk('ui.nur_deutsch')}</div>
        )}
        <p>{IM_KERN_INTRO}</p>
        <div className="btmm-hinweis btmm-hinweis--offen" role="note">
          <strong>BtMM ist noch nicht gegründet.</strong> Alles hier ist Plan und Entwurf. Was nur im Konzept steht
          und noch nicht in der Satzung, ist so markiert.
        </div>

        <Abschnitt titel="In fünf Sätzen" id="fuenf-saetze">
          <ol className="btmm-im-kern-saetze">
            {FUENF_SAETZE.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </Abschnitt>

        <Abschnitt titel="Die Themen" id="themen">
          <nav aria-label="Themen auf dieser Seite">
            <ul className="btmm-im-kern-themen">
              {IM_KERN_THEMEN.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`}>{t.titel}</a>
                </li>
              ))}
            </ul>
          </nav>
          {IM_KERN_THEMEN.map((t) => (
            <section key={t.id} id={t.id} className="btmm-im-kern-thema" aria-labelledby={`${t.id}-titel`}>
              <h3 id={`${t.id}-titel`}>{t.titel}</h3>
              <p className="btmm-im-kern-satz">{t.kern}</p>
              <div className="btmm-faq">
                {t.fragen.map((f) => (
                  <details key={f.frage}>
                    <summary>{f.frage}</summary>
                    <p>{f.antwort}</p>
                    {f.liste && (
                      <ol>
                        {f.liste.map((l) => (
                          <li key={l}>{l}</li>
                        ))}
                      </ol>
                    )}
                    {f.nachsatz && <p>{f.nachsatz}</p>}
                  </details>
                ))}
              </div>
              <p className="btmm-im-kern-mehr">
                <Link href={`/${locale}${t.mehr.pfad}`}>{t.mehr.text} →</Link>
              </p>
            </section>
          ))}
        </Abschnitt>

        <Abschnitt titel="Ehrlich gesagt" id="ehrlich-gesagt">
          <ul className="btmm-im-kern-ehrlich">
            {EHRLICH_GESAGT.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <p>
            <Link href={`/${locale}/offene-fragen`}>Alle offenen Fragen →</Link>
          </p>
        </Abschnitt>

        <Abschnitt titel="Genau nachlesen" id="nachlesen">
          <p>
            In einfacher Sprache und mit Zahlen: <Link href={`/${locale}/dokumente/00-einfach-erklaert`}>BtMM einfach erklärt</Link>.
            Alles im Detail: <Link href={`/${locale}/dokumente/07-konzept`}>Vollkonzept</Link> und{' '}
            <Link href={`/${locale}/dokumente/08-satzung`}>Satzungsentwurf</Link>. Begriffe kurz erklärt:{' '}
            <Link href={`/${locale}/wissen/glossar`}>Glossar</Link>. Fragen an <a href={`mailto:${KONTAKT_MAIL}`}>{KONTAKT_MAIL}</a>.
          </p>
        </Abschnitt>

        <WeiterLinks locale={locale} seiten={['lernpfad', 'wasDuSparst', 'offeneFragen', 'mitmachen']} />
      </div>
    </SeitenRahmen>
  )
}
