# Tür-Weg-Bilder: Herkunft

Stand 27.11.2026. Die früheren KI-Bilder der Tür-Weg-Motive und des Kosten-Kopfbilds sind durch echte Stockfotos ersetzt (Nutzerwunsch 27.11.2026). Die Grafik der Eingangstür (Holztür) bleibt in der bisherigen Fassung, inklusive Logo im Bild (Nutzerkorrektur 27.11.2026).

- Quelle: nur Unsplash (Unsplash-Lizenz). Kein Konto, kein API-Key, kein Geld, keine KI-Bilder, kein Unsplash+.
- Nachweis je Bild (Fotograf, Quelle-URL, Lizenz, Abrufdatum): `data/bildnachweise.json` (einzige Quelle), daraus erzeugt `content/bildnachweise.md` (`node scripts/bildnachweise-md.mjs`). Die Liste steht auch im Impressum unter „Bildnachweise“.
- Dateien: `public/tuer/bilder/weg/<motiv>.jpg|webp` (12 Motive, 1280×720), `public/tuer/bilder/holz/*` (Holztür, KI-Grafik, Logo im Bild). `public/images/kosten-feld.jpg` ist entfallen (Kopfbild der Seite Kosten jetzt KI-Bild `public/images/hero/h08-sparen-teilen`).
- Auf der Weg-Seite steht je Bild „Foto: <Name> / Unsplash“ (`fotoLabel` in `texte.js`, Name aus `FOTO` in `pfad.js`).
- Alt-Texte: deutsch beschreibend (SEO), in allen 11 Sprachen übersetzt (`alt` in `texte.js`), ohne „KI“-Präfix.
- Neues Bild einbauen: Foto auf Unsplash wählen (keine Unsplash+-Fotos, keine Fotos mit Hinweis auf KI-Erzeugung, möglichst mit Kameradaten), zuschneiden, komprimieren, Eintrag in `data/bildnachweise.json` und `FOTO` in `pfad.js` ergänzen, Markdown neu erzeugen. Der Test `test/bildnachweise.test.mjs` prüft, dass jedes Bild einen Eintrag hat.
- Stand 04.12.2026: Die Kopfbilder der Seiten sind 16 KI-Bilder in `public/images/hero/` (webp und jpg, 1600×900), Nachweis in `data/bildnachweise.json` (Abschnitt `ki`, `hero-hNN`), Alt-Texte in `messages/<sprache>/heroBilder.json`, Pfade in `lib/heroBilder.ts`.
