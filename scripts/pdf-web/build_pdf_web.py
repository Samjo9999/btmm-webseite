#!/usr/bin/env python3
"""Download-PDFs (public/pdf/) aus den Webfassungen (content/dokumente-web/*.md).

Layout wie die Webfassungs-PDFs aus 992d76c: kein Deckblatt, Kopfzeile
"Back to Meaning Maximization" | "<Titel> · Version X", Fußzeile "Stand <Stand> – Seite N von M",
Liberation Serif, Lila #B058B3 / Hell-Lila #E8D9EF.
Der Text kommt 1:1 aus der MD-Datei; Titel, Version und Stand aus dem Kopf
("# Titel" + "**Dokument NN · Version X · Stand D**"), wie lib/dokumente-web.mjs.

Aufruf (aus dem Repo-Wurzelordner):
  python3 -m venv /tmp/pdfvenv && /tmp/pdfvenv/bin/pip install weasyprint==70.0 markdown
  /tmp/pdfvenv/bin/python scripts/pdf-web/build_pdf_web.py [slug ...]
Ohne Slugs werden alle Dokumente gebaut. Ausgabe: public/pdf/<slug>.pdf
"""
import html, pathlib, re, sys
import markdown
from weasyprint import HTML

ROOT = pathlib.Path(__file__).resolve().parents[2]
SRC = ROOT / "content" / "dokumente-web"
OUT = ROOT / "public" / "pdf"
LILA, HELL = "#B058B3", "#E8D9EF"

KOPF_RX = re.compile(r"\*\*Dokument\s+(\S+)\s+·\s+Version\s+(\S+)\s+·\s+Stand\s+([^*]+?)\*\*")
# Gleicher Schutz wie test/dokumente-web.test.mjs: nichts Privates, nichts Internes im PDF.
MAIL_RX = re.compile(r"(?<![\w.+@:/-])([\w.+-]+@[\w-]+(?:\.[\w-]+)+)(?![^<]*>)")
VERBOTEN = re.compile(r"(?i:j\.s\.gartzke|office\.gartzke)|AENDERUNGEN|INTERN\b")


def css(titel, version, stand):
    rechts = f"{titel} · Version {version}".replace('"', '\\"')
    unten = f"Stand {stand} – Seite ".replace('"', '\\"')
    return f"""
@page {{ size: A4; margin: 24mm 20mm 22mm 20mm;
  @top-left {{ content: "Back to Meaning Maximization"; font: 8pt 'Liberation Serif'; color: {LILA}; }}
  @top-right {{ content: "{rechts}"; font: 8pt 'Liberation Serif'; color: {LILA}; }}
  @bottom-center {{ content: "{unten}" counter(page) " von " counter(pages); font: 7.5pt 'Liberation Serif'; color: #666; }} }}
html {{ font-family: 'Liberation Serif', 'DejaVu Serif', serif; font-size: 10pt; line-height: 1.45; color: #111; }}
h1, h2, h3, h4 {{ color: {LILA}; line-height: 1.2; page-break-after: avoid; }}
h1 {{ font-size: 17pt; margin: 6mm 0 3mm; bookmark-level: 1 }}
h2 {{ font-size: 13pt; margin: 5mm 0 2mm; bookmark-level: 2 }}
h3 {{ font-size: 11.5pt; margin: 4mm 0 1.5mm; bookmark-level: 3; color: #7a3a7d }}
h4 {{ font-size: 10.5pt; bookmark-level: 4; color: #7a3a7d }}
p {{ margin: 0 0 2.4mm; text-align: justify; hyphens: auto; }}
ul, ol {{ margin: 0 0 2.4mm; padding-left: 6mm }}
li {{ margin: 0.6mm 0 }}
table {{ border-collapse: collapse; width: 100%; margin: 2mm 0 4mm; font-size: 8.8pt; page-break-inside: auto }}
th {{ background: {LILA}; color: #fff; text-align: left; padding: 1.4mm 2mm; font-weight: bold }}
td {{ padding: 1.2mm 2mm; border-bottom: .5pt solid {HELL}; vertical-align: top; hyphens: auto }}
tr {{ page-break-inside: avoid }}
code, pre {{ font-family: 'Liberation Mono', monospace; font-size: 8.5pt }}
pre {{ background: #f6f2f7; padding: 2mm; white-space: pre-wrap }}
blockquote {{ background: {HELL}; border-left: 2.2pt solid {LILA}; margin: 3mm 0; padding: 3mm 4mm; color: #222 }}
blockquote p:last-child {{ margin-bottom: 0 }}
a {{ color: {LILA}; text-decoration: none; hyphens: none }}
.mail {{ hyphens: none; white-space: nowrap }}
hr {{ border: none; border-top: 1pt solid #555; margin: 4mm 0 }}
img {{ max-width: 100% }}
"""


LISTE_RX = re.compile(r"^\s{0,3}([-*+]|\d+[.)])\s+")
TRENN_RX = re.compile(r"^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?\s*$")


def gfm_absaetze(md):
    """Python-Markdown braucht vor Tabellen und Listen eine Leerzeile, GFM (Webseite) nicht.
    Fügt sie ein, damit das PDF wie die Webfassung aussieht. Der Text bleibt gleich."""
    zeilen, out = md.split("\n"), []
    for i, z in enumerate(zeilen):
        vor = out[-1] if out else ""
        tabelle = z.lstrip().startswith("|") and i + 1 < len(zeilen) and TRENN_RX.match(zeilen[i + 1].strip())
        liste = LISTE_RX.match(z) and not z.startswith((" ", "\t"))
        if vor.strip() and (tabelle and not vor.lstrip().startswith("|")
                            or liste and not LISTE_RX.match(vor) and not vor.startswith((" ", "\t", ">"))):
            out.append("")
        out.append(z)
    return "\n".join(out)


def build(slug):
    md_path = SRC / f"{slug}.md"
    md = md_path.read_text(encoding="utf-8")
    titel = re.search(r"^#\s+(.+)$", md, re.M).group(1).strip()
    k = KOPF_RX.search(md)
    if not k:
        sys.exit(f"{slug}: Kopfzeile Dokument/Version/Stand fehlt")
    _, version, stand = k.groups()
    if VERBOTEN.search(md):
        sys.exit(f"{slug}: private oder interne Angabe in der Quelle")
    body = markdown.markdown(gfm_absaetze(md), extensions=["tables", "fenced_code", "sane_lists", "attr_list"])
    # Zahl und Euro-Zeichen nicht trennen (schmale Tabellenspalten)
    body = re.sub(r"(\d) (€|%)", "\\1\u00a0\\2", body)
    # Mailadressen nie trennen (sonst "of-fice.btmm@gmail.com" am Zeilenende); nur im Text, nicht in Tag-Attributen
    body = MAIL_RX.sub(r'<span class="mail">\1</span>', body)
    # Lokal fehlende Bilder nicht als kaputte Links drucken
    def img(m):
        p = (md_path.parent / m.group(1)).resolve()
        return m.group(0).replace(m.group(1), p.as_uri()) if p.exists() else ""
    body = re.sub(r'<img[^>]*src="([^"]+)"[^>]*/?>', img, body)
    doc = (f'<html lang="de"><head><meta charset="utf-8"><title>{html.escape(titel)}</title>'
           f'<meta name="author" content="Back to Meaning Maximization"><style>{css(titel, version, stand)}</style></head>'
           f'<body>{body}</body></html>')
    out = OUT / f"{slug}.pdf"
    HTML(string=doc, base_url=str(md_path.parent)).write_pdf(out)
    return out, version, stand


if __name__ == "__main__":
    slugs = sys.argv[1:] or sorted(p.stem for p in SRC.glob("*.md"))
    for s in slugs:
        o, v, st = build(s)
        print(f"{o.name}\tv{v}\tStand {st}\t{o.stat().st_size // 1024} KB")
