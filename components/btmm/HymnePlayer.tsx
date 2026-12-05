'use client'
import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { useTranslations } from 'next-intl'

/** Hymne auf der Mitmachen-Seite. Browser blockieren Ton ohne Klick meist (Autoplay-Regel):
 *  Wir versuchen es beim Aufruf, bei Blockierung bleibt ein gut sichtbarer Abspielen-Knopf. */
export function HymnePlayer({ titel = 'Die Hymne', hinweis = 'Die Hymne von Back to Meaning Maximization' }: { titel?: string; hinweis?: string }) {
  const ref = useRef<HTMLAudioElement>(null)
  const [laeuft, setLaeuft] = useState(false)
  const [blockiert, setBlockiert] = useState(false)
  const t = useTranslations('common')

  useEffect(() => {
    const a = ref.current
    if (!a) return
    a.play().then(() => setLaeuft(true)).catch(() => setBlockiert(true))
    // Startet ein Video auf der Seite, hält die Hymne an – nie zwei Tonspuren gleichzeitig.
    const beiVideo = (e: Event) => { if (e.target instanceof HTMLVideoElement) a.pause() }
    document.addEventListener('play', beiVideo, true)
    return () => document.removeEventListener('play', beiVideo, true)
  }, [])

  function umschalten() {
    const a = ref.current
    if (!a) return
    if (a.paused) { a.play().then(() => { setLaeuft(true); setBlockiert(false) }).catch(() => {}) }
    else { a.pause(); setLaeuft(false) }
  }

  return (
    <div className="btmm-hymne" style={{ padding: '1rem 1.25rem', border: '1px solid rgba(0,0,0,0.12)', borderRadius: 12, background: 'rgba(255,255,255,0.6)' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem' }}>
        <button type="button" onClick={umschalten} aria-label={laeuft ? 'Hymne anhalten' : 'Hymne abspielen'}
          style={{ width: 52, height: 52, borderRadius: '50%', border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: '#7a3c8a', color: '#fff', boxShadow: blockiert ? '0 0 0 6px rgba(122,60,138,0.25)' : 'none' }}>
          {laeuft
            ? <Pause size={24} color="currentColor" fill="currentColor" aria-hidden="true" />
            : <Play size={24} color="currentColor" fill="currentColor" aria-hidden="true" style={{ marginLeft: 3 }} />}
        </button>
        <div style={{ flex: '1 1 220px' }}>
          <strong>{titel}</strong>
          <div style={{ fontSize: '0.9rem', opacity: 0.75 }}>{blockiert ? 'Dein Browser startet Ton nicht von selbst. Tippe auf Abspielen.' : hinweis}</div>
        </div>
        <span style={{ display: 'flex', gap: '0.9rem', flexWrap: 'wrap', fontSize: '0.9rem' }}>
          <a href="/audio/hymne.mp3" download="BtMM-Hymne.mp3">Herunterladen (MP3)</a>
          <a href="/audio/hymne.wav" download="BtMM-Hymne.wav">Herunterladen (WAV)</a>
        </span>
        <audio ref={ref} src="/audio/hymne.mp3" preload="auto" onEnded={() => setLaeuft(false)} onPause={() => setLaeuft(false)} onPlay={() => setLaeuft(true)} />
      </div>
      <p className="btmm-hymne-ki" style={{ margin: '0.75rem 0 0', fontSize: '0.85rem', opacity: 0.8 }}>{t('hymne.kiHinweisMusik')}</p>
    </div>
  )
}
