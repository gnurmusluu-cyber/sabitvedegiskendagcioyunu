/**
 * Kod Zirvesi – Web Audio API Ses Efekt Motoru
 * Harici ses dosyası gerektirmez; tüm efektler tarayıcıda gerçek zamanlı sentezlenir.
 */
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  _ensureContext() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    return this.muted;
  }

  toggleMute() {
    this.muted = !this.muted;
    if (!this.muted) {
      this.click();
    }
    return this.muted;
  }

  isMuted() {
    return this.muted;
  }

  _tone(freq, duration, type = "sine", volume = 0.14, delay = 0, endFreq = null) {
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  _noise(duration, filterFreq = 800, volume = 0.15, delay = 0) {
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const sampleRate = ctx.sampleRate;
    const bufferSize = Math.floor(sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(filterFreq, now);
    filter.Q.setValueAtTime(1.2, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start(now);
    source.stop(now + duration + 0.02);
  }

  click() {
    this._tone(580, 0.06, "triangle", 0.08, 0, 720);
  }

  /** Kanca fırlatma ve tutunma sesi */
  hookThrow() {
    this._noise(0.11, 2400, 0.08, 0);
    this._tone(340, 0.12, "sawtooth", 0.07, 0.01, 980);
    // Metalik tık sesi (kanca tutunma)
    this._tone(1320, 0.09, "triangle", 0.12, 0.12, 1680);
    this._tone(1980, 0.07, "sine", 0.08, 0.14, 1540);
  }

  /** Doğru cevap & yukarı tırmanma melodisi */
  climbSuccess(combo = 1) {
    const semitoneBoost = Math.min(combo - 1, 6);
    const mult = Math.pow(2, semitoneBoost / 12);
    this.hookThrow();
    this._tone(523.25 * mult, 0.14, "triangle", 0.14, 0.14);
    this._tone(659.25 * mult, 0.14, "triangle", 0.14, 0.24);
    this._tone(783.99 * mult, 0.22, "sine", 0.16, 0.34);
  }

  /** 3+ veya 5+ kombo ateşi aktifleşme efekti */
  comboFire(superMode = false) {
    this._noise(0.28, superMode ? 1800 : 1200, 0.12, 0.05);
    const base = superMode ? 587.33 : 440;
    this._tone(base, 0.16, "sawtooth", 0.09, 0.05, base * 1.5);
    this._tone(base * 1.25, 0.18, "triangle", 0.12, 0.14, base * 2);
    this._tone(base * 1.5, 0.28, "sine", 0.14, 0.22, base * 2.5);
  }

  /** Çürük kaya kırılması ve kayıp düşme */
  rockCrack() {
    // Kaya çatırtısı
    this._noise(0.22, 420, 0.22, 0);
    this._tone(160, 0.18, "sawtooth", 0.15, 0, 55);
    // Düşen taş tıkırtıları
    this._noise(0.14, 650, 0.14, 0.16);
    this._tone(120, 0.12, "square", 0.08, 0.22, 65);
    // Halat gerilme & kayma
    this._tone(420, 0.28, "triangle", 0.12, 0.18, 175);
  }

  /** Çelik Kanca (Kalkan) darbe engelleme sesi */
  shieldBlock() {
    this._tone(880, 0.18, "triangle", 0.14, 0, 1180);
    this._tone(1320, 0.26, "sine", 0.13, 0.05, 1760);
    this._noise(0.08, 3200, 0.09, 0.02);
  }

  /** Çürük Kaya Dedektörü (50:50) sonar + taş kırma */
  detector5050() {
    this._tone(960, 0.12, "sine", 0.12, 0, 1440);
    this._tone(1440, 0.12, "sine", 0.10, 0.12, 960);
    this._noise(0.14, 520, 0.16, 0.22);
    this._noise(0.14, 460, 0.16, 0.34);
  }

  /** Zirve fanfarı + rüzgâr + havai fişekler */
  summitFanfare() {
    // Zirve rüzgârı esintisi
    this._noise(0.7, 900, 0.07, 0);
    // Zafer fanfarı (C5 - E5 - G5 - C6)
    const notes = [
      { f: 523.25, t: 0.05, d: 0.18 },
      { f: 659.25, t: 0.2, d: 0.18 },
      { f: 783.99, t: 0.35, d: 0.18 },
      { f: 1046.5, t: 0.52, d: 0.45 },
      { f: 783.99, t: 0.78, d: 0.15 },
      { f: 1046.5, t: 0.94, d: 0.55 }
    ];
    for (const n of notes) {
      this._tone(n.f, n.d, "triangle", 0.15, n.t);
      this._tone(n.f * 0.5, n.d, "sine", 0.09, n.t);
    }
    // Havai fişek patlamaları
    this._noise(0.22, 1600, 0.14, 0.65);
    this._noise(0.25, 2200, 0.12, 1.05);
    this._noise(0.22, 1900, 0.13, 1.45);
  }

  /** Kamp alanına yerleşme (3 halat bittiğinde sıcak kapanış) */
  campFinish() {
    this._tone(392.0, 0.24, "triangle", 0.12, 0.05);
    this._tone(329.63, 0.24, "triangle", 0.12, 0.26);
    this._tone(261.63, 0.45, "sine", 0.14, 0.48);
  }
}

export const sound = new SoundEngine();
