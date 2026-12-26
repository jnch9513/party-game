import { chooseMapSize, getMap, hasLineOfSight, isFreePoint, moveWithCollision } from '../shared/maps'
import { clamp, createSeededRng, dist2, findNearestLoot, npcCountForLobby, RULES, shortestPath, wrapAngle } from '../shared/rules'
import {
  PLAYER_COLORS,
  type ActorSnapshot,
  type GameEvent,
  type MapData,
  type MapId,
  type MapSize,
  type Phase,
  type PlayerPublic,
  type RoomSnapshot,
} from '../shared/types'

export interface InternalPlayer {
  id: string
  token: string
  name: string
  color: string
  bot: boolean
  connected: boolean
  slot: number // actor index in match
  alive: boolean
  score: number
  ammo: number
  ammoEarnedTier: number
  stamina: number
  weaponDrawn: boolean
  weaponFlashUntil: number
  lastStealAt: number
  lastWhistleAt: number
  lastShootAt: number
  lastStabAt: number
  kills: number
  npcKills: number
  penaltyUntil: number
  feedback?: { id: number; kind: 'ok' | 'bad'; text: string }
  reason: string
  killedBy: string
  eliminatedAt: number
  // Bot AI fields
  botNextActionAt: number
}

export interface PersistedPlayer {
  id: string
  token: string
  name: string
  color: string
  bot: boolean
  connected: boolean
  alive: boolean
  score: number
  kills: number
  npcKills: number
  reason: string
  killedBy: string
  eliminatedAt: number
}

export interface PersistedRoomState {
  code: string
  hostToken: string
  phase: Phase
  mapId: MapId
  mapSize: MapSize
  cap: number
  botFill: number
  round: number
  roundStart: number
  winner?: RoomSnapshot['winner']
  players: PersistedPlayer[]
}

interface InternalActor {
  slot: number
  playerId: string | null // null => innocent NPC
  x: number
  z: number
  yaw: number
  spd: number
  alive: boolean
  deathAt: number
  deathDir: number
  weapon: 0 | 1 | 2
  weaponUntil: number
  action: 0 | 1 | 2 | 3
  actionUntil: number
  variant: number
  // NPC/Bot patrol state
  wpIndex: number
  path: number[]
  pathPos: number
  pauseUntil: number
  walkSpeed: number
}

const BOT_NAMES = ['阿樂', '蝦餃', '小虎', '阿珍', '大文', '美玲', '阿傑', '波仔']

function sanitizeName(raw: string | undefined, fallback: string): string {
  const cleaned = (raw ?? '').replace(/[\x00-\x1f<>\u202a-\u202e]/gu, '').trim()
  const chars = [...cleaned].slice(0, 10).join('')
  return chars || fallback
}

export class RoomEngine {
  code: string
  hostToken: string
  phase: Phase = 'lobby'
  mapId: MapId = 'office'
  mapSize: MapSize = 'compact'
  cap: number = RULES.DEFAULT_CAP
  botFill = 0
  round = 0
  countdownEnd = 0
  roundStart = 0
  nextElimAt = 0
  lastTickAt = 0
  seed = 1

  players: InternalPlayer[] = []
  actors: InternalActor[] = []
  takenLoot = new Map<number, number>() // lootId -> respawnAt
  hotLootId = -1
  nextHotLootAt = 0
  events: GameEvent[] = []
  nextEventId = 1
  winner: RoomSnapshot['winner'] | undefined

  private rng = createSeededRng(12345)

  constructor(code: string, hostToken?: string) {
    this.code = code
    this.hostToken = hostToken ?? crypto.randomUUID()
  }

  toPersistedState(): PersistedRoomState {
    const keepPlayers = this.phase === 'result' ? this.players : this.players.filter((p) => !p.bot)
    return {
      code: this.code,
      hostToken: this.hostToken,
      phase: this.phase,
      mapId: this.mapId,
      mapSize: this.mapSize,
      cap: this.cap,
      botFill: this.botFill,
      round: this.round,
      roundStart: this.roundStart,
      winner: this.winner,
      players: keepPlayers.map((p) => ({
        id: p.id,
        token: p.token,
        name: p.name,
        color: p.color,
        bot: p.bot,
        connected: p.connected,
        alive: p.alive,
        score: p.score,
        kills: p.kills,
        npcKills: p.npcKills,
        reason: p.reason,
        killedBy: p.killedBy,
        eliminatedAt: p.eliminatedAt,
      })),
    }
  }

  static fromPersistedState(data: PersistedRoomState): RoomEngine {
    const engine = new RoomEngine(data.code || 'ROOM', data.hostToken)
    if (data.mapId === 'office' || data.mapId === 'christmas' || data.mapId === 'gas') {
      engine.mapId = data.mapId
    }
    if (data.mapSize === 'compact' || data.mapSize === 'full') {
      engine.mapSize = data.mapSize
    }
    if (Number.isInteger(data.cap)) {
      engine.cap = clamp(data.cap, RULES.MIN_PLAYERS, RULES.MAX_PLAYERS)
    }
    if (Number.isInteger(data.botFill)) {
      engine.botFill = clamp(data.botFill, 0, 6)
    }
    if (Number.isInteger(data.round)) {
      engine.round = Math.max(0, data.round)
    }
    if (typeof data.roundStart === 'number') {
      engine.roundStart = data.roundStart
    }

    const restoreResult = data.phase === 'result'
    engine.phase = restoreResult ? 'result' : 'lobby'
    if (restoreResult) {
      engine.winner = data.winner
    }

    const srcPlayers = Array.isArray(data.players) ? data.players : []
    for (const sp of srcPlayers) {
      if (!restoreResult && sp.bot) continue
      if (!sp.id) continue
      engine.players.push({
        id: sp.id,
        token: sp.token || '',
        name: sanitizeName(sp.name, '玩家'),
        color: (PLAYER_COLORS as readonly string[]).includes(sp.color) ? sp.color : PLAYER_COLORS[engine.players.length % PLAYER_COLORS.length],
        bot: !!sp.bot,
        connected: !!sp.connected,
        slot: -1,
        alive: restoreResult ? !!sp.alive : true,
        score: restoreResult ? Number(sp.score) || 0 : 0,
        ammo: RULES.START_AMMO,
        ammoEarnedTier: 0,
        stamina: 100,
        weaponDrawn: false,
        weaponFlashUntil: 0,
        lastStealAt: 0,
        lastWhistleAt: 0,
        lastShootAt: 0,
        lastStabAt: 0,
        kills: restoreResult ? Number(sp.kills) || 0 : 0,
        npcKills: restoreResult ? Number(sp.npcKills) || 0 : 0,
        penaltyUntil: 0,
        reason: restoreResult ? sp.reason || '' : '',
        killedBy: restoreResult ? sp.killedBy || '' : '',
        eliminatedAt: restoreResult ? Number(sp.eliminatedAt) || 0 : 0,
        botNextActionAt: 0,
      })
    }
    return engine
  }

  ensureHydratedPlayer(opts: { id: string; token: string; name?: string; color?: string }) {
    if (this.players.some((p) => p.id === opts.id || (opts.token && !p.bot && p.token === opts.token))) {
      return
    }
    const humans = this.players.filter((p) => !p.bot)
    const usedColors = new Set(humans.map((p) => p.color))
    const fallbackColor = PLAYER_COLORS.find((c) => !usedColors.has(c)) ?? PLAYER_COLORS[humans.length % PLAYER_COLORS.length]
    const color = opts.color && (PLAYER_COLORS as readonly string[]).includes(opts.color) ? opts.color : fallbackColor
    let baseName = sanitizeName(opts.name, `玩家${humans.length + 1}`)
    let finalName = baseName
    let suffix = 2
    while (humans.some((p) => p.name === finalName)) {
      finalName = `${[...baseName].slice(0, 8).join('')}${suffix++}`
    }
    this.players.push({
      id: opts.id,
      token: opts.token,
      name: finalName,
      color,
      bot: false,
      connected: true,
      slot: -1,
      alive: true,
      score: 0,
      ammo: RULES.START_AMMO,
      ammoEarnedTier: 0,
      stamina: 100,
      weaponDrawn: false,
      weaponFlashUntil: 0,
      lastStealAt: 0,
      lastWhistleAt: 0,
      lastShootAt: 0,
      lastStabAt: 0,
      kills: 0,
      npcKills: 0,
      penaltyUntil: 0,
      reason: '',
      killedBy: '',
      eliminatedAt: 0,
      botNextActionAt: 0,
    })
  }

  get map(): MapData {
    return getMap(this.mapId, this.mapSize)
  }

  setConfig(cfg: { mapId?: MapId; cap?: number; botFill?: number }) {
    if (this.phase !== 'lobby' && this.phase !== 'result') return
    if (cfg.mapId && ['office', 'christmas', 'gas'].includes(cfg.mapId)) {
      this.mapId = cfg.mapId
    }
    if (cfg.cap !== undefined && Number.isInteger(cfg.cap)) {
      this.cap = clamp(cfg.cap, RULES.MIN_PLAYERS, RULES.MAX_PLAYERS)
    }
    if (cfg.botFill !== undefined && Number.isInteger(cfg.botFill)) {
      this.botFill = clamp(cfg.botFill, 0, 6)
    }
  }

  joinPlayer(opts: { token?: string; name?: string; color?: string }): { player?: InternalPlayer; error?: string } {
    // Reconnect by token
    if (opts.token) {
      const existing = this.players.find((p) => !p.bot && p.token === opts.token)
      if (existing) {
        existing.connected = true
        if (this.phase === 'lobby') {
          if (opts.name) {
            const clean = sanitizeName(opts.name, existing.name)
            if (!this.players.some((q) => q !== existing && !q.bot && q.name === clean)) {
              existing.name = clean
            }
          }
          if (opts.color && (PLAYER_COLORS as readonly string[]).includes(opts.color)) {
            existing.color = opts.color
          }
        }
        return { player: existing }
      }
    }

    if (this.phase !== 'lobby') {
      return { error: '遊戲進行中，請等呢局完咗再加入' }
    }

    const humans = this.players.filter((p) => !p.bot)
    if (humans.length >= this.cap) {
      return { error: '房間已滿' }
    }

    const usedColors = new Set(humans.map((p) => p.color))
    const fallbackColor = PLAYER_COLORS.find((c) => !usedColors.has(c)) ?? PLAYER_COLORS[humans.length % PLAYER_COLORS.length]
    const color = opts.color && (PLAYER_COLORS as readonly string[]).includes(opts.color) ? opts.color : fallbackColor

    let baseName = sanitizeName(opts.name, `玩家${humans.length + 1}`)
    let finalName = baseName
    let suffix = 2
    while (humans.some((p) => p.name === finalName)) {
      finalName = `${[...baseName].slice(0, 8).join('')}${suffix++}`
    }

    const player: InternalPlayer = {
      id: crypto.randomUUID().slice(0, 8),
      token: opts.token || crypto.randomUUID(),
      name: finalName,
      color,
      bot: false,
      connected: true,
      slot: -1,
      alive: true,
      score: 0,
      ammo: RULES.START_AMMO,
      ammoEarnedTier: 0,
      stamina: 100,
      weaponDrawn: false,
      weaponFlashUntil: 0,
      lastStealAt: 0,
      lastWhistleAt: 0,
      lastShootAt: 0,
      lastStabAt: 0,
      kills: 0,
      npcKills: 0,
      penaltyUntil: 0,
      reason: '',
      killedBy: '',
      eliminatedAt: 0,
      botNextActionAt: 0,
    }
    this.players.push(player)
    return { player }
  }

  updateProfile(playerId: string, name: string, color: string) {
    if (this.phase !== 'lobby') return
    const p = this.players.find((q) => q.id === playerId && !q.bot)
    if (!p) return
    const clean = sanitizeName(name, p.name)
    if (!this.players.some((q) => q !== p && !q.bot && q.name === clean)) {
      p.name = clean
    }
    if ((PLAYER_COLORS as readonly string[]).includes(color)) {
      p.color = color
    }
  }

  setDisconnected(playerId: string) {
    const p = this.players.find((q) => q.id === playerId && !q.bot)
    if (p) p.connected = false
  }

  leavePlayer(playerId: string) {
    if (this.phase === 'lobby') {
      const idx = this.players.findIndex((p) => p.id === playerId && !p.bot)
      if (idx >= 0) this.players.splice(idx, 1)
    } else {
      this.setDisconnected(playerId)
    }
  }

  kickPlayer(playerId: string) {
    const idx = this.players.findIndex((p) => p.id === playerId && !p.bot)
    if (idx < 0) return
    this.players.splice(idx, 1)
    if (this.phase !== 'lobby') {
      this.returnToLobby()
    }
  }

  returnToLobby() {
    this.players = this.players.filter((p) => !p.bot)
    this.phase = 'lobby'
    this.actors = []
    this.takenLoot.clear()
    this.events = []
    this.winner = undefined
  }

  startMatch(now = Date.now(), forcedSeed?: number): { ok: boolean; error?: string } {
    // Strip old bots, keep connected or lobby humans
    this.players = this.players.filter((p) => !p.bot)
    const targetBots = Math.min(this.botFill, Math.max(0, this.cap - this.players.length))
    const totalNeeded = this.players.length + targetBots
    if (totalNeeded < RULES.MIN_PLAYERS) {
      return { ok: false, error: '至少需要 2 位玩家（或加入 AI 補位）' }
    }

    // Add AI bot competitors if configured
    const usedNames = new Set(this.players.map((p) => p.name))
    const usedColors = new Set(this.players.map((p) => p.color))
    for (let i = 0; i < targetBots; i++) {
      const bName = BOT_NAMES.find((n) => !usedNames.has(n)) ?? `電腦${i + 1}`
      usedNames.add(bName)
      const bColor = PLAYER_COLORS.find((c) => !usedColors.has(c)) ?? PLAYER_COLORS[(this.players.length + i) % PLAYER_COLORS.length]
      usedColors.add(bColor)
      this.players.push({
        id: `bot-${i + 1}`,
        token: '',
        name: bName,
        color: bColor,
        bot: true,
        connected: true,
        slot: -1,
        alive: true,
        score: 0,
        ammo: RULES.START_AMMO,
        ammoEarnedTier: 0,
        stamina: 100,
        weaponDrawn: false,
        weaponFlashUntil: 0,
        lastStealAt: 0,
        lastWhistleAt: 0,
        lastShootAt: 0,
        lastStabAt: 0,
        kills: 0,
        npcKills: 0,
        penaltyUntil: 0,
        reason: '',
        killedBy: '',
        eliminatedAt: 0,
        botNextActionAt: 0,
      })
    }

    this.round++
    this.seed = forcedSeed ?? ((now ^ (this.round * 2654435761)) >>> 0)
    this.rng = createSeededRng(this.seed)
    this.mapSize = chooseMapSize(this.players.length)
    const map = this.map
    const npcs = npcCountForLobby(this.players.length, this.mapSize)
    const totalActors = this.players.length + npcs

    this.phase = 'countdown'
    this.countdownEnd = now + RULES.COUNTDOWN_MS
    this.roundStart = this.countdownEnd
    this.nextElimAt = this.roundStart + RULES.ELIM_INTERVAL_MS
    this.lastTickAt = now
    this.takenLoot.clear()
    this.events = []
    this.winner = undefined

    // Shuffled actor indices so players are completely indistinguishable by slot
    const slots = Array.from({ length: totalActors }, (_, i) => i)
    for (let i = slots.length - 1; i > 0; i--) {
      const j = Math.floor(this.rng() * (i + 1))
      ;[slots[i], slots[j]] = [slots[j], slots[i]]
    }

    // Shuffled waypoint spawns (distinct spots for every actor)
    const wpOrder = Array.from({ length: map.waypoints.length }, (_, i) => i)
    for (let i = wpOrder.length - 1; i > 0; i--) {
      const j = Math.floor(this.rng() * (i + 1))
      ;[wpOrder[i], wpOrder[j]] = [wpOrder[j], wpOrder[i]]
    }

    const slotToPlayer = new Map<number, InternalPlayer>()
    this.players.forEach((p, idx) => {
      const s = slots[idx]
      p.slot = s
      p.alive = true
      p.score = 0
      p.ammo = RULES.START_AMMO
      p.ammoEarnedTier = 0
      p.stamina = 100
      p.weaponDrawn = false
      p.weaponFlashUntil = 0
      p.lastStealAt = this.roundStart
      p.lastWhistleAt = this.roundStart
      p.lastShootAt = 0
      p.lastStabAt = 0
      p.kills = 0
      p.npcKills = 0
      p.penaltyUntil = 0
      p.feedback = undefined
      p.reason = ''
      p.killedBy = ''
      p.eliminatedAt = 0
      p.botNextActionAt = this.roundStart + 4000 + this.rng() * 5000
      slotToPlayer.set(s, p)
    })

    this.actors = Array.from({ length: totalActors }, (_, slot) => {
      const wpIdx = wpOrder[slot % wpOrder.length]
      const wp = map.waypoints[wpIdx]
      const jitter = slot >= wpOrder.length ? 0.55 : 0
      const jx = jitter ? (this.rng() - 0.5) * jitter : 0
      const jz = jitter ? (this.rng() - 0.5) * jitter : 0
      const px = isFreePoint(map.boxes, map.halfW, map.halfD, wp.x + jx, wp.z + jz) ? wp.x + jx : wp.x
      const pz = isFreePoint(map.boxes, map.halfW, map.halfD, wp.x + jx, wp.z + jz) ? wp.z + jz : wp.z
      const yaw =
        wp.faceX !== undefined ? Math.atan2(wp.faceX - px, wp.faceZ! - pz) : (this.rng() * 2 - 1) * Math.PI
      const owner = slotToPlayer.get(slot) ?? null
      return {
        slot,
        playerId: owner?.id ?? null,
        x: px,
        z: pz,
        yaw,
        spd: 0,
        alive: true,
        deathAt: 0,
        deathDir: 0,
        weapon: 0,
        weaponUntil: 0,
        action: 0,
        actionUntil: 0,
        variant: Math.floor(this.rng() * 8),
        wpIndex: wpIdx,
        path: [wpIdx],
        pathPos: 0,
        pauseUntil: this.roundStart + 600 + this.rng() * 2600,
        walkSpeed: RULES.NPC_WALK_SPEED * (0.94 + this.rng() * 0.12),
      }
    })

    this.rotateHotLoot(this.roundStart)
    return { ok: true }
  }

  private rotateHotLoot(now: number) {
    const map = this.map
    const avail = map.loot.filter((item) => !this.takenLoot.has(item.id) && item.id !== this.hotLootId)
    const pool = avail.length > 0 ? avail : map.loot.filter((item) => !this.takenLoot.has(item.id))
    if (pool.length === 0) {
      this.hotLootId = -1
      this.nextHotLootAt = now + 5000
      return
    }
    // Prefer higher-value items (points >= 2) so spotlight loot creates dramatic hotspots
    const highVal = pool.filter((item) => item.points >= 2)
    const pickFrom = highVal.length > 0 ? highVal : pool
    this.hotLootId = pickFrom[Math.floor(this.rng() * pickFrom.length)].id
    this.nextHotLootAt = now + RULES.HOT_LOOT_ROTATE_MS
  }

  private pushEvent(ev: Omit<GameEvent, 'id'>) {
    this.events.push({ id: this.nextEventId++, ...ev })
    if (this.events.length > 16) this.events.splice(0, this.events.length - 16)
  }

  private pickNextPath(actor: InternalActor, map: MapData) {
    const n = map.waypoints.length
    if (n < 2) return
    let target = actor.wpIndex
    for (let tries = 0; tries < 8; tries++) {
      const candidate = Math.floor(this.rng() * n)
      if (candidate !== actor.wpIndex) {
        target = candidate
        break
      }
    }
    const p = shortestPath(map, actor.wpIndex, target)
    if (p.length >= 2) {
      actor.path = p
      actor.pathPos = 1
    }
  }

  private stepAutonomousActor(actor: InternalActor, dt: number, now: number, map: MapData) {
    if (!actor.alive) {
      actor.spd = 0
      return
    }
    if (now < actor.pauseUntil) {
      actor.spd = 0
      const wp = map.waypoints[actor.wpIndex]
      if (wp?.faceX !== undefined) {
        const desired = Math.atan2(wp.faceX - actor.x, wp.faceZ! - actor.z)
        actor.yaw = wrapAngle(actor.yaw + wrapAngle(desired - actor.yaw) * Math.min(1, dt * 6))
      }
      return
    }

    if (actor.pathPos >= actor.path.length) {
      this.pickNextPath(actor, map)
      if (actor.pathPos >= actor.path.length) {
        actor.pauseUntil = now + 2000
        actor.spd = 0
        return
      }
    }

    const nextIdx = actor.path[actor.pathPos]
    const dest = map.waypoints[nextIdx]
    const dx = dest.x - actor.x
    const dz = dest.z - actor.z
    const d = Math.hypot(dx, dz)
    const step = actor.walkSpeed * dt

    if (d <= step + 0.08) {
      actor.x = dest.x
      actor.z = dest.z
      actor.wpIndex = nextIdx
      actor.pathPos++
      if (actor.pathPos >= actor.path.length) {
        actor.spd = 0
        actor.pauseUntil = now + (dest.pause ? 2000 + this.rng() * 3400 : 400 + this.rng() * 1200)
        if (dest.pause && this.rng() < 0.55) {
          actor.action = 3
          actor.actionUntil = now + 2200
        }
      }
    } else {
      const desiredYaw = Math.atan2(dx, dz)
      actor.yaw = wrapAngle(actor.yaw + wrapAngle(desiredYaw - actor.yaw) * Math.min(1, dt * 10))
      actor.x += (dx / d) * step
      actor.z += (dz / d) * step
      actor.spd = actor.walkSpeed
    }
  }

  tick(now = Date.now()) {
    if (this.phase === 'lobby' || this.phase === 'result') {
      this.lastTickAt = now
      return
    }

    const dt = clamp((now - this.lastTickAt) / 1000, 0, 0.12)
    this.lastTickAt = now

    if (this.phase === 'countdown') {
      if (now >= this.countdownEnd) {
        this.phase = 'play'
      } else {
        return
      }
    }

    const map = this.map

    // Respawn taken loot
    for (const [lootId, at] of this.takenLoot.entries()) {
      if (now >= at) this.takenLoot.delete(lootId)
    }

    if (now >= this.nextHotLootAt || this.hotLootId < 0 || this.takenLoot.has(this.hotLootId)) {
      this.rotateHotLoot(now)
    }

    // Step NPCs and AI bots
    for (const actor of this.actors) {
      if (actor.weaponUntil > 0 && now >= actor.weaponUntil) {
        const owner = actor.playerId ? this.players.find((p) => p.id === actor.playerId) : null
        actor.weapon = owner?.weaponDrawn ? 1 : 0
        actor.weaponUntil = 0
      }
      if (actor.actionUntil > 0 && now >= actor.actionUntil) {
        actor.action = 0
        actor.actionUntil = 0
      }

      if (!actor.alive) continue
      const owner = actor.playerId ? this.players.find((p) => p.id === actor.playerId) : null
      if (!owner || owner.bot) {
        this.stepAutonomousActor(actor, dt, now, map)
      } else {
        // Passive stamina regen when human isn't sprinting
        if (actor.spd <= RULES.PLAYER_WALK_SPEED + 0.15) {
          owner.stamina = clamp(owner.stamina + RULES.STAMINA_REGEN_PER_SEC * dt, 0, 100)
        }
        // Decay speed if client stopped moving
        actor.spd = Math.max(0, actor.spd - dt * 1.2)
      }
    }

    // Update players: whistle timer + bot decisions
    const takenSet = new Set(this.takenLoot.keys())
    for (const p of this.players) {
      if (!p.alive) continue
      const actor = this.actors[p.slot]
      if (!actor || !actor.alive) continue

      // Anti-AFK whistle
      if (now - p.lastStealAt >= RULES.WHISTLE_IDLE_MS && now - p.lastWhistleAt >= RULES.WHISTLE_REPEAT_MS) {
        p.lastWhistleAt = now
        actor.action = 2
        actor.actionUntil = now + 1300
        this.pushEvent({
          at: now,
          type: 'whistle',
          x: actor.x,
          z: actor.z,
          actorName: p.name,
        })
      }

      // Bot AI stealing & opportunistic takedowns
      if (p.bot && now >= p.botNextActionAt) {
        p.botNextActionAt = now + 1800 + this.rng() * 2400
        // 1. Steal nearby item if available
        const lootId = findNearestLoot(map, actor.x, actor.z, actor.yaw, takenSet)
        if (lootId >= 0 && now - p.lastStealAt > 4500) {
          this.handleSteal(p.id, lootId, now)
          takenSet.add(lootId)
          continue
        }
        // 2. If another player is blatantly holding a weapon or whistling right nearby, attack!
        const suspect = this.actors.find((other) => {
          if (other.slot === actor.slot || !other.alive) return false
          if (other.weapon === 0 && other.action !== 2) return false
          const d = dist2(actor.x, actor.z, other.x, other.z)
          return d < 7.5 && hasLineOfSight(map.boxes, actor.x, actor.z, other.x, other.z, true)
        })
        if (suspect && this.rng() < 0.42) {
          const aimYaw = Math.atan2(suspect.x - actor.x, suspect.z - actor.z)
          actor.yaw = aimYaw
          const d = dist2(actor.x, actor.z, suspect.x, suspect.z)
          if (d <= RULES.STAB_RANGE) {
            this.handleStab(p.id, aimYaw, suspect.slot, now)
          } else if (p.ammo > 0) {
            this.handleShoot(p.id, aimYaw, suspect.slot, now)
          }
        }
      }
    }

    // 60-Second Lowest-Score Elimination!
    const alive = this.players.filter((p) => p.alive)
    if (alive.length > 1 && now >= this.nextElimAt) {
      this.runElimination(now)
    }

    this.checkWin(now)
  }

  private runElimination(now: number) {
    const alive = this.players.filter((p) => p.alive)
    if (alive.length <= 1) return

    const minScore = Math.min(...alive.map((p) => p.score))
    const lowest = alive.filter((p) => p.score === minScore)

    let victims: InternalPlayer[] = []
    if (minScore === 0 && lowest.length < alive.length) {
      // Everyone with 0 points is eliminated
      victims = lowest
    } else if (lowest.length === 1) {
      victims = lowest
    } else if (lowest.length < alive.length) {
      // Tie-break among lowest non-zero scorers: whoever stole least recently gets cut
      lowest.sort((a, b) => a.lastStealAt - b.lastStealAt)
      victims = [lowest[0]]
    }

    if (victims.length > 0) {
      for (const v of victims) {
        v.alive = false
        v.reason = minScore === 0 ? '零分淘汰' : '最低分淘汰'
        v.eliminatedAt = now
        const a = this.actors[v.slot]
        if (a) {
          a.alive = false
          a.deathAt = now
          a.deathDir = a.yaw
          a.spd = 0
        }
      }
      const firstActor = this.actors[victims[0].slot]
      this.pushEvent({
        at: now,
        type: 'elim',
        x: firstActor?.x ?? 0,
        z: firstActor?.z ?? 0,
        targetName: victims.map((v) => v.name).join('、'),
        points: minScore,
        count: victims.length,
      })
    } else {
      // Everyone tied at the exact same score!
      this.pushEvent({
        at: now,
        type: 'tie',
        x: 0,
        z: 0,
        points: minScore,
      })
    }

    this.nextElimAt += RULES.ELIM_INTERVAL_MS
  }

  private checkWin(now: number) {
    if (this.phase !== 'play') return
    const alive = this.players.filter((p) => p.alive)
    if (alive.length <= 1) {
      this.phase = 'result'
      const champ = alive[0] ?? [...this.players].sort((a, b) => b.score - a.score || b.eliminatedAt - a.eliminatedAt)[0]
      if (champ) {
        const title =
          champ.kills >= 2
            ? '冷血影帝'
            : champ.score >= 10
              ? '世紀神偷'
              : champ.npcKills === 0
                ? '完美偽裝者'
                : '最後生還者'
        this.winner = {
          id: champ.id,
          name: champ.name,
          color: champ.color,
          score: champ.score,
          kills: champ.kills,
          title,
        }
      }
    }
  }

  handleMove(playerId: string, x: number, z: number, yaw: number, spd: number, sprint: boolean, now = Date.now()) {
    if (this.phase !== 'play') return
    const p = this.players.find((q) => q.id === playerId && !q.bot)
    if (!p || !p.alive) return
    const actor = this.actors[p.slot]
    if (!actor || !actor.alive) return
    if (![x, z, yaw, spd].every(Number.isFinite)) return

    const map = this.map
    const inPenalty = p.penaltyUntil > now
    const canSprint = sprint && p.stamina > 2 && !inPenalty
    const maxSpeed = canSprint
      ? RULES.PLAYER_SPRINT_SPEED
      : inPenalty
        ? RULES.PLAYER_WALK_SPEED * 0.78
        : RULES.PLAYER_WALK_SPEED
    const dx = x - actor.x
    const dz = z - actor.z
    const dist = Math.hypot(dx, dz)

    // Anti-teleport clamp while keeping local feel responsive
    const maxStep = maxSpeed * 0.25 + 0.55
    let nx = x
    let nz = z
    if (dist > maxStep) {
      nx = actor.x + (dx / dist) * maxStep
      nz = actor.z + (dz / dist) * maxStep
    }

    const pos = { x: actor.x, z: actor.z }
    moveWithCollision(map.boxes, map.halfW, map.halfD, pos, nx - actor.x, nz - actor.z)
    actor.x = pos.x
    actor.z = pos.z
    actor.yaw = wrapAngle(yaw)
    actor.spd = clamp(spd, 0, maxSpeed)

    // Stamina drain / regen
    if (canSprint && actor.spd > RULES.PLAYER_WALK_SPEED + 0.2) {
      p.stamina = clamp(p.stamina - RULES.STAMINA_DRAIN_PER_SEC * 0.055, 0, 100)
    } else {
      p.stamina = clamp(p.stamina + RULES.STAMINA_REGEN_PER_SEC * 0.055, 0, 100)
    }
  }

  handleSteal(playerId: string, lootId: number, now = Date.now()): boolean {
    if (this.phase !== 'play') return false
    const p = this.players.find((q) => q.id === playerId)
    if (!p || !p.alive) return false
    const actor = this.actors[p.slot]
    if (!actor || !actor.alive) return false
    if (this.takenLoot.has(lootId)) return false

    const map = this.map
    const item = map.loot[lootId]
    if (!item) return false
    if (dist2(actor.x, actor.z, item.x, item.z) > RULES.STEAL_RANGE + 0.35) return false

    const isHot = lootId === this.hotLootId
    const gained = item.points + (isHot ? 1 : 0)
    this.takenLoot.set(lootId, now + RULES.LOOT_RESPAWN_MS)
    if (isHot) this.rotateHotLoot(now)
    p.score += gained
    p.lastStealAt = now
    actor.action = 1
    actor.actionUntil = now + 650

    // Reward bonus bullet every AMMO_REFILL_SCORE points
    const newTier = Math.floor(p.score / RULES.AMMO_REFILL_SCORE)
    let gotAmmo = false
    if (newTier > p.ammoEarnedTier) {
      const before = p.ammo
      p.ammo = Math.min(RULES.MAX_AMMO, p.ammo + (newTier - p.ammoEarnedTier))
      p.ammoEarnedTier = newTier
      gotAmmo = p.ammo > before
    }

    if (isHot || gotAmmo) {
      p.feedback = {
        id: this.nextEventId,
        kind: 'ok',
        text: isHot
          ? `🔥 搶走焦點大獎「${item.label}」+${gained} 分${gotAmmo ? ' · 🔫 +1彈' : ''}！`
          : `🔫 偷滿分數！補充 1 發子彈！`,
      }
    }

    this.pushEvent({
      at: now,
      type: 'steal',
      x: item.x,
      z: item.z,
      actorName: p.name,
      itemLabel: item.label,
      points: gained,
      ...(isHot ? { hot: true } : {}),
    })
    return true
  }

  handleDraw(playerId: string, drawn: boolean, now = Date.now()) {
    if (this.phase !== 'play') return
    const p = this.players.find((q) => q.id === playerId)
    if (!p || !p.alive) return
    if (drawn && p.penaltyUntil > now) return
    p.weaponDrawn = drawn && p.ammo > 0
    const actor = this.actors[p.slot]
    if (actor && actor.alive) {
      actor.weapon = p.weaponDrawn ? 1 : 0
      actor.weaponUntil = 0
    }
  }

  handleEmote(playerId: string, now = Date.now()) {
    if (this.phase !== 'play') return
    const p = this.players.find((q) => q.id === playerId)
    if (!p || !p.alive) return
    const actor = this.actors[p.slot]
    if (!actor || !actor.alive) return
    p.weaponDrawn = false
    actor.weapon = 0
    actor.weaponUntil = 0
    actor.action = 3
    actor.actionUntil = now + 2400
  }

  private resolveTarget(
    shooterActor: InternalActor,
    aimYaw: number,
    maxRange: number,
    coneRad: number,
    hintSlot?: number
  ): InternalActor | null {
    const map = this.map
    // Check hintSlot first if valid and within generous aim window
    if (hintSlot !== undefined && hintSlot >= 0 && hintSlot < this.actors.length && hintSlot !== shooterActor.slot) {
      const candidate = this.actors[hintSlot]
      if (candidate.alive) {
        const d = dist2(shooterActor.x, shooterActor.z, candidate.x, candidate.z)
        const ang = Math.atan2(candidate.x - shooterActor.x, candidate.z - shooterActor.z)
        const tol = Math.max(coneRad, Math.atan2(0.55, Math.max(0.5, d)))
        if (d <= maxRange && Math.abs(wrapAngle(ang - aimYaw)) <= tol && hasLineOfSight(map.boxes, shooterActor.x, shooterActor.z, candidate.x, candidate.z, true)) {
          return candidate
        }
      }
    }

    let best: InternalActor | null = null
    let bestDist = maxRange
    for (const candidate of this.actors) {
      if (candidate.slot === shooterActor.slot || !candidate.alive) continue
      const d = dist2(shooterActor.x, shooterActor.z, candidate.x, candidate.z)
      if (d > bestDist) continue
      const ang = Math.atan2(candidate.x - shooterActor.x, candidate.z - shooterActor.z)
      const tol = Math.max(coneRad, Math.atan2(0.45, Math.max(0.5, d)))
      if (Math.abs(wrapAngle(ang - aimYaw)) <= tol && hasLineOfSight(map.boxes, shooterActor.x, shooterActor.z, candidate.x, candidate.z, true)) {
        best = candidate
        bestDist = d
      }
    }
    return best
  }

  private applyNpcPenalty(p: InternalPlayer, actor: InternalActor, hit: InternalActor, weapon: 'gun' | 'stab', now: number) {
    p.npcKills++
    const lost = Math.min(p.score, RULES.NPC_KILL_PENALTY_SCORE)
    p.score = Math.max(0, p.score - RULES.NPC_KILL_PENALTY_SCORE)
    p.penaltyUntil = now + RULES.NPC_KILL_PENALTY_MS
    p.weaponDrawn = false
    p.feedback = {
      id: this.nextEventId,
      kind: 'bad',
      text: `❌ 殺錯無辜 NPC！${lost > 0 ? `扣 ${lost} 分 · ` : ''}禁武暴露 ${RULES.NPC_KILL_PENALTY_MS / 1000} 秒`,
    }
    this.pushEvent({
      at: now,
      type: 'npc_kill',
      x: actor.x,
      z: actor.z,
      tx: hit.x,
      tz: hit.z,
      actorName: p.name,
      points: lost,
      weapon,
    })
  }

  handleShoot(playerId: string, aimYaw: number, targetSlot?: number, now = Date.now()): boolean {
    if (this.phase !== 'play') return false
    const p = this.players.find((q) => q.id === playerId)
    if (!p || !p.alive || p.ammo <= 0) return false
    if (p.penaltyUntil > now) return false
    if (now - p.lastShootAt < RULES.SHOOT_COOLDOWN_MS) return false

    const actor = this.actors[p.slot]
    if (!actor || !actor.alive) return false

    p.ammo--
    p.lastShootAt = now
    if (p.ammo <= 0) p.weaponDrawn = false
    actor.yaw = wrapAngle(aimYaw)
    actor.weapon = 1
    actor.weaponUntil = now + 1600 // Weapon stays visibly exposed after firing!

    const hit = this.resolveTarget(actor, aimYaw, RULES.SHOOT_RANGE, 0.22, targetSlot)
    if (hit) {
      hit.alive = false
      hit.deathAt = now
      hit.deathDir = aimYaw
      hit.spd = 0
      if (hit.playerId) {
        const victim = this.players.find((q) => q.id === hit.playerId)
        if (victim) {
          victim.alive = false
          victim.reason = '中槍出局'
          victim.killedBy = p.name
          victim.eliminatedAt = now
          p.kills++
          p.feedback = { id: this.nextEventId, kind: 'ok', text: `🎯 一槍淘汰真人：${victim.name}！` }
          this.pushEvent({
            at: now,
            type: 'kill',
            x: actor.x,
            z: actor.z,
            tx: hit.x,
            tz: hit.z,
            actorName: p.name,
            targetName: victim.name,
            weapon: 'gun',
          })
          this.checkWin(now)
        }
      } else {
        this.applyNpcPenalty(p, actor, hit, 'gun', now)
      }
    } else {
      const ex = actor.x + Math.sin(aimYaw) * 9
      const ez = actor.z + Math.cos(aimYaw) * 9
      this.pushEvent({
        at: now,
        type: 'shoot',
        x: actor.x,
        z: actor.z,
        tx: ex,
        tz: ez,
        actorName: p.name,
        weapon: 'gun',
      })
    }
    return true
  }

  handleStab(playerId: string, aimYaw: number, targetSlot?: number, now = Date.now()): boolean {
    if (this.phase !== 'play') return false
    const p = this.players.find((q) => q.id === playerId)
    if (!p || !p.alive) return false
    if (p.penaltyUntil > now) return false
    if (now - p.lastStabAt < RULES.STAB_COOLDOWN_MS) return false

    const actor = this.actors[p.slot]
    if (!actor || !actor.alive) return false

    p.lastStabAt = now
    actor.yaw = wrapAngle(aimYaw)
    actor.weapon = 2
    actor.weaponUntil = now + 750

    const hit = this.resolveTarget(actor, aimYaw, RULES.STAB_RANGE, RULES.STAB_CONE_RAD, targetSlot)
    if (hit) {
      hit.alive = false
      hit.deathAt = now
      hit.deathDir = aimYaw
      hit.spd = 0
      if (hit.playerId) {
        const victim = this.players.find((q) => q.id === hit.playerId)
        if (victim) {
          victim.alive = false
          victim.reason = '遭暗殺出局'
          victim.killedBy = p.name
          victim.eliminatedAt = now
          p.kills++
          p.feedback = { id: this.nextEventId, kind: 'ok', text: `🔪 無聲暗殺真人：${victim.name}！` }
          this.pushEvent({
            at: now,
            type: 'kill',
            x: actor.x,
            z: actor.z,
            tx: hit.x,
            tz: hit.z,
            actorName: p.name,
            targetName: victim.name,
            weapon: 'stab',
          })
          this.checkWin(now)
        }
      } else {
        this.applyNpcPenalty(p, actor, hit, 'stab', now)
      }
    } else {
      this.pushEvent({
        at: now,
        type: 'stab',
        x: actor.x,
        z: actor.z,
        actorName: p.name,
        weapon: 'stab',
      })
    }
    return true
  }

  getSnapshot(viewer: { role: 'host' | 'player'; playerId?: string }, now = Date.now()): RoomSnapshot {
    const isHost = viewer.role === 'host'
    const me = !isHost && viewer.playerId ? this.players.find((p) => p.id === viewer.playerId) : undefined
    const revealAll = this.phase === 'result'

    const players: PlayerPublic[] = this.players.map((p) => ({
      id: p.id,
      name: p.name,
      color: p.color,
      alive: p.alive,
      bot: p.bot,
      connected: p.connected,
      ...(revealAll || p === me
        ? {
            score: p.score,
            kills: p.kills,
            npcKills: p.npcKills,
            reason: p.reason,
            survivedSec: p.alive
              ? Math.max(0, Math.floor((now - this.roundStart) / 1000))
              : Math.max(0, Math.floor((p.eliminatedAt - this.roundStart) / 1000)),
          }
        : {}),
    }))

    // Host-only: compute who is currently in the elimination danger zone (lowest score)
    let dangerIds: string[] | undefined
    if (isHost && this.phase === 'play') {
      const alivePlayers = this.players.filter((p) => p.alive)
      if (alivePlayers.length >= 2) {
        const minScore = Math.min(...alivePlayers.map((p) => p.score))
        const maxScore = Math.max(...alivePlayers.map((p) => p.score))
        if (maxScore > minScore) {
          dangerIds = alivePlayers.filter((p) => p.score === minScore).map((p) => p.id)
        }
      }
    }

    const base: RoomSnapshot = {
      type: 'state',
      code: this.code,
      phase: this.phase,
      mapId: this.mapId,
      mapSize: this.mapSize,
      cap: this.cap,
      botFill: this.botFill,
      round: this.round,
      now,
      countdownEnd: this.countdownEnd,
      roundStart: this.roundStart,
      nextElimAt: this.nextElimAt,
      elimInterval: RULES.ELIM_INTERVAL_MS,
      aliveCount: this.players.filter((p) => p.alive).length,
      npcCount: this.actors.filter((a) => !a.playerId && a.alive).length,
      host: isHost,
      me: me?.id,
      mySlot: me ? me.slot : undefined,
      players,
      ...(dangerIds ? { dangerIds } : {}),
      winner: this.winner,
    }

    if (this.phase === 'countdown' || this.phase === 'play' || this.phase === 'result') {
      base.actors = this.actors.map((a): ActorSnapshot => {
        const owner = a.playerId ? this.players.find((p) => p.id === a.playerId) : undefined
        const penalized = !!owner && owner.penaltyUntil > now
        return {
          i: a.slot,
          x: +a.x.toFixed(2),
          z: +a.z.toFixed(2),
          yaw: +a.yaw.toFixed(3),
          spd: +a.spd.toFixed(2),
          alive: a.alive,
          deathAt: a.deathAt,
          deathDir: +a.deathDir.toFixed(2),
          weapon: a.weapon,
          action: a.action,
          ...(penalized ? { penalty: true } : {}),
          variant: a.variant,
          // TV Host gets crisp player nameplates above every human/bot player!
          // Phones NEVER receive other players' identity!
          ...(isHost && owner
            ? {
                name: owner.name,
                color: owner.color,
                pid: owner.id,
                bot: owner.bot,
              }
            : {}),
        }
      })

      base.takenLoot = Array.from(this.takenLoot.keys())
      base.hotLootId = this.hotLootId
      base.events = this.events.map((e) => {
        if (isHost || revealAll) return e
        // Strip secret identities from live phone feed so phones can't cheat
        if (e.type === 'steal' || e.type === 'whistle' || e.type === 'shoot' || e.type === 'stab' || e.type === 'npc_kill') {
          return { ...e, actorName: undefined, targetName: undefined }
        }
        return e
      })
    }

    if (me) {
      const whistleTarget = Math.max(me.lastStealAt + RULES.WHISTLE_IDLE_MS, me.lastWhistleAt + RULES.WHISTLE_REPEAT_MS)
      base.self = {
        score: me.score,
        ammo: me.ammo,
        maxAmmo: RULES.MAX_AMMO,
        stamina: Math.round(me.stamina),
        whistleIn: Math.max(0, whistleTarget - now),
        stabReadyIn: Math.max(0, me.lastStabAt + RULES.STAB_COOLDOWN_MS - now),
        shootReadyIn: Math.max(0, me.lastShootAt + RULES.SHOOT_COOLDOWN_MS - now),
        penaltyIn: Math.max(0, me.penaltyUntil - now),
        weaponDrawn: me.weaponDrawn,
        alive: me.alive,
        reason: me.reason,
        killedBy: me.killedBy,
        kills: me.kills,
        npcKills: me.npcKills,
        feedback: me.feedback,
      }
    }

    return base
  }
}
