// Inhalte der Seite „BtMM im Kern verstehen“ (/im-kern). Einfach und kurz, Details nur, wo sie wichtig sind.
// Ausgangspunkt: Samjos Fragenkatalog vom 10.12.2026. Jede Aussage gegen die veröffentlichten Webfassungen
// geprüft: Vollkonzept 07 v22.70.0 (26.11.2026), Satzung 08 v9.1.4 (Entwurf, 24.11.2026),
// Einfach erklärt 00 v1.18.0, Der Keim 29 v1.4.0. Was nur im Konzept steht, ist so markiert.
export type KernFrage = {
  frage: string
  antwort: string
  /** Aufzählung nach dem Antworttext */
  liste?: string[]
  /** Satz nach der Aufzählung */
  nachsatz?: string
}

export type KernThema = {
  id: string
  titel: string
  /** Ein Satz, der das Thema zusammenfasst (immer sichtbar) */
  kern: string
  fragen: KernFrage[]
  /** Pfad ohne Locale, z. B. '/konzept/wirtschaft' */
  mehr: { pfad: string; text: string }
}

export const IM_KERN_INTRO =
  'Hier steht alles Wichtige zu BtMM auf einer Seite: oben in fünf Sätzen, darunter nach Themen. Jedes Thema beginnt mit einem Satz, der das Wichtigste sagt. Wer mehr wissen will, klappt die Fragen auf.'

export const FUENF_SAETZE = [
  'BtMM heißt Back to Meaning Maximization: eine Genossenschaft im Aufbau, eine Wirtschaft, in der Sinn mehr zählt als Gewinn. Start in Freiburg, Ziel weltweit.',
  'Wir teilen, was einzeln teuer ist: Einkauf, Auto, Räume und Werkzeug.',
  'Wir arbeiten in eigenen Betrieben, und jede Stunde bekommt denselben Lohn.',
  'Wir besitzen gemeinsam, was nie verkauft wird: Häuser, Land und Werkstätten.',
  'Der Beitrag eines Mitglieds soll nie höher sein als das, was es durch die Gemeinschaft spart. Angefangen wird klein, ab drei Menschen.',
]

export const IM_KERN_THEMEN: KernThema[] = [
  {
    id: 'worum-es-geht',
    titel: 'Worum es geht',
    kern: 'Mehr Leben statt mehr Umsatz: BtMM misst sich an freier Zeit, nicht am Gewinn.',
    mehr: { pfad: '/konzept', text: 'Mehr zum Konzept' },
    fragen: [
      {
        frage: 'Was heißt Lebensstandard-Wachstum statt Wirtschaftswachstum?',
        antwort:
          'Die übliche Wirtschaft will mehr Umsatz. BtMM will, dass das Leben besser wird: mehr Zeit, mehr Gesundheit, mehr Bildung, mehr Natur. Wer Einkauf, Auto, Werkzeug und Wohnraum teilt, gibt weniger aus. Wer weniger ausgibt, muss weniger Stunden für Geld arbeiten.',
      },
      {
        frage: 'Was ist der Zeitwohlstand?',
        antwort:
          'Die Leitzahl von BtMM: die gewonnene freie Zeit je Mitglied und Monat. Gezählt wird die Zeit, die das Teilen und der Lohn einbringen, plus der Saldo im Zeit-Tausch, minus die unbezahlten Stunden für die Gemeinschaft (Aufbau, Ämter). Sie soll jeden Monat offen stehen, auch wenn sie sinkt, je Zelle nur als mittlerer Wert, nie für Einzelne. Konzept, noch nicht in der Satzung.',
      },
      {
        frage: 'Woher kommt das Wort Sinnmaximierung?',
        antwort:
          'Von Samuel Waldeck, Mitgründer von Shiftphone. In einem Wort heißt es für ihn: Wertschätzung, auf allen Ebenen, für Mensch, Natur und Arbeit. Ein Gegenentwurf zur reinen Gewinnmaximierung.',
      },
      {
        frage: 'Baut BtMM alles selbst?',
        antwort:
          'Nein. Der Grundsatz heißt: Nutzen, was gut ist. Bauen, wo etwas fehlt. Gibt es schon ein faires, ökologisches Angebot, etwa Carsharing, Bio-Höfe oder Ökostrom, kaufen wir dort gemeinsam ein. Selbst gebaut wird nur, was fehlt.',
      },
    ],
  },
  {
    id: 'arbeit-und-lohn',
    titel: 'Arbeit und Lohn',
    kern: 'Eine Stunde ist eine Stunde: In den Betrieben bekommt jede Tätigkeit denselben Lohn.',
    mehr: { pfad: '/konzept/wirtschaft', text: 'Mehr zur Wirtschaft' },
    fragen: [
      {
        frage: 'Was heißt „Eine Stunde ist eine Stunde“?',
        antwort:
          'Ob Kochen, Handwerk, Programmieren oder Unterricht: Jede Stunde in einem Gemeinschaftsbetrieb bekommt denselben Grundlohn. Es gibt keinen Sonderlohn für Titel oder Kapital und keine Chefs. Gearbeitet wird in Teams von höchstens zwölf Menschen; wer koordiniert, wird auf Zeit gewählt.',
      },
      {
        frage: 'Wie hoch ist der Lohn?',
        antwort:
          'Am Anfang der gesetzliche Mindestlohn, ab 1. Januar 2027 sind das 14,60 € brutto je Stunde. Danach steigt der Lohn mit dem, was die Betriebe erwirtschaften, bis zum Ziel von 20 € brutto. Im Modell gelingt das ab etwa zehn Mitgliedern, im dritten Jahr. Von 20 € brutto bleiben heute rund 13,80 € netto (Steuerklasse I, Schätzung). Das Ziel soll jedes Jahr mit den Preisen wachsen; der Mindestlohn geht immer vor (Konzept, noch nicht in der Satzung).',
      },
      {
        frage: 'Wie viel muss ein Betrieb dafür erwirtschaften?',
        antwort:
          'Je bezahlter Stunde müssen nach den Mindestanteilen für Rücklage und Soziales rund 20,80 € Wertschöpfung übrig bleiben, damit der Mindestlohn samt Arbeitgeberanteil bezahlt ist. Für 20 € Lohn sind es rund 28,50 €. Deshalb verkaufen die Betriebe nach außen zu Marktpreisen.',
      },
      {
        frage: 'Was passiert, wenn es schlecht läuft?',
        antwort:
          'Zuerst sinkt der Bonus. Dann trägt die Rücklage die Lücke. Erst danach werden weniger Stunden bezahlt, aber nie weniger Lohn je Stunde, und nie unter dem Mindestlohn. Ehrlich gesagt: Weniger bezahlte Stunden heißt weniger Einkommen im Monat.',
      },
      {
        frage: 'Was besagen die drei Preise?',
        antwort: 'Nach innen gibt es keinen Gewinnaufschlag. Deshalb gibt es drei Preise:',
        liste: [
          'Marktpreis: für Kundschaft außerhalb. Daraus entstehen Lohn, Bonus, Rücklage und Solidarität.',
          'Selbstkostenpreis: für Mitglieder bei den gemeinsamen Einrichtungen. Material, Miete, Geräte und die Arbeit zum gleichen Lohn, ohne Aufschlag.',
          'Zeit-Tausch: von Mitglied zu Mitglied, Stunde gegen Stunde, Material zum Einkaufspreis.',
        ],
        nachsatz:
          'Die internen Preise sind Konzept, noch nicht in der Satzung. Wer zu welcher Preisliste kauft, ist noch offen.',
      },
    ],
  },
  {
    id: 'drei-saeulen',
    titel: 'Die drei Säulen',
    kern: 'Teilen, arbeiten, besitzen: drei Säulen, von denen jede schon allein trägt.',
    mehr: { pfad: '/konzept/wirtschaft', text: 'Mehr zu den drei Säulen' },
    fragen: [
      {
        frage: 'Säule 1: Was bringt die Nutzengemeinschaft?',
        antwort:
          'Alle Mitglieder bündeln ihre Nachfrage, auch die, die ihr eigenes Einkommen behalten. So sinken die Kosten bei Einkauf, Mobilität über bestehende Carsharing-Anbieter, Räumen, Werkzeug und Versicherungen.',
      },
      {
        frage: 'Säule 2: Was sind die Gemeinschaftsbetriebe?',
        antwort:
          'Betriebe der Genossenschaft, in denen Mitglieder angestellt sind. Sie verkaufen Waren und Dienstleistungen an Kundschaft außerhalb und schaffen damit echte Wertschöpfung. Alle bekommen denselben Lohn je Stunde.',
      },
      {
        frage: 'Säule 3: Was ist das Gemeinschaftseigentum?',
        antwort:
          'Häuser, Land, Werkstätten und Energieanlagen sollen der Genossenschaft gehören und dem Markt dauerhaft entzogen sein. Die Miete deckt nur die Kosten. Bezahlt wird das aus der Reinvestition der Betriebe und später aus Direktkrediten.',
      },
    ],
  },
  {
    id: 'geld-und-verteilung',
    titel: 'Geld und Verteilung',
    kern: 'Erst die Rücklage, dann der gleiche Lohn, dann wird der Überschuss geteilt.',
    mehr: { pfad: '/geldfluss', text: 'Geldfluss als Diagramm' },
    fragen: [
      {
        frage: 'Wie wird das Geld der Betriebe verteilt?',
        antwort:
          'In einer festen Reihenfolge, der Kaskade. Zuerst gehen 10 % der Wertschöpfung in die Rücklage und 5 % in den Sozial- und Öko-Anteil. Aus dem Rest wird der gleiche Lohn gezahlt. Was dann übrig ist, der Überschuss, wird in drei Teile geteilt: Bonus, Reinvestition sowie Sozial und Öko. Der Lohn kommt jeden Monat; der Rest wird einmal im Jahr verteilt, nach dem Jahresabschluss.',
      },
      {
        frage: 'Wird der Überschuss immer gedrittelt?',
        antwort:
          'Nein, erst im reifen System. Im Aufbau geht der größte Teil in die Reinvestition, 40 bis 60 %, damit Eigenkapital für Häuser, Werkstätten und Geräte entsteht; Bonus sowie Sozial und Öko bekommen je 20 bis 30 %. Ein Drittel für jeden Teil gilt erst, wenn der Lohn drei Jahre am Stück 20 € erreicht hat und mindestens 20 Mitglieder da sind. Den genauen Punkt wählt die Generalversammlung jedes Jahr.',
      },
      {
        frage: 'Was ist die Ratsche?',
        antwort:
          'Eine Sperre nach unten. Hat der Lohn sechs Halbjahre in Folge, also drei Jahre, das Ziel von 20 € erreicht und hat die Genossenschaft mindestens 20 Mitglieder, sinkt er nicht mehr darunter. Wird es knapp, sinkt zuerst der Bonus; dann trägt die Rücklage, bis zu einer Grenze, die die Generalversammlung festlegt. Konzept, noch nicht in der Satzung.',
      },
      {
        frage: 'Was ist der BtMM-Coin?',
        antwort:
          'Ein Coin ist eine Stunde, im Betrieb wie im Zeit-Tausch. Er ist eine interne Verrechnungseinheit: kein Geld, keine Kryptowährung, nie in Euro auszahlbar. Der Bonus wird in Coins ausgegeben. Für jeden Coin mit Euro-Wert muss der Betrag als gebundene Rücklage bereitliegen (Vollreserve). So kann niemand spekulieren, und das Einlösen von Coins gefährdet nie die Löhne. Wie die Rücklage rechtlich gegenüber Gläubigern steht, ist noch offen.',
      },
      {
        frage: 'Welche gemeinsamen Töpfe gibt es?',
        antwort: 'Mehrere, jeder mit eigener Aufgabe (Konzept, noch nicht in der Satzung):',
        liste: [
          'Sozial- und Öko-Anteil: für soziale und ökologische Vorhaben.',
          'Solidarfonds: trägt Mitglieder in besonderen Lebenslagen. Er zahlt erst, wenn ein halbes Jahr lang mindestens zehn Menschen aktiv dabei sind.',
          'Lebensstandard-Fonds jeder Zelle: aus einem kleinen Teil der Ersparnis aller Mitglieder, damit der Lebensstandard aller wächst.',
          'Ideen-Topf: Startkapital für neue Betriebe aus der Mitte der Mitglieder.',
        ],
      },
    ],
  },
  {
    id: 'mitentscheiden',
    titel: 'Mitentscheiden und Zusammenleben',
    kern: 'Eine Person, eine Stimme, egal wie viel jemand einbringt.',
    mehr: { pfad: '/konzept/gemeinschaft', text: 'Mehr zur Gemeinschaft' },
    fragen: [
      {
        frage: 'Wer entscheidet?',
        antwort:
          'Jedes Mitglied hat eine Stimme in der Generalversammlung, unabhängig von Anteilen oder Einkommen (Satzung § 5 Abs. 4, Entwurf). Vor Ort entscheidet die Zelle, im Betrieb die Betriebsversammlung. Vorgesetzte gibt es nicht. Wer koordiniert, wird für höchstens zwei Jahre gewählt und kann jederzeit abgewählt werden.',
      },
      {
        frage: 'Was ist eine Zelle?',
        antwort:
          'Eine Gruppe vor Ort innerhalb derselben Genossenschaft, ohne eigene Rechtsform (Satzung § 8, Entwurf). Alle Zellen haben dieselbe Satzung. Ein neuer Ort gründet keine eigene Genossenschaft, sondern wird eine Zelle.',
      },
      {
        frage: 'Was passiert bei Konflikten?',
        antwort:
          'Konsequenz statt Strafe, in sieben Stufen: vom Klärungsgespräch bis zum Ausschluss als letztem Schritt. Keine Stufe berührt den Lohn, die Wohnung bei der Genossenschaft, den Zugang zu Lebensmitteln oder zu medizinischer Versorgung. Jede Stufe außer dem Ausschluss ist begrenzt und umkehrbar. Wurde jemand verletzt, geht der Schutz der betroffenen Person vor.',
      },
      {
        frage: 'Was ist unverhandelbar?',
        antwort: 'Elf Werte:',
        liste: [
          'Nachhaltigkeit',
          'Gleichwürdigkeit',
          'Gleiche Stunde',
          'Nutzen vor Beitrag',
          'Dezentralität',
          'Heilung',
          'Geist',
          'Nicht-Besitz',
          'Gewaltfreiheit',
          'Subsidiarität: Was eine Zelle selbst regeln kann, regelt sie selbst.',
          'Kooperation mit allen, die ähnliche Werte leben',
        ],
        nachsatz: 'Neue Werte kann die Gemeinschaft nach einem festen Verfahren aufnehmen.',
      },
    ],
  },
  {
    id: 'anfangen-und-wachsen',
    titel: 'Anfangen und wachsen',
    kern: 'Erst leben, dann gründen: klein anfangen, ab drei Menschen.',
    mehr: { pfad: '/gruendung', text: 'Mehr zur Gründung' },
    fragen: [
      {
        frage: 'Wie fängt es an, noch ohne Genossenschaft?',
        antwort:
          'Als Keim. Ein Mitglied meldet ein Kleingewerbe an. Darüber kauft die Gruppe gemeinsam ein, etwa beim Bio-Großhandel. Fähigkeiten werden auf einer Strichliste getauscht, Stunde gegen Stunde. Ohne die festen Kosten einer Genossenschaft bleiben drei Menschen so rund 240 € im Monat mehr (Rechnung, keine Zusage). Für das Startkapital werden nur Zusagen gesammelt, kein Geld.',
      },
      {
        frage: 'Wann wird gegründet?',
        antwort:
          'Sobald der erste Betrieb Menschen anstellen will und auch die festen Kosten der Genossenschaft trägt. Das Gesetz verlangt drei Mitglieder. Ziel sind rund 13 Gründungsmitglieder, aber das ist keine Bedingung. Gründen geht auch von verschiedenen Orten aus. An einem Ort ist es leichter: Beim gemeinsamen Einkauf spart man mehr, und ein Betrieb braucht Menschen, die zusammen arbeiten.',
      },
      {
        frage: 'Was sichern Gründungs-Barometer und Hüllen-Test ab?',
        antwort:
          'Dass nicht zu früh gegründet wird. Das Barometer zeigt für jeden Keim offen, was noch fehlt: Menschen vor Ort, Aufbaustunden und Geld für den Anfang. Zusagen zählen nur zur Hälfte, weil nicht jede eingelöst wird. Der Hüllen-Test prüft, ob der erste Betrieb die festen Kosten der Genossenschaft trägt, etwa Prüfungsverband, Versicherungen und Steuerberatung, auch wenn 10 % weniger Aufträge kommen.',
      },
      {
        frage: 'Wie wächst BtMM?',
        antwort:
          'Ein neuer Ort wird eine Zelle derselben Genossenschaft, begleitet von einer bestehenden Zelle. Er braucht keine eigene Gründung. Wächst eine Zelle über 20 wirtschaftlich aktive Mitglieder, wird sie eingeladen, sich zu teilen (Knospung). Das ist keine Pflicht und braucht 70 % der Zelle. Niemand wird zugeteilt, und Coins bleiben bei den Menschen.',
      },
    ],
  },
  {
    id: 'mitglied-sein',
    titel: 'Mitglied sein',
    kern: 'Freiwillig hinein, frei wieder hinaus, und niemand zahlt mehr, als er spart.',
    mehr: { pfad: '/mitmachen', text: 'Mehr zum Mitmachen' },
    fragen: [
      {
        frage: 'Welche Wege gibt es?',
        antwort: 'BtMM ist noch nicht gegründet, eine Mitgliedschaft ist derzeit nicht möglich. Geplant sind diese Wege:',
        liste: [
          'Unterstützen: mit Zeit, Können oder Geld, ohne Pflichten. Ab 50 € im Jahr gibt es 10 % Rabatt. Unterstützer sind keine Mitglieder der Genossenschaft.',
          'Nutzungsmitglied: Geschäftsanteil, eigenes Einkommen behalten, alles Gemeinsame zum Selbstkostenpreis nutzen, mitentscheiden.',
          'Betriebsmitglied: angestellt in einem Gemeinschaftsbetrieb, gleicher Lohn je Stunde, keine Chefs.',
          'Mitglied von weitem: Geschäftsanteil ohne Beitrag, mit Stimme.',
        ],
      },
      {
        frage: 'Was kostet es, und was bringt es?',
        antwort:
          'Erst nach der Gründung wird ein Geschäftsanteil von 100 € fällig, auf Wunsch in Raten ab 10 € im Monat (Satzung § 2 Abs. 1, Entwurf). Nutzungsmitglieder zahlen dazu einen Beitrag für die gemeinsamen Kosten. Die Regel: Der Beitrag soll nie höher sein als das, was du durch die Gemeinschaft sparst (Konzept, noch nicht in der Satzung). In der Rechnung bleiben jedem Mitglied bei fünf Mitgliedern rund 250 € im Monat, bei 20 rund 350 € (Rechnung, keine Zusage).',
      },
      {
        frage: 'Wie machen Selbstständige mit?',
        antwort:
          'Sie bleiben selbstständig, mit eigener Kundschaft und eigenen Preisen, und können Dienste der Genossenschaft nutzen. Was sie über die gleiche Stunde hinaus verdienen, also über dasselbe Netto je Stunde wie ein Betriebsmitglied, geben sie in den Lebensstandard-Fonds ihrer Zelle. Konzept, noch nicht in der Satzung; die steuerliche Seite klärt die Steuerberatung.',
      },
      {
        frage: 'Wie komme ich wieder heraus?',
        antwort:
          'Mit einer Kündigung in Textform, ein Jahr Frist zum Ende des Geschäftsjahres (Satzung § 6 Abs. 1, Entwurf). Das Geschäftsguthaben wird nach § 73 GenG in Euro ausgezahlt: höchstens zum Nennwert, ohne Wertsteigerung, bei Verlusten weniger (§ 6 Abs. 4).',
      },
      {
        frage: 'Wer bekommt Wohnraum der Genossenschaft?',
        antwort:
          'Sobald es eigene Häuser gibt, vergibt die Zelle Wohnraum offen nach Dringlichkeit, in fünf Stufen:',
        liste: [
          'Akute Not, etwa Wohnungslosigkeit, eine Kündigung oder häusliche Gewalt',
          'Familien mit Kindern',
          'Besondere Bedürfnisse: chronische gesundheitliche Einschränkung, Behinderung, pflegende Angehörige',
          'Zugehörigkeit: Dauer der Mitgliedschaft, Aufbaustunden zählen mit',
          'Allgemeine Warteliste',
        ],
        nachsatz: 'Die Miete ist eine Kostenmiete ohne Gewinn. Das genaue Verfahren beschließt die Generalversammlung.',
      },
      {
        frage: 'Ist das Kommunismus? Oder ein Investment?',
        antwort:
          'Weder noch. Kommunismus heißt Zwang von oben; BtMM beruht auf Freiwilligkeit von unten. Niemand wird enteignet, niemand muss teilen, und wer geht, geht frei. Ein Investment ist es auch nicht: Anteile bringen keine Rendite und lassen sich nicht handeln, und das Gemeinschaftseigentum bleibt dem Markt dauerhaft entzogen.',
      },
    ],
  },
]

export const EHRLICH_GESAGT = [
  'BtMM ist noch nicht gegründet. Eine Mitgliedschaft ist derzeit nicht möglich.',
  'Der Anfang kostet Zeit. Für die ersten drei ist der Zeitwohlstand zuerst negativ, rund minus 15 Stunden im Monat; nach der Rechnung ist die Zeit im ersten Betriebsjahr zurück.',
  'Der erste Betrieb trägt realistisch nur knapp mehr als den Mindestlohn. Im schlechten Fall bleibt der Lohn lange bei rund 15 €.',
  'Mit rund 55 statt 98 Arbeitsstunden im Monat denselben Lebensstandard zu haben, ist ein Fernziel. Es gilt erst im voll ausgebauten System, mit eigenen Häusern zur Kostenmiete.',
  'Wir versprechen keine Rendite und machen keine Zusagen zu Coins, Bonus oder Rente.',
  'Offen sind noch Rechtsfragen, etwa die Haftung am Anfang, die Coin-Rücklage und Steuern. Das klären Prüfungsverband, Steuer- und Rechtsberatung.',
]

/** Fließtext einer Antwort, z. B. für das FAQPage-JSON-LD */
export function antwortText(f: KernFrage): string {
  return [f.antwort, ...(f.liste ?? []).map((l, i) => `${i + 1}. ${l}`), f.nachsatz].filter(Boolean).join(' ')
}
