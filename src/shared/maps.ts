import type { LootDef, MapData, MapId, MapSize, RectBox, RoomZone, Waypoint } from './types'

export const PLAYER_RADIUS = 0.34

export const MAP_META: Record<MapId, { name: string; subtitle: string }> = {
  office: { name: '現代辦公室', subtitle: '會議室 · 老闆房 · 茶水間 · 機房' },
  christmas: { name: '聖誕派對屋', subtitle: '巨型聖誕樹 · 宴會廳 · 火爐客廳 · 酒吧' },
  gas: { name: '夜間油站', subtitle: '便利店貨架 · 收銀台 · 戶外油泵' },
}

export function isFreePoint(boxes: RectBox[], halfW: number, halfD: number, x: number, z: number, r = PLAYER_RADIUS): boolean {
  if (Math.abs(x) > halfW - r - 0.1 || Math.abs(z) > halfD - r - 0.1) return false
  for (const b of boxes) {
    if (Math.abs(x - b.x) < b.w + r && Math.abs(z - b.z) < b.d + r) return false
  }
  return true
}

export function hasLineOfSight(
  boxes: RectBox[],
  ax: number,
  az: number,
  bx: number,
  bz: number,
  sightOnly = true,
  pad = 0
): boolean {
  const dx = bx - ax
  const dz = bz - az
  for (const q of boxes) {
    if (sightOnly && !q.blocksSight) continue
    let lo = 0
    let hi = 1
    // X slab
    const hw = q.w + pad
    if (Math.abs(dx) < 1e-7) {
      if (Math.abs(ax - q.x) > hw) continue
    } else {
      const t1 = (q.x - hw - ax) / dx
      const t2 = (q.x + hw - ax) / dx
      lo = Math.max(lo, Math.min(t1, t2))
      hi = Math.min(hi, Math.max(t1, t2))
      if (lo > hi) continue
    }
    // Z slab
    const hd = q.d + pad
    if (Math.abs(dz) < 1e-7) {
      if (Math.abs(az - q.z) > hd) continue
    } else {
      const t1 = (q.z - hd - az) / dz
      const t2 = (q.z + hd - az) / dz
      lo = Math.max(lo, Math.min(t1, t2))
      hi = Math.min(hi, Math.max(t1, t2))
      if (lo > hi) continue
    }
    if (lo <= hi && hi >= 0 && lo <= 1) return false
  }
  return true
}

export function moveWithCollision(
  boxes: RectBox[],
  halfW: number,
  halfD: number,
  pos: { x: number; z: number },
  dx: number,
  dz: number,
  r = PLAYER_RADIUS
): void {
  const steps = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 0.14))
  const sx = dx / steps
  const sz = dz / steps
  for (let i = 0; i < steps; i++) {
    if (isFreePoint(boxes, halfW, halfD, pos.x + sx, pos.z, r)) pos.x += sx
    if (isFreePoint(boxes, halfW, halfD, pos.x, pos.z + sz, r)) pos.z += sz
  }
}

// Helper to add a wall segment with optional doorway gap
function wallH(
  boxes: RectBox[],
  z: number,
  x1: number,
  x2: number,
  doorAt?: number,
  doorW = 2.6,
  kind: 'wall' | 'glass' = 'wall',
  h = 2.9
) {
  const thick = 0.18
  if (doorAt === undefined) {
    boxes.push({ x: (x1 + x2) / 2, z, w: Math.abs(x2 - x1) / 2, d: thick, h, kind, blocksSight: kind === 'wall' })
    return
  }
  const leftEnd = doorAt - doorW / 2
  const rightStart = doorAt + doorW / 2
  if (leftEnd - x1 > 0.3) {
    boxes.push({ x: (x1 + leftEnd) / 2, z, w: (leftEnd - x1) / 2, d: thick, h, kind, blocksSight: kind === 'wall' })
  }
  if (x2 - rightStart > 0.3) {
    boxes.push({ x: (rightStart + x2) / 2, z, w: (x2 - rightStart) / 2, d: thick, h, kind, blocksSight: kind === 'wall' })
  }
}

function wallV(
  boxes: RectBox[],
  x: number,
  z1: number,
  z2: number,
  doorAt?: number,
  doorW = 2.6,
  kind: 'wall' | 'glass' = 'wall',
  h = 2.9
) {
  const thick = 0.18
  if (doorAt === undefined) {
    boxes.push({ x, z: (z1 + z2) / 2, w: thick, d: Math.abs(z2 - z1) / 2, h, kind, blocksSight: kind === 'wall' })
    return
  }
  const topEnd = doorAt - doorW / 2
  const botStart = doorAt + doorW / 2
  if (topEnd - z1 > 0.3) {
    boxes.push({ x, z: (z1 + topEnd) / 2, w: thick, d: (topEnd - z1) / 2, h, kind, blocksSight: kind === 'wall' })
  }
  if (z2 - botStart > 0.3) {
    boxes.push({ x, z: (botStart + z2) / 2, w: thick, d: (z2 - botStart) / 2, h, kind, blocksSight: kind === 'wall' })
  }
}

function buildGraph(boxes: RectBox[], halfW: number, halfD: number, waypoints: Waypoint[]): number[][] {
  // Add corner clearance nodes around furniture so aisles and back-sides of tables always connect cleanly
  for (const b of boxes) {
    if (b.kind === 'wall' || b.kind === 'glass') continue
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const cx = b.x + sx * (b.w + 0.78)
        const cz = b.z + sz * (b.d + 0.78)
        if (isFreePoint(boxes, halfW, halfD, cx, cz, 0.42)) {
          if (!waypoints.some((w) => Math.hypot(w.x - cx, w.z - cz) < 0.85)) {
            waypoints.push({ x: cx, z: cz })
          }
        }
      }
    }
  }

  const valid = waypoints.filter((w) => isFreePoint(boxes, halfW, halfD, w.x, w.z, 0.38))
  const buildEdges = (pts: Waypoint[]) => {
    const e: number[][] = pts.map(() => [])
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i]
        const b = pts[j]
        if (Math.hypot(a.x - b.x, a.z - b.z) > 12.5) continue
        if (hasLineOfSight(boxes, a.x, a.z, b.x, b.z, false, 0.34)) {
          e[i].push(j)
          e[j].push(i)
        }
      }
    }
    return e
  }

  const rawEdges = buildEdges(valid)
  // Keep the largest connected component so 100% of waypoints are mutually reachable
  const visited = new Uint8Array(valid.length)
  let bestComp: number[] = []
  for (let i = 0; i < valid.length; i++) {
    if (visited[i]) continue
    const comp: number[] = []
    const q = [i]
    visited[i] = 1
    while (q.length) {
      const u = q.shift()!
      comp.push(u)
      for (const v of rawEdges[u]) {
        if (!visited[v]) {
          visited[v] = 1
          q.push(v)
        }
      }
    }
    if (comp.length > bestComp.length) bestComp = comp
  }

  const kept = bestComp.map((i) => valid[i])
  waypoints.length = 0
  waypoints.push(...kept)
  return buildEdges(waypoints)
}

function buildOffice(size: MapSize): MapData {
  const full = size === 'full'
  const halfW = full ? 16.5 : 12.5
  const halfD = full ? 12.0 : 9.2
  const s = full ? 1 : 0.76

  const boxes: RectBox[] = []
  const zones: RoomZone[] = [
    { name: '會議室', x: -halfW + 5.2 * s, z: -halfD + 4.1 * s, w: 5.1 * s, d: 4.0 * s, floorColor: 0xdbe4ef },
    { name: '老闆房', x: halfW - 4.8 * s, z: -halfD + 4.1 * s, w: 4.7 * s, d: 4.0 * s, floorColor: 0xe6ddd0 },
    { name: '茶水間', x: -halfW + 4.8 * s, z: halfD - 4.0 * s, w: 4.7 * s, d: 3.9 * s, floorColor: 0xefe3d4 },
    { name: '機房', x: halfW - 4.8 * s, z: halfD - 4.0 * s, w: 4.7 * s, d: 3.9 * s, floorColor: 0xcfd7e3 },
  ]

  // Room divider walls with wide doorways so corridors connect every room cleanly
  const nwX = -halfW + 10.2 * s
  const nwZ = -halfD + 8.0 * s
  wallV(boxes, nwX, -halfD, nwZ, -halfD + 4.4 * s, 2.7, 'glass')
  wallH(boxes, nwZ, -halfW, nwX, -halfW + 5.2 * s, 2.7, 'wall')

  const neX = halfW - 9.4 * s
  const neZ = -halfD + 8.0 * s
  wallV(boxes, neX, -halfD, neZ, -halfD + 4.2 * s, 2.7, 'wall')
  wallH(boxes, neZ, neX, halfW, halfW - 4.8 * s, 2.7, 'glass')

  const swX = -halfW + 9.4 * s
  const swZ = halfD - 7.8 * s
  wallV(boxes, swX, swZ, halfD, halfD - 3.8 * s, 2.7, 'wall')
  wallH(boxes, swZ, -halfW, swX, -halfW + 4.8 * s, 2.7, 'wall')

  const seX = halfW - 9.4 * s
  const seZ = halfD - 7.8 * s
  wallV(boxes, seX, seZ, halfD, halfD - 3.8 * s, 2.7, 'wall')
  wallH(boxes, seZ, seX, halfW, halfW - 4.8 * s, 2.7, 'wall')

  const loot: LootDef[] = []
  const addLoot = (x: number, y: number, z: number, kind: LootDef['kind'], label: string, points: 1 | 2 | 3) => {
    loot.push({ id: loot.length, x, y, z, kind, label, points })
  }

  // NW Conference room table
  const confX = -halfW + 4.8 * s
  const confZ = -halfD + 3.9 * s
  boxes.push({ x: confX, z: confZ, w: 2.3 * s, d: 1.05 * s, h: 0.78, kind: 'table', color: 0x8f6b4b, blocksSight: false })
  addLoot(confX - 1.3 * s, 0.85, confZ - 0.35, 'laptop', '手提電腦', 2)
  addLoot(confX + 1.3 * s, 0.85, confZ + 0.35, 'file', '機密文件', 1)
  addLoot(confX, 0.85, confZ, 'gold', '機密金碟', 3)

  // NE Boss office desk + shelf
  const bossX = halfW - 4.2 * s
  const bossZ = -halfD + 3.5 * s
  boxes.push({ x: bossX, z: bossZ, w: 1.75 * s, d: 0.85 * s, h: 0.8, kind: 'desk', color: 0x6f4a32, blocksSight: false })
  addLoot(bossX - 0.7 * s, 0.86, bossZ, 'laptop', '老闆筆電', 2)
  addLoot(bossX + 0.75 * s, 0.88, bossZ, 'trophy', '黃金獎盃', 3)
  boxes.push({ x: halfW - 1.0, z: -halfD + 1.4 * s, w: 0.55, d: 1.1, h: 1.8, kind: 'shelf', color: 0x5c3c28, blocksSight: true })
  addLoot(halfW - 1.1, 1.05, -halfD + 1.4 * s, 'file', '保險箱文件', 2)

  // SW Pantry counter + sofa
  const panX = -halfW + 2.2 * s
  const panZ = halfD - 2.3 * s
  boxes.push({ x: panX, z: panZ, w: 1.5 * s, d: 0.65, h: 0.9, kind: 'counter', color: 0xf1ece3, blocksSight: false })
  addLoot(panX - 0.5 * s, 0.96, panZ, 'drink', '精品咖啡豆', 1)
  addLoot(panX + 0.6 * s, 0.96, panZ, 'snack', '手工餅乾', 1)
  boxes.push({ x: -halfW + 6.0 * s, z: halfD - 2.6 * s, w: 1.2 * s, d: 0.7, h: 0.72, kind: 'sofa', color: 0x3b8278, blocksSight: false })
  addLoot(-halfW + 6.0 * s, 0.78, halfD - 2.6 * s, 'file', '門禁卡', 2)

  // SE Server room racks
  const srvX = halfW - 4.5 * s
  const srvZ = halfD - 3.6 * s
  boxes.push({ x: srvX - 1.5 * s, z: srvZ, w: 0.65, d: 1.5 * s, h: 1.95, kind: 'rack', color: 0x2a3444, blocksSight: true })
  boxes.push({ x: srvX + 1.5 * s, z: srvZ, w: 0.65, d: 1.5 * s, h: 1.95, kind: 'rack', color: 0x2a3444, blocksSight: true })
  addLoot(srvX - 1.45 * s, 1.0, srvZ + 0.6, 'drive', '加密硬碟', 2)
  addLoot(srvX + 1.45 * s, 1.0, srvZ - 0.6, 'gold', '核心晶片', 3)
  addLoot(srvX + 1.45 * s, 1.0, srvZ + 0.6, 'drive', '備份磁碟', 1)

  // Central open office desk islands
  const centralDesks: [number, number][] = full
    ? [
        [-3.2, -3.4],
        [3.2, -3.4],
        [-3.2, 3.4],
        [3.2, 3.4],
        [0, 0],
      ]
    : [
        [-2.3, -2.2],
        [2.3, -2.2],
        [-2.3, 2.2],
        [2.3, 2.2],
      ]

  centralDesks.forEach(([dx, dz], idx) => {
    const isCenter = dx === 0 && dz === 0
    boxes.push({
      x: dx,
      z: dz,
      w: isCenter ? 1.5 : 1.45 * s,
      d: isCenter ? 1.1 : 0.85 * s,
      h: 0.76,
      kind: 'desk',
      color: isCenter ? 0x62748e : 0xe5e0d8,
      blocksSight: false,
    })
    addLoot(dx - 0.65 * s, 0.84, dz, idx % 2 === 0 ? 'laptop' : 'file', idx % 2 === 0 ? '手提電腦' : '合約文件', idx % 2 === 0 ? 2 : 1)
    addLoot(dx + 0.65 * s, 0.84, dz, isCenter ? 'trophy' : 'file', isCenter ? '大廳金像' : '備忘錄', isCenter ? 3 : 1)
  })

  // Corridor pillars for natural cover
  if (full) {
    for (const [px, pz] of [
      [0, -7.8],
      [0, 7.8],
      [-9.8, 0],
      [9.8, 0],
    ]) {
      boxes.push({ x: px, z: pz, w: 0.55, d: 0.55, h: 3.0, kind: 'pillar', color: 0xcbd5e1, blocksSight: true })
    }
  }

  // Corridor / peripheral side tables with extra loot
  for (const [tx, tz, lbl, pt] of [
    [0, -halfD + 1.1, '印表機密件', 1],
    [0, halfD - 1.1, '接待處鎖匙', 2],
    [-halfW + 1.1, 0, '快遞包裹', 1],
    [halfW - 1.1, 0, '外賣盒', 1],
  ] as [number, number, string, 1 | 2 | 3][]) {
    boxes.push({ x: tx, z: tz, w: 0.7, d: 0.5, h: 0.76, kind: 'table', color: 0xd9d2c5, blocksSight: false })
    addLoot(tx, 0.84, tz, pt === 2 ? 'cash' : 'file', lbl, pt)
  }

  // Waypoints: corridor spine + doorways + room interiors + desk sides
  const waypoints: Waypoint[] = [
    // Main cross corridors
    { x: 0, z: -halfD + 2.7 },
    { x: 0, z: -5.4 * s },
    { x: 0, z: -2.2 * s },
    { x: 0, z: 2.2 * s },
    { x: 0, z: 5.4 * s },
    { x: 0, z: halfD - 2.7 },
    { x: -halfW + 2.4, z: 0 },
    { x: -6.8 * s, z: 0 },
    { x: -3.2 * s, z: 0 },
    { x: 3.2 * s, z: 0 },
    { x: 6.8 * s, z: 0 },
    { x: halfW - 2.4, z: 0 },

    // Doorway thresholds
    { x: nwX, z: -halfD + 4.4 * s },
    { x: -halfW + 5.2 * s, z: nwZ },
    { x: neX, z: -halfD + 4.2 * s },
    { x: halfW - 4.8 * s, z: neZ },
    { x: swX, z: halfD - 3.8 * s },
    { x: -halfW + 4.8 * s, z: swZ },
    { x: seX, z: halfD - 3.8 * s },
    { x: halfW - 4.8 * s, z: seZ },

    // Conference Room
    { x: confX - 2.2 * s, z: confZ + 1.9 * s, faceX: confX, faceZ: confZ, pause: true },
    { x: confX, z: confZ + 2.1 * s, faceX: confX, faceZ: confZ, pause: true },
    { x: confX + 2.4 * s, z: confZ + 1.8 * s, faceX: confX, faceZ: confZ, pause: true },
    { x: confX, z: confZ - 2.0 * s, faceX: confX, faceZ: confZ, pause: true },
    { x: confX + 2.8 * s, z: confZ - 1.8 * s, faceX: confX, faceZ: confZ, pause: true },

    // Boss Room
    { x: bossX - 2.2 * s, z: bossZ + 1.8 * s, faceX: bossX, faceZ: bossZ, pause: true },
    { x: bossX, z: bossZ + 2.0 * s, faceX: bossX, faceZ: bossZ, pause: true },
    { x: bossX + 1.8 * s, z: bossZ + 2.0 * s, faceX: bossX, faceZ: bossZ, pause: true },
    { x: bossX - 2.2 * s, z: bossZ - 1.4 * s, faceX: bossX, faceZ: bossZ, pause: true },

    // Pantry
    { x: panX + 0.5 * s, z: panZ - 1.6 * s, faceX: panX, faceZ: panZ, pause: true },
    { x: panX + 2.6 * s, z: panZ - 1.8 * s, faceX: panX, faceZ: panZ, pause: true },
    { x: -halfW + 5.6 * s, z: halfD - 4.6 * s, faceX: -halfW + 6.0 * s, faceZ: halfD - 2.6 * s, pause: true },
    { x: -halfW + 7.2 * s, z: halfD - 5.2 * s },

    // Server Room
    { x: srvX, z: srvZ - 2.0 * s, faceX: srvX, faceZ: srvZ, pause: true },
    { x: srvX, z: srvZ + 1.9 * s, faceX: srvX, faceZ: srvZ, pause: true },
    { x: srvX, z: srvZ, faceX: srvX + 1.5 * s, faceZ: srvZ, pause: true },
    { x: halfW - 7.0 * s, z: halfD - 5.2 * s },
  ]

  // Add pause points beside each central desk
  for (const [dx, dz] of centralDesks) {
    waypoints.push({ x: dx, z: dz - 1.75, faceX: dx, faceZ: dz, pause: true })
    waypoints.push({ x: dx, z: dz + 1.75, faceX: dx, faceZ: dz, pause: true })
    waypoints.push({ x: dx - 2.1 * s, z: dz, faceX: dx, faceZ: dz, pause: true })
    waypoints.push({ x: dx + 2.1 * s, z: dz, faceX: dx, faceZ: dz, pause: true })
  }

  const edges = buildGraph(boxes, halfW, halfD, waypoints)
  const spawnPoints = waypoints.map((w) => ({
    x: w.x,
    z: w.z,
    yaw: w.faceX !== undefined ? Math.atan2(w.faceX - w.x, w.faceZ! - w.z) : 0,
  }))

  return {
    id: 'office',
    size,
    name: MAP_META.office.name,
    subtitle: MAP_META.office.subtitle,
    halfW,
    halfD,
    skyColor: 0x1c2538,
    ambientColor: 0xfff5e8,
    floorColor: 0xe9edf2,
    wallColor: 0xf4f6f9,
    accentColor: 0x3b82f6,
    zones,
    boxes,
    loot,
    waypoints,
    edges,
    spawnPoints,
  }
}

function buildChristmas(size: MapSize): MapData {
  const full = size === 'full'
  const halfW = full ? 16.5 : 12.5
  const halfD = full ? 12.0 : 9.2
  const s = full ? 1 : 0.76

  const boxes: RectBox[] = []
  const zones: RoomZone[] = [
    { name: '宴會廳', x: -halfW + 5.2 * s, z: -halfD + 4.1 * s, w: 5.1 * s, d: 4.0 * s, floorColor: 0x7c3b36 },
    { name: '火爐客廳', x: halfW - 4.8 * s, z: -halfD + 4.1 * s, w: 4.7 * s, d: 4.0 * s, floorColor: 0x6b4b38 },
    { name: '派對酒吧', x: -halfW + 4.8 * s, z: halfD - 4.0 * s, w: 4.7 * s, d: 3.9 * s, floorColor: 0x4b3f63 },
    { name: '禮物庫房', x: halfW - 4.8 * s, z: halfD - 4.0 * s, w: 4.7 * s, d: 3.9 * s, floorColor: 0x3c5a4a },
  ]

  // Room dividers with warm wood walls and wide arch doorways
  const nwX = -halfW + 10.0 * s
  const nwZ = -halfD + 8.0 * s
  wallV(boxes, nwX, -halfD, nwZ, -halfD + 4.2 * s, 2.8, 'wall')
  wallH(boxes, nwZ, -halfW, nwX, -halfW + 5.0 * s, 2.8, 'wall')

  const neX = halfW - 9.4 * s
  const neZ = -halfD + 8.0 * s
  wallV(boxes, neX, -halfD, neZ, -halfD + 4.2 * s, 2.8, 'wall')
  wallH(boxes, neZ, neX, halfW, halfW - 4.8 * s, 2.8, 'wall')

  const swX = -halfW + 9.4 * s
  const swZ = halfD - 7.8 * s
  wallV(boxes, swX, swZ, halfD, halfD - 3.8 * s, 2.8, 'wall')
  wallH(boxes, swZ, -halfW, swX, -halfW + 4.8 * s, 2.8, 'wall')

  const seX = halfW - 9.4 * s
  const seZ = halfD - 7.8 * s
  wallV(boxes, seX, seZ, halfD, halfD - 3.8 * s, 2.8, 'wall')
  wallH(boxes, seZ, seX, halfW, halfW - 4.8 * s, 2.8, 'wall')

  const loot: LootDef[] = []
  const addLoot = (x: number, y: number, z: number, kind: LootDef['kind'], label: string, points: 1 | 2 | 3) => {
    loot.push({ id: loot.length, x, y, z, kind, label, points })
  }

  // Center Giant Christmas Tree!
  boxes.push({ x: 0, z: 0, w: 1.55, d: 1.55, h: 4.2, kind: 'tree', color: 0x1e6f43, blocksSight: true })
  addLoot(-1.95, 0.35, -1.2, 'gift', '聖誕大禮盒', 2)
  addLoot(1.95, 0.35, -1.2, 'gift', '神秘紅禮物', 2)
  addLoot(-1.95, 0.35, 1.2, 'gift', '絲帶禮盒', 1)
  addLoot(1.95, 0.35, 1.2, 'gold', '聖誕金星盒', 3)

  // NW Dining Hall banquet table
  const dinX = -halfW + 4.8 * s
  const dinZ = -halfD + 3.9 * s
  boxes.push({ x: dinX, z: dinZ, w: 2.4 * s, d: 1.0 * s, h: 0.78, kind: 'table', color: 0x9b2c2c, blocksSight: false })
  addLoot(dinX - 1.3 * s, 0.86, dinZ, 'champagne', '年份香檳', 2)
  addLoot(dinX, 0.86, dinZ, 'trophy', '金火雞擺設', 3)
  addLoot(dinX + 1.3 * s, 0.86, dinZ, 'snack', '薑餅屋', 1)

  // NE Fireplace Lounge
  const fpX = halfW - 1.2
  const fpZ = -halfD + 3.8 * s
  boxes.push({ x: fpX, z: fpZ, w: 0.7, d: 1.8 * s, h: 2.2, kind: 'fireplace', color: 0x8b3a2b, blocksSight: true })
  boxes.push({ x: halfW - 5.2 * s, z: -halfD + 3.8 * s, w: 0.9, d: 1.8 * s, h: 0.75, kind: 'sofa', color: 0x992b3a, blocksSight: false })
  addLoot(fpX - 0.85, 0.9, fpZ - 0.7, 'gift', '聖誕襪金幣', 2)
  addLoot(fpX - 0.85, 0.9, fpZ + 0.7, 'gold', '壁爐寶盒', 3)
  addLoot(halfW - 5.2 * s, 0.82, -halfD + 3.8 * s, 'gift', '毛氈禮物', 1)

  // SW Party Bar
  const barX = -halfW + 3.6 * s
  const barZ = halfD - 2.6 * s
  boxes.push({ x: barX, z: barZ, w: 2.1 * s, d: 0.72, h: 1.0, kind: 'counter', color: 0x3b2a4f, blocksSight: false })
  addLoot(barX - 1.1 * s, 1.06, barZ, 'champagne', '氣泡酒', 2)
  addLoot(barX, 1.06, barZ, 'drink', '熱紅酒', 1)
  addLoot(barX + 1.1 * s, 1.06, barZ, 'cash', '派對利是', 2)

  // SE Gift Vault
  const vltX = halfW - 4.4 * s
  const vltZ = halfD - 3.6 * s
  boxes.push({ x: vltX - 1.4 * s, z: vltZ, w: 0.85, d: 1.2 * s, h: 1.1, kind: 'table', color: 0x2f6849, blocksSight: false })
  boxes.push({ x: vltX + 1.4 * s, z: vltZ, w: 0.85, d: 1.2 * s, h: 1.1, kind: 'table', color: 0x2f6849, blocksSight: false })
  addLoot(vltX - 1.4 * s, 1.16, vltZ - 0.4, 'gift', '限量禮盒', 2)
  addLoot(vltX - 1.4 * s, 1.16, vltZ + 0.5, 'gift', '小驚喜包', 1)
  addLoot(vltX + 1.4 * s, 1.16, vltZ, 'gold', '聖誕大獎', 3)

  // Atrium side gift tables
  const atriumTables: [number, number, string, 1 | 2][] = [
    [-4.2 * s, -4.0 * s, '點心碟', 1],
    [4.2 * s, -4.0 * s, '音樂盒', 2],
    [-4.2 * s, 4.0 * s, '花環盒', 1],
    [4.2 * s, 4.0 * s, '彩燈盒', 1],
  ]
  for (const [ax, az, lbl, pt] of atriumTables) {
    boxes.push({ x: ax, z: az, w: 0.85, d: 0.85, h: 0.76, kind: 'table', color: 0xb88652, blocksSight: false })
    addLoot(ax, 0.84, az, pt === 2 ? 'gift' : 'snack', lbl, pt)
  }

  // Festive columns
  if (full) {
    for (const [px, pz] of [
      [-6.5, 0],
      [6.5, 0],
      [0, -7.2],
      [0, 7.2],
    ]) {
      boxes.push({ x: px, z: pz, w: 0.52, d: 0.52, h: 3.1, kind: 'pillar', color: 0xf4e8d4, blocksSight: true })
    }
  }

  const waypoints: Waypoint[] = [
    // Around the Christmas tree
    { x: -3.2, z: -2.6, faceX: 0, faceZ: 0, pause: true },
    { x: 3.2, z: -2.6, faceX: 0, faceZ: 0, pause: true },
    { x: -3.2, z: 2.6, faceX: 0, faceZ: 0, pause: true },
    { x: 3.2, z: 2.6, faceX: 0, faceZ: 0, pause: true },
    { x: 0, z: -3.4, faceX: 0, faceZ: 0, pause: true },
    { x: 0, z: 3.4, faceX: 0, faceZ: 0, pause: true },
    { x: -3.4, z: 0, faceX: 0, faceZ: 0, pause: true },
    { x: 3.4, z: 0, faceX: 0, faceZ: 0, pause: true },

    // Outer corridor ring
    { x: 0, z: -halfD + 2.4 },
    { x: 0, z: halfD - 2.4 },
    { x: -halfW + 2.2, z: 0 },
    { x: halfW - 2.2, z: 0 },
    { x: -5.4 * s, z: -1.8 * s },
    { x: 5.4 * s, z: -1.8 * s },
    { x: -5.4 * s, z: 1.8 * s },
    { x: 5.4 * s, z: 1.8 * s },

    // Doorways
    { x: nwX, z: -halfD + 4.2 * s },
    { x: -halfW + 5.0 * s, z: nwZ },
    { x: neX, z: -halfD + 4.2 * s },
    { x: halfW - 4.8 * s, z: neZ },
    { x: swX, z: halfD - 3.8 * s },
    { x: -halfW + 4.8 * s, z: swZ },
    { x: seX, z: halfD - 3.8 * s },
    { x: halfW - 4.8 * s, z: seZ },

    // Dining Hall
    { x: dinX, z: dinZ + 2.0 * s, faceX: dinX, faceZ: dinZ, pause: true },
    { x: dinX - 2.2 * s, z: dinZ + 1.8 * s, faceX: dinX, faceZ: dinZ, pause: true },
    { x: dinX + 2.2 * s, z: dinZ + 1.8 * s, faceX: dinX, faceZ: dinZ, pause: true },
    { x: dinX, z: dinZ - 2.0 * s, faceX: dinX, faceZ: dinZ, pause: true },

    // Fireplace Lounge
    { x: halfW - 3.0 * s, z: fpZ, faceX: fpX, faceZ: fpZ, pause: true },
    { x: halfW - 3.2 * s, z: fpZ + 2.2 * s, faceX: fpX, faceZ: fpZ, pause: true },
    { x: halfW - 7.0 * s, z: fpZ + 1.8 * s, faceX: fpX, faceZ: fpZ, pause: true },

    // Bar
    { x: barX - 1.2 * s, z: barZ - 1.8 * s, faceX: barX, faceZ: barZ, pause: true },
    { x: barX + 1.2 * s, z: barZ - 1.8 * s, faceX: barX, faceZ: barZ, pause: true },
    { x: barX + 3.2 * s, z: barZ - 1.2 * s, faceX: barX, faceZ: barZ, pause: true },

    // Gift Vault
    { x: vltX, z: vltZ - 2.0 * s, faceX: vltX, faceZ: vltZ, pause: true },
    { x: vltX, z: vltZ, faceX: vltX + 1.4 * s, faceZ: vltZ, pause: true },
    { x: vltX, z: vltZ + 2.0 * s, faceX: vltX, faceZ: vltZ, pause: true },
  ]

  for (const [ax, az] of atriumTables) {
    waypoints.push({ x: ax, z: az + (az < 0 ? -1.7 : 1.7), faceX: ax, faceZ: az, pause: true })
    waypoints.push({ x: ax + (ax < 0 ? -1.7 : 1.7), z: az, faceX: ax, faceZ: az, pause: true })
  }

  const edges = buildGraph(boxes, halfW, halfD, waypoints)
  const spawnPoints = waypoints.map((w) => ({
    x: w.x,
    z: w.z,
    yaw: w.faceX !== undefined ? Math.atan2(w.faceX - w.x, w.faceZ! - w.z) : 0,
  }))

  return {
    id: 'christmas',
    size,
    name: MAP_META.christmas.name,
    subtitle: MAP_META.christmas.subtitle,
    halfW,
    halfD,
    skyColor: 0x12192c,
    ambientColor: 0xffe6c2,
    floorColor: 0x9c7250,
    wallColor: 0xf6ebd9,
    accentColor: 0xef4444,
    zones,
    boxes,
    loot,
    waypoints,
    edges,
    spawnPoints,
  }
}

function buildGasStation(size: MapSize): MapData {
  const full = size === 'full'
  const halfW = full ? 16.5 : 12.5
  const halfD = full ? 12.0 : 9.2
  const s = full ? 1 : 0.76

  const boxes: RectBox[] = []
  const storeZ = -1.6 * s
  const zones: RoomZone[] = [
    { name: '便利店', x: -1.8 * s, z: (-halfD + storeZ) / 2, w: halfW - 3.6 * s, d: (storeZ + halfD) / 2, floorColor: 0xe2e8f0 },
    { name: '儲物室', x: halfW - 3.6 * s, z: (-halfD + storeZ) / 2, w: 3.5 * s, d: (storeZ + halfD) / 2, floorColor: 0xcbd5e1 },
    { name: '油站前庭', x: 0, z: (storeZ + halfD) / 2, w: halfW, d: (halfD - storeZ) / 2, floorColor: 0x475569 },
  ]

  // Storefront glass wall with 2 wide entrances
  const leftDoor = -5.5 * s
  const rightDoor = 3.5 * s
  wallH(boxes, storeZ, -halfW, -0.8 * s, leftDoor, 2.8, 'glass')
  wallH(boxes, storeZ, -0.8 * s, halfW - 7.2 * s, rightDoor, 2.8, 'glass')
  wallH(boxes, storeZ, halfW - 7.2 * s, halfW, halfW - 3.4 * s, 2.6, 'wall')
  // Backroom divider
  wallV(boxes, halfW - 7.2 * s, -halfD, storeZ, -halfD + 4.4 * s, 2.6, 'wall')

  const loot: LootDef[] = []
  const addLoot = (x: number, y: number, z: number, kind: LootDef['kind'], label: string, points: 1 | 2 | 3) => {
    loot.push({ id: loot.length, x, y, z, kind, label, points })
  }

  // Convenience store shelves & checkout counter
  const shelfXs = full ? [-11.5, -7.2, -2.8] : [-8.6, -5.2, -1.8]
  const shelfZ = -halfD + 4.2 * s
  for (const [idx, sx] of shelfXs.entries()) {
    boxes.push({ x: sx, z: shelfZ, w: 0.65, d: 2.3 * s, h: 1.45, kind: 'shelf', color: 0xf8fafc, blocksSight: false })
    addLoot(sx - 0.45, 1.0, shelfZ - 0.9 * s, 'snack', '薯片零食', 1)
    addLoot(sx + 0.45, 1.0, shelfZ + 0.9 * s, 'drink', idx === 1 ? '能量飲品' : '凍檸茶', idx === 1 ? 2 : 1)
  }

  // Checkout counter
  const chkX = 3.2 * s
  const chkZ = -halfD + 3.2 * s
  boxes.push({ x: chkX, z: chkZ, w: 2.0 * s, d: 0.72, h: 0.95, kind: 'counter', color: 0x334155, blocksSight: false })
  addLoot(chkX - 0.8 * s, 1.02, chkZ, 'cash', '收銀機現金', 3)
  addLoot(chkX + 0.8 * s, 1.02, chkZ, 'snack', '櫃台糖果', 1)

  // Backroom crates
  const bkX = halfW - 3.5 * s
  const bkZ = -halfD + 3.5 * s
  boxes.push({ x: bkX + 1.0 * s, z: bkZ - 1.2 * s, w: 1.2 * s, d: 0.9, h: 1.1, kind: 'rack', color: 0x64748b, blocksSight: false })
  addLoot(bkX + 1.0 * s, 1.18, bkZ - 1.2 * s, 'gold', '保險箱金條', 3)
  addLoot(bkX + 1.0 * s, 1.18, bkZ + 1.8 * s, 'cash', '營業額袋', 2)

  // Outdoor Fuel Pumps
  const pumpXs = full ? [-9.0, -1.5, 6.0] : [-6.6, 0, 6.6]
  const pumpZ = halfD - 5.2 * s
  for (const [idx, px] of pumpXs.entries()) {
    boxes.push({ x: px, z: pumpZ, w: 0.75, d: 1.35, h: 1.75, kind: 'pump', color: 0xdc2626, blocksSight: true })
    addLoot(px, 1.0, pumpZ - 1.05, 'drink', '機油罐', 1)
    addLoot(px, 1.0, pumpZ + 1.05, idx === 1 ? 'cash' : 'snack', idx === 1 ? '油站銀包' : '車用工具', idx === 1 ? 2 : 1)
  }

  // Parked Delivery Van on far right forecourt
  if (full) {
    boxes.push({ x: 12.2, z: 5.5, w: 1.4, d: 2.9, h: 2.1, kind: 'van', color: 0xf1f5f9, blocksSight: true })
    addLoot(10.6, 0.8, 5.5, 'gold', '貨車秘寶箱', 3)
  }

  const waypoints: Waypoint[] = [
    // Inside store aisles & front
    { x: -halfW + 2.0, z: -halfD + 2.0 },
    { x: -halfW + 2.0, z: storeZ - 1.6 },
    { x: leftDoor, z: storeZ - 1.6 },
    { x: leftDoor, z: storeZ },
    { x: leftDoor, z: storeZ + 1.8 },
    { x: rightDoor, z: storeZ - 1.6 },
    { x: rightDoor, z: storeZ },
    { x: rightDoor, z: storeZ + 1.8 },
    { x: halfW - 3.4 * s, z: storeZ - 1.6 },
    { x: halfW - 3.4 * s, z: storeZ },
    { x: halfW - 3.4 * s, z: storeZ + 1.8 },
    { x: halfW - 7.2 * s, z: -halfD + 4.4 * s },

    // Around checkout & backroom
    { x: chkX, z: chkZ + 1.9, faceX: chkX, faceZ: chkZ, pause: true },
    { x: chkX - 2.2 * s, z: chkZ + 1.8, faceX: chkX, faceZ: chkZ, pause: true },
    { x: bkX - 1.2 * s, z: bkZ, faceX: bkX + 1.0 * s, faceZ: bkZ - 1.2 * s, pause: true },
    { x: bkX, z: bkZ + 1.6 * s, faceX: bkX + 1.0 * s, faceZ: bkZ + 1.8 * s, pause: true },

    // Forecourt lanes
    { x: -halfW + 2.2, z: storeZ + 2.2 },
    { x: 0, z: storeZ + 2.2 },
    { x: halfW - 2.4, z: storeZ + 2.2 },
    { x: -halfW + 2.2, z: halfD - 1.8 },
    { x: -4.5 * s, z: halfD - 1.8 },
    { x: 3.0 * s, z: halfD - 1.8 },
    { x: halfW - 3.0, z: halfD - 1.8 },
  ]

  for (const sx of shelfXs) {
    waypoints.push({ x: sx - 1.5, z: shelfZ, faceX: sx, faceZ: shelfZ, pause: true })
    waypoints.push({ x: sx + 1.5, z: shelfZ, faceX: sx, faceZ: shelfZ, pause: true })
    waypoints.push({ x: sx, z: -halfD + 1.4 })
  }
  for (const px of pumpXs) {
    waypoints.push({ x: px - 1.9, z: pumpZ, faceX: px, faceZ: pumpZ, pause: true })
    waypoints.push({ x: px + 1.9, z: pumpZ, faceX: px, faceZ: pumpZ, pause: true })
    waypoints.push({ x: px, z: pumpZ - 2.3, faceX: px, faceZ: pumpZ, pause: true })
    waypoints.push({ x: px, z: pumpZ + 2.3, faceX: px, faceZ: pumpZ, pause: true })
  }

  const edges = buildGraph(boxes, halfW, halfD, waypoints)
  const spawnPoints = waypoints.map((w) => ({
    x: w.x,
    z: w.z,
    yaw: w.faceX !== undefined ? Math.atan2(w.faceX - w.x, w.faceZ! - w.z) : 0,
  }))

  return {
    id: 'gas',
    size,
    name: MAP_META.gas.name,
    subtitle: MAP_META.gas.subtitle,
    halfW,
    halfD,
    skyColor: 0x161229,
    ambientColor: 0xffd7b0,
    floorColor: 0x3b4454,
    wallColor: 0xe2e8f0,
    accentColor: 0xf97316,
    zones,
    boxes,
    loot,
    waypoints,
    edges,
    spawnPoints,
  }
}

const CACHE = new Map<string, MapData>()

export function getMap(id: MapId, size: MapSize): MapData {
  const key = `${id}:${size}`
  let m = CACHE.get(key)
  if (!m) {
    m = id === 'christmas' ? buildChristmas(size) : id === 'gas' ? buildGasStation(size) : buildOffice(size)
    CACHE.set(key, m)
  }
  return m
}

export function chooseMapSize(playerCount: number): MapSize {
  return playerCount <= 4 ? 'compact' : 'full'
}
