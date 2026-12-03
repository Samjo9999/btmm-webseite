// BTMM-ADD-HOME-IMPORT-START
import { ThemenUeberblick } from '@/components/btmm/ThemenUeberblick'
import { AktuellerDokumentenstand } from '@/components/btmm/AktuellerDokumentenstand'
// BTMM-ADD-HOME-IMPORT-END
import type { Metadata } from 'next'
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

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: 'home' })
  return seitenMeta('start', params.locale, { titel: t('meta.titel'), beschreibung: t('meta.beschreibung') })
}

export default async function HomePage({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations('home')
  const tc = await getTranslations('common')

  return (
    <>
      {/* ── 1. HERO ── */}
      <section style={{
        minHeight: '85vh',
        background: 'var(--btb-creme)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        textAlign: 'center', padding: '3rem 1.5rem',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Forest background image */}
        <Image
          src="https://images.unsplash.com/photo-1448375240586-882707db888b?w=1920&q=80"
          alt="Wald – ein hoch vernetztes Ökosystem"
          fill
          style={{ objectFit: 'cover' }}
          priority
        />
        <HeroImageLightbox
          src="https://images.unsplash.com/photo-1448375240586-882707db888b?w=1920&q=80"
          alt="Wald – ein hoch vernetztes Ökosystem"
        />
        <div className="hero-text btmm-start-hero" style={{ position: 'relative', maxWidth: 740, zIndex: 2 }}>
          <div className="btmm-logo-nebel" style={{ marginBottom: '1rem', isolation: 'isolate' }}>
            <LogoLightbox
              src="/logo-glow-schrift-weiss.png"
              alt={`${BRAND_FULL} Logo`}
              width={320}
              height={320}
              className="btmm-hero-logo"
              style={{ margin: '0 auto', filter: 'drop-shadow(0 0 28px rgba(158, 87, 164, 0.95)) drop-shadow(0 0 48px rgba(176, 88, 179, 0.7)) drop-shadow(0 4px 18px rgba(0, 0, 0, 0.4))' }}
              priority
            />
          </div>

          {/* Hero beantwortet zuerst: Was ist das? Für wen ist das? (Feedback 30.11.2026) */}
          <p style={{
            fontSize: 'clamp(0.85rem, 1.6vw, 1rem)',
            fontWeight: 600,
            letterSpacing: '.08em',
            textTransform: 'uppercase',
            color: '#ffffff',
            marginBottom: '0.75rem',
            textShadow: '0 1px 6px rgba(0,0,0,0.7)',
          }}>
            {BRAND_LONG} · Genossenschaft im Aufbau
          </p>

          <h1 style={{
            fontFamily: 'var(--font-garamond)',
            fontSize: 'clamp(2.2rem, 5.5vw, 3.6rem)',
            fontWeight: 700,
            color: 'var(--btmm-logo-text-glow, #faf9f9)',
            marginBottom: '0.4rem',
            lineHeight: 1.1,
            textShadow: '0 2px 16px rgba(0,0,0,0.7), 0 1px 4px rgba(0,0,0,0.5)',
          }}>
            Wirtschaften auf Augenhöhe
          </h1>

          <p style={{
            fontFamily: 'var(--font-garamond)',
            fontStyle: 'italic',
            fontSize: 'clamp(1.35rem, 3vw, 1.9rem)',
            fontWeight: 600,
            color: '#ffffff',
            marginBottom: '0.9rem',
            lineHeight: 1.25,
            textShadow: '0 2px 12px rgba(0,0,0,0.7)',
          }}>
            {t('hero.slogan')}
          </p>

          <p style={{
            fontSize: 'clamp(1.05rem, 2vw, 1.3rem)',
            color: '#ffffff',
            lineHeight: 1.6,
            maxWidth: 620,
            margin: '0 auto 0.75rem',
            textShadow: '0 1px 6px rgba(0,0,0,0.6)',
          }}>
            Wir teilen Einkauf, Auto, Raum und Werkzeug und wirtschaften gemeinsam, achtsam statt kopflos.
          </p>

          <p style={{
            fontSize: 'clamp(1.05rem, 2vw, 1.3rem)',
            color: '#ffffff',
            lineHeight: 1.6,
            maxWidth: 620,
            margin: '0 auto 2.25rem',
            textShadow: '0 1px 6px rgba(0,0,0,0.6)',
          }}>
            Für alle, die mit weniger Geld besser leben und ihrer Arbeit wieder Sinn geben wollen: ab drei Leuten, Start in Freiburg, Ziel weltweit.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href={href(locale, 'soFunktionierts')} className="btn-primary">
              So funktioniert&apos;s
            </Link>
            <Link href="/mitmachen" className="btn-secondary">
              Mitmachen
            </Link>
          </div>

          <p style={{ marginTop: '1.25rem', fontSize: '0.95rem', textShadow: '0 1px 6px rgba(0,0,0,0.7)' }}>
            <a href={`/tuer/index.html?lang=${locale}`} style={{ color: '#ffffff', textDecoration: 'underline' }}>
              Lieber erst Fragen stellen? Unsere KI erklärt dir BtMM.
            </a>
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
              Wirtschaft neu denken
            </h2>
            <p style={{
              color: 'var(--btb-creme)',
              opacity: 0.85,
              lineHeight: 1.75,
              fontSize: '1.05rem',
              maxWidth: 540,
              margin: '0 auto',
            }}>
              Die heutige Wirtschaft ist in einem Zirkel gefangen: Wachstum um des Wachstums willen, Gewinn als Maß aller Dinge. Back to Meaning Maximization fragt: Was wäre anders, wenn wir Bedeutung, Gemeinschaft und Nachhaltigkeit ins Zentrum stellen würden?
            </p>
          </SectionReveal>
        </div>
      </section>

      {/* ── Sinnmaximierung: was wir damit meinen (Konzept Kapitel 16, ab v22.105.0) ── */}
      <section id="sinnmaximierung" className="btmm-sinn" aria-labelledby="sinn-titel">
        <div className="btmm-sinn-innen">
          <h2 id="sinn-titel">Was wir mit Sinnmaximierung meinen</h2>
          <p>
            Das Wort „maximieren“ kann nach Optimieren klingen. Gemeint ist das Gegenteil: achtsam und bewusst
            wirtschaften. Bei jeder Entscheidung fragen wir, was sie für Mensch und Natur bedeutet, und suchen den
            Sinn im Tun selbst.
          </p>
          <p className="btmm-sinn-schluss">
            Heute wird oft kopflos drauflos gewirtschaftet, ohne Rücksicht auf Natur und Mensch. Wir wollen es
            bewusst anders machen.
          </p>
          <Link href="/konzept/international#sinnmaximierung" className="btn-secondary">
            Mehr dazu im Konzept
          </Link>
        </div>
      </section>

      {/* ── Kernseiten (Seitenstruktur SEO, modular aus lib/seiten.ts) ── */}
      <JsonLd daten={[ORGANISATION_LD, { '@type': 'WebSite', name: BRAND_FULL, url: SITE_URL, inLanguage: 'de-DE', publisher: { '@id': ORGANISATION_LD['@id'] } }]} />
      <section className="btmm-kopf" style={{ paddingTop: '3rem' }}>
        <h2 style={{ color: 'var(--btmm-dunkel)', fontSize: 'clamp(1.8rem,3.5vw,2.6rem)', maxWidth: 820, margin: '0 auto .75rem' }}>Wo willst du anfangen?</h2>
        <p className="btmm-unterzeile">Die wichtigsten Seiten im Überblick: wie es funktioniert, was du sparst, was es kostet und was noch offen ist.</p>
        <div className="btmm-raster" style={{ maxWidth: 1100, margin: '2rem auto 0', textAlign: 'left' }}>
          {KERNSEITEN.map((k) => (
            <Karte key={k} titel={SEITEN[k].kurz} link={href(locale, k)} bild={SEITENBILDER[k]}>
              <p style={{ fontSize: '1rem', opacity: 0.8 }}>{SEITEN[k].beschreibung}</p>
            </Karte>
          ))}
        </div>
      </section>

{/* BTMM-ADD-HOME-THEMEN-START */}
<section className="btmm-seite"><div className="btmm-inhalt"><ThemenUeberblick locale={locale} /><AktuellerDokumentenstand locale={locale} /></div></section>
{/* BTMM-ADD-HOME-THEMEN-END */}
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
              Wirtschaft, die trägt
            </h2>
            <p style={{ textAlign: 'center', opacity: 0.6, marginBottom: '3rem', maxWidth: 540, margin: '0 auto 3rem' }}>
              Back to Meaning Maximization ist eine Vision von Wirtschaft, die Menschen und Gemeinschaft ins Zentrum stellt.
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
                titel: 'Wirtschaft mit Sinn',
                text: 'Profitabilität, die einem höheren Zweck dient — nicht Selbstzweck, sondern Mittel zum Zweck.',
                href: '/konzept/wirtschaft',
              },
              {
                icon: <Users size={32} style={{ color: 'var(--btb-blau)' }} />,
                titel: 'Gemeinschaft',
                text: 'Ein Netzwerk von Menschen und Betrieben, die zusammen wirtschaften und voneinander lernen.',
                href: '/konzept/gemeinschaft',
              },
              {
                icon: <Leaf size={32} style={{ color: 'var(--btb-oliv)' }} />,
                titel: 'Nachhaltigkeit',
                text: 'Wirtschaft, die Ressourcen respektiert und für zukünftige Generationen bewahrt.',
                href: '/nachhaltigkeit',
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
            <Link href="/mitmachen" className="btn-primary">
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
                Teil unseres Netzwerks werden
              </h2>
              <p style={{ lineHeight: 1.75, opacity: 0.8, marginBottom: '1.75rem' }}>
                Back to Meaning Maximization wächst durch Menschen wie dich. Als Praktizierender, Unternehmer oder Interessierter kannst du Teil eines Systems sein, das wirtschaftliche Stärke mit menschlicher Würde verbindet. Gemeinsam schaffen wir eine Alternative — lokal und global.
              </p>
              <div style={{ marginTop: '1.5rem' }}>
                <Link href="/mitmachen" className="btn-oliv">
                  Mitmachen
                </Link>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>
    </>
  )
}
