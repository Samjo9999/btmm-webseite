import { LernVideoBlock } from '@/components/btmm/LernVideo'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { MapPin, Plus, Clock } from 'lucide-react'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { SectionReveal } from '@/components/AnimatedCounter'
import { HeroImageLightbox } from '@/components/HeroImageLightbox'
import { href } from '@/lib/seiten'

export const dynamic = 'force-dynamic'

type P = { params: { locale: string } }

const HERO_BILD = 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&q=80'

export async function generateMetadata({ params: { locale } }: P): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'zellen' })
  return {
    title: t('meta.title'),
    description: t('meta.description'),
  }
}

export default async function ZellenPage({ params: { locale } }: P) {
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'zellen' })

  const kpis = [
    { value: t('overview.status_wert'), label: t('overview.status_label'), color: 'var(--btb-rot)' },
    { value: t('overview.standort_wert'), label: t('overview.standort_label'), color: 'var(--btb-blau)' },
    { value: t('overview.keim_wert'), label: t('overview.keim_label'), color: 'var(--btb-oliv)' },
  ] as const

  return (
    <>
      <section style={{
        position: 'relative',
        overflow: 'hidden',
        background: '#1a1505',
        padding: '5rem 1.5rem 4rem', textAlign: 'center',
      }}>
        <Image
          src={HERO_BILD}
          alt={t('hero.bild_alt')}
          fill
          style={{ objectFit: 'cover' }}
          priority
        />
        <HeroImageLightbox
          src={HERO_BILD}
          alt={t('hero.bild_alt')}
        />
        <div className="hero-text" style={{ maxWidth: 680, position: 'relative', zIndex: 2 }}>
          <SectionReveal>
            <h1 style={{
              fontFamily: 'var(--font-garamond)',
              fontSize: 'clamp(2.2rem, 4vw, 3.5rem)',
              color: 'var(--btb-creme)',
              marginBottom: '1rem',
            }}>
              {t('hero.titel')}
            </h1>
            <p style={{ color: 'var(--btb-creme)', opacity: 0.85, lineHeight: 1.8, fontSize: '1.05rem' }}>
              {t('hero.untertitel')}
            </p>
          </SectionReveal>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--btb-weiss)' }}>
        <div className="container-btb">
          <SectionReveal>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1.5rem',
              marginBottom: '3rem',
            }}>
              {kpis.map((kpi) => (
                <div key={kpi.label} className="card-btb" style={{ textAlign: 'center' }}>
                  <div style={{
                    fontSize: 'clamp(1.15rem, 2.4vw, 1.55rem)',
                    fontFamily: 'var(--font-garamond)',
                    fontWeight: 700,
                    color: kpi.color,
                    marginBottom: '0.5rem',
                    lineHeight: 1.25,
                  }}>
                    {kpi.value}
                  </div>
                  <p style={{ color: 'var(--btb-dunkel)', opacity: 0.7 }}>{kpi.label}</p>
                </div>
              ))}
            </div>
          </SectionReveal>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '1.5rem',
            marginBottom: '3rem',
          }}>
            <SectionReveal>
              <div className="card-btb" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  marginBottom: '1rem',
                  gap: '0.75rem',
                }}>
                  <div>
                    <h3 style={{
                      fontFamily: 'var(--font-garamond)',
                      fontSize: '1.3rem',
                      color: 'var(--btb-rot)',
                      marginBottom: '0.25rem',
                    }}>
                      {t('freiburg.titel')}
                    </h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', opacity: 0.7 }}>
                      <MapPin size={14} />
                      {t('freiburg.ort')}
                    </div>
                  </div>
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    padding: '0.3rem 0.6rem',
                    borderRadius: 4,
                    background: 'rgba(42,124,171,0.1)',
                    color: 'var(--btb-blau)',
                    flexShrink: 0,
                  }}>
                    <Clock size={20} strokeWidth={2} aria-hidden="true" />
                    {t('freiburg.status')}
                  </div>
                </div>

                <p style={{
                  color: 'var(--btb-dunkel)',
                  opacity: 0.85,
                  lineHeight: 1.6,
                  marginBottom: '1.5rem',
                  paddingBottom: '1.5rem',
                  borderBottom: '1px solid rgba(0,0,0,0.05)',
                }}>
                  {t('freiburg.text')}
                </p>

                <div style={{ marginBottom: '0.5rem', flexGrow: 1 }}>
                  <p style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--btb-dunkel)' }}>
                    {t('freiburg.fachbereiche_label')}
                  </p>
                  <span
                    style={{
                      display: 'inline-block',
                      background: 'rgba(182,24,24,0.08)',
                      color: 'var(--btb-rot)',
                      padding: '0.35rem 0.7rem',
                      borderRadius: 6,
                      fontSize: '0.8rem',
                      fontWeight: 500,
                    }}
                  >
                    {t('freiburg.fachbereiche')}
                  </span>
                </div>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.1}>
              <div className="card-btb" style={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
                background: 'linear-gradient(135deg, rgba(182,24,24,0.05), rgba(143,169,66,0.05))',
                borderStyle: 'dashed',
              }}>
                <div style={{
                  width: 56, height: 56, borderRadius: 12,
                  background: 'rgba(182,24,24,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '1rem',
                }}>
                  <Plus size={28} style={{ color: 'var(--btb-rot)' }} />
                </div>
                <h3 style={{
                  fontFamily: 'var(--font-garamond)',
                  fontSize: '1.2rem',
                  color: 'var(--btb-rot)',
                  marginBottom: '0.5rem',
                }}>
                  {t('zellenliste.neue_zelle_titel')}
                </h3>
                <p style={{
                  color: 'var(--btb-dunkel)',
                  opacity: 0.7,
                  fontSize: '0.9rem',
                  marginBottom: '1.5rem',
                  lineHeight: 1.5,
                }}>
                  {t('zellenliste.neue_zelle_text')}
                </p>
                <Link href={href(locale, 'mitmachen')} className="btn-primary" style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}>
                  {t('zellenliste.neue_zelle_button')}
                </Link>
              </div>
            </SectionReveal>
          </div>

          <SectionReveal>
            <div style={{
              background: 'var(--btb-creme)',
              borderRadius: 12,
              padding: '2rem',
              marginTop: '2rem',
            }}>
              <h3 style={{
                fontFamily: 'var(--font-garamond)',
                color: 'var(--btb-oliv)',
                fontSize: '1.3rem',
                marginBottom: '1rem',
              }}>
                {t('info.titel')}
              </h3>
              <p style={{
                color: 'var(--btb-dunkel)',
                opacity: 0.8,
                lineHeight: 1.7,
                marginBottom: '1rem',
              }}>
                {t('info.text1')}
              </p>
              <p style={{
                color: 'var(--btb-dunkel)',
                opacity: 0.8,
                lineHeight: 1.7,
              }}>
                {t('info.text2')}
              </p>
            </div>
          </SectionReveal>
        </div>
      </section>
      <LernVideoBlock nr={7} locale={locale} />
    </>
  )
}
