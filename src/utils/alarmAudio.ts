import { triggerNativeVibration } from './nativeBridge';

let sharedAudioCtx: AudioContext | null = null;
let sirenInterval: number | null = null;
let vibrateInterval: number | null = null;
let activeOscillators: OscillatorNode[] = [];

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctor) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctor();
  }
  return sharedAudioCtx;
}

export async function unlockAudioContext(): Promise<void> {
  try {
    const ctx = getAudioContext();
    if (ctx && ctx.state === 'suspended') {
      await ctx.resume();
    }
  } catch {
    // Ignore audio context restrictions
  }
}

export function triggerVibrationPattern(): boolean {
  void triggerNativeVibration(650);
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      navigator.vibrate([600, 200, 600, 200, 900, 250]);
      return true;
    } catch {
      return false;
    }
  }
  return true;
}

export function playPreWarningChime(vibrationEnabled = true): void {
  if (vibrationEnabled) {
    void triggerNativeVibration(320);
  }
  if (typeof window === 'undefined') return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1040, now);
    osc.frequency.setValueAtTime(1380, now + 0.16);
    gain.gain.setValueAtTime(0.65, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.42);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.45);
  } catch {
    // Ignore audio error
  }
}

let whistleOscillator: OscillatorNode | null = null;
let whistleGain: GainNode | null = null;
let whistlePulseInterval: number | null = null;

export interface AlarmOptions {
  soundEnabled?: boolean;
  vibrationEnabled?: boolean;
}

export function startEmergencyAlarm(options: AlarmOptions = {}): {
  audioStarted: boolean;
  vibrationStarted: boolean;
} {
  stopWhistleTone();
  stopEmergencyAlarm();

  const soundEnabled = options.soundEnabled ?? true;
  const vibrationEnabled = options.vibrationEnabled ?? true;

  let audioStarted = false;
  const vibrationStarted = vibrationEnabled ? triggerVibrationPattern() : false;

  if (typeof window !== 'undefined') {
    if (vibrationEnabled) {
      vibrateInterval = window.setInterval(() => {
        triggerVibrationPattern();
      }, 2800);
    }

    if (soundEnabled) {
      try {
        const ctx = getAudioContext();
        if (ctx) {
          if (ctx.state === 'suspended') {
            void ctx.resume();
          }

          const compressor = ctx.createDynamicsCompressor();
          compressor.threshold.setValueAtTime(-12, ctx.currentTime);
          compressor.knee.setValueAtTime(10, ctx.currentTime);
          compressor.ratio.setValueAtTime(12, ctx.currentTime);
          compressor.attack.setValueAtTime(0.003, ctx.currentTime);
          compressor.release.setValueAtTime(0.2, ctx.currentTime);

          const masterGain = ctx.createGain();
          masterGain.gain.setValueAtTime(0.92, ctx.currentTime);

          const oscMain = ctx.createOscillator();
          oscMain.type = 'sawtooth';
          oscMain.frequency.setValueAtTime(920, ctx.currentTime);

          const oscSub = ctx.createOscillator();
          oscSub.type = 'square';
          oscSub.frequency.setValueAtTime(460, ctx.currentTime);

          oscMain.connect(compressor);
          oscSub.connect(compressor);
          compressor.connect(masterGain);
          masterGain.connect(ctx.destination);

          oscMain.start();
          oscSub.start();
          activeOscillators = [oscMain, oscSub];
          audioStarted = true;

          let highTone = true;
          sirenInterval = window.setInterval(() => {
            if (!sharedAudioCtx) return;
            highTone = !highTone;
            const t = sharedAudioCtx.currentTime;
            oscMain.frequency.setTargetAtTime(highTone ? 1320 : 880, t, 0.04);
            oscSub.frequency.setTargetAtTime(highTone ? 660 : 440, t, 0.04);
          }, 320);
        }
      } catch {
        audioStarted = false;
      }
    }
  }

  return { audioStarted, vibrationStarted };
}

export function stopEmergencyAlarm(): void {
  if (typeof window !== 'undefined') {
    if (sirenInterval !== null) {
      window.clearInterval(sirenInterval);
      sirenInterval = null;
    }
    if (vibrateInterval !== null) {
      window.clearInterval(vibrateInterval);
      vibrateInterval = null;
    }
  }

  for (const osc of activeOscillators) {
    try {
      osc.stop();
      osc.disconnect();
    } catch {
      // Ignore already-stopped oscillator
    }
  }
  activeOscillators = [];

  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      navigator.vibrate(0);
    } catch {
      // Ignore vibrate stop error
    }
  }
}

export function startWhistleTone(): boolean {
  stopEmergencyAlarm();
  stopWhistleTone();

  if (typeof window === 'undefined') return false;

  try {
    const ctx = getAudioContext();
    if (!ctx) return false;

    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.85, ctx.currentTime);

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(3150, ctx.currentTime);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();

    whistleOscillator = osc;
    whistleGain = gain;

    let loud = true;
    whistlePulseInterval = window.setInterval(() => {
      if (!sharedAudioCtx || !whistleGain) return;
      loud = !loud;
      const t = sharedAudioCtx.currentTime;
      whistleGain.gain.setTargetAtTime(loud ? 0.85 : 0.12, t, 0.03);
    }, 650);

    return true;
  } catch {
    return false;
  }
}

export function stopWhistleTone(): void {
  if (typeof window !== 'undefined' && whistlePulseInterval !== null) {
    window.clearInterval(whistlePulseInterval);
    whistlePulseInterval = null;
  }

  if (whistleOscillator) {
    try {
      whistleOscillator.stop();
      whistleOscillator.disconnect();
    } catch {
      // Ignore already-stopped oscillator
    }
    whistleOscillator = null;
  }

  if (whistleGain) {
    try {
      whistleGain.disconnect();
    } catch {
      // Ignore disconnect error
    }
    whistleGain = null;
  }
}
