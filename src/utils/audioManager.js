/**
 * audioManager.js  — singleton Web Audio engine
 *
 * Provides:
 *  - Soft looping background melody (Web Audio oscillators).
 *    Falls back gracefully if Web Audio is unavailable.
 *  - On-demand sound effects: pop, blow, cut, chime.
 *  - A single AudioContext shared across all chapter transitions.
 *  - Never autoplays before user interaction.
 *  - sfxEnabled flag controlled by the music player UI.
 *
 * Usage (from any component):
 *   import { audioManager } from '../utils/audioManager';
 *   audioManager.startMusic();   // start/resume looping melody
 *   audioManager.pauseMusic();   // pause
 *   audioManager.playSfx('pop'); // 'pop' | 'blow' | 'cut' | 'chime'
 */

// ── Happy Birthday melody (C major pentatonic, music-box style) ──────────────
// Each entry: [ frequency_hz, duration_seconds ]
const MELODY = [
  // "Happy Birthday to you"
  [523.25, 0.4],   // C5
  [523.25, 0.2],   // C5
  [587.33, 0.5],   // D5
  [523.25, 0.5],   // C5
  [698.46, 0.5],   // F5
  [659.25, 0.9],   // E5
  // "Happy Birthday to you"
  [523.25, 0.4],   // C5
  [523.25, 0.2],   // C5
  [587.33, 0.5],   // D5
  [523.25, 0.5],   // C5
  [783.99, 0.5],   // G5
  [698.46, 0.9],   // F5
  // "Happy Birthday dear Tulasi"
  [523.25, 0.4],   // C5
  [523.25, 0.2],   // C5
  [1046.5, 0.5],   // C6
  [880.00, 0.5],   // A5
  [698.46, 0.5],   // F5
  [659.25, 0.5],   // E5
  [587.33, 0.85],  // D5
  // "Happy Birthday to you"
  [932.33, 0.4],   // Bb5
  [932.33, 0.2],   // Bb5
  [880.00, 0.5],   // A5
  [698.46, 0.5],   // F5
  [783.99, 0.5],   // G5
  [698.46, 1.1],   // F5
  // rest between loops
  [0, 0.6],
];

// ── Singleton state ───────────────────────────────────────────────────────────
let _ctx = null;        // shared AudioContext
let _masterGain = null; // master volume node
let _melodyTimer = null;
let _noteIndex = 0;
let _musicRunning = false;
let _sfxEnabled = true;
let _musicVolume = 0.7; // 0–1 (initial 70%)
let _musicMuted = false;

function getEffectiveGain() {
  return _musicMuted ? 0 : _musicVolume;
}

function getCtx() {
  if (_ctx) return _ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  _ctx = new AC();
  _masterGain = _ctx.createGain();
  _masterGain.gain.setValueAtTime(getEffectiveGain(), _ctx.currentTime);
  _masterGain.connect(_ctx.destination);
  return _ctx;
}

function ensureResumed() {
  const ctx = getCtx();
  if (!ctx) return ctx;
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => { });
  }
  return ctx;
}

// ── Music-box note playback ────────────────────────────────────────────────────
function scheduleNote() {
  if (!_musicRunning) return;
  const ctx = ensureResumed();
  if (!ctx) return;

  const [freq, dur] = MELODY[_noteIndex];
  _noteIndex = (_noteIndex + 1) % MELODY.length;

  if (freq > 0) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const now = ctx.currentTime;

    // Triangle wave = slightly softer than sine, more music-box-like.
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    // Add a gentle upper octave overtone for a tinny music-box flavour.
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, now);
    gain2.gain.setValueAtTime(0.0001, now);
    gain2.gain.linearRampToValueAtTime(0.08, now + 0.03);
    gain2.gain.exponentialRampToValueAtTime(0.0001, now + dur * 0.9);
    osc2.connect(gain2);
    gain2.connect(_masterGain);
    osc2.start(now);
    osc2.stop(now + dur + 0.08);

    // Main note envelope — attack 30 ms, exponential decay.
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.32, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur + 0.28);

    osc.connect(gain);
    gain.connect(_masterGain);
    osc.start(now);
    osc.stop(now + dur + 0.32);
  }

  _melodyTimer = setTimeout(scheduleNote, dur * 1000);
}

// ── SFX helpers ───────────────────────────────────────────────────────────────
/**
 * @param {'pop'|'blow'|'cut'|'chime'} type
 */
function playSfx(type) {
  if (!_sfxEnabled) return;
  const ctx = ensureResumed();
  if (!ctx) return;

  const now = ctx.currentTime;

  switch (type) {
    case 'pop': {
      // Short, soft "bop" — noise burst with quick decay.
      const bufLen = ctx.sampleRate * 0.08;
      const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufLen; i++) data[i] = (Math.random() * 2 - 1) * 0.4;
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.18, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
      const filt = ctx.createBiquadFilter();
      filt.type = 'bandpass';
      filt.frequency.value = 800;
      filt.Q.value = 0.8;
      src.connect(filt);
      filt.connect(g);
      g.connect(ctx.destination);
      src.start(now);
      break;
    }

    case 'blow': {
      // Soft whoosh / breath — filtered noise, slow fade.
      const bufLen = Math.floor(ctx.sampleRate * 0.55);
      const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufLen; i++) data[i] = (Math.random() * 2 - 1);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filt = ctx.createBiquadFilter();
      filt.type = 'bandpass';
      filt.frequency.value = 1200;
      filt.Q.value = 0.5;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.1, now + 0.06);
      g.gain.linearRampToValueAtTime(0.08, now + 0.3);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.52);
      src.connect(filt);
      filt.connect(g);
      g.connect(ctx.destination);
      src.start(now);
      break;
    }

    case 'cut': {
      // Short swish — brief pitched noise sweep.
      const bufLen = Math.floor(ctx.sampleRate * 0.18);
      const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufLen; i++) data[i] = (Math.random() * 2 - 1);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filt = ctx.createBiquadFilter();
      filt.type = 'highpass';
      filt.frequency.setValueAtTime(2000, now);
      filt.frequency.linearRampToValueAtTime(800, now + 0.16);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.14, now + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.17);
      src.connect(filt);
      filt.connect(g);
      g.connect(ctx.destination);
      src.start(now);
      break;
    }

    case 'chime': {
      // Sweet ascending two-note chime for YES.
      [[880, 0], [1108.73, 0.14], [1318.51, 0.28]].forEach(([freq, delay]) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + delay);
        g.gain.setValueAtTime(0.0001, now + delay);
        g.gain.linearRampToValueAtTime(0.14, now + delay + 0.025);
        g.gain.exponentialRampToValueAtTime(0.0001, now + delay + 0.5);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(now + delay);
        osc.stop(now + delay + 0.55);
      });
      break;
    }

    default:
      break;
  }
}

// ── Public API ────────────────────────────────────────────────────────────────
export const audioManager = {
  /** Start/resume the looping melody. Safe to call multiple times. */
  startMusic() {
    if (_musicRunning) return;
    const ctx = ensureResumed();
    if (!ctx) return;
    _musicRunning = true;
    scheduleNote();
  },

  /** Pause the looping melody (preserves note position). */
  pauseMusic() {
    _musicRunning = false;
    if (_melodyTimer) {
      clearTimeout(_melodyTimer);
      _melodyTimer = null;
    }
  },

  /** Toggle between play and pause. Returns new playing state. */
  toggleMusic() {
    if (_musicRunning) {
      this.pauseMusic();
      return false;
    } else {
      this.startMusic();
      return true;
    }
  },

  isPlaying() { return _musicRunning; },

  /** Enable or disable sound effects. */
  setSfxEnabled(val) { _sfxEnabled = !!val; },
  isSfxEnabled() { return _sfxEnabled; },

  /** Set master volume 0–1. */
  setVolume(v) {
    _musicVolume = Math.max(0, Math.min(1, v));
    if (_masterGain && _ctx) {
      _masterGain.gain.setValueAtTime(getEffectiveGain(), _ctx.currentTime);
    }
  },
  getVolume() { return _musicVolume; },

  /** Mute or unmute background music without losing volume setting. */
  setMuted(muted) {
    _musicMuted = !!muted;
    if (_masterGain && _ctx) {
      _masterGain.gain.setValueAtTime(getEffectiveGain(), _ctx.currentTime);
    }
  },
  isMuted() { return _musicMuted; },

  /** Play a named sound effect. */
  playSfx,
};
