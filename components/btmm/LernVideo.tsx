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
export function LernVideoBlock({ nr, locale, ohneWeiter = false }: { nr: number; locale: string; ohneWeiter?: boolean }) {
  const s = STATIONEN[nr - 1]
  const de = locale === 'de'
  const naechste = STATIONEN[nr]
  const pfad = `/${locale}/lernpfad`
  return (
    <section className="btmm-lernblock" aria-labelledby={`lernvideo-${nr}`}>
      <p className="lb-dach">{de ? `Lernpfad · Station ${nr} von ${STATIONEN.length}` : `Learning path · step ${nr} of ${STATIONEN.length}`}</p>
      <h2 id={`lernvideo-${nr}`}>{de ? s.titel : 'In one minute (German, English subtitles)'}</h2>
      {de && <p className="lb-satz">{s.satz}</p>}
      <LernVideo nr={nr} />
      <p className="lb-wege">
        <Link href={`${pfad}#station-${nr}`}>{de ? 'Beispiel nachlesen' : 'Read the example (German)'}</Link>
        {!ohneWeiter && (naechste
          ? <Link href={`${pfad}#station-${nr + 1}`}>{de ? `Weiter: ${naechste.titel}` : 'Next step'}</Link>
          : <Link href={pfad}>{de ? 'Alle Stationen' : 'All steps'}</Link>)}
      </p>
    </section>
  )
}
