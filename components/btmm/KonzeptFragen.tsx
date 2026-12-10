/**
 * Fragenkatalog zum Konzept auf /faq (unter der FAQ): sechs Themen, je Frage ein aufklappbarer Eintrag.
 * Inhalte und Quellenstand: lib/inhalte/konzept-fragen.ts
 */
import { KONZEPT_FRAGEN, KONZEPT_FRAGEN_INTRO } from '@/lib/inhalte/konzept-fragen'
import { Abschnitt } from '@/components/btmm/Bausteine'

export function KonzeptFragen({ locale }: { locale: string }) {
  return (
    <Abschnitt titel="Das Konzept in Fragen" id="konzept-fragen">
      <div className="btmm-konzept-fragen">
        <p>{KONZEPT_FRAGEN_INTRO}</p>
        <nav aria-label="Themen im Fragenkatalog">
          <ul className="btmm-konzept-fragen-themen">
            {KONZEPT_FRAGEN.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`}>{t.titel}</a>
              </li>
            ))}
          </ul>
        </nav>
        {KONZEPT_FRAGEN.map((t) => (
          <section key={t.id} id={t.id} aria-labelledby={`${t.id}-titel`}>
            <h3 id={`${t.id}-titel`}>{t.titel}</h3>
            <div className="btmm-faq">
              {t.fragen.map((f) => (
                <details key={f.frage}>
                  <summary>{f.frage}</summary>
                  <p>{f.antwort}</p>
                  {f.liste && (
                    <ol>
                      {f.liste.map((l) => (
                        <li key={l}>{l}</li>
                      ))}
                    </ol>
                  )}
                  {f.nachsatz && <p>{f.nachsatz}</p>}
                </details>
              ))}
            </div>
            <p className="btmm-konzept-fragen-mehr">
              <a href={`/${locale}${t.mehr.pfad}`}>{t.mehr.text} →</a>
            </p>
          </section>
        ))}
        <p className="btmm-konzept-fragen-mehr">
          Alles im Detail: <a href={`/${locale}/dokumente/07-konzept`}>Vollkonzept</a> und{' '}
          <a href={`/${locale}/dokumente/08-satzung`}>Satzungsentwurf</a>.
        </p>
      </div>
    </Abschnitt>
  )
}
