import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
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
  assert.match(hero, /Teilen, was allein teuer ist\./)
  assert.match(hero, /Wir teilen Einkauf, Auto, Raum und Werkzeug/)
  assert.match(hero, /Für alle, die/)
  assert.match(hero, /Start in Freiburg, Ziel weltweit/)
  assert.doesNotMatch(hero, /Genossenschaft in Freiburg/)
})

test('Infinity Loop steht direkt unter dem Hero', () => {
  const hero = start.indexOf('1. HERO'), loop = start.indexOf('INFINITY LOOP'), sinn = start.indexOf('Sinnmaximierung: was wir damit meinen')
  assert.ok(hero < loop && loop < sinn)
})
