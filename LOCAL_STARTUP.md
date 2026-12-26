# LOCAL_STARTUP.md — Agent Local Session Handoff

> Read this file first when starting a local session on **`jnch9513/party-game`**.  
> **Note:** Ignore `HANDOFF.md` (legacy v5 notes from an older prototype). This file reflects the rebuilt **v10** Three.js + Cloudflare Workers/Durable Objects architecture.

---

## 1. Project Snapshot

- **Game:** 扮嘢大作戰 (*Act Normal: Steal or Die* — Christmas living-room multiplayer social-stealth 3D game)
- **Live URL:** https://party-game.jnch9513.workers.dev (`/healthz` -> `{ ok: true, v: 10 }`)
- **GitHub:** `jnch9513/party-game` (`main` branch)
- **Tech Stack:**
  - **Client:** TypeScript + Three.js (`0.183`), procedural Canvas PBR textures (`src/client/textures.ts`), Web Audio procedural BGM & SFX (`src/client/audio.ts`), bundled via `esbuild` -> `public/app.js`.
  - **Server:** Cloudflare Workers + SQLite-backed Durable Objects (`GameRoom` class, `ROOMS` binding) with full WebSocket Hibernation state persistence (`room_meta` SQLite `state` row + socket attachment recovery) running a 20Hz authoritative WebSocket game loop (`src/server/room-engine.ts`).
  - **QR Code:** Bundled offline in `public/qr.js` (exposes `window.PartyQR`).
- **User Preferences:**
  - Reply concisely in **Hong Kong Traditional Chinese / Cantonese**.
  - High quality bar (**"賣街質數"**) — always evaluate changes from BOTH the **mobile player** perspective (controls, tension, hit feel, visual realism, audio) AND the **TV spectator** perspective (broadcast readability, drama, camera work).

---

## 2. Quick Local Startup (Run These First)

### Prerequisites
- Node.js `>= 22`
- `npm`

### Pull & Install
```bash
git pull origin main
npm install
```

### Run Tests (Fast — ~50ms)
```bash
npm test
```
Tests validate:
- All **6 map configurations** (`christmas`, `office`, `gas` × `compact` / `full`)
- 100% strongly connected waypoint graphs
- **100% grounded & reachable loot** (zero floating items)
- Spotlight jackpot loot (`hotLootId`), NPC mis-kill penalty (`-2` pts, 5s lock + red exposure), TV-only `dangerIds` privacy, anti-AFK whistle, 60s elimination, stabbing/shooting, and a full 6-player match simulation.

### Start Local Dev Server
```bash
# Single machine (localhost:8787)
npm run dev

# Same-Wi-Fi LAN testing (so iPhones can scan TV QR code locally!)
npm run build:client && npx wrangler dev --ip 0.0.0.0 --port 8787
```

### Active Development (2 Terminals)
If actively editing client TypeScript (`src/client/*` or `src/shared/*`):
```bash
# Terminal 1: Auto-rebuild client bundle on save
npx esbuild src/client/main.ts --bundle --format=esm --watch --outfile=public/app.js

# Terminal 2: Local Workers + Durable Objects server
npx wrangler dev --ip 0.0.0.0 --port 8787
```
Open:
- **TV Host / Demo:** `http://localhost:8787` -> `📺 開房投影（電視主持）` or `👀 電視睇戲試玩`
- **Phone Player / Solo:** `http://localhost:8787` -> `📱 手機加入房間` or `🎮 單人試玩（對 AI）`

---

## 3. Codebase Map

| File | Responsibility |
| --- | --- |
| `src/shared/types.ts` | Shared types (`MapData`, `RectBox`, `ActorSnapshot`, `RoomSnapshot`, `ClientMsg`, `GameEvent`) |
| `src/shared/rules.ts` | Core tuning constants (`RULES`), NPC crowd sizing, shortest-path Dijkstra, nearest loot finder |
| `src/shared/maps.ts` | 3 large multi-room maps (`christmas` 9 rooms, `office` 9 rooms, `gas` 6 zones; `44m×32m` full / `35m×25.6m` compact) + `placeOn()` grounded loot helper + auto-connected waypoint graph |
| `src/server/room-engine.ts` | Authoritative game loop: lobby, NPCs/AI bots, stealth movement, stamina, grounded loot + rotating `hotLootId` (+1 bonus), gun/stab hit detection, NPC mis-kill penalty, blend-in `handleEmote`, 25s anti-AFK whistle, 60s lowest-score elimination, privacy-filtered snapshots |
| `src/worker/game-room.ts` | Cloudflare Durable Object (`GameRoom`) hosting per-room WebSockets & 20Hz `setInterval` tick |
| `src/worker/index.ts` | Worker router: `/healthz`, `/api/create`, `/api/room/:code`, `/ws/:code`, static assets (`env.ASSETS` or `env.ASSET_ORIGIN` fallback) |
| `src/client/textures.ts` | Procedural Canvas PBR textures (wood floorboards, rugs, wainscoted walls, office tiles, asphalt, bricks) |
| `src/client/scene.ts` | Three.js renderer: 20+ 3D furniture builders, ceiling chandeliers, 8-variant stylized characters, 3D particles/tracers/muzzle light, grounded loot, spotlight beam, tactical floorplan minimap, TV Auto-Director camera + spotlight cone, live 3D home screen preview |
| `src/client/controls.ts` | Simultaneous mobile multi-touch (floating left joystick with NPC-pace inner ring + right-thumb look + desktop Pointer Lock mouse look) |
| `src/client/audio.ts` | Web Audio API procedural map-specific BGM (with final-12s heartbeat urgency layer) + spatial SFX |
| `src/client/net.ts` | `WebSocketTransport` (online multiplayer) & `LocalSoloTransport` (instant in-browser solo/TV demo) |
| `src/client/main.ts` | Screens (Home w/ live 3D preview, Join, TV/Phone Lobby w/ QR code, Arena HUD, Result), instant `pointerdown` mobile buttons, vignettes, banners |
| `public/index.html` | Entry HTML (`?v=N` cache-bust query strings for `app.css` & `app.js`) |
| `public/app.css` | Full responsive UI, floating joystick, vignettes, TV broadcast styles |
| `public/qr.js` | Offline QR code library exporting `window.PartyQR` |
| `tests/engine.test.ts` | Automated map geometry, grounded-loot, rules, privacy & simulation tests |

---

## 4. Critical Invariants (Do Not Break)

1. **Strict Phone Privacy:** Phone clients (`role: 'player'`) must **NEVER** receive other players' `name`, `pid`, `color`, hidden `score`, or `dangerIds` during active gameplay. Only the TV Host (`role: 'host'`) gets player identities & danger-zone warnings.
2. **100% Grounded Loot:** Always place loot using `placeOn(loot, box, fracX, fracZ, ...)` in `src/shared/maps.ts` (or directly on the Christmas tree skirt). Never place floating loot coordinates; `npm test` enforces this.
3. **Simultaneous Mobile Multi-Touch:** Gameplay action buttons (`act-steal`, `act-stab`, `act-gun`, `act-holster`, `act-emote`, `act-sprint`, `btn-cam`) MUST bind via `pointerdown` (`e.preventDefault(); e.stopPropagation()`) — never `.onclick`, because iOS Safari swallows clicks while the left thumb drags the joystick.
4. **QR Global Name:** `public/qr.js` exports `window.PartyQR` (`new window.PartyQR(-1, 0)`), **NOT** `window.qrcode`.
5. **Cache-Busting:** Whenever changing `public/app.css` or `src/client/*`, bump `?v=N` in `public/index.html` and `v: N` in `src/worker/index.ts` `/healthz`.

---

## 5. Deploying to Cloudflare Workers

- **Cloudflare Account:** `jnch9513@gmail.com` (`account_id: 16a9d0f8a74d42ceaf3797a288fef5d7`)
- **Worker Name:** `party-game` -> `https://party-game.jnch9513.workers.dev`
- **Durable Object Migration:** `v1` (`new_sqlite_classes: ["GameRoom"]`) is already applied in production.

### Standard Local Deploy
```bash
npx wrangler login        # First time only
npm test
npm run deploy            # Runs build:client && wrangler deploy (uploads Worker + ./public ASSETS)
```

Verify after deploy:
```bash
curl -s https://party-game.jnch9513.workers.dev/healthz
```

---

## 6. Good Next Steps for Local Sessions

If the user wants to push visual/gameplay polish even further locally:
- Replace procedural Three.js clay primitives with custom `.glb` low-poly models / rigged characters (served directly via `public/assets/`).
- Add real recorded or richer multi-track audio assets / Foley footsteps by surface type (wood vs rug vs tile).
- Add interactive room gadgets (light switches / blackout sabotage, CCTV screens on TV, sound decoys).
- Add spectator TV Replay / Slow-Mo Kill Cam on the final elimination!
