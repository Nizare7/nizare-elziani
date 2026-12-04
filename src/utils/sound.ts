class MechanicalSoundEngine {
  private ctx: AudioContext | null = null;
  private enabled: boolean = false;
  private noiseBuffer: AudioBuffer | null = null;

  constructor() {
    if (typeof window !== 'undefined') {
      this.enabled = localStorage.getItem('te-sfx') === 'true';
      (window as any).__teSfx = this;
    }
  }

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  private getNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer) return this.noiseBuffer;
    const bufferSize = Math.floor(ctx.sampleRate * 0.08);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buffer;
    return buffer;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public toggle(): boolean {
    this.enabled = !this.enabled;
    if (typeof window !== 'undefined') {
      localStorage.setItem('te-sfx', String(this.enabled));
    }
    if (this.enabled) {
      this.playClick(620);
    }
    return this.enabled;
  }

  // 1. Switch meccanico standard (Navbar, link, pulsanti progetto)
  public playClick(freq: number = 420) {
    if (!this.enabled) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(85, now + 0.024);

      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.024);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.028);
    } catch {
      // Ignora errori se bloccato dal browser
    }
  }

  // 2. Interruttore slider fisico (attrito di scorrimento + scatto meccanico secco)
  public playSwitch(toDark: boolean) {
    if (!this.enabled) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;

      const now = ctx.currentTime;

      // Fase A: Micro-attrito della slitta che scorre (0 -> 15ms)
      const noise = ctx.createBufferSource();
      noise.buffer = this.getNoiseBuffer(ctx);

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(toDark ? 2400 : 2800, now);
      filter.Q.setValueAtTime(3.2, now);

      const slideGain = ctx.createGain();
      slideGain.gain.setValueAtTime(0.001, now);
      slideGain.gain.linearRampToValueAtTime(0.16, now + 0.005);
      slideGain.gain.exponentialRampToValueAtTime(0.001, now + 0.016);

      noise.connect(filter);
      filter.connect(slideGain);
      slideGain.connect(ctx.destination);
      noise.start(now);
      noise.stop(now + 0.018);

      // Fase B: Scatto secco del fermo a fine corsa (+15ms)
      const snapTime = now + 0.015;
      const snapOsc = ctx.createOscillator();
      const snapGain = ctx.createGain();

      snapOsc.type = 'triangle';
      snapOsc.frequency.setValueAtTime(toDark ? 980 : 1240, snapTime);
      snapOsc.frequency.exponentialRampToValueAtTime(140, snapTime + 0.016);

      snapGain.gain.setValueAtTime(0.22, snapTime);
      snapGain.gain.exponentialRampToValueAtTime(0.001, snapTime + 0.018);

      snapOsc.connect(snapGain);
      snapGain.connect(ctx.destination);
      snapOsc.start(snapTime);
      snapOsc.stop(snapTime + 0.02);
    } catch {
      // Ignora errori se bloccato dal browser
    }
  }

  // 3. Pad percussivo stile EP-133 / OP-1 (SkillPad 3x3)
  public playPad(freq: number = 320) {
    if (!this.enabled) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;

      const now = ctx.currentTime;

      const toneOsc = ctx.createOscillator();
      const toneGain = ctx.createGain();
      toneOsc.type = 'sine';
      toneOsc.frequency.setValueAtTime(freq, now);
      toneOsc.frequency.exponentialRampToValueAtTime(freq * 0.72, now + 0.075);

      toneGain.gain.setValueAtTime(0.16, now);
      toneGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

      const punchOsc = ctx.createOscillator();
      const punchGain = ctx.createGain();
      punchOsc.type = 'triangle';
      punchOsc.frequency.setValueAtTime(160, now);
      punchOsc.frequency.exponentialRampToValueAtTime(48, now + 0.03);

      punchGain.gain.setValueAtTime(0.18, now);
      punchGain.gain.exponentialRampToValueAtTime(0.001, now + 0.032);

      toneOsc.connect(toneGain);
      toneGain.connect(ctx.destination);
      punchOsc.connect(punchGain);
      punchGain.connect(ctx.destination);

      toneOsc.start(now);
      toneOsc.stop(now + 0.085);
      punchOsc.start(now);
      punchOsc.stop(now + 0.035);
    } catch {
      // Ignora errori se bloccato dal browser
    }
  }

// 4a. Push-Encoder: pressione sull'asse (onPointerDown)
  public playKnobPress() {
    if (!this.enabled) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(310, now);
      osc.frequency.exponentialRampToValueAtTime(90, now + 0.018);

      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.02);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.022);
    } catch {
      // Ignora errori se bloccato dal browser
    }
  }

  // 4b. Push-Encoder: scatti della ghiera che ruota al rilascio (onClick)
  public playKnobRotate(toIt: boolean) {
    if (!this.enabled) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const offsets = [0, 0.022, 0.046];
      const baseFreq = toIt ? 1100 : 1380;
      const step = toIt ? 140 : -140;

      offsets.forEach((offset, i) => {
        const t = now + offset;
        const isLast = i === offsets.length - 1;
        const freq = baseFreq + i * step;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.45, t + (isLast ? 0.016 : 0.01));

        gain.gain.setValueAtTime(isLast ? 0.16 : 0.09, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + (isLast ? 0.018 : 0.011));

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.02);
      });
    } catch {
      // Ignora errori se bloccato dal browser
    }
  }

  // 5. Selettore rotativo di precisione stile OP-1 / Alps (scatto metallico asciutto + risonanza scocca)
  public playDialDetent(stepIndex: number = 0) {
    if (!this.enabled) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      // Micro-variazione di pitch tra le 3 posizioni (ALL / UNI / IND)
      const scale = [0.94, 1.0, 1.07][stepIndex % 3];

      // 1. Scatto metallico secco della sfera che entra nella sede (9ms)
      const snapOsc = ctx.createOscillator();
      const snapGain = ctx.createGain();
      snapOsc.type = 'triangle';
      snapOsc.frequency.setValueAtTime(1950 * scale, now);
      snapOsc.frequency.exponentialRampToValueAtTime(360 * scale, now + 0.01);

      snapGain.gain.setValueAtTime(0.2, now);
      snapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.012);

      snapOsc.connect(snapGain);
      snapGain.connect(ctx.destination);
      snapOsc.start(now);
      snapOsc.stop(now + 0.014);

      // 2. Risonanza compatta del telaio in alluminio (22ms, asciutta senza coda bassa)
      const bodyOsc = ctx.createOscillator();
      const bodyGain = ctx.createGain();
      bodyOsc.type = 'sine';
      bodyOsc.frequency.setValueAtTime(420 * scale, now + 0.002);
      bodyOsc.frequency.exponentialRampToValueAtTime(135 * scale, now + 0.024);

      bodyGain.gain.setValueAtTime(0.18, now + 0.002);
      bodyGain.gain.exponentialRampToValueAtTime(0.001, now + 0.026);

      bodyOsc.connect(bodyGain);
      bodyGain.connect(ctx.destination);
      bodyOsc.start(now + 0.002);
      bodyOsc.stop(now + 0.028);

      // 3. Micro-attrito metallico della ghiera (12ms)
      const noise = ctx.createBufferSource();
      noise.buffer = this.getNoiseBuffer(ctx);

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(3400 * scale, now);
      filter.Q.setValueAtTime(4.0, now);

      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.14, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.013);

      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(ctx.destination);
      noise.start(now);
      noise.stop(now + 0.015);
    } catch {
      // Ignora errori se bloccato dal browser
    }
  }

  // 6. Easter Egg: suono reale teletrasporto Minecraft (con fallback synth)
  public playEndermanTeleport() {
    if (!this.enabled) return;
    try {
      const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
      const audio = new Audio(`${base}/sounds/ender-teleport.mp3`);
      audio.volume = 0.65;
      audio.play().catch(() => {
        this.playEndermanTeleportSynth();
      });
    } catch {
      this.playEndermanTeleportSynth();
    }
  }

  private playEndermanTeleportSynth() {
    try {
      const ctx = this.getContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(62, now + 0.085);
      osc.frequency.exponentialRampToValueAtTime(420, now + 0.23);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.28, now + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.26);
    } catch {
      // Ignora errori se bloccato dal browser
    }
  }

}

export const sfx = new MechanicalSoundEngine();