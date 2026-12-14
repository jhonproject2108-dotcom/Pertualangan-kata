let audioCtx: AudioContext | null = null;
let bgTimer: number | null = null;
let bgNoteStep = 0;

// Cheerful child-friendly C-major pentatonic melody notes (Hz)
const MELODY_NOTES = [
  523.25, // C5
  659.25, // E5
  783.99, // G5
  659.25, // E5
  587.33, // D5
  659.25, // E5
  523.25, // C5
  392.0,  // G4
  440.0,  // A4
  523.25, // C5
  587.33, // D5
  659.25, // E5
  523.25, // C5
  0,      // rest
];

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.08,
  delay = 0
) {
  const ctx = getAudioContext();
  if (!ctx || ctx.state !== 'running' || freq <= 0) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playClickSound(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  playTone(620, 0.06, 'triangle', 0.06);
}

export function playCorrectSound(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  playTone(523.25, 0.12, 'triangle', 0.09, 0);
  playTone(659.25, 0.14, 'triangle', 0.09, 0.09);
  playTone(783.99, 0.22, 'triangle', 0.1, 0.18);
}

export function playWrongSound(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  playTone(293.66, 0.14, 'sine', 0.07, 0);
  playTone(246.94, 0.2, 'sine', 0.07, 0.11);
}

export function playVictorySound(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  const fanfare = [523.25, 659.25, 783.99, 1046.5];
  fanfare.forEach((note, idx) => {
    playTone(note, idx === fanfare.length - 1 ? 0.36 : 0.13, 'triangle', 0.09, idx * 0.1);
  });
}

export function startBackgroundMusic() {
  if (typeof window === 'undefined') return;
  if (bgTimer !== null) return;

  const ctx = getAudioContext();
  if (!ctx) return;

  bgTimer = window.setInterval(() => {
    const activeCtx = getAudioContext();
    if (!activeCtx || activeCtx.state !== 'running') return;
    const freq = MELODY_NOTES[bgNoteStep % MELODY_NOTES.length];
    bgNoteStep += 1;
    if (freq > 0) {
      playTone(freq, 0.28, 'sine', 0.024);
    }
  }, 420);
}

export function stopBackgroundMusic() {
  if (bgTimer !== null && typeof window !== 'undefined') {
    window.clearInterval(bgTimer);
    bgTimer = null;
  }
}

export function resumeAudioOnInteraction(musicEnabled: boolean) {
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  if (musicEnabled) {
    startBackgroundMusic();
  }
}
