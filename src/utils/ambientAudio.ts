/**
 * Lightweight procedural Web Audio synthesizer producing a warm Carnatic
 * tanpura-inspired Sa-Pa-Sa drone and subtle auspicious temple bell chime.
 * Zero external audio assets needed — works immediately offline and on WhatsApp.
 */
class AmbientTempleAudio {
  private ctx: AudioContext | null = null
  private masterGain: GainNode | null = null
  private oscillators: OscillatorNode[] = []
  private chimeTimer: number | null = null
  private running = false

  start(): boolean {
    if (this.running) return true
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (!AudioCtx) return false

      this.ctx = new AudioCtx()
      this.masterGain = this.ctx.createGain()
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime)
      this.masterGain.connect(this.ctx.destination)

      // Gentle low-pass filter for warm temple ambience
      const filter = this.ctx.createBiquadFilter()
      filter.type = 'lowpass'
      filter.frequency.setValueAtTime(520, this.ctx.currentTime)
      filter.Q.setValueAtTime(1.2, this.ctx.currentTime)
      filter.connect(this.masterGain)

      // Soft Sa - Pa - Sa (C3, G3, C4) harmonic tanpura pad
      const freqs = [130.81, 196.0, 261.63]
      this.oscillators = freqs.map((f, i) => {
        const osc = this.ctx!.createOscillator()
        const g = this.ctx!.createGain()
        osc.type = i === 1 ? 'triangle' : 'sine'
        osc.frequency.setValueAtTime(f, this.ctx!.currentTime)
        g.gain.setValueAtTime(i === 0 ? 0.16 : i === 1 ? 0.08 : 0.05, this.ctx!.currentTime)

        // Subtle breathing vibrato
        const lfo = this.ctx!.createOscillator()
        const lfoGain = this.ctx!.createGain()
        lfo.frequency.setValueAtTime(0.14 + i * 0.06, this.ctx!.currentTime)
        lfoGain.gain.setValueAtTime(0.6, this.ctx!.currentTime)
        lfo.connect(lfoGain)
        lfoGain.connect(osc.frequency)
        lfo.start()

        osc.connect(g)
        g.connect(filter)
        osc.start()
        return osc
      })

      this.masterGain.gain.exponentialRampToValueAtTime(0.16, this.ctx.currentTime + 1.8)
      this.running = true

      // Play welcoming temple bell chime on start & periodically
      this.playBellChime()
      this.chimeTimer = window.setInterval(() => {
        if (this.running) this.playBellChime()
      }, 9000)

      return true
    } catch {
      return false
    }
  }

  playBellChime() {
    if (!this.ctx || !this.masterGain) return
    const now = this.ctx.currentTime
    // Authentic brass temple bell overtones
    const partials = [
      { freq: 523.25, amp: 0.14, decay: 3.4 },
      { freq: 1046.5, amp: 0.07, decay: 2.2 },
      { freq: 1567.98, amp: 0.035, decay: 1.4 },
    ]
    partials.forEach(({ freq, amp, decay }) => {
      const osc = this.ctx!.createOscillator()
      const gain = this.ctx!.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, now)
      gain.gain.setValueAtTime(0.0001, now)
      gain.gain.exponentialRampToValueAtTime(amp, now + 0.025)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + decay)
      osc.connect(gain)
      gain.connect(this.masterGain!)
      osc.start(now)
      osc.stop(now + decay + 0.1)
    })
  }

  stop() {
    if (!this.running || !this.ctx || !this.masterGain) return
    if (this.chimeTimer) {
      clearInterval(this.chimeTimer)
      this.chimeTimer = null
    }
    const now = this.ctx.currentTime
    this.masterGain.gain.cancelScheduledValues(now)
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now)
    this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6)
    const oldOsc = this.oscillators
    const oldCtx = this.ctx
    setTimeout(() => {
      oldOsc.forEach((o) => {
        try {
          o.stop()
        } catch {
          // ignore
        }
      })
      oldCtx.close().catch(() => {})
    }, 680)
    this.oscillators = []
    this.ctx = null
    this.masterGain = null
    this.running = false
  }

  toggle(): boolean {
    if (this.running) {
      this.stop()
      return false
    }
    return this.start()
  }
}

export const ambientAudio = new AmbientTempleAudio()
