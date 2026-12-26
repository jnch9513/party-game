import { POST } from './game-api'

interface Env {
  DB: D1Database
  ASSETS?: Fetcher
  ASSET_ORIGIN?: string
}

const MIME: Record<string, string> = {
  'index.html': 'text/html; charset=utf-8',
  'party.js': 'application/javascript; charset=utf-8',
  'party.css': 'text/css; charset=utf-8',
  'qr.js': 'application/javascript; charset=utf-8',
  'market.webp': 'image/webp',
  'logo.svg': 'image/svg+xml',
  'favicon.svg': 'image/svg+xml',
  'party-kit.zip': 'application/zip',
  'QR-LICENSE.txt': 'text/plain; charset=utf-8',
}

async function serveFallbackAsset(request: Request, origin: string, ctx: ExecutionContext): Promise<Response> {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response('', { status: 405 })
  }
  const url = new URL(request.url)
  const file = url.pathname === '/' ? 'index.html' : url.pathname.replace(/^\/+/, '')
  const type = MIME[file]
  if (!type) return new Response('Not Found', { status: 404 })

  const cache = caches.default
  const cacheKey = new Request(origin + '/' + file)
  let res = await cache.match(cacheKey)
  if (!res) {
    const upstream = await fetch(origin + '/' + file)
    if (!upstream.ok) return new Response('Asset unavailable', { status: 502 })
    const headers = new Headers({
      'content-type': type,
      'cache-control': file === 'index.html' ? 'public, max-age=60' : 'public, max-age=31536000, immutable',
    })
    res = new Response(upstream.body, { status: 200, headers })
    ctx.waitUntil(cache.put(cacheKey, res.clone()))
  }
  if (request.method === 'HEAD') {
    return new Response(null, { status: res.status, headers: res.headers })
  }
  return res
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url)
    if (url.pathname === '/api/game') {
      if (request.method !== 'POST') return new Response('', { status: 405 })
      return POST(request, env.DB)
    }
    if (url.pathname === '/healthz') {
      return Response.json({ ok: true }, { headers: { 'cache-control': 'no-store' } })
    }
    if (env.ASSETS) {
      return env.ASSETS.fetch(request)
    }
    if (env.ASSET_ORIGIN) {
      return serveFallbackAsset(request, env.ASSET_ORIGIN, ctx)
    }
    return new Response('Not Found', { status: 404 })
  },
} satisfies ExportedHandler<Env>
