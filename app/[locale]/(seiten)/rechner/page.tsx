import { BildKopf } from '@/components/btmm/BildKopf'
import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Download, FileText } from 'lucide-react'
import { Abschnitt, Karte, WeiterLinks, JsonLd, SeitenRahmen } from '@/components/btmm/Bausteine'
import { seitenMeta, breadcrumbLd, ORGANISATION_LD } from '@/lib/seiten'
import { RECHNER, downloadPfad, groesseKb } from '@/lib/rechner.mjs'

export const dynamic = 'force-static'

type P = { params: { locale: string } }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: 'rechner' })
  return seitenMeta('rechner', params.locale, { titel: t('ui.meta_titel'), beschreibung: t('ui.meta_beschreibung') })
}

export default async function RechnerSeite({ params: { locale } }: P) {
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'rechner' })

  return (
    <SeitenRahmen>
      <JsonLd daten={[ORGANISATION_LD, breadcrumbLd(['start', 'rechner'], locale)]} />
      <BildKopf h="h08" titel={t('ui.kopf_titel')} unterzeile={t('ui.kopf_unter')} />
      <div className="btmm-inhalt">
        <Abschnitt>
          <p>{t('ui.intro')}</p>
          {locale !== 'de' && (
            <div className="btmm-hinweis btmm-hinweis--offen" role="note">{t('ui.sprache_hinweis')}</div>
          )}
        </Abschnitt>

        <Abschnitt titel={t('ui.allg_titel')}>
          <ul>
            <li>{t('ui.allg_1')}</li>
            <li>{t('ui.allg_2')}</li>
            <li>{t('ui.allg_3')}</li>
          </ul>
          <div className="btmm-hinweis btmm-hinweis--rechnung">{t('ui.allg_4')}</div>
        </Abschnitt>

        <Abschnitt titel={t('ui.liste_titel')}>
          <nav aria-label={t('ui.sprung_titel')}>
            <ul className="btmm-rechner-sprung">
              {RECHNER.map((r) => (
                <li key={r.id}>
                  <a href={`#rechner-${r.id}`}>{t(`items.${r.id}.titel`)}</a>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="btmm-rechner-liste" style={{ marginTop: '1.5rem' }}>
            {RECHNER.map((r) => {
              const titel = t(`items.${r.id}.titel`)
              return (
                <li key={r.id} id={`rechner-${r.id}`}>
                  <Karte titel={titel}>
                    <div className="btmm-rechner-karte">
                      <dl className="btmm-rechner-daten">
                        <div><dt>{t('ui.datei')}</dt><dd><code dir="ltr">{r.datei}</code></dd></div>
                        <div><dt>{t('ui.format')}</dt><dd><span dir="ltr">XLSX</span>, {t('ui.blaetter', { n: r.blaetter })}</dd></div>
                        <div><dt>{t('ui.groesse')}</dt><dd dir="ltr">{groesseKb(r.bytes, locale)}</dd></div>
                      </dl>
                      <div className="btmm-rechner-text">
                        <h4>{t('ui.was_titel')}</h4>
                        <p>{t(`items.${r.id}.was`)}</p>
                        <h4>{t('ui.wie_titel')}</h4>
                        <p>{t(`items.${r.id}.wie`)}</p>
                        <p>{t('ui.oeffnen')}</p>
                      </div>
                      <div className="btmm-rechner-aktion">
                        <a
                          href={downloadPfad(r)}
                          download={r.datei}
                          className="btmm-knopf"
                          aria-label={t('ui.download_aria', { titel })}
                        >
                          <Download size={18} aria-hidden="true" />
                          {t('ui.download')} (XLSX, {groesseKb(r.bytes, locale)})
                        </a>
                        <a href={`/pdf/${r.dokument.slug}.pdf`}>
                          <FileText size={16} aria-hidden="true" style={{ display: 'inline', verticalAlign: '-2px', marginInlineEnd: '0.35rem' }} />
                          {t('ui.dokument', { nr: r.dokument.nr })}
                        </a>
                      </div>
                    </div>
                  </Karte>
                </li>
              )
            })}
          </ul>
        </Abschnitt>

        <WeiterLinks locale={locale} seiten={['wasDuSparst', 'lernpfad', 'mitmachen']} />
      </div>
    </SeitenRahmen>
  )
}
