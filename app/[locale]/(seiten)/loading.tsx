import Image from 'next/image'

/**
 * Lade-Anzeige wie in Soultrack: das BtMM-Logo pulsiert in Wellen nach außen.
 * Bei „Bewegung reduzieren“ steht nur das Logo still da.
 */
const SIZE = 320
const LOGO = 100
const PULSES = 5
const DURATION = 2

export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Wird geladen"
      style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', overflow: 'hidden' }}
    >
      <div className="btmm-lade" style={{ width: SIZE, height: SIZE, maxWidth: '90vw', maxHeight: '90vw', position: 'relative' }}>
        {Array.from({ length: PULSES }).map((_, i) => (
          <div
            key={i}
            className="btmm-lade-welle"
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: 0,
              animation: `btmm-lade-puls ${DURATION}s ease-out ${i * (DURATION / PULSES)}s infinite`,
            }}
          >
            <Image src="/logo.png" alt="" width={LOGO} height={LOGO} priority={i === 0} style={{ objectFit: 'contain' }} />
          </div>
        ))}
      </div>
      <style>{`
        @keyframes btmm-lade-puls {
          0% { transform: scale(1); opacity: 0.9; }
          100% { transform: scale(${(SIZE / LOGO).toFixed(2)}); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .btmm-lade-welle { animation: none !important; }
          .btmm-lade-welle:first-child { opacity: 1 !important; }
        }
      `}</style>
    </div>
  )
}
