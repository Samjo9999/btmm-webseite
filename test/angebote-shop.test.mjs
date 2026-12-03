// /angebote: BtMM-Shop mit aufklappbarem Sortiment, ehrlicher Status, alle 11 Sprachen.
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const page = path.join(root, 'app/[locale]/(seiten)/angebote/page.tsx')
const komponente = path.join(root, 'components/BtmmShopKarte.tsx')
const deAngebote = path.join(root, 'messages/de/angebote.json')

const EMOJI_RE =
  /[\u{2300}-\u{23FF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{1F000}-\u{1FAFF}\u{E0020}-\u{E007F}]/gu

const SHOP_KEYS = [
  'titel',
  'status',
  'beschreibung',
  'sortimentToggle',
  'startTitel',
  'startText',
  'ausbauTitel',
  'ausbauText',
  'cta',
  'ctaHinweis',
]

const VERBOTEN_SHOP = [
  'myshopify.com',
  'xgmcfy-rv',
  'Jetzt kaufen',
  'Buy now',
  'Lieferzeit',
  'delivery time',
]

function angeboteJsonDateien() {
  return fs
    .readdirSync(path.join(root, 'messages'), { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => path.join(root, 'messages', e.name, 'angebote.json'))
    .filter((p) => fs.existsSync(p))
}

function baum(obj, prefix = '') {
  return Object.entries(obj).flatMap(([k, v]) => {
    const p = prefix ? `${prefix}.${k}` : k
    return typeof v === 'object' && v !== null ? [p, ...baum(v, p)] : [p]
  })
}

function shopText(obj) {
  return SHOP_KEYS.map((k) => obj.shop[k]).join('\n')
}

test('genau 11 Locale-Dateien messages/*/angebote.json existieren', () => {
  assert.equal(angeboteJsonDateien().length, 11, 'genau 11 Sprachen')
})

test('messages/de/angebote.json beschreibt den Shop ehrlich und vollständig', () => {
  const de = JSON.parse(fs.readFileSync(deAngebote, 'utf8'))
  assert.equal(de.shop.titel, 'BtMM-Shop')
  assert.equal(de.shop.status, 'Im Aufbau')
  assert.match(de.shop.beschreibung, /aufgebaut/)
  assert.match(de.shop.beschreibung, /kein öffentlicher Verkauf|nicht statt/i)
  assert.match(de.shop.sortimentToggle, /Sortiment/)
  assert.match(de.shop.startTitel, /Bio-T-Shirts/)
  assert.match(de.shop.startTitel, /Print-on-Demand/)
  assert.match(de.shop.startText, /Stanley\/Stella/)
  assert.match(de.shop.startText, /Erwachsene/)
  assert.match(de.shop.startText, /Kinder/)
  assert.match(de.shop.startText, /We Are All One Family/)
  assert.match(de.shop.startText, /Lotus/)
  assert.match(de.shop.startText, /Uni-Bio-Shirts/)
  assert.match(de.shop.ausbauTitel, /Öko-Alltagssortiment/)
  assert.match(de.shop.ausbauText, /Sonett/)
  assert.match(de.shop.ausbauText, /Naturkosmetik/)
  assert.match(de.shop.ausbauText, /Deos/)
  assert.match(de.shop.ausbauText, /Naturzahnbürsten/)
  assert.match(de.shop.ausbauText, /Öko-Klebeband/)
  assert.match(de.shop.ausbauText, /Stifte/)
  assert.match(de.shop.cta, /Mitmachen/)
  assert.match(de.shop.ctaHinweis, /Mitmachen/)
})

test('alle messages/*/angebote.json haben dieselbe Schlüsselstruktur wie de', () => {
  const de = JSON.parse(fs.readFileSync(deAngebote, 'utf8'))
  const soll = baum(de)
  const abweichungen = []
  for (const f of angeboteJsonDateien()) {
    const ist = baum(JSON.parse(fs.readFileSync(f, 'utf8')))
    const rel = path.relative(root, f)
    const fehlt = soll.filter((k) => !ist.includes(k))
    const extra = ist.filter((k) => !soll.includes(k))
    if (fehlt.length || extra.length) {
      abweichungen.push(`${rel}: fehlt=${fehlt.join(',') || '–'} extra=${extra.join(',') || '–'}`)
    }
  }
  assert.deepEqual(abweichungen, [])
})

test('alle Shop-Texte enthalten Pflichtbegriffe, keine leeren Werte', () => {
  const abweichungen = []
  for (const f of angeboteJsonDateien()) {
    const obj = JSON.parse(fs.readFileSync(f, 'utf8'))
    const rel = path.relative(root, f)
    for (const k of SHOP_KEYS) {
      const v = obj.shop?.[k]
      if (typeof v !== 'string' || !v.trim()) abweichungen.push(`${rel}: leerer Key shop.${k}`)
    }
    const text = shopText(obj)
    if (!text.includes('Stanley/Stella')) abweichungen.push(`${rel}: Stanley/Stella fehlt`)
    if (!text.includes('We Are All One Family')) abweichungen.push(`${rel}: Motivtitel fehlt`)
    if (!text.includes('Sonett')) abweichungen.push(`${rel}: Sonett fehlt`)
  }
  assert.deepEqual(abweichungen, [])
})

test('Shop-Texte, Komponente und Seite ohne verbotene Links, Preise, Lieferzeiten, Neu-Labels und Emojis', () => {
  const dateien = [page, komponente, ...angeboteJsonDateien()]
  const treffer = []
  for (const f of dateien) {
    const s = fs.readFileSync(f, 'utf8')
    const rel = path.relative(root, f)
    for (const wort of VERBOTEN_SHOP) {
      if (s.toLowerCase().includes(wort.toLowerCase())) treffer.push(`${rel}: ${wort}`)
    }
    const emojis = s.match(EMOJI_RE)
    if (emojis) treffer.push(`${rel}: Emoji ${[...new Set(emojis)].join(' ')}`)
    if (/"Neu"/.test(s) || /'Neu'/.test(s)) treffer.push(`${rel}: Neu-Label`)
  }
  assert.deepEqual(treffer, [])
})

test('Shop-Keys versprechen keine Preise', () => {
  const treffer = []
  for (const f of angeboteJsonDateien()) {
    const text = shopText(JSON.parse(fs.readFileSync(f, 'utf8')))
    const rel = path.relative(root, f)
    if (/€|EUR|\bUSD\b|\bPreis\b|\bprice\b|\bprices\b/i.test(text)) {
      treffer.push(`${rel}: Preisangabe`)
    }
  }
  assert.deepEqual(treffer, [])
})

test('Seite bindet die Shop-Karte ein; Komponente hat Accordion, Mitmachen-Link und keine Shopify-Domain', () => {
  const seite = fs.readFileSync(page, 'utf8')
  assert.match(seite, /BtmmShopKarte/)
  assert.doesNotMatch(seite, /console\./)

  const s = fs.readFileSync(komponente, 'utf8')
  assert.match(s, /<details/)
  assert.match(s, /<summary/)
  assert.match(s, /ShoppingBag/)
  assert.match(s, /ChevronDown/)
  assert.match(s, /aria-hidden="true"/)
  assert.match(s, /href="\/mitmachen"/)
  assert.match(s, /shop\.status/)
  assert.match(s, /shop\.startText/)
  assert.match(s, /shop\.ausbauText/)
  assert.doesNotMatch(s, /myshopify\.com/)
  assert.doesNotMatch(s, /Jetzt kaufen/)
  assert.doesNotMatch(s, /console\./)
})

test('kein myshopify.com-Link im angebote-relevanten Quellcode', () => {
  const treffer = []
  const kandidaten = [
    page,
    komponente,
    path.join(root, 'components/AngeboteAccordion.tsx'),
    path.join(root, 'components/AngeboteSuche.tsx'),
    ...angeboteJsonDateien(),
  ]
  for (const f of kandidaten) {
    const s = fs.readFileSync(f, 'utf8')
    if (/myshopify\.com/i.test(s)) treffer.push(path.relative(root, f))
  }
  assert.deepEqual(treffer, [])
})
