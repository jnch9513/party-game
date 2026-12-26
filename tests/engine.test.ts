import assert from 'node:assert/strict'
import { RoomEngine } from '../src/server/room-engine'
import { getMap, isFreePoint } from '../src/shared/maps'
import { RULES, shortestPath } from '../src/shared/rules'
import type { MapId, MapSize } from '../src/shared/types'

// 1. Verify all 6 large asymmetric multi-room map configurations (3 themes x 2 sizes)
for (const id of ['office', 'christmas', 'gas'] as MapId[]) {
  for (const size of ['compact', 'full'] as MapSize[]) {
    const map = getMap(id, size)
    assert(map.halfW >= 17, `${id}:${size} should be a large map (halfW >= 17), got ${map.halfW}`)
    assert(map.zones.length >= 6, `${id}:${size} should have >=6 distinct rooms, got ${map.zones.length}`)
    assert(map.loot.length >= 18, `${id}:${size} should have >=18 grounded loot items, got ${map.loot.length}`)
    assert(map.waypoints.length >= 30, `${id}:${size} should have >=30 waypoints, got ${map.waypoints.length}`)
    for (const wp of map.waypoints) {
      assert(isFreePoint(map.boxes, map.halfW, map.halfD, wp.x, wp.z, 0.34), `Waypoint blocked on ${id}:${size}`)
    }
    // Verify EVERY single loot item is physically grounded on real furniture (or tree skirt) AND reachable!
    for (const item of map.loot) {
      const onTreeSkirt = id === 'christmas' && item.y <= 0.25 && Math.hypot(item.x, item.z) <= 2.1
      const onFurniture = map.boxes.some(
        (b) =>
          b.kind !== 'wall' &&
          b.kind !== 'glass' &&
          Math.abs(item.x - b.x) <= b.w + 0.05 &&
          Math.abs(item.z - b.z) <= b.d + 0.05 &&
          Math.abs(item.y - (b.h + 0.14)) <= 0.05
      )
      assert(onTreeSkirt || onFurniture, `Loot "${item.label}" at (${item.x},${item.y},${item.z}) on ${id}:${size} is floating/ungrounded!`)
      const reachable = map.waypoints.some((w) => Math.hypot(w.x - item.x, w.z - item.z) <= RULES.STEAL_RANGE + 0.25)
      assert(reachable, `Loot "${item.label}" at (${item.x},${item.z}) on ${id}:${size} is not reachable from any waypoint!`)
    }
    // Check strong connectivity of waypoint graph (every room reachable!)
    const seen = new Set<number>([0])
    const queue = [0]
    while (queue.length) {
      const u = queue.shift()!
      for (const v of map.edges[u]) {
        if (!seen.has(v)) {
          seen.add(v)
          queue.push(v)
        }
      }
    }
    assert.equal(
      seen.size,
      map.waypoints.length,
      `${id}:${size} waypoint graph must be 100% connected (${seen.size}/${map.waypoints.length})`
    )
    const samplePath = shortestPath(map, 0, map.waypoints.length - 1)
    assert(samplePath.length >= 2, `Shortest path failed on ${id}:${size}`)
  }
}
console.log('PASS all 6 large multi-room maps: 100% connected rooms, 100% grounded & reachable loot')

// 2. Verify Act Normal: Steal or Die core loop, TV vs Phone privacy, 60s elimination, gun/stab/stamina
let now = 1_000_000
const room = new RoomEngine('TEST')
room.setConfig({ mapId: 'christmas', cap: 7, botFill: 0 })

const j1 = room.joinPlayer({ name: '小明', color: '#51f2c5' })
const j2 = room.joinPlayer({ name: '阿花', color: '#ff6b8b' })
const j3 = room.joinPlayer({ name: '小虎', color: '#ffd03b' })
assert(j1.player && j2.player && j3.player)

// Reconnect by token restores same player
const recon = room.joinPlayer({ token: j1.player.token, name: '小明' })
assert.equal(recon.player?.id, j1.player.id)

const started = room.startMatch(now, 42)
assert(started.ok)
assert.equal(room.phase, 'countdown')
assert.equal(room.mapSize, 'compact') // 3 players -> compact map!

// Finish countdown
now += RULES.COUNTDOWN_MS + 50
room.tick(now)
assert.equal(room.phase, 'play')

// Privacy check: Host TV gets player names on actors[]; Phone players NEVER see other player names or scores!
const hostSnap = room.getSnapshot({ role: 'host' }, now)
const p1Snap = room.getSnapshot({ role: 'player', playerId: j1.player.id }, now)

const namedOnTV = (hostSnap.actors ?? []).filter((a) => a.name).map((a) => a.name).sort()
assert.deepEqual(namedOnTV, ['小明', '小虎', '阿花'])
assert((p1Snap.actors ?? []).every((a) => a.name === undefined && a.pid === undefined), 'Phone must never receive actor names!')
assert(
  p1Snap.players.filter((p) => p.id !== j1.player!.id).every((p) => p.score === undefined),
  'Phone must not see other players hidden scores!'
)

// Stealing resets whistle & adds score (including +1 bonus if spotlight hotLootId)
const map = room.map
const p1Actor = room.actors[j1.player.slot]
const item0 = map.loot[0]
const item0WasHot = room.hotLootId === item0.id
p1Actor.x = item0.x
p1Actor.z = item0.z
assert(room.handleSteal(j1.player.id, item0.id, now))
assert.equal(j1.player.score, item0.points + (item0WasHot ? 1 : 0))

// Stealing the current hotLootId gives +1 bonus point and rotates hotLootId immediately
const hotId = room.hotLootId
assert(hotId >= 0, 'Spotlight hotLootId must be active')
const hotItem = map.loot[hotId]
const scoreBeforeHot = j1.player.score
p1Actor.x = hotItem.x
p1Actor.z = hotItem.z
assert(room.handleSteal(j1.player.id, hotItem.id, now + 100))
assert.equal(j1.player.score, scoreBeforeHot + hotItem.points + 1, 'Spotlight loot must grant +1 bonus point')
assert.notEqual(room.hotLootId, hotId, 'Spotlight loot must rotate immediately after being stolen')

// Give p2 score higher than p3 (p3 stays at 0 -> host dangerIds flags p3, phone never sees dangerIds!)
const p2Actor = room.actors[j2.player.slot]
const item1 = map.loot.find((l) => l.id !== item0.id && l.id !== hotId)!
p2Actor.x = item1.x
p2Actor.z = item1.z
assert(room.handleSteal(j2.player.id, item1.id, now + 200))

const hostDangerSnap = room.getSnapshot({ role: 'host' }, now + 250)
const p1PrivacySnap = room.getSnapshot({ role: 'player', playerId: j1.player.id }, now + 250)
assert(hostDangerSnap.dangerIds?.includes(j3.player.id), 'Host TV should flag lowest scorer in dangerIds')
assert.equal(p1PrivacySnap.dangerIds, undefined, 'Phone must NEVER receive dangerIds!')

// Test NPC mis-kill penalty: deducts 2 points, exposes actor for 5s, blocks draw/shoot/stab during lock!
const npc = room.actors.find((a) => !a.playerId && a.alive)!
npc.x = 0
npc.z = -3.4
p1Actor.x = -1.2
p1Actor.z = -3.4
const scoreBeforeNpcKill = j1.player.score
const npcYaw = Math.atan2(npc.x - p1Actor.x, npc.z - p1Actor.z)
assert(room.handleShoot(j1.player.id, npcYaw, npc.slot, now + 300))
assert.equal(npc.alive, false)
assert.equal(j1.player.score, Math.max(0, scoreBeforeNpcKill - RULES.NPC_KILL_PENALTY_SCORE), 'Killing innocent NPC must deduct 2 points')
assert.equal(j1.player.npcKills, 1)
const penalizedSnap = room.getSnapshot({ role: 'player', playerId: j1.player.id }, now + 400)
assert(penalizedSnap.self && penalizedSnap.self.penaltyIn > 4000, 'Player must receive 5s penalty lock')
assert(penalizedSnap.self.feedback?.kind === 'bad', 'Player must receive negative mis-kill feedback')
assert(penalizedSnap.actors?.[j1.player.slot]?.penalty === true, 'Penalized player must be exposed on actors[]')
room.handleDraw(j1.player.id, true, now + 500)
assert.equal(j1.player.weaponDrawn, false, 'Cannot draw gun during NPC mis-kill penalty')
assert.equal(room.handleStab(j1.player.id, npcYaw, undefined, now + 500), false, 'Cannot stab during NPC mis-kill penalty')

// Trigger whistle on p3 after 25s idle
now += RULES.WHISTLE_IDLE_MS + 100
room.tick(now)
assert(room.events.some((e) => e.type === 'whistle' && e.actorName === '小虎'), 'Idle player must whistle after 25s')

// Trigger 60-second elimination -> p3 (0 points) must be eliminated!
now = room.nextElimAt + 50
room.tick(now)
assert.equal(j3.player.alive, false, 'Lowest scorer (0 pts) must be eliminated at 60s')
assert.equal(j1.player.alive, true)
assert.equal(j2.player.alive, true)
assert.equal(room.phase, 'play', 'Game continues until 1 survivor left!')

// Test close-range stab eliminating p2 -> p1 wins immediately!
const p1a = room.actors[j1.player.slot]
const p2a = room.actors[j2.player.slot]
p2a.x = 0
p2a.z = -3.4
p1a.x = -0.9
p1a.z = -3.4
const aimYaw = Math.atan2(p2a.x - p1a.x, p2a.z - p1a.z)
assert(room.handleStab(j1.player.id, aimYaw, p2a.slot, now + 500))
assert.equal(j2.player.alive, false)
assert.equal(room.phase, 'result')
assert.equal(room.winner?.id, j1.player.id)
console.log('PASS Steal or Die rules: spotlight loot, NPC mis-kill penalty, TV dangerIds, hidden phone scores, whistle, 60s elim, stabbing, win')

// 3. Full 6-player (full map) simulated bot match to completion
const sim = new RoomEngine('SIM6')
sim.setConfig({ mapId: 'office', cap: 7, botFill: 6 })
let t = 2_000_000
assert(sim.startMatch(t, 999).ok)
assert.equal(sim.mapSize, 'full')
for (let step = 0; step < 6000 && sim.phase !== 'result'; step++) {
  t += 100
  sim.tick(t)
  for (const a of sim.actors) {
    assert(Number.isFinite(a.x) && Number.isFinite(a.z), 'Actor coordinates must remain finite')
  }
}
assert.equal(sim.phase, 'result', '6-player full-map bot match must finish cleanly')
assert(sim.winner, 'Match must crown a winner')
console.log(`PASS 6-player full-map simulation finished cleanly (winner: ${sim.winner.name}, score: ${sim.winner.score})`)

// 4. Multi-phone join across Cloudflare Durable Object WebSocket Hibernation (Phone A -> hibernate -> Phone B)
{
  const live = new RoomEngine('QRAB', 'host-tok-1')
  live.setConfig({ mapId: 'christmas', cap: 7, botFill: 0 })

  const phoneA = live.joinPlayer({ name: '電話A', color: '#51f2c5' })
  assert(phoneA.player, 'Phone A must join lobby')

  // Simulate Cloudflare DO Hibernation: serialize to SQLite JSON and wake up a fresh RoomEngine!
  const persistedJson = JSON.stringify(live.toPersistedState())
  const woken = RoomEngine.fromPersistedState(JSON.parse(persistedJson))
  assert.equal(woken.mapId, 'christmas', 'Map config must survive DO hibernation')
  assert.equal(woken.players.length, 1, 'Phone A must survive DO hibernation')
  assert.equal(woken.players[0].id, phoneA.player.id)

  // Phone B scans QR code after hibernation -> must NOT kick Phone A!
  const phoneB = woken.joinPlayer({ name: '電話B', color: '#ff6b8b' })
  assert(phoneB.player, 'Phone B must join lobby')
  assert.equal(woken.players.length, 2, 'Both Phone A and Phone B must remain in room')
  assert.notEqual(phoneA.player.id, phoneB.player.id)

  // Phone C scans with same name as Phone A -> auto-deduped, neither A nor B kicked!
  const phoneC = woken.joinPlayer({ name: '電話A', color: '#ffd03b' })
  assert(phoneC.player && phoneC.player.name === '電話A2')
  assert.equal(woken.players.length, 3)

  // Phone A snapshot still recognizes itself after Phone B & C joined
  const snapA = woken.getSnapshot({ role: 'player', playerId: phoneA.player.id })
  const snapB = woken.getSnapshot({ role: 'player', playerId: phoneB.player.id })
  const snapHost = woken.getSnapshot({ role: 'host' })
  assert.equal(snapA.me, phoneA.player.id)
  assert.equal(snapB.me, phoneB.player.id)
  assert.equal(snapHost.players.length, 3)

  // Phone C leaves cleanly in lobby -> leaves Phone A & B intact
  woken.leavePlayer(phoneC.player.id)
  assert.equal(woken.players.length, 2)

  // Defense-in-depth socket attachment recovery if a player socket survived wake-up
  woken.ensureHydratedPlayer({ id: 'sock9999', token: 'tok9999', name: '補回玩家', color: '#a892ff' })
  assert.equal(woken.players.length, 3)
  woken.leavePlayer('sock9999')

  // Starting match includes BOTH Phone A and Phone B with valid actor slots
  const st = woken.startMatch(3_000_000, 77)
  assert(st.ok, '2-phone match must start cleanly')
  const playA = woken.getSnapshot({ role: 'player', playerId: phoneA.player.id }, 3_000_000)
  const playB = woken.getSnapshot({ role: 'player', playerId: phoneB.player.id }, 3_000_000)
  assert(playA.mySlot !== undefined && playA.self, 'Phone A must have actor slot in match')
  assert(playB.mySlot !== undefined && playB.self, 'Phone B must have actor slot in match')
  assert.notEqual(playA.mySlot, playB.mySlot)
  console.log('PASS DO hibernation & multi-phone QR join: Phone A survives hibernation when Phone B joins')
}

