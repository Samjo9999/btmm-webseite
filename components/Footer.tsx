import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { Mail, ExternalLink } from 'lucide-react'
import { BRAND_LONG } from '@/lib/brand'

export function Footer() {
  const t = useTranslations('common')
  const locale = useLocale()
  // Links mit Locale-Präfix (kein Umweg über Redirect), z. B. /de/impressum
  const l = (pfad: string) => `/${locale}${pfad}`
  const jahr = new Date().getFullYear()

  return (
    <footer style={{
      background: 'var(--btb-dunkel)',
      color: 'var(--btb-creme)',
      padding: '3rem 0 1.5rem',
      marginTop: '4rem',
    }}>
      <div className="container-btb">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '2rem',
          marginBottom: '2rem',
        }}>
          {/* Brand */}
          <div>
            <div style={{
              fontFamily: 'var(--font-garamond)',
              fontSize: '1.4rem',
              fontWeight: 700,
              color: 'var(--btb-creme)',
              marginBottom: '0.75rem',
            }}>
              {BRAND_LONG}
            </div>
            <p style={{ fontSize: '0.9rem', opacity: 0.7, lineHeight: 1.6, marginBottom: '1rem' }}>
              {t('footer.tagline')}
            </p>
            <a
              href="mailto:office@b-t-m-m.com"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                color: 'var(--btb-oliv)', fontSize: '0.875rem', textDecoration: 'none',
              }}
            >
              <Mail size={15} />
              office@b-t-m-m.com
            </a>
          </div>

          {/* Konzept */}
          <div>
            <h4 style={{
              fontFamily: 'var(--font-garamond)',
              fontSize: '1rem',
              color: 'var(--btb-oliv)',
              marginBottom: '0.75rem',
            }}>
              {t('nav.konzept')}
            </h4>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              {[
                { href: '/konzept', label: t('footer.ueberblick') },
                { href: '/konzept/wirtschaft', label: t('footer.wirtschaft') },
                { href: '/konzept/gemeinschaft', label: t('footer.gemeinschaft') },
                { href: '/konzept/international', label: t('footer.international') },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={l(item.href)}
                  style={{ color: 'var(--btb-creme)', fontSize: '0.875rem', opacity: 0.75, textDecoration: 'none' }}
                  className="hover:opacity-100"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Angebote */}
          <div>
            <h4 style={{
              fontFamily: 'var(--font-garamond)',
              fontSize: '1rem',
              color: 'var(--btb-oliv)',
              marginBottom: '0.75rem',
            }}>
              {t('nav.angebote')}
            </h4>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              {[
                { href: '/angebote', label: t('footer.ueberblick') },
                { href: '/was-du-sparst', label: t('footer.was_du_sparst') },
                { href: '/kosten', label: t('footer.kosten') },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={l(item.href)}
                  style={{ color: 'var(--btb-creme)', fontSize: '0.875rem', opacity: 0.75, textDecoration: 'none' }}
                  className="hover:opacity-100"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Mitmachen & Links */}
          <div>
            <h4 style={{
              fontFamily: 'var(--font-garamond)',
              fontSize: '1rem',
              color: 'var(--btb-oliv)',
              marginBottom: '0.75rem',
            }}>
              {t('nav.mitmachen')}
            </h4>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              {[
                { href: '/mitmachen', label: t('footer.btmm_kennenlernen') },
                { href: '/ueber-samjo', label: t('nav.ueberSamjo') },
                { href: '/erfahrungen', label: t('footer.erfahrungen') },
                { href: '/gruendung', label: t('footer.gruendung') },
                { href: '/offene-fragen', label: t('footer.offene_fragen') },
                { href: '/zellen', label: t('nav.zellen') },
                { href: '/faq', label: t('nav.faq') },
                { href: '/dokumente', label: t('nav.dokumente') },
                { href: '/rechner', label: t('nav.rechner') },
                { href: '/im-kern', label: t('nav.imKern') },
                { href: '/lernpfad', label: t('nav.lernpfad') },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={l(item.href)}
                  style={{ color: 'var(--btb-creme)', fontSize: '0.875rem', opacity: 0.75, textDecoration: 'none' }}
                  className="hover:opacity-100"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* App */}
          <div>
            <h4 style={{
              fontFamily: 'var(--font-garamond)',
              fontSize: '1rem',
              color: 'var(--btb-oliv)',
              marginBottom: '0.75rem',
            }}>
              {t('nav.app')}
            </h4>
            <p style={{ fontSize: '0.875rem', opacity: 0.7, marginBottom: '0.75rem', lineHeight: 1.5 }}>
              {t('footer.app_text')}
            </p>
            <Link
              href={l('/app')}
              style={{
                display: 'block', marginBottom: '0.5rem',
                color: 'var(--btb-creme)', fontSize: '0.875rem', opacity: 0.75, textDecoration: 'none',
              }}
              className="hover:opacity-100"
            >
              {t('footer.app_link')}
            </Link>
            <a
              href="https://app.b-t-m-m.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                color: 'var(--btb-oliv)', fontSize: '0.875rem', textDecoration: 'none', fontWeight: 600,
              }}
            >
              app.b-t-m-m.com
              <ExternalLink size={13} />
            </a>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid rgba(240,233,182,0.15)',
          paddingTop: '1.5rem',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1rem',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <p style={{ fontSize: '0.8rem', opacity: 0.5 }}>
            {t('footer.copyright', { jahr })}
          </p>
          <div style={{ display: 'flex', gap: '1.25rem' }}>
            <Link href={l('/impressum')} style={{ color: 'var(--btb-creme)', fontSize: '0.8rem', opacity: 0.6, textDecoration: 'none' }}
              className="hover:opacity-100">
              {t('footer.impressum')}
            </Link>
            <Link href={l('/impressum#datenschutz')} style={{ color: 'var(--btb-creme)', fontSize: '0.8rem', opacity: 0.6, textDecoration: 'none' }}
              className="hover:opacity-100">
              {t('footer.datenschutz')}
            </Link>
            <Link href={l('/buchungsbedingungen')} style={{ color: 'var(--btb-creme)', fontSize: '0.8rem', opacity: 0.6, textDecoration: 'none' }}
              className="hover:opacity-100">
              {t('footer.buchungsbedingungen')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
