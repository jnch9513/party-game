import type { MapId } from '../shared/types'

// Zero-dependency Web Audio synthesizer + dynamic stealth/festive BGM (iOS Safari unlock-safe)
class SoundEngine {
  private ctx: AudioContext | null = null
  private noiseBuf: AudioBuffer | null = null
  private bgmTimer: ReturnType<typeof setInterval> | null = null
  private bgmStep = 0
  private bgmMap: MapId = 'christmas'
  private bgmUrgent = false
  private bgmActive = false
  private bgmGainScale = 1

  muted = localStorage.getItem('an_mute') === '1'
  bgmMuted = localStorage.getItem('an_bgm_mute') === '1'

  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (!AC) return
      this.ctx = new AC()
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {})
    }
  }

  toggleMute(): boolean {
    this.muted = !this.muted
    try {
      localStorage.setItem('an_mute', this.muted ? '1' : '0')
    } catch {}
    return this.muted
  }

  toggleBgm(): boolean {
    this.bgmMuted = !this.bgmMuted
    try {
      localStorage.setItem('an_bgm_mute', this.bgmMuted ? '1' : '0')
    } catch {}
    return this.bgmMuted
  }

  startBgm(mapId: MapId, isTV: boolean) {
    this.bgmMap = mapId
    this.bgmGainScale = isTV ? 1.0 : 0.45
    if (this.bgmActive) return
    this.bgmActive = true
    this.bgmStep = 0
    this.bgmTimer = setInterval(() => this.tickBgm(), 240)
  }

  setBgmUrgent(urgent: boolean) {
    this.bgmUrgent = urgent
  }

  stopBgm() {
    this.bgmActive = false
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer)
      this.bgmTimer = null
    }
  }

  private tickBgm() {
    if (!this.bgmActive || this.muted || this.bgmMuted || !this.ctx || this.ctx.state !== 'running') return
    const s = this.bgmStep++ % 16
    const vol = 0.042 * this.bgmGainScale

    // Sneaky pizzicato walking bassline (distinct motif per map!)
    const bassMap: Record<MapId, number[]> = {
      christmas: [196, 0, 246.9, 0, 293.7, 0, 246.9, 220, 174.6, 0, 220, 0, 261.6, 0, 246.9, 196],
      office: [130.8, 0, 155.6, 0, 196, 0, 185, 155.6, 130.8, 0, 174.6, 0, 196, 0, 155.6, 146.8],
      gas: [110, 0, 110, 130.8, 146.8, 0, 130.8, 0, 98, 0, 110, 123.5, 130.8, 0, 110, 0],
    }
    const bellMap: Record<MapId, number[]> = {
      christmas: [784, 0, 0, 659, 587, 0, 659, 0, 784, 0, 880, 0, 784, 0, 659, 0],
      office: [0, 0, 523.3, 0, 0, 622.3, 0, 0, 0, 0, 587.3, 0, 0, 466.2, 0, 0],
      gas: [440, 0, 0, 0, 523.3, 0, 0, 0, 392, 0, 0, 0, 493.9, 0, 0, 0],
    }

    const bass = bassMap[this.bgmMap][s]
    if (bass > 0) {
      this.tone(bass, bass * 0.98, 0.16, vol * 1.15, 'triangle', 0)
    }

    const bell = bellMap[this.bgmMap][s]
    if (bell > 0) {
      this.tone(bell, bell, 0.24, vol * (this.bgmMap === 'christmas' ? 0.8 : 0.55), 'sine', 0.01)
    }

    // Dynamic urgency heartbeat & ticking hi-hat during final 12 seconds!
    if (this.bgmUrgent) {
      if (s % 4 === 0) {
        this.tone(86, 42, 0.14, vol * 2.8, 'sine', 0)
        this.tone(72, 38, 0.12, vol * 2.1, 'sine', 0.13)
      }
      if (s % 2 === 1) {
        this.tone(1800, 1600, 0.035, vol * 0.65, 'square', 0)
      }
    }
  }

  private getNoise(): AudioBuffer | null {
    if (!this.ctx) return null
    if (!this.noiseBuf) {
      const len = Math.floor(this.ctx.sampleRate * 0.4)
      this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate)
      const data = this.noiseBuf.getChannelData(0)
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1
    }
    return this.noiseBuf
  }

  private tone(freq: number, endFreq: number, dur: number, vol = 0.08, type: OscillatorType = 'sine', delay = 0) {
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return
    const now = this.ctx.currentTime + delay
    const osc = this.ctx.createOscillator()
    const gain = this.ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, now)
    if (endFreq !== freq) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + dur)
    gain.gain.setValueAtTime(vol, now)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur)
    osc.connect(gain)
    gain.connect(this.ctx.destination)
    osc.start(now)
    osc.stop(now + dur + 0.01)
  }

  footstep(sprint = false) {
    const pitch = sprint ? 145 + Math.random() * 25 : 105 + Math.random() * 20
    this.tone(pitch, 58, 0.055, sprint ? 0.048 : 0.025, 'triangle', 0)
  }

  draw() {
    // Crisp metallic slide rack
    this.tone(920, 1480, 0.045, 0.065, 'square', 0)
    this.tone(1620, 1180, 0.055, 0.055, 'triangle', 0.05)
  }

  holster() {
    this.tone(440, 260, 0.06, 0.045, 'triangle', 0)
  }

  steal(points = 1, gainScale = 1, hot = false) {
    const v = 0.09 * gainScale
    this.tone(660, 880, 0.085, v, 'triangle', 0)
    this.tone(880, 1174, 0.11, v, 'triangle', 0.055)
    if (points >= 3 || hot) {
      this.tone(1318, 1760, 0.18, v * 1.15, 'sine', 0.11)
    }
    if (hot) {
      this.tone(1760, 2093, 0.24, v * 1.2, 'sine', 0.17)
    }
  }

  whistle(gainScale = 1) {
    const v = 0.085 * gainScale
    this.tone(1180, 1560, 0.17, v, 'sine', 0)
    this.tone(1520, 1100, 0.23, v, 'sine', 0.19)
  }

  gunshot(gainScale = 1) {
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return
    const buf = this.getNoise()
    if (!buf) return
    const now = this.ctx.currentTime
    // Crisp transient crack + room boom
    const src = this.ctx.createBufferSource()
    src.buffer = buf
    const filter = this.ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(2400, now)
    filter.frequency.exponentialRampToValueAtTime(180, now + 0.28)
    const gain = this.ctx.createGain()
    gain.gain.setValueAtTime(0.32 * gainScale, now)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3)
    src.connect(filter)
    filter.connect(gain)
    gain.connect(this.ctx.destination)
    src.start(now)
    src.stop(now + 0.32)
    // Punchy sub-bass kick
    this.tone(210, 45, 0.18, 0.22 * gainScale, 'sawtooth', 0)
    // Subtle slapback echo
    this.tone(140, 62, 0.14, 0.06 * gainScale, 'triangle', 0.09)
  }

  stab(gainScale = 1) {
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return
    const buf = this.getNoise()
    if (!buf) return
    const now = this.ctx.currentTime
    const src = this.ctx.createBufferSource()
    src.buffer = buf
    const filter = this.ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.setValueAtTime(3000, now)
    filter.frequency.exponentialRampToValueAtTime(520, now + 0.13)
    const gain = this.ctx.createGain()
    gain.gain.setValueAtTime(0.18 * gainScale, now)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.15)
    src.connect(filter)
    filter.connect(gain)
    gain.connect(this.ctx.destination)
    src.start(now)
    src.stop(now + 0.17)
    this.tone(260, 110, 0.09, 0.09 * gainScale, 'triangle', 0.02)
  }

  kill() {
    this.tone(260, 92, 0.32, 0.15, 'sawtooth', 0)
    this.tone(587, 440, 0.24, 0.1, 'triangle', 0.04)
    this.tone(880, 659, 0.28, 0.08, 'sine', 0.1)
  }

  penalty() {
    // Distinct comedic error buzzer when killing an innocent NPC!
    this.tone(220, 175, 0.16, 0.16, 'sawtooth', 0)
    this.tone(165, 110, 0.32, 0.18, 'sawtooth', 0.15)
    this.tone(110, 82, 0.22, 0.12, 'square', 0.28)
  }

  elim() {
    this.tone(146.8, 73.4, 0.65, 0.19, 'sawtooth', 0)
    this.tone(293.7, 220, 0.5, 0.11, 'triangle', 0.06)
    this.tone(440, 311, 0.45, 0.08, 'sine', 0.14)
  }

  tick(urgent = false) {
    this.tone(urgent ? 940 : 620, urgent ? 980 : 620, 0.065, urgent ? 0.085 : 0.045, 'sine', 0)
  }

  victory() {
    this.tone(523.3, 523.3, 0.18, 0.1, 'triangle', 0)
    this.tone(659.3, 659.3, 0.18, 0.1, 'triangle', 0.12)
    this.tone(784.0, 784.0, 0.22, 0.11, 'triangle', 0.24)
    this.tone(1046.5, 1046.5, 0.5, 0.13, 'triangle', 0.36)
    this.tone(784.0, 784.0, 0.45, 0.07, 'sine', 0.36)
  }
}

export const sfx = new SoundEngine()
