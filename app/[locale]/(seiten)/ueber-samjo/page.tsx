import Image from 'next/image'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { Abschnitt, Knopf, SeitenKopf, JsonLd, SeitenRahmen, WeiterLinks } from '@/components/btmm/Bausteine'
import { seitenMeta, breadcrumbLd, ORGANISATION_LD, KONTAKT_MAIL } from '@/lib/seiten'

export const dynamic = 'force-static'

type P = { params: { locale: string } }

export function generateMetadata({ params }: P) {
  return seitenMeta('ueberSamjo', params.locale)
}

// Text von Samjo (4.12.2026) im Wortlaut und mit seinen Absätzen; nur offensichtliche Tippfehler korrigiert. NICHT umschreiben. Offen mit der Diagnose: ausdrücklich so gewünscht.
export default async function UeberSamjoSeite({ params: { locale } }: P) {
  setRequestLocale(locale)
  const tk = await getTranslations({ locale, namespace: 'common' })
  return (
    <SeitenRahmen>
      <JsonLd daten={[ORGANISATION_LD, breadcrumbLd(['start', 'ueberSamjo'], locale)]} />
      <SeitenKopf titel={tk('kopf.ueberSamjo.titel')} unterzeile={tk('kopf.ueberSamjo.unterzeile')} bild="/images/happyfarm-tal.webp" bildAlt="Blick über eine Wiese mit Hund auf die Happy Farm im Tal, Nebel über dem Schwarzwald" />
      <div className="btmm-inhalt">
        {locale !== 'de' && (
          <div className="btmm-hinweis btmm-hinweis--offen" role="note">{tk('ui.nur_deutsch')}</div>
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
          <p>Hallo zusammen, ich bin Samjo.<br />Ich bin der Initiator von BtMM.</p>
        </Abschnitt>
        <Abschnitt titel="Wie kam ich zu der Idee?">
          <p>Das ist wahrscheinlich die spannendste Frage, die du gerade stellst.</p>
          <p>Ich leide an einem seltenen Gendefekt, einer Stoffwechselerkrankung namens Morbus Tay-Sachs. Diese Erkrankung bringt psychotische Phasen und eine bipolare Störung mit sich.</p>
          <p>In so einer psychotischen Phase war mein Geist sehr weit, und ich habe viele Verbindungen gezogen und ein Buch gelesen, das mich inspiriert hat, Back to Meaning Maximization anzustreben. Damals hieß sie für mich noch: Living Utopia, weil es keine Utopie ist, sondern ein lebendes Konzept und ein lebender Organismus.</p>
          <p>Der zweite Gedanke, der Anspruch, der hinter BtMM steht, war irgendwie, das Lebensgefühl, das Zusammenleben und das Arbeitsgefühl der Happy Farm in die Welt zu tragen. Denn ich denke, so, wie wir leben, sollten alle leben dürfen.</p>
          <p>Die Idee hinter BtMM ist, wie ihr wisst, ein alternatives Wirtschaftssystem.</p>
          <p>Ich bin aufgewachsen auf einer kleinen Farm im Vorgebirge vom Schwarzwald, an der Grenze zur Rheinebene. Sie heißt <a href="https://happyfarm.eu" target="_blank" rel="noopener">happyfarm.eu</a>, falls ihr euch mal die Webseite anschauen wollt. Dort habe ich vieles gelernt.</p>
          <p>zum Beispiel:</p>
          <ul>
            <li>Zimmerer</li>
            <li>Schreiner</li>
            <li>Fliesen legen</li>
            <li>Estrich machen</li>
            <li>Elektroinstallationen</li>
            <li>Natursteinmauer bauen</li>
            <li>Bagger fahren</li>
            <li>Kanal verlegen</li>
            <li>Rohre verlegen</li>
            <li>und, und, und</li>
          </ul>
          <p>Wir machen auf der Happy Farm alles, soweit es geht, selbst und sind total vom ökologischen Bauen überzeugt. Wir bauen gerne mit Holz, Holzfaser, Hanf oder Stroh.<br />Eine neueste Idee sind kleine Tiny Houses auf dem Hof, die aus Strohballen gebaut werden und eine tragende Holzkonstruktion haben.</p>
          <p>Das ist so der Ort, an dem ich die meiste Zeit verbracht habe bis jetzt. Ich bin auch jetzt noch immer wieder auf der Happy Farm und helfe mit. Gerade haben wir auch wieder verschiedenste Bauprojekte am Laufen, und in der Winterzeit werden die vermehrt vorangetrieben.</p>
        </Abschnitt>
        <Abschnitt titel="Was mein Werdegang?">
          <p>Ich habe Abitur gemacht und war danach auf dem IPC.dk in Dänemark. Dort war ich ein halbes Jahr lang und habe in einer sogenannten Folk High School gelebt. Das ist ein skandinavisches Bildungskonzept nach dem Schulabschluss, ohne Abschluss. Es geht einfach um die Selbstentwicklung, und man beschäftigt sich zu einem bestimmten Themenbereich intensiv.<br />IPC ist die internationale Version davon, und es geht hauptsächlich um kulturellen Austausch. Natürlich gab es nebenbei noch andere Kurse wie Sport, Musik, Videomaking, Photography, Arts and Crafts und und und. Es war eine sehr prägende und ereignisreiche Zeit.<br />Eins habe ich dabei gelernt: Egal, woher wir kommen, eigentlich sind alle Menschen im Nenner gleich, egal ob aus Ghana oder aus Japan.<br />Im Kern sind alle Menschen gleich, und das ist auch der Grundstein, auf dem die IPC gegründet wurde, damals von einem Soldaten, der aus dem Ersten Weltkrieg zurückkam und sich dachte: Wenn sich die Menschen kennen würden, würden sie sich nicht bekriegen. Daraus entstand IPC. Morgens arbeitete man – nachmittags gab es Kurse.</p>
          <p>Nach der IPC arbeitete ich erstmal 2 Jahre auf dem Hof und ging dann an die FH Rosenheim, um Holzbau und Ausbau zu studieren. Mich interessierte sehr, wie die Querschnitte berechnet werden und wie ein Haus technisch gebaut und geplant wird. Aber im Holzbau-Stil. Ich habe mein Studium abgebrochen. Ich habe gerade mal das Grundstudium abgeschlossen, weil ich damals aufgrund meiner Krankheit in depressiven Phasen war, von der ich damals noch nichts wusste.</p>
          <p>Nach Rosenheim ging ich nach Freiburg. In der Nähe von Freiburg lebte ich meine ersten Kindheitsjahre und wusste schon immer, dass, wenn ich in einer Stadt leben sollte, es Freiburg ist. Durch ihren besonderen Flair ist sie mir ans Herz gewachsen.<br />Ich fing die Schreinerausbildung an der Gewerbeschule in Freiburg an und absolvierte diese. Leider fand ich keinen Betrieb, um die Ausbildung fertig zu machen. Vor mittlerweile gut zwei Jahren wurde ich leider gekündigt. Ich arbeitete zweieinhalb Jahre in Schreinerbetrieben.</p>
          <p>Seitdem bin ich viel mit meiner Diagnose beschäftigt und mit dem Aufbau von BtMM, BtMM begleitet mich nun mehr seit vielen Jahren. Ich kann genau nachschauen, wann ich damals in der Klinik war und die Psychose hatte, aber ich glaube, der Zeitpunkt ist eigentlich nicht wichtig. Ich denke, es ist ein komplexes, großartiges Konzept, und wenn ihr hineinwachsen wollt, meldet euch gerne.</p>
          <p>Liebe Grüße<br />euer SamJo</p>
          <p><Knopf link={`mailto:${KONTAKT_MAIL}`}>Schreib mir: {KONTAKT_MAIL}</Knopf></p>
        </Abschnitt>
        <WeiterLinks locale={locale} seiten={['mitmachen', 'lernpfad', 'faq']} />
      </div>
    </SeitenRahmen>
  )
}
