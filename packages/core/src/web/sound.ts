export type ToneSoundKind = "tick" | "toggle-on" | "toggle-off" | "confirm" | "error" | "pop";

export interface ToneSoundOptions {
  /** Override global opt-in flag for an explicit user-triggered preview. */
  force?: boolean;
  /** Allow playback even when global `toneSoundEnabled` is `false` while preserving the 25ms polyphony cooldown. */
  allowGlobal?: boolean;
  /** Explicitly bypass the 25ms polyphony cooldown gate (defaults to `Boolean(force)`). */
  bypassCooldown?: boolean;
  /** Scalar volume multiplier (0..1, default 1; peak gain stays softly clamped). */
  volume?: number;
}

interface ToneSoundSharedState {
  enabled: boolean;
  audioCtx: AudioContext | null;
  lastSoundMs: number;
  listeners: Set<(enabled: boolean) => void>;
}

const TONE_SOUND_STATE_KEY = Symbol.for("tone-ui.sound-state");

function getToneSoundState(): ToneSoundSharedState {
  const host = globalThis as Record<PropertyKey, unknown>;
  let state = host[TONE_SOUND_STATE_KEY] as ToneSoundSharedState | undefined;
  if (!state) {
    state = {
      enabled: false,
      audioCtx: null,
      lastSoundMs: Number.NEGATIVE_INFINITY,
      listeners: new Set(),
    };
    host[TONE_SOUND_STATE_KEY] = state;
  }
  return state;
}

const TONE_SOUND_COOLDOWN_MS = 25;

/** Returns whether optional Tone UI Web Audio micro-acoustics are enabled (default `false`). */
export function isToneSoundEnabled(): boolean {
  return getToneSoundState().enabled;
}

/** Globally toggles Tone UI Web Audio micro-acoustics (strict opt-in; default `false`). */
export function setToneSoundEnabled(enabled: boolean): void {
  const state = getToneSoundState();
  if (state.enabled === enabled) return;
  state.enabled = enabled;
  state.listeners.forEach((listener) => listener(enabled));
}

/** Subscribes to shared `toneSoundEnabled` changes across any framework or bundle. */
export function subscribeToneSoundEnabled(listener: (enabled: boolean) => void): () => void {
  const state = getToneSoundState();
  state.listeners.add(listener);
  return () => {
    state.listeners.delete(listener);
  };
}

const TONE_SOUND_PROFILES: Record<
  ToneSoundKind,
  readonly [startHz: number, endHz: number, durSec: number, gain: number, wave: OscillatorType]
> = {
  tick: [1200, 620, 0.009, 0.032, "sine"],
  "toggle-on": [680, 1040, 0.014, 0.036, "sine"],
  "toggle-off": [880, 540, 0.014, 0.032, "sine"],
  confirm: [740, 1110, 0.022, 0.038, "triangle"],
  error: [260, 165, 0.024, 0.042, "triangle"],
  pop: [480, 780, 0.012, 0.034, "sine"],
};

function playToneAudioCue(ctx: AudioContext, kind: ToneSoundKind, vol: number): void {
  const [startHz, endHz, dur, baseGain, wave] = TONE_SOUND_PROFILES[kind];
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const peak = Math.min(0.08, baseGain * vol);

  osc.type = wave;
  osc.frequency.setValueAtTime(startHz, now);
  osc.frequency.exponentialRampToValueAtTime(Math.max(40, endHz), now + dur);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(peak, now + 0.002);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

  osc.addEventListener(
    "ended",
    () => {
      try {
        osc.disconnect();
        gain.disconnect();
      } catch {
        // Ignore already-disconnected nodes.
      }
    },
    { once: true }
  );

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + dur + 0.004);
}

/**
 * Zero-asset Web Audio micro-acoustic cue (100% framework-agnostic, SSR-safe).
 * Silent by default until `setToneSoundEnabled(true)`, 25ms polyphony throttle,
 * and auto-muted under `prefers-reduced-motion: reduce` and `<html data-tone-motion="instant">`.
 */
export function triggerToneSound(
  kind: ToneSoundKind = "tick",
  options?: ToneSoundOptions
): boolean {
  const state = getToneSoundState();
  const allowed = options?.force || options?.allowGlobal || state.enabled;
  if (!allowed) return false;
  if (typeof window === "undefined") return false;
  if (
    typeof document !== "undefined" &&
    document.documentElement.getAttribute("data-tone-motion") === "instant"
  ) {
    return false;
  }
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return false;

  const vol = Math.max(0, Math.min(1, options?.volume ?? 1));
  if (vol <= 0) return false;

  const bypassCooldown = options?.bypassCooldown ?? Boolean(options?.force);
  const nowMs = typeof performance !== "undefined" ? performance.now() : Date.now();
  if (!bypassCooldown && nowMs - state.lastSoundMs < TONE_SOUND_COOLDOWN_MS) {
    return false;
  }
  state.lastSoundMs = nowMs;

  try {
    const AudioCtor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtor) return false;

    if (!state.audioCtx || state.audioCtx.state === "closed") {
      state.audioCtx = new AudioCtor();
    }
    const ctx = state.audioCtx;
    if (ctx.state === "suspended") {
      void ctx
        .resume()
        .then(() => {
          if (ctx.state === "running") {
            playToneAudioCue(ctx, kind, vol);
          }
        })
        .catch(() => {});
      return true;
    }

    playToneAudioCue(ctx, kind, vol);
    return true;
  } catch {
    return false;
  }
}
