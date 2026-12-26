// Zero-dependency Web Audio synthesizer (iOS Safari unlock-safe)
class SoundEngine {
  private ctx: AudioContext | null = null
  private noiseBuf: AudioBuffer | null = null
  muted = localStorage.getItem('an_mute') === '1'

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

  private getNoise(): AudioBuffer | null {
    if (!this.ctx) return null
    if (!this.noiseBuf) {
      const len = Math.floor(this.ctx.sampleRate * 0.35)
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

  steal(points = 1, gainScale = 1) {
    const v = 0.085 * gainScale
    this.tone(660, 880, 0.09, v, 'triangle', 0)
    this.tone(880, 1174, 0.12, v, 'triangle', 0.06)
    if (points >= 3) this.tone(1318, 1760, 0.18, v * 1.1, 'sine', 0.12)
  }

  whistle(gainScale = 1) {
    const v = 0.075 * gainScale
    this.tone(1180, 1520, 0.18, v, 'sine', 0)
    this.tone(1480, 1120, 0.22, v, 'sine', 0.2)
  }

  gunshot(gainScale = 1) {
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return
    const buf = this.getNoise()
    if (!buf) return
    const now = this.ctx.currentTime
    const src = this.ctx.createBufferSource()
    src.buffer = buf
    const filter = this.ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(1800, now)
    filter.frequency.exponentialRampToValueAtTime(220, now + 0.24)
    const gain = this.ctx.createGain()
    gain.gain.setValueAtTime(0.28 * gainScale, now)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.26)
    src.connect(filter)
    filter.connect(gain)
    gain.connect(this.ctx.destination)
    src.start(now)
    src.stop(now + 0.28)
    this.tone(180, 52, 0.16, 0.18 * gainScale, 'sawtooth', 0)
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
    filter.frequency.setValueAtTime(2600, now)
    filter.frequency.exponentialRampToValueAtTime(600, now + 0.12)
    const gain = this.ctx.createGain()
    gain.gain.setValueAtTime(0.16 * gainScale, now)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14)
    src.connect(filter)
    filter.connect(gain)
    gain.connect(this.ctx.destination)
    src.start(now)
    src.stop(now + 0.16)
  }

  kill() {
    this.tone(240, 85, 0.28, 0.14, 'sawtooth', 0)
    this.tone(520, 390, 0.22, 0.09, 'triangle', 0.05)
  }

  elim() {
    this.tone(155, 78, 0.55, 0.16, 'sawtooth', 0)
    this.tone(311, 233, 0.45, 0.1, 'triangle', 0.08)
  }

  tick(urgent = false) {
    this.tone(urgent ? 880 : 620, urgent ? 920 : 620, 0.06, urgent ? 0.07 : 0.04, 'sine', 0)
  }

  victory() {
    this.tone(523, 523, 0.18, 0.09, 'triangle', 0)
    this.tone(659, 659, 0.18, 0.09, 'triangle', 0.12)
    this.tone(784, 784, 0.22, 0.1, 'triangle', 0.24)
    this.tone(1046, 1046, 0.42, 0.11, 'triangle', 0.36)
  }
}

export const sfx = new SoundEngine()
