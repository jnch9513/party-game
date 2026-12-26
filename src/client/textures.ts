import * as THREE from 'three'

const cache = new Map<string, THREE.CanvasTexture>()

function makeCanvas(w: number, h: number, draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void, repeatX = 1, repeatY = 1): THREE.CanvasTexture {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')!
  draw(ctx, w, h)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(repeatX, repeatY)
  tex.anisotropy = 4
  return tex
}

function hexStr(n: number): string {
  return '#' + n.toString(16).padStart(6, '0')
}

export function getWoodFloorTexture(repeatX = 10, repeatY = 8): THREE.CanvasTexture {
  const key = `wood:${repeatX}:${repeatY}`
  const hit = cache.get(key)
  if (hit) return hit
  const tex = makeCanvas(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#8d6241'
      ctx.fillRect(0, 0, w, h)
      const rows = 8
      const rh = h / rows
      const shades = ['#9b6d49', '#875c3c', '#a3754f', '#7d5436', '#946744']
      for (let r = 0; r < rows; r++) {
        const y = r * rh
        const offset = (r % 2) * (w * 0.42)
        for (let col = -1; col < 3; col++) {
          const x = col * (w * 0.5) + offset
          ctx.fillStyle = shades[(r * 3 + col + 4) % shades.length]
          ctx.fillRect(x, y, w * 0.5, rh)
          // Subtle wood grain lines
          ctx.strokeStyle = 'rgba(54, 31, 14, 0.16)'
          ctx.lineWidth = 1
          for (let g = 0; g < 3; g++) {
            ctx.beginPath()
            ctx.moveTo(x + 2, y + 6 + g * 9)
            ctx.lineTo(x + w * 0.5 - 2, y + 7 + g * 9)
            ctx.stroke()
          }
          // Plank bevel seam
          ctx.strokeStyle = 'rgba(42, 24, 12, 0.42)'
          ctx.lineWidth = 1.5
          ctx.strokeRect(x + 0.5, y + 0.5, w * 0.5 - 1, rh - 1)
        }
      }
    },
    repeatX,
    repeatY
  )
  cache.set(key, tex)
  return tex
}

export function getOfficeFloorTexture(repeatX = 12, repeatY = 9): THREE.CanvasTexture {
  const key = `office:${repeatX}:${repeatY}`
  const hit = cache.get(key)
  if (hit) return hit
  const tex = makeCanvas(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#e7ecf3'
      ctx.fillRect(0, 0, w, h)
      const s = 64
      for (let y = 0; y < h; y += s) {
        for (let x = 0; x < w; x += s) {
          const alt = ((x / s + y / s) | 0) % 2 === 0
          ctx.fillStyle = alt ? '#edf1f7' : '#e1e7f0'
          ctx.fillRect(x, y, s, s)
          // Tiny terrazzo flecks
          ctx.fillStyle = 'rgba(100,116,139,0.12)'
          for (let i = 0; i < 6; i++) {
            const fx = x + ((i * 19 + x) % (s - 6)) + 3
            const fy = y + ((i * 29 + y) % (s - 6)) + 3
            ctx.fillRect(fx, fy, 2, 2)
          }
          ctx.strokeStyle = 'rgba(148,163,184,0.28)'
          ctx.lineWidth = 1
          ctx.strokeRect(x + 0.5, y + 0.5, s - 1, s - 1)
        }
      }
    },
    repeatX,
    repeatY
  )
  cache.set(key, tex)
  return tex
}

export function getAsphaltTexture(repeatX = 9, repeatY = 7): THREE.CanvasTexture {
  const key = `asphalt:${repeatX}:${repeatY}`
  const hit = cache.get(key)
  if (hit) return hit
  const tex = makeCanvas(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#333d4b'
      ctx.fillRect(0, 0, w, h)
      // Deterministic speckle
      let seed = 1337
      const rnd = () => {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
        return seed / 4294967296
      }
      for (let i = 0; i < 1600; i++) {
        const x = rnd() * w
        const y = rnd() * h
        const v = rnd() > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.14)'
        ctx.fillStyle = v
        ctx.fillRect(x, y, 2, 2)
      }
    },
    repeatX,
    repeatY
  )
  cache.set(key, tex)
  return tex
}

export function getRugTexture(baseColor: number, isFestive: boolean): THREE.CanvasTexture {
  const key = `rug:${baseColor}:${isFestive ? 1 : 0}`
  const hit = cache.get(key)
  if (hit) return hit
  const base = hexStr(baseColor)
  const tex = makeCanvas(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = base
      ctx.fillRect(0, 0, w, h)
      // Soft woven carpet crosshatch
      ctx.fillStyle = 'rgba(255,255,255,0.05)'
      for (let i = 0; i < w; i += 8) {
        ctx.fillRect(i, 0, 2, h)
        ctx.fillRect(0, i, w, 2)
      }
      if (isFestive) {
        // Ornate gold double-border carpet trim
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.55)'
        ctx.lineWidth = 6
        ctx.strokeRect(12, 12, w - 24, h - 24)
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)'
        ctx.lineWidth = 2
        ctx.strokeRect(22, 22, w - 44, h - 44)
        // Corner diamonds
        ctx.fillStyle = 'rgba(253, 224, 71, 0.45)'
        for (const [cx, cy] of [
          [28, 28],
          [w - 28, 28],
          [28, h - 28],
          [w - 28, h - 28],
        ]) {
          ctx.beginPath()
          ctx.moveTo(cx, cy - 8)
          ctx.lineTo(cx + 8, cy)
          ctx.lineTo(cx, cy + 8)
          ctx.lineTo(cx - 8, cy)
          ctx.closePath()
          ctx.fill()
        }
      } else {
        // Subtle modern carpet tile edge
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.12)'
        ctx.lineWidth = 4
        ctx.strokeRect(6, 6, w - 12, h - 12)
      }
    },
    1,
    1
  )
  cache.set(key, tex)
  return tex
}

export function getWallTexture(wallColor: number, accentColor: number, isChristmas: boolean): THREE.CanvasTexture {
  const key = `wall:${wallColor}:${accentColor}:${isChristmas ? 1 : 0}`
  const hit = cache.get(key)
  if (hit) return hit
  const tex = makeCanvas(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = hexStr(wallColor)
      ctx.fillRect(0, 0, w, h)
      // Subtle vertical wallpaper stripes
      ctx.fillStyle = isChristmas ? 'rgba(180, 120, 70, 0.08)' : 'rgba(15, 23, 42, 0.035)'
      for (let x = 0; x < w; x += 24) {
        ctx.fillRect(x, 0, 10, h)
      }
      // Lower wooden wainscoting / baseboard
      const dadoY = Math.round(h * 0.64)
      ctx.fillStyle = isChristmas ? '#734a2e' : '#d8e0ea'
      ctx.fillRect(0, dadoY, w, h - dadoY)
      // Molding strip
      ctx.fillStyle = isChristmas ? '#9c6b44' : hexStr(accentColor)
      ctx.fillRect(0, dadoY - 6, w, 8)
      // Wainscot inset panels
      ctx.strokeStyle = isChristmas ? 'rgba(42, 22, 10, 0.35)' : 'rgba(71, 85, 105, 0.22)'
      ctx.lineWidth = 3
      for (let x = 16; x < w; x += 64) {
        ctx.strokeRect(x, dadoY + 14, 44, h - dadoY - 28)
      }
      // Dark baseboard at very bottom
      ctx.fillStyle = isChristmas ? '#4a2c18' : '#94a3b8'
      ctx.fillRect(0, h - 12, w, 12)
    },
    1,
    1
  )
  cache.set(key, tex)
  return tex
}

export function getBrickTexture(): THREE.CanvasTexture {
  const key = 'brick'
  const hit = cache.get(key)
  if (hit) return hit
  const tex = makeCanvas(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#c9bfb3' // mortar
      ctx.fillRect(0, 0, w, h)
      const rows = 8
      const cols = 4
      const rh = h / rows
      const cw = w / cols
      const tones = ['#963b2c', '#823124', '#a84433', '#7a2f24', '#9e4131']
      for (let r = 0; r < rows; r++) {
        const off = (r % 2) * (cw / 2)
        for (let c = -1; c <= cols; c++) {
          ctx.fillStyle = tones[(r * 5 + c + 6) % tones.length]
          ctx.fillRect(c * cw + off + 2, r * rh + 2, cw - 4, rh - 4)
        }
      }
    },
    2,
    2
  )
  cache.set(key, tex)
  return tex
}
