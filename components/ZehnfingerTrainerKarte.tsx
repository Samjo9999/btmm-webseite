import { getTranslations } from 'next-intl/server'
import { Download, Keyboard } from 'lucide-react'

export const ZEHNFINGER_INSTALLER_HREF = '/downloads/10-Finger_0.1.0_x64-setup.exe'
export const ZEHNFINGER_INSTALLER_FILENAME = '10-Finger_0.1.0_x64-setup.exe'

const css = `
.zehnfinger-karte {
  border-radius: 12px;
  border: 2px solid var(--btb-oliv);
  background: var(--btb-weiss);
  padding: 1.25rem 1.5rem 1.5rem;
  margin-bottom: 1.5rem;
}
.zehnfinger-karte__kopf {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.35rem;
}
.zehnfinger-karte__status {
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--btb-oliv);
  background: transparent;
  border: 1px solid var(--btb-oliv);
  padding: 0.15rem 0.5rem;
  border-radius: 4px;
}
.zehnfinger-karte__titel {
  font-family: var(--font-garamond);
  font-size: 1.3rem;
  color: var(--btb-dunkel);
  margin: 0 0 0.75rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.zehnfinger-karte__titel svg {
  color: var(--btb-oliv);
  flex-shrink: 0;
}
.zehnfinger-karte__text {
  font-size: 0.95rem;
  line-height: 1.7;
  color: var(--btb-dunkel);
  opacity: 0.8;
  margin: 0 0 1.1rem;
}
.zehnfinger-karte__cta {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--btb-oliv);
  font-weight: 600;
  font-size: 0.9rem;
  text-decoration: none;
}
.zehnfinger-karte__cta:hover,
.zehnfinger-karte__cta:focus-visible {
  text-decoration: underline;
}
.zehnfinger-karte__cta:focus-visible {
  outline: 2px solid var(--btb-oliv);
  outline-offset: 3px;
  border-radius: 4px;
}
@media (max-width: 520px) {
  .zehnfinger-karte {
    padding: 1.1rem 1.1rem 1.25rem;
  }
}
`

export async function ZehnfingerTrainerKarte() {
  const t = await getTranslations('angebote')

  return (
    <section className="zehnfinger-karte" aria-labelledby="zehnfinger-titel">
      <style>{css}</style>
      <div className="zehnfinger-karte__kopf">
        <span className="zehnfinger-karte__status">{t('zehnfinger.status')}</span>
      </div>
      <h2 id="zehnfinger-titel" className="zehnfinger-karte__titel">
        <Keyboard size={22} aria-hidden="true" />
        {t('zehnfinger.titel')}
      </h2>
      <p className="zehnfinger-karte__text">{t('zehnfinger.beschreibung')}</p>
      <a
        href={ZEHNFINGER_INSTALLER_HREF}
        download={ZEHNFINGER_INSTALLER_FILENAME}
        className="zehnfinger-karte__cta"
      >
        {t('zehnfinger.cta')}
        <Download size={14} aria-hidden="true" />
      </a>
    </section>
  )
}
