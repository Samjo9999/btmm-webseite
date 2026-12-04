// Wiederverwendbare Bausteine für alle neuen BtMM-Seiten (Design wie BtMM-App).
import Image from 'next/image'
import { HeroImageLightbox } from '@/components/HeroImageLightbox'
import { LogoLightbox } from '@/components/LogoLightbox'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { SEITEN, href, type SeitenSchluessel } from '@/lib/seiten'
import { BRAND_FULL } from '@/lib/brand'
import { SEITENBILDER } from '@/lib/seitenbilder'
import { seiteText, weiterlesenText } from '@/lib/seitenTexte'

export function JsonLd({ daten }: { daten: object | object[] }) {
  const graph = Array.isArray(daten) ? daten : [daten]
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c') }}
    />
  )
}

/** Seitenkopf. Mit `bild` bleibt das farbige Foto der Webseite der Hintergrund (wie bisher),
 *  Titel liegt darüber (kein Logo auf Unterseiten, Nutzer 20.11.); ohne `bild` creme Grund. */
export function SeitenKopf({ titel, unterzeile, bild, bildAlt = '' }: { titel: string; unterzeile?: string; bild?: string; bildAlt?: string }) {
  if (bild) {
    return (
      <section className="btmm-kopf btmm-kopf--bild">
        <Image src={bild} alt={bildAlt} fill style={{ objectFit: 'cover' }} priority />
        <HeroImageLightbox src={bild} alt={bildAlt || titel} />
        <div className="btmm-kopf-glas">
          <h1>{titel}</h1>
          {unterzeile && <p className="btmm-unterzeile">{unterzeile}</p>}
        </div>
      </section>
    )
  }
  return (
    <section className="btmm-kopf">
      <h1>{titel}</h1>
      {unterzeile && <p className="btmm-unterzeile">{unterzeile}</p>}
    </section>
  )
}

export function Abschnitt({ titel, children, id }: { titel?: string; children: ReactNode; id?: string }) {
  return (
    <section className="btmm-abschnitt" id={id}>
      {titel && <h2>{titel}</h2>}
      {children}
    </section>
  )
}

/** Foto im 16:9-Format über einer Karte oder einem Abschnitt (rein dekorativ, Nachweise im Impressum). */
export function Foto({ src, alt = '', className = 'btmm-foto' }: { src: string; alt?: string; className?: string }) {
  return <Image src={src} alt={alt} width={1280} height={720} className={className} sizes="(max-width: 600px) 100vw, 400px" />
}

export function Karte({ titel, children, link, bild }: { titel: string; children?: ReactNode; link?: string; bild?: string }) {
  const inhalt = (
    <>
      {bild && <Foto src={bild} className="btmm-karte-foto" />}
      <h3>{titel}</h3>
      {children}
    </>
  )
  const klasse = bild ? 'btmm-karte btmm-karte--foto' : 'btmm-karte'
  return link ? <Link href={link} className={klasse}>{inhalt}</Link> : <div className={klasse}>{inhalt}</div>
}

/** Markiert etwas ausdrücklich als offen / in Prüfung */
export function Offen({ children, label = 'Noch offen:' }: { children: ReactNode; label?: string }) {
  return (
    <div className="btmm-hinweis btmm-hinweis--offen">
      <strong>{label}</strong> {children}
    </div>
  )
}

/** Markiert Zahlen als Rechnung ohne Zusage */
export function Rechnung({ children }: { children?: ReactNode }) {
  return (
    <div className="btmm-hinweis btmm-hinweis--rechnung">
      <strong>Rechnung, keine Zusage:</strong>{' '}
      {children ?? 'Die Zahlen stammen aus dem BtMM-Rechner (v2.13.0, realistisches Szenario). Was du wirklich sparst, hängt von deinen Ausgaben ab.'}
    </div>
  )
}

export function Marke({ art }: { art: 'offen' | 'geplant' }) {
  return <span className={`btmm-marke btmm-marke--${art}`}>{art === 'offen' ? 'offen' : 'in Planung'}</span>
}

export function Knopf({ link, children }: { link: string; children: ReactNode }) {
  return link.startsWith('mailto:') ? (
    <a href={link} className="btmm-knopf">{children}</a>
  ) : (
    <Link href={link} className="btmm-knopf">{children}</Link>
  )
}

/** Interne Verlinkung: „Weiterlesen“-Karten aus dem Seiten-Register */
export function WeiterLinks({ locale, seiten, titel }: { locale: string; seiten: SeitenSchluessel[]; titel?: string }) {
  titel = titel ?? weiterlesenText(locale)
  return (
    <nav className="btmm-weiter" aria-label={titel}>
      <h2>{titel}</h2>
      <div className="btmm-raster">
        {seiten.map((s) => (
          <Karte key={s} titel={seiteText(locale, s).kurz} link={href(locale, s)} bild={SEITENBILDER[s]}>
            <p style={{ fontSize: '1rem', opacity: 0.8 }}>{seiteText(locale, s).beschreibung}</p>
          </Karte>
        ))}
      </div>
    </nav>
  )
}

export function SeitenRahmen({ children }: { children: ReactNode }) {
  return <div className="btmm-seite">{children}</div>
}
