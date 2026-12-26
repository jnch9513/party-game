import { DurableObject } from 'cloudflare:workers'
import { RoomEngine, type PersistedRoomState } from '../server/room-engine'
import type { ClientMsg } from '../shared/types'

interface SocketMeta {
  role: 'host' | 'player' | 'replaced'
  playerId?: string
  token?: string
  name?: string
  color?: string
}

export class GameRoom extends DurableObject {
  private engine: RoomEngine | null = null
  private loopTimer: ReturnType<typeof setInterval> | null = null
  private initialized = false

  constructor(ctx: DurableObjectState, env: unknown) {
    super(ctx, env)
    try {
      this.ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'))
    } catch {}

    ctx.blockConcurrencyWhile(async () => {
      this.ctx.storage.sql.exec(`
        CREATE TABLE IF NOT EXISTS room_meta (
          k TEXT PRIMARY KEY,
          v TEXT NOT NULL
        )
      `)

      const stateRow = this.ctx.storage.sql
        .exec<{ v: string }>("SELECT v FROM room_meta WHERE k = 'state'")
        .toArray()[0]

      if (stateRow) {
        try {
          const saved = JSON.parse(stateRow.v) as PersistedRoomState
          this.engine = RoomEngine.fromPersistedState(saved)
          this.initialized = true
        } catch {}
      }

      if (!this.engine) {
        const initRow = this.ctx.storage.sql
          .exec<{ v: string }>("SELECT v FROM room_meta WHERE k = 'init'")
          .toArray()[0]
        if (initRow) {
          try {
            const saved = JSON.parse(initRow.v) as { code: string; hostToken: string }
            this.engine = new RoomEngine(saved.code, saved.hostToken)
            this.initialized = true
          } catch {}
        }
      }

      if (this.engine) {
        this.reconcileWebSocketsOnWake()
      }
    })
  }

  private persistState() {
    if (!this.engine) return
    this.ctx.storage.sql.exec(
      "INSERT OR REPLACE INTO room_meta (k, v) VALUES ('state', ?)",
      JSON.stringify(this.engine.toPersistedState())
    )
  }

  private reconcileWebSocketsOnWake() {
    if (!this.engine) return
    const activePlayerIds = new Set<string>()
    for (const ws of this.ctx.getWebSockets()) {
      const meta = ws.deserializeAttachment() as SocketMeta | null
      if (!meta || meta.role !== 'player' || !meta.playerId) continue
      activePlayerIds.add(meta.playerId)
      // Defense in depth: if a hibernated player socket exists but wasn't in persisted state yet, restore it
      if (this.engine.phase === 'lobby' && meta.token) {
        this.engine.ensureHydratedPlayer({
          id: meta.playerId,
          token: meta.token,
          name: meta.name,
          color: meta.color,
        })
      }
    }
    for (const p of this.engine.players) {
      if (!p.bot) {
        p.connected = activePlayerIds.has(p.id)
      }
    }
  }

  private startLoop() {
    if (this.loopTimer) return
    this.loopTimer = setInterval(() => {
      if (!this.engine) {
        this.stopLoop()
        return
      }
      const sockets = this.ctx.getWebSockets()
      if (sockets.length === 0) {
        this.stopLoop()
        return
      }
      if (this.engine.phase === 'countdown' || this.engine.phase === 'play') {
        this.engine.tick(Date.now())
        this.broadcastAll()
      }
      if (this.engine.phase === 'lobby' || this.engine.phase === 'result') {
        this.persistState()
        this.stopLoop()
      }
    }, 50) // 20Hz real-time tick!
  }

  private stopLoop() {
    if (this.loopTimer) {
      clearInterval(this.loopTimer)
      this.loopTimer = null
    }
  }

  private sendSnapshot(ws: WebSocket) {
    if (!this.engine) return
    const meta = ws.deserializeAttachment() as SocketMeta | null
    if (!meta || meta.role === 'replaced') return
    const snap = this.engine.getSnapshot(
      meta.role === 'host' ? { role: 'host' } : { role: 'player', playerId: meta.playerId },
      Date.now()
    )
    try {
      ws.send(JSON.stringify(snap))
    } catch {}
  }

  private broadcastAll() {
    if (!this.engine) return
    const now = Date.now()
    const hostSnapStr = JSON.stringify(this.engine.getSnapshot({ role: 'host' }, now))
    for (const ws of this.ctx.getWebSockets()) {
      const meta = ws.deserializeAttachment() as SocketMeta | null
      if (!meta || meta.role === 'replaced') continue
      try {
        if (meta.role === 'host') {
          ws.send(hostSnapStr)
        } else {
          ws.send(JSON.stringify(this.engine.getSnapshot({ role: 'player', playerId: meta.playerId }, now)))
        }
      } catch {}
    }
  }

  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url)

    // Initialize a new room
    if (url.pathname === '/init' && request.method === 'POST') {
      const body = (await request.json().catch(() => ({}))) as { code?: string; mapId?: string }
      const code = (body.code || 'ROOM').toUpperCase()
      const hostToken = crypto.randomUUID()
      this.engine = new RoomEngine(code, hostToken)
      if (body.mapId === 'office' || body.mapId === 'christmas' || body.mapId === 'gas') {
        this.engine.mapId = body.mapId
      }
      this.initialized = true
      this.persistState()
      await this.ctx.storage.setAlarm(Date.now() + 6 * 3600_000)
      return Response.json({ ok: true, code, hostToken })
    }

    // Check if room exists
    if (url.pathname === '/exists') {
      return Response.json({ exists: this.initialized && !!this.engine, phase: this.engine?.phase ?? null })
    }

    // WebSocket upgrade
    if (request.headers.get('Upgrade')?.toLowerCase() === 'websocket') {
      if (!this.initialized || !this.engine) {
        return new Response('房間不存在或已過期', { status: 404 })
      }
      const pair = new WebSocketPair()
      const [client, server] = Object.values(pair)
      this.ctx.acceptWebSocket(server)
      return new Response(null, { status: 101, webSocket: client })
    }

    return new Response('Not Found', { status: 404 })
  }

  async webSocketMessage(ws: WebSocket, raw: string | ArrayBuffer) {
    if (!this.engine || typeof raw !== 'string') return
    if (raw === 'ping') {
      try {
        ws.send('pong')
      } catch {}
      return
    }
    if (raw.length > 4096) return

    let msg: ClientMsg
    try {
      msg = JSON.parse(raw) as ClientMsg
    } catch {
      return
    }

    if (msg.type === 'ping') {
      try {
        ws.send(JSON.stringify({ type: 'pong', t: msg.t, now: Date.now() }))
      } catch {}
      return
    }

    if (msg.type === 'hello') {
      if (msg.role === 'host') {
        if (msg.token !== this.engine.hostToken) {
          ws.send(JSON.stringify({ type: 'error', message: '主持權限無效' }))
          ws.close(4001, 'Invalid host token')
          return
        }
        ws.serializeAttachment({ role: 'host', token: msg.token } satisfies SocketMeta)
        ws.send(JSON.stringify({ type: 'welcome', role: 'host', code: this.engine.code, token: msg.token }))
        this.sendSnapshot(ws)
        if (this.engine.phase === 'countdown' || this.engine.phase === 'play') this.startLoop()
        return
      }

      // Player join / reconnect
      const res = this.engine.joinPlayer({ token: msg.token, name: msg.name, color: msg.color })
      if (res.error || !res.player) {
        ws.send(JSON.stringify({ type: 'error', message: res.error || '無法加入房間' }))
        ws.close(4002, 'Join rejected')
        return
      }
      const p = res.player

      // Cleanly close any stale previous WebSocket belonging to this SAME player so its close event won't mark them offline
      for (const other of this.ctx.getWebSockets()) {
        if (other === ws) continue
        const otherMeta = other.deserializeAttachment() as SocketMeta | null
        if (otherMeta?.role === 'player' && otherMeta.playerId === p.id) {
          try {
            other.serializeAttachment({ role: 'replaced' } satisfies SocketMeta)
            other.close(4009, 'Replaced by newer connection')
          } catch {}
        }
      }

      ws.serializeAttachment({
        role: 'player',
        playerId: p.id,
        token: p.token,
        name: p.name,
        color: p.color,
      } satisfies SocketMeta)
      this.persistState()
      ws.send(JSON.stringify({ type: 'welcome', role: 'player', code: this.engine.code, playerId: p.id, token: p.token }))
      this.broadcastAll()
      if (this.engine.phase === 'countdown' || this.engine.phase === 'play') this.startLoop()
      return
    }

    const meta = ws.deserializeAttachment() as SocketMeta | null
    if (!meta || meta.role === 'replaced') return

    const now = Date.now()

    // Host-only commands
    if (meta.role === 'host') {
      if (msg.type === 'config') {
        this.engine.setConfig({ mapId: msg.mapId, cap: msg.cap, botFill: msg.botFill })
        this.persistState()
        this.broadcastAll()
      } else if (msg.type === 'kick') {
        this.engine.kickPlayer(msg.playerId)
        for (const s of this.ctx.getWebSockets()) {
          const sm = s.deserializeAttachment() as SocketMeta | null
          if (sm?.role === 'player' && sm.playerId === msg.playerId) {
            try {
              s.serializeAttachment({ role: 'replaced' } satisfies SocketMeta)
              s.send(JSON.stringify({ type: 'error', message: '你已被主持移出房間' }))
              s.close(4003, 'Kicked')
            } catch {}
          }
        }
        this.persistState()
        this.broadcastAll()
      } else if (msg.type === 'start') {
        const res = this.engine.startMatch(now)
        if (!res.ok) {
          ws.send(JSON.stringify({ type: 'error', message: res.error }))
          return
        }
        this.persistState()
        this.broadcastAll()
        this.startLoop()
      } else if (msg.type === 'lobby') {
        this.stopLoop()
        this.engine.returnToLobby()
        this.persistState()
        this.broadcastAll()
      }
      return
    }

    // Player commands
    const pid = meta.playerId
    if (!pid) return

    if (msg.type === 'leave') {
      ws.serializeAttachment({ role: 'replaced' } satisfies SocketMeta)
      this.engine.leavePlayer(pid)
      this.persistState()
      this.broadcastAll()
      try {
        ws.close(1000, 'Left room')
      } catch {}
    } else if (msg.type === 'profile') {
      this.engine.updateProfile(pid, msg.name, msg.color)
      const updated = this.engine.players.find((q) => q.id === pid && !q.bot)
      if (updated) {
        ws.serializeAttachment({
          role: 'player',
          playerId: updated.id,
          token: updated.token,
          name: updated.name,
          color: updated.color,
        } satisfies SocketMeta)
      }
      this.persistState()
      this.broadcastAll()
    } else if (msg.type === 'move') {
      this.engine.handleMove(pid, msg.x, msg.z, msg.yaw, msg.spd, !!msg.sprint, now)
    } else if (msg.type === 'steal') {
      if (this.engine.handleSteal(pid, msg.lootId, now)) {
        this.broadcastAll()
      }
    } else if (msg.type === 'draw') {
      this.engine.handleDraw(pid, !!msg.drawn, now)
      this.broadcastAll()
    } else if (msg.type === 'shoot') {
      if (this.engine.handleShoot(pid, msg.yaw, msg.targetSlot, now)) {
        this.broadcastAll()
      }
    } else if (msg.type === 'stab') {
      if (this.engine.handleStab(pid, msg.yaw, msg.targetSlot, now)) {
        this.broadcastAll()
      }
    } else if (msg.type === 'emote') {
      this.engine.handleEmote(pid, now)
      this.broadcastAll()
    }
  }

  async webSocketClose(ws: WebSocket) {
    const meta = ws.deserializeAttachment() as SocketMeta | null
    if (meta?.role === 'player' && meta.playerId && this.engine) {
      const stillConnected = this.ctx.getWebSockets().some((s) => {
        if (s === ws) return false
        const sm = s.deserializeAttachment() as SocketMeta | null
        return sm?.role === 'player' && sm.playerId === meta.playerId
      })
      if (!stillConnected) {
        this.engine.setDisconnected(meta.playerId)
        this.persistState()
        this.broadcastAll()
      }
    }
    const remaining = this.ctx.getWebSockets().filter((s) => s !== ws).length
    if (remaining === 0) {
      this.stopLoop()
    }
  }

  async webSocketError(ws: WebSocket) {
    await this.webSocketClose(ws)
  }

  async alarm() {
    if (this.ctx.getWebSockets().length === 0) {
      this.stopLoop()
      this.initialized = false
      this.engine = null
      this.ctx.storage.sql.exec('DELETE FROM room_meta')
    } else {
      await this.ctx.storage.setAlarm(Date.now() + 3 * 3600_000)
    }
  }
}
