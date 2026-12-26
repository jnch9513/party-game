import * as THREE from 'three'
import { hasLineOfSight } from '../shared/maps'
import { clamp, dist2, RULES, wrapAngle } from '../shared/rules'
import type { ActorSnapshot, GameEvent, MapData, RoomSnapshot } from '../shared/types'

// 6 subtle uniform variations shared identically across NPCs and players (Act Normal rule!)
const OUTFITS = [
  { torso: 0x334155, pants: 0x1e293b, hair: 0x2c221e, skin: 0xf4cfa8 },
  { torso: 0x3b6e5c, pants: 0x26313d, hair: 0x4a3425, skin: 0xf0c59b },
  { torso: 0x7c3e4a, pants: 0x242834, hair: 0x1d1a19, skin: 0xf6d4b2 },
  { torso: 0x4a5572, pants: 0x252c3b, hair: 0x5d432c, skin: 0xeec196 },
  { torso: 0x876d53, pants: 0x2b2d36, hair: 0x241d19, skin: 0xf5d0a9 },
  { torso: 0x395e75, pants: 0x1f2937, hair: 0x3b2a20, skin: 0xf2c8a0 },
]

interface CharacterRig {
  root: THREE.Group
  body: THREE.Group
  leftLeg: THREE.Mesh
  rightLeg: THREE.Mesh
  leftArm: THREE.Mesh
  rightArm: THREE.Group
  gun: THREE.Group
  knife: THREE.Mesh
  shadow: THREE.Mesh
  // Smooth interpolation state
  x: number
  z: number
  yaw: number
  spd: number
  phase: number
  fall: number
}

interface LootMesh {
  id: number
  group: THREE.Group
  ring: THREE.Mesh
  baseY: number
}

export interface SceneRenderOpts {
  snap: RoomSnapshot
  isTV: boolean
  showTVNames: boolean
  thirdPerson: boolean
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
  private hudCanvas: HTMLCanvasElement
  private hud: CanvasRenderingContext2D

  private currentMapKey = ''
  private mapData: MapData | null = null
  private isTVMode = false
  private rigs = new Map<number, CharacterRig>()
  private lootMeshes = new Map<number, LootMesh>()
  private fireLight: THREE.PointLight | null = null
  private treeLights: THREE.Mesh[] = []

  // Shared geometries & materials for crisp 60fps on iPhone Safari
  private geoHead = new THREE.SphereGeometry(0.24, 14, 12)
  private geoHair = new THREE.SphereGeometry(0.252, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.56)
  private geoTorso = new THREE.CapsuleGeometry(0.24, 0.38, 6, 12)
  private geoLimb = new THREE.CapsuleGeometry(0.085, 0.34, 4, 8)
  private geoEye = new THREE.SphereGeometry(0.032, 8, 8)
  private geoShadow = new THREE.CircleGeometry(0.36, 16)
  private matEye = new THREE.MeshStandardMaterial({ color: 0x141418, roughness: 0.4 })
  private matShadow = new THREE.MeshBasicMaterial({ color: 0x090b12, transparent: true, opacity: 0.3, depthWrite: false })
  private matGun = new THREE.MeshStandardMaterial({ color: 0x1e242c, metalness: 0.6, roughness: 0.35 })
  private matKnife = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.2 })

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
    this.renderer.toneMappingExposure = 1.08

    this.scene = new THREE.Scene()
    this.camera = new THREE.PerspectiveCamera(58, 16 / 9, 0.15, 110)

    this.scene.add(this.mapGroup)
    this.scene.add(this.lootGroup)
    this.scene.add(this.actorGroup)

    this.resize()
    this.resizeObs = new ResizeObserver(() => this.resize())
    this.resizeObs.observe(canvas)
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

  loadMap(map: MapData, isTV: boolean) {
    const key = `${map.id}:${map.size}:${isTV ? 'tv' : 'p'}`
    if (this.currentMapKey === key) return
    this.currentMapKey = key
    this.mapData = map
    this.isTVMode = isTV

    // Clear previous map
    this.mapGroup.clear()
    this.lootGroup.clear()
    this.lootMeshes.clear()
    this.fireLight = null
    this.treeLights = []

    this.scene.background = new THREE.Color(map.skyColor)
    this.scene.fog = map.id === 'gas' && !isTV ? new THREE.Fog(map.skyColor, 14, 34) : null

    // Lighting tailored to each theme
    const hemi = new THREE.HemisphereLight(
      map.id === 'christmas' ? 0xfff0d4 : map.id === 'gas' ? 0x9bb2d8 : 0xf4f8ff,
      map.id === 'christmas' ? 0x4b2f24 : 0x334155,
      map.id === 'gas' ? 0.92 : 1.05
    )
    this.mapGroup.add(hemi)

    const sun = new THREE.DirectionalLight(map.ambientColor, map.id === 'gas' ? 0.95 : 1.15)
    sun.position.set(14, 24, 10)
    sun.castShadow = true
    sun.shadow.mapSize.set(1024, 1024)
    sun.shadow.camera.left = -map.halfW - 4
    sun.shadow.camera.right = map.halfW + 4
    sun.shadow.camera.top = map.halfD + 4
    sun.shadow.camera.bottom = -map.halfD - 4
    sun.shadow.camera.near = 2
    sun.shadow.camera.far = 55
    sun.shadow.bias = -0.001
    this.mapGroup.add(sun)

    // Floor base
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(map.halfW * 2 + 0.4, map.halfD * 2 + 0.4),
      new THREE.MeshStandardMaterial({ color: map.floorColor, roughness: 0.88 })
    )
    floor.rotation.x = -Math.PI / 2
    floor.receiveShadow = true
    this.mapGroup.add(floor)

    // Subtle tile grid lines for visual motion speed cues (helps players judge NPC pace!)
    const grid = new THREE.GridHelper(
      Math.max(map.halfW, map.halfD) * 2,
      Math.round(Math.max(map.halfW, map.halfD)),
      0x000000,
      0x000000
    )
    const gMat = grid.material as THREE.Material
    gMat.transparent = true
    gMat.opacity = map.id === 'gas' ? 0.14 : 0.06
    grid.position.y = 0.008
    this.mapGroup.add(grid)

    // Room zone carpets/floors
    for (const z of map.zones) {
      const zMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(z.w * 2, z.d * 2),
        new THREE.MeshStandardMaterial({ color: z.floorColor, roughness: 0.92 })
      )
      zMesh.rotation.x = -Math.PI / 2
      zMesh.position.set(z.x, 0.005, z.z)
      zMesh.receiveShadow = true
      this.mapGroup.add(zMesh)
    }

    // Perimeter walls (lower cutaway height on TV broadcast so rooms stay 100% readable!)
    const wallH = isTV ? 1.35 : 3.05
    const wallMat = new THREE.MeshStandardMaterial({ color: map.wallColor, roughness: 0.82 })
    const trimMat = new THREE.MeshStandardMaterial({ color: map.accentColor, roughness: 0.55 })

    const addPerim = (x: number, z: number, w: number, d: number) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, wallH, d), wallMat)
      m.position.set(x, wallH / 2, z)
      m.castShadow = !isTV
      m.receiveShadow = true
      this.mapGroup.add(m)
      // Top cap trim
      const cap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.04, 0.1, d + 0.04), trimMat)
      cap.position.set(x, wallH + 0.04, z)
      this.mapGroup.add(cap)
    }
    addPerim(0, -map.halfD - 0.15, map.halfW * 2 + 0.6, 0.3)
    addPerim(0, map.halfD + 0.15, map.halfW * 2 + 0.6, 0.3)
    addPerim(-map.halfW - 0.15, 0, 0.3, map.halfD * 2)
    addPerim(map.halfW + 0.15, 0, 0.3, map.halfD * 2)

    // Interior walls & rich 3D props
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0xa5f3fc,
      transparent: true,
      opacity: 0.32,
      roughness: 0.15,
      metalness: 0.1,
    })

    for (const b of map.boxes) {
      if (b.kind === 'wall') {
        const h = isTV ? 1.45 : b.h
        const m = new THREE.Mesh(new THREE.BoxGeometry(b.w * 2, h, b.d * 2), wallMat)
        m.position.set(b.x, h / 2, b.z)
        m.castShadow = true
        m.receiveShadow = true
        this.mapGroup.add(m)
        const cap = new THREE.Mesh(new THREE.BoxGeometry(b.w * 2 + 0.04, 0.09, b.d * 2 + 0.04), trimMat)
        cap.position.set(b.x, h + 0.04, b.z)
        this.mapGroup.add(cap)
      } else if (b.kind === 'glass') {
        const h = isTV ? 1.35 : b.h
        const pane = new THREE.Mesh(new THREE.BoxGeometry(b.w * 2, h, b.d * 2), glassMat)
        pane.position.set(b.x, h / 2, b.z)
        this.mapGroup.add(pane)
        const frame = new THREE.Mesh(
          new THREE.BoxGeometry(b.w * 2 + 0.04, 0.1, b.d * 2 + 0.04),
          new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5 })
        )
        frame.position.set(b.x, h, b.z)
        this.mapGroup.add(frame)
      } else if (b.kind === 'tree') {
        this.buildChristmasTree(b.x, b.z)
      } else if (b.kind === 'fireplace') {
        this.buildFireplace(b.x, b.z, b.w * 2, b.d * 2)
      } else if (b.kind === 'pump') {
        this.buildGasPump(b.x, b.z)
      } else if (b.kind === 'van') {
        this.buildVan(b.x, b.z)
      } else if (b.kind === 'desk' || b.kind === 'table') {
        this.buildTable(b.x, b.z, b.w * 2, b.d * 2, b.h, b.color ?? 0xc4a484)
      } else if (b.kind === 'sofa') {
        this.buildSofa(b.x, b.z, b.w * 2, b.d * 2, b.color ?? 0x475569)
      } else if (b.kind === 'rack') {
        this.buildRack(b.x, b.z, b.w * 2, b.d * 2, b.h, b.color ?? 0x263142)
      } else {
        const h = isTV && b.kind === 'pillar' ? 1.65 : b.h
        const m = new THREE.Mesh(
          new THREE.BoxGeometry(b.w * 2, h, b.d * 2),
          new THREE.MeshStandardMaterial({ color: b.color ?? 0x94a3b8, roughness: 0.72 })
        )
        m.position.set(b.x, h / 2, b.z)
        m.castShadow = true
        m.receiveShadow = true
        this.mapGroup.add(m)
      }
    }

    // Build stealable loot props
    for (const item of map.loot) {
      const g = new THREE.Group()
      g.position.set(item.x, item.y, item.z)

      const isGold = item.points === 3
      const col =
        item.kind === 'gold' || item.kind === 'trophy'
          ? 0xfbbf24
          : item.kind === 'gift'
            ? 0xef4444
            : item.kind === 'laptop'
              ? 0x60a5fa
              : item.kind === 'cash'
                ? 0x22c55e
                : item.kind === 'champagne'
                  ? 0x34d399
                  : item.kind === 'drive'
                    ? 0x38bdf8
                    : 0xf8fafc

      const mat = new THREE.MeshStandardMaterial({
        color: col,
        roughness: isGold ? 0.25 : 0.45,
        metalness: isGold ? 0.7 : 0.15,
        emissive: isGold ? 0x6b4500 : 0x0a1c14,
        emissiveIntensity: isGold ? 0.45 : 0.2,
      })

      let mesh: THREE.Mesh
      if (item.kind === 'trophy' || item.kind === 'champagne' || item.kind === 'drink') {
        mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.34, 10), mat)
      } else if (item.kind === 'gift') {
        mesh = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.32, 0.36), mat)
        const ribbon = new THREE.Mesh(
          new THREE.BoxGeometry(0.38, 0.34, 0.08),
          new THREE.MeshStandardMaterial({ color: 0xfde047, roughness: 0.3 })
        )
        g.add(ribbon)
      } else if (item.kind === 'laptop') {
        mesh = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.06, 0.28), mat)
        const lid = new THREE.Mesh(
          new THREE.BoxGeometry(0.38, 0.24, 0.04),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, emissive: 0x1d4ed8, emissiveIntensity: 0.5 })
        )
        lid.position.set(0, 0.14, -0.12)
        g.add(lid)
      } else {
        mesh = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.18, 0.26), mat)
      }
      mesh.castShadow = true
      g.add(mesh)

      // Act Normal green highlight ring!
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.24, 0.35, 20),
        new THREE.MeshBasicMaterial({
          color: isGold ? 0xfde047 : 0x4ade80,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.65,
        })
      )
      ring.rotation.x = -Math.PI / 2
      ring.position.y = -0.06
      g.add(ring)

      this.lootGroup.add(g)
      this.lootMeshes.set(item.id, { id: item.id, group: g, ring, baseY: item.y })
    }
  }

  private buildTable(x: number, z: number, w: number, d: number, h: number, color: number) {
    const g = new THREE.Group()
    const top = new THREE.Mesh(
      new THREE.BoxGeometry(w, 0.1, d),
      new THREE.MeshStandardMaterial({ color, roughness: 0.65 })
    )
    top.position.set(x, h - 0.05, z)
    top.castShadow = true
    top.receiveShadow = true
    g.add(top)
    const legMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.6 })
    const lx = w / 2 - 0.12
    const lz = d / 2 - 0.12
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.09, h - 0.08, 0.09), legMat)
        leg.position.set(x + sx * lx, (h - 0.08) / 2, z + sz * lz)
        g.add(leg)
      }
    }
    this.mapGroup.add(g)
  }

  private buildSofa(x: number, z: number, w: number, d: number, color: number) {
    const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.85 })
    const seat = new THREE.Mesh(new THREE.BoxGeometry(w, 0.42, d), mat)
    seat.position.set(x, 0.21, z)
    seat.castShadow = true
    seat.receiveShadow = true
    this.mapGroup.add(seat)
    const back = new THREE.Mesh(new THREE.BoxGeometry(w > d ? w : 0.26, 0.42, w > d ? 0.26 : d), mat)
    back.position.set(w > d ? x : x - w / 2 + 0.13, 0.56, w > d ? z - d / 2 + 0.13 : z)
    back.castShadow = true
    this.mapGroup.add(back)
  }

  private buildRack(x: number, z: number, w: number, d: number, h: number, color: number) {
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshStandardMaterial({ color, roughness: 0.5, metalness: 0.35 })
    )
    body.position.set(x, h / 2, z)
    body.castShadow = true
    this.mapGroup.add(body)
    const led = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.03, 0.08, d * 0.7),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    )
    led.position.set(x, h * 0.72, z)
    this.mapGroup.add(led)
  }

  private buildChristmasTree(x: number, z: number) {
    const g = new THREE.Group()
    g.position.set(x, 0, z)
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.34, 0.7, 10),
      new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.9 })
    )
    trunk.position.y = 0.35
    g.add(trunk)

    const leafMat = new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.8 })
    const tiers = [
      { y: 1.35, r: 1.45, h: 1.55 },
      { y: 2.3, r: 1.12, h: 1.35 },
      { y: 3.15, r: 0.75, h: 1.1 },
    ]
    for (const t of tiers) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(t.r, t.h, 12), leafMat)
      cone.position.y = t.y
      cone.castShadow = true
      g.add(cone)
    }

    // Glowing golden star topper
    const star = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.32, 0),
      new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xf59e0b, emissiveIntensity: 1.2, roughness: 0.2 })
    )
    star.position.y = 3.92
    g.add(star)
    this.treeLights.push(star)

    // Festive glowing baubles
    const bulbCols = [0xef4444, 0xfde047, 0x38bdf8, 0xf472b6]
    for (let i = 0; i < 12; i++) {
      const tier = i % 3
      const ang = (i / 12) * Math.PI * 2 + tier * 0.7
      const r = tiers[tier].r * 0.74
      const y = tiers[tier].y - 0.25
      const b = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 8, 8),
        new THREE.MeshBasicMaterial({ color: bulbCols[i % bulbCols.length] })
      )
      b.position.set(Math.cos(ang) * r, y, Math.sin(ang) * r)
      g.add(b)
      this.treeLights.push(b)
    }

    const warm = new THREE.PointLight(0xffd07b, 2.2, 12)
    warm.position.set(0, 2.5, 0)
    g.add(warm)
    this.mapGroup.add(g)
  }

  private buildFireplace(x: number, z: number, w: number, d: number) {
    const hearth = new THREE.Mesh(
      new THREE.BoxGeometry(w, 1.9, d),
      new THREE.MeshStandardMaterial({ color: 0x7f3a2c, roughness: 0.9 })
    )
    hearth.position.set(x, 0.95, z)
    hearth.castShadow = true
    this.mapGroup.add(hearth)
    const fire = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.08, 0.55, d * 0.52),
      new THREE.MeshBasicMaterial({ color: 0xff7b24 })
    )
    fire.position.set(x - 0.15, 0.42, z)
    this.mapGroup.add(fire)
    this.fireLight = new THREE.PointLight(0xff8c3b, 2.4, 11)
    this.fireLight.position.set(x - 1.1, 1.1, z)
    this.mapGroup.add(this.fireLight)
  }

  private buildGasPump(x: number, z: number) {
    const base = new THREE.Mesh(
      new THREE.BoxGeometry(1.1, 1.7, 2.1),
      new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.45 })
    )
    base.position.set(x, 0.85, z)
    base.castShadow = true
    this.mapGroup.add(base)
    const screen = new THREE.Mesh(
      new THREE.BoxGeometry(1.16, 0.45, 0.9),
      new THREE.MeshBasicMaterial({ color: 0x93c5fd })
    )
    screen.position.set(x, 1.25, z)
    this.mapGroup.add(screen)
  }

  private buildVan(x: number, z: number) {
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(2.5, 1.85, 5.4),
      new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.45 })
    )
    body.position.set(x, 1.08, z)
    body.castShadow = true
    this.mapGroup.add(body)
    const win = new THREE.Mesh(
      new THREE.BoxGeometry(2.56, 0.65, 1.4),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.2, metalness: 0.5 })
    )
    win.position.set(x, 1.45, z - 1.65)
    this.mapGroup.add(win)
  }

  private createRig(variant: number): CharacterRig {
    const pal = OUTFITS[variant % OUTFITS.length]
    const root = new THREE.Group()
    const body = new THREE.Group()
    root.add(body)

    const matSkin = new THREE.MeshStandardMaterial({ color: pal.skin, roughness: 0.62 })
    const matTorso = new THREE.MeshStandardMaterial({ color: pal.torso, roughness: 0.72 })
    const matPants = new THREE.MeshStandardMaterial({ color: pal.pants, roughness: 0.8 })
    const matHair = new THREE.MeshStandardMaterial({ color: pal.hair, roughness: 0.85 })

    // Contact shadow
    const shadow = new THREE.Mesh(this.geoShadow, this.matShadow)
    shadow.rotation.x = -Math.PI / 2
    shadow.position.y = 0.02
    root.add(shadow)

    // Legs
    const leftLeg = new THREE.Mesh(this.geoLimb, matPants)
    leftLeg.position.set(-0.11, 0.28, 0)
    leftLeg.castShadow = true
    body.add(leftLeg)

    const rightLeg = new THREE.Mesh(this.geoLimb, matPants)
    rightLeg.position.set(0.11, 0.28, 0)
    rightLeg.castShadow = true
    body.add(rightLeg)

    // Rounded clay torso
    const torso = new THREE.Mesh(this.geoTorso, matTorso)
    torso.position.y = 0.86
    torso.castShadow = true
    body.add(torso)

    // Head + hair cap + eyes
    const head = new THREE.Mesh(this.geoHead, matSkin)
    head.position.y = 1.42
    head.castShadow = true
    body.add(head)

    const hair = new THREE.Mesh(this.geoHair, matHair)
    hair.position.set(0, 1.46, -0.02)
    body.add(hair)

    for (const sx of [-0.085, 0.085]) {
      const eye = new THREE.Mesh(this.geoEye, this.matEye)
      eye.position.set(sx, 1.43, 0.21)
      body.add(eye)
    }

    // Left arm
    const leftArm = new THREE.Mesh(this.geoLimb, matTorso)
    leftArm.position.set(-0.32, 0.9, 0)
    leftArm.castShadow = true
    body.add(leftArm)

    // Right arm group (holds concealed gun or knife!)
    const rightArm = new THREE.Group()
    rightArm.position.set(0.32, 1.05, 0)
    const armMesh = new THREE.Mesh(this.geoLimb, matTorso)
    armMesh.position.y = -0.16
    armMesh.castShadow = true
    rightArm.add(armMesh)

    // Concealed pistol (visible only when weapon === 1)
    const gun = new THREE.Group()
    gun.position.set(0, -0.34, 0.2)
    const barrel = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.07, 0.28), this.matGun)
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.14, 0.07), this.matGun)
    grip.position.set(0, -0.07, -0.08)
    gun.add(barrel, grip)
    gun.visible = false
    rightArm.add(gun)

    // Knife blade (visible only when weapon === 2)
    const knife = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.05, 0.34), this.matKnife)
    knife.position.set(0, -0.34, 0.22)
    knife.visible = false
    rightArm.add(knife)

    body.add(rightArm)
    this.actorGroup.add(root)

    return {
      root,
      body,
      leftLeg,
      rightLeg,
      leftArm,
      rightArm,
      gun,
      knife,
      shadow,
      x: 0,
      z: 0,
      yaw: 0,
      spd: 0,
      phase: Math.random() * Math.PI * 2,
      fall: 0,
    }
  }

  private syncActors(actors: ActorSnapshot[], dt: number, mySlot: number | undefined, isTV: boolean, thirdPerson: boolean, localPose?: SceneRenderOpts['localPose']) {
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
        const k = 1 - Math.exp(-dt * 14)
        rig.x += (a.x - rig.x) * k
        rig.z += (a.z - rig.z) * k
        rig.yaw = wrapAngle(rig.yaw + wrapAngle(a.yaw - rig.yaw) * k)
        rig.spd += (a.spd - rig.spd) * k
      }

      // Hide own character mesh in First-Person mode
      rig.root.visible = !(isSelf && !thirdPerson)
      rig.root.position.set(rig.x, 0, rig.z)
      rig.root.rotation.y = rig.yaw

      if (!a.alive) {
        rig.fall = Math.min(1, rig.fall + dt * 5.2)
        rig.body.rotation.x = rig.fall * (Math.PI / 2)
        rig.body.position.y = 0.24 * rig.fall
        rig.gun.visible = false
        rig.knife.visible = false
        rig.shadow.scale.setScalar(1.3)
        continue
      }

      rig.fall = 0
      rig.body.rotation.x = rig.spd > 2.6 ? 0.14 : 0
      rig.shadow.scale.setScalar(1)

      // Walk/sprint limb cycle
      if (rig.spd > 0.12) {
        rig.phase += dt * (4.8 + rig.spd * 2.1)
        const swing = Math.sin(rig.phase) * Math.min(0.68, rig.spd * 0.28)
        rig.leftLeg.rotation.x = swing
        rig.rightLeg.rotation.x = -swing
        rig.leftArm.rotation.x = -swing * 0.85
        rig.body.position.y = Math.abs(Math.sin(rig.phase)) * 0.055
      } else {
        rig.leftLeg.rotation.x *= 0.82
        rig.rightLeg.rotation.x *= 0.82
        rig.leftArm.rotation.x *= 0.82
        rig.body.position.y *= 0.82
      }

      // Right arm: weapon draw, stab lunge, steal reach, or normal walk swing
      rig.gun.visible = a.weapon === 1
      rig.knife.visible = a.weapon === 2
      if (a.weapon === 1) {
        rig.rightArm.rotation.x = -1.48 // Raised pointing gun!
      } else if (a.weapon === 2) {
        rig.rightArm.rotation.x = -1.75 // Knife lunge!
      } else if (a.action === 1) {
        rig.rightArm.rotation.x = -0.95 // Stealing reach!
      } else if (rig.spd > 0.12) {
        rig.rightArm.rotation.x = Math.sin(rig.phase) * Math.min(0.6, rig.spd * 0.24)
      } else {
        rig.rightArm.rotation.x *= 0.82
      }
    }

    // Remove stale rigs when restarting match with fewer actors
    for (const [id, rig] of this.rigs.entries()) {
      if (!activeIds.has(id)) {
        this.actorGroup.remove(rig.root)
        this.rigs.delete(id)
      }
    }
  }

  private updateCamera(opts: SceneRenderOpts, map: MapData) {
    if (opts.isTV || !opts.localPose || !opts.snap.self?.alive) {
      // Crisp angled 3D diorama broadcast camera auto-fitted to map size & screen aspect
      const aspect = Math.max(0.7, this.camera.aspect)
      const fovRad = (this.camera.fov * Math.PI) / 180
      const spanZ = map.halfD * 2 + 2.4
      const spanX = map.halfW * 2 + 2.4
      const distForZ = spanZ / (2 * Math.tan(fovRad / 2))
      const distForX = spanX / (2 * Math.tan(fovRad / 2) * aspect)
      const dist = Math.max(distForZ, distForX) * 1.06
      const tilt = 0.42
      this.camera.position.set(0, dist * Math.cos(tilt), dist * Math.sin(tilt) + 1.0)
      this.camera.lookAt(0, 0, 0.3)
      return
    }

    const { x, z, yaw, pitch } = opts.localPose
    if (!opts.thirdPerson) {
      // First-Person eye camera
      const eyeY = 1.48
      this.camera.position.set(x, eyeY, z)
      const lookX = x + Math.sin(yaw) * Math.cos(pitch) * 6
      const lookY = eyeY + Math.sin(pitch) * 6
      const lookZ = z + Math.cos(yaw) * Math.cos(pitch) * 6
      this.camera.lookAt(lookX, lookY, lookZ)
      return
    }

    // Third-Person over-the-shoulder camera with wall spring-arm collision!
    const anchorY = 1.56
    const desiredDist = 3.25
    const backX = -Math.sin(yaw)
    const backZ = -Math.cos(yaw)
    const rightX = Math.cos(yaw)
    const rightZ = -Math.sin(yaw)
    const shoulderOffset = 0.32

    // Ray-step backwards to prevent camera from clipping behind walls
    let safeDist = desiredDist
    for (let d = 0.5; d <= desiredDist; d += 0.25) {
      const tx = x + backX * d + rightX * shoulderOffset
      const tz = z + backZ * d + rightZ * shoulderOffset
      if (Math.abs(tx) > map.halfW - 0.3 || Math.abs(tz) > map.halfD - 0.3 || !hasLineOfSight(map.boxes, x, z, tx, tz, true, 0.22)) {
        safeDist = Math.max(0.65, d - 0.3)
        break
      }
    }

    const camY = clamp(anchorY + 0.85 - pitch * 1.9, 0.7, 3.3)
    const camX = x + backX * safeDist + rightX * shoulderOffset * (safeDist / desiredDist)
    const camZ = z + backZ * safeDist + rightZ * shoulderOffset * (safeDist / desiredDist)
    this.camera.position.set(camX, camY, camZ)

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

  private drawNamePill(x: number, y: number, text: string, borderColor: string, isBot = false) {
    const ctx = this.hud
    const label = isBot ? `🤖 ${text}` : text
    ctx.font = '800 13px "PingFang HK", system-ui, sans-serif'
    const tw = ctx.measureText(label).width
    const pw = tw + 18
    const ph = 24
    const rx = x - pw / 2
    const ry = y - ph - 6

    ctx.beginPath()
    if (ctx.roundRect) ctx.roundRect(rx, ry, pw, ph, 12)
    else ctx.rect(rx, ry, pw, ph)
    ctx.fillStyle = 'rgba(13, 18, 34, 0.86)'
    ctx.fill()
    ctx.lineWidth = 2.2
    ctx.strokeStyle = borderColor
    ctx.stroke()

    // Colored indicator dot
    ctx.beginPath()
    ctx.arc(rx + 10, ry + ph / 2, 3.5, 0, Math.PI * 2)
    ctx.fillStyle = borderColor
    ctx.fill()

    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = '#ffffff'
    ctx.fillText(label, rx + 18, ry + ph / 2 + 0.5)
  }

  private drawOverlay(opts: SceneRenderOpts, map: MapData) {
    const ctx = this.hud
    const w = this.canvas.clientWidth
    const h = this.canvas.clientHeight
    ctx.clearRect(0, 0, w, h)

    const actors = opts.snap.actors ?? []
    const events = opts.snap.events ?? []

    // 1. TV Broadcast Overlay: Room labels, Sound/Action ripples, Gunshot tracers, Player Nameplates!
    if (opts.isTV || !opts.snap.self?.alive) {
      // Subtle room zone labels on TV floor
      ctx.font = '800 12px "PingFang HK", system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      for (const z of map.zones) {
        const p = this.project(z.x, 0.1, z.z)
        if (!p.visible) continue
        ctx.fillStyle = 'rgba(255,255,255,0.42)'
        ctx.strokeStyle = 'rgba(12,16,30,0.5)'
        ctx.lineWidth = 3
        ctx.strokeText(z.name, p.x, p.y)
        ctx.fillText(z.name, p.x, p.y)
      }

      // Visual ripples & bullet tracers for recent events
      for (const ev of events) {
        const age = opts.now - ev.at
        if (age < 0 || age > 1800) continue
        const t = age / 1800
        const p = this.project(ev.x, 0.9, ev.z)
        if (!p.visible) continue

        if ((ev.type === 'shoot' || ev.type === 'kill' || ev.type === 'npc_kill') && ev.tx !== undefined && ev.tz !== undefined) {
          const end = this.project(ev.tx, 0.9, ev.tz)
          if (end.visible) {
            ctx.strokeStyle = ev.type === 'kill' ? `rgba(255,80,110,${1 - t})` : `rgba(255,220,90,${1 - t})`
            ctx.lineWidth = ev.type === 'kill' ? 4 : 2.5
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(end.x, end.y)
            ctx.stroke()
          }
        }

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
        ctx.arc(p.x, p.y, 14 + t * 52, 0, Math.PI * 2)
        ctx.stroke()
      }

      // Floating colored player nameplates above heads on TV!
      if (opts.isTV && opts.showTVNames) {
        for (const a of actors) {
          if (!a.name) continue
          const rig = this.rigs.get(a.i)
          const rx = rig ? rig.x : a.x
          const rz = rig ? rig.z : a.z
          const head = this.project(rx, a.alive ? 1.92 : 0.7, rz)
          if (!head.visible) continue
          if (a.alive) {
            this.drawNamePill(head.x, head.y, a.name, a.color || '#ffffff', !!a.bot)
            if (a.action === 2) {
              ctx.font = '900 16px system-ui'
              ctx.textAlign = 'center'
              ctx.fillStyle = '#fde047'
              ctx.fillText('♪', head.x, head.y - 34)
            }
          } else if (opts.now - a.deathAt < 6500) {
            ctx.font = '800 12px "PingFang HK", system-ui, sans-serif'
            ctx.textAlign = 'center'
            ctx.fillStyle = 'rgba(255, 120, 140, 0.92)'
            ctx.fillText(`✕ ${a.name}`, head.x, head.y)
          }
        }
      }
      return
    }

    // 2. Phone Player HUD Overlay (NO other players' names!)
    // Green loot prompt above nearest item
    if (opts.nearLootId >= 0) {
      const item = map.loot[opts.nearLootId]
      if (item) {
        const p = this.project(item.x, item.y + 0.55, item.z)
        if (p.visible) {
          ctx.font = '800 13px "PingFang HK", system-ui, sans-serif'
          const label = `${item.label} (+${item.points})`
          const tw = ctx.measureText(label).width
          ctx.beginPath()
          if (ctx.roundRect) ctx.roundRect(p.x - tw / 2 - 10, p.y - 16, tw + 20, 26, 13)
          else ctx.rect(p.x - tw / 2 - 10, p.y - 16, tw + 20, 26)
          ctx.fillStyle = 'rgba(12, 34, 24, 0.88)'
          ctx.fill()
          ctx.lineWidth = 2
          ctx.strokeStyle = item.points === 3 ? '#fde047' : '#4ade80'
          ctx.stroke()
          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'
          ctx.fillStyle = item.points === 3 ? '#fef08a' : '#86efac'
          ctx.fillText(label, p.x, p.y - 3)
        }
      }
    }

    // Floating ♪ whistle cue on any nearby whistling actor
    for (const a of actors) {
      if (!a.alive || a.action !== 2 || a.i === opts.snap.mySlot) continue
      const rig = this.rigs.get(a.i)
      const rx = rig ? rig.x : a.x
      const rz = rig ? rig.z : a.z
      if (opts.localPose && dist2(opts.localPose.x, opts.localPose.z, rx, rz) > RULES.WHISTLE_SOUND_RANGE) continue
      const p = this.project(rx, 2.0, rz)
      if (p.visible) {
        ctx.font = '900 20px system-ui'
        ctx.textAlign = 'center'
        ctx.fillStyle = '#fde047'
        ctx.fillText('♪', p.x, p.y)
      }
    }

    // Target reticle / crosshair when weapon drawn or stab target in range
    const cx = w / 2
    const cy = h / 2
    const drawn = !!opts.snap.self?.weaponDrawn
    const locked = drawn ? opts.aimTargetSlot >= 0 : opts.stabTargetSlot >= 0
    if (drawn || locked) {
      const col = locked ? '#ff5470' : '#fde047'
      ctx.strokeStyle = col
      ctx.lineWidth = 2.4
      ctx.beginPath()
      ctx.arc(cx, cy, drawn ? 14 : 9, 0, Math.PI * 2)
      ctx.stroke()
      if (drawn) {
        ctx.beginPath()
        ctx.moveTo(cx - 20, cy)
        ctx.lineTo(cx - 8, cy)
        ctx.moveTo(cx + 8, cy)
        ctx.lineTo(cx + 20, cy)
        ctx.moveTo(cx, cy - 20)
        ctx.lineTo(cx, cy - 8)
        ctx.moveTo(cx, cy + 8)
        ctx.lineTo(cx, cy + 20)
        ctx.stroke()
      }
    } else {
      ctx.fillStyle = 'rgba(255,255,255,0.65)'
      ctx.beginPath()
      ctx.arc(cx, cy, 2.5, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  render(opts: SceneRenderOpts, map: MapData, dt: number) {
    this.loadMap(map, opts.isTV)

    // Animate loot bobbing + taken visibility + highlight nearest
    const taken = new Set(opts.snap.takenLoot ?? [])
    const sec = opts.now * 0.0025
    for (const [id, lm] of this.lootMeshes.entries()) {
      const isTaken = taken.has(id)
      lm.group.visible = !isTaken
      if (!isTaken) {
        const isNear = id === opts.nearLootId
        lm.group.position.y = lm.baseY + Math.sin(sec + id) * 0.05
        lm.group.rotation.y = sec * 0.6 + id
        lm.ring.scale.setScalar(isNear ? 1.45 + Math.sin(sec * 3) * 0.14 : 0.85)
        const rMat = lm.ring.material as THREE.MeshBasicMaterial
        rMat.opacity = isNear ? 0.95 : 0.32
      }
    }

    // Subtle festive animations
    if (this.fireLight) {
      this.fireLight.intensity = 2.1 + Math.sin(opts.now * 0.015) * 0.35
    }
    if (this.treeLights.length > 0) {
      this.treeLights[0].rotation.y = opts.now * 0.0012
    }

    this.syncActors(opts.snap.actors ?? [], dt, opts.snap.mySlot, opts.isTV, opts.thirdPerson, opts.localPose)
    this.updateCamera(opts, map)
    this.renderer.render(this.scene, this.camera)
    this.drawOverlay(opts, map)
  }

  dispose() {
    this.resizeObs.disconnect()
    this.renderer.dispose()
  }
}
