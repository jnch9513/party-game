import assert from 'node:assert/strict'
import { RoomEngine } from '../src/server/room-engine'
import { getMap, isFreePoint } from '../src/shared/maps'
import { RULES, shortestPath } from '../src/shared/rules'
import type { MapId, MapSize } from '../src/shared/types'

// 1. Verify all 6 map configurations (3 themes x 2 sizes)
for (const id of ['office', 'christmas', 'gas'] as MapId[]) {
  for (const size of ['compact', 'full'] as MapSize[]) {
    const map = getMap(id, size)
    assert(map.loot.length >= 14, `${id}:${size} should have >=14 loot items, got ${map.loot.length}`)
    assert(map.waypoints.length >= 20, `${id}:${size} should have >=20 waypoints, got ${map.waypoints.length}`)
    for (const wp of map.waypoints) {
      assert(isFreePoint(map.boxes, map.halfW, map.halfD, wp.x, wp.z, 0.34), `Waypoint blocked on ${id}:${size}`)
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
console.log('PASS all 6 multi-room maps: collision-free waypoints, 100% connected rooms, rich loot')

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

// Stealing resets whistle & adds score + refills ammo at 6 points
const map = room.map
const p1Actor = room.actors[j1.player.slot]
const item0 = map.loot[0]
p1Actor.x = item0.x
p1Actor.z = item0.z
assert(room.handleSteal(j1.player.id, item0.id, now))
assert.equal(j1.player.score, item0.points)

// Give p2 score higher than p3 (p3 stays at 0)
const p2Actor = room.actors[j2.player.slot]
const item1 = map.loot[1]
p2Actor.x = item1.x
p2Actor.z = item1.z
assert(room.handleSteal(j2.player.id, item1.id, now))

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
console.log('PASS Steal or Die rules: TV nameplates, hidden phone scores, whistle, 60s elimination, stabbing, sole survivor win')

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
