export type ToneLocale = "zh" | "en";

export interface ToneNumberFormatOptions {
  locale?: ToneLocale;
  compact?: boolean;
  decimals?: number;
  currency?: string;
  percent?: boolean;
  fallback?: string;
  asciiMinus?: boolean;
}

function resolveCurrencySymbol(intlLocale: string, currency: string): string {
  try {
    const part = new Intl.NumberFormat(intlLocale, {
      style: "currency",
      currency,
      currencyDisplay: "narrowSymbol",
    })
      .formatToParts(0)
      .find((p) => p.type === "currency");
    return part?.value ?? currency;
  } catch {
    return `${currency} `;
  }
}

/**
 * Precision tabular number formatter:
 * - Emits true typographic minus `−` (`\u2212`) by default (opt into ASCII `-` via `asciiMinus: true`)
 * - Deterministic localized compact notation (`万`/`亿` in zh, `K`/`M`/`B` in en)
 * - Safe em-dash `—` fallback for `null`, `undefined`, `NaN`, or `±Infinity`
 */
export function formatToneNumber(
  value: number | null | undefined,
  options?: ToneNumberFormatOptions
): string {
  const fallback = options?.fallback ?? "—";
  if (value === null || value === undefined || typeof value !== "number" || !Number.isFinite(value)) {
    return fallback;
  }

  const locale = options?.locale ?? "zh";
  const intlLocale = locale === "zh" ? "zh-CN" : "en-US";
  const isNegative = value < 0;
  const abs = Math.abs(value);
  const minus = options?.asciiMinus ? "-" : "\u2212";
  const decimals = options?.decimals;

  let formatted: string;

  if (options?.percent) {
    const pctOpts: Intl.NumberFormatOptions =
      decimals !== undefined
        ? { style: "percent", minimumFractionDigits: decimals, maximumFractionDigits: decimals }
        : { style: "percent", maximumFractionDigits: 2 };
    formatted = new Intl.NumberFormat(intlLocale, pctOpts).format(abs);
  } else if (options?.compact) {
    let scaled = abs;
    let suffix = "";
    if (locale === "zh") {
      if (abs >= 1e8) {
        scaled = abs / 1e8;
        suffix = "亿";
      } else if (abs >= 1e4) {
        scaled = abs / 1e4;
        suffix = "万";
      }
    } else {
      if (abs >= 1e9) {
        scaled = abs / 1e9;
        suffix = "B";
      } else if (abs >= 1e6) {
        scaled = abs / 1e6;
        suffix = "M";
      } else if (abs >= 1e3) {
        scaled = abs / 1e3;
        suffix = "K";
      }
    }

    const numOpts: Intl.NumberFormatOptions =
      decimals !== undefined
        ? { minimumFractionDigits: decimals, maximumFractionDigits: decimals }
        : suffix
          ? { maximumFractionDigits: scaled >= 100 ? 0 : 1 }
          : { maximumFractionDigits: 2 };
    const body = `${new Intl.NumberFormat(intlLocale, numOpts).format(scaled)}${suffix}`;
    formatted = options.currency ? `${resolveCurrencySymbol(intlLocale, options.currency)}${body}` : body;
  } else if (options?.currency) {
    try {
      const curOpts: Intl.NumberFormatOptions = {
        style: "currency",
        currency: options.currency,
        currencyDisplay: "narrowSymbol",
        ...(decimals !== undefined
          ? { minimumFractionDigits: decimals, maximumFractionDigits: decimals }
          : {}),
      };
      formatted = new Intl.NumberFormat(intlLocale, curOpts).format(abs);
    } catch {
      const numOpts: Intl.NumberFormatOptions =
        decimals !== undefined
          ? { minimumFractionDigits: decimals, maximumFractionDigits: decimals }
          : { maximumFractionDigits: 2 };
      formatted = `${options.currency} ${new Intl.NumberFormat(intlLocale, numOpts).format(abs)}`;
    }
  } else {
    const numOpts: Intl.NumberFormatOptions =
      decimals !== undefined
        ? { minimumFractionDigits: decimals, maximumFractionDigits: decimals }
        : { maximumFractionDigits: 3 };
    formatted = new Intl.NumberFormat(intlLocale, numOpts).format(abs);
  }

  return isNegative && /[1-9]/.test(formatted) ? `${minus}${formatted}` : formatted;
}

export type ToneSoundKind = "tick" | "toggle-on" | "toggle-off" | "confirm" | "error" | "pop";

export interface ToneSoundOptions {
  /** Override global opt-in flag for an explicit user-triggered preview. */
  force?: boolean;
  /** Scalar volume multiplier (0..1, default 1; peak gain stays softly clamped). */
  volume?: number;
}

let toneSoundEnabled = false;
let toneAudioCtx: AudioContext | null = null;

/** Returns whether optional Tone UI Web Audio micro-acoustics are enabled (default `false`). */
export function isToneSoundEnabled(): boolean {
  return toneSoundEnabled;
}

/** Globally toggles Tone UI Web Audio micro-acoustics (strict opt-in; default `false`). */
export function setToneSoundEnabled(enabled: boolean): void {
  toneSoundEnabled = Boolean(enabled);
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

/**
 * Zero-asset Web Audio micro-acoustic cue (8–24ms low-saturation synthesis).
 * SSR-safe, silent by default until `setToneSoundEnabled(true)`, and respects `prefers-reduced-motion`.
 */
export function triggerToneSound(
  kind: ToneSoundKind = "tick",
  options?: ToneSoundOptions
): boolean {
  if (!options?.force && !toneSoundEnabled) return false;
  if (typeof window === "undefined") return false;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return false;

  const vol = Math.max(0, Math.min(1, options?.volume ?? 1));
  if (vol <= 0) return false;

  try {
    const AudioCtor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtor) return false;

    if (!toneAudioCtx || toneAudioCtx.state === "closed") {
      toneAudioCtx = new AudioCtor();
    }
    const ctx = toneAudioCtx;
    if (ctx.state === "suspended") {
      void ctx.resume().catch(() => {});
    }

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

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.004);
    return true;
  } catch {
    return false;
  }
}
