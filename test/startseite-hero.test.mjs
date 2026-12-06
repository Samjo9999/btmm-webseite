import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const root = join(import.meta.dirname, '..')
const start = readFileSync(join(root, 'app/[locale]/(seiten)/page.tsx'), 'utf8')

test('Startseite zuerst: keine Umleitung durch die KI-Tür', () => {
  assert.doesNotMatch(start, /TuerWeiche/)
  assert.equal(existsSync(join(root, 'components/btmm/TuerWeiche.tsx')), false)
  assert.doesNotMatch(start, /location\.replace\('\/tuer/)
})

test('Hero beantwortet: Was ist das? Für wen ist das?', () => {
  // Texte stehen in messages/<locale>/home.json (start.*), damit alle 11 Sprachen sie übersetzt zeigen.
  const hero = start.slice(start.indexOf('1. HERO'), start.indexOf('INFINITY LOOP'))
  assert.match(hero, /t\('start\.dach'\)/)
  assert.match(hero, /<h1[^>]*>[\s\S]*?t\('start\.h1'\)[\s\S]*?<\/h1>/)
  assert.match(hero, /t\('hero\.slogan'\)/)
  assert.match(hero, /t\('start\.satz'\)/)
  assert.match(hero, /t\('start\.fuerwen'\)/)
  const de = JSON.parse(readFileSync(join(root, 'messages/de/home.json'), 'utf8')).start
  assert.equal(de.dach, 'Genossenschaft im Aufbau')
  assert.equal(de.h1, 'Wirtschaften auf Augenhöhe')
  assert.match(de.satz, /^Wir teilen Miete und Räume, Einkauf, Auto und Werkzeug/)
  assert.match(de.fuerwen, /^Für alle, die/)
  assert.match(de.fuerwen, /Start in Freiburg, Ziel weltweit/)
  for (const v of Object.values(de)) assert.doesNotMatch(String(v), /Genossenschaft in Freiburg/)
  // keine hart codierten deutschen Sätze mehr im Hero
  assert.doesNotMatch(hero, /Wirtschaften auf Augenhöhe|Genossenschaft im Aufbau|Wir teilen Einkauf/)
})

test('Startseiten-Texte (start.*, dokumentenstand.*) gibt es in allen 11 Sprachen mit gleichen Schlüsseln', () => {
  const locs = ['de', 'en', 'fr', 'es', 'pt', 'ru', 'zh', 'ja', 'hi', 'bn', 'ar']
  const de = JSON.parse(readFileSync(join(root, 'messages/de/home.json'), 'utf8'))
  for (const loc of locs) {
    const j = JSON.parse(readFileSync(join(root, 'messages', loc, 'home.json'), 'utf8'))
    for (const ns of ['start', 'dokumentenstand']) {
      assert.deepEqual(Object.keys(j[ns]).sort(), Object.keys(de[ns]).sort(), `${loc}: ${ns}`)
      if (loc !== 'de') assert.notEqual(j[ns].h1 ?? j[ns].titel, de[ns].h1 ?? de[ns].titel, `${loc}: ${ns} noch deutsch`)
    }
  }
})

test('common.json und home.json: gleiche Schlüssel in allen 11 Sprachen; Kopf, Fuß und Bild-Knopf übersetzt', () => {
  const locs = ['de', 'en', 'fr', 'es', 'pt', 'ru', 'zh', 'ja', 'hi', 'bn', 'ar']
  const keys = (o, p = '') => Object.entries(o).flatMap(([k, v]) => (v && typeof v === 'object' && !Array.isArray(v) ? keys(v, `${p}${k}.`) : [`${p}${k}`]))
  for (const ns of ['common', 'home']) {
    const de = keys(JSON.parse(readFileSync(join(root, 'messages/de', `${ns}.json`), 'utf8'))).sort()
    for (const loc of locs) {
      const k = keys(JSON.parse(readFileSync(join(root, 'messages', loc, `${ns}.json`), 'utf8'))).sort()
      assert.deepEqual(k, de, `${loc}/${ns}.json`)
    }
  }
  const header = readFileSync(join(root, 'components/Header.tsx'), 'utf8')
  assert.match(header, /href: '\/wissen', label: t\('nav\.wissen'\)/)
  assert.doesNotMatch(header, /aria-label="[^"]*[äöüÄÖÜß]/)
  for (const f of ['components/Footer.tsx', 'components/HeroImageLightbox.tsx']) {
    const src = readFileSync(join(root, f), 'utf8')
    assert.doesNotMatch(src, /label: '[^']+'|Bild ansehen|Buchungsbedingungen\s*<|locale === 'de' \?/, f)
  }
})

test('Infinity Loop steht direkt unter dem Hero', () => {
  const hero = start.indexOf('1. HERO'), loop = start.indexOf('INFINITY LOOP'), video = start.indexOf('LernVideoBlock nr={1}')
  assert.ok(hero < loop && loop < video)
})

test('neuer Slogan in allen 11 Sprachen; alter Slogan nicht mehr in messages, app und lib', () => {
  const deHome = readFileSync(join(root, 'messages/de/home.json'), 'utf8')
  assert.match(deHome, /Eine Wirtschaft, in der Sinn mehr zählt als Gewinn\. Start in Freiburg, Ziel weltweit\./)

  const slogans = {
    de: 'Eine Wirtschaft, in der Sinn mehr zählt als Gewinn. Start in Freiburg, Ziel weltweit.',
    en: 'An economy where meaning matters more than profit. Starting in Freiburg, aiming worldwide.',
    fr: 'Une économie où le sens compte plus que le profit. Départ à Freiburg, horizon le monde entier.',
    es: 'Una economía en la que el sentido cuenta más que el beneficio. Arranque en Freiburg, meta en el mundo entero.',
    pt: 'Uma economia em que o sentido conta mais do que o lucro. Começo em Freiburg, destino o mundo inteiro.',
    ru: 'Экономика, в которой смысл важнее прибыли. Старт в Freiburg, цель — весь мир.',
    ar: 'اقتصاد يكون فيه المعنى أهم من الربح. البداية في Freiburg، والهدف العالم كله.',
    bn: 'এমন একটি অর্থনীতি যেখানে লাভের চেয়ে অর্থপূর্ণতা বেশি গুরুত্বপূর্ণ। শুরু Freiburg-এ, লক্ষ্য সারা বিশ্ব।',
    hi: 'एक ऐसी अर्थव्यवस्था जहाँ अर्थ लाभ से अधिक मायने रखता है। शुरुआत Freiburg में, लक्ष्य पूरी दुनिया।',
    ja: '利益より意味が重んじられる経済。スタートは Freiburg、目指すのは世界。',
    zh: '一种意义重于利润的经济。始于 Freiburg，面向全世界。',
  }
  for (const loc of Object.keys(slogans)) {
    const j = JSON.parse(readFileSync(join(root, 'messages', loc, 'home.json'), 'utf8'))
    assert.equal(j.hero.slogan, slogans[loc], loc)
    assert.equal(j.meta.titel, slogans[loc], loc)
    assert.ok(String(j.meta.beschreibung).includes(slogans[loc]), `beschreibung ohne Slogan: ${loc}`)
  }

  const treffer = []
  const walk = (dir) => {
    for (const name of readdirSync(dir)) {
      const p = join(dir, name)
      const st = statSync(p)
      if (st.isDirectory()) walk(p)
      else {
        const s = readFileSync(p, 'utf8')
        if (s.includes('Teilen, was allein teuer ist') || s.includes('teilen, was allein teuer ist')) {
          treffer.push(p.slice(root.length + 1))
        }
      }
    }
  }
  for (const folder of ['messages', 'app', 'lib']) walk(join(root, folder))
  assert.deepEqual(treffer, [])
})
