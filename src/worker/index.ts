import { GameRoom } from './game-room'

export { GameRoom }

interface Env {
  ROOMS: DurableObjectNamespace<GameRoom>
  ASSETS?: Fetcher
  ASSET_ORIGIN?: string
}

const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

function randomCode(): string {
  const bytes = new Uint8Array(4)
  crypto.getRandomValues(bytes)
  return Array.from(bytes, (b) => CODE_CHARS[b % CODE_CHARS.length]).join('')
}

const MIME: Record<string, string> = {
  'index.html': 'text/html; charset=utf-8',
  'app.js': 'application/javascript; charset=utf-8',
  'app.css': 'text/css; charset=utf-8',
  'qr.js': 'application/javascript; charset=utf-8',
  'favicon.svg': 'image/svg+xml',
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
      'cache-control': file === 'index.html' ? 'public, max-age=30' : 'public, max-age=31536000, immutable',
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

    if (url.pathname === '/healthz') {
      return Response.json({ ok: true, v: 10 }, { headers: { 'cache-control': 'no-store' } })
    }

    // Create a new room and initialize its Durable Object
    if (url.pathname === '/api/create' && request.method === 'POST') {
      const body = (await request.json().catch(() => ({}))) as { mapId?: string }
      for (let attempt = 0; attempt < 8; attempt++) {
        const code = randomCode()
        const stub = env.ROOMS.getByName(code)
        const check = (await stub.fetch('https://room/exists').then((r) => r.json())) as { exists: boolean }
        if (check.exists) continue
        const res = await stub.fetch('https://room/init', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ code, mapId: body.mapId }),
        })
        return new Response(res.body, {
          status: res.status,
          headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
        })
      }
      return Response.json({ error: '房間建立失敗，請再試' }, { status: 503 })
    }

    // WebSocket room endpoint: /ws/:code
    const wsMatch = url.pathname.match(/^\/ws\/([A-Za-z0-9]{4,5})$/)
    if (wsMatch) {
      const code = wsMatch[1].toUpperCase()
      const stub = env.ROOMS.getByName(code)
      return stub.fetch(request)
    }

    // Check room availability: /api/room/:code
    const roomMatch = url.pathname.match(/^\/api\/room\/([A-Za-z0-9]{4,5})$/)
    if (roomMatch) {
      const code = roomMatch[1].toUpperCase()
      const stub = env.ROOMS.getByName(code)
      const res = await stub.fetch('https://room/exists')
      return new Response(res.body, {
        status: res.status,
        headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
      })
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
