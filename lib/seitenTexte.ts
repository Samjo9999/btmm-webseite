// Übersetzte Kurztitel und Beschreibungen der Register-Seiten (lib/seiten.ts) für Karten und „Weiterlesen“.
// Quelle: messages/<locale>/common.json → seiten.<Schlüssel>. Synchron nutzbar (auch in Bausteinen,
// die von Client-Komponenten importiert werden). Fehlt ein Text, gilt der deutsche Register-Text.
import { SEITEN, type SeitenSchluessel } from '@/lib/seiten'
import de from '@/messages/de/common.json'
import en from '@/messages/en/common.json'
import fr from '@/messages/fr/common.json'
import es from '@/messages/es/common.json'
import pt from '@/messages/pt/common.json'
import ru from '@/messages/ru/common.json'
import zh from '@/messages/zh/common.json'
import ja from '@/messages/ja/common.json'
import hi from '@/messages/hi/common.json'
import bn from '@/messages/bn/common.json'
import ar from '@/messages/ar/common.json'

type Common = {
  seiten?: Record<string, { kurz?: string; beschreibung?: string }>
  ui?: { weiterlesen?: string }
  lernvideo?: Record<string, string>
}
const ALLE: Record<string, Common> = { de, en, fr, es, pt, ru, zh, ja, hi, bn, ar }

export function seiteText(locale: string, s: SeitenSchluessel): { kurz: string; beschreibung: string } {
  const t = (ALLE[locale] ?? ALLE.de).seiten?.[s]
  return { kurz: t?.kurz ?? SEITEN[s].kurz, beschreibung: t?.beschreibung ?? SEITEN[s].beschreibung }
}

/** Texte des Lernvideo-Blocks (common.json → lernvideo), Platzhalter {nr} und {n} werden ersetzt. */
export function lernvideoText(locale: string, k: string, werte: Record<string, string | number> = {}): string {
  const roh = (ALLE[locale] ?? ALLE.de).lernvideo?.[k] ?? ALLE.de.lernvideo?.[k] ?? ''
  return roh.replace(/\{(\w+)\}/g, (_, n) => String(werte[n] ?? ''))
}

export function weiterlesenText(locale: string): string {
  return (ALLE[locale] ?? ALLE.de).ui?.weiterlesen ?? 'Weiterlesen'
}
