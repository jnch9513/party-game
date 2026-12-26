import type { LootDef, MapData, MapId, MapSize, RectBox, RoomZone, Waypoint } from './types'

export const PLAYER_RADIUS = 0.34

export const MAP_META: Record<MapId, { name: string; subtitle: string }> = {
  christmas: { name: '聖誕豪宅派對', subtitle: '9大空間 · 宴會廳 · 鋼琴沙龍 · 主廚廚房 · 火爐客廳 · 酒窖酒吧' },
  office: { name: '跨國企業總部', subtitle: '9大空間 · 玻璃會議室 · 開放工位 · CEO房 · 機房 · 檔案咖啡吧' },
  gas: { name: '深夜公路油站', subtitle: '6大區域 · 24H便利店 · 經理房 · 卸貨倉 · 修車房 · 霓虹油泵前庭' },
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

// Multi-door horizontal wall helper
function wallH(
  boxes: RectBox[],
  z: number,
  x1: number,
  x2: number,
  doors: number[] = [],
  doorW = 2.6,
  kind: 'wall' | 'glass' = 'wall',
  h = 3.1
) {
  const thick = 0.2
  const sorted = [...doors].sort((a, b) => a - b)
  let cur = x1
  for (const d of sorted) {
    const end = d - doorW / 2
    if (end - cur > 0.35) {
      boxes.push({ x: (cur + end) / 2, z, w: (end - cur) / 2, d: thick, h, kind, blocksSight: kind === 'wall' })
    }
    cur = Math.max(cur, d + doorW / 2)
  }
  if (x2 - cur > 0.35) {
    boxes.push({ x: (cur + x2) / 2, z, w: (x2 - cur) / 2, d: thick, h, kind, blocksSight: kind === 'wall' })
  }
}

// Multi-door vertical wall helper
function wallV(
  boxes: RectBox[],
  x: number,
  z1: number,
  z2: number,
  doors: number[] = [],
  doorW = 2.6,
  kind: 'wall' | 'glass' = 'wall',
  h = 3.1
) {
  const thick = 0.2
  const sorted = [...doors].sort((a, b) => a - b)
  let cur = z1
  for (const d of sorted) {
    const end = d - doorW / 2
    if (end - cur > 0.35) {
      boxes.push({ x, z: (cur + end) / 2, w: thick, d: (end - cur) / 2, h, kind, blocksSight: kind === 'wall' })
    }
    cur = Math.max(cur, d + doorW / 2)
  }
  if (z2 - cur > 0.35) {
    boxes.push({ x, z: (cur + z2) / 2, w: thick, d: (z2 - cur) / 2, h, kind, blocksSight: kind === 'wall' })
  }
}

// Guaranteed grounded loot placement directly on top of a real furniture box!
function placeOn(
  loot: LootDef[],
  box: RectBox,
  fracX: number,
  fracZ: number,
  kind: LootDef['kind'],
  label: string,
  points: 1 | 2 | 3
) {
  const maxOx = Math.max(0, box.w - 0.28)
  const maxOz = Math.max(0, box.d - 0.28)
  const x = +(box.x + Math.max(-1, Math.min(1, fracX)) * maxOx).toFixed(2)
  const z = +(box.z + Math.max(-1, Math.min(1, fracZ)) * maxOz).toFixed(2)
  const y = +(box.h + 0.14).toFixed(2)
  loot.push({ id: loot.length, x, y, z, kind, label, points })
}

function buildGraph(boxes: RectBox[], halfW: number, halfD: number, waypoints: Waypoint[]): number[][] {
  // Add corner & mid-side clearance nodes around furniture so every aisle, room, and loot item connects naturally
  const tryAdd = (cx: number, cz: number, faceX?: number, faceZ?: number) => {
    if (!isFreePoint(boxes, halfW, halfD, cx, cz, 0.4)) return
    if (waypoints.some((w) => Math.hypot(w.x - cx, w.z - cz) < 0.75)) return
    waypoints.push(faceX !== undefined ? { x: +cx.toFixed(2), z: +cz.toFixed(2), faceX, faceZ, pause: true } : { x: +cx.toFixed(2), z: +cz.toFixed(2) })
  }

  for (const b of boxes) {
    if (b.kind === 'wall' || b.kind === 'glass') continue
    // Mid-sides facing furniture (where real people stand to admire/steal!)
    tryAdd(b.x, b.z - b.d - 0.85, b.x, b.z)
    tryAdd(b.x, b.z + b.d + 0.85, b.x, b.z)
    tryAdd(b.x - b.w - 0.85, b.z, b.x, b.z)
    tryAdd(b.x + b.w + 0.85, b.z, b.x, b.z)
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        tryAdd(b.x + sx * (b.w + 0.85), b.z + sz * (b.d + 0.85))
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
        if (Math.hypot(a.x - b.x, a.z - b.z) > 13.5) continue
        if (hasLineOfSight(boxes, a.x, a.z, b.x, b.z, false, 0.34)) {
          e[i].push(j)
          e[j].push(i)
        }
      }
    }
    return e
  }

  const rawEdges = buildEdges(valid)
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

// ── MAP 1: 🎄 聖誕豪宅派對 (9 Interconnected Rooms, 44m×32m Full / 35m×25.6m Compact) ──
function buildChristmas(size: MapSize): MapData {
  const s = size === 'full' ? 1 : 0.8
  const halfW = +(22 * s).toFixed(1)
  const halfD = +(16 * s).toFixed(1)
  const boxes: RectBox[] = []
  const loot: LootDef[] = []
  const waypoints: Waypoint[] = []
  const addBox = (b: RectBox): RectBox => {
    boxes.push(b)
    return b
  }

  // Room boundary coordinates (scaled cleanly)
  const xL = -13 * s
  const xML = -7 * s
  const xMR = 7 * s
  const xR = 13 * s
  const zN = -5.8 * s
  const zS = 5.8 * s
  const dW = Math.max(2.3, 2.7 * s)

  const zones: RoomZone[] = [
    { name: '正式宴會廳', x: (-halfW + xML) / 2, z: (-halfD + zN) / 2, w: (xML + halfW) / 2, d: (zN + halfD) / 2, floorColor: 0x7b2d2d },
    { name: '鋼琴沙龍', x: 0, z: (-halfD + zN) / 2, w: xMR, d: (zN + halfD) / 2, floorColor: 0x5c4636 },
    { name: '火爐客廳', x: (xMR + halfW) / 2, z: (-halfD + zN) / 2, w: (halfW - xMR) / 2, d: (zN + halfD) / 2, floorColor: 0x6b4735 },
    { name: '主廚廚房', x: (-halfW + xL) / 2, z: 0, w: (xL + halfW) / 2, d: zS, floorColor: 0xd9e1e8 },
    { name: '聖誕樹大廳', x: 0, z: 0, w: xR, d: zS, floorColor: 0x8d5e3c },
    { name: '紅酒禮物庫房', x: (xR + halfW) / 2, z: 0, w: (halfW - xR) / 2, d: zS, floorColor: 0x355443 },
    { name: '雞尾酒吧', x: (-halfW + xML) / 2, z: (zS + halfD) / 2, w: (xML + halfW) / 2, d: (halfD - zS) / 2, floorColor: 0x45355c },
    { name: '衣帽玄關', x: 0, z: (zS + halfD) / 2, w: xMR, d: (halfD - zS) / 2, floorColor: 0x7a3838 },
    { name: '私人書齋', x: (xMR + halfW) / 2, z: (zS + halfD) / 2, w: (halfW - xMR) / 2, d: (halfD - zS) / 2, floorColor: 0x3c524b },
  ]

  // Architectural partitions with rich multi-door flanking loops & glass conservatory arches!
  // North wing dividers
  wallH(boxes, zN, -halfW, xML, [-18.5 * s, -10.2 * s], dW, 'wall') // Banquet -> Kitchen & Atrium
  wallH(boxes, zN, xML, xMR, [0], dW * 1.25, 'glass') // Piano Salon glass conservatory wall!
  wallH(boxes, zN, xMR, halfW, [10.2 * s, 18.5 * s], dW, 'wall') // Fireplace -> Atrium & Vault
  wallV(boxes, xML, -halfD, zN, [-10.8 * s], dW, 'wall') // Banquet <-> Piano Salon
  wallV(boxes, xMR, -halfD, zN, [-10.8 * s], dW, 'wall') // Piano Salon <-> Fireplace

  // Central side wing dividers (Kitchen on West, Wine/Gift Vault on East)
  wallV(boxes, xL, zN, zS, [-2.2 * s, 2.4 * s], dW, 'wall') // Kitchen <-> Atrium (double service doors!)
  wallV(boxes, xR, zN, zS, [-2.2 * s, 2.4 * s], dW, 'wall') // Atrium <-> Gift Vault

  // South wing dividers
  wallH(boxes, zS, -halfW, xML, [-18.5 * s, -10.2 * s], dW, 'wall') // Kitchen/Atrium -> Cocktail Bar
  wallH(boxes, zS, xML, xMR, [0], dW * 1.25, 'glass') // Grand Foyer glass vestibule
  wallH(boxes, zS, xMR, halfW, [10.2 * s, 18.5 * s], dW, 'wall') // Atrium/Vault -> Study Lounge
  wallV(boxes, xML, zS, halfD, [10.8 * s], dW, 'wall') // Bar <-> Foyer
  wallV(boxes, xMR, zS, halfD, [10.8 * s], dW, 'wall') // Foyer <-> Study Lounge

  // 1. Center Grand Atrium: Giant Christmas Tree + 4 Grounded Tree-Skirt Gifts + 4 Pillars + 2 Bistro Tables
  addBox({ x: 0, z: 0, w: 1.55, d: 1.55, h: 4.3, kind: 'tree', color: 0x166534, blocksSight: true })
  // Sitting right on top of the crimson tree skirt at y = 0.18!
  loot.push(
    { id: loot.length, x: -1.32, y: 0.18, z: -1.18, kind: 'gift', label: '樹下紅禮盒', points: 2 },
    { id: loot.length + 1, x: 1.32, y: 0.18, z: -1.18, kind: 'gift', label: '金絲帶禮盒', points: 1 },
    { id: loot.length + 2, x: -1.32, y: 0.18, z: 1.18, kind: 'gift', label: '聖誕驚喜盒', points: 2 },
    { id: loot.length + 3, x: 1.32, y: 0.18, z: 1.18, kind: 'gold', label: '聖誕金星大禮', points: 3 }
  )

  for (const [px, pz] of [
    [-7.5 * s, -2.5 * s],
    [7.5 * s, -2.5 * s],
    [-7.5 * s, 2.5 * s],
    [7.5 * s, 2.5 * s],
  ]) {
    addBox({ x: px, z: pz, w: 0.48, d: 0.48, h: 3.1, kind: 'pillar', color: 0xf4ead8, blocksSight: true })
  }
  const atrT1 = addBox({ x: -4.6 * s, z: -2.6 * s, w: 0.85, d: 0.85, h: 0.78, kind: 'table', color: 0x8f5b38, blocksSight: false })
  placeOn(loot, atrT1, 0, 0, 'snack', '大廳薑餅碟', 1)
  const atrT2 = addBox({ x: 4.6 * s, z: 2.6 * s, w: 0.85, d: 0.85, h: 0.78, kind: 'table', color: 0x8f5b38, blocksSight: false })
  placeOn(loot, atrT2, 0, 0, 'champagne', '迎賓香檳', 2)

  // 2. NW Banquet Hall: Long Banquet Table + Side Buffet Counter + Plants
  const banq = addBox({ x: -14.5 * s, z: -10.8 * s, w: 3.4 * s, d: 1.05 * s, h: 0.8, kind: 'table', color: 0x9b2c2c, blocksSight: false })
  placeOn(loot, banq, -0.72, 0, 'champagne', '陳年香檳', 2)
  placeOn(loot, banq, 0, 0, 'trophy', '金火雞燭台', 3)
  placeOn(loot, banq, 0.72, 0, 'snack', '皇家薑餅屋', 1)
  const buffet = addBox({ x: -halfW + 1.1, z: -11.2 * s, w: 0.7, d: 2.3 * s, h: 0.9, kind: 'counter', color: 0x5c3721, blocksSight: false })
  placeOn(loot, buffet, 0, -0.5, 'drink', '熱蘋果酒', 1)
  addBox({ x: -halfW + 1.1, z: -halfD + 1.1, w: 0.52, d: 0.52, h: 1.35, kind: 'plant', blocksSight: false })

  // 3. North Piano Salon: Grand Piano + Side Champagne Table + Velvet Sofa
  const piano = addBox({ x: -1.6 * s, z: -11.6 * s, w: 1.75 * s, d: 1.25 * s, h: 0.96, kind: 'piano', color: 0x111827, blocksSight: false })
  placeOn(loot, piano, 0.4, -0.2, 'gold', '古董金懷錶', 3)
  const salTable = addBox({ x: 3.4 * s, z: -10.8 * s, w: 1.0 * s, d: 0.85 * s, h: 0.74, kind: 'table', color: 0xa47148, blocksSight: false })
  placeOn(loot, salTable, 0, 0, 'gift', '音樂盒禮袋', 2)
  addBox({ x: 3.4 * s, z: -13.6 * s, w: 1.6 * s, d: 0.72, h: 0.78, kind: 'sofa', color: 0x1e3a5f, blocksSight: false })

  // 4. NE Fireplace Lounge: Brick Fireplace + Velvet Sofa + Coffee Table + Bookshelf
  addBox({ x: halfW - 0.95, z: -10.8 * s, w: 0.75, d: 2.1 * s, h: 2.2, kind: 'fireplace', color: 0x8b3a2b, blocksSight: true })
  const coffee = addBox({ x: 15.8 * s, z: -10.8 * s, w: 1.05 * s, d: 1.65 * s, h: 0.62, kind: 'table', color: 0x6b4226, blocksSight: false })
  placeOn(loot, coffee, 0, -0.55, 'gift', '聖誕襪金幣', 2)
  placeOn(loot, coffee, 0, 0.55, 'gold', '壁爐珠寶盒', 3)
  addBox({ x: 12.2 * s, z: -10.8 * s, w: 0.85, d: 2.2 * s, h: 0.78, kind: 'sofa', color: 0x992b3a, blocksSight: false })
  const bkShelf = addBox({ x: 14.5 * s, z: -halfD + 0.8, w: 2.2 * s, d: 0.55, h: 1.9, kind: 'bookshelf', color: 0x5c361d, blocksSight: true })
  placeOn(loot, bkShelf, 0.4, 0.1, 'file', '莊園秘冊', 1)

  // 5. West Grand Kitchen: Chef Island + Prep Counter + Double Fridge
  const island = addBox({ x: -16.6 * s, z: 0, w: 1.15 * s, d: 2.0 * s, h: 0.92, kind: 'kitchen', color: 0x94a3b8, blocksSight: false })
  placeOn(loot, island, 0, -0.6, 'snack', '黑松露禮盒', 2)
  placeOn(loot, island, 0, 0.6, 'trophy', '主廚銀餐具', 2)
  addBox({ x: -halfW + 0.78, z: -2.2 * s, w: 0.6, d: 1.3 * s, h: 2.0, kind: 'fridge', color: 0xe2e8f0, blocksSight: true })
  const prep = addBox({ x: -halfW + 0.78, z: 2.2 * s, w: 0.6, d: 1.7 * s, h: 0.9, kind: 'counter', color: 0xcbd5e1, blocksSight: false })
  placeOn(loot, prep, 0, 0, 'drink', '秘製熱朱古力', 1)

  // 6. East Wine Cellar & Gift Vault: Wine Barrels + Gift Pedestal Table
  const barrel1 = addBox({ x: halfW - 1.2, z: -2.4 * s, w: 0.8, d: 1.6 * s, h: 1.05, kind: 'barrel', color: 0x6b3f23, blocksSight: false })
  placeOn(loot, barrel1, 0, 0, 'champagne', '珍藏波爾多', 2)
  const barrel2 = addBox({ x: halfW - 1.2, z: 2.4 * s, w: 0.8, d: 1.6 * s, h: 1.05, kind: 'barrel', color: 0x6b3f23, blocksSight: false })
  placeOn(loot, barrel2, 0, 0, 'gift', '限量金禮盒', 2)
  const vaultTbl = addBox({ x: 16.5 * s, z: 0, w: 1.15 * s, d: 1.65 * s, h: 0.96, kind: 'table', color: 0x26543c, blocksSight: false })
  placeOn(loot, vaultTbl, 0, 0, 'gold', '皇冠聖誕大獎', 3)

  // 7. SW Cocktail Bar: Wrap-around Bar Counter + Lounge Table + Sofa
  const bar = addBox({ x: -16.2 * s, z: 12.6 * s, w: 2.9 * s, d: 0.78, h: 1.02, kind: 'counter', color: 0x3b2654, blocksSight: false })
  placeOn(loot, bar, -0.7, 0, 'champagne', '粉紅氣泡酒', 2)
  placeOn(loot, bar, 0, 0, 'drink', '香料熱紅酒', 1)
  placeOn(loot, bar, 0.7, 0, 'cash', '酒吧小費盒', 2)
  const barTbl = addBox({ x: -11.4 * s, z: 9.6 * s, w: 1.05 * s, d: 1.05 * s, h: 0.76, kind: 'table', color: 0x5b3b6e, blocksSight: false })
  placeOn(loot, barTbl, 0, 0, 'cash', '派對利是封', 1)
  addBox({ x: -halfW + 1.1, z: 9.5 * s, w: 0.75, d: 1.8 * s, h: 0.78, kind: 'sofa', color: 0x6d28d9, blocksSight: false })

  // 8. South Coat Check & Grand Foyer: Reception Counter + Plants + Bench
  const foyerDesk = addBox({ x: -2.4 * s, z: 12.6 * s, w: 1.8 * s, d: 0.72, h: 0.95, kind: 'counter', color: 0x734226, blocksSight: false })
  placeOn(loot, foyerDesk, -0.5, 0, 'cash', '代客泊車鎖匙', 2)
  placeOn(loot, foyerDesk, 0.5, 0, 'gift', '賓客回禮盒', 1)
  addBox({ x: 3.4 * s, z: 12.6 * s, w: 1.6 * s, d: 0.7, h: 0.74, kind: 'sofa', color: 0x991b1b, blocksSight: false })
  addBox({ x: -5.4 * s, z: halfD - 1.1, w: 0.52, d: 0.52, h: 1.35, kind: 'plant', blocksSight: false })
  addBox({ x: 5.4 * s, z: halfD - 1.1, w: 0.52, d: 0.52, h: 1.35, kind: 'plant', blocksSight: false })

  // 9. SE Private Study Lounge: Antique Study Desk + Bookshelf + Reading Table
  const studyDesk = addBox({ x: 15.6 * s, z: 11.4 * s, w: 2.0 * s, d: 0.95 * s, h: 0.82, kind: 'desk', color: 0x5c361d, blocksSight: false })
  placeOn(loot, studyDesk, -0.55, 0, 'laptop', '主人筆電', 2)
  placeOn(loot, studyDesk, 0.55, 0, 'gold', '書房金印章', 3)
  addBox({ x: halfW - 0.85, z: 11.4 * s, w: 0.55, d: 2.3 * s, h: 1.9, kind: 'bookshelf', color: 0x4a2a14, blocksSight: true })
  const readTbl = addBox({ x: 10.6 * s, z: 12.6 * s, w: 0.9 * s, d: 0.9 * s, h: 0.74, kind: 'table', color: 0x7c5032, blocksSight: false })
  placeOn(loot, readTbl, 0, 0, 'file', '秘密賓客名單', 1)

  // Key waypoints: every doorway + room center + POI pause spots
  waypoints.push(
    // Atrium ring around tree
    { x: -3.2, z: -2.8, faceX: 0, faceZ: 0, pause: true },
    { x: 3.2, z: -2.8, faceX: 0, faceZ: 0, pause: true },
    { x: -3.2, z: 2.8, faceX: 0, faceZ: 0, pause: true },
    { x: 3.2, z: 2.8, faceX: 0, faceZ: 0, pause: true },
    { x: 0, z: -3.6, faceX: 0, faceZ: 0, pause: true },
    { x: 0, z: 3.6, faceX: 0, faceZ: 0, pause: true },
    { x: -9.8 * s, z: 0 },
    { x: 9.8 * s, z: 0 },
    // All doorways for clean inter-room pathing
    { x: -18.5 * s, z: zN },
    { x: -10.2 * s, z: zN },
    { x: 0, z: zN },
    { x: 10.2 * s, z: zN },
    { x: 18.5 * s, z: zN },
    { x: xML, z: -10.8 * s },
    { x: xMR, z: -10.8 * s },
    { x: xL, z: -2.2 * s },
    { x: xL, z: 2.4 * s },
    { x: xR, z: -2.2 * s },
    { x: xR, z: 2.4 * s },
    { x: -18.5 * s, z: zS },
    { x: -10.2 * s, z: zS },
    { x: 0, z: zS },
    { x: 10.2 * s, z: zS },
    { x: 18.5 * s, z: zS },
    { x: xML, z: 10.8 * s },
    { x: xMR, z: 10.8 * s },
    // Room POIs
    { x: -14.5 * s, z: -8.0 * s, faceX: -14.5 * s, faceZ: -10.8 * s, pause: true },
    { x: -14.5 * s, z: -13.6 * s, faceX: -14.5 * s, faceZ: -10.8 * s, pause: true },
    { x: 0.5 * s, z: -8.6 * s, faceX: -1.6 * s, faceZ: -11.6 * s, pause: true },
    { x: 15.8 * s, z: -8.0 * s, faceX: halfW - 1, faceZ: -10.8 * s, pause: true },
    { x: 18.6 * s, z: -10.8 * s, faceX: halfW - 1, faceZ: -10.8 * s, pause: true },
    { x: -14.8 * s, z: 0, faceX: -17.4 * s, faceZ: 0, pause: true },
    { x: 14.5 * s, z: 0, faceX: 16.5 * s, faceZ: 0, pause: true },
    { x: -16.2 * s, z: 10.2 * s, faceX: -16.2 * s, faceZ: 12.6 * s, pause: true },
    { x: 0, z: 10.2 * s, faceX: -2.4 * s, faceZ: 12.6 * s, pause: true },
    { x: 15.6 * s, z: 8.6 * s, faceX: 15.6 * s, faceZ: 11.4 * s, pause: true }
  )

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
    skyColor: 0x0f172a,
    ambientColor: 0xffe4bc,
    floorColor: 0x9c7250,
    wallColor: 0xf6ebd9,
    accentColor: 0xdc2626,
    zones,
    boxes,
    loot,
    waypoints,
    edges,
    spawnPoints,
  }
}

// ── MAP 2: 🏢 跨國企業總部 (9 Interconnected Rooms, 44m×32m Full / 35m×25.6m Compact) ──
function buildOffice(size: MapSize): MapData {
  const s = size === 'full' ? 1 : 0.8
  const halfW = +(22 * s).toFixed(1)
  const halfD = +(16 * s).toFixed(1)
  const boxes: RectBox[] = []
  const loot: LootDef[] = []
  const waypoints: Waypoint[] = []
  const addBox = (b: RectBox): RectBox => {
    boxes.push(b)
    return b
  }

  const xL = -13 * s
  const xML = -7 * s
  const xMR = 7 * s
  const xR = 13 * s
  const zN = -5.8 * s
  const zS = 5.8 * s
  const dW = Math.max(2.3, 2.7 * s)

  const zones: RoomZone[] = [
    { name: '董事會議室', x: (-halfW + xML) / 2, z: (-halfD + zN) / 2, w: (xML + halfW) / 2, d: (zN + halfD) / 2, floorColor: 0xdbe6f2 },
    { name: '咖啡茶水吧', x: 0, z: (-halfD + zN) / 2, w: xMR, d: (zN + halfD) / 2, floorColor: 0xf1e6d8 },
    { name: 'CEO 辦公室', x: (xMR + halfW) / 2, z: (-halfD + zN) / 2, w: (halfW - xMR) / 2, d: (zN + halfD) / 2, floorColor: 0xe6dcd0 },
    { name: '財務檔案室', x: (-halfW + xL) / 2, z: 0, w: (xL + halfW) / 2, d: zS, floorColor: 0xdce2ea },
    { name: '開放工作區', x: 0, z: 0, w: xR, d: zS, floorColor: 0xe9eef4 },
    { name: '高密機房', x: (xR + halfW) / 2, z: 0, w: (halfW - xR) / 2, d: zS, floorColor: 0xc5d0df },
    { name: '郵件影印室', x: (-halfW + xML) / 2, z: (zS + halfD) / 2, w: (xML + halfW) / 2, d: (halfD - zS) / 2, floorColor: 0xe2e8f0 },
    { name: '大堂接待處', x: 0, z: (zS + halfD) / 2, w: xMR, d: (halfD - zS) / 2, floorColor: 0xdce7f3 },
    { name: '研發實驗室', x: (xMR + halfW) / 2, z: (zS + halfD) / 2, w: (halfW - xMR) / 2, d: (halfD - zS) / 2, floorColor: 0xd1dce8 },
  ]

  // Glass Boardroom + Glass Lobby + Solid backrooms with service loops
  wallH(boxes, zN, -halfW, xML, [-18.5 * s, -10.5 * s], dW, 'glass')
  wallH(boxes, zN, xML, xMR, [0], dW * 1.25, 'wall')
  wallH(boxes, zN, xMR, halfW, [10.5 * s, 18.5 * s], dW, 'glass')
  wallV(boxes, xML, -halfD, zN, [-10.8 * s], dW, 'glass')
  wallV(boxes, xMR, -halfD, zN, [-10.8 * s], dW, 'wall')

  wallV(boxes, xL, zN, zS, [-2.2 * s, 2.4 * s], dW, 'wall')
  wallV(boxes, xR, zN, zS, [-2.2 * s, 2.4 * s], dW, 'wall')

  wallH(boxes, zS, -halfW, xML, [-18.5 * s, -10.5 * s], dW, 'wall')
  wallH(boxes, zS, xML, xMR, [0], dW * 1.25, 'glass')
  wallH(boxes, zS, xMR, halfW, [10.5 * s, 18.5 * s], dW, 'wall')
  wallV(boxes, xML, zS, halfD, [10.8 * s], dW, 'wall')
  wallV(boxes, xMR, zS, halfD, [10.8 * s], dW, 'glass')

  // 1. NW Boardroom
  const conf = addBox({ x: -14.5 * s, z: -10.8 * s, w: 3.3 * s, d: 1.15 * s, h: 0.8, kind: 'table', color: 0x7c5c3e, blocksSight: false })
  placeOn(loot, conf, -0.7, 0, 'laptop', '董事會筆電', 2)
  placeOn(loot, conf, 0, 0, 'gold', '機密併購碟', 3)
  placeOn(loot, conf, 0.7, 0, 'file', '季度財報', 1)
  addBox({ x: -halfW + 1.0, z: -10.8 * s, w: 0.55, d: 2.0 * s, h: 1.75, kind: 'bookshelf', color: 0x475569, blocksSight: true })

  // 2. North Cafe & Pantry
  const cafeBar = addBox({ x: 0, z: -halfD + 1.3, w: 3.2 * s, d: 0.75, h: 0.96, kind: 'counter', color: 0xf1ece3, blocksSight: false })
  placeOn(loot, cafeBar, -0.65, 0, 'drink', '精品手沖豆', 1)
  placeOn(loot, cafeBar, 0.65, 0, 'snack', '行政茶點盒', 1)
  addBox({ x: -4.8 * s, z: -halfD + 1.1, w: 0.8, d: 0.7, h: 1.95, kind: 'vending', color: 0x2563eb, blocksSight: true })
  const cafeTbl = addBox({ x: 3.0 * s, z: -9.8 * s, w: 1.15 * s, d: 0.9 * s, h: 0.76, kind: 'table', color: 0xd6c3a5, blocksSight: false })
  placeOn(loot, cafeTbl, 0, 0, 'file', '遺留門禁卡', 2)

  // 3. NE CEO Suite
  const ceoDesk = addBox({ x: 15.2 * s, z: -11.4 * s, w: 2.2 * s, d: 0.95 * s, h: 0.82, kind: 'desk', color: 0x5c3a21, blocksSight: false })
  placeOn(loot, ceoDesk, -0.55, 0, 'laptop', '總裁筆電', 2)
  placeOn(loot, ceoDesk, 0.55, 0, 'trophy', '年度黃金獎盃', 3)
  addBox({ x: 11.4 * s, z: -9.6 * s, w: 0.82, d: 1.8 * s, h: 0.78, kind: 'sofa', color: 0x334155, blocksSight: false })
  const ceoSafeTbl = addBox({ x: halfW - 1.2, z: -13.5 * s, w: 0.8, d: 0.8, h: 0.95, kind: 'table', color: 0x475569, blocksSight: false })
  placeOn(loot, ceoSafeTbl, 0, 0, 'cash', '總裁保險箱現金', 3)

  // 4. West Finance Archive
  addBox({ x: -halfW + 0.95, z: -2.2 * s, w: 0.6, d: 1.6 * s, h: 1.85, kind: 'bookshelf', color: 0x64748b, blocksSight: true })
  addBox({ x: -halfW + 0.95, z: 2.2 * s, w: 0.6, d: 1.6 * s, h: 1.85, kind: 'bookshelf', color: 0x64748b, blocksSight: true })
  const finDesk = addBox({ x: -17.2 * s, z: 0, w: 1.25 * s, d: 1.75 * s, h: 0.8, kind: 'desk', color: 0xcbd5e1, blocksSight: false })
  placeOn(loot, finDesk, 0, -0.5, 'file', '核數機密帳本', 2)
  placeOn(loot, finDesk, 0, 0.5, 'cash', '零用現金盒', 2)

  // 5. Center Open Office: 4 Staggered Cubicle Workstations + Central Hub Desk
  const cubCoords: [number, number, string, LootDef['kind'], 1 | 2][] = [
    [-6.6 * s, -2.5 * s, '設計部筆電', 'laptop', 2],
    [6.6 * s, -2.5 * s, '工程合約', 'file', 1],
    [-6.6 * s, 2.5 * s, '加密隨身碟', 'drive', 2],
    [6.6 * s, 2.5 * s, '客戶名單', 'file', 1],
  ]
  for (const [cx, cz, lbl, knd, pt] of cubCoords) {
    const cub = addBox({ x: cx, z: cz, w: 1.65 * s, d: 0.92 * s, h: 0.78, kind: 'cubicle', color: 0xe2e8f0, blocksSight: false })
    placeOn(loot, cub, 0.45, 0, knd, lbl, pt)
  }
  const hub = addBox({ x: 0, z: 0, w: 1.6 * s, d: 1.15 * s, h: 0.8, kind: 'desk', color: 0x64748b, blocksSight: false })
  placeOn(loot, hub, -0.4, 0, 'trophy', '大廳公司金像', 3)
  placeOn(loot, hub, 0.45, 0, 'file', '主管備忘錄', 1)

  // 6. East High-Security Server Vault
  addBox({ x: halfW - 1.4, z: -2.4 * s, w: 0.75, d: 1.65 * s, h: 2.05, kind: 'rack', color: 0x1e293b, blocksSight: true })
  addBox({ x: halfW - 1.4, z: 2.4 * s, w: 0.75, d: 1.65 * s, h: 2.05, kind: 'rack', color: 0x1e293b, blocksSight: true })
  addBox({ x: 15.8 * s, z: -2.6 * s, w: 0.7, d: 1.3 * s, h: 2.05, kind: 'rack', color: 0x1e293b, blocksSight: true })
  const srvConsole = addBox({ x: 16.4 * s, z: 2.2 * s, w: 1.15 * s, d: 1.4 * s, h: 0.88, kind: 'desk', color: 0x334155, blocksSight: false })
  placeOn(loot, srvConsole, 0, -0.45, 'drive', '核心加密硬碟', 2)
  placeOn(loot, srvConsole, 0, 0.45, 'gold', '量子主晶片', 3)

  // 7. SW Mailroom & Copy Hub
  const mailCnt = addBox({ x: -16.4 * s, z: 11.4 * s, w: 2.4 * s, d: 0.85, h: 0.9, kind: 'counter', color: 0xcbd5e1, blocksSight: false })
  placeOn(loot, mailCnt, -0.55, 0, 'gift', 'VIP 快遞包裹', 2)
  placeOn(loot, mailCnt, 0.55, 0, 'file', '密件信封', 1)
  addBox({ x: -10.8 * s, z: 13.0 * s, w: 1.2 * s, d: 0.7, h: 1.45, kind: 'shelf', color: 0x94a3b8, blocksSight: false })

  // 8. South Reception Lobby
  const rec = addBox({ x: 0, z: 12.2 * s, w: 2.4 * s, d: 0.8, h: 0.98, kind: 'counter', color: 0x334155, blocksSight: false })
  placeOn(loot, rec, -0.5, 0, 'cash', '接待處鎖匙盒', 2)
  placeOn(loot, rec, 0.5, 0, 'file', '訪客登記簿', 1)
  addBox({ x: -4.8 * s, z: 10.6 * s, w: 0.55, d: 0.55, h: 1.35, kind: 'plant', blocksSight: false })
  addBox({ x: 4.8 * s, z: 10.6 * s, w: 0.55, d: 0.55, h: 1.35, kind: 'plant', blocksSight: false })

  // 9. SE R&D Prototype Lab
  const labBench = addBox({ x: 15.2 * s, z: 11.4 * s, w: 2.4 * s, d: 0.95 * s, h: 0.86, kind: 'kitchen', color: 0x64748b, blocksSight: false })
  placeOn(loot, labBench, -0.55, 0, 'drive', '原型機 SSD', 2)
  placeOn(loot, labBench, 0.55, 0, 'gold', '實驗室黃金樣品', 3)
  const labSide = addBox({ x: 10.4 * s, z: 12.8 * s, w: 0.95 * s, d: 0.85 * s, h: 0.8, kind: 'table', color: 0x94a3b8, blocksSight: false })
  placeOn(loot, labSide, 0, 0, 'laptop', '測試工程筆電', 2)

  waypoints.push(
    { x: -3.2 * s, z: 0 },
    { x: 3.2 * s, z: 0 },
    { x: 0, z: -3.2 * s },
    { x: 0, z: 3.2 * s },
    { x: -10.0 * s, z: 0 },
    { x: 10.0 * s, z: 0 },
    { x: -18.5 * s, z: zN },
    { x: -10.5 * s, z: zN },
    { x: 0, z: zN },
    { x: 10.5 * s, z: zN },
    { x: 18.5 * s, z: zN },
    { x: xML, z: -10.8 * s },
    { x: xMR, z: -10.8 * s },
    { x: xL, z: -2.2 * s },
    { x: xL, z: 2.4 * s },
    { x: xR, z: -2.2 * s },
    { x: xR, z: 2.4 * s },
    { x: -18.5 * s, z: zS },
    { x: -10.5 * s, z: zS },
    { x: 0, z: zS },
    { x: 10.5 * s, z: zS },
    { x: 18.5 * s, z: zS },
    { x: xML, z: 10.8 * s },
    { x: xMR, z: 10.8 * s },
    { x: -14.5 * s, z: -8.2 * s, faceX: -14.5 * s, faceZ: -10.8 * s, pause: true },
    { x: 0, z: -11.5 * s, faceX: 0, faceZ: -halfD + 1.3, pause: true },
    { x: 15.2 * s, z: -8.5 * s, faceX: 15.2 * s, faceZ: -11.4 * s, pause: true },
    { x: -14.8 * s, z: 0, faceX: -17.2 * s, faceZ: 0, pause: true },
    { x: 18.5 * s, z: 0, faceX: 16.4 * s, faceZ: 2.2 * s, pause: true },
    { x: -16.4 * s, z: 9.0 * s, faceX: -16.4 * s, faceZ: 11.4 * s, pause: true },
    { x: 0, z: 9.5 * s, faceX: 0, faceZ: 12.2 * s, pause: true },
    { x: 15.2 * s, z: 8.6 * s, faceX: 15.2 * s, faceZ: 11.4 * s, pause: true }
  )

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
    skyColor: 0x162033,
    ambientColor: 0xf8fafc,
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

// ── MAP 3: ⛽ 深夜公路油站綜合體 (6 Indoor/Outdoor Zones, 44m×32m Full / 35m×25.6m Compact) ──
function buildGasStation(size: MapSize): MapData {
  const s = size === 'full' ? 1 : 0.8
  const halfW = +(22 * s).toFixed(1)
  const halfD = +(16 * s).toFixed(1)
  const boxes: RectBox[] = []
  const loot: LootDef[] = []
  const waypoints: Waypoint[] = []
  const addBox = (b: RectBox): RectBox => {
    boxes.push(b)
    return b
  }

  const storeZ = -2.0 * s
  const xMgr = 3.5 * s
  const xStock = 12.2 * s
  const xPatio = -12.0 * s
  const dW = Math.max(2.4, 2.8 * s)

  const zones: RoomZone[] = [
    { name: '24H 便利店', x: (-halfW + xMgr) / 2, z: (-halfD + storeZ) / 2, w: (xMgr + halfW) / 2, d: (storeZ + halfD) / 2, floorColor: 0xe2e8f0 },
    { name: '經理辦公室', x: (xMgr + xStock) / 2, z: (-halfD + storeZ) / 2, w: (xStock - xMgr) / 2, d: (storeZ + halfD) / 2, floorColor: 0xd4dde8 },
    { name: '卸貨倉庫', x: (xStock + halfW) / 2, z: (-halfD + storeZ) / 2, w: (halfW - xStock) / 2, d: (storeZ + halfD) / 2, floorColor: 0xcbd5e1 },
    { name: '露天休息區', x: (-halfW + xPatio) / 2, z: (storeZ + halfD) / 2, w: (xPatio + halfW) / 2, d: (halfD - storeZ) / 2, floorColor: 0x3b4859 },
    { name: '霓虹油泵前庭', x: (xPatio + xStock) / 2, z: (storeZ + halfD) / 2, w: (xStock - xPatio) / 2, d: (halfD - storeZ) / 2, floorColor: 0x333f4f },
    { name: '深夜修車房', x: (xStock + halfW) / 2, z: (storeZ + halfD) / 2, w: (halfW - xStock) / 2, d: (halfD - storeZ) / 2, floorColor: 0x4b5563 },
  ]

  // Storefront glass wall + backroom walls + garage divider with side doors
  wallH(boxes, storeZ, -halfW, xMgr, [-14.5 * s, -4.5 * s], dW, 'glass')
  wallH(boxes, storeZ, xMgr, xStock, [7.8 * s], dW, 'wall')
  wallH(boxes, storeZ, xStock, halfW, [17.0 * s], dW, 'wall')
  wallV(boxes, xMgr, -halfD, storeZ, [-10.5 * s, -5.0 * s], dW, 'glass')
  wallV(boxes, xStock, -halfD, storeZ, [-9.0 * s], dW, 'wall')
  wallV(boxes, xStock, storeZ, halfD, [3.2 * s, 11.2 * s], dW * 1.1, 'wall')

  // 1. 24H Convenience Store: 4 Stocked Shelves + Drink Coolers + Checkout Counter
  const shelfXs = [-17.8 * s, -13.2 * s, -8.6 * s, -4.0 * s]
  const shelfZ = -8.6 * s
  shelfXs.forEach((sx, idx) => {
    const sh = addBox({ x: sx, z: shelfZ, w: 0.65, d: 2.7 * s, h: 1.4, kind: 'shelf', color: 0xf8fafc, blocksSight: false })
    placeOn(loot, sh, 0, -0.65, 'snack', idx % 2 === 0 ? '限量薯片' : '進口朱古力', 1)
    placeOn(loot, sh, 0, 0.65, 'drink', idx === 1 ? '提神能量飲' : '凍檸檬茶', idx === 1 ? 2 : 1)
  })
  // Back wall illuminated drink coolers
  addBox({ x: -15.5 * s, z: -halfD + 0.85, w: 2.2 * s, d: 0.62, h: 2.0, kind: 'fridge', color: 0xe0f2fe, blocksSight: true })
  addBox({ x: -7.5 * s, z: -halfD + 0.85, w: 2.2 * s, d: 0.62, h: 2.0, kind: 'fridge', color: 0xe0f2fe, blocksSight: true })
  // Checkout counter near East side of store
  const chk = addBox({ x: 0.4 * s, z: -10.0 * s, w: 1.75 * s, d: 0.78, h: 0.96, kind: 'counter', color: 0x334155, blocksSight: false })
  placeOn(loot, chk, -0.5, 0, 'cash', '收銀機現金', 3)
  placeOn(loot, chk, 0.5, 0, 'snack', '櫃台朱古力', 1)

  // 2. Manager Office
  const mgrDesk = addBox({ x: 7.8 * s, z: -11.4 * s, w: 1.9 * s, d: 0.9, h: 0.82, kind: 'desk', color: 0x64748b, blocksSight: false })
  placeOn(loot, mgrDesk, -0.5, 0, 'laptop', 'CCTV 監控電腦', 2)
  placeOn(loot, mgrDesk, 0.5, 0, 'gold', '油站保險金條', 3)
  addBox({ x: 7.8 * s, z: -halfD + 0.8, w: 1.8 * s, d: 0.55, h: 1.8, kind: 'bookshelf', color: 0x475569, blocksSight: true })

  // 3. Loading Stockroom
  const stockTbl = addBox({ x: 17.0 * s, z: -10.8 * s, w: 1.8 * s, d: 1.15 * s, h: 0.9, kind: 'table', color: 0x78716c, blocksSight: false })
  placeOn(loot, stockTbl, -0.5, 0, 'cash', '夜間營業額袋', 2)
  placeOn(loot, stockTbl, 0.5, 0, 'gift', '未拆封貨箱', 2)
  addBox({ x: halfW - 1.0, z: -6.5 * s, w: 0.7, d: 2.0 * s, h: 1.8, kind: 'rack', color: 0x475569, blocksSight: true })

  // 4. Outdoor Roadside Patio: Vending Machines + Picnic Tables
  addBox({ x: -halfW + 0.95, z: 3.5 * s, w: 0.72, d: 1.5 * s, h: 1.95, kind: 'vending', color: 0xdc2626, blocksSight: true })
  const pic1 = addBox({ x: -16.8 * s, z: 4.0 * s, w: 1.2 * s, d: 0.95 * s, h: 0.78, kind: 'table', color: 0x8f5b38, blocksSight: false })
  placeOn(loot, pic1, 0, 0, 'drink', '深夜冰咖啡', 1)
  const pic2 = addBox({ x: -16.8 * s, z: 10.6 * s, w: 1.2 * s, d: 0.95 * s, h: 0.78, kind: 'table', color: 0x8f5b38, blocksSight: false })
  placeOn(loot, pic2, 0, 0, 'cash', '旅客遺失銀包', 2)

  // 5. Neon Fuel Forecourt: 2 Rows of Gas Pumps + Parked Van + Parked Car + Tool Island
  for (const [px, pz, hasLoot, lbl, pt] of [
    [-7.2 * s, 4.2 * s, true, '機油禮盒', 1],
    [-0.4 * s, 4.2 * s, false, '', 1],
    [6.4 * s, 4.2 * s, true, '油卡銀包', 2],
    [-7.2 * s, 11.0 * s, false, '', 1],
    [-0.4 * s, 11.0 * s, true, '車隊現金袋', 2],
    [6.4 * s, 11.0 * s, false, '', 1],
  ] as [number, number, boolean, string, 1 | 2][]) {
    addBox({ x: px, z: pz, w: 0.72, d: 1.25, h: 1.75, kind: 'pump', color: 0xdc2626, blocksSight: true })
    if (hasLoot) {
      const side = addBox({ x: px, z: pz + 1.9, w: 0.55, d: 0.45, h: 0.82, kind: 'table', color: 0x475569, blocksSight: false })
      placeOn(loot, side, 0, 0, pt === 2 ? 'cash' : 'drink', lbl, pt)
    }
  }
  addBox({ x: -11.0 * s, z: 7.5 * s, w: 1.35, d: 2.65, h: 2.0, kind: 'van', color: 0xf1f5f9, blocksSight: true })
  addBox({ x: 9.2 * s, z: 7.6 * s, w: 1.15, d: 2.2, h: 1.35, kind: 'car', color: 0x2563eb, blocksSight: false })

  // 6. Auto Repair Garage
  addBox({ x: 16.5 * s, z: 4.6 * s, w: 1.2, d: 2.2, h: 1.35, kind: 'car', color: 0xf59e0b, blocksSight: false })
  const garBench = addBox({ x: halfW - 1.0, z: 10.4 * s, w: 0.78, d: 2.4 * s, h: 0.92, kind: 'kitchen', color: 0x334155, blocksSight: false })
  placeOn(loot, garBench, 0, -0.55, 'gold', '超跑金車匙', 3)
  placeOn(loot, garBench, 0, 0.55, 'drive', '行車電腦晶片', 2)

  waypoints.push(
    { x: -14.5 * s, z: storeZ },
    { x: -4.5 * s, z: storeZ },
    { x: 7.8 * s, z: storeZ },
    { x: 17.0 * s, z: storeZ },
    { x: xMgr, z: -10.5 * s },
    { x: xMgr, z: -5.0 * s },
    { x: xStock, z: -9.0 * s },
    { x: xStock, z: 3.2 * s },
    { x: xStock, z: 11.2 * s },
    { x: -15.5 * s, z: -4.5 * s, pause: true },
    { x: -10.9 * s, z: -8.6 * s, pause: true },
    { x: -6.3 * s, z: -8.6 * s, pause: true },
    { x: 0.4 * s, z: -6.8 * s, faceX: 0.4 * s, faceZ: -10.0 * s, pause: true },
    { x: 7.8 * s, z: -8.4 * s, faceX: 7.8 * s, faceZ: -11.4 * s, pause: true },
    { x: 17.0 * s, z: -7.5 * s, faceX: 17.0 * s, faceZ: -10.8 * s, pause: true },
    { x: -14.5 * s, z: 7.5 * s },
    { x: -3.8 * s, z: 7.5 * s },
    { x: 3.0 * s, z: 7.5 * s },
    { x: 0, z: 1.0 * s },
    { x: 0, z: 14.2 * s },
    { x: 16.5 * s, z: 10.6 * s, faceX: halfW - 1, faceZ: 10.4 * s, pause: true }
  )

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
    skyColor: 0x0c1322,
    ambientColor: 0xffe4b5,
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

const MAP_CACHE = new Map<string, MapData>()

export function getMap(id: MapId, size: MapSize): MapData {
  const key = `${id}:${size}`
  let m = MAP_CACHE.get(key)
  if (!m) {
    m = id === 'christmas' ? buildChristmas(size) : id === 'gas' ? buildGasStation(size) : buildOffice(size)
    MAP_CACHE.set(key, m)
  }
  return m
}

export function chooseMapSize(totalPlayers: number): MapSize {
  return totalPlayers <= 4 ? 'compact' : 'full'
}
