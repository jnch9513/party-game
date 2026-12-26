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
  // Smooth interpolation state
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
  private isTVMode = false
  private rigs = new Map<number, CharacterRig>()
  private lootMeshes = new Map<number, LootMesh>()
  private fireLight: THREE.PointLight | null = null
  private flames: THREE.Mesh[] = []
  private treeLights: THREE.Mesh[] = []
  private blinkLeds: THREE.Mesh[] = []
  private snowPoints: THREE.Points | null = null

  // Spotlight Jackpot Beam (shared single mesh moved to hotLootId)
  private hotBeam: THREE.Group | null = null
  // TV Dramatic Spotlight Cone
  private tvSpotCone: THREE.Mesh | null = null
  private directorFocus: DirectorFocus | null = null
  private tvCamPos = new THREE.Vector3(0, 18, 12)
  private tvCamLook = new THREE.Vector3(0, 0, 0)
  private tvCamInit = false

  // Juice: particles, tracers, floating text, muzzle light, shake, hitmarker
  private particles: Particle[] = []
  private tracers: Tracer[] = []
  private floatTexts: FloatingText[] = []
  private muzzleLight: THREE.PointLight
  private muzzleLightLife = 0
  private shakeMag = 0
  private hitmarkerUntil = 0
  private hitmarkerKind: 'kill' | 'bad' = 'kill'
  private processedFxEventId = 0

  // Shared geometries & materials for silky 60fps on iPhone Safari
  private geoHead = new THREE.SphereGeometry(0.245, 16, 14)
  private geoTorso = new THREE.CapsuleGeometry(0.23, 0.36, 6, 14)
  private geoLimb = new THREE.CapsuleGeometry(0.078, 0.28, 4, 10)
  private geoShoe = new THREE.BoxGeometry(0.14, 0.08, 0.22)
  private geoHand = new THREE.SphereGeometry(0.068, 8, 8)
  private geoEye = new THREE.SphereGeometry(0.032, 8, 8)
  private geoEyeGlint = new THREE.SphereGeometry(0.012, 6, 6)
  private geoBlush = new THREE.SphereGeometry(0.036, 8, 6)
  private geoShadow = new THREE.CircleGeometry(0.38, 18)
  private geoPenaltyRing = new THREE.RingGeometry(0.42, 0.56, 24)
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
    this.camera = new THREE.PerspectiveCamera(58, 16 / 9, 0.15, 120)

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
      const mat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: isDust ? 0.55 : 0.95,
      })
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

    // Muzzle flash light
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
        if (isTV) {
          this.spawnFloat(ev.x, 1.85, ev.z, ev.hot ? `🔥 +${ev.points}!` : `+${ev.points}`, ev.hot ? '#fde047' : '#86efac', 1500)
          if (ev.hot) {
            this.directorFocus = { x: ev.x, z: ev.z, until: performance.now() + 2100, color: 0xfde047 }
          }
        } else {
          this.spawnFloat(ev.x, 1.25, ev.z, ev.hot ? `🔥 +${ev.points}` : `+${ev.points}`, ev.hot ? '#fde047' : '#86efac', 1100)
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
          this.directorFocus = { x: hx, z: hz, until: performance.now() + 2600, color: 0xff4d6d }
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
          this.directorFocus = { x: ev.x, z: ev.z, until: performance.now() + 2200, color: 0xff5470 }
          this.triggerShake(0.18)
        }
      } else if (ev.type === 'stab') {
        this.spawnParticles(ev.x, 1.05, ev.z, 6, 0xe2e8f0, 2.0)
      } else if (ev.type === 'elim') {
        this.spawnParticles(ev.x, 1.1, ev.z, 26, 0xff4d6d, 4.6)
        this.spawnParticles(ev.x, 1.4, ev.z, 12, 0xfde047, 3.4)
        if (isTV) {
          this.spawnFloat(ev.x, 2.2, ev.z, `⏰ 最低分出局！`, '#ff5470', 2800)
          this.directorFocus = { x: ev.x, z: ev.z, until: performance.now() + 2900, color: 0xff4d6d }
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
    this.isTVMode = isTV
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
        ? new THREE.FogExp2(0x101827, 0.032)
        : map.id === 'christmas' && !isTV
          ? new THREE.FogExp2(0x1a1728, 0.015)
          : null

    // Rich three-point lighting tailored to each map's mood
    const hemi = new THREE.HemisphereLight(
      map.id === 'christmas' ? 0xffe8c7 : map.id === 'gas' ? 0x8fb4e8 : 0xf4f8ff,
      map.id === 'christmas' ? 0x523124 : map.id === 'gas' ? 0x1e293b : 0x475569,
      map.id === 'gas' ? 0.9 : 1.08
    )
    this.mapGroup.add(hemi)

    const sun = new THREE.DirectionalLight(
      map.id === 'christmas' ? 0xffe0b2 : map.id === 'gas' ? 0xc7d9ff : 0xffffff,
      map.id === 'gas' ? 0.95 : 1.22
    )
    sun.position.set(14, 24, 11)
    sun.castShadow = true
    sun.shadow.mapSize.set(1024, 1024)
    sun.shadow.camera.left = -map.halfW - 4
    sun.shadow.camera.right = map.halfW + 4
    sun.shadow.camera.top = map.halfD + 4
    sun.shadow.camera.bottom = -map.halfD - 4
    sun.shadow.camera.near = 2
    sun.shadow.camera.far = 56
    sun.shadow.bias = -0.0009
    this.mapGroup.add(sun)

    // Subtle cool rim fill light from opposite side for Pixar-like clay depth
    const rim = new THREE.DirectionalLight(map.id === 'christmas' ? 0x93c5fd : 0xfde68a, 0.34)
    rim.position.set(-14, 12, -12)
    this.mapGroup.add(rim)

    // Textured floor base
    const floorTex =
      map.id === 'christmas'
        ? getWoodFloorTexture(Math.round(map.halfW * 0.75), Math.round(map.halfD * 0.75))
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

    // Outer snow/ground skirt around building so TV broadcast looks like a charming diorama island!
    const surroundMat = new THREE.MeshStandardMaterial({
      color: map.id === 'christmas' ? 0xdbeafe : map.id === 'gas' ? 0x1e293b : 0x263147,
      roughness: 0.95,
    })
    const surround = new THREE.Mesh(new THREE.PlaneGeometry(map.halfW * 4.5, map.halfD * 4.5), surroundMat)
    surround.rotation.x = -Math.PI / 2
    surround.position.y = -0.06
    this.mapGroup.add(surround)

    // Room zone carpets / woven festive rugs / store tiles
    for (const z of map.zones) {
      const isAsphaltZone = map.id === 'gas' && z.name === '油站前庭'
      const rugMat = isAsphaltZone
        ? new THREE.MeshStandardMaterial({ map: getAsphaltTexture(6, 3), roughness: 0.9 })
        : new THREE.MeshStandardMaterial({
            map: getRugTexture(z.floorColor, map.id === 'christmas'),
            roughness: 0.92,
          })
      const zMesh = new THREE.Mesh(new THREE.PlaneGeometry(z.w * 2, z.d * 2), rugMat)
      zMesh.rotation.x = -Math.PI / 2
      zMesh.position.set(z.x, 0.008, z.z)
      zMesh.receiveShadow = true
      this.mapGroup.add(zMesh)
    }

    // Gas Station road markings
    if (map.id === 'gas') {
      const stripeMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.75 })
      for (let sx = -map.halfW + 3; sx < map.halfW - 2; sx += 3.2) {
        const dash = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.16), stripeMat)
        dash.rotation.x = -Math.PI / 2
        dash.position.set(sx, 0.015, map.halfD - 1.3)
        this.mapGroup.add(dash)
      }
    }

    // Textured wainscoted walls (lower cutaway height on TV so every room is crystal clear)
    const wallH = isTV ? 1.4 : 3.1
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

    // Festive wall wreaths & warm fairy lights along north perimeter on Christmas map
    if (map.id === 'christmas') {
      for (const wx of [-map.halfW * 0.6, 0, map.halfW * 0.6]) {
        this.buildWreath(wx, isTV ? 0.92 : 1.95, -map.halfD + 0.04)
      }
      // Subtle falling snow particle field
      this.buildSnowfall(map.halfW, map.halfD)
    }

    // Interior walls & rich handcrafted 3D furniture/props
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0xbae6fd,
      transparent: true,
      opacity: 0.28,
      roughness: 0.12,
      metalness: 0.18,
    })
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x263142, roughness: 0.45, metalness: 0.3 })

    for (const b of map.boxes) {
      if (b.kind === 'wall') {
        const h = isTV ? 1.42 : b.h
        const m = new THREE.Mesh(new THREE.BoxGeometry(b.w * 2, h, b.d * 2), wallMat)
        m.position.set(b.x, h / 2, b.z)
        m.castShadow = true
        m.receiveShadow = true
        this.mapGroup.add(m)
        const cap = new THREE.Mesh(new THREE.BoxGeometry(b.w * 2 + 0.06, 0.1, b.d * 2 + 0.06), trimMat)
        cap.position.set(b.x, h + 0.04, b.z)
        this.mapGroup.add(cap)
      } else if (b.kind === 'glass') {
        const h = isTV ? 1.35 : b.h
        const pane = new THREE.Mesh(new THREE.BoxGeometry(b.w * 2, h, b.d * 2), glassMat)
        pane.position.set(b.x, h / 2, b.z)
        this.mapGroup.add(pane)
        const topFrame = new THREE.Mesh(new THREE.BoxGeometry(b.w * 2 + 0.04, 0.1, b.d * 2 + 0.04), frameMat)
        topFrame.position.set(b.x, h, b.z)
        this.mapGroup.add(topFrame)
        const botFrame = new THREE.Mesh(new THREE.BoxGeometry(b.w * 2 + 0.04, 0.18, b.d * 2 + 0.04), frameMat)
        botFrame.position.set(b.x, 0.09, b.z)
        this.mapGroup.add(botFrame)
      } else if (b.kind === 'tree') {
        this.buildChristmasTree(b.x, b.z)
      } else if (b.kind === 'fireplace') {
        this.buildFireplace(b.x, b.z, b.w * 2, b.d * 2)
      } else if (b.kind === 'pump') {
        this.buildGasPump(b.x, b.z)
      } else if (b.kind === 'van') {
        this.buildVan(b.x, b.z)
      } else if (b.kind === 'desk') {
        this.buildDesk(b.x, b.z, b.w * 2, b.d * 2, b.h, b.color ?? 0xc4a484)
      } else if (b.kind === 'table') {
        this.buildTable(b.x, b.z, b.w * 2, b.d * 2, b.h, b.color ?? 0xc4a484, map.id === 'christmas')
      } else if (b.kind === 'counter') {
        this.buildCounter(b.x, b.z, b.w * 2, b.d * 2, b.h, b.color ?? 0x475569, map.id)
      } else if (b.kind === 'sofa') {
        this.buildSofa(b.x, b.z, b.w * 2, b.d * 2, b.color ?? 0x475569)
      } else if (b.kind === 'rack') {
        this.buildRack(b.x, b.z, b.w * 2, b.d * 2, b.h, b.color ?? 0x263142)
      } else if (b.kind === 'shelf') {
        this.buildShelf(b.x, b.z, b.w * 2, b.d * 2, b.h, b.color ?? 0xe2e8f0, map.id === 'gas')
      } else if (b.kind === 'pillar') {
        this.buildPillar(b.x, b.z, b.w * 2, isTV ? 1.65 : b.h, b.color ?? 0xe2e8f0, map.id === 'christmas')
      }
    }

    // Build iconic, recognizable 3D loot items
    for (const item of map.loot) {
      this.buildLootItem(item)
    }

    // Spotlight Jackpot vertical golden beam
    const beamGroup = new THREE.Group()
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0xfde047,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
    const beamCone = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.55, 4.4, 16, 1, true), beamMat)
    beamCone.position.y = 2.2
    beamGroup.add(beamCone)
    const halo = new THREE.Mesh(
      new THREE.RingGeometry(0.42, 0.56, 24),
      new THREE.MeshBasicMaterial({ color: 0xfef08a, side: THREE.DoubleSide, transparent: true, opacity: 0.88 })
    )
    halo.rotation.x = -Math.PI / 2
    halo.position.y = 0.04
    beamGroup.add(halo)
    beamGroup.visible = false
    this.lootGroup.add(beamGroup)
    this.hotBeam = beamGroup

    // TV Dramatic Spotlight Cone (lights up kills & eliminations!)
    if (isTV) {
      const spotGeo = new THREE.ConeGeometry(2.4, 9.5, 24, 1, true)
      const spotMat = new THREE.MeshBasicMaterial({
        color: 0xff4d6d,
        transparent: true,
        opacity: 0.18,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
      const cone = new THREE.Mesh(spotGeo, spotMat)
      cone.position.y = 4.75
      cone.visible = false
      this.fxGroup.add(cone)
      this.tvSpotCone = cone
    }
  }

  private buildSnowfall(halfW: number, halfD: number) {
    const count = 180
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * (halfW * 2.8)
      positions[i * 3 + 1] = Math.random() * 7 + 0.5
      positions[i * 3 + 2] = (Math.random() - 0.5) * (halfD * 2.8)
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const mat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.14,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    })
    const pts = new THREE.Points(geo, mat)
    this.mapGroup.add(pts)
    this.snowPoints = pts
  }

  private buildWreath(x: number, y: number, z: number) {
    const g = new THREE.Group()
    g.position.set(x, y, z)
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.32, 0.09, 8, 16),
      new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.85 })
    )
    g.add(ring)
    const bow = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.14, 0.08),
      new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.5 })
    )
    bow.position.set(0, -0.32, 0.06)
    g.add(bow)
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2
      const berry = new THREE.Mesh(
        new THREE.SphereGeometry(0.04, 6, 6),
        new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xfde047 : 0xef4444 })
      )
      berry.position.set(Math.cos(a) * 0.32, Math.sin(a) * 0.32, 0.08)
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
      const ribbon = new THREE.Mesh(
        new THREE.TorusGeometry(size * 0.45, 0.04, 6, 14),
        new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.45 })
      )
      ribbon.rotation.x = Math.PI / 2
      ribbon.position.y = h * 0.72
      g.add(ribbon)
    }
    this.mapGroup.add(g)
  }

  private buildTable(x: number, z: number, w: number, d: number, h: number, color: number, festive: boolean) {
    const g = new THREE.Group()
    const topMat = new THREE.MeshStandardMaterial({ color, roughness: 0.58 })
    const top = new THREE.Mesh(new THREE.BoxGeometry(w, 0.11, d), topMat)
    top.position.set(x, h - 0.055, z)
    top.castShadow = true
    top.receiveShadow = true
    g.add(top)

    // Beveled wood apron beneath tabletop
    const apron = new THREE.Mesh(
      new THREE.BoxGeometry(w - 0.16, 0.09, d - 0.16),
      new THREE.MeshStandardMaterial({ color: 0x3b2618, roughness: 0.7 })
    )
    apron.position.set(x, h - 0.14, z)
    g.add(apron)

    // Festive red-gold table runner + glowing dinner candles on wide banquet tables
    if (festive && w > 2.2) {
      const runner = new THREE.Mesh(
        new THREE.BoxGeometry(w * 0.88, 0.015, d * 0.34),
        new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.55 })
      )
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

    // Tucked-in decorative chairs along long tables (inside footprint so collision stays clean!)
    if (w >= 2.2) {
      const chairMat = new THREE.MeshStandardMaterial({ color: festive ? 0x7f1d1d : 0x475569, roughness: 0.75 })
      for (const cx of [-w * 0.28, w * 0.28]) {
        for (const sz of [-1, 1]) {
          const seat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.07, 0.38), chairMat)
          seat.position.set(x + cx, 0.44, z + sz * (d / 2 - 0.05))
          g.add(seat)
          const back = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.46, 0.07), chairMat)
          back.position.set(x + cx, 0.68, z + sz * (d / 2 + 0.12))
          g.add(back)
        }
      }
    }

    this.mapGroup.add(g)
  }

  private buildDesk(x: number, z: number, w: number, d: number, h: number, color: number) {
    this.buildTable(x, z, w, d, h, color, false)
    // Add realistic office monitor + desk lamp so desks immediately read as workspaces
    const g = new THREE.Group()
    g.position.set(x, h, z)
    const stand = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.16, 0.1),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.4, roughness: 0.4 })
    )
    stand.position.set(0, 0.08, -d * 0.25)
    g.add(stand)
    const monitor = new THREE.Mesh(
      new THREE.BoxGeometry(0.58, 0.36, 0.04),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4 })
    )
    monitor.position.set(0, 0.32, -d * 0.25)
    g.add(monitor)
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.52, 0.3),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    )
    screen.position.set(0, 0.32, -d * 0.25 + 0.025)
    g.add(screen)
    // Keyboard
    const kb = new THREE.Mesh(
      new THREE.BoxGeometry(0.36, 0.02, 0.13),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.6 })
    )
    kb.position.set(0, 0.015, -d * 0.02)
    g.add(kb)
    this.mapGroup.add(g)
  }

  private buildCounter(x: number, z: number, w: number, d: number, h: number, color: number, mapId: string) {
    const g = new THREE.Group()
    g.position.set(x, 0, z)
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(w, h - 0.1, d),
      new THREE.MeshStandardMaterial({ color, roughness: 0.72 })
    )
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

    // Decorative neon/warm strip along bar front
    const strip = new THREE.Mesh(
      new THREE.BoxGeometry(w * 0.9, 0.05, d + 0.04),
      new THREE.MeshBasicMaterial({ color: mapId === 'christmas' ? 0xfbbf24 : mapId === 'gas' ? 0x38bdf8 : 0x94a3b8 })
    )
    strip.position.y = h - 0.18
    g.add(strip)

    // Register or espresso machine detail
    const box = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.3, 0.34),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.5, roughness: 0.35 })
    )
    box.position.set(-w * 0.32, h + 0.15, 0)
    g.add(box)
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

    // Plush seat cushion
    const cushion = new THREE.Mesh(new THREE.BoxGeometry(w * 0.9, 0.16, d * 0.86), cushionMat)
    cushion.position.y = 0.38
    g.add(cushion)

    const wide = w >= d
    const back = new THREE.Mesh(new THREE.BoxGeometry(wide ? w : 0.28, 0.46, wide ? 0.28 : d), mat)
    back.position.set(wide ? 0 : -w / 2 + 0.14, 0.56, wide ? -d / 2 + 0.14 : 0)
    back.castShadow = true
    g.add(back)

    // Side armrests
    for (const s of [-1, 1]) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(wide ? 0.2 : w * 0.85, 0.34, wide ? d * 0.9 : 0.2), mat)
      arm.position.set(wide ? s * (w / 2 - 0.1) : 0, 0.45, wide ? 0 : s * (d / 2 - 0.1))
      g.add(arm)
    }

    // Accent throw pillow
    const pillow = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.26, 0.12),
      new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.9 })
    )
    pillow.position.set(wide ? -w * 0.28 : -w * 0.15, 0.56, wide ? -d * 0.15 : -d * 0.26)
    pillow.rotation.set(-0.2, 0.35, 0.15)
    g.add(pillow)
    this.mapGroup.add(g)
  }

  private buildRack(x: number, z: number, w: number, d: number, h: number, color: number) {
    const g = new THREE.Group()
    g.position.set(x, 0, z)
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshStandardMaterial({ color, roughness: 0.42, metalness: 0.45 })
    )
    body.position.y = h / 2
    body.castShadow = true
    g.add(body)
    // Multi-tier blinking server LEDs
    const cols = [0x38bdf8, 0x4ade80, 0xfbbf24]
    for (let i = 0; i < 4; i++) {
      const led = new THREE.Mesh(
        new THREE.BoxGeometry(w + 0.04, 0.05, d * 0.72),
        new THREE.MeshBasicMaterial({ color: cols[i % cols.length] })
      )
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

    const tiers = 3
    const prodCols = [0xef4444, 0x3b82f6, 0x22c55e, 0xf59e0b, 0xa855f7, 0xec4899]
    for (let t = 0; t < tiers; t++) {
      const py = 0.25 + t * ((h - 0.35) / tiers)
      const board = new THREE.Mesh(new THREE.BoxGeometry(w, 0.06, d), frameMat)
      board.position.y = py
      g.add(board)

      if (stocked) {
        const count = Math.max(3, Math.floor(d / 0.45))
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
    this.mapGroup.add(g)
  }

  private buildChristmasTree(x: number, z: number) {
    const g = new THREE.Group()
    g.position.set(x, 0, z)

    // Festive crimson tree skirt
    const skirt = new THREE.Mesh(
      new THREE.CylinderGeometry(1.42, 1.52, 0.05, 24),
      new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.9 })
    )
    skirt.position.y = 0.025
    skirt.receiveShadow = true
    g.add(skirt)

    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.26, 0.34, 0.78, 12),
      new THREE.MeshStandardMaterial({ color: 0x5c361d, roughness: 0.92 })
    )
    trunk.position.y = 0.39
    g.add(trunk)

    // 4 lush overlapping pine tiers + subtle snow frost tips
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.78 })
    const snowMat = new THREE.MeshStandardMaterial({ color: 0xf0f9ff, roughness: 0.65 })
    const tiers = [
      { y: 1.25, r: 1.52, h: 1.4 },
      { y: 2.05, r: 1.24, h: 1.25 },
      { y: 2.8, r: 0.92, h: 1.08 },
      { y: 3.45, r: 0.58, h: 0.88 },
    ]
    for (const t of tiers) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(t.r, t.h, 14), leafMat)
      cone.position.y = t.y
      cone.castShadow = true
      g.add(cone)
      // Snow cap ring on top of each tier
      const cap = new THREE.Mesh(new THREE.ConeGeometry(t.r * 0.42, t.h * 0.32, 14), snowMat)
      cap.position.y = t.y + t.h * 0.34
      g.add(cap)
    }

    // Glowing golden star topper
    const star = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.35, 0),
      new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xf59e0b, emissiveIntensity: 1.5, roughness: 0.18 })
    )
    star.position.y = 4.12
    g.add(star)
    this.treeLights.push(star)

    // Twinkling colorful fairy baubles spiralling around the tree
    const bulbCols = [0xef4444, 0xfde047, 0x38bdf8, 0xf472b6, 0x4ade80]
    for (let i = 0; i < 24; i++) {
      const frac = i / 24
      const y = 0.95 + frac * 2.65
      const r = 1.38 * (1 - frac * 0.68)
      const ang = frac * Math.PI * 7.5
      const b = new THREE.Mesh(
        new THREE.SphereGeometry(0.095, 8, 8),
        new THREE.MeshBasicMaterial({ color: bulbCols[i % bulbCols.length] })
      )
      b.position.set(Math.cos(ang) * r, y, Math.sin(ang) * r)
      g.add(b)
      this.treeLights.push(b)
    }

    // Decorative gift pile tucked safely under the branches
    const decCols = [0xdc2626, 0x2563eb, 0xf59e0b, 0x16a34a]
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.3
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(0.36, 0.28, 0.36),
        new THREE.MeshStandardMaterial({ color: decCols[i % decCols.length], roughness: 0.55 })
      )
      box.position.set(Math.cos(a) * 0.85, 0.16, Math.sin(a) * 0.85)
      box.rotation.y = a
      g.add(box)
    }

    const warm = new THREE.PointLight(0xffd27d, 2.8, 14)
    warm.position.set(0, 2.6, 0)
    g.add(warm)
    this.mapGroup.add(g)
  }

  private buildFireplace(x: number, z: number, w: number, d: number) {
    const g = new THREE.Group()
    g.position.set(x, 0, z)
    const brickMat = new THREE.MeshStandardMaterial({ map: getBrickTexture(), roughness: 0.92 })

    const hearth = new THREE.Mesh(new THREE.BoxGeometry(w, 2.1, d), brickMat)
    hearth.position.y = 1.05
    hearth.castShadow = true
    g.add(hearth)

    // Mahogany mantelpiece
    const mantle = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.24, 0.14, d + 0.22),
      new THREE.MeshStandardMaterial({ color: 0x4a2511, roughness: 0.5 })
    )
    mantle.position.y = 1.48
    g.add(mantle)

    // 3 cute hanging Christmas stockings!
    const sockMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.8 })
    const cuffMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.9 })
    for (const sz of [-d * 0.3, 0, d * 0.3]) {
      const sock = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.28, 0.14), sockMat)
      sock.position.set(-w / 2 - 0.08, 1.24, sz)
      g.add(sock)
      const cuff = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 0.16), cuffMat)
      cuff.position.set(-w / 2 - 0.08, 1.38, sz)
      g.add(cuff)
    }

    // Dark firebox recess + wooden logs
    const recess = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.82, d * 0.56),
      new THREE.MeshBasicMaterial({ color: 0x160a06 })
    )
    recess.position.set(-w / 2 + 0.08, 0.44, 0)
    g.add(recess)

    // Animated multi-tongue 3D flames!
    const flameCols = [0xff6b00, 0xffa600, 0xffe066]
    for (let i = 0; i < 3; i++) {
      const f = new THREE.Mesh(
        new THREE.ConeGeometry(0.15 - i * 0.025, 0.56 - i * 0.08, 8),
        new THREE.MeshBasicMaterial({ color: flameCols[i] })
      )
      f.position.set(-w / 2 - 0.02, 0.36, (i - 1) * 0.22)
      g.add(f)
      this.flames.push(f)
    }

    this.fireLight = new THREE.PointLight(0xff8c3b, 3.0, 13)
    this.fireLight.position.set(x - 1.1, 1.1, z)
    this.mapGroup.add(this.fireLight)
    this.mapGroup.add(g)
  }

  private buildGasPump(x: number, z: number) {
    const g = new THREE.Group()
    g.position.set(x, 0, z)
    const island = new THREE.Mesh(
      new THREE.BoxGeometry(1.3, 0.16, 2.3),
      new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.85 })
    )
    island.position.y = 0.08
    g.add(island)

    const body = new THREE.Mesh(
      new THREE.BoxGeometry(0.92, 1.55, 1.7),
      new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35 })
    )
    body.position.y = 0.92
    body.castShadow = true
    g.add(body)

    const whiteTop = new THREE.Mesh(
      new THREE.BoxGeometry(0.96, 0.32, 1.74),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35 })
    )
    whiteTop.position.y = 1.65
    g.add(whiteTop)

    const screen = new THREE.Mesh(
      new THREE.BoxGeometry(0.98, 0.42, 0.85),
      new THREE.MeshBasicMaterial({ color: 0x7dd3fc })
    )
    screen.position.y = 1.24
    g.add(screen)

    // Glowing overhead station lamp
    const lamp = new THREE.PointLight(0xe0f2fe, 1.6, 10)
    lamp.position.set(0, 3.0, 0)
    g.add(lamp)
    this.mapGroup.add(g)
  }

  private buildVan(x: number, z: number) {
    const g = new THREE.Group()
    g.position.set(x, 0, z)
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(2.35, 1.62, 5.1),
      new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.38, metalness: 0.15 })
    )
    body.position.y = 1.15
    body.castShadow = true
    g.add(body)

    const stripe = new THREE.Mesh(
      new THREE.BoxGeometry(2.4, 0.24, 5.14),
      new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.4 })
    )
    stripe.position.y = 0.88
    g.add(stripe)

    const win = new THREE.Mesh(
      new THREE.BoxGeometry(2.4, 0.62, 1.35),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.12, metalness: 0.6 })
    )
    win.position.set(0, 1.48, -1.55)
    g.add(win)

    // 4 rubber tires + rims
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.9 })
    for (const sx of [-1.15, 1.15]) {
      for (const sz of [-1.5, 1.5]) {
        const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.26, 12), tireMat)
        wheel.rotation.z = Math.PI / 2
        wheel.position.set(sx, 0.42, sz)
        g.add(wheel)
      }
    }

    // Glowing headlights & tail lights
    const headMat = new THREE.MeshBasicMaterial({ color: 0xfef08a })
    const tailMat = new THREE.MeshBasicMaterial({ color: 0xef4444 })
    for (const sx of [-0.75, 0.75]) {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.2, 0.08), headMat)
      hl.position.set(sx, 0.78, -2.56)
      g.add(hl)
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.2, 0.08), tailMat)
      tl.position.set(sx, 0.78, 2.56)
      g.add(tl)
    }
    this.mapGroup.add(g)
  }

  private buildLootItem(item: LootDef) {
    const g = new THREE.Group()
    g.position.set(item.x, item.y, item.z)
    const isGold = item.points === 3

    if (item.kind === 'gift') {
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(0.36, 0.3, 0.36),
        new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.4, emissive: 0x3b0a0a, emissiveIntensity: 0.35 })
      )
      const ribMat = new THREE.MeshStandardMaterial({ color: 0xfde047, roughness: 0.25, metalness: 0.3 })
      const rib1 = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.32, 0.075), ribMat)
      const rib2 = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.32, 0.38), ribMat)
      const bow = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.032, 6, 10), ribMat)
      bow.position.y = 0.2
      g.add(box, rib1, rib2, bow)
    } else if (item.kind === 'trophy') {
      const goldMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.85, roughness: 0.18, emissive: 0x78350f, emissiveIntensity: 0.4 })
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.08, 12), new THREE.MeshStandardMaterial({ color: 0x3b2618, roughness: 0.5 }))
      base.position.y = -0.14
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.16, 10), goldMat)
      stem.position.y = -0.02
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.09, 0.22, 12), goldMat)
      cup.position.y = 0.14
      g.add(base, stem, cup)
    } else if (item.kind === 'champagne') {
      const bMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.22, metalness: 0.25, emissive: 0x052e16, emissiveIntensity: 0.4 })
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.26, 12), bMat)
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.065, 0.16, 10), bMat)
      neck.position.y = 0.2
      const foil = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.042, 0.09, 10), new THREE.MeshStandardMaterial({ color: 0xfde047, metalness: 0.8, roughness: 0.2 }))
      foil.position.y = 0.26
      const lbl = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.1, 12), new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.6 }))
      g.add(body, neck, foil, lbl)
    } else if (item.kind === 'gold') {
      const gem = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.24, 0),
        new THREE.MeshStandardMaterial({ color: 0xfde047, metalness: 0.8, roughness: 0.12, emissive: 0xb45309, emissiveIntensity: 0.55 })
      )
      gem.scale.set(1, 1.25, 1)
      g.add(gem)
    } else if (item.kind === 'laptop') {
      const metal = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.65, roughness: 0.25 })
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.04, 0.28), metal)
      const lid = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.25, 0.03), metal)
      lid.position.set(0, 0.13, -0.13)
      lid.rotation.x = -0.18
      const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.35, 0.2), new THREE.MeshBasicMaterial({ color: 0x60a5fa }))
      scr.position.set(0, 0.13, -0.11)
      scr.rotation.x = -0.18
      g.add(base, lid, scr)
    } else if (item.kind === 'cash') {
      const bill = new THREE.Mesh(
        new THREE.BoxGeometry(0.36, 0.14, 0.2),
        new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.55, emissive: 0x052e16, emissiveIntensity: 0.35 })
      )
      const band = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.15, 0.21), new THREE.MeshStandardMaterial({ color: 0xfde047, roughness: 0.35 }))
      g.add(bill, band)
    } else if (item.kind === 'drive') {
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(0.3, 0.09, 0.2),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.6, roughness: 0.3 })
      )
      const led = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.03, 0.03), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }))
      led.position.set(0, 0.05, 0.08)
      g.add(body, led)
    } else if (item.kind === 'drink') {
      const cup = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.09, 0.26, 12),
        new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.35 })
      )
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.04, 12), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 }))
      rim.position.y = 0.13
      g.add(cup, rim)
    } else {
      // File or snack
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(0.34, 0.12, 0.26),
        new THREE.MeshStandardMaterial({
          color: item.kind === 'snack' ? 0xd97706 : 0xf1f5f9,
          roughness: 0.55,
        })
      )
      const seal = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.13, 0.12), new THREE.MeshBasicMaterial({ color: 0xef4444 }))
      g.add(body, seal)
    }

    // Act Normal bright green / gold steal ring
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.26, 0.37, 22),
      new THREE.MeshBasicMaterial({
        color: isGold ? 0xfde047 : 0x4ade80,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.65,
      })
    )
    ring.rotation.x = -Math.PI / 2
    ring.position.y = -0.1
    g.add(ring)

    this.lootGroup.add(g)
    this.lootMeshes.set(item.id, { id: item.id, group: g, ring, baseY: item.y, points: item.points })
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

    // Contact shadow
    const shadow = new THREE.Mesh(this.geoShadow, this.matShadow)
    shadow.rotation.x = -Math.PI / 2
    shadow.position.y = 0.02
    root.add(shadow)

    // Pulsing crimson penalty exposure ring (visible on ground when penalized!)
    const penaltyRing = new THREE.Mesh(
      this.geoPenaltyRing,
      new THREE.MeshBasicMaterial({ color: 0xff2e55, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
    )
    penaltyRing.rotation.x = -Math.PI / 2
    penaltyRing.position.y = 0.035
    penaltyRing.visible = false
    root.add(penaltyRing)

    // Legs with cute shoes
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

    // Rounded clay torso + belt + sweater stripe / scarf / lapel accent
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

    // Cozy chest stripe or scarf collar
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.052, 8, 14), matAccent)
    collar.rotation.x = Math.PI / 2
    collar.position.y = 1.13
    body.add(collar)

    if (pal.style % 2 === 0) {
      // Sweater band
      const stripe = new THREE.Mesh(new THREE.CylinderGeometry(0.236, 0.236, 0.09, 14), matAccent)
      stripe.position.y = 0.88
      body.add(stripe)
    } else {
      // Tie / Scarf tail
      const tie = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.28, 0.05), matAccent)
      tie.position.set(0, 0.94, 0.22)
      body.add(tie)
    }

    // Expressive Head Group (can independently glance left/right!)
    const headGroup = new THREE.Group()
    headGroup.position.y = 1.41
    const head = new THREE.Mesh(this.geoHead, matSkin)
    head.castShadow = true
    headGroup.add(head)

    // Cute eyes with bright catchlight sparkle + rosy blush cheeks!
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

    // Hairstyle or festive Santa Hat / Beanie!
    if (isXmas && variant % 3 === 0) {
      // Festive Red Santa Hat with white trim + pom-pom!
      const cuff = new THREE.Mesh(
        new THREE.TorusGeometry(0.23, 0.055, 8, 16),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.9 })
      )
      cuff.rotation.x = Math.PI / 2
      cuff.position.y = 0.15
      headGroup.add(cuff)
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(0.22, 0.42, 12),
        new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.75 })
      )
      cone.position.set(0, 0.34, -0.04)
      cone.rotation.x = -0.25
      headGroup.add(cone)
      const pom = new THREE.Mesh(
        new THREE.SphereGeometry(0.068, 8, 8),
        new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 })
      )
      pom.position.set(0, 0.53, -0.11)
      headGroup.add(pom)
    } else if (pal.style === 3) {
      // Cozy knit beanie
      const beanie = new THREE.Mesh(
        new THREE.SphereGeometry(0.258, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.55),
        matAccent
      )
      beanie.position.y = 0.04
      headGroup.add(beanie)
      const pom = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 8), matAccent)
      pom.position.y = 0.31
      headGroup.add(pom)
    } else {
      // Stylized clay hair cap + bangs/tuft
      const hair = new THREE.Mesh(
        new THREE.SphereGeometry(0.258, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.58),
        matHair
      )
      hair.position.set(0, 0.04, -0.02)
      headGroup.add(hair)
      if (pal.style === 2) {
        // Cute bun at back
        const bun = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), matHair)
        bun.position.set(0, 0.1, -0.24)
        headGroup.add(bun)
      } else {
        // Side quiff
        const tuft = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), matHair)
        tuft.scale.set(1.4, 0.75, 1)
        tuft.position.set(0.06, 0.23, 0.1)
        headGroup.add(tuft)
      }
    }
    body.add(headGroup)

    // Left arm with hand
    const leftArm = new THREE.Group()
    leftArm.position.set(-0.31, 1.05, 0)
    const lMesh = new THREE.Mesh(this.geoLimb, matTorso)
    lMesh.position.y = -0.17
    lMesh.castShadow = true
    const lHand = new THREE.Mesh(this.geoHand, matSkin)
    lHand.position.y = -0.35
    leftArm.add(lMesh, lHand)
    body.add(leftArm)

    // Right arm with hand + concealed pistol + knife
    const rightArm = new THREE.Group()
    rightArm.position.set(0.31, 1.05, 0)
    const rMesh = new THREE.Mesh(this.geoLimb, matTorso)
    rMesh.position.y = -0.17
    rMesh.castShadow = true
    const rHand = new THREE.Mesh(this.geoHand, matSkin)
    rHand.position.y = -0.35
    rightArm.add(rMesh, rHand)

    // Detailed stylized pistol
    const gun = new THREE.Group()
    gun.position.set(0, -0.36, 0.22)
    const slide = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.075, 0.3), this.matGun)
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.14, 0.075), this.matGunGrip)
    grip.position.set(0, -0.075, -0.08)
    grip.rotation.x = 0.18
    gun.add(slide, grip)
    gun.visible = false
    rightArm.add(gun)

    // Detailed stylized dagger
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

      // Pulsing crimson penalty ring on the floor!
      rig.penaltyRing.visible = a.alive && !!a.penalty
      if (rig.penaltyRing.visible) {
        const pulse = 1 + Math.sin(nowSec * 12) * 0.16
        rig.penaltyRing.scale.setScalar(pulse)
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
      const isSprinting = rig.spd > 2.55
      rig.body.rotation.x = isSprinting ? 0.16 : 0
      rig.shadow.scale.setScalar(1)

      // Sprint footstep dust puffs! (Real visual stealth cue!)
      if (isSprinting) {
        rig.dustCd -= dt
        if (rig.dustCd <= 0) {
          rig.dustCd = 0.16
          this.spawnParticles(rig.x, 0.08, rig.z, 2, 0xe2e8f0, 0.85, true)
        }
      }

      // Expressive walk/sprint cycle + lively breathing & head glance when idle!
      if (rig.spd > 0.12) {
        rig.phase += dt * (5.2 + rig.spd * 2.2)
        const swing = Math.sin(rig.phase) * Math.min(0.75, rig.spd * 0.29)
        rig.leftLeg.rotation.x = swing
        rig.rightLeg.rotation.x = -swing
        rig.leftArm.rotation.x = -swing * 0.85
        rig.body.position.y = Math.abs(Math.sin(rig.phase)) * 0.068
        rig.body.rotation.z = Math.sin(rig.phase) * 0.045
        rig.headGroup.rotation.y *= 0.85
      } else {
        rig.leftLeg.rotation.x *= 0.82
        rig.rightLeg.rotation.x *= 0.82
        rig.leftArm.rotation.x *= 0.82
        rig.body.rotation.z *= 0.82
        // Gentle idle breathing + natural head glancing around the room
        rig.body.position.y = Math.sin(nowSec * 2.4 + rig.idleSeed) * 0.016
        rig.headGroup.rotation.y = Math.sin(nowSec * 0.85 + rig.idleSeed) * 0.34
      }

      // Right arm: weapon draw, stab lunge, steal reach, or walk swing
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
      } else if (rig.spd > 0.12) {
        rig.rightArm.rotation.x = Math.sin(rig.phase) * Math.min(0.62, rig.spd * 0.25)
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
    // Decay screen shake
    const sx = this.shakeMag > 0.002 ? (Math.random() - 0.5) * this.shakeMag : 0
    const sy = this.shakeMag > 0.002 ? (Math.random() - 0.5) * this.shakeMag : 0
    this.shakeMag = Math.max(0, this.shakeMag - dt * 1.4)

    if (opts.isTV || !opts.localPose || !opts.snap.self?.alive) {
      // Smooth Broadcast TV Director Camera!
      const aspect = Math.max(0.7, this.camera.aspect)
      const fovRad = (52 * Math.PI) / 180
      if (Math.abs(this.camera.fov - 52) > 0.2) {
        this.camera.fov = 52
        this.camera.updateProjectionMatrix()
      }
      const spanZ = map.halfD * 2 + 2.2
      const spanX = map.halfW * 2 + 2.2
      const dist = Math.max(spanZ / (2 * Math.tan(fovRad / 2)), spanX / (2 * Math.tan(fovRad / 2) * aspect)) * 1.03
      const tilt = 0.44
      const tSec = opts.now * 0.00025

      let desiredPos = new THREE.Vector3(
        Math.sin(tSec) * 0.8,
        dist * Math.cos(tilt),
        dist * Math.sin(tilt) + 1.0
      )
      let desiredLook = new THREE.Vector3(0, 0.2, 0.3)

      // Auto-Director dramatic zoom on kills, eliminations, mis-kills & hot jackpots!
      const nowPerf = performance.now()
      const focusActive = opts.isTV && opts.autoDirector && this.directorFocus && nowPerf < this.directorFocus.until
      if (focusActive && this.directorFocus) {
        const fx = this.directorFocus.x
        const fz = this.directorFocus.z
        desiredPos = new THREE.Vector3(fx * 0.85, Math.min(dist * 0.56, 12.5), fz * 0.85 + 7.2)
        desiredLook = new THREE.Vector3(fx, 0.8, fz)
        if (this.tvSpotCone) {
          this.tvSpotCone.visible = true
          this.tvSpotCone.position.set(fx, 4.75, fz)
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

    // Dynamic sprint FOV boost for exciting movement feel!
    const targetFov = opts.sprinting ? 65 : 58
    if (Math.abs(this.camera.fov - targetFov) > 0.05) {
      this.camera.fov += (targetFov - this.camera.fov) * Math.min(1, dt * 9)
      this.camera.updateProjectionMatrix()
    }

    const { x, z, yaw, pitch } = opts.localPose
    if (!opts.thirdPerson) {
      const eyeY = 1.48 + (opts.localPose.spd > 0.2 ? Math.sin(opts.now * 0.015) * 0.035 : 0)
      this.camera.position.set(x + sx * 0.4, eyeY + sy * 0.4, z)
      const lookX = x + Math.sin(yaw) * Math.cos(pitch) * 6
      const lookY = eyeY + Math.sin(pitch) * 6
      const lookZ = z + Math.cos(yaw) * Math.cos(pitch) * 6
      this.camera.lookAt(lookX, lookY, lookZ)
      return
    }

    // Smooth over-the-shoulder Third-Person camera with wall spring-arm
    const anchorY = 1.56
    const desiredDist = 3.25
    const backX = -Math.sin(yaw)
    const backZ = -Math.cos(yaw)
    const rightX = Math.cos(yaw)
    const rightZ = -Math.sin(yaw)
    const shoulderOffset = 0.34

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

    const targetX = x + Math.sin(yaw) * 7 + rightX * 0.2
    const targetY = clamp(1.38 + Math.sin(pitch) * 5.2, 0.2, 3.4)
    const targetZ = z + Math.cos(yaw) * 7 + rightZ * 0.2
    this.camera.lookAt(targetX, targetY, targetZ)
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
    ctx.font = '800 13px "PingFang HK", system-ui, sans-serif'
    const tw = ctx.measureText(label).width
    const pw = tw + 20
    const ph = 25
    const rx = x - pw / 2
    const ry = y - ph - 8

    // Pointer triangle underneath pill
    ctx.beginPath()
    ctx.moveTo(x - 5, ry + ph)
    ctx.lineTo(x + 5, ry + ph)
    ctx.lineTo(x, ry + ph + 6)
    ctx.closePath()
    ctx.fillStyle = borderColor
    ctx.fill()

    // Pill background
    ctx.beginPath()
    if (ctx.roundRect) ctx.roundRect(rx, ry, pw, ph, 12.5)
    else ctx.rect(rx, ry, pw, ph)
    ctx.fillStyle = 'rgba(11, 16, 30, 0.88)'
    ctx.fill()
    ctx.lineWidth = 2.4
    ctx.strokeStyle = borderColor
    ctx.stroke()

    ctx.beginPath()
    ctx.arc(rx + 10.5, ry + ph / 2, 3.8, 0, Math.PI * 2)
    ctx.fillStyle = borderColor
    ctx.fill()

    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = '#ffffff'
    ctx.fillText(label, rx + 19, ry + ph / 2 + 0.5)

    // Live contextual action badge stacked right above nameplate!
    if (badge) {
      ctx.font = '900 11px "PingFang HK", system-ui, sans-serif'
      const bw = ctx.measureText(badge.text).width + 14
      const bh = 20
      const bx = x - bw / 2
      const by = ry - bh - 4
      ctx.beginPath()
      if (ctx.roundRect) ctx.roundRect(bx, by, bw, bh, 10)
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

    // Floating 3D-projected score/drama popups (visible on BOTH TV & phones!)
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

    // 1. TV Broadcast Overlay
    if (opts.isTV || !opts.snap.self?.alive) {
      // Room zone labels
      ctx.font = '800 12px "PingFang HK", system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      for (const z of map.zones) {
        const p = this.project(z.x, 0.12, z.z)
        if (!p.visible) continue
        ctx.fillStyle = 'rgba(255,255,255,0.48)'
        ctx.strokeStyle = 'rgba(10,14,26,0.55)'
        ctx.lineWidth = 3
        ctx.strokeText(z.name, p.x, p.y)
        ctx.fillText(z.name, p.x, p.y)
      }

      // Spotlight Jackpot badge on TV!
      const hotId = opts.snap.hotLootId ?? -1
      if (hotId >= 0 && map.loot[hotId] && !(opts.snap.takenLoot ?? []).includes(hotId)) {
        const hi = map.loot[hotId]
        const p = this.project(hi.x, hi.y + 1.15, hi.z)
        if (p.visible) {
          ctx.font = '900 12px "PingFang HK", system-ui, sans-serif'
          const txt = `🔥 焦點大獎 +${hi.points + 1}`
          const tw = ctx.measureText(txt).width + 16
          ctx.beginPath()
          if (ctx.roundRect) ctx.roundRect(p.x - tw / 2, p.y - 12, tw, 22, 11)
          else ctx.rect(p.x - tw / 2, p.y - 12, tw, 22)
          ctx.fillStyle = 'rgba(180, 83, 9, 0.92)'
          ctx.fill()
          ctx.strokeStyle = '#fde047'
          ctx.lineWidth = 1.8
          ctx.stroke()
          ctx.fillStyle = '#fef08a'
          ctx.fillText(txt, p.x, p.y - 0.5)
        }
      }

      // Event shockwave ripples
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
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.arc(p.x, p.y, 12 + t * 50, 0, Math.PI * 2)
        ctx.stroke()
      }

      // Floating colored player nameplates + live comic status badges on TV!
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
            if (a.penalty) {
              badge = { text: '❌ 誤殺禁武!', bg: '#dc2626', fg: '#ffffff' }
            } else if (a.weapon === 1) {
              badge = { text: '🔫 拔槍!', bg: '#ea580c', fg: '#fff7ed' }
            } else if (a.weapon === 2) {
              badge = { text: '🔪 出刀!', bg: '#e11d48', fg: '#ffffff' }
            } else if (a.action === 2) {
              badge = { text: '🎵 口哨!', bg: '#ca8a04', fg: '#fef9c3' }
            } else if (opts.showTVDanger && a.pid && dangerSet.has(a.pid) && elimSec <= 25) {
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

    // 2. Phone Player HUD Overlay (NEVER leaks player identities!)
    // Green/Gold loot prompt above nearest stealable item
    if (opts.nearLootId >= 0) {
      const item = map.loot[opts.nearLootId]
      if (item) {
        const isHot = opts.nearLootId === opts.snap.hotLootId
        const pts = item.points + (isHot ? 1 : 0)
        const p = this.project(item.x, item.y + 0.62, item.z)
        if (p.visible) {
          ctx.font = '800 13px "PingFang HK", system-ui, sans-serif'
          const label = isHot ? `🔥 ${item.label} (+${pts} 焦點)` : `${item.label} (+${pts})`
          const tw = ctx.measureText(label).width
          ctx.beginPath()
          if (ctx.roundRect) ctx.roundRect(p.x - tw / 2 - 12, p.y - 16, tw + 24, 28, 14)
          else ctx.rect(p.x - tw / 2 - 12, p.y - 16, tw + 24, 28)
          ctx.fillStyle = isHot ? 'rgba(120, 53, 15, 0.92)' : 'rgba(10, 32, 22, 0.9)'
          ctx.fill()
          ctx.lineWidth = 2.2
          ctx.strokeStyle = isHot || item.points === 3 ? '#fde047' : '#4ade80'
          ctx.stroke()
          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'
          ctx.fillStyle = isHot || item.points === 3 ? '#fef08a' : '#86efac'
          ctx.fillText(label, p.x, p.y - 2)
        }
      }
    }

    // Visible cues on nearby actors: Whistling (♪) and NPC mis-kill penalty exposure (! 誤殺)
    for (const a of actors) {
      if (!a.alive || a.i === opts.snap.mySlot) continue
      const rig = this.rigs.get(a.i)
      const rx = rig ? rig.x : a.x
      const rz = rig ? rig.z : a.z
      const d = opts.localPose ? dist2(opts.localPose.x, opts.localPose.z, rx, rz) : 0

      if (a.penalty && d < 16) {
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

    // Dynamic target reticle + hitmarker!
    const cx = w / 2
    const cy = h / 2
    const drawn = !!opts.snap.self?.weaponDrawn
    const locked = drawn ? opts.aimTargetSlot >= 0 : opts.stabTargetSlot >= 0

    if (drawn || locked) {
      const col = locked ? '#ff4d6d' : '#fde047'
      ctx.strokeStyle = col
      ctx.lineWidth = 2.5
      ctx.beginPath()
      ctx.arc(cx, cy, drawn ? 15 : 10, 0, Math.PI * 2)
      ctx.stroke()
      if (drawn) {
        ctx.beginPath()
        ctx.moveTo(cx - 22, cy)
        ctx.lineTo(cx - 8, cy)
        ctx.moveTo(cx + 8, cy)
        ctx.lineTo(cx + 22, cy)
        ctx.moveTo(cx, cy - 22)
        ctx.lineTo(cx, cy - 8)
        ctx.moveTo(cx, cy + 8)
        ctx.lineTo(cx, cy + 22)
        ctx.stroke()
      }
    } else {
      ctx.fillStyle = 'rgba(255,255,255,0.72)'
      ctx.beginPath()
      ctx.arc(cx, cy, 2.8, 0, Math.PI * 2)
      ctx.fill()
    }

    // Crisp X hitmarker flash on hit!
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

  render(opts: SceneRenderOpts, map: MapData, dt: number) {
    this.loadMap(map, opts.isTV)
    this.ingestEvents(opts.snap.events, opts.isTV)
    this.updateParticles(dt)

    const taken = new Set(opts.snap.takenLoot ?? [])
    const hotId = opts.snap.hotLootId ?? -1
    const nowSec = opts.now * 0.001

    // Animate loot bobbing + spotlight jackpot beam
    let hotActive = false
    for (const [id, lm] of this.lootMeshes.entries()) {
      const isTaken = taken.has(id)
      lm.group.visible = !isTaken
      if (!isTaken) {
        const isNear = id === opts.nearLootId
        const isHot = id === hotId
        lm.group.position.y = lm.baseY + Math.sin(nowSec * 2.8 + id) * (isHot ? 0.09 : 0.05)
        lm.group.rotation.y = nowSec * (isHot ? 2.1 : 1.1) + id
        lm.ring.scale.setScalar(isHot ? 1.55 + Math.sin(nowSec * 6) * 0.18 : isNear ? 1.45 + Math.sin(nowSec * 7) * 0.14 : 0.85)
        const rMat = lm.ring.material as THREE.MeshBasicMaterial
        rMat.color.setHex(isHot || lm.points === 3 ? 0xfde047 : 0x4ade80)
        rMat.opacity = isHot || isNear ? 0.96 : 0.34

        if (isHot && this.hotBeam) {
          this.hotBeam.visible = true
          this.hotBeam.position.set(lm.group.position.x, lm.baseY - 0.1, lm.group.position.z)
          this.hotBeam.rotation.y = nowSec * 1.4
          hotActive = true
        }
      }
    }
    if (!hotActive && this.hotBeam) this.hotBeam.visible = false

    // Flickering firelight + dancing flame tongues
    if (this.fireLight) {
      this.fireLight.intensity = 2.6 + Math.sin(nowSec * 14) * 0.45 + Math.cos(nowSec * 23) * 0.25
    }
    for (let i = 0; i < this.flames.length; i++) {
      const f = this.flames[i]
      f.scale.y = 0.8 + Math.sin(nowSec * 16 + i * 2.1) * 0.3
      f.scale.x = 0.88 + Math.cos(nowSec * 13 + i) * 0.14
    }

    // Twinkling Christmas tree star & bulbs
    if (this.treeLights.length > 0) {
      this.treeLights[0].rotation.y = nowSec * 1.4
      for (let i = 1; i < this.treeLights.length; i++) {
        const s = 0.85 + Math.sin(nowSec * 5 + i * 1.3) * 0.28
        this.treeLights[i].scale.setScalar(s)
      }
    }

    // Blinking server rack LEDs
    for (let i = 0; i < this.blinkLeds.length; i++) {
      this.blinkLeds[i].visible = Math.sin(nowSec * 6 + i * 2.4) > -0.35
    }

    // Gentle falling snow
    if (this.snowPoints) {
      const pos = this.snowPoints.geometry.getAttribute('position') as THREE.BufferAttribute
      for (let i = 0; i < pos.count; i++) {
        let y = pos.getY(i) - dt * 0.95
        const x = pos.getX(i) + Math.sin(nowSec + i) * dt * 0.22
        if (y < 0.1) y = 7.5
        pos.setXY(i, x, y)
      }
      pos.needsUpdate = true
    }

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
