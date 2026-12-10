// Fragenkatalog zum Konzept (Verständnis-, Prüf- und Diskussionsfragen), auf /faq unter der FAQ.
// Vorlage: Samjos Fragenkatalog vom 10.12.2026. Jede Antwort gegen Vollkonzept 07 v22.70.0
// (26.11.2026), Satzung 08 v9.1.4 (Entwurf, 24.11.2026) und Der Keim 29 v1.4.0 geprüft und
// angeglichen. Was nur im Konzept steht, ist als „Konzept, noch nicht in der Satzung“ markiert.
export type KonzeptFrage = {
  frage: string
  antwort: string
  /** Aufzählung nach dem Antworttext (z. B. die drei Preise) */
  liste?: string[]
  /** Satz nach der Aufzählung */
  nachsatz?: string
}

export type KonzeptThema = {
  id: string
  titel: string
  fragen: KonzeptFrage[]
  /** Pfad ohne Locale, z. B. '/konzept/wirtschaft' */
  mehr: { pfad: string; text: string }
}

export const KONZEPT_FRAGEN_INTRO =
  'Für alle, die BtMM genauer verstehen, prüfen oder anderen vorstellen wollen: Fragen zu den Bausteinen des Modells, jeweils mit Antwort. Grundlage sind das Vollkonzept und der Satzungsentwurf, Stand November 2026. BtMM ist noch nicht gegründet. Vieles hier ist Konzept und steht noch nicht in der Satzung.'

export const KONZEPT_FRAGEN: KonzeptThema[] = [
  {
    id: 'philosophie',
    titel: 'Philosophie und Ziel',
    mehr: { pfad: '/konzept', text: 'Mehr zum Konzept' },
    fragen: [
      {
        frage: 'Was unterscheidet Lebensstandard-Wachstum vom klassischen Wirtschaftswachstum?',
        antwort:
          'BtMM will nicht mehr Umsatz und kein höheres Bruttoinlandsprodukt. Erfolg heißt hier: mehr Zeit, mehr Gesundheit, mehr Bildung, mehr Natur. Die Mitglieder bündeln Einkauf, Räume, Werkzeug und Mobilität. Das senkt die Lebenshaltungskosten. Wer weniger ausgeben muss, muss weniger Stunden für Geld arbeiten.',
      },
      {
        frage: 'Wie ist die Leitzahl „Zeitwohlstand“ definiert?',
        antwort:
          'Der Zeitwohlstand misst die gewonnene freie Zeit je Mitglied und Monat. Er setzt sich zusammen aus der Zeit, die geringere Ausgaben und der Lohn einbringen, plus dem Saldo im Zeit-Tausch, minus den unbezahlten Stunden für die Gemeinschaft (Aufbau, Ämter, Einsätze ohne Bezahlung). Er soll jeden Monat in der App und auf der Webseite stehen, auch wenn er sinkt; je Zelle nur der mittlere Wert (Median), nie Einzelwerte. Für die ersten drei ist er am Anfang negativ, geschätzt rund minus 15 Stunden im Monat. Konzept, noch nicht in der Satzung.',
      },
      {
        frage: 'Woher stammt der Begriff „Sinnmaximierung“?',
        antwort:
          'Von Samuel Waldeck, Mitgründer von Shiftphone. In seinem TEDx-Vortrag fasst er Sinnmaximierung in einem Wort zusammen: Wertschätzung, auf allen Ebenen, für Mensch, Natur und Arbeit. Ein Gegenentwurf zur reinen Gewinnmaximierung.',
      },
    ],
  },
  {
    id: 'arbeit-lohn-preise',
    titel: 'Arbeit, Lohn und Preise',
    mehr: { pfad: '/konzept/wirtschaft', text: 'Mehr zur Wirtschaft' },
    fragen: [
      {
        frage: 'Welcher Grundsatz gilt für die Arbeit in den Gemeinschaftsbetrieben?',
        antwort:
          '„Eine Stunde ist eine Stunde.“ Jede Tätigkeit, ob Kochen, Handwerk, Programmieren oder Unterricht, bekommt denselben Grundlohn je Stunde. Es gibt keinen Sonderlohn für Titel oder Kapital.',
      },
      {
        frage: 'Wie entwickelt sich der Grundlohn?',
        antwort:
          'Er startet beim gesetzlichen Mindestlohn, ab 1. Januar 2027 sind das 14,60 € je Stunde. Im ersten Jahr wird der Mindestlohn gezahlt. Danach folgt der Grundlohn der gemessenen Wertschöpfung, Schritt für Schritt bis zum Ziellohn von 20 € brutto je Stunde in der Kaufkraft vom Januar 2027. Der Ziellohn wächst jedes Jahr mit den Verbraucherpreisen, damit 20 € in zehn Jahren noch dasselbe bedeuten. Der Mindestlohn geht immer vor. Die Fortschreibung des Ziellohns ist Konzept, noch nicht in der Satzung.',
      },
      {
        frage: 'Was besagt das Drei-Preise-System?',
        antwort: 'Nach innen gibt es keinen Gewinnaufschlag. Es gibt drei Preise:',
        liste: [
          'Marktpreis: für Kundinnen und Kunden außerhalb. Daraus entstehen Grundlohn, Bonus, Rücklage und Solidarität.',
          'Selbstkostenpreis: für Mitglieder bei den gemeinsamen Einrichtungen. Er enthält Material, Miete, Geräte und die Arbeit zum Grundlohn, aber keinen Gewinnaufschlag.',
          'Zeit-Tausch: direkt von Mitglied zu Mitglied, Stunde gegen Stunde, Material zum Einkaufspreis.',
        ],
        nachsatz:
          'Die internen Preise sind Konzept, noch nicht in der Satzung. Wer zu welcher Preisliste kauft, ist noch offen.',
      },
      {
        frage: 'Was ist der BtMM-Coin, und was bedeutet Vollreserve?',
        antwort:
          'Ein Coin entspricht einer Stunde, im Betrieb wie im Zeit-Tausch. Er ist eine interne Verrechnungseinheit: kein Geld, keine Kryptowährung, nie in Euro auszahlbar. Coins mit Euro-Wert, etwa Bonus-Coins, sind eine Verbindlichkeit der Genossenschaft. Für sie muss der entsprechende Euro-Betrag als gebundene Rücklage jederzeit bereitliegen (Vollreserve). Das schützt vor Spekulation und Entwertung, und das Einlösen von Coins gefährdet nie die Löhne. Wie die Rücklage rechtlich gegenüber Gläubigern steht, klären Prüfungsverband und Rechtsberatung.',
      },
    ],
  },
  {
    id: 'drei-saeulen',
    titel: 'Die drei Säulen',
    mehr: { pfad: '/konzept/wirtschaft', text: 'Mehr zu den drei Säulen' },
    fragen: [
      {
        frage: 'Welche Aufgabe hat Säule 1, die Nutzengemeinschaft?',
        antwort:
          'Sie bündelt die Nachfrage aller Mitglieder, auch derer, die ihr eigenes Einkommen behalten. So sinken die Kosten bei Einkauf, Mobilität über bestehende Carsharing-Anbieter, Räumen, Werkzeug und Versicherungen.',
      },
      {
        frage: 'Wie unterscheidet sich Säule 2, die Gemeinschaftsbetriebe, von Säule 1?',
        antwort:
          'In Säule 2 sind Mitglieder bei der Genossenschaft angestellt. Sie verkaufen Waren und Dienstleistungen an Kundschaft außerhalb und schaffen damit echte Wertschöpfung. Alle bekommen denselben Grundlohn je Stunde.',
      },
      {
        frage: 'Welche Aufgabe hat Säule 3, das Gemeinschaftseigentum?',
        antwort:
          'Häuser, Land, Werkstätten und Energieanlagen sollen der Genossenschaft gehören. Sie sind dem Markt dauerhaft entzogen und dienen dem Wohnen und als Infrastruktur, zur Kostenmiete ohne Gewinn. Bezahlt wird das aus der Reinvestition der Betriebe und später aus Direktkrediten.',
      },
    ],
  },
  {
    id: 'finanzen-kaskade',
    titel: 'Finanzen und die Verteilungs-Kaskade',
    mehr: { pfad: '/geldfluss', text: 'Geldfluss als Diagramm' },
    fragen: [
      {
        frage: 'Wie wird die Wertschöpfung der Betriebe verteilt?',
        antwort:
          'In einer Kaskade. Zuerst gehen 10 % der Wertschöpfung als Mindest-Rücklage in die Reinvestition und 5 % als Mindest-Sozialanteil in den Sozial- und Öko-Anteil. Aus dem Rest wird der gleiche Grundlohn gezahlt. Was dann bleibt, ist der Überschuss. Er wird in drei Anteile geteilt: Bonus-Coins, Reinvestition sowie Sozial und Öko. Der Grundlohn kommt jeden Monat; den Rest verteilt die Genossenschaft einmal im Jahr, nach dem Jahresabschluss.',
      },
      {
        frage: 'Was ist der Unterschied zwischen Aufbau-Korridor und Reife-Korridor?',
        antwort:
          'Die Korridore legen fest, wie der Überschuss geteilt wird. Im Aufbau-Korridor geht der größte Teil, 40 bis 60 %, in die Reinvestition, damit Eigenkapital für Häuser, Werkstätten und Geräte entsteht; Bonus sowie Sozial und Öko bekommen je 20 bis 30 %. Im Reife-Korridor ist der Regelfall ein Drittel je Anteil. Den genauen Punkt im Korridor beschließt die Generalversammlung jedes Jahr neu. Der Reife-Korridor gilt erst, wenn der Grundlohn drei Jahre am Stück das Ziel von 20 € erreicht hat und mindestens 20 Mitglieder da sind.',
      },
      {
        frage: 'Was ist die „Ratsche“?',
        antwort:
          'Eine Sperre nach unten. Hat der Grundlohn sechs Halbjahre in Folge, also drei Jahre, das Ziel von 20 € erreicht und hat die Genossenschaft mindestens 20 Mitglieder, sinkt er nicht mehr unter diesen Wert. Wird es in einem Halbjahr knapp, sinkt zuerst der Bonus; dann trägt die Rücklage die Lücke, bis zu einer Grenze, die die Generalversammlung festlegt. Konzept, noch nicht in der Satzung.',
      },
    ],
  },
  {
    id: 'einstieg-wachstum',
    titel: 'Einstieg und Wachstum',
    mehr: { pfad: '/gruendung', text: 'Mehr zur Gründung' },
    fragen: [
      {
        frage: 'Wie startet ein Keim ohne Rechtsform?',
        antwort:
          'Ein Mitglied meldet ein Kleingewerbe an. Darüber kauft die Gruppe, schon ab zwei oder drei Menschen, gemeinsam ein, etwa direkt beim Bio-Großhandel. Fähigkeiten tauschen die Mitglieder auf einer Strichliste, Stunde gegen Stunde. Ohne die festen Kosten einer Genossenschaft bleiben drei Menschen so rund 240 € im Monat mehr (Rechnung, keine Zusage). Für das Startkapital werden in dieser Phase nur Zusagen gesammelt, kein Geld.',
      },
      {
        frage: 'Was sichern das Gründungs-Barometer und der Hüllen-Test ab?',
        antwort:
          'Beide prüfen vor der Gründung der eG, ob sie trägt. Das Gründungs-Barometer zeigt für jeden Keim offen, was bis zur Gründung fehlt: Menschen vor Ort (Ziel drei), Aufbaustunden und Geld für den Anfang. Zusagen zählen nur zur Hälfte, weil nicht jede eingelöst wird. Der Hüllen-Test prüft, ob der Plan des ersten Betriebs die laufenden Pflichtkosten der Genossenschaft trägt, etwa Prüfungsverband, Versicherungen und Steuerberatung, auch wenn 10 % weniger Aufträge kommen.',
      },
      {
        frage: 'Was bedeutet „Knospung“?',
        antwort:
          'Wächst eine Zelle über 20 wirtschaftlich aktive Mitglieder, wird sie eingeladen, sich in zwei eigenständige Zellen zu teilen. Das ist keine Pflicht. Beschlossen wird es mit 70 % der Zelle, und niemand wird zugeteilt. So bleiben die Wege kurz, und niemand wird anonym. Coins bleiben bei den Menschen, die sie verdient haben.',
      },
    ],
  },
  {
    id: 'mitgliedschaft-werte',
    titel: 'Mitgliedschaft, Soziales und Werte',
    mehr: { pfad: '/mitmachen', text: 'Mehr zum Mitmachen' },
    fragen: [
      {
        frage: 'Welche Wege gibt es, und wie machen Selbstständige mit?',
        antwort:
          'Es gibt Unterstützer, Nutzungsmitglieder und Betriebsmitglieder. Unterstützer helfen mit Zeit, Können oder Geld, ohne Geschäftsanteil; sie sind keine Mitglieder der eG. Nutzungsmitglieder übernehmen einen Geschäftsanteil, behalten ihr eigenes Einkommen und nutzen die gemeinsamen Einrichtungen zum Selbstkostenpreis. Betriebsmitglieder sind in einem Gemeinschaftsbetrieb angestellt. Selbstständige bleiben eigenständig, mit eigener Kundschaft und eigenen Preisen. Sie können Dienste der Genossenschaft nutzen und geben den Gewinn, der über die gleiche Stunde hinausgeht, als Gemeinschaftsbeitrag in den Lebensstandard-Fonds ihrer Zelle. Die gleiche Stunde heißt: dasselbe Netto je Stunde wie ein Betriebsmitglied. Konzept, noch nicht in der Satzung; die steuerliche Seite klärt die Steuerberatung.',
      },
      {
        frage: 'Nach welchen Kriterien wird Wohnraum der Genossenschaft vergeben?',
        antwort:
          'Sobald die Genossenschaft eigene Häuser hat oder langfristig anmietet, nach einem offenen Dringlichkeitssystem in fünf Stufen:',
        liste: [
          'Akute Not, etwa Wohnungslosigkeit, eine erhaltene Kündigung oder häusliche Gewalt',
          'Familien mit Kindern',
          'Besondere Bedürfnisse: chronische gesundheitliche Einschränkung, Behinderung, pflegende Angehörige',
          'Zugehörigkeit: Dauer der Mitgliedschaft, Aufbaustunden zählen mit',
          'Allgemeine Warteliste',
        ],
        nachsatz:
          'Die Miete ist eine Kostenmiete ohne Gewinn. Das genaue Verfahren beschließt die Generalversammlung.',
      },
      {
        frage: 'Wie grenzt sich BtMM vom Kommunismus und von Investment-Modellen ab?',
        antwort:
          'BtMM beruht auf Freiwilligkeit von unten: keine Enteignung, kein Zwang, und wer geht, geht frei. Geschäftsanteile bringen keine Spekulationsrendite und lassen sich nicht handeln. Beim Austritt wird das Geschäftsguthaben nach § 73 GenG in Euro ausgezahlt, höchstens zum Nennwert und ohne Anteil an Wertsteigerungen; bei Verlusten kann es weniger sein (Satzung § 6 Abs. 4, Entwurf). Das Gemeinschaftseigentum bleibt dem Markt dauerhaft entzogen.',
      },
    ],
  },
]

/** Fließtext einer Antwort, z. B. für das FAQPage-JSON-LD */
export function antwortText(f: KonzeptFrage): string {
  return [f.antwort, ...(f.liste ?? []).map((l, i) => `${i + 1}. ${l}`), f.nachsatz].filter(Boolean).join(' ')
}
