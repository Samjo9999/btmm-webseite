'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useTranslations, useLocale } from 'next-intl'
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { Menu, X, Globe, ExternalLink } from 'lucide-react'
import { locales, type Locale } from '@/i18n'
import { BRAND_FULL, BRAND_LONG } from '@/lib/brand'

export function Header({ locale }: { locale: Locale }) {
  const t = useTranslations('common')
  const [menuOpen, setMenuOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const pathname = usePathname()

  const navItems = [
    { href: '/im-kern', label: t('nav.imKern') },
    { href: '/lernpfad', label: t('nav.lernpfad') },
    { href: '/konzept', label: t('nav.konzept') },
    { href: '/nachhaltigkeit', label: t('nav.nachhaltigkeit') },
    { href: '/angebote', label: t('nav.angebote') },
    { href: '/mitmachen', label: t('nav.mitmachen') },
    { href: '/wissen', label: t('nav.wissen') },
    { href: '/dokumente', label: t('nav.dokumente') },
    { href: '/rechner', label: t('nav.rechner') },
    { href: '/app', label: t('nav.app') },
    { href: '/zellen', label: t('nav.zellen') },
    { href: '/presse', label: t('nav.presse') },
    { href: '/faq', label: t('nav.faq') },
    { href: '/ueber-samjo', label: t('nav.ueberSamjo') },
  ]

  const getLocalizedHref = (targetLocale: string) => {
    // Strip current locale prefix from pathname to get the bare path
    let barePath = pathname
    for (const loc of locales) {
      if (barePath.startsWith(`/${loc}/`)) {
        barePath = barePath.slice(loc.length + 1)
        break
      }
      if (barePath === `/${loc}`) {
        barePath = '/'
        break
      }
    }
    return `/${targetLocale}${barePath}`
  }

  return (
    <header style={{
      background: 'var(--btb-weiss)',
      borderBottom: '2px solid var(--btb-creme)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      boxShadow: '0 2px 8px rgba(26,21,5,0.06)',
    }}>
      <div className="container-btb" style={{ display: 'flex', alignItems: 'center', height: 64, gap: '1.5rem' }}>
        {/* Logo */}
        <Link href={`/${locale}`} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', flexShrink: 0 }}>
          <Image
            src="/logo.png"
            alt={`${BRAND_FULL} Logo`}
            width={44}
            height={44}
            style={{ objectFit: 'contain' }}
          />
          <span style={{
            fontFamily: 'var(--font-garamond)',
            fontWeight: 700,
            fontSize: '1.1rem',
            color: 'var(--btmm-dunkel)',
            display: 'none',
          }} className="hidden md:block">
            {BRAND_LONG}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-1 flex-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={`/${locale}${item.href}`}
              style={{
                padding: '0.4rem 0.6rem',
                borderRadius: 6,
                fontSize: '0.9rem',
                whiteSpace: 'nowrap',
                fontWeight: 500,
                color: 'var(--btb-dunkel)',
                textDecoration: 'none',
                transition: 'background 0.15s ease, color 0.15s ease',
              }}
              className="hover:bg-btb-creme hover:text-btb-rot"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right side: Language + Login */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginLeft: 'auto' }}>
          {/* Language Switcher */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setLangOpen(!langOpen)}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.3rem',
                padding: '0.4rem 0.6rem', borderRadius: 6,
                border: '1px solid var(--btb-creme)',
                background: 'transparent', cursor: 'pointer',
                fontSize: '0.85rem', color: 'var(--btb-dunkel)',
                fontFamily: 'var(--font-garamond)',
              }}
              aria-label={t('ui.sprache_waehlen')}
            >
              <Globe size={16} />
              <span style={{ textTransform: 'uppercase', fontWeight: 600 }}>{locale}</span>
            </button>

            {langOpen && (
              <div style={{
                position: 'absolute', top: '100%', right: 0, marginTop: 4,
                background: 'var(--btb-weiss)',
                border: '1px solid var(--btb-creme)',
                borderRadius: 8,
                boxShadow: '0 4px 20px rgba(0,0,0,0.12)',
                minWidth: 160,
                zIndex: 200,
                padding: '0.5rem',
              }}>
                {locales.map((loc) => (
                  <Link
                    key={loc}
                    href={getLocalizedHref(loc)}
                    onClick={() => setLangOpen(false)}
                    style={{
                      display: 'block',
                      padding: '0.4rem 0.75rem',
                      borderRadius: 4,
                      fontSize: '0.875rem',
                      color: loc === locale ? 'var(--btb-rot)' : 'var(--btb-dunkel)',
                      fontWeight: loc === locale ? 600 : 400,
                      textDecoration: 'none',
                    }}
                    className="hover:bg-btb-creme"
                  >
                    {t(`language.${loc}`)}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Login Button */}
          <a
            href="https://app.b-t-m-m.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ fontSize: '0.875rem', padding: '0.5rem 1.1rem' }}
          >
            {t('nav.login')}
            <ExternalLink size={14} />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="xl:hidden flex items-center p-1 bg-transparent border-none cursor-pointer"
            style={{ color: 'var(--btb-dunkel)' }}
            aria-label={t('ui.menue_oeffnen')}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="xl:hidden"
          style={{
            background: 'var(--btb-weiss)',
            borderTop: '1px solid var(--btb-creme)',
            padding: '1rem 1.5rem',
          }}
        >
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={`/${locale}${item.href}`}
                onClick={() => setMenuOpen(false)}
                style={{
                  padding: '0.6rem 0.75rem',
                  borderRadius: 6,
                  fontSize: '1rem',
                  fontWeight: 500,
                  color: 'var(--btb-dunkel)',
                  textDecoration: 'none',
                }}
                className="hover:bg-btb-creme"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
