import type { Metadata } from 'next'
import { EB_Garamond } from 'next/font/google'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { locales, rtlLocales, type Locale } from '@/i18n'
import dynamic from 'next/dynamic'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { ScrollHint } from '@/components/ScrollHint'
import { ScrollToTop } from '@/components/ScrollToTop'
import { BRAND_FULL } from '@/lib/brand'
import { PfadLeiste } from '@/components/btmm/PfadLeiste'
import { ZumInhalt } from '@/components/btmm/ZumInhalt'
import { HreflangLinks } from '@/components/btmm/HreflangLinks'
import { OG_BILD, SITE_ICONS, twitterFuer } from '@/lib/seiten'

const ChatWidget = dynamic(
  () => import('@/components/ChatWidget').then(mod => ({ default: mod.ChatWidget })),
  { ssr: false },
)

const BookingAgent = dynamic(
  () => import('@/components/BookingAgent').then(mod => ({ default: mod.BookingAgent })),
  { ssr: false },
)
import '../globals.css'

const garamond = EB_Garamond({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-garamond',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: `${BRAND_FULL} – Wirtschaft, die trägt.`,
    template: `%s | ${BRAND_FULL}`,
  },
  description:
    'BtMM – Back to Meaning Maximization: Teilen, was allein teuer ist. Genossenschaft im Aufbau: Start in Freiburg, Ziel weltweit. Klein anfangen ab 3 Leuten, kein Investment.',
  metadataBase: new URL('https://b-t-m-m.com'),
  icons: SITE_ICONS,
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    siteName: BRAND_FULL,
    images: [OG_BILD],
  },
  twitter: twitterFuer(),
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode
  params: { locale: string }
}) {
  if (!locales.includes(locale as Locale)) notFound()

  // Enable static rendering for all locales
  setRequestLocale(locale)

  const messages = await getMessages()
  const isRtl = rtlLocales.includes(locale as Locale)

  return (
    <html
      lang={locale}
      dir={isRtl ? 'rtl' : 'ltr'}
      className={garamond.variable}
    >
      <head>
        <HreflangLinks />
      </head>
      <body>
        <NextIntlClientProvider messages={messages}>
          <ZumInhalt locale={locale} />
          <Header locale={locale as Locale} />
          <ScrollToTop />
          <main id="inhalt" tabIndex={-1}>{children}</main>
          <ScrollHint />
          <Footer />
          <PfadLeiste locale={locale} />
          <ChatWidget />
          <BookingAgent />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
