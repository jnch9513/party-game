import { clamp, wrapAngle } from '../shared/rules'

export interface InputState {
  moveX: number // -1..1 (strafe right)
  moveZ: number // -1..1 (forward)
  sprint: boolean
  yawDelta: number
  pitchDelta: number
}

export class GameControls {
  private keys = new Set<string>()
  private stickId: number | null = null
  private stickOrigin = { x: 0, y: 0 }
  private stickVec = { x: 0, y: 0 }
  private lookId: number | null = null
  private lookLast = { x: 0, y: 0 }
  private yawDelta = 0
  private pitchDelta = 0
  sprintHeld = false

  private abort = new AbortController()

  constructor(
    private touchZone: HTMLElement,
    private stickKnob: HTMLElement | null,
    private callbacks: {
      onSteal: () => void
      onStab: () => void
      onGunPrimary: () => void
      onGunToggle: () => void
      onCamToggle: () => void
    }
  ) {
    const sig = this.abort.signal

    window.addEventListener(
      'keydown',
      (e) => {
        if (document.activeElement?.tagName === 'INPUT') return
        const k = e.code
        this.keys.add(k)
        if (k === 'KeyE') callbacks.onSteal()
        else if (k === 'KeyQ' || k === 'KeyF') callbacks.onStab()
        else if (k === 'KeyR') callbacks.onGunToggle()
        else if (k === 'Space') {
          e.preventDefault()
          callbacks.onGunPrimary()
        } else if (k === 'KeyV') callbacks.onCamToggle()
      },
      { signal: sig }
    )

    window.addEventListener(
      'keyup',
      (e) => {
        this.keys.delete(e.code)
      },
      { signal: sig }
    )

    window.addEventListener('blur', () => {
      this.keys.clear()
      this.resetTouch()
    }, { signal: sig })

    touchZone.addEventListener(
      'pointerdown',
      (e) => {
        const target = e.target as HTMLElement
        if (target.closest('button')) return
        const rect = touchZone.getBoundingClientRect()
        const relX = (e.clientX - rect.left) / rect.width
        if (relX < 0.46 && this.stickId === null) {
          this.stickId = e.pointerId
          this.stickOrigin = { x: e.clientX, y: e.clientY }
          this.stickVec = { x: 0, y: 0 }
          try {
            touchZone.setPointerCapture(e.pointerId)
          } catch {}
        } else if (this.lookId === null) {
          this.lookId = e.pointerId
          this.lookLast = { x: e.clientX, y: e.clientY }
          try {
            touchZone.setPointerCapture(e.pointerId)
          } catch {}
        }
      },
      { signal: sig }
    )

    touchZone.addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerId === this.stickId) {
          const maxR = 54
          const dx = e.clientX - this.stickOrigin.x
          const dy = e.clientY - this.stickOrigin.y
          const d = Math.hypot(dx, dy)
          const clamped = Math.min(maxR, d)
          const nx = d > 1 ? (dx / d) * (clamped / maxR) : 0
          const ny = d > 1 ? (dy / d) * (clamped / maxR) : 0
          this.stickVec = { x: nx, y: -ny }
          if (this.stickKnob) {
            this.stickKnob.style.transform = `translate(${nx * 36}px, ${ny * 36}px)`
          }
        } else if (e.pointerId === this.lookId) {
          const dx = e.clientX - this.lookLast.x
          const dy = e.clientY - this.lookLast.y
          this.lookLast = { x: e.clientX, y: e.clientY }
          this.yawDelta -= dx * 0.0068
          this.pitchDelta -= dy * 0.0046
        }
      },
      { signal: sig }
    )

    const release = (e: PointerEvent) => {
      if (e.pointerId === this.stickId) {
        this.stickId = null
        this.stickVec = { x: 0, y: 0 }
        if (this.stickKnob) this.stickKnob.style.transform = 'translate(0px, 0px)'
      } else if (e.pointerId === this.lookId) {
        this.lookId = null
      }
    }
    touchZone.addEventListener('pointerup', release, { signal: sig })
    touchZone.addEventListener('pointercancel', release, { signal: sig })
  }

  private resetTouch() {
    this.stickId = null
    this.lookId = null
    this.stickVec = { x: 0, y: 0 }
    this.sprintHeld = false
    if (this.stickKnob) this.stickKnob.style.transform = 'translate(0px, 0px)'
  }

  sample(dt: number): InputState {
    const k = (code: string) => (this.keys.has(code) ? 1 : 0)
    let moveX = k('KeyD') - k('KeyA') + this.stickVec.x
    let moveZ = k('KeyW') - k('KeyS') + this.stickVec.y
    const len = Math.hypot(moveX, moveZ)
    if (len > 1) {
      moveX /= len
      moveZ /= len
    }

    const keyYaw = (k('ArrowLeft') - k('ArrowRight')) * dt * 2.3
    const keyPitch = (k('ArrowUp') - k('ArrowDown')) * dt * 1.4
    const out: InputState = {
      moveX,
      moveZ,
      sprint: this.sprintHeld || this.keys.has('ShiftLeft') || this.keys.has('ShiftRight'),
      yawDelta: this.yawDelta + keyYaw,
      pitchDelta: this.pitchDelta + keyPitch,
    }
    this.yawDelta = 0
    this.pitchDelta = 0
    return out
  }

  applyLook(pose: { yaw: number; pitch: number }, input: InputState) {
    pose.yaw = wrapAngle(pose.yaw + input.yawDelta)
    pose.pitch = clamp(pose.pitch + input.pitchDelta, -0.58, 0.62)
  }

  destroy() {
    this.abort.abort()
  }
}
