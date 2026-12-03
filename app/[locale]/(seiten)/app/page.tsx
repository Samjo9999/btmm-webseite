import type { Metadata } from 'next'
import Link from 'next/link'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import {
  BookOpen,
  Building2,
  Calculator,
  ClipboardList,
  Clock,
  Compass,
  ExternalLink,
  FileText,
  FolderOpen,
  Globe,
  Hammer,
  Handshake,
  Heart,
  Inbox,
  MessageCircle,
  MessagesSquare,
  Scale,
  Search,
  Smartphone,
  ShoppingCart,
  type LucideIcon,
} from 'lucide-react'
import { SeitenKopf, Abschnitt, Knopf, WeiterLinks, JsonLd, SeitenRahmen } from '@/components/btmm/Bausteine'
import { seitenMeta, breadcrumbLd, absUrl, href, ORGANISATION_LD } from '@/lib/seiten'

type P = { params: { locale: string } }

const APP_URL = 'https://app.b-t-m-m.com'
const APP_MAIL = 'office.btmm@gmail.com'

const BEREICHE: {
  schluessel: string
  punkte: { schluessel: string; Icon: LucideIcon }[]
}[] = [
  {
    schluessel: 'gemeinschaft',
    punkte: [
      { schluessel: 'universum', Icon: Search },
      { schluessel: 'einfuehrung', Icon: Compass },
      { schluessel: 'willkommen', Icon: Handshake },
      { schluessel: 'uebersicht', Icon: Building2 },
    ],
  },
  {
    schluessel: 'wissen',
    punkte: [
      { schluessel: 'wiki', Icon: BookOpen },
      { schluessel: 'forum', Icon: MessagesSquare },
      { schluessel: 'nachrichten', Icon: MessageCircle },
      { schluessel: 'anliegen', Icon: Inbox },
      { schluessel: 'entscheidungen', Icon: Scale },
    ],
  },
  {
    schluessel: 'werkzeuge',
    punkte: [
      { schluessel: 'aufgaben', Icon: ClipboardList },
      { schluessel: 'alltag', Icon: ShoppingCart },
      { schluessel: 'branchen', Icon: Hammer },
    ],
  },
  {
    schluessel: 'betrieb',
    punkte: [
      { schluessel: 'zeitTermine', Icon: Clock },
      { schluessel: 'kunden', Icon: FileText },
      { schluessel: 'buchhaltungLager', Icon: Calculator },
      { schluessel: 'doku', Icon: Heart },
      { schluessel: 'partner', Icon: FolderOpen },
    ],
  },
  {
    schluessel: 'alltag',
    punkte: [
      { schluessel: 'sprachen', Icon: Globe },
      { schluessel: 'nutzung', Icon: Smartphone },
    ],
  },
]

function AppOeffnenKnopf({ beschriftung }: { beschriftung: string }) {
  return (
    <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="btmm-knopf"
      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
      {beschriftung} <ExternalLink size={16} color="currentColor" aria-hidden="true" />
    </a>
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
      <SeitenKopf titel={t('h1')} unterzeile={t('unterzeile')}
        bild="/tuer/bilder/weg/arbeiten.webp" bildAlt={t('bildAlt')} />
      <div className="btmm-inhalt">
        <Abschnitt>
          <p>{t('einleitung')}</p>
          <p style={{ marginTop: '1.5rem' }}>
            <AppOeffnenKnopf beschriftung={t('knopfApp')} />
          </p>
        </Abschnitt>
        {BEREICHE.map(({ schluessel, punkte }) => (
          <Abschnitt key={schluessel} titel={t(`bereiche.${schluessel}.titel`)}>
            <p>{t(`bereiche.${schluessel}.einleitung`)}</p>
            <div className="btmm-raster">
              {punkte.map(({ schluessel: punkt, Icon }) => (
                <div key={punkt} className="btmm-karte">
                  <Icon size={28} color="currentColor" aria-hidden="true" style={{ marginBottom: '0.5rem' }} />
                  <h3>{t(`bereiche.${schluessel}.punkte.${punkt}.titel`)}</h3>
                  <p>{t(`bereiche.${schluessel}.punkte.${punkt}.text`)}</p>
                </div>
              ))}
            </div>
            {schluessel === 'wissen' ? <p style={{ marginTop: '1.25rem' }}>{t('bereiche.wissen.hinweis')}</p> : null}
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
        <WeiterLinks locale={locale} seiten={['mitmachen', 'faq', 'soFunktionierts']} />
      </div>
    </SeitenRahmen>
  )
}
