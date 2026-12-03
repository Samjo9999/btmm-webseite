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
  const hero = start.slice(start.indexOf('1. HERO'), start.indexOf('Sinnmaximierung: was wir damit meinen'))
  assert.match(hero, /Genossenschaft im Aufbau/)
  assert.match(hero, /<h1[^>]*>[\s\S]*?Wirtschaften auf Augenhöhe[\s\S]*?<\/h1>/)
  assert.match(hero, /t\('hero\.slogan'\)/)
  assert.match(hero, /Wir teilen Einkauf, Auto, Raum und Werkzeug/)
  assert.match(hero, /Für alle, die/)
  assert.match(hero, /Start in Freiburg, Ziel weltweit/)
  assert.doesNotMatch(hero, /Genossenschaft in Freiburg/)
})

test('Infinity Loop steht direkt unter dem Hero', () => {
  const hero = start.indexOf('1. HERO'), loop = start.indexOf('INFINITY LOOP'), sinn = start.indexOf('Sinnmaximierung: was wir damit meinen')
  assert.ok(hero < loop && loop < sinn)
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
