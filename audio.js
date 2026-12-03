/**
 * audio.js - Modul Sintesis Efek Suara Web Audio API
 * Dibuat murni menggunakan osilator bawaan browser tanpa file audio eksternal.
 * Menghasilkan efek suara pukulan, kritikal, koin, beli, bos, shield, dan Chrono Freeze.
 */

class SoundSystem {
  constructor() {
    this.ctx = null;
    this.isMuted = false;
    this.volume = 0.3;

    // Muat preferensi suara dari localStorage dengan aman
    try {
      const savedMute = localStorage.getItem('tap_adventure_mute');
      if (savedMute !== null) this.isMuted = savedMute === 'true';
    } catch (e) {}
  }

  // Inisialisasi AudioContext pada interaksi pertama (kebijakan autoplay browser)
  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    try {
      localStorage.setItem('tap_adventure_mute', String(this.isMuted));
    } catch (e) {}
    return this.isMuted;
  }

  // Helper internal memutar satu nada osilator dengan envelope anti-klik
  playTone(type, startFreq, endFreq, duration, volumeScale = 0.6, delay = 0) {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, now);
    if (endFreq !== startFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }

    gain.gain.setValueAtTime(this.volume * volumeScale, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + duration);
  }

  // Suara pukulan normal (thud tumpul bernada cepat turun)
  playHit() {
    this.playTone('triangle', 140, 30, 0.08, 0.8);
  }

  // Suara pukulan kritikal (crunch logam + nada lebih tajam)
  playCrit() {
    this.playTone('sawtooth', 320, 90, 0.16, 1.0);
  }

  // Suara ketukan tertahan perisai atau mengenai titik kelemahan Shield
  playShieldHit(isWeakSpot = false) {
    if (isWeakSpot) {
      this.playTone('triangle', 520, 880, 0.09, 0.55);
    } else {
      this.playTone('square', 110, 85, 0.06, 0.3);
    }
  }

  // Suara pecahan kristal perisai ketika seluruh titik kelemahan hancur
  playShieldBreak() {
    this.playTone('sawtooth', 460, 120, 0.22, 0.75, 0);
    this.playTone('triangle', 920, 260, 0.25, 0.65, 0.03);
  }

  // Suara aktivasi skill Chrono Freeze (denyut waktu turun jernih)
  playChronoFreeze() {
    this.playTone('sine', 960, 360, 0.3, 0.65, 0);
    this.playTone('triangle', 640, 240, 0.28, 0.45, 0.05);
  }

  // Suara gemerincing koin (dua nada jernih tinggi berturut-turut)
  playCoin() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(987.77, now);
    osc.frequency.setValueAtTime(1318.51, now + 0.06);

    gain.gain.setValueAtTime(this.volume * 0.45, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.22);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.22);
  }

  // Suara membeli perlengkapan atau skill (arpeggio naik singkat)
  playBuy() {
    const notes = [440, 554.37, 659.25];
    notes.forEach((freq, idx) => {
      this.playTone('triangle', freq, freq, 0.12, 0.5, idx * 0.04);
    });
  }

  // Suara peringatan kemunculan Boss
  playBossSpawn() {
    this.playTone('sawtooth', 95, 58, 0.45, 0.7);
  }

  // Suara kemenangan mengalahkan Boss (akord megah 4 nada)
  playBossVictory() {
    const notes = [392.0, 493.88, 587.33, 783.99];
    notes.forEach((freq, idx) => {
      this.playTone('triangle', freq, freq, 0.22, 0.55, idx * 0.07);
    });
  }

  // Suara kegagalan waktu habis melawan Boss
  playBossDefeat() {
    this.playTone('sawtooth', 190, 95, 0.28, 0.55, 0);
    this.playTone('sawtooth', 140, 65, 0.38, 0.55, 0.18);
  }

  // Suara kemenangan monster tumbang
  playMonsterDead() {
    this.playTone('sine', 220, 80, 0.25, 0.6);
  }
}

// Inisialisasi instance global
const audio = new SoundSystem();
