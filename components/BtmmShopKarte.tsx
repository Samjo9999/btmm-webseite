import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import { ArrowRight, ChevronDown, ShoppingBag } from 'lucide-react'

const css = `
.btmm-shop-karte {
  border-radius: 12px;
  border: 2px solid var(--btb-oliv);
  background: var(--btb-weiss);
  padding: 1.25rem 1.5rem 1.5rem;
  margin-bottom: 1.5rem;
}
.btmm-shop-karte__kopf {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.35rem;
}
.btmm-shop-karte__status {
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
.btmm-shop-karte__titel {
  font-family: var(--font-garamond);
  font-size: 1.3rem;
  color: var(--btb-dunkel);
  margin: 0 0 0.75rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.btmm-shop-karte__titel svg {
  color: var(--btb-oliv);
  flex-shrink: 0;
}
.btmm-shop-karte__text {
  font-size: 0.95rem;
  line-height: 1.7;
  color: var(--btb-dunkel);
  opacity: 0.8;
  margin: 0 0 1.1rem;
}
.btmm-shop-karte details {
  border: 1px solid rgba(var(--btmm-glow-rgb), 0.3);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.6);
  padding: 0 1.1rem;
  margin: 0 0 1.25rem;
}
.btmm-shop-karte summary {
  list-style: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.95rem 0;
  font-weight: 600;
  font-size: 0.95rem;
  color: var(--btb-dunkel);
  font-family: inherit;
}
.btmm-shop-karte summary::-webkit-details-marker,
.btmm-shop-karte summary::marker {
  display: none;
  content: '';
}
.btmm-shop-karte summary:focus-visible {
  outline: 2px solid var(--btb-oliv);
  outline-offset: 3px;
  border-radius: 4px;
}
.btmm-shop-karte summary svg {
  color: var(--btb-oliv);
  flex-shrink: 0;
  transition: transform 0.3s;
}
.btmm-shop-karte details[open] summary svg {
  transform: rotate(180deg);
}
.btmm-shop-karte__sortiment {
  padding: 0 0 1.1rem;
  display: flex;
  flex-direction: column;
  gap: 0.95rem;
}
.btmm-shop-karte__sortiment h3 {
  font-family: var(--font-garamond);
  font-size: 1.05rem;
  color: var(--btb-dunkel);
  margin: 0 0 0.35rem;
}
.btmm-shop-karte__sortiment p {
  font-size: 0.95rem;
  line-height: 1.7;
  color: var(--btb-dunkel);
  opacity: 0.8;
  margin: 0;
}
.btmm-shop-karte__cta-hinweis {
  font-size: 0.95rem;
  line-height: 1.7;
  color: var(--btb-dunkel);
  opacity: 0.8;
  margin: 0 0 0.75rem;
}
.btmm-shop-karte__cta {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--btb-oliv);
  font-weight: 600;
  font-size: 0.9rem;
  text-decoration: none;
}
.btmm-shop-karte__cta:hover,
.btmm-shop-karte__cta:focus-visible {
  text-decoration: underline;
}
@media (max-width: 520px) {
  .btmm-shop-karte {
    padding: 1.1rem 1.1rem 1.25rem;
  }
}
`

export async function BtmmShopKarte() {
  const t = await getTranslations('angebote')

  return (
    <section className="btmm-shop-karte" aria-labelledby="btmm-shop-titel">
      <style>{css}</style>
      <div className="btmm-shop-karte__kopf">
        <span className="btmm-shop-karte__status">{t('shop.status')}</span>
      </div>
      <h2 id="btmm-shop-titel" className="btmm-shop-karte__titel">
        <ShoppingBag size={22} aria-hidden="true" />
        {t('shop.titel')}
      </h2>
      <p className="btmm-shop-karte__text">{t('shop.beschreibung')}</p>
      <details>
        <summary>
          <span>{t('shop.sortimentToggle')}</span>
          <ChevronDown size={20} aria-hidden="true" />
        </summary>
        <div className="btmm-shop-karte__sortiment">
          <div>
            <h3>{t('shop.startTitel')}</h3>
            <p>{t('shop.startText')}</p>
          </div>
          <div>
            <h3>{t('shop.ausbauTitel')}</h3>
            <p>{t('shop.ausbauText')}</p>
          </div>
        </div>
      </details>
      <p className="btmm-shop-karte__cta-hinweis">{t('shop.ctaHinweis')}</p>
      <Link href="/mitmachen" className="btmm-shop-karte__cta">
        {t('shop.cta')}
        <ArrowRight size={14} aria-hidden="true" />
      </Link>
    </section>
  )
}
