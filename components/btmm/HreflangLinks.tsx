'use client'

import { usePathname } from 'next/navigation'
import { locales } from '@/i18n'
import { SITE_URL } from '@/lib/seiten'

const LOCALE_RE = new RegExp(`^/(${locales.join('|')})(?=/|$)`)

/** hreflang-Links: alle 11 Sprachfassungen der Seite, x-default zeigt auf die deutsche Quelle. */
export function HreflangLinks() {
  const pathname = usePathname() || '/de'
  const rest = LOCALE_RE.test(pathname) ? pathname.replace(LOCALE_RE, '') : pathname === '/' ? '' : pathname
  return (
    <>
      {locales.map((lang) => (
        <link key={lang} rel="alternate" hrefLang={lang} href={`${SITE_URL}/${lang}${rest}`} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={`${SITE_URL}/de${rest}`} />
    </>
  )
}
