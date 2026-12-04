'use client'
// Kopfbild für Seiten, die keines hatten. Ohne `titel` nur das Bild (die Seite bringt ihre Überschrift selbst mit).
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { SeitenKopf } from '@/components/btmm/Bausteine'
import { HERO } from '@/lib/heroBilder'

export function BildKopf({ h, titel, unterzeile }: { h: keyof typeof HERO; titel?: string; unterzeile?: string }) {
  const t = useTranslations('heroBilder')
  if (titel) return <SeitenKopf titel={titel} unterzeile={unterzeile} bild={HERO[h]} bildAlt={t(h)} />
  return (
    <div className="btmm-kopf btmm-kopf--bild">
      <Image src={HERO[h]} alt={t(h)} fill style={{ objectFit: 'cover' }} priority sizes="100vw" />
    </div>
  )
}
