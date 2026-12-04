import type { NextRequest } from 'next/server'
import createMiddleware from 'next-intl/middleware'
import { locales, defaultLocale } from './i18n'
import { istProdHost } from './lib/host'
import { SITE_URL } from './lib/seiten'

const intl = createMiddleware({
  locales,
  defaultLocale,
  localePrefix: 'always',
  localeDetection: false,
  // Link-Alternates setzen wir unten selbst (alle 11 Sprachen + x-default auf Deutsch).
  alternateLinks: false,
})

const LOCALE_RE = new RegExp(`^/(${locales.join('|')})(?=/|$)`)

function hreflangHeader(pathname: string) {
  const rest = LOCALE_RE.test(pathname) ? pathname.replace(LOCALE_RE, '') : pathname
  const teile = locales.map((lang) => `<${SITE_URL}/${lang}${rest}>; rel="alternate"; hreflang="${lang}"`)
  teile.push(`<${SITE_URL}/de${rest}>; rel="alternate"; hreflang="x-default"`)
  return teile.join(', ')
}

export default function middleware(req: NextRequest) {
  const res = intl(req)
  // hreflang nur setzen, wenn die Antwort keine Weiterleitung ist.
  if (!res.headers.has('location') && LOCALE_RE.test(req.nextUrl.pathname)) {
    res.headers.set('Link', hreflangHeader(req.nextUrl.pathname))
  }
  // Vorschau-/Preview-Hosts (z. B. vorschau.b-t-m-m.com) nicht indexieren.
  if (!istProdHost(req.headers.get('x-forwarded-host') ?? req.headers.get('host'))) {
    res.headers.set('X-Robots-Tag', 'noindex, nofollow')
  }
  return res
}

export const config = {
  matcher: [
    // vorschau/* und tuer/* = statisches HTML, kein Locale-Prefix
    '/((?!api|_next|_vercel|vorschau|tuer|.*\\..*).*)',
  ],
}
