import { BildKopf } from '@/components/btmm/BildKopf'
import { LernVideoBlock } from '@/components/btmm/LernVideo'
import type { Metadata } from 'next'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { SeitenRahmen, WeiterLinks } from '@/components/btmm/Bausteine'
import { GeldflussDiagramm } from '@/components/btmm/GeldflussDiagramm'
import { NeueInhalteStil } from '@/components/btmm/NeueInhalteStil'
import { SITE_URL, openGraphFuer, twitterFuer } from '@/lib/seiten'

type P = { params: { locale: string } }
export function generateMetadata({ params }: P): Metadata {
  const url = `${SITE_URL}/${params.locale}/geldfluss`
  const title = 'Geldfluss – Prozentzahlen einfach erklärt | BtMM'
  const description = 'Vom Umsatz zu Grundlohn, Rücklagen, Bonus und gemeinsamer Zukunft: der BtMM-Geldfluss als übersichtliches Diagramm mit Prozenten und Beispielrechnung.'
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: openGraphFuer({ title, description, url }),
    twitter: twitterFuer(),
  }
}
export default async function GeldflussSeite({ params: { locale } }: P) {
  setRequestLocale(locale)
  const tk = await getTranslations({ locale, namespace: 'common' })
  return <SeitenRahmen><div className="btmm-ergaenzung">
    <NeueInhalteStil />
    <BildKopf h="h06" titel={tk('kopf.geldfluss.titel')} unterzeile={tk('kopf.geldfluss.unterzeile')} />
    <div className="btmm-inhalt">
      <GeldflussDiagramm />
      <LernVideoBlock nr={5} locale={locale} />
      <WeiterLinks locale={locale} seiten={['wissen', 'lernpfad', 'wasDuSparst', 'kosten', 'mitmachen']} />
    </div>
  </div></SeitenRahmen>
}
