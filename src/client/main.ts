import { getMap, hasLineOfSight, MAP_META, moveWithCollision } from '../shared/maps'
import { clamp, dist2, findNearestLoot, RULES, wrapAngle } from '../shared/rules'
import { PLAYER_COLORS, type GameEvent, type MapId, type RoomSnapshot } from '../shared/types'
import { sfx } from './audio'
import { GameControls } from './controls'
import { LocalSoloTransport, WebSocketTransport, type GameTransport } from './net'
import { ArenaScene } from './scene'

declare global {
  interface Window {
    PartyQR?: new (typeNumber: number, errorCorrectLevel: number) => {
      addData(data: string): void
      make(): void
      getModuleCount(): number
      isDark(row: number, col: number): boolean
    }
  }
}

const root = document.getElementById('app')!
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!))

type ViewScreen = 'home' | 'join' | 'lobby' | 'arena' | 'result'
type BannerKind = 'info' | 'ok' | 'bad' | 'kill' | 'hot'

let currentScreen: ViewScreen | '' = ''
let transport: GameTransport | null = null
let snap: RoomSnapshot | null = null
let isSolo = false
let showTVNames = true
let showTVDanger = true
let autoDirector = true
let thirdPerson = true
let selectedMap: MapId = 'christmas'
let chosenColor: string = localStorage.getItem('an_color') || PLAYER_COLORS[0]
let chosenNick: string = localStorage.getItem('an_nick') || ''
let toastTimer: ReturnType<typeof setTimeout> | null = null
let lastEventId = 0
let lastFeedbackId = 0
let lastTickSec = -1
let bannerText = ''
let bannerKind: BannerKind = 'info'
let bannerUntil = 0
let flashKind: '' | 'bad' | 'good' = ''
let flashUntil = 0

// Active arena & home preview runtime
let arenaScene: ArenaScene | null = null
let homePreviewScene: ArenaScene | null = null
let homeRafId = 0
let homeLastTs = 0
let controls: GameControls | null = null
let rafId = 0
let localPose = { x: 0, z: 0, yaw: 0, pitch: -0.06, spd: 0, initialized: false }
let lastMoveSend = 0
let lastFrameTs = 0
let footstepAcc = 0
let wakeLock: WakeLockSentinel | null = null

function toast(msg: string, ms = 2400) {
  let el = document.getElementById('toast')
  if (!el) {
    el = document.createElement('div')
    el.id = 'toast'
    document.body.appendChild(el)
  }
  el.textContent = msg
  el.classList.add('on')
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => el?.classList.remove('on'), ms)
}

function showBanner(msg: string, kind: BannerKind = 'info', ms = 2600) {
  bannerText = msg
  bannerKind = kind
  bannerUntil = performance.now() + ms
}

function triggerFlash(kind: 'bad' | 'good', ms = 520) {
  flashKind = kind
  flashUntil = performance.now() + ms
}

async function requestWakeLock() {
  try {
    if ('wakeLock' in navigator && !wakeLock) {
      wakeLock = await navigator.wakeLock.request('screen')
    }
  } catch {}
}

function cleanupHomePreview() {
  if (homeRafId) cancelAnimationFrame(homeRafId)
  homeRafId = 0
  homePreviewScene?.dispose()
  homePreviewScene = null
}

function cleanupArena() {
  cleanupHomePreview()
  if (rafId) cancelAnimationFrame(rafId)
  rafId = 0
  sfx.stopBgm()
  controls?.destroy()
  controls = null
  arenaScene?.dispose()
  arenaScene = null
  localPose.initialized = false
  if (document.pointerLockElement) {
    try {
      document.exitPointerLock()
    } catch {}
  }
}

function leaveRoom() {
  if (!isSolo && snap && !snap.host) {
    transport?.send({ type: 'leave' })
  }
  cleanupArena()
  transport?.close()
  transport = null
  snap = null
  isSolo = false
  lastEventId = 0
  lastFeedbackId = 0
  history.replaceState(null, '', '/')
  renderHome()
}

function makeQrSvg(url: string): string {
  const QR = window.PartyQR
  if (!QR) return ''
  try {
    const qr = new QR(-1, 0) // Auto version, Error Correction M (15%)
    qr.addData(url)
    qr.make()
    const n = qr.getModuleCount()
    const pad = 4 // Standard 4-module quiet zone for instant iPhone/Android scan
    const size = n + pad * 2
    let d = ''
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (qr.isDark(r, c)) {
          d += `M${c + pad},${r + pad}h1v1h-1z`
        }
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges" role="img" aria-label="掃碼加入房間 QR Code"><rect width="${size}" height="${size}" fill="#ffffff"/><path d="${d}" fill="#090d18"/></svg>`
  } catch {
    return ''
  }
}

function findRoomZoneName(mapId: MapId, mapSize: 'compact' | 'full', x: number, z: number): string {
  const map = getMap(mapId, mapSize)
  for (const zone of map.zones) {
    if (Math.abs(x - zone.x) <= zone.w && Math.abs(z - zone.z) <= zone.d) return zone.name
  }
  return mapId === 'christmas' ? '聖誕樹大廳' : mapId === 'office' ? '開放工作區' : '油站前庭'
}

// ── Screens ──────────────────────────────────────────────────────────

function renderHome() {
  cleanupArena()
  currentScreen = 'home'
  root.innerHTML = `
    <div class="shell home">
      <canvas id="home-gl"></canvas>
      <canvas id="home-fx"></canvas>
      <div class="home-scrim" aria-hidden="true"></div>
      <header class="brand">
        <div class="badge-pill">🎄 聖誕派對版 · STEAL OR DIE</div>
        <h1 class="title">扮嘢大作戰</h1>
        <p class="subtitle">ACT NORMAL · 電視導播睇戲 × 手機混入人群偷嘢暗殺</p>
      </header>

      <div class="home-actions">
        <button class="btn primary big" id="btn-host">
          <span class="ico">📺</span>
          <span>開房投影（電視主持）</span>
        </button>
        <button class="btn secondary big" id="btn-join">
          <span class="ico">📱</span>
          <span>手機加入房間</span>
        </button>
        <div class="solo-row">
          <button class="btn ghost" id="btn-solo">🎮 單人試玩（對 AI）</button>
          <button class="btn ghost" id="btn-tvdemo">👀 電視睇戲試玩</button>
          <button class="btn ghost" id="btn-rules">📖 點玩？</button>
        </div>
      </div>

      <div class="map-preview-strip">
        ${(['christmas', 'office', 'gas'] as MapId[])
          .map(
            (id) => `
          <button class="map-chip ${selectedMap === id ? 'active' : ''}" data-map="${id}">
            <strong>${id === 'christmas' ? '🎄' : id === 'office' ? '🏢' : '⛽'} ${MAP_META[id].name}</strong>
            <span>${MAP_META[id].subtitle}</span>
          </button>`
          )
          .join('')}
      </div>
    </div>
  `

  // Start live orbiting 3D diorama background!
  const hgl = document.getElementById('home-gl') as HTMLCanvasElement | null
  const hfx = document.getElementById('home-fx') as HTMLCanvasElement | null
  if (hgl && hfx) {
    try {
      homePreviewScene = new ArenaScene(hgl, hfx)
      homeLastTs = performance.now()
      const loopHome = (ts: number) => {
        if (currentScreen !== 'home' || !homePreviewScene) return
        homeRafId = requestAnimationFrame(loopHome)
        const dt = clamp((ts - homeLastTs) / 1000, 0.001, 0.06)
        homeLastTs = ts
        homePreviewScene.renderPreview(getMap(selectedMap, 'full'), ts, dt)
      }
      homeRafId = requestAnimationFrame(loopHome)
    } catch {}
  }

  root.querySelectorAll<HTMLButtonElement>('.map-chip').forEach((btn) => {
    btn.onclick = () => {
      sfx.unlock()
      selectedMap = btn.dataset.map as MapId
      root.querySelectorAll('.map-chip').forEach((c) => c.classList.toggle('active', c === btn))
    }
  })

  document.getElementById('btn-host')!.onclick = () => {
    sfx.unlock()
    createOnlineHost()
  }
  document.getElementById('btn-join')!.onclick = () => {
    sfx.unlock()
    renderJoinForm('')
  }
  document.getElementById('btn-solo')!.onclick = () => {
    sfx.unlock()
    startSolo('player')
  }
  document.getElementById('btn-tvdemo')!.onclick = () => {
    sfx.unlock()
    startSolo('host')
  }
  document.getElementById('btn-rules')!.onclick = () => openRulesModal()
}

function openRulesModal() {
  const dlg = document.createElement('dialog')
  dlg.className = 'modal'
  dlg.innerHTML = `
    <h2>📖 Act Normal: Steal or Die 玩法</h2>
    <ul class="rules-list">
      <li><b>全員同款賓客外表</b>：真人同 NPC 共用同一套造型，靠行路節奏、停頓同偷嘢破綻認人！</li>
      <li><b>每 60 秒淘汰最低分</b>：分數完全隱藏！周圍偷綠色發光物品（+1/+2/+3分），搶<b>🔥 焦點大獎光柱</b>額外 +1 分！太耐唔偷會吹口哨露餡。</li>
      <li><b>暗藏手槍 ＋ 近身暗殺</b>：起手 2 發子彈（每偷 6 分補 1 發）＋近身匕首。<b>⚠️ 誤殺無辜 NPC 會即扣 2 分、禁武減速兼全場紅色曝光 5 秒！</b></li>
      <li><b>流暢多點觸控</b>：左手隨意掃控浮動搖桿（內圈＝NPC 步速），右手同時轉視角、偷嘢、開槍、收槍或點一下開關奔跑！</li>
      <li><b>電視自動導播</b>：電視上帝視角頭頂顯示彩色名牌＋實時動作標籤，發生暗殺／淘汰自動拉近鏡頭打聚光燈！</li>
    </ul>
    <button class="btn primary" id="close-rules">明白！即刻開玩</button>
  `
  document.body.appendChild(dlg)
  dlg.showModal()
  dlg.querySelector('#close-rules')!.addEventListener('click', () => {
    dlg.close()
    dlg.remove()
  })
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) {
      dlg.close()
      dlg.remove()
    }
  })
}

function renderJoinForm(prefillCode: string) {
  cleanupArena()
  currentScreen = 'join'
  root.innerHTML = `
    <div class="shell center">
      <form class="card join-card" id="join-form">
        <div class="card-head">
          <button type="button" class="icon-btn" id="back-home">←</button>
          <h2>📱 加入房間</h2>
        </div>

        <label class="field">
          <span>4 位房號</span>
          <input id="inp-code" required maxlength="4" autocapitalize="characters" autocomplete="off" placeholder="例如 K7MP" value="${esc(prefillCode)}" />
        </label>

        <label class="field">
          <span>你嘅暱稱（會顯示喺電視頭頂）</span>
          <input id="inp-nick" required maxlength="10" autocomplete="off" placeholder="輸入名字" value="${esc(chosenNick)}" />
        </label>

        <div class="field">
          <span>揀你嘅名牌顏色</span>
          <div class="color-row">
            ${PLAYER_COLORS.map(
              (c) => `<button type="button" class="swatch ${c === chosenColor ? 'active' : ''}" data-color="${c}" style="background:${c}"></button>`
            ).join('')}
          </div>
        </div>

        <button type="submit" class="btn primary big">🚀 立即入場</button>
      </form>
    </div>
  `

  document.getElementById('back-home')!.onclick = () => renderHome()
  root.querySelectorAll<HTMLButtonElement>('.swatch').forEach((sw) => {
    sw.onclick = () => {
      chosenColor = sw.dataset.color!
      root.querySelectorAll('.swatch').forEach((x) => x.classList.remove('active'))
      sw.classList.add('active')
    }
  })

  const form = document.getElementById('join-form') as HTMLFormElement
  form.onsubmit = (e) => {
    e.preventDefault()
    sfx.unlock()
    const code = (document.getElementById('inp-code') as HTMLInputElement).value.trim().toUpperCase()
    const nick = (document.getElementById('inp-nick') as HTMLInputElement).value.trim()
    if (code.length < 4) {
      toast('請輸入 4 位房號')
      return
    }
    if (!nick) {
      toast('請輸入暱稱')
      return
    }
    chosenNick = nick
    try {
      localStorage.setItem('an_nick', nick)
      localStorage.setItem('an_color', chosenColor)
    } catch {}
    connectOnline(code, { role: 'player', name: nick, color: chosenColor, token: localStorage.getItem(`an_tok_${code}`) || undefined })
  }
}

async function createOnlineHost() {
  toast('建立房間中…')
  try {
    const res = await fetch('/api/create', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ mapId: selectedMap }),
    })
    const data = (await res.json()) as { code?: string; hostToken?: string; error?: string }
    if (!res.ok || !data.code || !data.hostToken) {
      toast(data.error || '開房失敗，請再試')
      return
    }
    try {
      sessionStorage.setItem(`an_host_${data.code}`, data.hostToken)
    } catch {}
    connectOnline(data.code, { role: 'host', token: data.hostToken })
  } catch {
    toast('連線失敗，請檢查網絡')
  }
}

function connectOnline(code: string, hello: { role: 'host' | 'player'; token?: string; name?: string; color?: string }) {
  transport?.close()
  isSolo = false
  lastEventId = 0
  lastFeedbackId = 0
  requestWakeLock()

  transport = new WebSocketTransport(code, hello, {
    onWelcome: (w) => {
      try {
        if (w.role === 'host') {
          sessionStorage.setItem(`an_host_${w.code}`, w.token)
        } else {
          localStorage.setItem(`an_tok_${w.code}`, w.token)
          history.replaceState(null, '', `/?room=${w.code}`)
        }
      } catch {}
    },
    onState: (s) => onSnapshot(s),
    onError: (msg) => {
      toast(msg, 3200)
      if (!snap) renderHome()
    },
    onStatus: (ok) => {
      const dot = document.getElementById('conn-dot')
      if (dot) dot.classList.toggle('off', !ok)
    },
  })
}

function startSolo(role: 'host' | 'player') {
  transport?.close()
  isSolo = true
  lastEventId = 0
  lastFeedbackId = 0
  requestWakeLock()
  transport = new LocalSoloTransport(
    { mapId: selectedMap, role, playerName: chosenNick || '你', botCount: role === 'host' ? 5 : 4 },
    (s) => onSnapshot(s)
  )
}

// ── State Sync & Audio Triggers ─────────────────────────────────────

function onSnapshot(nextSnap: RoomSnapshot) {
  const prevPhase = snap?.phase
  snap = nextSnap

  // Private immediate feedback (mis-kill penalty, real kill confirmation, jackpot steal)
  if (!snap.host && snap.self?.feedback && snap.self.feedback.id !== lastFeedbackId) {
    lastFeedbackId = snap.self.feedback.id
    const fb = snap.self.feedback
    if (fb.kind === 'bad') {
      sfx.penalty()
      showBanner(fb.text, 'bad', 3400)
      triggerFlash('bad', 650)
      arenaScene?.triggerShake(0.35)
      arenaScene?.triggerHitmarker('bad')
    } else {
      showBanner(fb.text, 'ok', 2800)
      triggerFlash('good', 480)
      arenaScene?.triggerHitmarker('kill')
    }
  }

  // Handle world events for spatial sound effects & TV broadcast banners
  if (snap.events) {
    for (const ev of snap.events) {
      if (ev.id <= lastEventId) continue
      lastEventId = ev.id
      handleEventFX(ev, snap)
    }
  }

  if (snap.phase === 'lobby') {
    if (prevPhase && prevPhase !== 'lobby') cleanupArena()
    renderLobby(snap)
  } else if (snap.phase === 'countdown' || snap.phase === 'play') {
    if (currentScreen !== 'arena') {
      mountArena(snap)
    }
    updateArenaHUD(snap)
  } else if (snap.phase === 'result') {
    if (prevPhase !== 'result') {
      sfx.stopBgm()
      sfx.victory()
      cleanupArena()
    }
    renderResult(snap)
  }
}

function handleEventFX(ev: GameEvent, s: RoomSnapshot) {
  const myActor = s.mySlot !== undefined ? s.actors?.[s.mySlot] : undefined
  const d = !s.host && myActor ? dist2(myActor.x, myActor.z, ev.x, ev.z) : 0
  const gain = s.host ? 0.9 : clamp(1 - d / 15, 0.14, 1)

  if (ev.type === 'steal') {
    if (s.host || d <= RULES.STEAL_SOUND_RANGE) sfx.steal(ev.points || 1, gain, !!ev.hot)
    if (s.host && (ev.hot || (ev.points ?? 0) >= 3)) {
      showBanner(
        ev.hot ? `🔥 ${ev.actorName} 搶走焦點大獎「${ev.itemLabel}」(+${ev.points})！` : `💎 ${ev.actorName} 偷走 ${ev.itemLabel} (+${ev.points})！`,
        'hot',
        2600
      )
    }
  } else if (ev.type === 'whistle') {
    if (s.host || d <= RULES.WHISTLE_SOUND_RANGE) sfx.whistle(gain)
  } else if (ev.type === 'shoot') {
    sfx.gunshot(gain)
    if (!s.host && d < 6) arenaScene?.triggerShake(0.14)
  } else if (ev.type === 'stab') {
    if (s.host || d <= 6.5) sfx.stab(gain)
  } else if (ev.type === 'kill') {
    if (ev.weapon === 'stab') {
      if (s.host || d <= 8) sfx.stab(gain)
    } else {
      sfx.gunshot(gain)
    }
    sfx.kill()
    if (s.host) {
      showBanner(
        ev.weapon === 'stab'
          ? `🔪 ${ev.actorName} 近身暗殺咗 ${ev.targetName}！`
          : `💀 ${ev.actorName} 一槍淘汰咗 ${ev.targetName}！`,
        'kill',
        3200
      )
    } else {
      showBanner(`💀 ${ev.targetName || '有人'} 被淘汰出局！`, 'kill', 2600)
    }
  } else if (ev.type === 'npc_kill') {
    if (ev.weapon === 'stab') {
      if (s.host || d <= 7) sfx.stab(gain)
    } else {
      sfx.gunshot(gain)
    }
    if (s.host) {
      sfx.penalty()
      showBanner(`😅 ${ev.actorName} 殺錯無辜 NPC！${ev.points ? `扣 ${ev.points} 分 · ` : ''}禁武 5 秒`, 'bad', 2800)
    }
  } else if (ev.type === 'elim') {
    sfx.elim()
    showBanner(`⏰ 60 秒淘汰！${ev.targetName} 分數最低出局！`, 'kill', 3800)
  } else if (ev.type === 'tie') {
    sfx.tick(true)
    showBanner(`⚖️ 60 秒結算同分！全員驚險留低！`, 'info', 2800)
  }
}

// ── Lobby Screen ────────────────────────────────────────────────────

function renderLobby(s: RoomSnapshot) {
  cleanupHomePreview()
  currentScreen = 'lobby'
  const joinUrl = `${location.origin}/?room=${s.code}`

  if (s.host) {
    const canStart = s.players.length + s.botFill >= RULES.MIN_PLAYERS
    root.innerHTML = `
      <div class="shell lobby-tv">
        <div class="lobby-top">
          <div class="brand-mini">🎄 扮嘢大作戰 · <strong>STEAL OR DIE</strong></div>
          <div class="top-controls">
            <span class="conn-pill"><i id="conn-dot"></i>連線中</span>
            <button class="btn small ghost" id="btn-full">⛶ 全螢幕</button>
            <button class="btn small ghost" id="btn-exit">離開</button>
          </div>
        </div>

        <div class="lobby-grid">
          <section class="panel qr-panel">
            <h2>手機掃碼入場</h2>
            <div class="qr-box">${makeQrSvg(joinUrl)}</div>
            <div class="room-code-big">${s.code}</div>
            <p class="url-hint">${esc(joinUrl)}</p>
            <button class="btn small ghost" id="btn-copy">📋 複製連結</button>
          </section>

          <section class="panel setup-panel">
            <div class="setup-header">
              <h2>已入場玩家 <em>${s.players.length} / ${s.cap}</em></h2>
              <span class="size-badge">${s.players.length + s.botFill <= 4 ? '精簡地圖' : '完整大地圖'}</span>
            </div>

            <div class="player-grid">
              ${
                s.players.length === 0
                  ? `<div class="empty-slot">等朋友用手機掃碼加入…（或開 AI 補位即玩）</div>`
                  : s.players
                      .map(
                        (p) => `
                  <div class="p-card" style="border-color:${p.color}">
                    <span class="p-dot" style="background:${p.color}"></span>
                    <strong>${esc(p.name)}</strong>
                    ${p.connected ? '' : '<span class="away">斷線</span>'}
                    <button class="kick-btn" data-kick="${p.id}" title="踢走">✕</button>
                  </div>`
                      )
                      .join('')
              }
            </div>

            <div class="cfg-section">
              <div class="cfg-label">揀場地</div>
              <div class="seg-row">
                ${(['christmas', 'office', 'gas'] as MapId[])
                  .map(
                    (id) =>
                      `<button class="seg ${s.mapId === id ? 'active' : ''}" data-map="${id}">${id === 'christmas' ? '🎄' : id === 'office' ? '🏢' : '⛽'} ${MAP_META[id].name}</button>`
                  )
                  .join('')}
              </div>

              <div class="cfg-split">
                <div>
                  <div class="cfg-label">人數上限：<b>${s.cap} 人</b></div>
                  <div class="seg-row">
                    ${[4, 7, 10].map((n) => `<button class="seg ${s.cap === n ? 'active' : ''}" data-cap="${n}">${n}人</button>`).join('')}
                  </div>
                </div>
                <div>
                  <div class="cfg-label">AI 補位：<b>${s.botFill} 個</b></div>
                  <div class="seg-row">
                    ${[0, 2, 4].map((n) => `<button class="seg ${s.botFill === n ? 'active' : ''}" data-bot="${n}">${n === 0 ? '無' : '+' + n}</button>`).join('')}
                  </div>
                </div>
              </div>
            </div>

            <button class="btn primary big start-btn" id="btn-start" ${canStart ? '' : 'disabled'}>
              ${canStart ? '🔥 開始遊戲（Steal or Die）' : '至少要 2 人先可以開始'}
            </button>
          </section>
        </div>
      </div>
    `

    document.getElementById('btn-exit')!.onclick = () => leaveRoom()
    document.getElementById('btn-full')!.onclick = () => {
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
      else document.documentElement.requestFullscreen?.().catch(() => {})
    }
    document.getElementById('btn-copy')!.onclick = () => {
      navigator.clipboard?.writeText(joinUrl).then(() => toast('已複製連結！')).catch(() => toast(joinUrl))
    }
    document.getElementById('btn-start')!.onclick = () => {
      sfx.unlock()
      transport?.send({ type: 'start' })
    }
    root.querySelectorAll<HTMLButtonElement>('[data-map]').forEach((b) => {
      b.onclick = () => transport?.send({ type: 'config', mapId: b.dataset.map as MapId })
    })
    root.querySelectorAll<HTMLButtonElement>('[data-cap]').forEach((b) => {
      b.onclick = () => transport?.send({ type: 'config', cap: Number(b.dataset.cap) })
    })
    root.querySelectorAll<HTMLButtonElement>('[data-bot]').forEach((b) => {
      b.onclick = () => transport?.send({ type: 'config', botFill: Number(b.dataset.bot) })
    })
    root.querySelectorAll<HTMLButtonElement>('[data-kick]').forEach((b) => {
      b.onclick = () => transport?.send({ type: 'kick', playerId: b.dataset.kick! })
    })
    return
  }

  // Phone Player Waiting Lobby
  const me = s.players.find((p) => p.id === s.me)
  root.innerHTML = `
    <div class="shell center">
      <div class="card phone-lobby">
        <div class="room-pill">房間 ${s.code} · ${MAP_META[s.mapId].name}</div>
        <h2>已加入房間！</h2>
        <p class="wait-hint">望實電視畫面，等主持開波…</p>

        <div class="my-badge" style="border-color:${me?.color || chosenColor}">
          <span class="p-dot" style="background:${me?.color || chosenColor}"></span>
          <strong>${esc(me?.name || chosenNick)}</strong>
        </div>

        <div class="color-row compact">
          ${PLAYER_COLORS.map(
            (c) => `<button type="button" class="swatch ${c === me?.color ? 'active' : ''}" data-pcolor="${c}" style="background:${c}"></button>`
          ).join('')}
        </div>

        <div class="mini-roster">
          ${s.players.map((p) => `<span class="mini-tag" style="border-color:${p.color}">${esc(p.name)}</span>`).join('')}
        </div>

        <button class="btn ghost small" id="btn-leave-p">離開房間</button>
      </div>
    </div>
  `
  document.getElementById('btn-leave-p')!.onclick = () => leaveRoom()
  root.querySelectorAll<HTMLButtonElement>('[data-pcolor]').forEach((b) => {
    b.onclick = () => {
      const c = b.dataset.pcolor!
      chosenColor = c
      try {
        localStorage.setItem('an_color', c)
      } catch {}
      transport?.send({ type: 'profile', name: me?.name || chosenNick, color: c })
    }
  })
}

// ── Live 3D Arena Screen ────────────────────────────────────────────

function bindInstantTap(el: HTMLElement | null, handler: () => void) {
  if (!el) return
  el.addEventListener('pointerdown', (e) => {
    e.preventDefault()
    e.stopPropagation()
    sfx.unlock()
    handler()
  })
}

function mountArena(s: RoomSnapshot) {
  cleanupArena()
  currentScreen = 'arena'
  lastTickSec = -1
  footstepAcc = 0
  const isTV = s.host

  root.innerHTML = `
    <div class="arena-wrap ${isTV ? 'tv-mode' : 'phone-mode'}" id="arena-wrap">
      <canvas id="gl-canvas"></canvas>
      <canvas id="fx-canvas"></canvas>
      <div class="vignette" id="hud-vignette"></div>

      <div class="hud-top">
        <div class="hud-left">
          ${
            isTV
              ? `<div class="pill strong">📺 ${MAP_META[s.mapId].name}</div>
                 <div class="pill" id="hud-alive">存活 ${s.aliveCount} 人</div>`
              : `<div class="pill score-pill" id="hud-score">💰 0 分</div>
                 <div class="pill ammo-pill" id="hud-ammo">🔫 ●●</div>
                 <div class="pill zone-pill" id="hud-zone">🎄 探索中</div>`
          }
        </div>

        <div class="hud-center">
          <div class="elim-clock" id="hud-clock">
            <span class="lbl">淘汰倒數</span>
            <strong id="clock-num">60s</strong>
          </div>
        </div>

        <div class="hud-right">
          ${
            isTV
              ? `<button class="pill btn-pill" id="btn-names">🏷️ 名牌 ${showTVNames ? '開' : '關'}</button>
                 <button class="pill btn-pill" id="btn-dir">🎥 導播 ${autoDirector ? '開' : '關'}</button>
                 <button class="pill btn-pill" id="btn-danger">⚠️ 戰況 ${showTVDanger ? '開' : '關'}</button>`
              : `<div class="pill alive-mini" id="hud-alive-p">👤 ${s.aliveCount}</div>
                 <button class="pill btn-pill" id="btn-cam">${thirdPerson ? '3P' : '1P'}</button>`
          }
          <button class="pill btn-pill" id="btn-bgm" title="背景音樂">${sfx.bgmMuted ? '🔇🎵' : '🎵'}</button>
          <button class="pill btn-pill" id="btn-mute" title="音效">${sfx.muted ? '🔇' : '🔊'}</button>
          <button class="pill btn-pill" id="btn-quit">✕</button>
        </div>
      </div>

      <div class="banner-box" id="hud-banner"></div>
      <div class="countdown-overlay" id="hud-countdown"></div>
      <div class="whistle-warn" id="hud-whistle"></div>

      ${
        isTV
          ? `<div class="tv-feed" id="tv-feed"></div>
             <div class="tv-roster" id="tv-roster"></div>`
          : `<div class="spectate-bar" id="spectate-bar" hidden></div>
             <div class="phone-controls" id="phone-controls">
               <div class="stick-pad" id="stick-pad">
                 <div class="stick-ring" id="stick-ring">
                   <div class="stick-pace-ring"></div>
                   <div class="stick-knob" id="stick-knob"></div>
                 </div>
                 <div class="stamina-wrap"><div class="stamina-fill" id="stamina-fill"></div></div>
               </div>

               <div class="act-cluster">
                 <div class="act-sub-row">
                   <button class="act-btn emote" id="act-emote">🎭<small>扮嘢</small></button>
                   <button class="act-btn holster" id="act-holster" hidden>⬇️<small>收槍</small></button>
                 </div>
                 <button class="act-btn sprint" id="act-sprint">🏃<small id="sprint-lbl">奔跑</small></button>
                 <button class="act-btn stab" id="act-stab">🔪<small id="stab-lbl">刺殺</small></button>
                 <button class="act-btn gun" id="act-gun">🔫<small id="gun-lbl">拔槍</small></button>
                 <button class="act-btn steal" id="act-steal">💎<small id="steal-lbl">偷取</small></button>
               </div>
             </div>`
      }
    </div>
  `

  const glCanvas = document.getElementById('gl-canvas') as HTMLCanvasElement
  const fxCanvas = document.getElementById('fx-canvas') as HTMLCanvasElement
  arenaScene = new ArenaScene(glCanvas, fxCanvas)
  sfx.startBgm(s.mapId, isTV)

  document.getElementById('btn-bgm')!.onclick = () => {
    sfx.unlock()
    const m = sfx.toggleBgm()
    document.getElementById('btn-bgm')!.textContent = m ? '🔇🎵' : '🎵'
  }
  document.getElementById('btn-mute')!.onclick = () => {
    sfx.unlock()
    const m = sfx.toggleMute()
    document.getElementById('btn-mute')!.textContent = m ? '🔇' : '🔊'
  }
  document.getElementById('btn-quit')!.onclick = () => {
    if (isSolo) leaveRoom()
    else if (s.host) transport?.send({ type: 'lobby' })
    else leaveRoom()
  }

  if (isTV) {
    document.getElementById('btn-names')!.onclick = () => {
      showTVNames = !showTVNames
      document.getElementById('btn-names')!.textContent = `🏷️ 名牌 ${showTVNames ? '開' : '關'}`
    }
    document.getElementById('btn-dir')!.onclick = () => {
      autoDirector = !autoDirector
      document.getElementById('btn-dir')!.textContent = `🎥 導播 ${autoDirector ? '開' : '關'}`
    }
    document.getElementById('btn-danger')!.onclick = () => {
      showTVDanger = !showTVDanger
      document.getElementById('btn-danger')!.textContent = `⚠️ 戰況 ${showTVDanger ? '開' : '關'}`
    }
  } else {
    const toggleCam = () => {
      thirdPerson = !thirdPerson
      const b = document.getElementById('btn-cam')
      if (b) b.textContent = thirdPerson ? '3P' : '1P'
    }
    bindInstantTap(document.getElementById('btn-cam'), toggleCam)

    const doSteal = () => {
      if (!snap || snap.phase !== 'play' || !snap.self?.alive) return
      const map = getMap(snap.mapId, snap.mapSize)
      const lootId = findNearestLoot(map, localPose.x, localPose.z, localPose.yaw, new Set(snap.takenLoot ?? []))
      if (lootId >= 0) {
        transport?.send({ type: 'steal', lootId })
      } else {
        toast('行近發光物品先偷到！', 1100)
      }
    }

    const doStab = () => {
      if (!snap || snap.phase !== 'play' || !snap.self?.alive) return
      if (snap.self.penaltyIn > 0) {
        toast(`誤殺懲罰中！禁武剩餘 ${Math.ceil(snap.self.penaltyIn / 1000)} 秒`, 1200)
        return
      }
      if (snap.self.stabReadyIn > 0) return
      const targetSlot = findTargetActor(snap, RULES.STAB_RANGE, RULES.STAB_CONE_RAD)
      transport?.send({ type: 'stab', yaw: localPose.yaw, targetSlot: targetSlot >= 0 ? targetSlot : undefined })
    }

    const doGunPrimary = () => {
      if (!snap || snap.phase !== 'play' || !snap.self?.alive) return
      if (snap.self.penaltyIn > 0) {
        toast(`誤殺懲罰中！禁武剩餘 ${Math.ceil(snap.self.penaltyIn / 1000)} 秒`, 1200)
        return
      }
      if (snap.self.ammo <= 0) {
        toast('冇子彈！偷滿 6 分自動補 1 發，或用近身刺殺', 1500)
        return
      }
      if (!snap.self.weaponDrawn) {
        sfx.draw()
        transport?.send({ type: 'draw', drawn: true })
        return
      }
      if (snap.self.shootReadyIn > 0) return
      const targetSlot = findTargetActor(snap, RULES.SHOOT_RANGE, 0.22)
      arenaScene?.triggerShake(0.2)
      transport?.send({ type: 'shoot', yaw: localPose.yaw, targetSlot: targetSlot >= 0 ? targetSlot : undefined })
    }

    const doHolster = () => {
      if (!snap || snap.phase !== 'play' || !snap.self?.alive) return
      if (snap.self.weaponDrawn) {
        sfx.holster()
        transport?.send({ type: 'draw', drawn: false })
      }
    }

    const doEmote = () => {
      if (!snap || snap.phase !== 'play' || !snap.self?.alive) return
      transport?.send({ type: 'emote' })
      toast('🎭 裝作自然聊天／參觀中…', 1300)
    }

    const doGunToggle = () => {
      if (!snap || snap.phase !== 'play' || !snap.self?.alive) return
      if (snap.self.penaltyIn > 0) return
      const next = !snap.self.weaponDrawn
      if (next && snap.self.ammo <= 0) return
      if (next) sfx.draw()
      else sfx.holster()
      transport?.send({ type: 'draw', drawn: next })
    }

    const wrapEl = document.getElementById('arena-wrap')!
    const ringEl = document.getElementById('stick-ring')
    const knobEl = document.getElementById('stick-knob')
    controls = new GameControls(wrapEl, ringEl, knobEl, {
      onSteal: doSteal,
      onStab: doStab,
      onGunPrimary: doGunPrimary,
      onGunToggle: doGunToggle,
      onCamToggle: toggleCam,
      onEmote: doEmote,
    })

    // Instant multi-touch pointerdown bindings: walk + look + act ALL simultaneously!
    bindInstantTap(document.getElementById('act-steal'), doSteal)
    bindInstantTap(document.getElementById('act-stab'), doStab)
    bindInstantTap(document.getElementById('act-gun'), doGunPrimary)
    bindInstantTap(document.getElementById('act-holster'), doHolster)
    bindInstantTap(document.getElementById('act-emote'), doEmote)
    bindInstantTap(document.getElementById('act-sprint'), () => {
      if (!controls) return
      if (snap?.self && snap.self.penaltyIn > 0) {
        controls.sprintToggle = false
        toast('誤殺暴露期間唔可以奔跑！', 1100)
        return
      }
      controls.sprintToggle = !controls.sprintToggle
    })
  }

  lastFrameTs = performance.now()
  rafId = requestAnimationFrame(arenaLoop)
}

function findTargetActor(s: RoomSnapshot, range: number, cone: number): number {
  const map = getMap(s.mapId, s.mapSize)
  let best = -1
  let bestDist = range
  for (const a of s.actors ?? []) {
    if (!a.alive || a.i === s.mySlot) continue
    const d = dist2(localPose.x, localPose.z, a.x, a.z)
    if (d > bestDist) continue
    const ang = Math.atan2(a.x - localPose.x, a.z - localPose.z)
    const tol = Math.max(cone, Math.atan2(0.45, Math.max(0.5, d)))
    if (Math.abs(wrapAngle(ang - localPose.yaw)) <= tol && hasLineOfSight(map.boxes, localPose.x, localPose.z, a.x, a.z, true)) {
      best = a.i
      bestDist = d
    }
  }
  return best
}

function arenaLoop(ts: number) {
  if (currentScreen !== 'arena' || !snap || !arenaScene) return
  rafId = requestAnimationFrame(arenaLoop)

  const dt = clamp((ts - lastFrameTs) / 1000, 0.001, 0.06)
  lastFrameTs = ts
  const map = getMap(snap.mapId, snap.mapSize)
  let sprintingNow = false

  // Local client-side prediction for silky 60fps iPhone movement
  if (!snap.host && snap.mySlot !== undefined) {
    const myActor = snap.actors?.find((a) => a.i === snap!.mySlot)
    if (myActor && !localPose.initialized) {
      localPose.x = myActor.x
      localPose.z = myActor.z
      localPose.yaw = myActor.yaw
      localPose.pitch = -0.08
      localPose.initialized = true
    } else if (myActor && snap.self?.alive && snap.phase === 'play' && controls) {
      const inp = controls.sample(dt)
      controls.applyLook(localPose, inp)

      const penalized = snap.self.penaltyIn > 0
      if ((penalized || snap.self.stamina <= 2) && controls.sprintToggle) {
        controls.sprintToggle = false
      }
      const canSprint = !penalized && inp.sprint && snap.self.stamina > 2
      const baseWalk = penalized ? RULES.PLAYER_WALK_SPEED * 0.78 : RULES.PLAYER_WALK_SPEED
      const speedCap = canSprint ? RULES.PLAYER_SPRINT_SPEED : baseWalk
      const mag = Math.hypot(inp.moveX, inp.moveZ)
      const moveSpeed = mag > 0.04 ? speedCap * clamp(mag, 0, 1) : 0
      sprintingNow = canSprint && moveSpeed > baseWalk + 0.2

      const sinY = Math.sin(localPose.yaw)
      const cosY = Math.cos(localPose.yaw)
      const worldX = inp.moveZ * sinY - inp.moveX * cosY
      const worldZ = inp.moveZ * cosY + inp.moveX * sinY
      const wLen = Math.hypot(worldX, worldZ)

      if (wLen > 0.04 && moveSpeed > 0.05) {
        moveWithCollision(map.boxes, map.halfW, map.halfD, localPose, (worldX / wLen) * moveSpeed * dt, (worldZ / wLen) * moveSpeed * dt)
        localPose.spd = moveSpeed
        footstepAcc += moveSpeed * dt
        if (footstepAcc >= (sprintingNow ? 1.15 : 1.35)) {
          footstepAcc = 0
          sfx.footstep(sprintingNow)
        }
      } else {
        localPose.spd = 0
      }

      // Soft server reconciliation
      const drift = dist2(localPose.x, localPose.z, myActor.x, myActor.z)
      if (drift > 2.2) {
        localPose.x = myActor.x
        localPose.z = myActor.z
      }

      // Update current room badge
      const zoneEl = document.getElementById('hud-zone')
      if (zoneEl) {
        zoneEl.textContent = `📍 ${findRoomZoneName(snap.mapId, snap.mapSize, localPose.x, localPose.z)}`
      }

      // Send pose to Durable Object at 20Hz
      if (ts - lastMoveSend >= 48) {
        lastMoveSend = ts
        transport?.send({
          type: 'move',
          x: +localPose.x.toFixed(3),
          z: +localPose.z.toFixed(3),
          yaw: +localPose.yaw.toFixed(4),
          spd: +localPose.spd.toFixed(2),
          sprint: canSprint,
        })
      }
    }
  }

  const nearLootId =
    !snap.host && snap.self?.alive && snap.phase === 'play'
      ? findNearestLoot(map, localPose.x, localPose.z, localPose.yaw, new Set(snap.takenLoot ?? []))
      : -1
  const aimTargetSlot =
    !snap.host && snap.self?.alive && snap.self.weaponDrawn ? findTargetActor(snap, RULES.SHOOT_RANGE, 0.22) : -1
  const stabTargetSlot =
    !snap.host && snap.self?.alive && snap.self.stabReadyIn <= 0 && snap.self.penaltyIn <= 0
      ? findTargetActor(snap, RULES.STAB_RANGE, RULES.STAB_CONE_RAD)
      : -1

  // Update interactive phone buttons smoothly every frame
  if (!snap.host && snap.self?.alive) {
    const penSec = Math.ceil((snap.self.penaltyIn || 0) / 1000)

    const stealBtn = document.getElementById('act-steal')
    const stealLbl = document.getElementById('steal-lbl')
    if (stealBtn && stealLbl) {
      const isHot = nearLootId >= 0 && nearLootId === snap.hotLootId
      stealBtn.classList.toggle('ready', nearLootId >= 0)
      stealBtn.classList.toggle('hot', isHot)
      const pts = nearLootId >= 0 ? map.loot[nearLootId].points + (isHot ? 1 : 0) : 0
      stealLbl.textContent = nearLootId >= 0 ? `${isHot ? '🔥' : ''}+${pts} 偷!` : '偷取'
    }

    const stabBtn = document.getElementById('act-stab')
    const stabLbl = document.getElementById('stab-lbl')
    if (stabBtn && stabLbl) {
      const cd = Math.ceil((snap.self.stabReadyIn || 0) / 1000)
      stabBtn.classList.toggle('ready', penSec <= 0 && cd <= 0 && stabTargetSlot >= 0)
      stabBtn.classList.toggle('cooling', penSec > 0 || cd > 0)
      stabLbl.textContent = penSec > 0 ? `禁武${penSec}s` : cd > 0 ? `${cd}s` : '刺殺'
    }

    const gunBtn = document.getElementById('act-gun')
    const gunLbl = document.getElementById('gun-lbl')
    if (gunBtn && gunLbl) {
      gunBtn.classList.toggle('armed', penSec <= 0 && snap.self.weaponDrawn)
      gunBtn.classList.toggle('ready', penSec <= 0 && snap.self.weaponDrawn && aimTargetSlot >= 0)
      gunBtn.classList.toggle('cooling', penSec > 0 || snap.self.ammo <= 0)
      gunLbl.textContent = penSec > 0 ? `禁武${penSec}s` : snap.self.ammo <= 0 ? '冇彈' : snap.self.weaponDrawn ? '開槍!' : '拔槍'
    }

    const holBtn = document.getElementById('act-holster')
    if (holBtn) holBtn.hidden = !snap.self.weaponDrawn

    const spBtn = document.getElementById('act-sprint')
    const spLbl = document.getElementById('sprint-lbl')
    if (spBtn && spLbl && controls) {
      spBtn.classList.toggle('active', controls.sprintToggle && penSec <= 0)
      spBtn.classList.toggle('cooling', penSec > 0)
      spLbl.textContent = penSec > 0 ? '減速' : controls.sprintToggle ? '跑緊' : '奔跑'
    }
  }

  // Screen Vignette (urgency heartbeat / penalty red / whistle amber / jackpot flash)
  const vig = document.getElementById('hud-vignette')
  if (vig) {
    const elimSec = Math.max(0, Math.ceil((snap.nextElimAt - snap.now) / 1000))
    const urgent = snap.phase === 'play' && elimSec <= 10
    const penalized = !snap.host && !!snap.self?.alive && snap.self.penaltyIn > 0
    const whistleWarn = !snap.host && !!snap.self?.alive && snap.phase === 'play' && snap.self.whistleIn <= 6000
    const nowPerf = performance.now()
    const flashingBad = flashKind === 'bad' && nowPerf < flashUntil
    const flashingGood = flashKind === 'good' && nowPerf < flashUntil
    vig.classList.toggle('urgent', urgent && !penalized && !flashingBad)
    vig.classList.toggle('penalty', penalized || flashingBad)
    vig.classList.toggle('whistle', whistleWarn && !penalized && !flashingBad)
    vig.classList.toggle('good', flashingGood && !penalized)
  }

  // Banner auto-hide
  const bannerEl = document.getElementById('hud-banner')
  if (bannerEl) {
    const show = performance.now() < bannerUntil && bannerText
    bannerEl.textContent = show ? bannerText : ''
    bannerEl.className = `banner-box ${show ? 'on' : ''} kind-${bannerKind}`
  }

  arenaScene.render(
    {
      snap,
      isTV: snap.host,
      showTVNames,
      showTVDanger,
      autoDirector,
      thirdPerson,
      sprinting: sprintingNow,
      localPose: !snap.host ? localPose : undefined,
      nearLootId,
      aimTargetSlot,
      stabTargetSlot,
      now: snap.now,
    },
    map,
    dt
  )
}

function updateArenaHUD(s: RoomSnapshot) {
  const cdEl = document.getElementById('hud-countdown')
  if (cdEl) {
    if (s.phase === 'countdown') {
      const sec = Math.max(1, Math.ceil((s.countdownEnd - s.now) / 1000))
      cdEl.innerHTML = `<div class="cd-num">${sec}</div><div class="cd-sub">${s.host ? '📺 自動導播就緒 · 頭頂彩色名牌已開啟' : '🎭 扮好賓客 · 搶🔥焦點大獎 · 唔好殺錯無辜 NPC！'}</div>`
      cdEl.classList.add('on')
    } else {
      cdEl.classList.remove('on')
    }
  }

  // 60-second elimination clock + dynamic BGM tension
  const elimSec = Math.max(0, Math.ceil((s.nextElimAt - s.now) / 1000))
  const clockNum = document.getElementById('clock-num')
  const clockBox = document.getElementById('hud-clock')
  const urgent = s.phase === 'play' && elimSec <= 12
  sfx.setBgmUrgent(urgent)
  if (clockNum && clockBox) {
    clockNum.textContent = s.phase === 'countdown' ? '60s' : `${elimSec}s`
    clockBox.classList.toggle('urgent', s.phase === 'play' && elimSec <= 10)
    if (s.phase === 'play' && elimSec !== lastTickSec && elimSec <= 5 && elimSec > 0) {
      lastTickSec = elimSec
      sfx.tick(true)
    }
  }

  if (s.host) {
    const aliveEl = document.getElementById('hud-alive')
    if (aliveEl) aliveEl.textContent = `存活 ${s.aliveCount} / ${s.players.length}`

    const dangerSet = new Set(s.dangerIds ?? [])
    const showDanger = showTVDanger && s.phase === 'play' && elimSec <= 25
    const rosterEl = document.getElementById('tv-roster')
    if (rosterEl) {
      rosterEl.innerHTML = s.players
        .map((p) => {
          const isDanger = p.alive && showDanger && dangerSet.has(p.id)
          return `<span class="tv-chip ${p.alive ? '' : 'dead'} ${isDanger ? 'danger' : ''}" style="border-color:${p.color}"><i style="background:${p.color}"></i>${esc(p.name)}${isDanger ? ' ⚠️' : ''}</span>`
        })
        .join('')
    }

    const feedEl = document.getElementById('tv-feed')
    if (feedEl && s.events) {
      const rows = s.events
        .slice(-5)
        .reverse()
        .map((e) => {
          const text =
            e.type === 'steal'
              ? `${e.hot ? '🔥' : '💎'} ${e.actorName} 偷咗 ${e.itemLabel} (+${e.points})`
              : e.type === 'kill'
                ? `${e.weapon === 'stab' ? '🔪' : '💀'} ${e.actorName} 淘汰咗 ${e.targetName}！`
                : e.type === 'npc_kill'
                  ? `❌ ${e.actorName} 殺錯無辜 NPC${e.points ? ` (-${e.points}分)` : ''}`
                  : e.type === 'whistle'
                    ? `🎵 ${e.actorName} 太耐唔偷忍唔住吹口哨`
                    : e.type === 'elim'
                      ? `⏰ 60秒淘汰：${e.targetName} 最低分出局！`
                      : e.type === 'tie'
                        ? `⚖️ 盤點同分，全員驚險留低！`
                        : `🔫 ${e.actorName} 開咗一槍`
          return `<div class="feed-row type-${e.type}">${esc(text)}</div>`
        })
        .join('')
      feedEl.innerHTML = rows || '<div class="feed-row muted">👀 留意邊個行路最可疑、邊個去搶🔥焦點大獎…</div>'
    }
    return
  }

  // Phone HUD updates
  const self = s.self
  if (!self) return
  const scoreEl = document.getElementById('hud-score')
  if (scoreEl) scoreEl.textContent = `💰 ${self.score} 分`
  const ammoEl = document.getElementById('hud-ammo')
  if (ammoEl) {
    const rem = RULES.AMMO_REFILL_SCORE - (self.score % RULES.AMMO_REFILL_SCORE)
    const pips = `${'●'.repeat(self.ammo)}${'○'.repeat(Math.max(0, self.maxAmmo - self.ammo))}`
    ammoEl.textContent = self.ammo < self.maxAmmo ? `🔫 ${pips} (+${rem}分補彈)` : `🔫 ${pips}`
  }
  const aliveP = document.getElementById('hud-alive-p')
  if (aliveP) aliveP.textContent = `👤 ${s.aliveCount}`
  const stamEl = document.getElementById('stamina-fill')
  if (stamEl) stamEl.style.width = `${self.stamina}%`

  const whistleEl = document.getElementById('hud-whistle')
  if (whistleEl) {
    const ws = Math.ceil(self.whistleIn / 1000)
    const penSec = Math.ceil(self.penaltyIn / 1000)
    if (s.phase === 'play' && self.alive && penSec > 0) {
      whistleEl.textContent = `🚨 誤殺 NPC 曝光中！禁武減速 ${penSec} 秒`
      whistleEl.className = 'whistle-warn on bad'
    } else if (s.phase === 'play' && self.alive && ws <= 6) {
      whistleEl.textContent = `🎵 ${ws} 秒後吹口哨露餡！快去偷嘢`
      whistleEl.className = 'whistle-warn on'
    } else {
      whistleEl.textContent = ''
      whistleEl.className = 'whistle-warn'
    }
  }

  const controlsEl = document.getElementById('phone-controls')
  const specEl = document.getElementById('spectate-bar')
  if (controlsEl && specEl) {
    controlsEl.hidden = !self.alive
    specEl.hidden = self.alive
    if (!self.alive) {
      specEl.textContent = `👻 你已出局（${self.reason}${self.killedBy ? ' · ' + self.killedBy : ''}）— 上帝視角觀戰中`
    }
  }
}

// ── Result Screen ───────────────────────────────────────────────────

function renderResult(s: RoomSnapshot) {
  currentScreen = 'result'
  const sorted = [...s.players].sort((a, b) => Number(b.alive) - Number(a.alive) || (b.score || 0) - (a.score || 0))

  root.innerHTML = `
    <div class="shell center">
      <div class="card result-card">
        <div class="winner-banner">
          <div class="crown">🏆</div>
          <h1>${esc(s.winner?.name || sorted[0]?.name || '平局')} 勝出！</h1>
          <div class="win-title">${esc(s.winner?.title || '最後生還者')} · 偷取 ${s.winner?.score ?? 0} 分 · 擊殺 ${s.winner?.kills ?? 0} 人</div>
        </div>

        <table class="score-table">
          <thead>
            <tr><th>玩家</th><th>偷取分</th><th>擊殺</th><th>誤殺NPC</th><th>狀態</th></tr>
          </thead>
          <tbody>
            ${sorted
              .map(
                (p) => `
              <tr class="${p.id === s.me ? 'is-me' : ''}">
                <td><span class="p-dot" style="background:${p.color}"></span><b>${esc(p.name)}</b></td>
                <td><b>${p.score ?? 0}</b></td>
                <td>${p.kills ?? 0}</td>
                <td>${p.npcKills ?? 0}</td>
                <td><span class="tag-pill ${p.alive ? 'win' : 'out'}">${p.alive ? '生還勝出' : esc(p.reason || '出局')}</span></td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>

        <div class="result-actions">
          ${
            s.host || isSolo
              ? `<button class="btn primary big" id="btn-again">🔥 再玩一局</button>
                 <button class="btn ghost" id="btn-back-lobby">${isSolo ? '返回主頁' : '返回大堂換地圖'}</button>`
              : `<p class="wait-hint">等主持開下一局…</p>`
          }
        </div>
      </div>
    </div>
  `

  const againBtn = document.getElementById('btn-again')
  if (againBtn) {
    againBtn.onclick = () => {
      sfx.unlock()
      transport?.send({ type: 'start' })
    }
  }
  const backBtn = document.getElementById('btn-back-lobby')
  if (backBtn) {
    backBtn.onclick = () => {
      if (isSolo) leaveRoom()
      else transport?.send({ type: 'lobby' })
    }
  }
}

// ── Boot Router ─────────────────────────────────────────────────────

const params = new URLSearchParams(location.search)
const roomParam = params.get('room')?.trim().toUpperCase()
if (roomParam && /^[A-Z0-9]{4,5}$/.test(roomParam)) {
  const savedHost = sessionStorage.getItem(`an_host_${roomParam}`)
  const savedTok = localStorage.getItem(`an_tok_${roomParam}`)
  if (savedHost) {
    connectOnline(roomParam, { role: 'host', token: savedHost })
  } else if (savedTok && chosenNick) {
    connectOnline(roomParam, { role: 'player', token: savedTok, name: chosenNick, color: chosenColor })
  } else {
    renderJoinForm(roomParam)
  }
} else {
  renderHome()
}
