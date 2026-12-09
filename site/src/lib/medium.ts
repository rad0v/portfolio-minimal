import fs from 'node:fs'
import path from 'node:path'
import { XMLParser } from 'fast-xml-parser'
import { MEDIUM_FEED } from '../data/me'

export type Article = {
  title: string
  description: string
  date: string // YYYY-MM
  category: string
  url: string
}

const FALLBACK = path.resolve('src/data/articles.fallback.json')

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', hellip: '…', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', mdash: '—', ndash: '–' }
const decode = (s: string) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m)

function firstParagraph(html: string): string {
  for (const m of html.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)) {
    const text = decode(m[1].replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim()
    if (text.length >= 30) return text
  }
  return ''
}

function truncate(s: string, max = 140): string {
  if (s.length <= max) return s
  const cut = s.slice(0, max).replace(/\s+\S*$/, '')
  return cut.replace(/[.,;:!?\-–—]+$/, '') + '…'
}

const LABELS: [RegExp, string][] = [
  [/ai-security|llm|prompt-injection/, 'AI Security'],
  [/tryhackme|hackthebox|ctf|walkthrough/, 'CTF / Writeup'],
  [/cyber|security|hacking|infosec/, 'Security'],
  [/machine-learning|artificial-intelligence|^ai$|deep-learning/, 'AI'],
  [/programming|software|engineering|web-?dev/, 'Engineering'],
]
function labelFor(tags: string[]): string {
  for (const [re, label] of LABELS) if (tags.some((t) => re.test(t))) return label
  const t = tags[0]
  return t ? t.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ') : 'Writing'
}

let cache: Promise<Article[]> | undefined

async function load(): Promise<Article[]> {
  try {
    const res = await fetch(MEDIUM_FEED, { headers: { 'user-agent': 'Mozilla/5.0 (portfolio build)' }, signal: AbortSignal.timeout(15000) })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const xml = await res.text()
    const parsed = new XMLParser({ ignoreAttributes: false, cdataPropName: '__cdata', processEntities: true }).parse(xml)
    const raw = parsed?.rss?.channel?.item
    const items: any[] = Array.isArray(raw) ? raw : raw ? [raw] : []
    const text = (v: any): string => (typeof v === 'string' ? v : (v?.__cdata ?? v?.['#text'] ?? ''))
    const articles: Article[] = items.map((it) => {
      const tags = (Array.isArray(it.category) ? it.category : it.category ? [it.category] : []).map((c: any) => text(c).toLowerCase())
      const d = new Date(text(it.pubDate))
      return {
        title: decode(text(it.title)).trim(),
        description: truncate(firstParagraph(text(it['content:encoded']))),
        date: `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`,
        category: labelFor(tags),
        url: text(it.link).split('?')[0],
      }
    })
    if (!articles.length) throw new Error('empty feed')
    if (!process.env.VERCEL && !process.env.CI) fs.writeFileSync(FALLBACK, JSON.stringify(articles, null, 2) + '\n')
    return articles
  } catch (err) {
    console.warn(`[medium] feed unavailable (${(err as Error).message}); using fallback`)
    try {
      return JSON.parse(fs.readFileSync(FALLBACK, 'utf8'))
    } catch {
      return []
    }
  }
}

export const getArticles = () => (cache ??= load())
