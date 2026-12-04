// BTMM-ADD-HOME-IMPORT-START
import { LernVideoBlock } from '@/components/btmm/LernVideo'
import { AktuellerDokumentenstand } from '@/components/btmm/AktuellerDokumentenstand'
// BTMM-ADD-HOME-IMPORT-END
import type { Metadata } from 'next'
import { HERO } from '@/lib/heroBilder'
import { getTranslations } from 'next-intl/server'
import { setRequestLocale } from 'next-intl/server'
import Link from 'next/link'
import Image from 'next/image'
import { TrendingUp, Users, Leaf, Smartphone, CreditCard, Layout } from 'lucide-react'
import { AnimatedCounter, SectionReveal } from '@/components/AnimatedCounter'
import { LogoLightbox } from '@/components/LogoLightbox'
import { HeroImageLightbox } from '@/components/HeroImageLightbox'
import { CommunityExperiencesSection } from '@/components/CommunityExperiencesSection'
import { BRAND_FULL, BRAND_LONG } from '@/lib/brand'
import { seitenMeta, ORGANISATION_LD, SITE_URL, SEITEN, KERNSEITEN, href } from '@/lib/seiten'
import { JsonLd, Karte } from '@/components/btmm/Bausteine'
import { SEITENBILDER } from '@/lib/seitenbilder'
import { seiteText } from '@/lib/seitenTexte'

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: 'home' })
  return seitenMeta('start', params.locale, { titel: t('meta.titel'), beschreibung: t('meta.beschreibung') })
}

export default async function HomePage({ params: { locale } }: { params: { locale: string } }) {
  const tHero = await getTranslations('heroBilder')
  const t = await getTranslations('home')
  const tc = await getTranslations('common')

  return (
    <div className="btmm-klar">
      {/* ── 1. HERO ── */}
      <section className="klar-hero">
        {/* Forest background image */}
        <Image
          src={HERO.h01}
          alt={tHero('h01')}
          fill
          style={{ objectFit: 'cover' }}
          priority
        />
        <HeroImageLightbox
          src={HERO.h01}
          alt={tHero('h01')}
        />
        <div className="klar-hero-inhalt">
          <LogoLightbox
            src="/logo-glow-schrift-weiss.png"
            alt={`${BRAND_FULL} Logo`}
            width={320}
            height={320}
            className="klar-logo"
            priority
          />
          {/* Hero beantwortet zuerst: Was ist das? Für wen ist das? (Feedback 30.11.2026) */}
          <p className="klar-dach">{BRAND_LONG} · {t('start.dach')}</p>
          <h1>{t('start.h1')}</h1>
          <p className="klar-slogan">{t('hero.slogan')}</p>
          <p className="klar-satz">{t('start.satz')}</p>
          <div className="klar-knoepfe">
            <Link href={href(locale, 'lernpfad')} className="btn-primary">
              {t('start.lernpfad_starten')}
            </Link>
            <Link href={href(locale, 'mitmachen')} className="btn-secondary">
              {t('start.mitmachen')}
            </Link>
          </div>
          <p className="klar-fuerwen">{t('start.fuerwen')}</p>
          <p className="klar-ki">
            <a href={`/tuer/index.html?lang=${locale}`}>{t('start.ki')}</a>
          </p>
        </div>
      </section>

      {/* ── INFINITY LOOP (direkt unter dem Hero, Nutzer 30.11.2026) ── */}
      <section style={{
        background: 'linear-gradient(135deg, #1a5a8a 0%, var(--btb-blau) 50%, #1a5a8a 100%)',
        padding: '4rem 1.5rem',
        textAlign: 'center',
      }}>
        <div className="container-btb" style={{ maxWidth: 680 }}>
          <SectionReveal>
            <Image
              src="/infinity-gold.png"
              alt="Infinity Loop – Back to Meaning Maximization"
              width={200}
              height={200}
              style={{ margin: '0 auto 0.5rem', objectFit: 'contain' }}
            />
            <p style={{
              fontFamily: 'var(--font-garamond)',
              fontStyle: 'italic',
              fontSize: '0.95rem',
              color: 'var(--btb-creme)',
              opacity: 0.85,
              margin: '0 auto 1.25rem',
              maxWidth: 420,
            }}>
              {t('infinity.caption')}
            </p>
          </SectionReveal>
          <SectionReveal delay={0.2}>
            <h2 style={{
              fontFamily: 'var(--font-garamond)',
              fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)',
              color: 'var(--btb-creme)',
              marginBottom: '0.75rem',
              fontStyle: 'italic',
            }}>
              {t('start.neu_denken_titel')}
            </h2>
            <p style={{
              color: 'var(--btb-creme)',
              opacity: 0.85,
              lineHeight: 1.75,
              fontSize: '1.05rem',
              maxWidth: 540,
              margin: '0 auto',
            }}>
              {t('start.neu_denken_text')}
            </p>
          </SectionReveal>
        </div>
      </section>

      {/* Lernpfad, Video 1 */}
      <LernVideoBlock nr={1} locale={locale} />

      {/* ── Kernseiten (Seitenstruktur SEO, modular aus lib/seiten.ts) ── */}
      <JsonLd daten={[ORGANISATION_LD, { '@type': 'WebSite', name: BRAND_FULL, url: SITE_URL, inLanguage: locale === 'de' ? 'de-DE' : locale, publisher: { '@id': ORGANISATION_LD['@id'] } }]} />
      <section className="btmm-kopf" style={{ paddingTop: '3rem' }}>
        <h2 style={{ color: 'var(--btmm-dunkel)', fontSize: 'clamp(1.8rem,3.5vw,2.6rem)', maxWidth: 820, margin: '0 auto .75rem' }}>{t('start.anfangen_titel')}</h2>
        <p className="btmm-unterzeile">{t('start.anfangen_text')}</p>
        <div className="btmm-raster" style={{ maxWidth: 1100, margin: '2rem auto 0', textAlign: 'left' }}>
          {KERNSEITEN.map((k) => (
            <Karte key={k} titel={seiteText(locale, k).kurz} link={href(locale, k)} bild={SEITENBILDER[k]}>
              <p style={{ fontSize: '1rem', opacity: 0.8 }}>{seiteText(locale, k).beschreibung}</p>
            </Karte>
          ))}
        </div>
      </section>

<section className="btmm-seite"><div className="btmm-inhalt"><AktuellerDokumentenstand locale={locale} /></div></section>
      {/* ── 2. WAS IST BTMM ── */}
      <section className="section" style={{ background: 'var(--btb-weiss)' }}>
        <div className="container-btb">
          <SectionReveal>
            <h2 style={{
              fontFamily: 'var(--font-garamond)',
              fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
              textAlign: 'center',
              marginBottom: '0.75rem',
              color: 'var(--btb-oliv)',
            }}>
              {t('start.traegt_titel')}
            </h2>
            <p style={{ textAlign: 'center', opacity: 0.6, marginBottom: '3rem', maxWidth: 540, margin: '0 auto 3rem' }}>
              {t('start.traegt_text')}
            </p>
          </SectionReveal>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
          }}>
            {[
              {
                icon: <TrendingUp size={32} style={{ color: 'var(--btb-rot)' }} />,
                titel: t('start.saeule_wirtschaft_titel'),
                text: t('start.saeule_wirtschaft_text'),
                href: `/${locale}/konzept/wirtschaft`,
              },
              {
                icon: <Users size={32} style={{ color: 'var(--btb-blau)' }} />,
                titel: t('start.saeule_gemeinschaft_titel'),
                text: t('start.saeule_gemeinschaft_text'),
                href: `/${locale}/konzept/gemeinschaft`,
              },
              {
                icon: <Leaf size={32} style={{ color: 'var(--btb-oliv)' }} />,
                titel: t('start.saeule_nachhaltigkeit_titel'),
                text: t('start.saeule_nachhaltigkeit_text'),
                href: `/${locale}/nachhaltigkeit`,
              },
            ].map((item, i) => (
              <SectionReveal key={i} delay={i * 0.15}>
                <div className="card-btb" style={{ height: '100%' }}>
                  <div style={{ marginBottom: '1rem' }}>{item.icon}</div>
                  <h3 style={{
                    fontFamily: 'var(--font-garamond)',
                    fontSize: '1.3rem',
                    color: 'var(--btb-dunkel)',
                    marginBottom: '0.75rem',
                  }}>
                    {item.titel}
                  </h3>
                  <p style={{ color: 'var(--btb-dunkel)', opacity: 0.75, lineHeight: 1.7, marginBottom: '1.25rem' }}>
                    {item.text}
                  </p>
                  <Link href={item.href} style={{ color: 'var(--btb-blau)', fontWeight: 600, fontSize: '0.9rem' }}>
                    {tc('actions.mehr_erfahren')} →
                  </Link>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. APP TEASER (Kurztext, Funktionen stehen auf /app) ── */}
      <section className="section" style={{ background: 'var(--btb-weiss)' }}>
        <div className="container-btb" style={{ textAlign: 'center' }}>
          <SectionReveal>
            <h2 style={{
              fontFamily: 'var(--font-garamond)',
              fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
              color: 'var(--btb-oliv)',
              marginBottom: '0.5rem',
            }}>
              {t('app_teaser.titel')}
            </h2>
            <p style={{ opacity: 0.75, marginBottom: '2rem', maxWidth: 560, marginInline: 'auto' }}>
              {t('app_teaser.text')}
            </p>
          </SectionReveal>
          <Link
            href={href(locale, 'app')}
            className="btn-primary"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
          >
            {t('app_teaser.cta')}
          </Link>
        </div>
      </section>

      {/* ── 5. MEMBERSHIP TIERS ── */}
      <section className="section" style={{ background: 'var(--btb-weiss)' }}>
        <div className="container-btb">
          <SectionReveal>
            <h2 style={{
              fontFamily: 'var(--font-garamond)',
              fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
              textAlign: 'center',
              marginBottom: '0.75rem',
              color: 'var(--btb-oliv)',
            }}>
              {t('mitgliedschaft.titel')}
            </h2>
            <p style={{ textAlign: 'center', opacity: 0.65, marginBottom: '3rem', maxWidth: 560, margin: '0 auto 3rem' }}>
              {t('mitgliedschaft.untertitel')}
            </p>
          </SectionReveal>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1.5rem',
            marginBottom: '2rem',
          }}>
            {t.raw('mitgliedschaft.stufen').map((tier: any, i: number) => (
              <SectionReveal key={i} delay={i * 0.12}>
                <div className="card-btb" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <h3 style={{
                    fontFamily: 'var(--font-garamond)',
                    fontSize: '1.25rem',
                    color: 'var(--btb-rot)',
                    marginBottom: '0.5rem',
                  }}>
                    {tier.stufe}
                  </h3>
                  <p style={{
                    fontSize: '1rem',
                    fontWeight: 600,
                    color: 'var(--btb-oliv)',
                    marginBottom: '0.75rem',
                  }}>
                    {tier.preis}
                  </p>
                  <p style={{
                    fontSize: '0.9rem',
                    color: 'var(--btb-dunkel)',
                    opacity: 0.7,
                    lineHeight: 1.6,
                    marginBottom: '1rem',
                    flex: 1,
                  }}>
                    {tier.beschreibung}
                  </p>
                  <div style={{
                    paddingTop: '1rem',
                    borderTop: '1px solid rgba(143,169,66,0.15)',
                    fontSize: '0.85rem',
                    color: 'var(--btb-blau)',
                    fontWeight: 600,
                  }}>
                    {tier.benefits}
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>

          <div style={{ textAlign: 'center' }}>
            <Link href={href(locale, 'mitmachen')} className="btn-primary">
              {tc('actions.mehr_erfahren')} →
            </Link>
          </div>
        </div>
      </section>

      {/* ── 6. MEMBERSHIP CTA ── */}
      <section className="section" style={{ background: 'var(--btb-weiss)' }}>
        <div className="container-btb">
          <div style={{
            maxWidth: 680, margin: '0 auto',
            background: 'var(--btb-creme)',
            borderRadius: 16, padding: '2.5rem',
            border: '1px solid rgba(143,169,66,0.2)',
          }}>
            <SectionReveal>
              <h2 style={{
                fontFamily: 'var(--font-garamond)',
                fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
                color: 'var(--btb-oliv)',
                marginBottom: '0.75rem',
              }}>
                {t('start.netzwerk_titel')}
              </h2>
              <p style={{ lineHeight: 1.75, opacity: 0.8, marginBottom: '1.75rem' }}>
                {t('start.netzwerk_text')}
              </p>
              <div style={{ marginTop: '1.5rem' }}>
                <Link href={href(locale, 'mitmachen')} className="btn-oliv">
                  {t('start.mitmachen')}
                </Link>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>
    </div>
  )
}
