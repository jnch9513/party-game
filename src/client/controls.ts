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

  sprintToggle = false
  sprintHeld = false

  private abort = new AbortController()

  constructor(
    private touchZone: HTMLElement,
    private stickRing: HTMLElement | null,
    private stickKnob: HTMLElement | null,
    private callbacks: {
      onSteal: () => void
      onStab: () => void
      onGunPrimary: () => void
      onGunToggle: () => void
      onCamToggle: () => void
      onEmote?: () => void
    }
  ) {
    const sig = this.abort.signal

    // Keyboard controls (full simultaneous WASD + Shift + Actions!)
    window.addEventListener(
      'keydown',
      (e) => {
        if (document.activeElement?.tagName === 'INPUT') return
        const k = e.code
        this.keys.add(k)
        if (k === 'KeyE') callbacks.onSteal()
        else if (k === 'KeyQ' || k === 'KeyF') callbacks.onStab()
        else if (k === 'KeyR') callbacks.onGunToggle()
        else if (k === 'KeyC') callbacks.onEmote?.()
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

    window.addEventListener(
      'blur',
      () => {
        this.keys.clear()
        this.resetTouch()
      },
      { signal: sig }
    )

    // Desktop Pointer Lock mouse look + click actions
    document.addEventListener(
      'mousemove',
      (e) => {
        if (document.pointerLockElement === touchZone) {
          this.yawDelta -= e.movementX * 0.0028
          this.pitchDelta -= e.movementY * 0.0022
        }
      },
      { signal: sig }
    )

    touchZone.addEventListener(
      'contextmenu',
      (e) => {
        if (document.pointerLockElement === touchZone) {
          e.preventDefault()
          callbacks.onGunToggle()
        }
      },
      { signal: sig }
    )

    // True Simultaneous Multi-Touch:
    // Left half = floating dynamic joystick (stickId)
    // Right half (non-button) = smooth camera look (lookId)
    // Action buttons = independent pointerdown (never captured or blocked by touchZone!)
    touchZone.addEventListener(
      'pointerdown',
      (e) => {
        const target = e.target as HTMLElement
        if (target.closest('button') || target.closest('.hud-top')) return

        // Desktop mouse click: support drag-look OR Pointer Lock on click
        if (e.pointerType === 'mouse') {
          if (document.pointerLockElement === touchZone) {
            if (e.button === 0) callbacks.onGunPrimary()
            else if (e.button === 2) callbacks.onGunToggle()
            return
          }
          this.lookId = e.pointerId
          this.lookLast = { x: e.clientX, y: e.clientY }
          return
        }

        const rect = touchZone.getBoundingClientRect()
        const relX = (e.clientX - rect.left) / rect.width
        if (relX < 0.46 && this.stickId === null) {
          this.stickId = e.pointerId
          this.stickOrigin = { x: e.clientX, y: e.clientY }
          this.stickVec = { x: 0, y: 0 }
          if (this.stickRing) {
            this.stickRing.classList.add('floating')
            this.stickRing.style.left = `${e.clientX}px`
            this.stickRing.style.top = `${e.clientY}px`
          }
          if (this.stickKnob) {
            this.stickKnob.style.transform = 'translate(0px, 0px)'
          }
        } else if (this.lookId === null) {
          this.lookId = e.pointerId
          this.lookLast = { x: e.clientX, y: e.clientY }
        }
      },
      { signal: sig }
    )

    // Track pointermove/up on window so simultaneous touches NEVER drop if a finger slides near an edge!
    window.addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerId === this.stickId) {
          const maxR = 54
          const dx = e.clientX - this.stickOrigin.x
          const dy = e.clientY - this.stickOrigin.y
          const d = Math.hypot(dx, dy)
          const dead = 5
          if (d < dead) {
            this.stickVec = { x: 0, y: 0 }
            if (this.stickKnob) this.stickKnob.style.transform = 'translate(0px, 0px)'
            return
          }
          const clamped = Math.min(maxR, d)
          const mag = (clamped - dead) / (maxR - dead)
          const nx = (dx / d) * mag
          const ny = (dy / d) * mag
          this.stickVec = { x: nx, y: -ny }
          if (this.stickKnob) {
            this.stickKnob.style.transform = `translate(${(dx / d) * clamped * 0.72}px, ${(dy / d) * clamped * 0.72}px)`
          }
        } else if (e.pointerId === this.lookId) {
          const dx = e.clientX - this.lookLast.x
          const dy = e.clientY - this.lookLast.y
          this.lookLast = { x: e.clientX, y: e.clientY }
          const sens = e.pointerType === 'mouse' ? 0.0052 : 0.0074
          this.yawDelta -= dx * sens
          this.pitchDelta -= dy * (sens * 0.68)
        }
      },
      { signal: sig }
    )

    const release = (e: PointerEvent) => {
      if (e.pointerId === this.stickId) {
        this.stickId = null
        this.stickVec = { x: 0, y: 0 }
        if (this.stickRing) {
          this.stickRing.classList.remove('floating')
          this.stickRing.style.left = ''
          this.stickRing.style.top = ''
        }
        if (this.stickKnob) this.stickKnob.style.transform = 'translate(0px, 0px)'
      } else if (e.pointerId === this.lookId) {
        this.lookId = null
      }
    }
    window.addEventListener('pointerup', release, { signal: sig })
    window.addEventListener('pointercancel', release, { signal: sig })
  }

  private resetTouch() {
    this.stickId = null
    this.lookId = null
    this.stickVec = { x: 0, y: 0 }
    this.sprintHeld = false
    this.sprintToggle = false
    if (this.stickRing) {
      this.stickRing.classList.remove('floating')
      this.stickRing.style.left = ''
      this.stickRing.style.top = ''
    }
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

    const keyYaw = (k('ArrowLeft') - k('ArrowRight')) * dt * 2.4
    const keyPitch = (k('ArrowUp') - k('ArrowDown')) * dt * 1.45
    const out: InputState = {
      moveX,
      moveZ,
      sprint: this.sprintToggle || this.sprintHeld || this.keys.has('ShiftLeft') || this.keys.has('ShiftRight'),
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
