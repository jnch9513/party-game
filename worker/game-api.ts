import { play } from '../game/engine.mjs'

export async function POST(req: Request, db: D1Database): Promise<Response> {
  const store = {
    async load(code: string) {
      const row = await db
        .prepare('SELECT data,rev FROM rooms WHERE code=? AND expires>?')
        .bind(code, Date.now())
        .first<{ data: string; rev: number }>()
      return row ? { room: JSON.parse(row.data), rev: row.rev } : null
    },
    async motion(code: string, id: string, pose: unknown, rev: number) {
      const result = await db
        .prepare('UPDATE rooms SET data=json_set(data,?,json(?)) WHERE code=? AND rev=?')
        .bind('$.motion."' + id + '"', JSON.stringify(pose), code, rev)
        .run()
      return !!result.meta.changes
    },
    async save(code: string, room: { match: string; motion?: Record<string, unknown> }, rev: number, id?: string) {
      const data = JSON.stringify(room)
      const until = Date.now() + 21600000
      if (!rev) await db.prepare('DELETE FROM rooms WHERE expires<=?').bind(Date.now()).run()
      const patch = JSON.stringify(id && room.motion?.[id] ? { [id]: room.motion[id] } : {})
      // Preserve other players' independent movement when a shot or steal commits.
      const result = await (rev
        ? db
            .prepare(
              `UPDATE rooms SET data=CASE
    WHEN json_extract(data,'$.match')=? AND json_type(data,'$.motion')='object'
    THEN json_set(?,'$.motion',json_patch(json_extract(data,'$.motion'),?))
    ELSE ? END,rev=rev+1,expires=? WHERE code=? AND rev=?`
            )
            .bind(room.match, data, patch, data, until, code, rev)
        : db.prepare('INSERT OR IGNORE INTO rooms (code,data,rev,expires) VALUES (?,?,1,?)').bind(code, data, until)
      ).run()
      return !!result.meta.changes
    },
  }
  if (!req.headers.get('content-type')?.startsWith('application/json')) return new Response('', { status: 415 })
  const raw = await req.text()
  if (raw.length > 5000) return new Response('', { status: 413 })
  let packet: unknown
  try {
    packet = JSON.parse(raw)
  } catch {
    return Response.json({ error: '無效資料' }, { status: 400 })
  }
  return Response.json(await play(store, packet), { headers: { 'cache-control': 'no-store' } })
}
