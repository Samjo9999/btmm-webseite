import { BildKopf } from '@/components/btmm/BildKopf'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { ExternalLink } from 'lucide-react'
import { Abschnitt, Knopf, WeiterLinks, JsonLd, SeitenRahmen } from '@/components/btmm/Bausteine'
import { seitenMeta, breadcrumbLd, absUrl, href, ORGANISATION_LD } from '@/lib/seiten'

type P = { params: { locale: string } }

const APP_URL = 'https://app.b-t-m-m.com'
const APP_MAIL = 'office.btmm@gmail.com'

const SCREENS: { schluessel: 'werkzeuge' | 'entscheidungen' | 'wissen' | 'aufgaben'; datei: string; breite: number; hoehe: number }[] = [
  { schluessel: 'werkzeuge', datei: '/images/app/werkzeuge.webp', breite: 1280, hoehe: 800 },
  { schluessel: 'entscheidungen', datei: '/images/app/entscheidungen.webp', breite: 1280, hoehe: 800 },
  { schluessel: 'wissen', datei: '/images/app/wissen.webp', breite: 1280, hoehe: 800 },
  { schluessel: 'aufgaben', datei: '/images/app/aufgaben.webp', breite: 1280, hoehe: 800 },
]

function AppOeffnenKnopf({ beschriftung }: { beschriftung: string }) {
  return (
    <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="btmm-knopf"
      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
      {beschriftung} <ExternalLink size={16} color="currentColor" aria-hidden="true" />
    </a>
  )
}

function BildRahmen({ src, alt, breite, hoehe, prioritaet = false }: { src: string; alt: string; breite: number; hoehe: number; prioritaet?: boolean }) {
  return (
    <figure style={{ margin: '1.25rem 0 0' }}>
      <Image
        src={src}
        alt={alt}
        width={breite}
        height={hoehe}
        priority={prioritaet}
        sizes="(max-width: 900px) 100vw, 900px"
        style={{
          width: '100%',
          height: 'auto',
          borderRadius: '12px',
          border: '1px solid rgba(120, 2, 104, 0.18)',
          boxShadow: '0 8px 28px rgba(120, 2, 104, 0.08)',
        }}
      />
    </figure>
  )
}

export async function generateMetadata({ params: { locale } }: P): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'app' })
  return seitenMeta('app', locale, { titel: t('meta.titel'), beschreibung: t('meta.beschreibung') })
}

export default async function Seite({ params: { locale } }: P) {
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'app' })
  return (
    <SeitenRahmen>
      <JsonLd daten={[ORGANISATION_LD, breadcrumbLd(['start', 'app'], locale),
        { '@type': 'WebPage', name: t('meta.titel'), url: absUrl('app', locale), description: t('meta.beschreibung') }]} />
      <BildKopf h="h04" titel={t('h1')} unterzeile={t('unterzeile')} />
      <div className="btmm-inhalt">
        <Abschnitt>
          <p style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.85rem 1.25rem' }}>
            <AppOeffnenKnopf beschriftung={t('knopfApp')} />
            <Link href={href(locale, 'mitmachen')} style={{ fontSize: '1.05rem' }}>{t('knopfInteresse')}</Link>
          </p>
          <p style={{ marginTop: '0.6rem', fontSize: '1rem', opacity: 0.85 }}>{t('interesseHinweis')}</p>
          <BildRahmen
            src="/images/app/dashboard-sidebar.webp"
            alt={t('heroBildAlt')}
            breite={1440}
            hoehe={900}
            prioritaet
          />
        </Abschnitt>
        {SCREENS.map(({ schluessel, datei, breite, hoehe }) => (
          <Abschnitt key={schluessel} titel={t(`screens.${schluessel}.titel`)}>
            <p>{t(`screens.${schluessel}.text`)}</p>
            <p style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.85rem' }}>
              {(['a', 'b', 'c', 'd'] as const).map((k) => (
                <span
                  key={k}
                  style={{
                    display: 'inline-block',
                    padding: '0.2rem 0.7rem',
                    borderRadius: '999px',
                    border: '1px solid rgba(120, 2, 104, 0.22)',
                    background: 'rgba(158, 87, 164, 0.08)',
                    color: 'var(--btmm-dunkel, #780268)',
                    fontSize: '0.9rem',
                  }}
                >
                  {t(`screens.${schluessel}.badges.${k}`)}
                </span>
              ))}
            </p>
            <BildRahmen src={datei} alt={t(`screens.${schluessel}.alt`)} breite={breite} hoehe={hoehe} />
          </Abschnitt>
        ))}
        <Abschnitt titel={t('zugangTitel')}>
          <p>{t('rahmen')}</p>
          <p>{t('zugang')}</p>
          <p>
            {t.rich('interesse', {
              mail: (teile) => <a href={`mailto:${APP_MAIL}`}>{teile}</a>,
              mitmachen: (teile) => <Link href={href(locale, 'mitmachen')}>{teile}</Link>,
            })}
          </p>
          <p style={{ marginTop: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <AppOeffnenKnopf beschriftung={t('knopfApp')} />
            <Knopf link={href(locale, 'mitmachen')}>{t('knopfInteresse')}</Knopf>
          </p>
        </Abschnitt>
        <WeiterLinks locale={locale} seiten={['mitmachen', 'faq', 'lernpfad']} />
      </div>
    </SeitenRahmen>
  )
}
