import { RoomEngine } from '../server/room-engine'
import type { ClientMsg, MapId, RoomSnapshot } from '../shared/types'

export interface GameTransport {
  send(msg: ClientMsg): void
  close(): void
}

export class WebSocketTransport implements GameTransport {
  private ws: WebSocket | null = null
  private closed = false
  private retryTimer: ReturnType<typeof setTimeout> | null = null
  private pingTimer: ReturnType<typeof setInterval> | null = null

  constructor(
    private code: string,
    private hello: { role: 'host' | 'player'; token?: string; name?: string; color?: string },
    private handlers: {
      onWelcome: (w: { role: 'host' | 'player'; code: string; token: string; playerId?: string }) => void
      onState: (snap: RoomSnapshot) => void
      onError: (msg: string) => void
      onStatus: (connected: boolean) => void
    }
  ) {
    this.connect()
  }

  private clearPing() {
    if (this.pingTimer) {
      clearInterval(this.pingTimer)
      this.pingTimer = null
    }
  }

  private connect() {
    if (this.closed) return
    this.clearPing()
    const proto = location.protocol === 'https:' ? 'wss:' : 'ws:'
    const ws = new WebSocket(`${proto}//${location.host}/ws/${this.code}`)
    this.ws = ws

    ws.addEventListener('open', () => {
      if (this.ws !== ws || this.closed) return
      this.handlers.onStatus(true)
      ws.send(JSON.stringify({ type: 'hello', ...this.hello }))
      // Lightweight keepalive answered automatically by Cloudflare WebSocket Hibernation without waking DO
      this.pingTimer = setInterval(() => {
        if (this.ws === ws && ws.readyState === WebSocket.OPEN) {
          try {
            ws.send('ping')
          } catch {}
        }
      }, 25_000)
    })

    ws.addEventListener('message', (ev) => {
      if (this.ws !== ws) return
      const text = String(ev.data)
      if (text === 'pong') return
      let data: { type: string; [k: string]: unknown }
      try {
        data = JSON.parse(text)
      } catch {
        return
      }
      if (data.type === 'welcome') {
        const token = String(data.token || '')
        this.hello.token = token
        this.handlers.onWelcome({
          role: data.role as 'host' | 'player',
          code: String(data.code),
          token,
          playerId: data.playerId ? String(data.playerId) : undefined,
        })
      } else if (data.type === 'state') {
        this.handlers.onState(data as unknown as RoomSnapshot)
      } else if (data.type === 'error') {
        this.handlers.onError(String(data.message || '連線錯誤'))
      }
    })

    ws.addEventListener('close', (ev) => {
      if (this.ws !== ws) return
      this.clearPing()
      this.handlers.onStatus(false)
      if (this.closed || ev.code >= 4000) return
      this.retryTimer = setTimeout(() => this.connect(), 1200)
    })

    ws.addEventListener('error', () => {
      // Close handler triggers retry
    })
  }

  send(msg: ClientMsg) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(msg))
    }
  }

  close() {
    this.closed = true
    this.clearPing()
    if (this.retryTimer) clearTimeout(this.retryTimer)
    try {
      this.ws?.close(1000)
    } catch {}
    this.ws = null
  }
}

// Local instant in-browser engine for Solo Practice vs AI Bots (or TV Demo)
export class LocalSoloTransport implements GameTransport {
  private engine: RoomEngine
  private timer: ReturnType<typeof setInterval>
  private playerId?: string
  private role: 'host' | 'player'

  constructor(
    opts: { mapId: MapId; role: 'host' | 'player'; playerName?: string; botCount?: number },
    private onState: (snap: RoomSnapshot) => void
  ) {
    this.role = opts.role
    this.engine = new RoomEngine('SOLO')
    this.engine.setConfig({
      mapId: opts.mapId,
      cap: 7,
      botFill: opts.botCount ?? 4,
    })

    if (opts.role === 'player') {
      const joined = this.engine.joinPlayer({ name: opts.playerName || '你' })
      this.playerId = joined.player?.id
    }
    this.engine.startMatch(Date.now())

    const push = () => {
      this.engine.tick(Date.now())
      this.onState(
        this.engine.getSnapshot(
          this.role === 'host' ? { role: 'host' } : { role: 'player', playerId: this.playerId },
          Date.now()
        )
      )
    }
    push()
    this.timer = setInterval(push, 50)
  }

  send(msg: ClientMsg) {
    const now = Date.now()
    if (msg.type === 'start') {
      this.engine.startMatch(now)
    } else if (msg.type === 'config') {
      this.engine.setConfig({ mapId: msg.mapId, cap: msg.cap, botFill: msg.botFill })
    } else if (this.playerId) {
      if (msg.type === 'move') this.engine.handleMove(this.playerId, msg.x, msg.z, msg.yaw, msg.spd, msg.sprint, now)
      else if (msg.type === 'steal') this.engine.handleSteal(this.playerId, msg.lootId, now)
      else if (msg.type === 'draw') this.engine.handleDraw(this.playerId, msg.drawn, now)
      else if (msg.type === 'shoot') this.engine.handleShoot(this.playerId, msg.yaw, msg.targetSlot, now)
      else if (msg.type === 'stab') this.engine.handleStab(this.playerId, msg.yaw, msg.targetSlot, now)
      else if (msg.type === 'emote') this.engine.handleEmote(this.playerId, now)
    }
  }

  close() {
    clearInterval(this.timer)
  }
}
