import Link from 'next/link'
import { LERNVIDEO_BASIS, STATIONEN } from '@/lib/lernweg.mjs'
import { lernvideoText } from '@/lib/seitenTexte'

/** Ein Video des Lernpfads. Lädt erst beim Abspielen; englische Untertitel sind im Bild. */
export function LernVideo({ nr, locale = 'de' }: { nr: number; locale?: string }) {
  const s = STATIONEN[nr - 1]
  return (
    <figure className="btmm-lernvideo">
      <video controls playsInline preload="none" poster={`${LERNVIDEO_BASIS}/${nr}.jpg`} aria-label={`Video ${nr}: ${s.titel}`}>
        <source src={`${LERNVIDEO_BASIS}/${nr}.mp4`} type="video/mp4" />
      </video>
      <figcaption>{lernvideoText(locale, 'ki_hinweis')}</figcaption>
    </figure>
  )
}

/** Video samt Weg in den ganzen Lernpfad, zum Einbau auf passenden Seiten. */
export function LernVideoBlock({ nr, locale, ohneWeiter = false }: { nr: number; locale: string; ohneWeiter?: boolean }) {
  const s = STATIONEN[nr - 1]
  const de = locale === 'de'
  const naechste = STATIONEN[nr]
  const pfad = `/${locale}/lernpfad`
  return (
    <section className="btmm-lernblock" aria-labelledby={`lernvideo-${nr}`}>
      <p className="lb-dach">{lernvideoText(locale, 'dach', { nr, n: STATIONEN.length })}</p>
      <h2 id={`lernvideo-${nr}`}>{de ? s.titel : lernvideoText(locale, 'titel_fremd')}</h2>
      {de && <p className="lb-satz">{s.satz}</p>}
      <LernVideo nr={nr} locale={locale} />
      <p className="lb-wege">
        <Link href={`${pfad}#station-${nr}`}>{lernvideoText(locale, 'beispiel')}</Link>
        {!ohneWeiter && (naechste
          ? <Link href={`${pfad}#station-${nr + 1}`}>{de ? `Weiter: ${naechste.titel}` : lernvideoText(locale, 'weiter')}</Link>
          : <Link href={pfad}>{lernvideoText(locale, 'alle')}</Link>)}
      </p>
    </section>
  )
}
