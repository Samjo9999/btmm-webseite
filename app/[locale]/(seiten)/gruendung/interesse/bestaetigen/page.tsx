import { BildKopf } from '@/components/btmm/BildKopf'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { SeitenRahmen, Abschnitt } from '@/components/btmm/Bausteine'
import { InteresseToken } from '@/components/Interesse'
import { edgeUrl, interessenlisteAktiv } from '@/lib/interessenliste.mjs'

// Schalter aus (Standard): die Seite existiert nicht. Nie indexieren (Token im Link).
export const dynamic = 'force-dynamic'

type P = { params: { locale: string } }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  if (!interessenlisteAktiv()) notFound()
  const t = await getTranslations({ locale: params.locale, namespace: 'interesse' })
  return { title: t('bestaetigen_titel'), robots: { index: false, follow: false } }
}

export default async function Seite({ params: { locale } }: P) {
  if (!interessenlisteAktiv()) notFound()
  setRequestLocale(locale)
  const t = await getTranslations('interesse')
  return (
    <SeitenRahmen>
      <BildKopf h="h06" titel={t('bestaetigen_titel')} />
      <div className="btmm-inhalt">
        <Abschnitt>
          <InteresseToken aktion="bestaetigen" edgeUrl={edgeUrl()} />
        </Abschnitt>
      </div>
    </SeitenRahmen>
  )
}
