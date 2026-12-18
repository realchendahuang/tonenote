import { triggerToneSound } from "@registry/systems/brands/tone/modules/format";
import { ToneSlideToConfirm } from "@registry/systems/brands/tone/modules/glass";
import {
  TONE_ANIMATED_ICONS,
  type ToneAnimatedIconName,
} from "@registry/systems/brands/tone/modules/icons";
import { TONE_SPRING_SNAPPY } from "@registry/systems/brands/tone/modules/motion-tokens";
import {
  ToneShortcutProvider,
  ToneShortcutRecorder,
} from "@registry/systems/brands/tone/modules/patterns";
import {
  useToneMotionMode,
  useToneMotionTransition,
} from "@registry/systems/brands/tone/modules/portal";
import { ToneArcSlider } from "@registry/systems/brands/tone/modules/ui/arc-slider";
import { ToneNumberField } from "@registry/systems/brands/tone/modules/ui/number-field";
import { ToneNumberKeyboard } from "@registry/systems/brands/tone/modules/ui/number-keyboard";
import { ToneOtpInput } from "@registry/systems/brands/tone/modules/ui/otp-input";
import { ToneProgressRing } from "@registry/systems/brands/tone/modules/ui/progress-ring";
import { ToneRating } from "@registry/systems/brands/tone/modules/ui/rating";
import { ToneRollingNumber } from "@registry/systems/brands/tone/modules/ui/rolling-number";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSlider } from "@registry/systems/brands/tone/modules/ui/slider";
import {
  ToneStatefulButton,
  type ToneStatefulButtonStatus,
} from "@registry/systems/brands/tone/modules/ui/stateful-button";
import { ToneSwitch } from "@registry/systems/brands/tone/modules/ui/switch";
import { ToneTagInput } from "@registry/systems/brands/tone/modules/ui/tag-input";
import { ToneToggle } from "@registry/systems/brands/tone/modules/ui/toggle";
import {
  ToneWheelPicker,
  type ToneWheelPickerColumn,
} from "@registry/systems/brands/tone/modules/ui/wheel-picker";
import { Check, Command, Flame, Play, Shuffle, Sun, Volume2, VolumeX } from "lucide-react";
import { motion } from "motion/react";
import * as React from "react";
import {
  type HomeSceneProps,
  useIsCompactViewport,
  useKineticNumber,
} from "@/components/home/scene-kit";
import { useLocaleCopy } from "@/lib/i18n";

/* ==========================================================================
 * Scene 06 — 24 Hero-Scale Optical Micro-Animated Icons (36px → 48px)
 * ========================================================================== */

type IconSizeStep = "24" | "36" | "48";

const BEAT1_HIGHLIGHT_ICONS: ReadonlySet<string> = new Set([
  "bell",
  "sparkles",
  "settings",
  "send",
  "heart",
  "zap",
]);

export function IconsScene({ locale, beat = 0, direction = 1 }: HomeSceneProps) {
  const t = useLocaleCopy("home", locale);
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const iconScaleTx = useToneMotionTransition(TONE_SPRING_SNAPPY);

  const [sizeStep, setSizeStep] = React.useState<IconSizeStep>(() =>
    reduced ? (beat === 1 ? "48" : "36") : direction > 0 ? "24" : "48"
  );
  const [activeSet, setActiveSet] = React.useState<ReadonlySet<string>>(() =>
    beat === 1 ? new Set(BEAT1_HIGHLIGHT_ICONS) : new Set()
  );
  const [waveSet, setWaveSet] = React.useState<ReadonlySet<string>>(() => new Set());
  const waveTimersRef = React.useRef<number[]>([]);
  const entryTimerRef = React.useRef<number | null>(null);
  const didMountRef = React.useRef(false);

  const cancelEntry = React.useCallback(() => {
    if (entryTimerRef.current !== null) {
      window.clearTimeout(entryTimerRef.current);
      entryTimerRef.current = null;
    }
  }, []);

  const clearAllTimers = React.useCallback(() => {
    cancelEntry();
    for (const id of waveTimersRef.current) {
      window.clearTimeout(id);
    }
    waveTimersRef.current = [];
  }, [cancelEntry]);

  React.useEffect(() => clearAllTimers, [clearAllTimers]);

  const runWave = React.useCallback(
    (pattern: "diagonal" | "radial") => {
      for (const id of waveTimersRef.current) {
        window.clearTimeout(id);
      }
      waveTimersRef.current = [];

      if (reduced) {
        setWaveSet(new Set(TONE_ANIMATED_ICONS.map((entry) => entry.name)));
        const endId = window.setTimeout(() => setWaveSet(new Set()), 420);
        waveTimersRef.current.push(endId);
        return;
      }

      setWaveSet(new Set());
      TONE_ANIMATED_ICONS.forEach((entry, idx) => {
        const col = idx % 8;
        const row = Math.floor(idx / 8);
        const startDelay =
          pattern === "radial" ? Math.round(Math.hypot(col - 3.5, row - 1) * 58) : (col + row) * 38;
        const onId = window.setTimeout(() => {
          setWaveSet((prev) => {
            const next = new Set(prev);
            next.add(entry.name);
            return next;
          });
        }, startDelay);
        const offId = window.setTimeout(() => {
          setWaveSet((prev) => {
            const next = new Set(prev);
            next.delete(entry.name);
            return next;
          });
        }, startDelay + 600);
        waveTimersRef.current.push(onId, offId);
      });
    },
    [reduced]
  );

  React.useEffect(() => {
    clearAllTimers();

    const applyBeat = () => {
      if (beat === 1) {
        setSizeStep("48");
        setActiveSet(new Set(BEAT1_HIGHLIGHT_ICONS));
        runWave("radial");
      } else {
        setSizeStep("36");
        setActiveSet(new Set());
        runWave("diagonal");
      }
    };

    if (!didMountRef.current) {
      didMountRef.current = true;
      if (reduced) {
        setSizeStep(beat === 1 ? "48" : "36");
        setActiveSet(beat === 1 ? new Set(BEAT1_HIGHLIGHT_ICONS) : new Set());
        return;
      }
      entryTimerRef.current = window.setTimeout(() => {
        entryTimerRef.current = null;
        applyBeat();
      }, 150);
      return;
    }

    applyBeat();
  }, [beat, reduced, clearAllTimers, runWave]);

  const toggleOne = (name: ToneAnimatedIconName) => {
    cancelEntry();
    setActiveSet((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  };

  const iconScale = Number(sizeStep) / 48;

  return (
    <div className="flex w-full flex-col gap-5 sm:gap-8">
      <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 sm:gap-3 lg:grid-cols-8">
        {TONE_ANIMATED_ICONS.map((entry) => {
          const Comp = entry.component;
          const isActive = activeSet.has(entry.name);
          const isOn = isActive || waveSet.has(entry.name);
          return (
            <button
              key={entry.name}
              type="button"
              aria-label={t(entry.labelZh, entry.labelEn)}
              aria-pressed={isActive}
              onClick={() => toggleOne(entry.name)}
              className={`tone-focus tone-pressable group flex aspect-square cursor-pointer items-center justify-center rounded-[var(--tone-radius-xl)] border transition-colors duration-[var(--tone-dur-micro)] ${
                isOn
                  ? "border-[var(--tone-accent-border)] bg-[var(--tone-accent-soft)] text-[var(--tone-accent-ink)]"
                  : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)] dark:shadow-[var(--tone-specular-top),var(--tone-shadow-xs)]"
              }`}
            >
              <motion.span
                initial={false}
                animate={{ scale: isOn && !reduced ? iconScale * 1.08 : iconScale }}
                transition={iconScaleTx}
                className="inline-flex items-center justify-center"
              >
                <Comp size={48} strokeWidth={1.75} active={isOn} />
              </motion.span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <ToneSegmentedControl<IconSizeStep>
          ariaLabel={t("图标尺寸", "Icon size")}
          size="sm"
          value={sizeStep}
          onChange={(next) => {
            cancelEntry();
            setSizeStep(next);
          }}
          options={[
            { value: "24", label: "24" },
            { value: "36", label: "36" },
            { value: "48", label: "48" },
          ]}
        />

        <button
          type="button"
          onClick={() => {
            cancelEntry();
            runWave(beat === 1 ? "radial" : "diagonal");
          }}
          aria-label={t("全部播放", "Play all")}
          className="tone-touch-target tone-focus tone-pressable inline-flex size-10 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)] transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]"
        >
          <Play className="size-4" strokeWidth={1.5} absoluteStrokeWidth />
        </button>
      </div>
    </div>
  );
}

/* ==========================================================================
 * Scene 07 — Dieter Rams Precision Instruments (Kelvin Dial + 3D Drum Clock)
 * ========================================================================== */

const WHEEL_HOURS = Array.from({ length: 12 }, (_, i) => {
  const val = String(i + 1).padStart(2, "0");
  return { value: val, label: val };
});

const WHEEL_MINUTES = Array.from({ length: 12 }, (_, i) => {
  const val = String(i * 5).padStart(2, "0");
  return { value: val, label: val };
});

const WHEEL_COLUMNS: ReadonlyArray<ToneWheelPickerColumn> = [
  { id: "hour", options: WHEEL_HOURS, widthClassName: "w-20" },
  { id: "minute", options: WHEEL_MINUTES, widthClassName: "w-20" },
];

export function InstrumentsScene({ locale, beat = 0, direction = 1 }: HomeSceneProps) {
  const t = useLocaleCopy("home", locale);
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const isCompact = useIsCompactViewport();

  const startKelvin = reduced ? (beat === 1 ? 6100 : 4800) : direction > 0 ? 3000 : 6400;
  const kelvinSpring = useKineticNumber(startKelvin, reduced, {
    stiffness: 105,
    damping: 20,
    mass: 1.0,
  });

  const [wheelVals, setWheelVals] = React.useState<string[]>(() =>
    reduced
      ? beat === 1
        ? ["11", "20"]
        : ["09", "40"]
      : direction > 0
        ? ["08", "15"]
        : ["12", "00"]
  );

  const entryTimerRef = React.useRef<number | null>(null);
  const didMountRef = React.useRef(false);

  const cancelEntry = React.useCallback(() => {
    if (entryTimerRef.current !== null) {
      window.clearTimeout(entryTimerRef.current);
      entryTimerRef.current = null;
    }
  }, []);

  React.useEffect(() => cancelEntry, [cancelEntry]);

  const { setImmediate: setKelvinImmediate, setSmooth: setKelvinSmooth } = kelvinSpring;

  React.useEffect(() => {
    cancelEntry();

    const applyBeat = () => {
      if (beat === 1) {
        setKelvinSmooth(6100);
        setWheelVals(["11", "20"]);
      } else {
        setKelvinSmooth(4800);
        setWheelVals(["09", "40"]);
      }
    };

    if (!didMountRef.current) {
      didMountRef.current = true;
      if (reduced) {
        setKelvinImmediate(beat === 1 ? 6100 : 4800);
        setWheelVals(beat === 1 ? ["11", "20"] : ["09", "40"]);
        return;
      }
      entryTimerRef.current = window.setTimeout(() => {
        entryTimerRef.current = null;
        applyBeat();
      }, 150);
      return;
    }

    applyBeat();
  }, [beat, reduced, cancelEntry, setKelvinImmediate, setKelvinSmooth]);

  const animKelvin = Math.max(2700, Math.min(6500, kelvinSpring.animated));
  const displayKelvin = Math.round(kelvinSpring.target / 50) * 50;
  const kelvinPct = Math.round(((kelvinSpring.target - 2700) / (6500 - 2700)) * 100);

  return (
    <div className="grid w-full grid-cols-1 overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-card)] lg:min-h-[420px] lg:grid-cols-[1.16fr_0.84fr] dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]">
      {/* Left: Monumental Kelvin Dial + Synced Progress Ring + Spectrum Capsule */}
      <div className="flex flex-col items-center justify-between gap-5 p-5 sm:gap-8 sm:p-12">
        <div className="flex w-full items-center justify-between gap-4">
          <div className="tone-display-heading tone-tabular text-[length:calc(38px*var(--tone-font-scale,1))] leading-none text-[var(--tone-ink)] sm:text-[length:calc(58px*var(--tone-font-scale,1))]">
            <ToneRollingNumber
              value={displayKelvin}
              suffix="K"
              suffixClassName="text-[length:calc(18px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)] sm:text-[length:calc(24px*var(--tone-font-scale,1))]"
              locale={locale}
            />
          </div>

          <ToneProgressRing value={kelvinPct} size="md" tone="accent" showValue locale={locale} />
        </div>

        <ToneArcSlider
          aria-label={t("色温弧形旋钮", "Kelvin arc dial")}
          min={2700}
          max={6500}
          step={20}
          value={Math.round(animKelvin)}
          onValueChange={(v) => {
            cancelEntry();
            kelvinSpring.setImmediate(v);
          }}
          formatValue={(v) => `${Math.round(v)}K`}
          showDragTooltip
          tone="warm"
          ticks={21}
          width={isCompact ? 220 : 292}
          startIcon={<Flame className="size-4" strokeWidth={1.5} absoluteStrokeWidth />}
          endIcon={<Sun className="size-4" strokeWidth={1.5} absoluteStrokeWidth />}
          locale={locale}
        />

        <div className="w-full pt-0.5 sm:pt-1">
          <ToneSlider
            aria-label={t("色温滑块", "Kelvin slider")}
            trackGradient="kelvin"
            min={2700}
            max={6500}
            step={20}
            value={Math.round(animKelvin)}
            showValue={false}
            formatValue={(v) => `${Math.round(v)}K`}
            onValueChange={(v) => {
              cancelEntry();
              kelvinSpring.setImmediate(v);
            }}
            locale={locale}
          />
        </div>
      </div>

      {/* Right: 3D Cylindrical Drum Wheel Picker (Scroll- & Swipe-Isolated Only Inside Drum Card) */}
      <div className="tone-precision-grid flex flex-col items-center justify-center gap-4 border-t border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-5 sm:gap-7 sm:p-12 lg:border-t-0 lg:border-l">
        <div className="tone-display-heading tone-tabular inline-flex items-baseline text-[length:calc(28px*var(--tone-font-scale,1))] leading-none text-[var(--tone-ink)] sm:text-[length:calc(36px*var(--tone-font-scale,1))]">
          <span>{Number(wheelVals[0]) < 10 ? "0" : ""}</span>
          <ToneRollingNumber value={Number(wheelVals[0])} locale={locale} />
          <span className="mx-0.5 text-[var(--tone-ink-muted)]">:</span>
          <span>{Number(wheelVals[1]) < 10 ? "0" : ""}</span>
          <ToneRollingNumber value={Number(wheelVals[1])} locale={locale} />
        </div>

        <div
          data-no-scene-wheel=""
          data-no-scene-swipe=""
          className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-5 py-2 shadow-[var(--tone-shadow-card)] sm:px-6 sm:py-3 dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]"
        >
          <ToneWheelPicker
            columns={WHEEL_COLUMNS}
            value={wheelVals}
            onChange={(next) => {
              cancelEntry();
              setWheelVals(next);
            }}
            visibleCount={5}
            itemHeight={34}
            locale={locale}
          />
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
 * Scene 08 — Tactile Confirmation, Live Control Density & Physical Feedback
 * ========================================================================== */

type DensityTier = "compact" | "default" | "spacious";

const DENSITY_HEIGHT_PX: Record<DensityTier, number> = {
  compact: 30,
  default: 36,
  spacious: 44,
};

export function TactileScene({ locale, beat = 0, direction = 1 }: HomeSceneProps) {
  const t = useLocaleCopy("home", locale);
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const isCompact = useIsCompactViewport();

  const [density, setDensity] = React.useState<DensityTier>(() =>
    reduced ? (beat === 1 ? "spacious" : "default") : direction > 0 ? "compact" : "default"
  );
  const [switchA, setSwitchA] = React.useState(() => (reduced ? true : direction < 0));
  const [switchB, setSwitchB] = React.useState(() => (reduced ? beat === 1 : false));
  const [soundEnabled, setSoundEnabled] = React.useState(false);
  const [buttonStatus, setButtonStatus] = React.useState<ToneStatefulButtonStatus>("idle");
  const [confirmCount, setConfirmCount] = React.useState(() =>
    reduced ? (beat === 1 ? 2 : 1) : 1
  );

  const entryTimerRef = React.useRef<number | null>(null);
  const pulseTimerRef = React.useRef<number | null>(null);
  const resetTimerRef = React.useRef<number | null>(null);
  const slideTimerRef = React.useRef<number | null>(null);
  const didMountRef = React.useRef(false);

  const clearTimers = React.useCallback(() => {
    if (entryTimerRef.current !== null) {
      window.clearTimeout(entryTimerRef.current);
      entryTimerRef.current = null;
    }
    if (pulseTimerRef.current !== null) {
      window.clearTimeout(pulseTimerRef.current);
      pulseTimerRef.current = null;
    }
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }
  }, []);

  React.useEffect(() => {
    return () => {
      clearTimers();
      if (slideTimerRef.current !== null) {
        window.clearTimeout(slideTimerRef.current);
        slideTimerRef.current = null;
      }
    };
  }, [clearTimers]);

  const playCue = React.useCallback(
    (kind: "tick" | "toggle-on" | "toggle-off" | "confirm", force?: boolean) => {
      if (force ?? soundEnabled) {
        triggerToneSound(kind, { allowGlobal: true });
      }
    },
    [soundEnabled]
  );

  const runActionPulse = React.useCallback((nextCount?: number) => {
    if (pulseTimerRef.current !== null) window.clearTimeout(pulseTimerRef.current);
    if (resetTimerRef.current !== null) window.clearTimeout(resetTimerRef.current);
    setButtonStatus("loading");
    pulseTimerRef.current = window.setTimeout(() => {
      pulseTimerRef.current = null;
      setButtonStatus("success");
      if (nextCount !== undefined) {
        setConfirmCount(nextCount);
      } else {
        setConfirmCount((c) => c + 1);
      }
      resetTimerRef.current = window.setTimeout(() => {
        resetTimerRef.current = null;
        setButtonStatus("idle");
      }, 1400);
    }, 340);
  }, []);

  React.useEffect(() => {
    clearTimers();

    const applyBeat = () => {
      if (beat === 1) {
        setDensity("spacious");
        setSwitchA(true);
        setSwitchB(true);
        if (reduced) {
          setButtonStatus("idle");
          setConfirmCount(2);
        } else {
          runActionPulse(2);
        }
      } else {
        setDensity("default");
        setSwitchA(true);
        setSwitchB(false);
        setButtonStatus("idle");
        setConfirmCount(1);
      }
    };

    if (!didMountRef.current) {
      didMountRef.current = true;
      if (reduced) {
        applyBeat();
        return;
      }
      entryTimerRef.current = window.setTimeout(() => {
        entryTimerRef.current = null;
        applyBeat();
      }, 150);
      return;
    }

    applyBeat();
  }, [beat, reduced, clearTimers, runActionPulse]);

  const handleSlideConfirm = React.useCallback(() => {
    clearTimers();
    playCue("confirm");
    return new Promise<void>((resolve) => {
      if (slideTimerRef.current !== null) {
        window.clearTimeout(slideTimerRef.current);
      }
      slideTimerRef.current = window.setTimeout(() => {
        slideTimerRef.current = null;
        setConfirmCount((c) => c + 1);
        resolve();
      }, 240);
    });
  }, [clearTimers, playCue]);

  const handleButtonAction = () => {
    clearTimers();
    playCue("confirm");
    if (reduced) {
      setConfirmCount((c) => c + 1);
      setButtonStatus("success");
      resetTimerRef.current = window.setTimeout(() => {
        resetTimerRef.current = null;
        setButtonStatus("idle");
      }, 900);
      return;
    }
    runActionPulse();
  };

  const densityPx = DENSITY_HEIGHT_PX[density];
  const isArmedState = switchA && switchB;

  return (
    <div
      data-tone-density={density}
      className="mx-auto flex w-full max-w-[880px] flex-col overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-card)] dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]"
    >
      {/* Hero Pedestal: Physical Slide-to-Confirm */}
      <div className="tone-precision-grid flex flex-col justify-between bg-[var(--tone-bg-subtle)] px-5 pt-5 pb-10 sm:px-10 sm:pt-7 sm:pb-16">
        <div className="flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-1 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]">
            <span
              aria-hidden="true"
              className={`size-2 rounded-full transition-colors duration-[var(--tone-dur-control)] ${
                isArmedState ? "bg-[var(--tone-accent)]" : "bg-[var(--tone-border-strong)]"
              }`}
            />
            <ToneRollingNumber value={densityPx} suffix="px" locale={locale} />
          </div>

          <div
            aria-label={t("确认次数 {confirmCount}", "Confirmations {confirmCount}", {
              confirmCount,
            })}
            className="tone-tabular inline-flex items-center gap-1.5 rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-1 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)] shadow-[var(--tone-shadow-xs)]"
          >
            <Check
              className="size-3.5 text-[var(--tone-accent-ink)]"
              strokeWidth={1.75}
              absoluteStrokeWidth
              aria-hidden="true"
            />
            <span>{confirmCount < 10 ? "0" : ""}</span>
            <ToneRollingNumber value={confirmCount} locale={locale} />
          </div>
        </div>

        <div className="flex w-full justify-center pt-9 sm:pt-14">
          <ToneSlideToConfirm
            size={isCompact ? "lg" : "hero"}
            label={t("滑动确认部署", "Slide to confirm")}
            pendingLabel={t("确认中…", "Confirming…")}
            successLabel={t("已确认 · v1.0", "Confirmed · v1.0")}
            locale={locale}
            onConfirm={handleSlideConfirm}
            className="max-w-[360px]"
          />
        </div>
      </div>

      {/* Coordinated Hardware Control Row (Visibly Breathing Across 30 / 36 / 44 Density) */}
      <div className="flex flex-wrap items-center justify-between gap-3.5 border-t border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 py-4 sm:gap-5 sm:px-8 sm:py-6">
        <div className="flex flex-wrap items-center gap-3.5 sm:gap-5">
          <ToneSegmentedControl<DensityTier>
            ariaLabel={t("控件密度", "Control density")}
            size="sm"
            value={density}
            onChange={(next) => {
              clearTimers();
              setDensity(next);
              playCue("tick");
            }}
            options={[
              { value: "compact", label: "30" },
              { value: "default", label: "36" },
              { value: "spacious", label: "44" },
            ]}
          />

          <div className="flex items-center gap-3">
            <ToneSwitch
              checked={switchA}
              tone="accent"
              onCheckedChange={(next) => {
                clearTimers();
                setSwitchA(next);
                playCue(next ? "toggle-on" : "toggle-off");
              }}
              aria-label={t("触觉反馈", "Tactile detent")}
            />
            <ToneSwitch
              checked={switchB}
              tone="primary"
              onCheckedChange={(next) => {
                clearTimers();
                setSwitchB(next);
                playCue(next ? "toggle-on" : "toggle-off");
              }}
              aria-label={t("部署保护锁", "Deploy lock")}
            />
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <ToneToggle
            variant="outline"
            size="icon"
            pressed={soundEnabled}
            aria-label={t("微声效", "Audio cue")}
            sound={false}
            onPressedChange={(next) => {
              clearTimers();
              setSoundEnabled(next);
              playCue(next ? "toggle-on" : "toggle-off", next);
            }}
          >
            {soundEnabled ? (
              <Volume2 className="size-4" strokeWidth={1.5} absoluteStrokeWidth />
            ) : (
              <VolumeX className="size-4" strokeWidth={1.5} absoluteStrokeWidth />
            )}
          </ToneToggle>

          <ToneStatefulButton
            variant="primary"
            size="md"
            locale={locale}
            status={buttonStatus}
            idleLabel="v1.0"
            loadingLabel="···"
            successLabel="OK"
            onClick={handleButtonAction}
          />
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
 * Scene 09 — Hardware Numeric Keypad & 6-Digit PIN Studio (Spring Shuffle)
 * ========================================================================== */

export function KeypadScene({ locale, beat = 0, direction = 1 }: HomeSceneProps) {
  const t = useLocaleCopy("home", locale);
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const isCompact = useIsCompactViewport();

  const [code, setCode] = React.useState(() =>
    reduced ? (beat === 1 ? "482916" : "4829") : direction > 0 ? "48" : "4829"
  );
  const [shuffle, setShuffle] = React.useState(() => (reduced ? beat === 1 : false));

  const timersRef = React.useRef<number[]>([]);
  const didMountRef = React.useRef(false);

  const clearTimers = React.useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  React.useEffect(() => clearTimers, [clearTimers]);

  React.useEffect(() => {
    clearTimers();

    if (beat === 1) {
      if (reduced) {
        setShuffle(true);
        setCode("482916");
        return;
      }
      if (!didMountRef.current) {
        didMountRef.current = true;
        const t0 = window.setTimeout(() => {
          setShuffle(true);
          setCode("48291");
        }, 150);
        const t1 = window.setTimeout(() => {
          setCode("482916");
        }, 340);
        timersRef.current.push(t0, t1);
        return;
      }
      setShuffle(true);
      const t1 = window.setTimeout(() => {
        setCode("48291");
      }, 160);
      const t2 = window.setTimeout(() => {
        setCode("482916");
      }, 340);
      timersRef.current.push(t1, t2);
      return;
    }

    setShuffle(false);
    if (!didMountRef.current) {
      didMountRef.current = true;
      if (reduced) {
        setCode("4829");
        return;
      }
      const t1 = window.setTimeout(() => {
        setCode("482");
      }, 170);
      const t2 = window.setTimeout(() => {
        setCode("4829");
      }, 360);
      timersRef.current.push(t1, t2);
      return;
    }

    setCode("4829");
  }, [beat, reduced, clearTimers]);

  const handleKeyInput = (digit: string) => {
    if (digit === ".") return;
    clearTimers();
    setCode((prev) => (prev.length >= 6 ? digit : `${prev}${digit}`));
  };

  const handleKeyDelete = () => {
    clearTimers();
    setCode((prev) => prev.slice(0, -1));
  };

  const handleConfirm = () => {
    clearTimers();
    triggerToneSound("confirm", { allowGlobal: false });
    if (code.length < 6) {
      setCode((prev) => prev.padEnd(6, "0"));
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-[440px] flex-col gap-4 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-card)] sm:gap-5 sm:p-6 dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]">
      <div className="flex items-center justify-between gap-2 sm:gap-3">
        <div data-tone-density={isCompact ? "compact" : undefined} className="min-w-0">
          <ToneOtpInput
            length={6}
            separator
            value={code}
            onChange={(next) => {
              clearTimers();
              setCode(next);
            }}
            locale={locale}
            aria-label="PIN"
          />
        </div>

        <button
          type="button"
          aria-pressed={shuffle}
          aria-label={t("随机键位", "Shuffle keys")}
          onClick={() => {
            clearTimers();
            setShuffle((v) => !v);
          }}
          className={`tone-touch-target tone-focus tone-pressable inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] border transition-colors duration-[var(--tone-dur-micro)] sm:size-10 ${
            shuffle
              ? "border-[var(--tone-accent-border)] bg-[var(--tone-accent-soft)] text-[var(--tone-accent-ink)]"
              : "border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
          }`}
        >
          <Shuffle className="size-4" strokeWidth={1.5} absoluteStrokeWidth />
        </button>
      </div>

      <ToneNumberKeyboard
        inline
        mode="sidebar"
        extraKey={null}
        shuffle={shuffle}
        onInput={handleKeyInput}
        onDelete={handleKeyDelete}
        onConfirm={handleConfirm}
        confirmLabel="✓"
        locale={locale}
      />
    </div>
  );
}

/* ==========================================================================
 * Scene 10 — Precision Smart Inputs (Rating, Stepper, Token Tags & Shortcut)
 * ========================================================================== */

const BEAT0_TAGS: readonly string[] = ["oklch", "g2-squircle", "liquid-glass"];
const BEAT1_TAGS: readonly string[] = ["oklch", "g2-squircle", "liquid-glass", "spring"];

export function InputsScene({ locale, beat = 0, direction = 1 }: HomeSceneProps) {
  const t = useLocaleCopy("home", locale);
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const isCompact = useIsCompactViewport();

  const [starRating, setStarRating] = React.useState(() =>
    reduced ? (beat === 1 ? 5 : 4.5) : direction > 0 ? 3 : 4.5
  );
  const [dotRating, setDotRating] = React.useState(() =>
    reduced ? (beat === 1 ? 5 : 4) : direction > 0 ? 2 : 4
  );
  const [stepValue, setStepValue] = React.useState<number | null>(() =>
    reduced ? (beat === 1 ? 32 : 24) : direction > 0 ? 16 : 24
  );
  const [tags, setTags] = React.useState<string[]>(() =>
    reduced
      ? [...(beat === 1 ? BEAT1_TAGS : BEAT0_TAGS)]
      : direction > 0
        ? ["oklch"]
        : [...BEAT0_TAGS]
  );
  const [shortcut, setShortcut] = React.useState(() =>
    reduced ? (beat === 1 ? "mod+k" : "mod+shift+k") : "mod+shift+k"
  );

  const timersRef = React.useRef<number[]>([]);
  const didMountRef = React.useRef(false);

  const clearTimers = React.useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  React.useEffect(() => clearTimers, [clearTimers]);

  React.useEffect(() => {
    clearTimers();

    if (beat === 1) {
      if (reduced) {
        setStarRating(5);
        setDotRating(5);
        setStepValue(32);
        setTags([...BEAT1_TAGS]);
        setShortcut("mod+k");
        return;
      }

      const startDelay = didMountRef.current ? 0 : 150;
      didMountRef.current = true;

      const t1 = window.setTimeout(() => {
        setStarRating(5);
        setStepValue(32);
        setShortcut("mod+k");
      }, startDelay);
      const t2 = window.setTimeout(() => {
        setDotRating(5);
        setTags([...BEAT1_TAGS]);
      }, startDelay + 170);
      timersRef.current.push(t1, t2);
      return;
    }

    setShortcut("mod+shift+k");
    if (!didMountRef.current) {
      didMountRef.current = true;
      if (reduced) {
        setStarRating(4.5);
        setDotRating(4);
        setStepValue(24);
        setTags([...BEAT0_TAGS]);
        return;
      }
      const t1 = window.setTimeout(() => {
        setStarRating(4);
        setDotRating(3);
        setStepValue(20);
        setTags(["oklch", "g2-squircle"]);
      }, 160);
      const t2 = window.setTimeout(() => {
        setStarRating(4.5);
        setDotRating(4);
        setStepValue(24);
        setTags([...BEAT0_TAGS]);
      }, 340);
      timersRef.current.push(t1, t2);
      return;
    }

    setStarRating(4.5);
    setDotRating(4);
    setStepValue(24);
    setTags([...BEAT0_TAGS]);
  }, [beat, reduced, clearTimers]);

  return (
    <ToneShortcutProvider enableDefaultSheetShortcut={false}>
      <div className="grid w-full grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2 lg:items-stretch">
        {/* Card 1: Half-Star & Geometric Accent Rating + Tactile Numeric Stepper */}
        <div className="flex flex-col justify-between gap-5 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5 shadow-[var(--tone-shadow-card)] sm:gap-7 sm:p-8 dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]">
          <div className="flex flex-col gap-4 sm:gap-5">
            <ToneRating
              value={starRating}
              onChange={(v) => {
                clearTimers();
                setStarRating(v);
              }}
              allowHalf
              size={isCompact ? "md" : "lg"}
              tone="default"
              showValue
              locale={locale}
            />
            <div className="border-t border-[var(--tone-border-subtle)] pt-4 sm:pt-5">
              <ToneRating
                value={dotRating}
                onChange={(v) => {
                  clearTimers();
                  setDotRating(v);
                }}
                shape="circle"
                size={isCompact ? "md" : "lg"}
                tone="accent"
                showValue
                locale={locale}
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-[var(--tone-border-subtle)] pt-4 sm:gap-4 sm:pt-6">
            <ToneNumberField
              aria-label={t("步进数值", "Stepper value")}
              value={stepValue}
              onValueChange={(next) => {
                clearTimers();
                setStepValue(next);
              }}
              min={8}
              max={64}
              step={2}
              size="md"
              layout="split"
              locale={locale}
              className="w-[144px] sm:w-[164px]"
            />

            <span className="tone-tabular font-mono text-[length:calc(22px*var(--tone-font-scale,1))] leading-none font-medium text-[var(--tone-ink)] sm:text-[length:calc(26px*var(--tone-font-scale,1))]">
              <ToneRollingNumber
                value={stepValue ?? 0}
                suffix="px"
                suffixClassName="text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]"
                locale={locale}
              />
            </span>
          </div>
        </div>

        {/* Card 2: Spring Token Tag Input + Physical Keycap Shortcut Recorder */}
        <div className="flex flex-col justify-between gap-5 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5 shadow-[var(--tone-shadow-card)] sm:gap-7 sm:p-8 dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]">
          <ToneTagInput
            value={tags}
            onChange={(next) => {
              clearTimers();
              setTags(next);
            }}
            size="md"
            maxTags={6}
            locale={locale}
            aria-label={t("令牌标签", "Token tags")}
            className="min-h-[80px] content-start items-start py-2 sm:min-h-[96px] sm:py-2.5"
          />

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--tone-border-subtle)] pt-4 sm:pt-6">
            <span
              aria-hidden="true"
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)]"
            >
              <Command className="size-4" strokeWidth={1.5} absoluteStrokeWidth />
            </span>

            <ToneShortcutRecorder
              value={shortcut}
              onChange={(next) => {
                clearTimers();
                setShortcut(next);
              }}
              locale={locale}
            />
          </div>
        </div>
      </div>
    </ToneShortcutProvider>
  );
}
