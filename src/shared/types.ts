export type MapId = 'office' | 'christmas' | 'gas'
export type MapSize = 'compact' | 'full'
export type Phase = 'lobby' | 'countdown' | 'play' | 'result'

export const PLAYER_COLORS = [
  '#51f2c5', // 薄荷綠
  '#ffd03b', // 檸檬黃
  '#ff6b8b', // 蜜桃粉
  '#a892ff', // 薰衣草紫
  '#58c9ff', // 天空藍
  '#ff8a4c', // 蜜柑橙
  '#7df96b', // 青檸綠
  '#f472b6', // 莓果紅
  '#fde047', // 暖金黃
  '#38bdf8', // 冰川藍
] as const

export interface RectBox {
  x: number
  z: number
  w: number // half-width
  d: number // half-depth
  h: number // height in meters
  kind:
    | 'wall'
    | 'glass'
    | 'desk'
    | 'table'
    | 'counter'
    | 'rack'
    | 'tree'
    | 'pump'
    | 'van'
    | 'sofa'
    | 'pillar'
    | 'shelf'
    | 'fireplace'
    | 'piano'
    | 'kitchen'
    | 'fridge'
    | 'bookshelf'
    | 'barrel'
    | 'plant'
    | 'cubicle'
    | 'car'
    | 'vending'
  color?: number
  blocksSight: boolean
}

export interface RoomZone {
  name: string
  x: number
  z: number
  w: number
  d: number
  floorColor: number
}

export interface LootDef {
  id: number
  x: number
  y: number
  z: number
  kind: 'laptop' | 'file' | 'gold' | 'gift' | 'champagne' | 'cash' | 'drink' | 'trophy' | 'drive' | 'snack'
  label: string
  points: 1 | 2 | 3
}

export interface Waypoint {
  x: number
  z: number
  faceX?: number
  faceZ?: number
  pause?: boolean
}

export interface MapData {
  id: MapId
  size: MapSize
  name: string
  subtitle: string
  halfW: number
  halfD: number
  skyColor: number
  ambientColor: number
  floorColor: number
  wallColor: number
  accentColor: number
  zones: RoomZone[]
  boxes: RectBox[]
  loot: LootDef[]
  waypoints: Waypoint[]
  edges: number[][]
  spawnPoints: { x: number; z: number; yaw: number }[]
}

export interface ActorSnapshot {
  i: number // shuffled actor slot index
  x: number
  z: number
  yaw: number
  spd: number
  alive: boolean
  deathAt: number
  deathDir: number
  weapon: 0 | 1 | 2 // 0=none, 1=gun drawn, 2=stabbing
  action: 0 | 1 | 2 | 3 // 0=none, 1=stealing, 2=whistling, 3=blending/chatting
  penalty?: boolean // exposed red alert after killing an innocent NPC
  variant: number
  // Host-only fields (stripped before sending to player phones!)
  name?: string
  color?: string
  pid?: string
  bot?: boolean
}

export interface PlayerPublic {
  id: string
  name: string
  color: string
  alive: boolean
  bot: boolean
  connected: boolean
  // Only populated on result screen or for self / host summary
  score?: number
  kills?: number
  npcKills?: number
  reason?: string
  survivedSec?: number
}

export interface GameEvent {
  id: number
  at: number
  type: 'steal' | 'whistle' | 'shoot' | 'stab' | 'kill' | 'npc_kill' | 'elim' | 'tie'
  x: number
  z: number
  tx?: number
  tz?: number
  actorName?: string
  targetName?: string
  itemLabel?: string
  points?: number
  count?: number
  hot?: boolean
  weapon?: 'gun' | 'stab'
}

export interface SelfPrivate {
  score: number
  ammo: number
  maxAmmo: number
  stamina: number // 0..100
  whistleIn: number // ms until whistle
  stabReadyIn: number // ms
  shootReadyIn: number // ms
  penaltyIn: number // ms remaining for NPC mis-kill weapon lock + exposure
  weaponDrawn: boolean
  alive: boolean
  reason: string
  killedBy: string
  kills: number
  npcKills: number
  feedback?: { id: number; kind: 'ok' | 'bad'; text: string }
}

export interface RoomSnapshot {
  type: 'state'
  code: string
  phase: Phase
  mapId: MapId
  mapSize: MapSize
  cap: number
  botFill: number
  round: number
  now: number
  countdownEnd: number
  roundStart: number
  nextElimAt: number
  elimInterval: number
  aliveCount: number
  npcCount: number
  host: boolean
  me?: string
  mySlot?: number
  players: PlayerPublic[]
  actors?: ActorSnapshot[]
  takenLoot?: number[]
  hotLootId?: number
  dangerIds?: string[] // Host-only: alive players currently tied for lowest score
  events?: GameEvent[]
  self?: SelfPrivate
  winner?: {
    id: string
    name: string
    color: string
    score: number
    kills: number
    title: string
  }
}

export type ClientMsg =
  | { type: 'hello'; role: 'host' | 'player'; token?: string; name?: string; color?: string }
  | { type: 'config'; mapId?: MapId; cap?: number; botFill?: number }
  | { type: 'profile'; name: string; color: string }
  | { type: 'kick'; playerId: string }
  | { type: 'start' }
  | { type: 'lobby' }
  | { type: 'move'; x: number; z: number; yaw: number; spd: number; sprint: boolean }
  | { type: 'steal'; lootId: number }
  | { type: 'draw'; drawn: boolean }
  | { type: 'shoot'; yaw: number; targetSlot?: number }
  | { type: 'stab'; yaw: number; targetSlot?: number }
  | { type: 'emote' }
  | { type: 'leave' }
  | { type: 'ping'; t: number }
