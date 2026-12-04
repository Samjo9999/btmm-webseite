import Image from 'next/image'
import { setRequestLocale } from 'next-intl/server'
import { Abschnitt, Knopf, SeitenKopf, JsonLd, SeitenRahmen, WeiterLinks } from '@/components/btmm/Bausteine'
import { seitenMeta, breadcrumbLd, ORGANISATION_LD, KONTAKT_MAIL } from '@/lib/seiten'

export const dynamic = 'force-static'

type P = { params: { locale: string } }

export function generateMetadata({ params }: P) {
  return seitenMeta('ueberSamjo', params.locale)
}

// Text von Samjo (4.12.2026), nur Tippfehler korrigiert und leicht gegliedert. Offen mit der Diagnose: ausdrücklich so gewünscht.
export default function UeberSamjoSeite({ params: { locale } }: P) {
  setRequestLocale(locale)
  return (
    <SeitenRahmen>
      <JsonLd daten={[ORGANISATION_LD, breadcrumbLd(['start', 'ueberSamjo'], locale)]} />
      <SeitenKopf titel="Über Samjo" unterzeile="Initiator von Back to Meaning Maximization" bild="/images/happyfarm-tal.webp" bildAlt="Blick über eine Wiese mit Hund auf die Happy Farm im Tal, Nebel über dem Schwarzwald" />
      <div className="btmm-inhalt">
        {locale !== 'de' && (
          <div className="btmm-hinweis btmm-hinweis--offen" role="note">This page is in German.</div>
        )}
        <div style={{ margin: '2.5rem auto 1rem', maxWidth: 640 }}>
          <Image
            src="/images/samjo-profil.webp"
            alt="Samjo sitzt mit seinem Hund am Hang im Gras und lächelt"
            width={1280}
            height={960}
            priority
            sizes="(max-width: 700px) 100vw, 640px"
            style={{ width: '100%', height: 'auto', borderRadius: 24, boxShadow: '0 0 40px rgba(var(--btmm-glow-rgb), 0.35)' }}
          />
        </div>
        <Abschnitt>
          <p>Hallo zusammen, ich bin Samjo, der Initiator von BtMM.</p>
        </Abschnitt>
        <Abschnitt titel="Wie kam ich zu der Idee?">
          <p>Das ist wahrscheinlich die spannendste Frage, die du dir gerade stellst.</p>
          <p>Ich lebe mit einem seltenen Gendefekt, einer Stoffwechselerkrankung namens Morbus Tay-Sachs. Diese Erkrankung bringt bei mir psychotische Phasen und eine bipolare Störung mit sich.</p>
          <p>In so einer psychotischen Phase war mein Geist sehr weit. Ich habe viele Verbindungen gezogen und ein Buch gelesen, das mich inspiriert hat, Back to Meaning Maximization anzustreben. Damals hieß es für mich noch „Living Utopia“, weil es keine Utopie ist, sondern ein lebendes Konzept und ein lebender Organismus.</p>
          <p>Der zweite Gedanke hinter BtMM: das Lebensgefühl, das Zusammenleben und das Arbeitsgefühl der Happy Farm in die Welt zu tragen. Denn ich denke: So, wie wir dort leben, sollten alle leben dürfen. Leben statt funktionieren. Die Idee hinter BtMM ist, wie ihr wisst, ein alternatives Wirtschaftssystem.</p>
        </Abschnitt>
        <Abschnitt titel="Die Happy Farm">
          <p>Ich bin auf einer kleinen Farm im Vorgebirge des Schwarzwalds aufgewachsen, an der Grenze zur Rheinebene. Sie heißt Happy Farm, falls ihr euch die Webseite anschauen wollt: <a href="https://happyfarm.eu" target="_blank" rel="noopener">happyfarm.eu</a>. Dort habe ich vieles gelernt, zum Beispiel:</p>
          <ul>
            <li>Zimmern und Schreinern</li>
            <li>Fliesen legen und Estrich machen</li>
            <li>Elektroinstallationen</li>
            <li>Natursteinmauern bauen</li>
            <li>Bagger fahren, Kanäle und Rohre verlegen</li>
            <li>und, und, und</li>
          </ul>
          <p>Auf der Happy Farm machen wir alles, soweit es geht, selbst und sind vom ökologischen Bauen überzeugt. Wir bauen gern mit Holz, Holzfaser, Hanf oder Stroh. Eine der neuesten Ideen sind kleine Tiny Houses auf dem Hof, gebaut aus Strohballen mit einer tragenden Holzkonstruktion.</p>
          <p>Dort habe ich bis jetzt die meiste Zeit verbracht, und ich bin immer noch oft da und helfe mit. Gerade laufen wieder verschiedene Bauprojekte, im Winter treiben wir sie verstärkt voran.</p>
        </Abschnitt>
        <Abschnitt titel="Mein Werdegang">
          <p>Nach dem Abitur war ich ein halbes Jahr am International People’s College (IPC) in Dänemark. Das ist eine Folk High School, ein skandinavisches Bildungskonzept nach der Schule, ohne Abschluss. Es geht um Selbstentwicklung und darum, sich intensiv mit einem Themenbereich zu beschäftigen. Das IPC ist die internationale Version davon, es geht vor allem um kulturellen Austausch. Morgens wurde gearbeitet, nachmittags gab es Kurse, etwa Sport, Musik, Video, Fotografie oder Kunsthandwerk. Es war eine sehr prägende Zeit.</p>
          <p>Eins habe ich dort gelernt: Egal, woher wir kommen, ob aus Ghana oder aus Japan, im Kern sind alle Menschen gleich. Das ist auch der Grundstein des IPC. Es entstand nach dem Ersten Weltkrieg aus der Idee: Wenn sich die Menschen kennen würden, würden sie sich nicht bekriegen.</p>
          <p>Danach habe ich zwei Jahre auf dem Hof gearbeitet und an der Hochschule Rosenheim Holzbau und Ausbau studiert. Mich hat interessiert, wie Querschnitte berechnet werden und wie ein Haus im Holzbau technisch geplant und gebaut wird. Nach dem Grundstudium habe ich abgebrochen, weil ich damals in depressiven Phasen war. Dass sie zu meiner Erkrankung gehören, wusste ich da noch nicht.</p>
          <p>Dann ging ich nach Freiburg. In der Nähe habe ich meine ersten Kindheitsjahre verbracht, und ich wusste immer: Wenn ich in einer Stadt lebe, dann in Freiburg. Mit ihrem besonderen Flair ist sie mir ans Herz gewachsen. An der Gewerbeschule Freiburg habe ich die Schreinerausbildung begonnen und den schulischen Teil abgeschlossen. Einen Betrieb, um die Ausbildung zu beenden, fand ich leider nicht. Zweieinhalb Jahre habe ich in Schreinerbetrieben gearbeitet, vor gut zwei Jahren wurde mir gekündigt.</p>
          <p>Seitdem beschäftige ich mich viel mit meiner Diagnose und mit dem Aufbau von BtMM. BtMM begleitet mich nun schon viele Jahre. Wann genau ich damals in der Klinik war, ist eigentlich nicht wichtig. Ich denke, es ist ein komplexes, großartiges Konzept. Wenn ihr hineinwachsen wollt, meldet euch gern.</p>
          <p>Liebe Grüße<br />euer Samjo</p>
          <p><Knopf link={`mailto:${KONTAKT_MAIL}`}>Schreib mir: {KONTAKT_MAIL}</Knopf></p>
        </Abschnitt>
        <WeiterLinks locale={locale} seiten={['mitmachen', 'lernpfad', 'faq']} />
      </div>
    </SeitenRahmen>
  )
}
