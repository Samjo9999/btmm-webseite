import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const src = readFileSync(join(root, 'components/btmm/HymnePlayer.tsx'), 'utf8')

test('HymnePlayer: Lucide-Icons statt Zeichen, Icons fuer Screenreader versteckt', () => {
  assert.match(src, /import \{ Pause, Play \} from 'lucide-react'/)
  assert.doesNotMatch(src, /[\u275A\u25B6\u23F8\u23EF]/u)
  assert.equal((src.match(/aria-hidden="true"/g) || []).length, 2)
})

test('HymnePlayer: Knopf nennt per aria-label die naechste Aktion (kein zusaetzliches aria-pressed)', () => {
  assert.match(src, /aria-label=\{laeuft \? 'Hymne anhalten' : 'Hymne abspielen'\}/)
  assert.doesNotMatch(src, /aria-pressed/)
})
