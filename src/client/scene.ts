import * as THREE from 'three'
import { hasLineOfSight } from '../shared/maps'
import { clamp, dist2, RULES, wrapAngle } from '../shared/rules'
import type { ActorSnapshot, GameEvent, LootDef, MapData, RoomSnapshot } from '../shared/types'
import {
  getAsphaltTexture,
  getBrickTexture,
  getOfficeFloorTexture,
  getRugTexture,
  getWallTexture,
  getWoodFloorTexture,
} from './textures'

// 8 charming stylized outfits shared equally across NPCs and players (100% fair Act Normal rule!)
const OUTFITS = [
  { torso: 0x2c4257, accent: 0xe2e8f0, pants: 0x1e293b, hair: 0x2a1d17, skin: 0xf7d2ad, style: 0, glasses: false },
  { torso: 0x2e6b58, accent: 0xfde047, pants: 0x23303d, hair: 0x4d3321, skin: 0xf2c69c, style: 1, glasses: true },
  { torso: 0x8f2d3f, accent: 0xf8fafc, pants: 0x242834, hair: 0x1b1716, skin: 0xf9d8b8, style: 2, glasses: false },
  { torso: 0x47557a, accent: 0xfb923c, pants: 0x252c3b, hair: 0x6b472b, skin: 0xeec196, style: 3, glasses: true },
  { torso: 0x9c6e44, accent: 0xfef08a, pants: 0x2c2e38, hair: 0x231b17, skin: 0xf6d0a7, style: 4, glasses: false },
  { torso: 0x35627d, accent: 0xf472b6, pants: 0x1f2937, hair: 0x3d291d, skin: 0xf1c79f, style: 1, glasses: false },
  { torso: 0x5c4373, accent: 0x67e8f9, pants: 0x222738, hair: 0x1f1918, skin: 0xf5cfb0, style: 2, glasses: true },
  { torso: 0x3f6e47, accent: 0xef4444, pants: 0x262f3a, hair: 0x583c26, skin: 0xf0c49a, style: 0, glasses: false },
]

interface CharacterRig {
  root: THREE.Group
  body: THREE.Group
  headGroup: THREE.Group
  leftLeg: THREE.Group
  rightLeg: THREE.Group
  leftArm: THREE.Group
  rightArm: THREE.Group
  gun: THREE.Group
  knife: THREE.Group
  shadow: THREE.Mesh
  penaltyRing: THREE.Mesh
  x: number
  z: number
  yaw: number
  spd: number
  phase: number
  idleSeed: number
  fall: number
  recoil: number
  dustCd: number
}

interface LootMesh {
  id: number
  group: THREE.Group
  ring: THREE.Mesh
  baseY: number
  baseRotY: number
  points: number
}

interface Particle {
  mesh: THREE.Mesh
  vx: number
  vy: number
  vz: number
  life: number
  maxLife: number
  gravity: number
  scale0: number
  spin: number
}

interface Tracer {
  mesh: THREE.Mesh
  life: number
  maxLife: number
}

interface FloatingText {
  x: number
  y: number
  z: number
  text: string
  color: string
  born: number
  dur: number
}

interface DirectorFocus {
  x: number
  z: number
  until: number
  color: number
}

export interface SceneRenderOpts {
  snap: RoomSnapshot
  isTV: boolean
  showTVNames: boolean
  showTVDanger: boolean
  autoDirector: boolean
  thirdPerson: boolean
  sprinting: boolean
  localPose?: { x: number; z: number; yaw: number; pitch: number; spd: number }
  nearLootId: number
  aimTargetSlot: number
  stabTargetSlot: number
  now: number
}

export class ArenaScene {
  private renderer: THREE.WebGLRenderer
  private scene: THREE.Scene
  private camera: THREE.PerspectiveCamera
  private mapGroup = new THREE.Group()
  private actorGroup = new THREE.Group()
  private lootGroup = new THREE.Group()
  private fxGroup = new THREE.Group()
  private hudCanvas: HTMLCanvasElement
  private hud: CanvasRenderingContext2D

  private currentMapKey = ''
  private mapData: MapData | null = null
  private rigs = new Map<number, CharacterRig>()
  private lootMeshes = new Map<number, LootMesh>()
  private fireLight: THREE.PointLight | null = null
  private flames: THREE.Mesh[] = []
  private treeLights: THREE.Mesh[] = []
  private blinkLeds: THREE.Mesh[] = []
  private snowPoints: THREE.Points | null = null

  private hotBeam: THREE.Group | null = null
  private tvSpotCone: THREE.Mesh | null = null
  private directorFocus: DirectorFocus | null = null
  private tvCamPos = new THREE.Vector3(0, 22, 16)
  private tvCamLook = new THREE.Vector3(0, 0, 0)
  private tvCamInit = false

  private particles: Particle[] = []
  private tracers: Tracer[] = []
  private floatTexts: FloatingText[] = []
  private muzzleLight: THREE.PointLight
  private muzzleLightLife = 0
  private shakeMag = 0
  private hitmarkerUntil = 0
  private hitmarkerKind: 'kill' | 'bad' = 'kill'
  private processedFxEventId = 0

  private geoHead = new THREE.SphereGeometry(0.245, 16, 14)
  private geoTorso = new THREE.CapsuleGeometry(0.23, 0.36, 6, 14)
  private geoLimb = new THREE.CapsuleGeometry(0.078, 0.28, 4, 10)
  private geoShoe = new THREE.BoxGeometry(0.14, 0.08, 0.22)
  private geoHand = new THREE.SphereGeometry(0.068, 8, 8)
  private geoEye = new THREE.SphereGeometry(0.032, 8, 8)
  private geoEyeGlint = new THREE.SphereGeometry(0.012, 6, 6)
  private geoBlush = new THREE.SphereGeometry(0.036, 8, 6)
  private geoShadow = new THREE.CircleGeometry(0.38, 18)
  private geoPenaltyRing = new THREE.RingGeometry(0.42, 0.58, 24)
  private geoParticle = new THREE.BoxGeometry(0.11, 0.11, 0.11)
  private geoDust = new THREE.SphereGeometry(0.12, 6, 6)

  private matEye = new THREE.MeshStandardMaterial({ color: 0x11131a, roughness: 0.25 })
  private matWhite = new THREE.MeshBasicMaterial({ color: 0xffffff })
  private matBlush = new THREE.MeshStandardMaterial({ color: 0xff8da1, roughness: 0.9, transparent: true, opacity: 0.52 })
  private matShoe = new THREE.MeshStandardMaterial({ color: 0x1e2028, roughness: 0.7 })
  private matBelt = new THREE.MeshStandardMaterial({ color: 0x261d17, roughness: 0.65 })
  private matBuckle = new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.7, roughness: 0.25 })
  private matGlasses = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.5, roughness: 0.3 })
  private matShadow = new THREE.MeshBasicMaterial({ color: 0x070a12, transparent: true, opacity: 0.34, depthWrite: false })
  private matGun = new THREE.MeshStandardMaterial({ color: 0x1e252e, metalness: 0.72, roughness: 0.28 })
  private matGunGrip = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.75 })
  private matKnife = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.88, roughness: 0.18 })

  private tmpVec = new THREE.Vector3()
  private resizeObs: ResizeObserver

  constructor(private canvas: HTMLCanvasElement, hudCanvas: HTMLCanvasElement) {
    this.hudCanvas = hudCanvas
    this.hud = hudCanvas.getContext('2d')!

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
    })
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1.12

    this.scene = new THREE.Scene()
    this.camera = new THREE.PerspectiveCamera(58, 16 / 9, 0.15, 140)

    this.scene.add(this.mapGroup)
    this.scene.add(this.lootGroup)
    this.scene.add(this.actorGroup)
    this.scene.add(this.fxGroup)

    this.muzzleLight = new THREE.PointLight(0xffb84d, 0, 10)
    this.fxGroup.add(this.muzzleLight)

    this.resize()
    this.resizeObs = new ResizeObserver(() => this.resize())
    this.resizeObs.observe(canvas)
  }

  triggerShake(amount: number) {
    this.shakeMag = Math.max(this.shakeMag, amount)
  }

  triggerHitmarker(kind: 'kill' | 'bad') {
    this.hitmarkerKind = kind
    this.hitmarkerUntil = performance.now() + 420
  }

  resize() {
    const w = Math.max(2, this.canvas.clientWidth)
    const h = Math.max(2, this.canvas.clientHeight)
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75)
    this.renderer.setPixelRatio(dpr)
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()

    const hudDpr = Math.min(window.devicePixelRatio || 1, 2)
    this.hudCanvas.width = Math.round(w * hudDpr)
    this.hudCanvas.height = Math.round(h * hudDpr)
    this.hud.setTransform(hudDpr, 0, 0, hudDpr, 0, 0)
  }

  private spawnParticles(x: number, y: number, z: number, count: number, color: number, speed = 3.2, isDust = false) {
    for (let i = 0; i < count; i++) {
      if (this.particles.length > 140) break
      const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: isDust ? 0.55 : 0.95 })
      const mesh = new THREE.Mesh(isDust ? this.geoDust : this.geoParticle, mat)
      mesh.position.set(x, y, z)
      this.fxGroup.add(mesh)
      const ang = Math.random() * Math.PI * 2
      const spd = (0.35 + Math.random() * 0.85) * speed
      this.particles.push({
        mesh,
        vx: Math.cos(ang) * spd,
        vy: isDust ? 0.4 + Math.random() * 0.5 : 1.6 + Math.random() * 3.1,
        vz: Math.sin(ang) * spd,
        life: 0,
        maxLife: isDust ? 0.45 + Math.random() * 0.2 : 0.45 + Math.random() * 0.4,
        gravity: isDust ? 0.3 : 8.5,
        scale0: isDust ? 0.65 + Math.random() * 0.5 : 0.7 + Math.random() * 0.65,
        spin: (Math.random() - 0.5) * 10,
      })
    }
  }

  private spawnTracer(x1: number, z1: number, x2: number, z2: number, color: number) {
    const dx = x2 - x1
    const dz = z2 - z1
    const len = Math.max(0.2, Math.hypot(dx, dz))
    const geo = new THREE.CylinderGeometry(0.032, 0.032, len, 6)
    geo.rotateX(Math.PI / 2)
    const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.95 })
    const mesh = new THREE.Mesh(geo, mat)
    mesh.position.set((x1 + x2) / 2, 1.08, (z1 + z2) / 2)
    mesh.rotation.y = Math.atan2(dx, dz)
    this.fxGroup.add(mesh)
    this.tracers.push({ mesh, life: 0, maxLife: 0.26 })

    this.muzzleLight.position.set(x1, 1.35, z1)
    this.muzzleLight.intensity = 6.5
    this.muzzleLightLife = 0.14
  }

  private spawnFloat(x: number, y: number, z: number, text: string, color: string, dur = 1400) {
    this.floatTexts.push({ x, y, z, text, color, born: performance.now(), dur })
    if (this.floatTexts.length > 24) this.floatTexts.shift()
  }

  private ingestEvents(events: GameEvent[] | undefined, isTV: boolean) {
    if (!events) return
    for (const ev of events) {
      if (ev.id <= this.processedFxEventId) continue
      this.processedFxEventId = ev.id

      if (ev.type === 'steal') {
        const col = ev.hot ? 0xfde047 : ev.points && ev.points >= 3 ? 0xfbbf24 : 0x4ade80
        this.spawnParticles(ev.x, 0.95, ev.z, ev.hot ? 18 : 10, col, ev.hot ? 3.8 : 2.5)
        this.spawnFloat(ev.x, isTV ? 1.9 : 1.35, ev.z, ev.hot ? `🔥 +${ev.points}!` : `+${ev.points}`, ev.hot ? '#fde047' : '#86efac', isTV ? 1600 : 1100)
        if (isTV && ev.hot) {
          this.directorFocus = { x: ev.x, z: ev.z, until: performance.now() + 2100, color: 0xfde047 }
        }
      } else if (ev.type === 'shoot') {
        if (ev.tx !== undefined && ev.tz !== undefined) {
          this.spawnTracer(ev.x, ev.z, ev.tx, ev.tz, 0xfde047)
          this.spawnParticles(ev.x, 1.15, ev.z, 7, 0xffa94d, 2.2)
        }
      } else if (ev.type === 'kill') {
        const hx = ev.tx ?? ev.x
        const hz = ev.tz ?? ev.z
        if (ev.weapon !== 'stab' && ev.tx !== undefined && ev.tz !== undefined) {
          this.spawnTracer(ev.x, ev.z, hx, hz, 0xff4d6d)
        }
        this.spawnParticles(hx, 1.05, hz, 22, 0xff4d6d, 4.4)
        this.spawnParticles(hx, 1.05, hz, 10, 0xfde047, 3.2)
        if (isTV) {
          this.spawnFloat(hx, 2.1, hz, `💀 ${ev.targetName || '淘汰'}!`, '#ff6b8b', 2200)
          this.directorFocus = { x: hx, z: hz, until: performance.now() + 2700, color: 0xff4d6d }
          this.triggerShake(0.28)
        }
      } else if (ev.type === 'npc_kill') {
        const hx = ev.tx ?? ev.x
        const hz = ev.tz ?? ev.z
        if (ev.weapon !== 'stab' && ev.tx !== undefined && ev.tz !== undefined) {
          this.spawnTracer(ev.x, ev.z, hx, hz, 0xfb923c)
        }
        this.spawnParticles(hx, 1.0, hz, 14, 0xf97316, 3.2)
        if (isTV) {
          this.spawnFloat(ev.x, 2.25, ev.z, `❌ 誤殺 -${ev.points ?? 0}分`, '#ff5470', 2200)
          this.directorFocus = { x: ev.x, z: ev.z, until: performance.now() + 2300, color: 0xff5470 }
          this.triggerShake(0.18)
        }
      } else if (ev.type === 'stab') {
        this.spawnParticles(ev.x, 1.05, ev.z, 6, 0xe2e8f0, 2.0)
      } else if (ev.type === 'elim') {
        this.spawnParticles(ev.x, 1.1, ev.z, 26, 0xff4d6d, 4.6)
        this.spawnParticles(ev.x, 1.4, ev.z, 12, 0xfde047, 3.4)
        if (isTV) {
          this.spawnFloat(ev.x, 2.2, ev.z, `⏰ 最低分出局！`, '#ff5470', 2800)
          this.directorFocus = { x: ev.x, z: ev.z, until: performance.now() + 3000, color: 0xff4d6d }
          this.triggerShake(0.32)
        }
      } else if (ev.type === 'whistle') {
        this.spawnFloat(ev.x, 2.15, ev.z, '♪ ♫', '#fde047', 1300)
      }
    }
  }

  private updateParticles(dt: number) {
    if (this.muzzleLightLife > 0) {
      this.muzzleLightLife -= dt
      if (this.muzzleLightLife <= 0) this.muzzleLight.intensity = 0
      else this.muzzleLight.intensity = 6.5 * (this.muzzleLightLife / 0.14)
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i]
      p.life += dt
      if (p.life >= p.maxLife) {
        this.fxGroup.remove(p.mesh)
        ;(p.mesh.material as THREE.Material).dispose()
        this.particles.splice(i, 1)
        continue
      }
      const t = p.life / p.maxLife
      p.vy -= p.gravity * dt
      p.mesh.position.x += p.vx * dt
      p.mesh.position.y = Math.max(0.05, p.mesh.position.y + p.vy * dt)
      p.mesh.position.z += p.vz * dt
      p.mesh.rotation.x += p.spin * dt
      p.mesh.rotation.y += p.spin * dt
      p.mesh.scale.setScalar(p.scale0 * (1 - t * 0.75))
      ;(p.mesh.material as THREE.MeshBasicMaterial).opacity = (1 - t) * 0.9
    }

    for (let i = this.tracers.length - 1; i >= 0; i--) {
      const tr = this.tracers[i]
      tr.life += dt
      if (tr.life >= tr.maxLife) {
        this.fxGroup.remove(tr.mesh)
        tr.mesh.geometry.dispose()
        ;(tr.mesh.material as THREE.Material).dispose()
        this.tracers.splice(i, 1)
        continue
      }
      const t = tr.life / tr.maxLife
      ;(tr.mesh.material as THREE.MeshBasicMaterial).opacity = 1 - t
      tr.mesh.scale.set(1 - t * 0.5, 1 - t * 0.5, 1)
    }
  }

  loadMap(map: MapData, isTV: boolean) {
    const key = `${map.id}:${map.size}:${isTV ? 'tv' : 'p'}`
    if (this.currentMapKey === key) return
    this.currentMapKey = key
    this.mapData = map
    this.tvCamInit = false
    this.directorFocus = null

    this.mapGroup.clear()
    this.lootGroup.clear()
    this.lootMeshes.clear()
    this.rigs.clear()
    this.actorGroup.clear()
    this.fireLight = null
    this.flames = []
    this.treeLights = []
    this.blinkLeds = []
    this.snowPoints = null
    this.hotBeam = null
    this.tvSpotCone = null

    this.scene.background = new THREE.Color(map.skyColor)
    this.scene.fog =
      map.id === 'gas' && !isTV
        ? new THREE.FogExp2(0x0c1322, 0.022)
        : map.id === 'christmas' && !isTV
          ? new THREE.FogExp2(0x131629, 0.011)
          : null

    // Three-point moody architectural lighting
    const hemi = new THREE.HemisphereLight(
      map.id === 'christmas' ? 0xffe8c7 : map.id === 'gas' ? 0x8fb4e8 : 0xf4f8ff,
      map.id === 'christmas' ? 0x523124 : map.id === 'gas' ? 0x1e293b : 0x475569,
      map.id === 'gas' ? 0.88 : 1.05
    )
    this.mapGroup.add(hemi)

    const sun = new THREE.DirectionalLight(
      map.id === 'christmas' ? 0xffdfb0 : map.id === 'gas' ? 0xc7d9ff : 0xffffff,
      map.id === 'gas' ? 0.92 : 1.2
    )
    sun.position.set(18, 30, 14)
    sun.castShadow = true
    sun.shadow.mapSize.set(1024, 1024)
    sun.shadow.camera.left = -map.halfW - 4
    sun.shadow.camera.right = map.halfW + 4
    sun.shadow.camera.top = map.halfD + 4
    sun.shadow.camera.bottom = -map.halfD - 4
    sun.shadow.camera.near = 2
    sun.shadow.camera.far = 72
    sun.shadow.bias = -0.0009
    this.mapGroup.add(sun)

    const rim = new THREE.DirectionalLight(map.id === 'christmas' ? 0x93c5fd : 0xfde68a, 0.34)
    rim.position.set(-18, 14, -14)
    this.mapGroup.add(rim)

    // Textured floor
    const floorTex =
      map.id === 'christmas'
        ? getWoodFloorTexture(Math.round(map.halfW * 0.72), Math.round(map.halfD * 0.72))
        : map.id === 'office'
          ? getOfficeFloorTexture(Math.round(map.halfW * 0.8), Math.round(map.halfD * 0.8))
          : getAsphaltTexture(Math.round(map.halfW * 0.7), Math.round(map.halfD * 0.7))

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(map.halfW * 2 + 0.6, map.halfD * 2 + 0.6),
      new THREE.MeshStandardMaterial({
        map: floorTex,
        roughness: map.id === 'christmas' ? 0.74 : map.id === 'gas' ? 0.88 : 0.78,
        metalness: map.id === 'office' ? 0.05 : 0.02,
      })
    )
    floor.rotation.x = -Math.PI / 2
    floor.receiveShadow = true
    this.mapGroup.add(floor)

    // Outer snow/estate surround so diorama looks grounded & scenic
    const surround = new THREE.Mesh(
      new THREE.PlaneGeometry(map.halfW * 4.5, map.halfD * 4.5),
      new THREE.MeshStandardMaterial({
        color: map.id === 'christmas' ? 0xcfdff5 : map.id === 'gas' ? 0x182232 : 0x202b40,
        roughness: 0.95,
      })
    )
    surround.rotation.x = -Math.PI / 2
    surround.position.y = -0.06
    this.mapGroup.add(surround)

    // Room zone carpets / festive rugs / kitchen tiles
    for (const z of map.zones) {
      const isAsphaltZone = map.id === 'gas' && (z.name === '霓虹油泵前庭' || z.name === '露天休息區')
      const isKitchen = z.name === '主廚廚房'
      const rugMat = isAsphaltZone
        ? new THREE.MeshStandardMaterial({ map: getAsphaltTexture(5, 4), roughness: 0.9 })
        : isKitchen
          ? new THREE.MeshStandardMaterial({ map: getOfficeFloorTexture(4, 4), roughness: 0.65 })
          : new THREE.MeshStandardMaterial({
              map: getRugTexture(z.floorColor, map.id === 'christmas'),
              roughness: 0.92,
            })
      const zMesh = new THREE.Mesh(new THREE.PlaneGeometry(z.w * 2, z.d * 2), rugMat)
      zMesh.rotation.x = -Math.PI / 2
      zMesh.position.set(z.x, 0.008, z.z)
      zMesh.receiveShadow = true
      this.mapGroup.add(zMesh)

      // In Player view, hang warm chandeliers / architectural ceiling fixtures in every indoor room!
      if (!isTV && !isAsphaltZone) {
        this.buildCeilingFixture(z.x, z.z, map.id)
      }
    }

    // Gas station road dashes & neon canopy fascia
    if (map.id === 'gas') {
      const stripeMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.78 })
      for (let sx = -map.halfW + 3; sx < map.halfW - 2; sx += 3.2) {
        const dash = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.16), stripeMat)
        dash.rotation.x = -Math.PI / 2
        dash.position.set(sx, 0.015, map.halfD - 1.4)
        this.mapGroup.add(dash)
      }
    }

    // Wainscoted walls
    const wallH = isTV ? 1.45 : 3.25
    const wallTex = getWallTexture(map.wallColor, map.accentColor, map.id === 'christmas')
    const wallMat = new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.78 })
    const trimMat = new THREE.MeshStandardMaterial({
      color: map.id === 'christmas' ? 0x6b3f23 : map.accentColor,
      roughness: 0.5,
    })

    const addPerim = (x: number, z: number, w: number, d: number) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, wallH, d), wallMat)
      m.position.set(x, wallH / 2, z)
      m.castShadow = !isTV
      m.receiveShadow = true
      this.mapGroup.add(m)
      const cap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, 0.12, d + 0.08), trimMat)
      cap.position.set(x, wallH + 0.05, z)
      this.mapGroup.add(cap)
    }
    addPerim(0, -map.halfD - 0.16, map.halfW * 2 + 0.64, 0.32)
    addPerim(0, map.halfD + 0.16, map.halfW * 2 + 0.64, 0.32)
    addPerim(-map.halfW - 0.16, 0, 0.32, map.halfD * 2)
    addPerim(map.halfW + 0.16, 0, 0.32, map.halfD * 2)

    if (map.id === 'christmas') {
      for (const wx of [-map.halfW * 0.66, -map.halfW * 0.22, map.halfW * 0.22, map.halfW * 0.66]) {
        this.buildWreath(wx, isTV ? 0.96 : 2.1, -map.halfD + 0.04)
      }
      this.buildSnowfall(map.halfW, map.halfD)
    }

    const glassMat = new THREE.MeshStandardMaterial({
      color: 0xbae6fd,
      transparent: true,
      opacity: 0.26,
      roughness: 0.12,
      metalness: 0.2,
    })
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x263142, roughness: 0.45, metalness: 0.3 })

    for (const b of map.boxes) {
      if (b.kind === 'wall') {
        const h = isTV ? 1.48 : b.h
        const m = new THREE.Mesh(new THREE.BoxGeometry(b.w * 2, h, b.d * 2), wallMat)
        m.position.set(b.x, h / 2, b.z)
        m.castShadow = true
        m.receiveShadow = true
        this.mapGroup.add(m)
        const cap = new THREE.Mesh(new THREE.BoxGeometry(b.w * 2 + 0.06, 0.1, b.d * 2 + 0.06), trimMat)
        cap.position.set(b.x, h + 0.04, b.z)
        this.mapGroup.add(cap)
      } else if (b.kind === 'glass') {
        const h = isTV ? 1.4 : b.h
        const pane = new THREE.Mesh(new THREE.BoxGeometry(b.w * 2, h, b.d * 2), glassMat)
        pane.position.set(b.x, h / 2, b.z)
        this.mapGroup.add(pane)
        const topFrame = new THREE.Mesh(new THREE.BoxGeometry(b.w * 2 + 0.04, 0.1, b.d * 2 + 0.04), frameMat)
        topFrame.position.set(b.x, h, b.z)
        this.mapGroup.add(topFrame)
        const botFrame = new THREE.Mesh(new THREE.BoxGeometry(b.w * 2 + 0.04, 0.22, b.d * 2 + 0.04), frameMat)
        botFrame.position.set(b.x, 0.11, b.z)
        this.mapGroup.add(botFrame)
      } else if (b.kind === 'tree') this.buildChristmasTree(b.x, b.z)
      else if (b.kind === 'fireplace') this.buildFireplace(b.x, b.z, b.w * 2, b.d * 2)
      else if (b.kind === 'pump') this.buildGasPump(b.x, b.z)
      else if (b.kind === 'van') this.buildVan(b.x, b.z)
      else if (b.kind === 'car') this.buildCar(b.x, b.z, b.color ?? 0x2563eb)
      else if (b.kind === 'desk') this.buildDesk(b.x, b.z, b.w * 2, b.d * 2, b.h, b.color ?? 0xc4a484)
      else if (b.kind === 'cubicle') this.buildCubicle(b.x, b.z, b.w * 2, b.d * 2, b.h, b.color ?? 0xe2e8f0)
      else if (b.kind === 'table') this.buildTable(b.x, b.z, b.w * 2, b.d * 2, b.h, b.color ?? 0xc4a484, map.id === 'christmas')
      else if (b.kind === 'counter') this.buildCounter(b.x, b.z, b.w * 2, b.d * 2, b.h, b.color ?? 0x475569, map.id)
      else if (b.kind === 'sofa') this.buildSofa(b.x, b.z, b.w * 2, b.d * 2, b.color ?? 0x475569)
      else if (b.kind === 'rack') this.buildRack(b.x, b.z, b.w * 2, b.d * 2, b.h, b.color ?? 0x263142)
      else if (b.kind === 'shelf') this.buildShelf(b.x, b.z, b.w * 2, b.d * 2, b.h, b.color ?? 0xe2e8f0, map.id === 'gas')
      else if (b.kind === 'pillar') this.buildPillar(b.x, b.z, b.w * 2, isTV ? 1.65 : b.h, b.color ?? 0xe2e8f0, map.id === 'christmas')
      else if (b.kind === 'piano') this.buildPiano(b.x, b.z, b.w * 2, b.d * 2, b.h)
      else if (b.kind === 'kitchen') this.buildKitchen(b.x, b.z, b.w * 2, b.d * 2, b.h, b.color ?? 0x94a3b8)
      else if (b.kind === 'fridge') this.buildFridge(b.x, b.z, b.w * 2, b.d * 2, b.h)
      else if (b.kind === 'bookshelf') this.buildBookshelf(b.x, b.z, b.w * 2, b.d * 2, b.h, b.color ?? 0x5c361d)
      else if (b.kind === 'barrel') this.buildBarrel(b.x, b.z, b.w * 2, b.d * 2, b.h)
      else if (b.kind === 'plant') this.buildPlant(b.x, b.z, map.id === 'christmas')
      else if (b.kind === 'vending') this.buildVending(b.x, b.z, b.w * 2, b.d * 2, b.h, b.color ?? 0xdc2626)
    }

    for (const item of map.loot) {
      this.buildLootItem(item)
    }

    // Spotlight Jackpot vertical golden beam
    const beamGroup = new THREE.Group()
    const beamCone = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.58, 4.8, 16, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false })
    )
    beamCone.position.y = 2.4
    beamGroup.add(beamCone)
    const halo = new THREE.Mesh(
      new THREE.RingGeometry(0.42, 0.56, 24),
      new THREE.MeshBasicMaterial({ color: 0xfef08a, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
    )
    halo.rotation.x = -Math.PI / 2
    halo.position.y = 0.04
    beamGroup.add(halo)
    beamGroup.visible = false
    this.lootGroup.add(beamGroup)
    this.hotBeam = beamGroup

    if (isTV) {
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(2.6, 11, 24, 1, true),
        new THREE.MeshBasicMaterial({ color: 0xff4d6d, transparent: true, opacity: 0.19, side: THREE.DoubleSide, depthWrite: false })
      )
      cone.position.y = 5.5
      cone.visible = false
      this.fxGroup.add(cone)
      this.tvSpotCone = cone
    }
  }

  private buildCeilingFixture(x: number, z: number, mapId: string) {
    const g = new THREE.Group()
    g.position.set(x, 3.35, z)
    if (mapId === 'christmas') {
      // Warm gold chandelier ring + glowing bulbs
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.62, 0.045, 6, 16),
        new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.8, roughness: 0.25 })
      )
      ring.rotation.x = Math.PI / 2
      g.add(ring)
      const bulbMat = new THREE.MeshBasicMaterial({ color: 0xfef08a })
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 8), bulbMat)
        b.position.set(Math.cos(a) * 0.62, 0.08, Math.sin(a) * 0.62)
        g.add(b)
      }
    } else {
      // Modern recessed architectural light panel
      const panel = new THREE.Mesh(
        new THREE.BoxGeometry(1.5, 0.08, 0.55),
        new THREE.MeshBasicMaterial({ color: mapId === 'office' ? 0xf1f5f9 : 0xbae6fd })
      )
      g.add(panel)
    }
    this.mapGroup.add(g)
  }

  private buildPiano(x: number, z: number, w: number, d: number, h: number) {
    const g = new THREE.Group()
    g.position.set(x, 0, z)
    const gloss = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.15, metalness: 0.35 })
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, 0.34, d * 0.85), gloss)
    body.position.set(0, h - 0.17, -d * 0.06)
    body.castShadow = true
    g.add(body)
    // Propped grand lid
    const lid = new THREE.Mesh(new THREE.BoxGeometry(w * 0.94, 0.05, d * 0.72), gloss)
    lid.position.set(0, h + 0.22, -d * 0.18)
    lid.rotation.x = 0.36
    g.add(lid)
    // White & black keys strip on front!
    const keys = new THREE.Mesh(new THREE.BoxGeometry(w * 0.82, 0.06, 0.28), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 }))
    keys.position.set(0, h - 0.2, d * 0.38)
    g.add(keys)
    // 3 tapered legs
    for (const [lx, lz] of [
      [-w * 0.38, -d * 0.32],
      [w * 0.38, -d * 0.32],
      [0, d * 0.28],
    ]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.04, h - 0.3, 8), gloss)
      leg.position.set(lx, (h - 0.3) / 2, lz)
      g.add(leg)
    }
    this.mapGroup.add(g)
  }

  private buildKitchen(x: number, z: number, w: number, d: number, h: number, color: number) {
    const g = new THREE.Group()
    g.position.set(x, 0, z)
    const cab = new THREE.Mesh(
      new THREE.BoxGeometry(w * 0.94, h - 0.08, d * 0.94),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.65 })
    )
    cab.position.y = (h - 0.08) / 2
    cab.castShadow = true
    g.add(cab)
    const top = new THREE.Mesh(
      new THREE.BoxGeometry(w, 0.08, d),
      new THREE.MeshStandardMaterial({ color, metalness: 0.55, roughness: 0.25 })
    )
    top.position.y = h - 0.04
    top.receiveShadow = true
    g.add(top)
    // Stove burners + cutting board accent
    const stove = new THREE.Mesh(new THREE.BoxGeometry(Math.min(w * 0.6, 0.8), 0.02, 0.72), new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3 }))
    stove.position.set(0, h + 0.01, 0)
    g.add(stove)
    for (const sx of [-0.18, 0.18]) {
      for (const sz of [-0.18, 0.18]) {
        const b = new THREE.Mesh(new THREE.RingGeometry(0.06, 0.09, 12), new THREE.MeshBasicMaterial({ color: 0xef4444, side: THREE.DoubleSide }))
        b.rotation.x = -Math.PI / 2
        b.position.set(sx, h + 0.024, sz)
        g.add(b)
      }
    }
    this.mapGroup.add(g)
  }

  private buildFridge(x: number, z: number, w: number, d: number, h: number) {
    const g = new THREE.Group()
    g.position.set(x, 0, z)
    const shell = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.35, roughness: 0.3 })
    )
    shell.position.y = h / 2
    shell.castShadow = true
    g.add(shell)
    // Illuminated cool glass front display
    const faceW = w > d ? w * 0.86 : w + 0.04
    const faceD = w > d ? d + 0.04 : d * 0.86
    const glow = new THREE.Mesh(new THREE.BoxGeometry(faceW, h * 0.72, faceD), new THREE.MeshBasicMaterial({ color: 0xbae6fd }))
    glow.position.y = h * 0.54
    g.add(glow)
    this.mapGroup.add(g)
  }

  private buildBookshelf(x: number, z: number, w: number, d: number, h: number, color: number) {
    const g = new THREE.Group()
    g.position.set(x, 0, z)
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshStandardMaterial({ color, roughness: 0.75 })
    )
    frame.position.y = h / 2
    frame.castShadow = true
    g.add(frame)
    const cols = [0xdc2626, 0x2563eb, 0x16a34a, 0xd97706, 0x7c3aed, 0xfef3c7]
    const wide = w >= d
    const span = wide ? w - 0.28 : d - 0.28
    const count = Math.max(4, Math.floor(span / 0.24))
    for (let row = 0; row < 3; row++) {
      const py = 0.42 + row * 0.46
      for (let i = 0; i < count; i++) {
        const off = -span / 2 + 0.12 + (i * span) / count
        const bk = new THREE.Mesh(
          new THREE.BoxGeometry(wide ? 0.14 : w + 0.04, 0.26 + ((i + row) % 3) * 0.04, wide ? d + 0.04 : 0.14),
          new THREE.MeshStandardMaterial({ color: cols[(i + row * 2) % cols.length], roughness: 0.65 })
        )
        bk.position.set(wide ? off : 0, py, wide ? 0 : off)
        g.add(bk)
      }
    }
    this.mapGroup.add(g)
  }

  private buildBarrel(x: number, z: number, w: number, d: number, h: number) {
    const g = new THREE.Group()
    g.position.set(x, 0, z)
    const wood = new THREE.MeshStandardMaterial({ color: 0x6b3f23, roughness: 0.85 })
    const hoop = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7, roughness: 0.35 })
    const count = Math.max(2, Math.floor(d / 0.95))
    for (let i = 0; i < count; i++) {
      const bz = -d / 2 + 0.45 + (i * (d - 0.9)) / Math.max(1, count - 1)
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, h - 0.06, 12), wood)
      cyl.position.set(0, (h - 0.06) / 2, bz)
      cyl.castShadow = true
      g.add(cyl)
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.37, 0.025, 6, 14), hoop)
      ring.rotation.x = Math.PI / 2
      ring.position.set(0, h * 0.65, bz)
      g.add(ring)
    }
    // Tasting board across top so loot sits cleanly on it!
    const top = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, d), new THREE.MeshStandardMaterial({ color: 0x8f5b38, roughness: 0.6 }))
    top.position.y = h - 0.04
    g.add(top)
    this.mapGroup.add(g)
  }

  private buildPlant(x: number, z: number, festive: boolean) {
    const g = new THREE.Group()
    g.position.set(x, 0, z)
    const pot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.26, 0.2, 0.46, 12),
      new THREE.MeshStandardMaterial({ color: festive ? 0x991b1b : 0xb45309, roughness: 0.75 })
    )
    pot.position.y = 0.23
    pot.castShadow = true
    g.add(pot)
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.8 })
    const bloomMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.6 })
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2
      const lf = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 0), festive && i % 2 === 0 ? bloomMat : leafMat)
      lf.position.set(Math.cos(a) * 0.16, 0.75 + (i % 2) * 0.22, Math.sin(a) * 0.16)
      lf.castShadow = true
      g.add(lf)
    }
    this.mapGroup.add(g)
  }

  private buildCubicle(x: number, z: number, w: number, d: number, h: number, color: number) {
    this.buildDesk(x, z, w, d, h, color)
    // Acoustic privacy divider panel on back edge of workstation
    const panel = new THREE.Mesh(
      new THREE.BoxGeometry(w, 0.65, 0.08),
      new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.9 })
    )
    panel.position.set(x, h + 0.3, z - d / 2 + 0.05)
    panel.castShadow = true
    this.mapGroup.add(panel)
  }

  private buildCar(x: number, z: number, color: number) {
    const g = new THREE.Group()
    g.position.set(x, 0, z)
    const paint = new THREE.MeshStandardMaterial({ color, metalness: 0.45, roughness: 0.28 })
    const lower = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.65, 4.1), paint)
    lower.position.y = 0.56
    lower.castShadow = true
    g.add(lower)
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.55, 2.1), new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.15, metalness: 0.6 }))
    cabin.position.set(0, 1.12, -0.1)
    g.add(cabin)
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.9 })
    for (const sx of [-1.02, 1.02]) {
      for (const sz of [-1.25, 1.25]) {
        const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.22, 12), tireMat)
        wh.rotation.z = Math.PI / 2
        wh.position.set(sx, 0.35, sz)
        g.add(wh)
      }
    }
    const hlMat = new THREE.MeshBasicMaterial({ color: 0xfef08a })
    const tlMat = new THREE.MeshBasicMaterial({ color: 0xef4444 })
    for (const sx of [-0.68, 0.68]) {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.15, 0.06), hlMat)
      hl.position.set(sx, 0.58, -2.06)
      g.add(hl)
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.15, 0.06), tlMat)
      tl.position.set(sx, 0.58, 2.06)
      g.add(tl)
    }
    this.mapGroup.add(g)
  }

  private buildVending(x: number, z: number, w: number, d: number, h: number, color: number) {
    const g = new THREE.Group()
    g.position.set(x, 0, z)
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color, roughness: 0.4 }))
    body.position.y = h / 2
    body.castShadow = true
    g.add(body)
    const face = new THREE.Mesh(
      new THREE.BoxGeometry(w > d ? w * 0.72 : w + 0.04, h * 0.58, w > d ? d + 0.04 : d * 0.72),
      new THREE.MeshBasicMaterial({ color: 0xe0f2fe })
    )
    face.position.y = h * 0.58
    g.add(face)
    this.mapGroup.add(g)
  }

  private buildSnowfall(halfW: number, halfD: number) {
    const count = 240
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * (halfW * 2.6)
      positions[i * 3 + 1] = Math.random() * 8 + 0.5
      positions[i * 3 + 2] = (Math.random() - 0.5) * (halfD * 2.6)
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const pts = new THREE.Points(
      geo,
      new THREE.PointsMaterial({ color: 0xffffff, size: 0.15, transparent: true, opacity: 0.74, depthWrite: false })
    )
    this.mapGroup.add(pts)
    this.snowPoints = pts
  }

  private buildWreath(x: number, y: number, z: number) {
    const g = new THREE.Group()
    g.position.set(x, y, z)
    g.add(new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.095, 8, 16), new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.85 })))
    const bow = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.15, 0.08), new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.5 }))
    bow.position.set(0, -0.34, 0.06)
    g.add(bow)
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2
      const berry = new THREE.Mesh(new THREE.SphereGeometry(0.042, 6, 6), new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xfde047 : 0xef4444 }))
      berry.position.set(Math.cos(a) * 0.34, Math.sin(a) * 0.34, 0.08)
      g.add(berry)
    }
    this.mapGroup.add(g)
  }

  private buildPillar(x: number, z: number, size: number, h: number, color: number, festive: boolean) {
    const g = new THREE.Group()
    g.position.set(x, 0, z)
    const colMat = new THREE.MeshStandardMaterial({ color, roughness: 0.65 })
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(size * 0.42, size * 0.45, h, 14), colMat)
    shaft.position.y = h / 2
    shaft.castShadow = true
    shaft.receiveShadow = true
    g.add(shaft)
    const base = new THREE.Mesh(new THREE.BoxGeometry(size * 1.05, 0.18, size * 1.05), colMat)
    base.position.y = 0.09
    g.add(base)
    if (festive) {
      const ribbon = new THREE.Mesh(new THREE.TorusGeometry(size * 0.46, 0.04, 6, 14), new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.45 }))
      ribbon.rotation.x = Math.PI / 2
      ribbon.position.y = h * 0.72
      g.add(ribbon)
    }
    this.mapGroup.add(g)
  }

  private buildTable(x: number, z: number, w: number, d: number, h: number, color: number, festive: boolean) {
    const g = new THREE.Group()
    const top = new THREE.Mesh(new THREE.BoxGeometry(w, 0.11, d), new THREE.MeshStandardMaterial({ color, roughness: 0.58 }))
    top.position.set(x, h - 0.055, z)
    top.castShadow = true
    top.receiveShadow = true
    g.add(top)

    const apron = new THREE.Mesh(new THREE.BoxGeometry(w - 0.16, 0.09, d - 0.16), new THREE.MeshStandardMaterial({ color: 0x3b2618, roughness: 0.7 }))
    apron.position.set(x, h - 0.14, z)
    g.add(apron)

    if (festive && w > 2.4) {
      const runner = new THREE.Mesh(new THREE.BoxGeometry(w * 0.88, 0.015, d * 0.34), new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.55 }))
      runner.position.set(x, h + 0.006, z)
      g.add(runner)
    }

    const legMat = new THREE.MeshStandardMaterial({ color: 0x2d231c, roughness: 0.65 })
    const lx = w / 2 - 0.14
    const lz = d / 2 - 0.14
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.038, h - 0.08, 8), legMat)
        leg.position.set(x + sx * lx, (h - 0.08) / 2, z + sz * lz)
        g.add(leg)
      }
    }

    if (w >= 2.4) {
      const chairMat = new THREE.MeshStandardMaterial({ color: festive ? 0x7f1d1d : 0x475569, roughness: 0.75 })
      const chairXs = w > 5 ? [-w * 0.34, 0, w * 0.34] : [-w * 0.28, w * 0.28]
      for (const cx of chairXs) {
        for (const sz of [-1, 1]) {
          const seat = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.07, 0.38), chairMat)
          seat.position.set(x + cx, 0.44, z + sz * (d / 2 - 0.04))
          g.add(seat)
          const back = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.46, 0.07), chairMat)
          back.position.set(x + cx, 0.68, z + sz * (d / 2 + 0.12))
          g.add(back)
        }
      }
    }
    this.mapGroup.add(g)
  }

  private buildDesk(x: number, z: number, w: number, d: number, h: number, color: number) {
    this.buildTable(x, z, w, d, h, color, false)
    const g = new THREE.Group()
    g.position.set(x, h, z)
    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 0.1), new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.4, roughness: 0.4 }))
    stand.position.set(0, 0.08, -d * 0.25)
    g.add(stand)
    const monitor = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.36, 0.04), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4 }))
    monitor.position.set(0, 0.32, -d * 0.25)
    g.add(monitor)
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.3), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }))
    screen.position.set(0, 0.32, -d * 0.25 + 0.025)
    g.add(screen)
    const kb = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.02, 0.13), new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.6 }))
    kb.position.set(0, 0.015, -d * 0.02)
    g.add(kb)
    this.mapGroup.add(g)
  }

  private buildCounter(x: number, z: number, w: number, d: number, h: number, color: number, mapId: string) {
    const g = new THREE.Group()
    g.position.set(x, 0, z)
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h - 0.1, d), new THREE.MeshStandardMaterial({ color, roughness: 0.72 }))
    body.position.y = (h - 0.1) / 2
    body.castShadow = true
    body.receiveShadow = true
    g.add(body)
    const top = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.12, 0.1, d + 0.12),
      new THREE.MeshStandardMaterial({ color: mapId === 'christmas' ? 0x5c3721 : 0xe2e8f0, roughness: 0.35 })
    )
    top.position.y = h - 0.05
    top.castShadow = true
    g.add(top)
    const strip = new THREE.Mesh(
      new THREE.BoxGeometry(w * 0.9, 0.05, d + 0.04),
      new THREE.MeshBasicMaterial({ color: mapId === 'christmas' ? 0xfbbf24 : mapId === 'gas' ? 0x38bdf8 : 0x94a3b8 })
    )
    strip.position.y = h - 0.18
    g.add(strip)
    this.mapGroup.add(g)
  }

  private buildSofa(x: number, z: number, w: number, d: number, color: number) {
    const g = new THREE.Group()
    g.position.set(x, 0, z)
    const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.88 })
    const cushionMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(color).offsetHSL(0, 0, 0.06), roughness: 0.92 })
    const base = new THREE.Mesh(new THREE.BoxGeometry(w, 0.3, d), mat)
    base.position.y = 0.18
    base.castShadow = true
    base.receiveShadow = true
    g.add(base)
    const cushion = new THREE.Mesh(new THREE.BoxGeometry(w * 0.9, 0.16, d * 0.86), cushionMat)
    cushion.position.y = 0.38
    g.add(cushion)
    const wide = w >= d
    const back = new THREE.Mesh(new THREE.BoxGeometry(wide ? w : 0.28, 0.46, wide ? 0.28 : d), mat)
    back.position.set(wide ? 0 : -w / 2 + 0.14, 0.56, wide ? -d / 2 + 0.14 : 0)
    back.castShadow = true
    g.add(back)
    for (const s of [-1, 1]) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(wide ? 0.2 : w * 0.85, 0.34, wide ? d * 0.9 : 0.2), mat)
      arm.position.set(wide ? s * (w / 2 - 0.1) : 0, 0.45, wide ? 0 : s * (d / 2 - 0.1))
      g.add(arm)
    }
    const pillow = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.26, 0.12), new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.9 }))
    pillow.position.set(wide ? -w * 0.28 : -w * 0.15, 0.56, wide ? -d * 0.15 : -d * 0.26)
    pillow.rotation.set(-0.2, 0.35, 0.15)
    g.add(pillow)
    this.mapGroup.add(g)
  }

  private buildRack(x: number, z: number, w: number, d: number, h: number, color: number) {
    const g = new THREE.Group()
    g.position.set(x, 0, z)
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color, roughness: 0.42, metalness: 0.45 }))
    body.position.y = h / 2
    body.castShadow = true
    g.add(body)
    const cols = [0x38bdf8, 0x4ade80, 0xfbbf24]
    for (let i = 0; i < 4; i++) {
      const led = new THREE.Mesh(new THREE.BoxGeometry(w + 0.04, 0.05, d * 0.72), new THREE.MeshBasicMaterial({ color: cols[i % cols.length] }))
      led.position.y = h * (0.28 + i * 0.18)
      g.add(led)
      this.blinkLeds.push(led)
    }
    this.mapGroup.add(g)
  }

  private buildShelf(x: number, z: number, w: number, d: number, h: number, color: number, stocked: boolean) {
    const g = new THREE.Group()
    g.position.set(x, 0, z)
    const frameMat = new THREE.MeshStandardMaterial({ color, roughness: 0.6 })
    const back = new THREE.Mesh(new THREE.BoxGeometry(w * 0.3, h, d), frameMat)
    back.position.y = h / 2
    back.castShadow = true
    g.add(back)
    const prodCols = [0xef4444, 0x3b82f6, 0x22c55e, 0xf59e0b, 0xa855f7, 0xec4899]
    for (let t = 0; t < 3; t++) {
      const py = 0.26 + t * ((h - 0.34) / 3)
      const board = new THREE.Mesh(new THREE.BoxGeometry(w, 0.06, d), frameMat)
      board.position.y = py
      g.add(board)
      if (stocked) {
        const count = Math.max(3, Math.floor(d / 0.46))
        for (let i = 0; i < count; i++) {
          const pz = -d / 2 + 0.26 + (i * (d - 0.52)) / Math.max(1, count - 1)
          for (const side of [-1, 1]) {
            const prod = new THREE.Mesh(
              new THREE.BoxGeometry(0.18, 0.22, 0.22),
              new THREE.MeshStandardMaterial({ color: prodCols[(i + t * 2 + (side > 0 ? 1 : 0)) % prodCols.length], roughness: 0.5 })
            )
            prod.position.set(side * (w * 0.32), py + 0.14, pz)
            g.add(prod)
          }
        }
      }
    }
    // Top cap shelf for grounded loot items
    const cap = new THREE.Mesh(new THREE.BoxGeometry(w, 0.06, d), frameMat)
    cap.position.y = h - 0.03
    g.add(cap)
    this.mapGroup.add(g)
  }

  private buildChristmasTree(x: number, z: number) {
    const g = new THREE.Group()
    g.position.set(x, 0, z)
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.85, 0.05, 28), new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.9 }))
    skirt.position.y = 0.025
    skirt.receiveShadow = true
    g.add(skirt)
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.34, 0.85, 12), new THREE.MeshStandardMaterial({ color: 0x5c361d, roughness: 0.92 }))
    trunk.position.y = 0.42
    g.add(trunk)
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.78 })
    const snowMat = new THREE.MeshStandardMaterial({ color: 0xf0f9ff, roughness: 0.65 })
    const tiers = [
      { y: 1.32, r: 1.62, h: 1.45 },
      { y: 2.15, r: 1.32, h: 1.3 },
      { y: 2.92, r: 0.98, h: 1.12 },
      { y: 3.6, r: 0.62, h: 0.92 },
    ]
    for (const t of tiers) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(t.r, t.h, 14), leafMat)
      cone.position.y = t.y
      cone.castShadow = true
      g.add(cone)
      const cap = new THREE.Mesh(new THREE.ConeGeometry(t.r * 0.42, t.h * 0.32, 14), snowMat)
      cap.position.y = t.y + t.h * 0.34
      g.add(cap)
    }
    const star = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.38, 0),
      new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xf59e0b, emissiveIntensity: 1.5, roughness: 0.18 })
    )
    star.position.y = 4.28
    g.add(star)
    this.treeLights.push(star)
    const bulbCols = [0xef4444, 0xfde047, 0x38bdf8, 0xf472b6, 0x4ade80]
    for (let i = 0; i < 28; i++) {
      const frac = i / 28
      const y = 0.98 + frac * 2.8
      const r = 1.48 * (1 - frac * 0.68)
      const ang = frac * Math.PI * 8.5
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.095, 8, 8), new THREE.MeshBasicMaterial({ color: bulbCols[i % bulbCols.length] }))
      b.position.set(Math.cos(ang) * r, y, Math.sin(ang) * r)
      g.add(b)
      this.treeLights.push(b)
    }
    const warm = new THREE.PointLight(0xffd27d, 3.0, 16)
    warm.position.set(0, 2.7, 0)
    g.add(warm)
    this.mapGroup.add(g)
  }

  private buildFireplace(x: number, z: number, w: number, d: number) {
    const g = new THREE.Group()
    g.position.set(x, 0, z)
    const hearth = new THREE.Mesh(new THREE.BoxGeometry(w, 2.2, d), new THREE.MeshStandardMaterial({ map: getBrickTexture(), roughness: 0.92 }))
    hearth.position.y = 1.1
    hearth.castShadow = true
    g.add(hearth)
    const mantle = new THREE.Mesh(new THREE.BoxGeometry(w + 0.24, 0.14, d + 0.22), new THREE.MeshStandardMaterial({ color: 0x4a2511, roughness: 0.5 }))
    mantle.position.y = 1.54
    g.add(mantle)
    const sockMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.8 })
    const cuffMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.9 })
    for (const sz of [-d * 0.3, 0, d * 0.3]) {
      const sock = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.28, 0.14), sockMat)
      sock.position.set(-w / 2 - 0.08, 1.3, sz)
      g.add(sock)
      const cuff = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 0.16), cuffMat)
      cuff.position.set(-w / 2 - 0.08, 1.44, sz)
      g.add(cuff)
    }
    const recess = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.86, d * 0.56), new THREE.MeshBasicMaterial({ color: 0x160a06 }))
    recess.position.set(-w / 2 + 0.08, 0.45, 0)
    g.add(recess)
    const flameCols = [0xff6b00, 0xffa600, 0xffe066]
    for (let i = 0; i < 3; i++) {
      const f = new THREE.Mesh(new THREE.ConeGeometry(0.16 - i * 0.025, 0.6 - i * 0.08, 8), new THREE.MeshBasicMaterial({ color: flameCols[i] }))
      f.position.set(-w / 2 - 0.02, 0.38, (i - 1) * 0.24)
      g.add(f)
      this.flames.push(f)
    }
    this.fireLight = new THREE.PointLight(0xff8c3b, 3.2, 15)
    this.fireLight.position.set(x - 1.2, 1.15, z)
    this.mapGroup.add(this.fireLight)
    this.mapGroup.add(g)
  }

  private buildGasPump(x: number, z: number) {
    const g = new THREE.Group()
    g.position.set(x, 0, z)
    const island = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.16, 2.3), new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.85 }))
    island.position.y = 0.08
    g.add(island)
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.92, 1.55, 1.7), new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35 }))
    body.position.y = 0.92
    body.castShadow = true
    g.add(body)
    const whiteTop = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.32, 1.74), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35 }))
    whiteTop.position.y = 1.65
    g.add(whiteTop)
    const screen = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.42, 0.85), new THREE.MeshBasicMaterial({ color: 0x7dd3fc }))
    screen.position.y = 1.24
    g.add(screen)
    const lamp = new THREE.PointLight(0xe0f2fe, 1.5, 11)
    lamp.position.set(0, 3.1, 0)
    g.add(lamp)
    this.mapGroup.add(g)
  }

  private buildVan(x: number, z: number) {
    const g = new THREE.Group()
    g.position.set(x, 0, z)
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.35, 1.62, 5.1), new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.38, metalness: 0.15 }))
    body.position.y = 1.15
    body.castShadow = true
    g.add(body)
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.24, 5.14), new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.4 }))
    stripe.position.y = 0.88
    g.add(stripe)
    const win = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.62, 1.35), new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.12, metalness: 0.6 }))
    win.position.set(0, 1.48, -1.55)
    g.add(win)
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.9 })
    for (const sx of [-1.15, 1.15]) {
      for (const sz of [-1.5, 1.5]) {
        const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.26, 12), tireMat)
        wheel.rotation.z = Math.PI / 2
        wheel.position.set(sx, 0.42, sz)
        g.add(wheel)
      }
    }
    this.mapGroup.add(g)
  }

  private buildLootItem(item: LootDef) {
    const g = new THREE.Group()
    const baseRotY = (item.id * 1.17) % (Math.PI * 2)
    g.position.set(item.x, item.y, item.z)
    g.rotation.y = baseRotY
    const isGold = item.points === 3

    if (item.kind === 'gift') {
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(0.36, 0.28, 0.36),
        new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.42, emissive: 0x3b0a0a, emissiveIntensity: 0.28 })
      )
      const ribMat = new THREE.MeshStandardMaterial({ color: 0xfde047, roughness: 0.28, metalness: 0.3 })
      const rib1 = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.3, 0.075), ribMat)
      const rib2 = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.3, 0.38), ribMat)
      const bow = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.03, 6, 10), ribMat)
      bow.position.y = 0.18
      g.add(box, rib1, rib2, bow)
    } else if (item.kind === 'trophy') {
      const goldMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.85, roughness: 0.18, emissive: 0x78350f, emissiveIntensity: 0.32 })
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.07, 12), new THREE.MeshStandardMaterial({ color: 0x3b2618, roughness: 0.5 }))
      base.position.y = -0.1
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.055, 0.15, 10), goldMat)
      stem.position.y = 0.01
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.085, 0.2, 12), goldMat)
      cup.position.y = 0.16
      g.add(base, stem, cup)
    } else if (item.kind === 'champagne') {
      const bMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.22, metalness: 0.25, emissive: 0x052e16, emissiveIntensity: 0.35 })
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 0.25, 12), bMat)
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.06, 0.15, 10), bMat)
      neck.position.y = 0.19
      const foil = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.04, 0.08, 10), new THREE.MeshStandardMaterial({ color: 0xfde047, metalness: 0.8, roughness: 0.2 }))
      foil.position.y = 0.25
      const lbl = new THREE.Mesh(new THREE.CylinderGeometry(0.092, 0.092, 0.09, 12), new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.6 }))
      g.add(body, neck, foil, lbl)
    } else if (item.kind === 'gold') {
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.12, 0.22), new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.6 }))
      base.position.y = -0.07
      const gem = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.18, 0),
        new THREE.MeshStandardMaterial({ color: 0xfde047, metalness: 0.82, roughness: 0.12, emissive: 0xb45309, emissiveIntensity: 0.45 })
      )
      gem.position.y = 0.12
      g.add(base, gem)
    } else if (item.kind === 'laptop') {
      const metal = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.65, roughness: 0.25 })
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.035, 0.26), metal)
      base.position.y = -0.1
      const lid = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.24, 0.028), metal)
      lid.position.set(0, 0.03, -0.12)
      lid.rotation.x = -0.18
      const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.19), new THREE.MeshBasicMaterial({ color: 0x60a5fa }))
      scr.position.set(0, 0.03, -0.1)
      scr.rotation.x = -0.18
      g.add(base, lid, scr)
    } else if (item.kind === 'cash') {
      const bill = new THREE.Mesh(
        new THREE.BoxGeometry(0.34, 0.12, 0.19),
        new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.55, emissive: 0x052e16, emissiveIntensity: 0.28 })
      )
      bill.position.y = -0.06
      const band = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.13, 0.2), new THREE.MeshStandardMaterial({ color: 0xfde047, roughness: 0.35 }))
      band.position.y = -0.06
      g.add(bill, band)
    } else if (item.kind === 'drive') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.08, 0.19), new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.6, roughness: 0.3 }))
      body.position.y = -0.08
      const led = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.028, 0.028), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }))
      led.position.set(0, -0.035, 0.075)
      g.add(body, led)
    } else if (item.kind === 'drink') {
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.085, 0.24, 12), new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.35 }))
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.035, 12), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 }))
      rim.position.y = 0.12
      g.add(cup, rim)
    } else {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.11, 0.24), new THREE.MeshStandardMaterial({ color: item.kind === 'snack' ? 0xd97706 : 0xf1f5f9, roughness: 0.55 }))
      body.position.y = -0.07
      const seal = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.12, 0.11), new THREE.MeshBasicMaterial({ color: 0xef4444 }))
      seal.position.y = -0.07
      g.add(body, seal)
    }

    // Grounded subtle steal ring directly on the furniture surface!
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.24, 0.34, 22),
      new THREE.MeshBasicMaterial({
        color: isGold ? 0xfde047 : 0x4ade80,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.55,
      })
    )
    ring.rotation.x = -Math.PI / 2
    ring.position.y = -0.125
    g.add(ring)

    this.lootGroup.add(g)
    this.lootMeshes.set(item.id, { id: item.id, group: g, ring, baseY: item.y, baseRotY, points: item.points })
  }

  private createRig(variant: number): CharacterRig {
    const pal = OUTFITS[variant % OUTFITS.length]
    const isXmas = this.mapData?.id === 'christmas'
    const root = new THREE.Group()
    const body = new THREE.Group()
    root.add(body)

    const matSkin = new THREE.MeshStandardMaterial({ color: pal.skin, roughness: 0.58 })
    const matTorso = new THREE.MeshStandardMaterial({ color: pal.torso, roughness: 0.72 })
    const matAccent = new THREE.MeshStandardMaterial({ color: pal.accent, roughness: 0.65 })
    const matPants = new THREE.MeshStandardMaterial({ color: pal.pants, roughness: 0.82 })
    const matHair = new THREE.MeshStandardMaterial({ color: pal.hair, roughness: 0.8 })

    const shadow = new THREE.Mesh(this.geoShadow, this.matShadow)
    shadow.rotation.x = -Math.PI / 2
    shadow.position.y = 0.02
    root.add(shadow)

    const penaltyRing = new THREE.Mesh(
      this.geoPenaltyRing,
      new THREE.MeshBasicMaterial({ color: 0xff2e55, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
    )
    penaltyRing.rotation.x = -Math.PI / 2
    penaltyRing.position.y = 0.035
    penaltyRing.visible = false
    root.add(penaltyRing)

    const makeLeg = (sx: number) => {
      const legGrp = new THREE.Group()
      legGrp.position.set(sx, 0.5, 0)
      const limb = new THREE.Mesh(this.geoLimb, matPants)
      limb.position.y = -0.2
      limb.castShadow = true
      legGrp.add(limb)
      const shoe = new THREE.Mesh(this.geoShoe, this.matShoe)
      shoe.position.set(0, -0.44, 0.04)
      legGrp.add(shoe)
      return legGrp
    }
    const leftLeg = makeLeg(-0.115)
    const rightLeg = makeLeg(0.115)
    body.add(leftLeg, rightLeg)

    const torso = new THREE.Mesh(this.geoTorso, matTorso)
    torso.position.y = 0.85
    torso.castShadow = true
    body.add(torso)

    const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.235, 0.235, 0.07, 14), this.matBelt)
    belt.position.y = 0.62
    body.add(belt)
    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.075, 0.05), this.matBuckle)
    buckle.position.set(0, 0.62, 0.22)
    body.add(buckle)

    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.052, 8, 14), matAccent)
    collar.rotation.x = Math.PI / 2
    collar.position.y = 1.13
    body.add(collar)

    if (pal.style % 2 === 0) {
      const stripe = new THREE.Mesh(new THREE.CylinderGeometry(0.236, 0.236, 0.09, 14), matAccent)
      stripe.position.y = 0.88
      body.add(stripe)
    } else {
      const tie = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.28, 0.05), matAccent)
      tie.position.set(0, 0.94, 0.22)
      body.add(tie)
    }

    const headGroup = new THREE.Group()
    headGroup.position.y = 1.41
    const head = new THREE.Mesh(this.geoHead, matSkin)
    head.castShadow = true
    headGroup.add(head)

    for (const sx of [-0.088, 0.088]) {
      const eye = new THREE.Mesh(this.geoEye, this.matEye)
      eye.position.set(sx, 0.02, 0.215)
      headGroup.add(eye)
      const glint = new THREE.Mesh(this.geoEyeGlint, this.matWhite)
      glint.position.set(sx + 0.012, 0.032, 0.242)
      headGroup.add(glint)
      const blush = new THREE.Mesh(this.geoBlush, this.matBlush)
      blush.scale.set(1.2, 0.65, 0.5)
      blush.position.set(sx * 1.45, -0.045, 0.19)
      headGroup.add(blush)
      if (pal.glasses) {
        const rim = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.012, 6, 12), this.matGlasses)
        rim.position.set(sx, 0.02, 0.232)
        headGroup.add(rim)
      }
    }

    if (isXmas && variant % 3 === 0) {
      const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.055, 8, 16), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.9 }))
      cuff.rotation.x = Math.PI / 2
      cuff.position.y = 0.15
      headGroup.add(cuff)
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.42, 12), new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.75 }))
      cone.position.set(0, 0.34, -0.04)
      cone.rotation.x = -0.25
      headGroup.add(cone)
      const pom = new THREE.Mesh(new THREE.SphereGeometry(0.068, 8, 8), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 }))
      pom.position.set(0, 0.53, -0.11)
      headGroup.add(pom)
    } else if (pal.style === 3) {
      const beanie = new THREE.Mesh(new THREE.SphereGeometry(0.258, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), matAccent)
      beanie.position.y = 0.04
      headGroup.add(beanie)
      const pom = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 8), matAccent)
      pom.position.y = 0.31
      headGroup.add(pom)
    } else {
      const hair = new THREE.Mesh(new THREE.SphereGeometry(0.258, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.58), matHair)
      hair.position.set(0, 0.04, -0.02)
      headGroup.add(hair)
      if (pal.style === 2) {
        const bun = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), matHair)
        bun.position.set(0, 0.1, -0.24)
        headGroup.add(bun)
      } else {
        const tuft = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), matHair)
        tuft.scale.set(1.4, 0.75, 1)
        tuft.position.set(0.06, 0.23, 0.1)
        headGroup.add(tuft)
      }
    }
    body.add(headGroup)

    const leftArm = new THREE.Group()
    leftArm.position.set(-0.31, 1.05, 0)
    const lMesh = new THREE.Mesh(this.geoLimb, matTorso)
    lMesh.position.y = -0.17
    lMesh.castShadow = true
    const lHand = new THREE.Mesh(this.geoHand, matSkin)
    lHand.position.y = -0.35
    leftArm.add(lMesh, lHand)
    body.add(leftArm)

    const rightArm = new THREE.Group()
    rightArm.position.set(0.31, 1.05, 0)
    const rMesh = new THREE.Mesh(this.geoLimb, matTorso)
    rMesh.position.y = -0.17
    rMesh.castShadow = true
    const rHand = new THREE.Mesh(this.geoHand, matSkin)
    rHand.position.y = -0.35
    rightArm.add(rMesh, rHand)

    const gun = new THREE.Group()
    gun.position.set(0, -0.36, 0.22)
    const slide = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.075, 0.3), this.matGun)
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.14, 0.075), this.matGunGrip)
    grip.position.set(0, -0.075, -0.08)
    grip.rotation.x = 0.18
    gun.add(slide, grip)
    gun.visible = false
    rightArm.add(gun)

    const knife = new THREE.Group()
    knife.position.set(0, -0.36, 0.22)
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.055, 0.34), this.matKnife)
    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.04, 0.04), this.matBuckle)
    guard.position.z = -0.14
    knife.add(blade, guard)
    knife.visible = false
    rightArm.add(knife)

    body.add(rightArm)
    this.actorGroup.add(root)

    return {
      root,
      body,
      headGroup,
      leftLeg,
      rightLeg,
      leftArm,
      rightArm,
      gun,
      knife,
      shadow,
      penaltyRing,
      x: 0,
      z: 0,
      yaw: 0,
      spd: 0,
      phase: Math.random() * Math.PI * 2,
      idleSeed: Math.random() * 100,
      fall: 0,
      recoil: 0,
      dustCd: 0,
    }
  }

  private syncActors(
    actors: ActorSnapshot[],
    dt: number,
    nowSec: number,
    mySlot: number | undefined,
    isTV: boolean,
    thirdPerson: boolean,
    localPose?: SceneRenderOpts['localPose']
  ) {
    const activeIds = new Set<number>()
    for (const a of actors) {
      activeIds.add(a.i)
      let rig = this.rigs.get(a.i)
      if (!rig) {
        rig = this.createRig(a.variant)
        rig.x = a.x
        rig.z = a.z
        rig.yaw = a.yaw
        this.rigs.set(a.i, rig)
      }

      const isSelf = !isTV && mySlot === a.i && !!localPose && a.alive
      if (isSelf && localPose) {
        rig.x = localPose.x
        rig.z = localPose.z
        rig.yaw = localPose.yaw
        rig.spd = localPose.spd
      } else {
        const k = 1 - Math.exp(-dt * 15)
        rig.x += (a.x - rig.x) * k
        rig.z += (a.z - rig.z) * k
        rig.yaw = wrapAngle(rig.yaw + wrapAngle(a.yaw - rig.yaw) * k)
        rig.spd += (a.spd - rig.spd) * k
      }

      rig.root.visible = !(isSelf && !thirdPerson)
      rig.root.position.set(rig.x, 0, rig.z)
      rig.root.rotation.y = rig.yaw

      rig.penaltyRing.visible = a.alive && !!a.penalty
      if (rig.penaltyRing.visible) {
        rig.penaltyRing.scale.setScalar(1 + Math.sin(nowSec * 12) * 0.16)
      }

      if (!a.alive) {
        rig.fall = Math.min(1, rig.fall + dt * 5.8)
        rig.body.rotation.x = rig.fall * (Math.PI / 2)
        rig.body.position.y = 0.24 * rig.fall
        rig.gun.visible = false
        rig.knife.visible = false
        rig.shadow.scale.setScalar(1.35)
        continue
      }

      rig.fall = 0
      const isSprinting = rig.spd > 2.75
      rig.body.rotation.x = isSprinting ? 0.16 : 0
      rig.shadow.scale.setScalar(1)

      if (isSprinting) {
        rig.dustCd -= dt
        if (rig.dustCd <= 0) {
          rig.dustCd = 0.16
          this.spawnParticles(rig.x, 0.08, rig.z, 2, 0xe2e8f0, 0.85, true)
        }
      }

      if (rig.spd > 0.12) {
        rig.phase += dt * (5.2 + rig.spd * 2.1)
        const swing = Math.sin(rig.phase) * Math.min(0.75, rig.spd * 0.27)
        rig.leftLeg.rotation.x = swing
        rig.rightLeg.rotation.x = -swing
        rig.leftArm.rotation.x = -swing * 0.85
        rig.body.position.y = Math.abs(Math.sin(rig.phase)) * 0.068
        rig.body.rotation.z = Math.sin(rig.phase) * 0.045
        rig.headGroup.rotation.y *= 0.85
        rig.headGroup.rotation.x *= 0.85
      } else {
        rig.leftLeg.rotation.x *= 0.82
        rig.rightLeg.rotation.x *= 0.82
        rig.body.rotation.z *= 0.82
        rig.body.position.y = Math.sin(nowSec * 2.4 + rig.idleSeed) * 0.016
        if (a.action === 3) {
          // Natural social blend-in gesture: gentle nod + conversational hand wave!
          rig.headGroup.rotation.x = Math.sin(nowSec * 5.5 + rig.idleSeed) * 0.14
          rig.headGroup.rotation.y = Math.sin(nowSec * 1.8 + rig.idleSeed) * 0.25
          rig.leftArm.rotation.x = -0.65 + Math.sin(nowSec * 4.5 + rig.idleSeed) * 0.22
        } else {
          rig.leftArm.rotation.x *= 0.82
          rig.headGroup.rotation.x *= 0.85
          rig.headGroup.rotation.y = Math.sin(nowSec * 0.85 + rig.idleSeed) * 0.34
        }
      }

      rig.gun.visible = a.weapon === 1
      rig.knife.visible = a.weapon === 2
      if (a.weapon === 1) {
        rig.rightArm.rotation.x = -1.52 - rig.recoil
      } else if (a.weapon === 2) {
        rig.rightArm.rotation.x = -1.85
        rig.body.rotation.y = 0.28
      } else if (a.action === 1) {
        rig.rightArm.rotation.x = -1.05
        rig.body.rotation.y = 0
      } else if (a.action === 3 && rig.spd <= 0.12) {
        rig.rightArm.rotation.x = -0.7 + Math.cos(nowSec * 4.5 + rig.idleSeed) * 0.22
        rig.body.rotation.y = 0
      } else if (rig.spd > 0.12) {
        rig.rightArm.rotation.x = Math.sin(rig.phase) * Math.min(0.62, rig.spd * 0.24)
        rig.body.rotation.y = 0
      } else {
        rig.rightArm.rotation.x *= 0.82
        rig.body.rotation.y *= 0.82
      }
      rig.recoil = Math.max(0, rig.recoil - dt * 6)
    }

    for (const [id, rig] of this.rigs.entries()) {
      if (!activeIds.has(id)) {
        this.actorGroup.remove(rig.root)
        this.rigs.delete(id)
      }
    }
  }

  private updateCamera(opts: SceneRenderOpts, map: MapData, dt: number) {
    const sx = this.shakeMag > 0.002 ? (Math.random() - 0.5) * this.shakeMag : 0
    const sy = this.shakeMag > 0.002 ? (Math.random() - 0.5) * this.shakeMag : 0
    this.shakeMag = Math.max(0, this.shakeMag - dt * 1.4)

    if (opts.isTV || !opts.localPose || !opts.snap.self?.alive) {
      const aspect = Math.max(0.7, this.camera.aspect)
      const fovRad = (48 * Math.PI) / 180
      if (Math.abs(this.camera.fov - 48) > 0.2) {
        this.camera.fov = 48
        this.camera.updateProjectionMatrix()
      }
      const spanZ = map.halfD * 2 + 2.0
      const spanX = map.halfW * 2 + 2.0
      const dist = Math.max(spanZ / (2 * Math.tan(fovRad / 2)), spanX / (2 * Math.tan(fovRad / 2) * aspect)) * 1.04
      const tilt = 0.42
      const tSec = opts.now * 0.00022

      let desiredPos = new THREE.Vector3(Math.sin(tSec) * 0.9, dist * Math.cos(tilt), dist * Math.sin(tilt) + 1.2)
      let desiredLook = new THREE.Vector3(0, 0.2, 0.3)

      const nowPerf = performance.now()
      const focusActive = opts.isTV && opts.autoDirector && this.directorFocus && nowPerf < this.directorFocus.until
      if (focusActive && this.directorFocus) {
        const fx = this.directorFocus.x
        const fz = this.directorFocus.z
        desiredPos = new THREE.Vector3(fx * 0.85, Math.min(dist * 0.46, 13.5), fz * 0.85 + 8.0)
        desiredLook = new THREE.Vector3(fx, 0.8, fz)
        if (this.tvSpotCone) {
          this.tvSpotCone.visible = true
          this.tvSpotCone.position.set(fx, 5.5, fz)
          ;(this.tvSpotCone.material as THREE.MeshBasicMaterial).color.setHex(this.directorFocus.color)
        }
      } else if (this.tvSpotCone) {
        this.tvSpotCone.visible = false
      }

      if (!this.tvCamInit) {
        this.tvCamPos.copy(desiredPos)
        this.tvCamLook.copy(desiredLook)
        this.tvCamInit = true
      } else {
        const k = 1 - Math.exp(-dt * 4.5)
        this.tvCamPos.lerp(desiredPos, k)
        this.tvCamLook.lerp(desiredLook, k)
      }

      this.camera.position.set(this.tvCamPos.x + sx, this.tvCamPos.y + sy, this.tvCamPos.z)
      this.camera.lookAt(this.tvCamLook)
      return
    }

    // Dynamic FOV: Sprint widens (65°), Aiming pistol tightens (51°), Walk normal (58°)
    const drawn = !!opts.snap.self?.weaponDrawn
    const targetFov = drawn ? 51 : opts.sprinting ? 65 : 58
    if (Math.abs(this.camera.fov - targetFov) > 0.05) {
      this.camera.fov += (targetFov - this.camera.fov) * Math.min(1, dt * 9)
      this.camera.updateProjectionMatrix()
    }

    const { x, z, yaw, pitch } = opts.localPose
    if (!opts.thirdPerson) {
      const eyeY = 1.48 + (opts.localPose.spd > 0.2 ? Math.sin(opts.now * 0.015) * 0.035 : 0)
      this.camera.position.set(x + sx * 0.4, eyeY + sy * 0.4, z)
      this.camera.lookAt(x + Math.sin(yaw) * Math.cos(pitch) * 6, eyeY + Math.sin(pitch) * 6, z + Math.cos(yaw) * Math.cos(pitch) * 6)
      return
    }

    const anchorY = 1.56
    const desiredDist = drawn ? 2.65 : 3.25
    const backX = -Math.sin(yaw)
    const backZ = -Math.cos(yaw)
    const rightX = Math.cos(yaw)
    const rightZ = -Math.sin(yaw)
    const shoulderOffset = drawn ? 0.42 : 0.34

    let safeDist = desiredDist
    for (let d = 0.5; d <= desiredDist; d += 0.22) {
      const tx = x + backX * d + rightX * shoulderOffset
      const tz = z + backZ * d + rightZ * shoulderOffset
      if (Math.abs(tx) > map.halfW - 0.3 || Math.abs(tz) > map.halfD - 0.3 || !hasLineOfSight(map.boxes, x, z, tx, tz, true, 0.22)) {
        safeDist = Math.max(0.65, d - 0.28)
        break
      }
    }

    const camY = clamp(anchorY + 0.85 - pitch * 1.9, 0.7, 3.35)
    const camX = x + backX * safeDist + rightX * shoulderOffset * (safeDist / desiredDist)
    const camZ = z + backZ * safeDist + rightZ * shoulderOffset * (safeDist / desiredDist)
    this.camera.position.set(camX + sx * 0.5, camY + sy * 0.5, camZ)
    this.camera.lookAt(x + Math.sin(yaw) * 7 + rightX * 0.2, clamp(1.38 + Math.sin(pitch) * 5.2, 0.2, 3.4), z + Math.cos(yaw) * 7 + rightZ * 0.2)
  }

  private project(wx: number, wy: number, wz: number): { x: number; y: number; visible: boolean; dist: number } {
    const w = this.canvas.clientWidth
    const h = this.canvas.clientHeight
    this.tmpVec.set(wx, wy, wz)
    const dist = this.camera.position.distanceTo(this.tmpVec)
    this.tmpVec.project(this.camera)
    const visible = this.tmpVec.z >= -1 && this.tmpVec.z <= 1
    return {
      x: (this.tmpVec.x * 0.5 + 0.5) * w,
      y: (-this.tmpVec.y * 0.5 + 0.5) * h,
      visible,
      dist,
    }
  }

  // Sleek Tactical Floorplan Minimap for navigating large 8-9 room venues (ZERO player leaks!)
  private drawMinimap(opts: SceneRenderOpts, map: MapData, w: number, h: number) {
    if (!opts.localPose) return
    const ctx = this.hud
    const mw = w < 640 ? 116 : 152
    const mh = Math.round(mw * (map.halfD / map.halfW))
    const mx = 14
    const my = w < 640 ? 60 : 66
    const sx = (wx: number) => mx + ((wx + map.halfW) / (map.halfW * 2)) * mw
    const sz = (wz: number) => my + ((wz + map.halfD) / (map.halfD * 2)) * mh

    ctx.save()
    // Glass card backdrop
    ctx.beginPath()
    if (ctx.roundRect) ctx.roundRect(mx - 4, my - 4, mw + 8, mh + 8, 12)
    else ctx.rect(mx - 4, my - 4, mw + 8, mh + 8)
    ctx.fillStyle = 'rgba(9, 14, 28, 0.78)'
    ctx.fill()
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.24)'
    ctx.lineWidth = 1.5
    ctx.stroke()

    // Subtle room zone fills
    for (const z of map.zones) {
      ctx.fillStyle = 'rgba(148, 163, 184, 0.14)'
      ctx.fillRect(sx(z.x - z.w), sz(z.z - z.d), (z.w * 2 / (map.halfW * 2)) * mw, (z.d * 2 / (map.halfD * 2)) * mh)
    }

    // Walls & Glass walls
    for (const b of map.boxes) {
      if (b.kind !== 'wall' && b.kind !== 'glass') continue
      ctx.fillStyle = b.kind === 'glass' ? 'rgba(125, 211, 252, 0.65)' : 'rgba(226, 232, 240, 0.72)'
      const bx = sx(b.x - b.w)
      const bz = sz(b.z - b.d)
      const bw = Math.max(1.5, (b.w * 2 / (map.halfW * 2)) * mw)
      const bd = Math.max(1.5, (b.d * 2 / (map.halfD * 2)) * mh)
      ctx.fillRect(bx, bz, bw, bd)
    }

    // Untaken loot dots + pulsing gold Spotlight Jackpot star!
    const taken = new Set(opts.snap.takenLoot ?? [])
    const hotId = opts.snap.hotLootId ?? -1
    for (const item of map.loot) {
      if (taken.has(item.id)) continue
      const lx = sx(item.x)
      const lz = sz(item.z)
      if (item.id === hotId) {
        const pulse = 3.2 + Math.sin(opts.now * 0.01) * 1.2
        ctx.beginPath()
        ctx.arc(lx, lz, pulse, 0, Math.PI * 2)
        ctx.fillStyle = '#fde047'
        ctx.fill()
      } else {
        ctx.fillStyle = item.points === 3 ? 'rgba(251, 191, 36, 0.85)' : 'rgba(74, 222, 128, 0.62)'
        ctx.fillRect(lx - 1.3, lz - 1.3, 2.6, 2.6)
      }
    }

    // Sound ripples on radar (gunshots, whistles, NPC mis-kill alarms ONLY!)
    for (const ev of opts.snap.events ?? []) {
      if (ev.type !== 'shoot' && ev.type !== 'kill' && ev.type !== 'npc_kill' && ev.type !== 'whistle') continue
      const age = opts.now - ev.at
      if (age < 0 || age > 2200) continue
      const t = age / 2200
      ctx.beginPath()
      ctx.arc(sx(ev.x), sz(ev.z), 3 + t * 14, 0, Math.PI * 2)
      ctx.strokeStyle = ev.type === 'whistle' ? `rgba(250, 204, 21, ${1 - t})` : `rgba(255, 77, 109, ${1 - t})`
      ctx.lineWidth = 1.6
      ctx.stroke()
    }

    // Player view cone + cyan dot
    const px = sx(opts.localPose.x)
    const pz = sz(opts.localPose.z)
    const yaw = opts.localPose.yaw
    ctx.beginPath()
    ctx.moveTo(px, pz)
    const coneLen = 14
    const a1 = Math.atan2(Math.cos(yaw - 0.45), Math.sin(yaw - 0.45))
    const a2 = Math.atan2(Math.cos(yaw + 0.45), Math.sin(yaw + 0.45))
    ctx.lineTo(px + Math.sin(yaw - 0.48) * coneLen, pz + Math.cos(yaw - 0.48) * coneLen)
    ctx.lineTo(px + Math.sin(yaw + 0.48) * coneLen, pz + Math.cos(yaw + 0.48) * coneLen)
    ctx.closePath()
    ctx.fillStyle = 'rgba(56, 189, 248, 0.28)'
    ctx.fill()
    void a1
    void a2

    ctx.beginPath()
    ctx.arc(px, pz, 3.6, 0, Math.PI * 2)
    ctx.fillStyle = '#38bdf8'
    ctx.fill()
    ctx.strokeStyle = '#ffffff'
    ctx.lineWidth = 1.4
    ctx.stroke()
    ctx.restore()
    void h
  }

  private drawNamePill(
    x: number,
    y: number,
    text: string,
    borderColor: string,
    isBot: boolean,
    badge?: { text: string; bg: string; fg: string }
  ) {
    const ctx = this.hud
    const label = isBot ? `🤖 ${text}` : text
    ctx.font = '800 12.5px "PingFang HK", system-ui, sans-serif'
    const tw = ctx.measureText(label).width
    const pw = tw + 18
    const ph = 23
    const rx = x - pw / 2
    const ry = y - ph - 7

    ctx.beginPath()
    ctx.moveTo(x - 4.5, ry + ph)
    ctx.lineTo(x + 4.5, ry + ph)
    ctx.lineTo(x, ry + ph + 5.5)
    ctx.closePath()
    ctx.fillStyle = borderColor
    ctx.fill()

    ctx.beginPath()
    if (ctx.roundRect) ctx.roundRect(rx, ry, pw, ph, 11.5)
    else ctx.rect(rx, ry, pw, ph)
    ctx.fillStyle = 'rgba(10, 15, 29, 0.88)'
    ctx.fill()
    ctx.lineWidth = 2.2
    ctx.strokeStyle = borderColor
    ctx.stroke()

    ctx.beginPath()
    ctx.arc(rx + 9.5, ry + ph / 2, 3.4, 0, Math.PI * 2)
    ctx.fillStyle = borderColor
    ctx.fill()

    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = '#ffffff'
    ctx.fillText(label, rx + 17, ry + ph / 2 + 0.5)

    if (badge) {
      ctx.font = '900 10.5px "PingFang HK", system-ui, sans-serif'
      const bw = ctx.measureText(badge.text).width + 12
      const bh = 19
      const bx = x - bw / 2
      const by = ry - bh - 3
      ctx.beginPath()
      if (ctx.roundRect) ctx.roundRect(bx, by, bw, bh, 9.5)
      else ctx.rect(bx, by, bw, bh)
      ctx.fillStyle = badge.bg
      ctx.fill()
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillStyle = badge.fg
      ctx.fillText(badge.text, x, by + bh / 2 + 0.5)
    }
  }

  private drawOverlay(opts: SceneRenderOpts, map: MapData) {
    const ctx = this.hud
    const w = this.canvas.clientWidth
    const h = this.canvas.clientHeight
    ctx.clearRect(0, 0, w, h)

    const actors = opts.snap.actors ?? []
    const events = opts.snap.events ?? []
    const nowPerf = performance.now()

    for (let i = this.floatTexts.length - 1; i >= 0; i--) {
      const ft = this.floatTexts[i]
      const age = nowPerf - ft.born
      if (age >= ft.dur) {
        this.floatTexts.splice(i, 1)
        continue
      }
      const t = age / ft.dur
      const p = this.project(ft.x, ft.y + t * 0.9, ft.z)
      if (!p.visible) continue
      ctx.save()
      ctx.globalAlpha = 1 - t * t
      ctx.font = '900 16px "PingFang HK", system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.lineWidth = 4
      ctx.strokeStyle = 'rgba(10, 14, 26, 0.85)'
      ctx.strokeText(ft.text, p.x, p.y)
      ctx.fillStyle = ft.color
      ctx.fillText(ft.text, p.x, p.y)
      ctx.restore()
    }

    if (opts.isTV || !opts.snap.self?.alive) {
      ctx.font = '800 11.5px "PingFang HK", system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      for (const z of map.zones) {
        const p = this.project(z.x, 0.12, z.z)
        if (!p.visible) continue
        ctx.fillStyle = 'rgba(255,255,255,0.5)'
        ctx.strokeStyle = 'rgba(10,14,26,0.6)'
        ctx.lineWidth = 3
        ctx.strokeText(z.name, p.x, p.y)
        ctx.fillText(z.name, p.x, p.y)
      }

      const hotId = opts.snap.hotLootId ?? -1
      if (hotId >= 0 && map.loot[hotId] && !(opts.snap.takenLoot ?? []).includes(hotId)) {
        const hi = map.loot[hotId]
        const p = this.project(hi.x, hi.y + 1.25, hi.z)
        if (p.visible) {
          ctx.font = '900 11.5px "PingFang HK", system-ui, sans-serif'
          const txt = `🔥 焦點大獎 +${hi.points + 1}`
          const tw = ctx.measureText(txt).width + 14
          ctx.beginPath()
          if (ctx.roundRect) ctx.roundRect(p.x - tw / 2, p.y - 11, tw, 21, 10.5)
          else ctx.rect(p.x - tw / 2, p.y - 11, tw, 21)
          ctx.fillStyle = 'rgba(180, 83, 9, 0.92)'
          ctx.fill()
          ctx.strokeStyle = '#fde047'
          ctx.lineWidth = 1.6
          ctx.stroke()
          ctx.fillStyle = '#fef08a'
          ctx.fillText(txt, p.x, p.y - 0.5)
        }
      }

      for (const ev of events) {
        const age = opts.now - ev.at
        if (age < 0 || age > 1600) continue
        const t = age / 1600
        const p = this.project(ev.x, 0.9, ev.z)
        if (!p.visible) continue
        const ringColor =
          ev.type === 'steal'
            ? `rgba(74, 222, 128, ${1 - t})`
            : ev.type === 'whistle'
              ? `rgba(250, 204, 21, ${1 - t})`
              : ev.type === 'elim' || ev.type === 'kill'
                ? `rgba(255, 70, 100, ${1 - t})`
                : `rgba(255, 160, 80, ${1 - t})`
        ctx.strokeStyle = ringColor
        ctx.lineWidth = 2.8
        ctx.beginPath()
        ctx.arc(p.x, p.y, 12 + t * 48, 0, Math.PI * 2)
        ctx.stroke()
      }

      const dangerSet = new Set(opts.snap.dangerIds ?? [])
      const elimSec = Math.max(0, Math.ceil((opts.snap.nextElimAt - opts.snap.now) / 1000))

      if (opts.isTV && opts.showTVNames) {
        for (const a of actors) {
          if (!a.name) continue
          const rig = this.rigs.get(a.i)
          const rx = rig ? rig.x : a.x
          const rz = rig ? rig.z : a.z
          const head = this.project(rx, a.alive ? 2.02 : 0.72, rz)
          if (!head.visible) continue
          if (a.alive) {
            let badge: { text: string; bg: string; fg: string } | undefined
            if (a.penalty) badge = { text: '❌ 誤殺禁武!', bg: '#dc2626', fg: '#ffffff' }
            else if (a.weapon === 1) badge = { text: '🔫 拔槍!', bg: '#ea580c', fg: '#fff7ed' }
            else if (a.weapon === 2) badge = { text: '🔪 出刀!', bg: '#e11d48', fg: '#ffffff' }
            else if (a.action === 2) badge = { text: '🎵 口哨!', bg: '#ca8a04', fg: '#fef9c3' }
            else if (opts.showTVDanger && a.pid && dangerSet.has(a.pid) && elimSec <= 25) {
              badge = { text: '⚠️ 墊底危險', bg: 'rgba(185, 28, 28, 0.92)', fg: '#fecaca' }
            }
            this.drawNamePill(head.x, head.y, a.name, a.color || '#ffffff', !!a.bot, badge)
          } else if (opts.now - a.deathAt < 7000) {
            ctx.font = '800 12px "PingFang HK", system-ui, sans-serif'
            ctx.textAlign = 'center'
            ctx.fillStyle = 'rgba(255, 120, 140, 0.92)'
            ctx.fillText(`💀 ${a.name}`, head.x, head.y)
          }
        }
      }
      return
    }

    // Phone Player Overlay: Tactical Floorplan Minimap!
    this.drawMinimap(opts, map, w, h)

    if (opts.nearLootId >= 0) {
      const item = map.loot[opts.nearLootId]
      if (item) {
        const isHot = opts.nearLootId === opts.snap.hotLootId
        const pts = item.points + (isHot ? 1 : 0)
        const p = this.project(item.x, item.y + 0.56, item.z)
        if (p.visible) {
          ctx.font = '800 13px "PingFang HK", system-ui, sans-serif'
          const label = isHot ? `🔥 ${item.label} (+${pts} 焦點)` : `${item.label} (+${pts})`
          const tw = ctx.measureText(label).width
          ctx.beginPath()
          if (ctx.roundRect) ctx.roundRect(p.x - tw / 2 - 12, p.y - 15, tw + 24, 27, 13.5)
          else ctx.rect(p.x - tw / 2 - 12, p.y - 15, tw + 24, 27)
          ctx.fillStyle = isHot ? 'rgba(120, 53, 15, 0.92)' : 'rgba(10, 32, 22, 0.9)'
          ctx.fill()
          ctx.lineWidth = 2.2
          ctx.strokeStyle = isHot || item.points === 3 ? '#fde047' : '#4ade80'
          ctx.stroke()
          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'
          ctx.fillStyle = isHot || item.points === 3 ? '#fef08a' : '#86efac'
          ctx.fillText(label, p.x, p.y - 1.5)
        }
      }
    }

    for (const a of actors) {
      if (!a.alive || a.i === opts.snap.mySlot) continue
      const rig = this.rigs.get(a.i)
      const rx = rig ? rig.x : a.x
      const rz = rig ? rig.z : a.z
      const d = opts.localPose ? dist2(opts.localPose.x, opts.localPose.z, rx, rz) : 0

      if (a.penalty && d < 18) {
        const p = this.project(rx, 2.15, rz)
        if (p.visible) {
          ctx.font = '900 13px "PingFang HK", system-ui, sans-serif'
          const txt = '⚠️ 誤殺曝光!'
          const tw = ctx.measureText(txt).width + 14
          ctx.beginPath()
          if (ctx.roundRect) ctx.roundRect(p.x - tw / 2, p.y - 12, tw, 24, 12)
          else ctx.rect(p.x - tw / 2, p.y - 12, tw, 24)
          ctx.fillStyle = 'rgba(220, 38, 38, 0.94)'
          ctx.fill()
          ctx.fillStyle = '#ffffff'
          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'
          ctx.fillText(txt, p.x, p.y)
        }
      } else if (a.action === 2 && d <= RULES.WHISTLE_SOUND_RANGE) {
        const p = this.project(rx, 2.05, rz)
        if (p.visible) {
          ctx.font = '900 22px system-ui'
          ctx.textAlign = 'center'
          ctx.fillStyle = '#fde047'
          ctx.fillText('♪', p.x, p.y)
        }
      }
    }

    const cx = w / 2
    const cy = h / 2
    const drawn = !!opts.snap.self?.weaponDrawn
    const locked = drawn ? opts.aimTargetSlot >= 0 : opts.stabTargetSlot >= 0

    if (drawn || locked) {
      const col = locked ? '#ff4d6d' : '#fde047'
      ctx.strokeStyle = col
      ctx.lineWidth = 2.5
      ctx.beginPath()
      ctx.arc(cx, cy, drawn ? 14 : 10, 0, Math.PI * 2)
      ctx.stroke()
      if (drawn) {
        ctx.beginPath()
        ctx.moveTo(cx - 21, cy)
        ctx.lineTo(cx - 8, cy)
        ctx.moveTo(cx + 8, cy)
        ctx.lineTo(cx + 21, cy)
        ctx.moveTo(cx, cy - 21)
        ctx.lineTo(cx, cy - 8)
        ctx.moveTo(cx, cy + 8)
        ctx.lineTo(cx, cy + 21)
        ctx.stroke()
      }
    } else {
      ctx.fillStyle = 'rgba(255,255,255,0.72)'
      ctx.beginPath()
      ctx.arc(cx, cy, 2.8, 0, Math.PI * 2)
      ctx.fill()
    }

    if (nowPerf < this.hitmarkerUntil) {
      const alpha = (this.hitmarkerUntil - nowPerf) / 420
      ctx.save()
      ctx.globalAlpha = alpha
      ctx.strokeStyle = this.hitmarkerKind === 'kill' ? '#ff4d6d' : '#f59e0b'
      ctx.lineWidth = 3.2
      const s = 13
      ctx.beginPath()
      ctx.moveTo(cx - s, cy - s)
      ctx.lineTo(cx - 4, cy - 4)
      ctx.moveTo(cx + s, cy - s)
      ctx.lineTo(cx + 4, cy - 4)
      ctx.moveTo(cx - s, cy + s)
      ctx.lineTo(cx - 4, cy + 4)
      ctx.moveTo(cx + s, cy + s)
      ctx.lineTo(cx + 4, cy + 4)
      ctx.stroke()
      ctx.restore()
    }
  }

  private animateWorld(nowSec: number, dt: number) {
    if (this.fireLight) {
      this.fireLight.intensity = 2.8 + Math.sin(nowSec * 14) * 0.45 + Math.cos(nowSec * 23) * 0.25
    }
    for (let i = 0; i < this.flames.length; i++) {
      const f = this.flames[i]
      f.scale.y = 0.8 + Math.sin(nowSec * 16 + i * 2.1) * 0.3
      f.scale.x = 0.88 + Math.cos(nowSec * 13 + i) * 0.14
    }
    if (this.treeLights.length > 0) {
      this.treeLights[0].rotation.y = nowSec * 1.4
      for (let i = 1; i < this.treeLights.length; i++) {
        this.treeLights[i].scale.setScalar(0.85 + Math.sin(nowSec * 5 + i * 1.3) * 0.28)
      }
    }
    for (let i = 0; i < this.blinkLeds.length; i++) {
      this.blinkLeds[i].visible = Math.sin(nowSec * 6 + i * 2.4) > -0.35
    }
    if (this.snowPoints) {
      const pos = this.snowPoints.geometry.getAttribute('position') as THREE.BufferAttribute
      for (let i = 0; i < pos.count; i++) {
        let y = pos.getY(i) - dt * 0.95
        const x = pos.getX(i) + Math.sin(nowSec + i) * dt * 0.22
        if (y < 0.1) y = 8.0
        pos.setXY(i, x, y)
      }
      pos.needsUpdate = true
    }
  }

  // Live cinematic orbiting 3D diorama background for the Home Screen!
  renderPreview(map: MapData, nowMs: number, dt: number) {
    this.loadMap(map, true)
    const nowSec = nowMs * 0.001
    this.animateWorld(nowSec, dt)
    const ang = nowSec * 0.14
    const rad = Math.max(map.halfW, map.halfD) * 1.25
    this.camera.fov = 46
    this.camera.updateProjectionMatrix()
    this.camera.position.set(Math.sin(ang) * rad, rad * 0.72, Math.cos(ang) * rad)
    this.camera.lookAt(0, 0.8, 0)
    this.renderer.render(this.scene, this.camera)
  }

  render(opts: SceneRenderOpts, map: MapData, dt: number) {
    this.loadMap(map, opts.isTV)
    this.ingestEvents(opts.snap.events, opts.isTV)
    this.updateParticles(dt)

    const taken = new Set(opts.snap.takenLoot ?? [])
    const hotId = opts.snap.hotLootId ?? -1
    const nowSec = opts.now * 0.001

    // Grounded realistic loot! Regular items sit solidly on tables/counters; ONLY the active Spotlight Jackpot shimmers!
    let hotActive = false
    for (const [id, lm] of this.lootMeshes.entries()) {
      const isTaken = taken.has(id)
      lm.group.visible = !isTaken
      if (!isTaken) {
        const isNear = id === opts.nearLootId
        const isHot = id === hotId
        lm.group.position.y = isHot ? lm.baseY + Math.sin(nowSec * 3.2) * 0.06 : lm.baseY
        lm.group.rotation.y = isHot ? nowSec * 1.6 : lm.baseRotY
        lm.ring.scale.setScalar(isHot ? 1.55 + Math.sin(nowSec * 6) * 0.16 : isNear ? 1.42 + Math.sin(nowSec * 7) * 0.12 : 0.85)
        const rMat = lm.ring.material as THREE.MeshBasicMaterial
        rMat.color.setHex(isHot || lm.points === 3 ? 0xfde047 : 0x4ade80)
        rMat.opacity = isHot || isNear ? 0.95 : 0.28

        if (isHot && this.hotBeam) {
          this.hotBeam.visible = true
          this.hotBeam.position.set(lm.group.position.x, lm.baseY - 0.12, lm.group.position.z)
          this.hotBeam.rotation.y = nowSec * 1.4
          hotActive = true
        }
      }
    }
    if (!hotActive && this.hotBeam) this.hotBeam.visible = false

    this.animateWorld(nowSec, dt)
    this.syncActors(opts.snap.actors ?? [], dt, nowSec, opts.snap.mySlot, opts.isTV, opts.thirdPerson, opts.localPose)
    this.updateCamera(opts, map, dt)
    this.renderer.render(this.scene, this.camera)
    this.drawOverlay(opts, map)
  }

  dispose() {
    this.resizeObs.disconnect()
    this.renderer.dispose()
  }
}
