import { BildKopf } from '@/components/btmm/BildKopf'
import Link from 'next/link'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { JsonLd, SeitenRahmen, WeiterLinks } from '@/components/btmm/Bausteine'
import { LernVideo } from '@/components/btmm/LernVideo'
import { seitenMeta, breadcrumbLd, ORGANISATION_LD } from '@/lib/seiten'
import { STATIONEN } from '@/lib/lernweg.mjs'

export const dynamic = 'force-static'

type P = { params: { locale: string } }

export function generateMetadata({ params }: P) {
  return seitenMeta('lernpfad', params.locale)
}

export default async function LernpfadSeite({ params: { locale } }: P) {
  setRequestLocale(locale)
  const tk = await getTranslations({ locale, namespace: 'common' })
  return (
    <SeitenRahmen>
      <JsonLd daten={[ORGANISATION_LD, breadcrumbLd(['start', 'lernpfad'], locale)]} />
      <BildKopf h="h16" titel={tk('kopf.lernpfad.titel')} unterzeile={tk('kopf.lernpfad.unterzeile')} />
      <div className="btmm-inhalt btmm-lernpfad">
        {locale !== 'de' && (
          <div className="btmm-hinweis btmm-hinweis--offen" role="note">{tk('ui.nur_deutsch_videos')}</div>
        )}
        <p>Jede Station hat ein kurzes Video, einen Satz, der alles Wichtige sagt, und ein Beispiel mit Aylin, Ben und Clara. Die drei sind erfunden. Jede Station baut auf den vorigen auf.</p>
        <p>Eine Eselsbrücke zieht sich durch: <strong>Man kann von beiden Seiten vom Pferd fallen.</strong> Jede Regel zeigt, welche zwei Stürze sie verhindern soll.</p>
        <p>BtMM ist noch nicht gegründet. Alles hier ist Plan und Entwurf.</p>

        <nav aria-label="Stationen">
          <ol className="lp-uebersicht">
            {STATIONEN.map((s) => (
              <li key={s.nr}><a href={`#station-${s.nr}`}><span className="lp-nr">{s.nr}</span>{s.titel}</a></li>
            ))}
          </ol>
        </nav>

        {STATIONEN.map((s) => (
          <section key={s.nr} id={`station-${s.nr}`} className="lp-station" aria-labelledby={`h-${s.nr}`}>
            <h2 id={`h-${s.nr}`}><span className="lp-nr">{s.nr}</span>{s.titel}</h2>
            <p className="lp-satz">{s.satz}</p>
            <LernVideo nr={s.nr} locale={locale} />
            <h3>Beispiel</h3>
            {s.beispiel.map((t) => <p key={t}>{t}</p>)}
            {s.tabelle && (
              <table>
                <thead><tr>{s.tabelle.kopf.map((k) => <th key={k} scope="col">{k}</th>)}</tr></thead>
                <tbody>{s.tabelle.zeilen.map((z) => <tr key={z[0]}><td>{z[0]}</td><td>{z[1]}</td></tr>)}</tbody>
              </table>
            )}
            {s.nachsatz?.map((t) => <p key={t}>{t}</p>)}
            <h3>Von beiden Seiten vom Pferd</h3>
            <div className="lp-pferd">
              <p>{s.pferd[0]}</p>
              <p>{s.pferd[1]}</p>
            </div>
            {s.offen && <div className="btmm-hinweis btmm-hinweis--offen"><strong>Noch offen:</strong> {s.offen}</div>}
            <p className="lp-seite"><Link href={`/${locale}${s.seite[0]}`}>Auf der Webseite vertiefen: {s.seite[1]}</Link></p>
            <p className="lp-nachlesen">
              Genau nachlesen:{' '}
              {s.nachlesen.map(([slug, name], i) => (
                <span key={slug}>{i > 0 && ' · '}<Link href={`/${locale}/dokumente/${slug}`}>{name}</Link></span>
              ))}
            </p>
          </section>
        ))}

        <WeiterLinks locale={locale} seiten={['imKern', 'wasDuSparst', 'mitmachen']} />
      </div>
    </SeitenRahmen>
  )
}
