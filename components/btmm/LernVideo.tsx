import Link from 'next/link'
import { LERNVIDEO_BASIS, STATIONEN } from '@/lib/lernweg.mjs'

/** Ein Video des Lernpfads. Lädt erst beim Abspielen; englische Untertitel sind im Bild. */
export function LernVideo({ nr }: { nr: number }) {
  const s = STATIONEN[nr - 1]
  return (
    <figure className="btmm-lernvideo">
      <video controls playsInline preload="none" poster={`${LERNVIDEO_BASIS}/${nr}.jpg`} aria-label={`Video ${nr}: ${s.titel}`}>
        <source src={`${LERNVIDEO_BASIS}/${nr}.mp4`} type="video/mp4" />
      </video>
      <figcaption>Mit KI erstellt: Avatar von Johannes-Samuel Gartzke. Englische Untertitel.</figcaption>
    </figure>
  )
}

/** Video samt Weg in den ganzen Lernpfad, zum Einbau auf passenden Seiten. */
export function LernVideoBlock({ nr, locale }: { nr: number; locale: string }) {
  const s = STATIONEN[nr - 1]
  const de = locale === 'de'
  return (
    <section className="btmm-lernblock" aria-labelledby={`lernvideo-${nr}`}>
      <h2 id={`lernvideo-${nr}`}>{de ? `In einer Minute: ${s.titel}` : 'In one minute (German, English subtitles)'}</h2>
      <LernVideo nr={nr} />
      <p><Link href={`/${locale}/lernpfad#station-${nr}`}>{de ? 'Mit Beispiel nachlesen im Lernpfad' : 'Open the learning path (German)'}</Link></p>
    </section>
  )
}
