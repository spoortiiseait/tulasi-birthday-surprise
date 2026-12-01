// Gentle Web Audio music-box fallback used only when birthday-music.mp3 is not yet added.
// Plays soft sine-wave chime tones at very low volume; never autoplays on load.

const MELODY_NOTES = [
  { freq: 523.25, dur: 0.45 }, // C5
  { freq: 523.25, dur: 0.35 }, // C5
  { freq: 587.33, dur: 0.65 }, // D5
  { freq: 523.25, dur: 0.65 }, // C5
  { freq: 698.46, dur: 0.65 }, // F5
  { freq: 659.25, dur: 1.05 }, // E5

  { freq: 523.25, dur: 0.45 }, // C5
  { freq: 523.25, dur: 0.35 }, // C5
  { freq: 587.33, dur: 0.65 }, // D5
  { freq: 523.25, dur: 0.65 }, // C5
  { freq: 783.99, dur: 0.65 }, // G5
  { freq: 698.46, dur: 1.1 },  // F5

  { freq: 523.25, dur: 0.45 }, // C5
  { freq: 523.25, dur: 0.35 }, // C5
  { freq: 1046.5, dur: 0.65 }, // C6
  { freq: 880.0, dur: 0.65 },  // A5
  { freq: 698.46, dur: 0.6 },  // F5
  { freq: 659.25, dur: 0.6 },  // E5
  { freq: 587.33, dur: 1.0 },  // D5

  { freq: 932.33, dur: 0.45 }, // Bb5
  { freq: 932.33, dur: 0.35 }, // Bb5
  { freq: 880.0, dur: 0.65 },  // A5
  { freq: 698.46, dur: 0.65 }, // F5
  { freq: 783.99, dur: 0.65 }, // G5
  { freq: 698.46, dur: 1.3 },  // F5
];

export function createSoftMusicBox() {
  let ctx = null;
  let timerId = null;
  let noteIndex = 0;
  let running = false;

  const scheduleNext = () => {
    if (!running || !ctx) {
      return;
    }

    const note = MELODY_NOTES[noteIndex];
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(note.freq, now);

    // Gentle piano/music-box envelope
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.045, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + note.dur + 0.35);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + note.dur + 0.4);

    noteIndex = (noteIndex + 1) % MELODY_NOTES.length;
    timerId = setTimeout(scheduleNext, note.dur * 1000);
  };

  return {
    start() {
      if (running) {
        return;
      }
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) {
        return;
      }
      if (!ctx) {
        ctx = new AudioCtx();
      }
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      running = true;
      scheduleNext();
    },
    pause() {
      running = false;
      if (timerId) {
        clearTimeout(timerId);
        timerId = null;
      }
    },
    stop() {
      this.pause();
      noteIndex = 0;
    },
  };
}
