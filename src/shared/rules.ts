import type { MapData } from './types'

// Act Normal: Steal or Die authentic tuning constants
export const RULES = {
  COUNTDOWN_MS: 4500,
  ELIM_INTERVAL_MS: 60_000, // Every 60 seconds lowest hidden score is eliminated!
  WHISTLE_IDLE_MS: 25_000, // Whistle if you haven't stolen in 25s
  WHISTLE_REPEAT_MS: 10_000,
  LOOT_RESPAWN_MS: 28_000,
  STEAL_RANGE: 2.25,
  STAB_RANGE: 1.95,
  STAB_CONE_RAD: 1.05,
  STAB_COOLDOWN_MS: 4_000,
  SHOOT_RANGE: 14.5,
  SHOOT_COOLDOWN_MS: 1_100,
  START_AMMO: 2,
  MAX_AMMO: 3,
  AMMO_REFILL_SCORE: 6, // Bonus bullet every 6 stolen points (up to MAX_AMMO)
  NPC_WALK_SPEED: 1.85,
  PLAYER_WALK_SPEED: 2.15,
  PLAYER_SPRINT_SPEED: 3.65,
  STAMINA_DRAIN_PER_SEC: 34,
  STAMINA_REGEN_PER_SEC: 18,
  MIN_PLAYERS: 2,
  MAX_PLAYERS: 10,
  DEFAULT_CAP: 7,
  STEAL_SOUND_RANGE: 8.5,
  WHISTLE_SOUND_RANGE: 11.0,
  NPC_KILL_PENALTY_SCORE: 2, // Lose 2 hidden points when killing an innocent NPC
  NPC_KILL_PENALTY_MS: 5_000, // 5s weapon lock + red exposure + no sprint
  HOT_LOOT_ROTATE_MS: 18_000, // Spotlight bonus loot rotates every 18s
} as const

export const wrapAngle = (a: number): number => Math.atan2(Math.sin(a), Math.cos(a))
export const clamp = (v: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, v))
export const dist2 = (ax: number, az: number, bx: number, bz: number): number => Math.hypot(ax - bx, az - bz)

export function npcCountForLobby(playerCount: number, size: 'compact' | 'full'): number {
  const base = size === 'compact' ? 14 : 22
  return Math.min(34, base + Math.max(2, playerCount))
}

export function findNearestLoot(
  map: MapData,
  x: number,
  z: number,
  yaw: number,
  takenSet: Set<number>
): number {
  let best = -1
  let bestDist = RULES.STEAL_RANGE
  for (const item of map.loot) {
    if (takenSet.has(item.id)) continue
    const d = dist2(x, z, item.x, item.z)
    if (d >= bestDist) continue
    const ang = Math.atan2(item.x - x, item.z - z)
    // Allow stealing if reasonably facing or very close
    if (d < 1.15 || Math.abs(wrapAngle(ang - yaw)) < 1.25) {
      best = item.id
      bestDist = d
    }
  }
  return best
}

// Dijkstra shortest path on the map's waypoint graph
export function shortestPath(map: MapData, startIdx: number, endIdx: number): number[] {
  const n = map.waypoints.length
  if (startIdx === endIdx || startIdx < 0 || endIdx < 0 || startIdx >= n || endIdx >= n) return [startIdx]
  const dist = new Float64Array(n).fill(Infinity)
  const prev = new Int32Array(n).fill(-1)
  const visited = new Uint8Array(n)
  dist[startIdx] = 0

  for (let step = 0; step < n; step++) {
    let u = -1
    let best = Infinity
    for (let i = 0; i < n; i++) {
      if (!visited[i] && dist[i] < best) {
        best = dist[i]
        u = i
      }
    }
    if (u === -1 || u === endIdx) break
    visited[u] = 1
    const wu = map.waypoints[u]
    for (const v of map.edges[u]) {
      if (visited[v]) continue
      const wv = map.waypoints[v]
      const nd = best + Math.hypot(wu.x - wv.x, wu.z - wv.z)
      if (nd < dist[v]) {
        dist[v] = nd
        prev[v] = u
      }
    }
  }

  if (prev[endIdx] === -1) return [startIdx]
  const out: number[] = []
  for (let cur = endIdx; cur !== -1; cur = prev[cur]) {
    out.push(cur)
  }
  out.reverse()
  return out
}

export function createSeededRng(seed: number): () => number {
  let s = seed >>> 0
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0
    return s / 4294967296
  }
}
