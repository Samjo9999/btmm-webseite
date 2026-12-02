'use client'

import { usePathname } from 'next/navigation'
import { locales } from '@/i18n'
import { SITE_URL } from '@/lib/seiten'

const LOCALE_RE = new RegExp(`^/(${locales.join('|')})(?=/|$)`)

/** Ehrliche hreflang-Links: nur de und x-default, solange andere Sprachen nicht vollständig übersetzt sind. */
export function HreflangLinks() {
  const pathname = usePathname() || '/de'
  const dePath = LOCALE_RE.test(pathname)
    ? pathname.replace(LOCALE_RE, '/de')
    : `/de${pathname === '/' ? '' : pathname}`
  const url = `${SITE_URL}${dePath}`
  return (
    <>
      <link rel="alternate" hrefLang="de" href={url} />
      <link rel="alternate" hrefLang="x-default" href={url} />
    </>
  )
}
