// Counts visits (/api/hit) and shows them on a private page (/stats).
// No IP addresses are stored. A visitor is a code that changes every day and can't be traced back.
import statsPage from './stats.html'
import { isOwner } from './access.js'

const PAGE = /^(welcome|portfolio|apps|blog|xray|(post|download)-[a-z0-9-]{1,60})$/
const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|monitor|facebookexternalhit/i
const MAX_PER_VISITOR = 200 // views a day; stops someone flooding the counter

const nepalDay = (t) => new Date(t + 345 * 60000).toISOString().slice(0, 10)
const text = (v, n) => (typeof v === 'string' ? v.slice(0, n) : '')
const json = (data, status = 200) => Response.json(data, { status, headers: { 'cache-control': 'no-store' } })

let ready
const setup = (db) =>
  (ready ??= db
    .batch([
      db.prepare('CREATE TABLE IF NOT EXISTS views (id INTEGER PRIMARY KEY, t INTEGER NOT NULL, day TEXT NOT NULL, visitor TEXT NOT NULL, page TEXT NOT NULL, country TEXT, region TEXT, city TEXT, device TEXT, source TEXT)'),
      db.prepare('CREATE INDEX IF NOT EXISTS views_day ON views (day, visitor)'),
      db.prepare('CREATE TABLE IF NOT EXISTS salts (day TEXT PRIMARY KEY, salt TEXT NOT NULL)'),
    ])
    .catch((e) => {
      ready = undefined
      throw e
    }))

async function visitorCode(db, day, ip, ua) {
  await db.prepare('INSERT OR IGNORE INTO salts VALUES (?, ?)').bind(day, crypto.randomUUID()).run()
  const { salt } = await db.prepare('SELECT salt FROM salts WHERE day = ?').bind(day).first()
  // Without yesterday's salt, nobody can work out who yesterday's codes were.
  await db.prepare('DELETE FROM salts WHERE day < ?').bind(day).run()
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${salt}|${ip}|${ua}`))
  return [...new Uint8Array(hash).slice(0, 8)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

async function record(request, env, url) {
  const none = new Response(null, { status: 204 })
  const ua = request.headers.get('user-agent') || ''
  if (request.method !== 'POST' || request.headers.get('origin') !== url.origin || !ua || BOT.test(ua)) return none
  const raw = await request.text()
  if (raw.length > 600) return none
  let body
  try {
    body = JSON.parse(raw)
  } catch {
    return none
  }
  if (!PAGE.test(body?.page)) return none

  let source = ''
  try {
    const from = new URL(text(body.from, 300))
    if (/^https?:$/.test(from.protocol) && from.hostname !== url.hostname) source = from.hostname.replace(/^www\./, '').slice(0, 80)
  } catch {}

  await setup(env.DB)
  const now = Date.now()
  const day = nepalDay(now)
  const visitor = await visitorCode(env.DB, day, request.headers.get('cf-connecting-ip') || '', ua)
  const { n } = await env.DB.prepare('SELECT COUNT(*) n FROM views WHERE day = ? AND visitor = ?').bind(day, visitor).first()
  if (n >= MAX_PER_VISITOR) return none
  const device = /ipad|tablet/i.test(ua) || (/android/i.test(ua) && !/mobile/i.test(ua)) ? 'Tablet' : /mobi|iphone|android/i.test(ua) ? 'Phone' : 'Computer'
  const cf = request.cf || {}
  await env.DB.prepare('INSERT INTO views (t, day, visitor, page, country, region, city, device, source) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)')
    .bind(now, day, visitor, body.page, text(cf.country, 2), text(cf.region, 80), text(cf.city, 80), device, source)
    .run()
  return none
}

async function report(env, url) {
  await setup(env.DB)
  const now = Date.now()
  const today = nepalDay(now)
  const days = { 1: 1, 7: 7, 30: 30, 365: 365 }[url.searchParams.get('days')]
  const since = days ? nepalDay(now - (days - 1) * 86400000) : '0000'
  const week = nepalDay(now - 6 * 86400000)
  const people = 'COUNT(DISTINCT day || visitor)'
  const seen = "page NOT LIKE 'download-%'"
  const q = (sql, v) => env.DB.prepare(sql).bind(v)
  const total = (from) => q(`SELECT ${people} visitors, COUNT(*) views FROM views WHERE day >= ? AND ${seen}`, from)
  const results = await env.DB.batch([
    total(today),
    total(week),
    total('0000'),
    q(`SELECT day, ${people} visitors, COUNT(*) views FROM views WHERE day >= ? AND ${seen} GROUP BY day ORDER BY day`, since),
    q(`SELECT country, region, city, ${people} n FROM views WHERE day >= ? GROUP BY country, region, city ORDER BY n DESC LIMIT 15`, since),
    q(`SELECT country, ${people} n FROM views WHERE day >= ? GROUP BY country ORDER BY n DESC LIMIT 15`, since),
    q(`SELECT page, COUNT(*) n FROM views WHERE day >= ? AND ${seen} GROUP BY page ORDER BY n DESC LIMIT 20`, since),
    q(`SELECT page, COUNT(*) n FROM views WHERE day >= ? AND NOT ${seen} GROUP BY page ORDER BY n DESC`, since),
    q(`SELECT device name, ${people} n FROM views WHERE day >= ? GROUP BY device ORDER BY n DESC`, since),
    q(`SELECT source name, ${people} n FROM views WHERE day >= ? AND source != '' GROUP BY source ORDER BY n DESC LIMIT 12`, since),
    q('SELECT t, page, country, region, city, device, source FROM views WHERE day >= ? ORDER BY id DESC LIMIT 60', since),
  ])
  const [t0, t7, all, daily, cities, countries, pages, downloads, devices, sources, recent] = results.map((x) => x.results)
  return json({ today, since: days ? since : daily[0]?.day || today, totals: { today: t0[0], week: t7[0], all: all[0] }, daily, cities, countries, pages, downloads, devices, sources, recent })
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (url.pathname === '/api/hit') {
      // A counter problem must never affect a visitor.
      return record(request, env, url).catch((e) => {
        console.error('hit', e.message)
        return new Response(null, { status: 204 })
      })
    }
    if (url.pathname === '/stats' || url.pathname.startsWith('/stats/')) {
      const allowed = await isOwner(request, env).catch((e) => {
        console.error('access', e.message)
        return false
      })
      if (!allowed) return new Response('This page is private.', { status: 403, headers: { 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } })
      if (url.pathname === '/stats/data') {
        return report(env, url).catch((e) => {
          console.error('stats', e.message)
          return json({ error: 'Could not read the visits.' }, 500)
        })
      }
      return new Response(statsPage, {
        headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex', 'x-frame-options': 'DENY', 'referrer-policy': 'no-referrer' },
      })
    }
    return env.ASSETS.fetch(request)
  },
}
