import { BildKopf } from '@/components/btmm/BildKopf'
import type { Metadata } from 'next'
import { SITE_URL, openGraphFuer, twitterFuer } from '@/lib/seiten'
import { SectionReveal } from '@/components/AnimatedCounter'
import contact from '@/data/contact.json'
import { dseIpSatz } from '@/lib/tuerKi/dse-ip-satz.ts'
import { interessenlisteAktiv } from '@/lib/interessenliste.mjs'
import bildnachweise from '@/data/bildnachweise.json'

// §19 UStG-Satz: nur sichtbar, wenn impressum_kleinunternehmer in data/contact.json true ist.
const KLEINUNTERNEHMER_SATZ =
  'Gemäß § 19 UStG wird keine Umsatzsteuer berechnet und ausgewiesen (Kleinunternehmerregelung).'

const BILD_HINWEIS: Record<string, { titel: string; text: string }> = {
  de: {
    titel: 'Bildnachweise',
    text: 'Die Kopfbilder der Seiten, die Fotos im Kennenlern-Weg und die Inhaltsbilder der Körperarbeit-Seiten sind KI-Bilder. Die Grafik der Eingangstür wurde mit KI erstellt. Mit KI erstellt sind außerdem Video und Musik der Hymne sowie Avatar und Stimme der Lernpfad-Videos. Die Social-Bilder (nicht auf der Website eingebunden) und die eingeblendeten Szenenfotos im Lernpfad stehen unter der Unsplash-Lizenz. Fotografinnen und Fotografen siehe Bildnachweise unten.',
  },
  en: {
    titel: 'Image credits',
    text: 'The header images of the pages, the photos on the get-to-know path and the bodywork content images are AI images. The graphic of the entrance door was created with AI. Also created with AI are the video and music of the anthem, and the avatar and voice in the learning-path videos. The social images (not used on the website) and the scene stills shown in the learning-path videos are under the Unsplash licence. Photographers are listed in the credits below.',
  },
  fr: {
    titel: 'Crédits photo',
    text: 'Les images d’en-tête des pages, les photos du parcours de découverte et les images de contenu des pages de travail corporel sont des images créées par IA. Le graphisme de la porte d’entrée a été créé par IA. Sont également créés par IA la vidéo et la musique de l’hymne ainsi que l’avatar et la voix des vidéos du parcours d’apprentissage. Les images sociales (non intégrées au site) et les photos de scène insérées dans le parcours d’apprentissage sont sous licence Unsplash. Les photographes sont indiqués dans les crédits ci-dessous.',
  },
  es: {
    titel: 'Créditos de las imágenes',
    text: 'Las imágenes de cabecera de las páginas, las fotos del recorrido de presentación y las imágenes de contenido de las páginas de trabajo corporal son imágenes de IA. El gráfico de la puerta de entrada se creó con IA. También se crearon con IA el vídeo y la música del himno, así como el avatar y la voz de los vídeos de la ruta de aprendizaje. Las imágenes sociales (no incluidas en el sitio) y las fotos de escena insertadas en la ruta de aprendizaje están bajo la licencia Unsplash. Los fotógrafos figuran en los créditos de abajo.',
  },
  pt: {
    titel: 'Créditos das imagens',
    text: 'As imagens de cabeçalho das páginas, as fotos do percurso de apresentação e as imagens de conteúdo das páginas de trabalho corporal são imagens de IA. O gráfico da porta de entrada foi criado com IA. Também foram criados com IA o vídeo e a música do hino, bem como o avatar e a voz dos vídeos do percurso de aprendizagem. As imagens sociais (não incluídas no sítio) e as fotos de cena inseridas no percurso de aprendizagem estão sob a licença Unsplash. Os fotógrafos constam dos créditos abaixo.',
  },
  ru: {
    titel: 'Авторы изображений',
    text: 'Верхние изображения страниц, фотографии на ознакомительном пути и содержательные изображения на страницах работы с телом — изображения ИИ. Графика входной двери создана с помощью ИИ. С помощью ИИ также созданы видео и музыка гимна, а также аватар и голос в видео учебного пути. Социальные изображения (не размещены на сайте) и вставленные кадры в учебном пути публикуются по лицензии Unsplash. Авторы фотографий указаны в списке ниже.',
  },
  ar: {
    titel: 'حقوق الصور',
    text: 'صور رأس الصفحات وصور مسار التعرّف وصور المحتوى في صفحات العمل الجسدي هي صور بالذكاء الاصطناعي. رُسمت بوابة المدخل بالذكاء الاصطناعي. كذلك أُنشئا بالذكاء الاصطناعي فيديو وموسيقى النشيد، وكذلك الصورة الرمزية والصوت في فيديوهات مسار التعلّم. الصور الاجتماعية (غير مضمّنة في الموقع) وصور المشاهد المدرجة في مسار التعلّم تخضع لترخيص Unsplash. أسماء المصوّرين مذكورة في القائمة أدناه.',
  },
  hi: {
    titel: 'चित्र-श्रेय',
    text: 'पृष्ठों की शीर्ष-छवियाँ, परिचय-पथ की तस्वीरें और शरीर-कार्य पृष्ठों की विषय-छवियाँ एआई-चित्र हैं। प्रवेश-द्वार का ग्राफ़िक एआई से बनाया गया है। एआई से बनाए गए हैं गान का वीडियो और संगीत तथा सीखने के पथ के वीडियो का अवतार और आवाज़ भी। सोशल-चित्र (वेबसाइट पर नहीं दिखते) और सीखने के पथ में दिखाई गई दृश्य-तस्वीरें Unsplash-लाइसेंस के अंतर्गत हैं। फ़ोटोग्राफ़रों के नाम नीचे दी गई सूची में हैं।',
  },
  bn: {
    titel: 'ছবির কৃতজ্ঞতা',
    text: 'পাতাগুলোর শীর্ষছবি, পরিচয়-পথের ছবি এবং শরীরকাজ পাতার বিষয়ছবি এআই-ছবি। প্রবেশদ্বারের গ্রাফিক এআই দিয়ে তৈরি। এআই দিয়ে তৈরি আরও গানের ভিডিও ও সুর এবং শেখার পথের ভিডিওর অবতার ও কণ্ঠ। সামাজিক ছবি (ওয়েবসাইটে দেখানো হয় না) এবং শেখার পথে দেখানো দৃশ্যছবি Unsplash-লাইসেন্সের অধীন। আলোকচিত্রীদের নাম নিচের তালিকায় আছে।',
  },
  ja: {
    titel: '画像クレジット',
    text: '各ページのヘッダー画像、案内路の写真、ボディワーク各ページの本文画像はAI画像です。入口の扉のグラフィックはAIで作成されています。賛歌の動画と音楽、学習路の動画のアバターと音声もAIで作成されています。ソーシャル用の画像（本サイトには掲載していません）と学習路に挿入された場面写真はUnsplashライセンスです。撮影者は下の一覧に記載しています。',
  },
  zh: {
    titel: '图片来源',
    text: '各页的页首图片、认识路径上的照片以及身体工作各页的内容图片是人工智能图像。入口门的图形由人工智能制作。会歌的视频和音乐，以及学习路径视频中的头像和声音，也由人工智能制作。社交图片（未在本网站使用）和学习路径中插入的场景照片采用 Unsplash 授权。摄影师信息见下方列表。',
  },
}

export const dynamic = 'force-dynamic'

/** Tür-KI live: beide Schalter an (Default aus). Laufzeit-Env, da die Seite dynamisch ist. */
function tuerKiLive(): boolean {
  const an = (v: string | undefined) => ['1', 'true', 'on', 'yes'].includes(String(v || '').trim().toLowerCase())
  return an(process.env.TUER_KI_ENABLED) && an(process.env.WISSEN_LLM_ENABLED)
}

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const url = `${SITE_URL}/${params.locale}/impressum`
  const title = 'Impressum & Datenschutz – Back to Meaning Maximization'
  const description = 'Impressum und Datenschutzerklärung von Back to Meaning Maximization, Freiburg im Breisgau.'
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: openGraphFuer({ title, description, url }),
    twitter: twitterFuer(),
  }
}

export default async function ImpressumPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const bildHinweis = BILD_HINWEIS[locale] ?? BILD_HINWEIS.de
  return (
    <>
      <BildKopf h="h02" titel="Impressum & Datenschutz" />

      <section className="section" style={{ background: 'var(--btb-weiss)' }}>
        <div className="container-btb" style={{ maxWidth: 800 }}>
          <SectionReveal>
            <div style={{ marginBottom: '4rem' }}>
              <h2 style={{
                fontFamily: 'var(--font-garamond)',
                color: 'var(--btb-rot)',
                fontSize: '1.8rem',
                marginBottom: '1.5rem',
              }}>
                Impressum
              </h2>

              <div className="prose-btb">
                <h3>Angaben gemäß § 5 DDG (ehem. TMG)</h3>
                <p>
                  Johannes-Samuel Gartzke (Kleingewerbe)<br />
                  Hildastr. 12<br />
                  79102 Freiburg im Breisgau<br />
                  Deutschland
                </p>
                <p>
                  BtMM ist eine geplante Genossenschaft und noch nicht gegründet. Anbieter dieser Seite ist
                  Johannes-Samuel Gartzke (Kleingewerbe), nicht die geplante Genossenschaft.
                </p>

                <h3>Kontakt</h3>
                <p>
                  E-Mail: office.btmm@gmail.com<br />
                  Website: www.b-t-m-m.com<br />
                  {contact.telefon ? (<><br />Telefon: {contact.telefon}</>) : null}
                  {contact.impressum_kontakt2 ? (<><br />{contact.impressum_kontakt2}</>) : null}
                </p>
                {contact.impressum_ust || contact.impressum_kleinunternehmer ? (
                  <>
                    <h3>Umsatzsteuer</h3>
                    {contact.impressum_ust ? <p>{contact.impressum_ust}</p> : null}
                    {contact.impressum_kleinunternehmer ? <p>{KLEINUNTERNEHMER_SATZ}</p> : null}
                  </>
                ) : null}

                <h3>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h3>
                <p>
                  Johannes-Samuel Gartzke<br />
                  Hildastr. 12<br />
                  79102 Freiburg im Breisgau
                </p>

                <h3>EU-Streitschlichtung</h3>
                <p>
                  Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{' '}
                  <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer">
                    https://ec.europa.eu/consumers/odr/
                  </a>
                  <br />
                  Unsere E-Mail-Adresse finden Sie oben im Impressum.
                </p>

                <h3>Verbraucherstreitbeilegung / Universalschlichtungsstelle</h3>
                <p>
                  Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
                  Verbraucherschlichtungsstelle teilzunehmen.
                </p>

                <h3>Haftung für Inhalte</h3>
                <p>
                  Als Diensteanbieter sind wir gemäß § 7 Abs. 1 DDG für eigene Inhalte auf diesen Seiten
                  nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 DDG sind wir als
                  Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde
                  Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige
                  Tätigkeit hinweisen.
                </p>
                <p>
                  Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den
                  allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch
                  erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei
                  Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend
                  entfernen.
                </p>

                <h3>Haftung für Links</h3>
                <p>
                  Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen
                  Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr
                  übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder
                  Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der
                  Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum
                  Zeitpunkt der Verlinkung nicht erkennbar.
                </p>
                <p>
                  Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete
                  Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von
                  Rechtsverletzungen werden wir derartige Links umgehend entfernen.
                </p>

                <h3>Urheberrecht</h3>
                <p>
                  Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen
                  dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art
                  der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen
                  Zustimmung des jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite sind
                  nur für den privaten, nicht kommerziellen Gebrauch gestattet.
                </p>
                <p>
                  Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die
                  Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter als solche
                  gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam werden,
                  bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen
                  werden wir derartige Inhalte umgehend entfernen.
                </p>

                <h3 id="bildnachweise">{bildHinweis.titel}</h3>
                <p>{bildHinweis.text}</p>
                <ul>
                  {bildnachweise.fotos.map((f) => (
                    <li key={f.id}>
                      {f.verwendung} – Foto von <a href={f.quelle} rel="noopener noreferrer">{f.fotograf}</a> auf Unsplash
                    </li>
                  ))}
                </ul>
                <p>Die Fotos stehen unter der <a href={bildnachweise.lizenzUrl} rel="noopener noreferrer">Unsplash-Lizenz</a>.</p>
                <ul>
                  {bildnachweise.ki.map((k) => (
                    <li key={k.id}>{k.verwendung}: {k.hinweis}</li>
                  ))}
                </ul>

                <h3>Hinweis zur Körperarbeit</h3>
                <p>
                  Die angebotene Körperarbeit ist eine Wellnessmethode und ersetzt keine medizinische
                  Behandlung, Diagnose oder Therapie. Bei gesundheitlichen Beschwerden konsultieren Sie
                  bitte einen Arzt oder Heilpraktiker. Es werden keine Heilversprechen gegeben.
                </p>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.15}>
            <div id="datenschutz">
              <h2 style={{
                fontFamily: 'var(--font-garamond)',
                color: 'var(--btb-rot)',
                fontSize: '1.8rem',
                marginBottom: '1.5rem',
              }}>
                Datenschutzerklärung
              </h2>

              <div className="prose-btb">
                <h3>1. Datenschutz auf einen Blick</h3>
                <h4>Allgemeine Hinweise</h4>
                <p>
                  Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren
                  personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene
                  Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
                  Ausführliche Informationen zum Thema Datenschutz entnehmen Sie unserer unter diesem
                  Text aufgeführten Datenschutzerklärung.
                </p>

                <h4>Datenerfassung auf dieser Website</h4>
                <p>
                  <strong>Wer ist verantwortlich für die Datenerfassung auf dieser Website?</strong><br />
                  Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen
                  Kontaktdaten können Sie dem Abschnitt &bdquo;Hinweis zur verantwortlichen Stelle&ldquo; in dieser
                  Datenschutzerklärung entnehmen.
                </p>
                <p>
                  <strong>Wie erfassen wir Ihre Daten?</strong><br />
                  Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen (z. B. über
                  das Kontaktformular). Andere Daten werden automatisch oder nach Ihrer Einwilligung beim
                  Besuch der Website durch unsere IT-Systeme erfasst. Das sind vor allem technische Daten
                  (z. B. Internetbrowser, Betriebssystem oder Uhrzeit des Seitenaufrufs).
                </p>
                <p>
                  <strong>Wofür nutzen wir Ihre Daten?</strong><br />
                  Ein Teil der Daten wird erhoben, um eine fehlerfreie Bereitstellung der Website zu
                  gewährleisten. Andere Daten können zur Analyse Ihres Nutzerverhaltens verwendet werden.
                </p>

                <h3>2. Hosting</h3>
                <p>
                  Wir hosten die Inhalte unserer Website bei Vercel Inc., 340 Pine Street, Suite 701,
                  San Francisco, CA 94104, USA. Vercel ist Auftragsverarbeiter gemäß Art. 28 DSGVO.
                  Details zum Datenschutz bei Vercel finden Sie unter:{' '}
                  <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">
                    https://vercel.com/legal/privacy-policy
                  </a>
                </p>
                <p>
                  Die Verwendung von Vercel erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Wir
                  haben ein berechtigtes Interesse an einer möglichst zuverlässigen Darstellung unserer
                  Website. Der Datentransfer in die USA wird durch die EU-Standardvertragsklauseln
                  abgesichert.
                </p>

                <h3>3. Allgemeine Hinweise und Pflichtinformationen</h3>
                <h4>Datenschutz</h4>
                <p>
                  Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst.
                  Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den
                  gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.
                </p>
                <p>
                  Wir weisen darauf hin, dass die Datenübertragung im Internet (z. B. bei der
                  Kommunikation per E-Mail) Sicherheitslücken aufweisen kann. Ein lückenloser Schutz
                  der Daten vor dem Zugriff durch Dritte ist nicht möglich.
                </p>

                <h4>Hinweis zur verantwortlichen Stelle</h4>
                <p>
                  Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:<br /><br />
                  Johannes-Samuel Gartzke (Kleingewerbe). BtMM ist eine geplante Genossenschaft und noch nicht gegründet.<br />
                  Hildastr. 12<br />
                  79102 Freiburg im Breisgau<br /><br />
                  E-Mail: office.btmm@gmail.com
                </p>
                <p>
                  Verantwortliche Stelle ist die natürliche oder juristische Person, die allein oder
                  gemeinsam mit anderen über die Zwecke und Mittel der Verarbeitung von
                  personenbezogenen Daten entscheidet.
                </p>

                <h4>Speicherdauer</h4>
                <p>
                  Soweit innerhalb dieser Datenschutzerklärung keine speziellere Speicherdauer genannt
                  wurde, verbleiben Ihre personenbezogenen Daten bei uns, bis der Zweck für die
                  Datenverarbeitung entfällt. Wenn Sie ein berechtigtes Löschersuchen geltend machen
                  oder eine Einwilligung zur Datenverarbeitung widerrufen, werden Ihre Daten gelöscht,
                  sofern wir keine anderen rechtlich zulässigen Gründe für die Speicherung Ihrer
                  personenbezogenen Daten haben.
                </p>

                <h4>Ihre Rechte</h4>
                <p>
                  Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger und
                  Zweck Ihrer gespeicherten personenbezogenen Daten zu erhalten. Sie haben außerdem ein
                  Recht, die Berichtigung oder Löschung dieser Daten zu verlangen. Wenn Sie eine
                  Einwilligung zur Datenverarbeitung erteilt haben, können Sie diese jederzeit für die
                  Zukunft widerrufen. Außerdem haben Sie das Recht, unter bestimmten Umständen die
                  Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen. Des
                  Weiteren steht Ihnen ein Beschwerderecht bei der zuständigen Aufsichtsbehörde zu.
                </p>
                <p>
                  Die zuständige Aufsichtsbehörde ist:<br />
                  Der Landesbeauftragte für den Datenschutz und die Informationsfreiheit
                  Baden-Württemberg<br />
                  Lautenschlagerstraße 20, 70173 Stuttgart<br />
                  <a href="https://www.baden-wuerttemberg.datenschutz.de" target="_blank" rel="noopener noreferrer">
                    www.baden-wuerttemberg.datenschutz.de
                  </a>
                </p>

                <h3>4. Datenerfassung auf dieser Website</h3>
                <h4>Cookies</h4>
                <p>
                  Diese Website verwendet keine Tracking-Cookies und kein Analytics-Tracking. Es werden
                  ausschließlich technisch notwendige Daten verarbeitet (z. B. Sprachpräferenz).
                </p>

                <h4>Server-Log-Dateien</h4>
                <p>
                  Der Provider der Seiten erhebt und speichert automatisch Informationen in sogenannten
                  Server-Log-Dateien, die Ihr Browser automatisch an uns übermittelt. Dies sind:
                </p>
                <ul>
                  <li>Browsertyp und Browserversion</li>
                  <li>verwendetes Betriebssystem</li>
                  <li>Referrer URL</li>
                  <li>Hostname des zugreifenden Rechners</li>
                  <li>Uhrzeit der Serveranfrage</li>
                  <li>IP-Adresse</li>
                </ul>
                <p>
                  Eine Zusammenführung dieser Daten mit anderen Datenquellen wird nicht vorgenommen.
                  Die Erfassung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO.
                </p>

                <h4>Kontaktformular</h4>
                <p>
                  Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem
                  Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks
                  Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert.
                  Diese Daten geben wir nicht ohne Ihre Einwilligung weiter. Die Verarbeitung dieser
                  Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO. Die E-Mail-Zustellung
                  erfolgt über den Dienst Resend (Plus Five Five, Inc., USA).
                </p>

                {interessenlisteAktiv() && (
                  <div id="interessenliste">
                    <h4>Interessenliste</h4>
                    <p>
                      Wenn Sie sich in die Interessenliste eintragen, speichern wir Ihre E-Mail-Adresse, Ihre
                      Interessenangaben und optional Ihren Namen. Zweck ist, Sie über den Stand der geplanten
                      Genossenschaft BtMM zu informieren und Sie später, nach der Eintragung, auf eine mögliche
                      Unterstützungskampagne der Genossenschaft hinzuweisen. Rechtsgrundlage ist Ihre
                      Einwilligung (Art. 6 Abs. 1 lit. a DSGVO); für diese E-Mails holen wir zudem Ihre
                      Einwilligung nach § 7 UWG ein. Nach dem Absenden speichern wir Ihre Angaben vorläufig,
                      längstens 7 Tage. Die Eintragung gilt erst, wenn Sie sie über den Link in der
                      Bestätigungsmail bestätigen. Die Bestätigungsmail enthält keine Werbung.
                    </p>
                    <p>
                      Verantwortlicher ist bis zur Eintragung der Genossenschaft Johannes-Samuel Gartzke
                      (Kleingewerbe), {contact.adresse.strasse}, {contact.adresse.plz} {contact.adresse.ort},
                      E-Mail {contact.email}. In der Einwilligung ist vorgesehen, dass die Angaben nach der
                      Eintragung der Genossenschaft BtMM eG (oder unter dem dann geltenden Namen) auf die
                      eingetragene Genossenschaft übergehen, die denselben Zweck fortführt. Vor dem Übergang
                      informieren wir Sie, und Sie können innerhalb von 14 Tagen widersprechen.
                    </p>
                    <p>
                      Beim Absenden sendet Ihr Browser Ihre Eingaben direkt an eine Funktion von Supabase,
                      nicht über unseren Webserver bei Vercel; dabei wird technisch bedingt Ihre IP-Adresse
                      an Supabase übermittelt. Die Daten der Interessenliste speichern wir in einer Datenbank
                      von Supabase im Rechenzentrum in Frankfurt am Main (AWS-Region eu-central-1); die
                      Funktion wird ebenfalls in dieser Region ausgeführt. Vertragspartner und
                      Auftragsverarbeiter gemäß Art. 28 DSGVO ist Supabase Pte. Ltd., 65 Chulia Street
                      #38-02/03, OCBC Centre, Singapur 049513. Nach dem Auftragsverarbeitungsvertrag werden
                      die Daten in der gewählten Region gespeichert und hauptsächlich verarbeitet; eine
                      Verarbeitung an anderen Standorten von Supabase oder seiner Unterauftragsverarbeiter,
                      etwa für Betrieb und Sicherheit, ist nicht ausgeschlossen. Für Übermittlungen in
                      Drittländer gelten die EU-Standardvertragsklauseln (Modul 2) im
                      Auftragsverarbeitungsvertrag.
                    </p>
                    <p>
                      Den E-Mail-Versand übernimmt Resend (Plus Five Five, Inc., USA) als Auftragsverarbeiter
                      gemäß Art. 28 DSGVO. Wir nutzen die Versandregion Irland; Resend speichert E-Mail-Inhalte,
                      Zustellprotokolle und Kontodaten trotzdem in den USA, nach eigener Angabe 30 Tage lang.
                      Die Übermittlung stützt sich auf die EU-Standardvertragsklauseln (Modul 2) im
                      Auftragsverarbeitungsvertrag; ergänzend beruft sich Resend auf das EU-US Data Privacy
                      Framework. Wir verwenden keine Öffnungs- und Klickverfolgung.
                    </p>
                    <p>
                      Zum Schutz vor Missbrauch begrenzen wir die Zahl der Anmeldungen pro Netzwerkadresse
                      (Art. 6 Abs. 1 lit. f DSGVO). Dafür speichern wir keine IP-Adresse im Klartext, sondern
                      nur einen mit einem geheimen Schlüssel erzeugten Prüfwert (Hash), höchstens 2 Stunden.
                      Einen User-Agent speichern wir nicht. Unsere Protokolle enthalten nur Statuscodes, keine
                      E-Mail-Adressen, Namen oder Token.
                    </p>
                    <p>
                      Sie können die Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen, zum
                      Beispiel über den Abmelde-Link in jeder E-Mail oder per Nachricht an {contact.email}. Die
                      Rechtmäßigkeit der bisherigen Verarbeitung bleibt unberührt. Sie haben die Rechte auf
                      Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit sowie Widerspruch
                      (Art. 21 DSGVO, soweit wir uns auf Art. 6 Abs. 1 lit. f stützen) und Beschwerde beim
                      Landesbeauftragten für den Datenschutz und die Informationsfreiheit Baden-Württemberg.
                    </p>
                    <p>
                      Unbestätigte Einträge löschen wir nach 7 Tagen. Bei Widerruf oder Abmeldung löschen wir
                      Ihre E-Mail-Adresse, Ihren Namen und Ihre Interessen sofort. Zum
                      Nachweis Ihrer Einwilligung und Ihres Widerrufs (Art. 7 Abs. 1 DSGVO) und zur Abwehr von
                      Ansprüchen behalten wir bis zu 12 Monate einen Prüfwert (Hash) Ihrer E-Mail-Adresse sowie
                      die Zeitpunkte und die Textfassung der Einwilligung (Art. 6 Abs. 1 lit. f DSGVO). Der
                      Prüfwert ist nicht ohne Weiteres rückrechenbar, bleibt aber ein personenbezogenes Datum.
                      Bestätigte Einträge löschen wir spätestens 12 Monate nach der Eintragung der
                      Genossenschaft und, wenn sich die Eintragung verzögert, spätestens 36 Monate nach Ihrer
                      Bestätigung. Nach 12 und nach 24 Monaten erinnern wir Sie einmal per E-Mail und bieten
                      die Abmeldung an. Es gibt kein Tracking und keine Tracking-Pixel in diesen E-Mails.
                      Die E-Mails senden wir auf Deutsch oder Englisch.
                    </p>
                  </div>
                )}

                <h4>Terminbuchung</h4>
                <p>
                  Bei der Online-Terminbuchung werden folgende Daten erhoben: Name, E-Mail-Adresse,
                  optional Telefonnummer und Anmerkungen. Diese Daten werden ausschließlich zur
                  Terminverwaltung und zum Versand von Bestätigungs- und Erinnerungs-E-Mails verwendet.
                  Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (Vertragserfüllung). Die Daten werden
                  nach Ablauf der steuerlichen Aufbewahrungsfrist (10 Jahre) gelöscht, sofern keine
                  anderen rechtlichen Gründe entgegenstehen.
                </p>

                <h4>Supabase</h4>
                <p>
                  Für die Terminbuchung und Datenverwaltung nutzen wir Supabase (Supabase Pte. Ltd.,
                  65 Chulia Street #38-02/03, OCBC Centre, Singapur 049513) als Auftragsverarbeiter
                  gemäß Art. 28 DSGVO. Personenbezogene Buchungsdaten (Name, E-Mail, Telefon) werden
                  in der Supabase-Datenbank in Frankfurt am Main (AWS-Region eu-central-1) gespeichert.
                  Eine Verarbeitung in Drittländern, etwa für Betrieb und Support, ist nicht
                  ausgeschlossen und durch EU-Standardvertragsklauseln im Auftragsverarbeitungsvertrag
                  abgesichert. Weitere Informationen:{' '}
                  <a href="https://supabase.com/privacy" target="_blank" rel="noopener noreferrer">
                    https://supabase.com/privacy
                  </a>
                </p>

                <h4>Wissens-Assistent (KI) für Mitmachende</h4>
                <p>
                  Wenn Sie angemeldet eine Frage an den Wissens-Assistenten stellen, senden wir Ihre Frage zusammen mit passenden Textauszügen aus unseren Dokumenten an Scaleway SAS, 8 rue de la Ville l&apos;Évêque, 75008 Paris, Frankreich, um eine Antwort zu erzeugen. Scaleway ist Auftragsverarbeiter gemäß Art. 28 DSGVO; die Verarbeitung erfolgt in der EU (Paris). Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (Nutzung des angebotenen Dienstes). Wir speichern Ihre Fragen nicht. Scaleway speichert Inhalte von Fragen und Antworten grundsätzlich nicht und nutzt sie nicht zum Training; nur bei technischen Fehlern oder Missbrauch kann Scaleway eine Anfrage bis zu zwei Wochen zur Fehleranalyse speichern. Zur Missbrauchsvermeidung zählen wir die Anzahl Ihrer Anfragen pro Stunde. Bitte geben Sie keine persönlichen Daten oder Gesundheitsangaben ein. Die Antworten werden maschinell erzeugt und können Fehler enthalten. Details:{' '}
                  <a href="https://www.scaleway.com/en/docs/generative-apis/reference-content/data-privacy/" target="_blank" rel="noopener noreferrer">
                    Datenschutzhinweise von Scaleway
                  </a>
                  .
                </p>

                {/* Tür-KI (Plan 25.11.2026 §6, DS-Leitplanken 25.11.2026): Absatz erst mit Go-Live sichtbar, gekoppelt an den Schalter. */}
                {tuerKiLive() && (
                  <>
                    <h4>Gesprächs-KI auf der Eingangsseite (Tür)</h4>
                    <p>
                      Sie sprechen mit einer KI. Die Antworten werden automatisch erzeugt und können Fehler enthalten. Es handelt sich um einen automatischen Assistenten, keinen Menschen, und um keine Beratung. Auf unserer Eingangsseite können Sie sich nach dem Öffnen der Tür mit dieser KI über BtMM unterhalten. Vor Ihrer ersten Nachricht findet kein Netzaufruf statt. Wenn Sie eine Nachricht senden, übermitteln wir Ihre Nachricht, den bisherigen Gesprächsverlauf dieser Sitzung und passende Textauszüge aus unseren öffentlichen Dokumenten an Scaleway SAS, 8 rue de la Ville l&apos;Évêque, 75008 Paris, Frankreich, um eine Antwort zu erzeugen. Ihre Nachricht läuft dabei über unseren Hosting-Anbieter Vercel (siehe Abschnitt Hosting); den Inhalt speichern oder protokollieren wir dort nicht. Scaleway ist Auftragsverarbeiter gemäß Art. 28 DSGVO; die Verarbeitung erfolgt in der EU (Paris). Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse besteht darin, Besucherinnen und Besucher auf deren Anfrage über BtMM zu informieren und unseren Dienst vor Missbrauch zu schützen. Sie können dieser Verarbeitung nach Art. 21 DSGVO jederzeit widersprechen, indem Sie die Gesprächs-KI nicht nutzen oder uns kontaktieren.
                    </p>
                    <p>
                      Wir speichern Ihre Nachrichten nicht auf unseren Servern. Der Gesprächsverlauf liegt nur im Speicher Ihres Browsers (sessionStorage) und endet mit dem Schließen des Tabs oder mit „Gespräch löschen“; diese Speicherung ist für den von Ihnen gewünschten Dienst unbedingt erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG) und gilt nur für die Sitzung. Scaleway speichert Inhalte grundsätzlich nicht und nutzt sie nicht zum Training; nur bei technischen Fehlern oder Missbrauch kann Scaleway eine Anfrage bis zu zwei Wochen zur Fehleranalyse speichern. {dseIpSatz(locale)} Wir versuchen, Nachrichten mit Gesundheitsangaben, Kontakt- oder Kontodaten automatisch zu erkennen und nicht an Scaleway weiterzugeben; diese Erkennung ist nicht vollständig. Im Gespräch stellt Ihnen die KI einige freiwillige Fragen: nach Ihrer Altersgruppe (unter 16, 16 bis 25, 26 bis 40, 41 bis 60, über 60), Ihrem Ort oder Ihrer Region, Ihrem Tätigkeitsfeld (ohne Arbeitgeber) sowie danach, was Sie sich unter BtMM vorstellen, welche Zweifel Sie haben und was Sie sich erhoffen. Zweck ist allein, Ihnen BtMM im laufenden Gespräch passend vorzustellen; Rechtsgrundlage ist auch hierfür Art. 6 Abs. 1 lit. f DSGVO. Diese Angaben sind freiwillig: Sie können jede Frage überspringen oder „Lieber nicht sagen“ antworten, ohne dass Ihnen dadurch Nachteile entstehen. Sie werden wie Ihre übrigen Nachrichten nur für die Dauer der Sitzung in Ihrem Browser gehalten und zur Antwort an Scaleway SAS, Paris, Frankreich (Auftragsverarbeiter gemäß Art. 28 DSGVO, Verarbeitung in der EU) übermittelt; Scaleway speichert Inhalte laut eigener Dokumentation grundsätzlich nicht und nutzt sie nicht zum Training (Ausnahme: Fehler oder Missbrauch bis zwei Wochen, siehe oben). Wir speichern diese Angaben nicht, werten sie nicht aus und geben sie nicht an unsere Interessenliste oder andere Systeme weiter. Bitte geben Sie keine Namen, Kontaktdaten, Gesundheits- oder Finanzangaben ein. Wenn Sie die Spracheingabe nutzen, wandelt der Spracherkennungsdienst Ihres Browsers (z. B. Google oder Apple) die Sprache in Text um; wir speichern keine Aufnahme. Details:{' '}
                      <a href="https://www.scaleway.com/en/docs/generative-apis/reference-content/data-privacy/" target="_blank" rel="noopener noreferrer">
                        Datenschutzhinweise von Scaleway
                      </a>
                      .
                    </p>
                  </>
                )}

                <h4>Brevo (E-Mail-Versand)</h4>
                <p>
                  Für den Versand von Buchungsbestätigungen und Erinnerungs-E-Mails nutzen wir den
                  Dienst Brevo (Sendinblue GmbH, Köln). Dabei wird Ihre E-Mail-Adresse und Ihr Name
                  an Brevo übermittelt. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO
                  (Vertragserfüllung). Brevo ist Auftragsverarbeiter gemäß Art. 28 DSGVO. Weitere
                  Informationen:{' '}
                  <a href="https://www.brevo.com/de/legal/privacypolicy/" target="_blank" rel="noopener noreferrer">
                    https://www.brevo.com/de/legal/privacypolicy/
                  </a>
                </p>

                <h3>5. Externe Dienste</h3>
                <h4>Google Fonts (lokal)</h4>
                <p>
                  Diese Seite nutzt Google Fonts, die lokal über Next.js eingebunden werden. Es findet
                  keine Verbindung zu Servern von Google statt.
                </p>

                <h4>OpenStreetMap / Leaflet</h4>
                <p>
                  Für die Darstellung der Zellen-Karte nutzen wir OpenStreetMap-Kartenmaterial über
                  Leaflet. Beim Laden der Karte werden Kartenkacheln von OpenStreetMap-Servern geladen.
                  Dabei wird Ihre IP-Adresse an OpenStreetMap übermittelt. Weitere Informationen finden
                  Sie in der{' '}
                  <a href="https://wiki.osmfoundation.org/wiki/Privacy_Policy" target="_blank" rel="noopener noreferrer">
                    Datenschutzerklärung von OpenStreetMap
                  </a>.
                </p>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  )
}
