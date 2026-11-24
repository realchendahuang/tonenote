import {
  Activity,
  AlertCircle,
  Check,
  Copy,
  Disc3,
  Eye,
  Fan,
  Fingerprint,
  Headphones,
  Lightbulb,
  Lock,
  Play,
  Power,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Thermometer,
  Volume2,
  Waves,
  Wifi,
} from "lucide-react";
import * as React from "react";

type NeuLocale = "zh" | "en";

/**
 * Clean-room geometric emblem for Modern Accessible Neumorphism (Soft UI).
 * Concentric molded silicone rings with an active Cobalt LED core.
 */
export function NeuMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect
        x="3"
        y="3"
        width="26"
        height="26"
        rx="9"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeOpacity="0.28"
      />
      <circle cx="16" cy="16" r="7.5" stroke="currentColor" strokeWidth="1.85" />
      <circle cx="16" cy="16" r="3" fill="var(--neu-accent)" />
    </svg>
  );
}

export type NeuIconSize = "xs" | "sm" | "md" | "lg";

const NEU_ICON_SPECS: Record<NeuIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.95 },
  sm: { px: 16, stroke: 1.85 },
  md: { px: 18, stroke: 1.85 },
  lg: { px: 22, stroke: 1.75 },
};

/**
 * Calibrated Soft UI functional icon wrapper over lucide-react.
 * Soft rounded terminals matched to molded silicone pillow curves.
 */
export function NeuIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  active = false,
  tone = "accent",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: NeuIconSize;
  strokeWidth?: number;
  active?: boolean;
  tone?: "accent" | "teal" | "amber" | "coral";
  className?: string;
}) {
  const spec = NEU_ICON_SPECS[size];
  const activeColor =
    tone === "teal"
      ? "text-[var(--neu-teal)]"
      : tone === "amber"
        ? "text-[var(--neu-amber)]"
        : tone === "coral"
          ? "text-[var(--neu-coral)]"
          : "text-[var(--neu-accent)]";

  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 transition-colors duration-150 ${active ? activeColor : ""} ${className}`}
    />
  );
}

export type NeuLedTone = "accent" | "teal" | "amber" | "coral" | "off";

/**
 * High-contrast hardware LED status pip that solves classic Soft UI affordance ambiguity.
 */
export function NeuLedDot({
  tone = "accent",
  pulse = false,
  size = "sm",
}: {
  tone?: NeuLedTone;
  pulse?: boolean;
  size?: "xs" | "sm" | "md";
}) {
  const colorMap: Record<NeuLedTone, { bg: string; glow: string }> = {
    accent: { bg: "var(--neu-accent)", glow: "var(--neu-accent-glow)" },
    teal: { bg: "var(--neu-teal)", glow: "var(--neu-teal-glow)" },
    amber: { bg: "var(--neu-amber)", glow: "var(--neu-amber-glow)" },
    coral: { bg: "var(--neu-coral)", glow: "var(--neu-coral-glow)" },
    off: { bg: "var(--neu-ink-muted)", glow: "transparent" },
  };
  const dim = size === "xs" ? "h-1.5 w-1.5" : size === "md" ? "h-2.5 w-2.5" : "h-2 w-2";
  const cfg = colorMap[tone];

  return (
    <span
      aria-hidden="true"
      style={{
        backgroundColor: cfg.bg,
        boxShadow: tone === "off" ? "none" : `0 0 8px ${cfg.glow}`,
        opacity: tone === "off" ? 0.45 : 1,
      }}
      className={`inline-block shrink-0 rounded-full ${dim} ${
        pulse && tone !== "off" ? "neu-led-pulse" : ""
      }`}
    />
  );
}

export type NeuRelief = "flat" | "inset" | "convex" | "concave";
export type NeuDepth = "sm" | "md" | "lg";

export interface NeuSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  relief?: NeuRelief;
  depth?: NeuDepth;
}

/**
 * Foundational 4-Surface Relief container (Flat / Inset / Convex / Concave).
 */
export function NeuSurface({
  relief = "flat",
  depth = "md",
  className = "",
  children,
  ...props
}: NeuSurfaceProps) {
  const reliefClass =
    relief === "flat"
      ? depth === "sm"
        ? "neu-flat-sm"
        : depth === "lg"
          ? "neu-flat-lg"
          : "neu-flat"
      : relief === "inset"
        ? depth === "sm"
          ? "neu-inset-sm"
          : depth === "lg"
            ? "neu-inset-lg"
            : "neu-inset"
        : relief === "convex"
          ? "neu-convex"
          : "neu-concave";

  return (
    <div className={`${reliefClass} ${className}`} {...props}>
      {children}
    </div>
  );
}

export interface NeuButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "flat" | "convex" | "accent" | "inset";
  size?: "sm" | "md" | "lg";
  pressed?: boolean;
  iconOnly?: boolean;
  loading?: boolean;
}

export function NeuButton({
  variant = "flat",
  size = "md",
  pressed = false,
  iconOnly = false,
  loading = false,
  disabled = false,
  className = "",
  children,
  ...props
}: NeuButtonProps) {
  const sizeClass = iconOnly
    ? size === "sm"
      ? "h-9 w-9 rounded-full"
      : size === "lg"
        ? "h-14 w-14 rounded-full"
        : "h-11 w-11 rounded-full"
    : size === "sm"
      ? "h-9 px-3.5 text-xs gap-1.5 rounded-[12px]"
      : size === "lg"
        ? "h-12 px-6 text-[15px] gap-2.5 rounded-[16px]"
        : "h-10 px-4 text-sm gap-2 rounded-[14px]";

  const variantClass =
    variant === "accent"
      ? "neu-accent-btn"
      : variant === "convex"
        ? "neu-pressable-convex text-[var(--neu-ink-strong)]"
        : variant === "inset"
          ? "neu-inset-sm text-[var(--neu-accent)]"
          : "neu-pressable text-[var(--neu-ink-strong)]";

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      data-pressed={pressed ? "true" : undefined}
      style={{ fontFamily: "var(--neu-font-sans)" }}
      className={[
        "neu-focusable inline-flex cursor-pointer select-none items-center justify-center font-semibold whitespace-nowrap",
        "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--neu-accent)]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        variantClass,
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? (
        <span
          aria-hidden="true"
          className="neu-led-pulse inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-current"
        />
      ) : null}
      {children}
    </button>
  );
}

/**
 * Molded Silicone Concentric Loading Dial with orbiting arc and status LED.
 */
export function NeuSpinner({ label, className = "" }: { label?: string; className?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`neu-inset-sm inline-flex items-center gap-3 rounded-[16px] px-3.5 py-2 text-xs font-semibold text-[var(--neu-ink-secondary)] ${className}`}
    >
      <span className="neu-convex relative inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full">
        <span
          aria-hidden="true"
          style={{
            borderColor: "var(--neu-accent-soft)",
            borderTopColor: "var(--neu-accent)",
          }}
          className="neu-disc-spinning absolute inset-0.5 rounded-full border-2"
        />
        <NeuLedDot tone="accent" pulse size="xs" />
      </span>
      {label ? <span>{label}</span> : null}
    </div>
  );
}

/**
 * Tactile Silicone Toggle: recessed pill trough + convex extruded knob + vivid LED dot.
 */
export function NeuToggle({
  checked,
  onChange,
  ariaLabel,
  tone = "accent",
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  ariaLabel: string;
  tone?: "accent" | "teal";
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={() => onChange(!checked)}
      className="neu-inset-sm neu-focusable relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full p-1 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--neu-accent)]"
    >
      <span
        className="pointer-events-none absolute left-2.5 transition-opacity duration-200"
        style={{ opacity: checked ? 1 : 0.25 }}
      >
        <NeuLedDot tone={checked ? tone : "off"} size="xs" />
      </span>
      <span
        className={`neu-convex flex h-6 w-6 items-center justify-center rounded-full transition-transform duration-200 ${
          checked ? "translate-x-[22px]" : "translate-x-0"
        }`}
        style={{ transitionTimingFunction: "var(--neu-ease-settle)" }}
      >
        <span
          className="h-2 w-2 rounded-full transition-colors duration-200"
          style={{
            backgroundColor: checked
              ? tone === "teal"
                ? "var(--neu-teal)"
                : "var(--neu-accent)"
              : "var(--neu-ink-muted)",
            opacity: checked ? 1 : 0.35,
          }}
        />
      </span>
    </button>
  );
}

/**
 * Recessed Channel Slider with illuminated active fill bar and extruded silicone thumb.
 */
export function NeuSlider({
  value,
  min = 0,
  max = 100,
  step = 1,
  onChange,
  label,
  valueDisplay,
  tone = "accent",
}: {
  value: number;
  min?: number;
  max?: number;
  step?: number;
  onChange: (val: number) => void;
  label?: string;
  valueDisplay?: string;
  tone?: "accent" | "teal" | "amber";
}) {
  const pct = Math.max(0, Math.min(100, ((value - min) / (max - min || 1)) * 100));
  const fillBg =
    tone === "teal"
      ? "linear-gradient(90deg, var(--neu-teal), var(--neu-teal-hi))"
      : tone === "amber"
        ? "linear-gradient(90deg, var(--neu-amber), var(--neu-amber-hi))"
        : "linear-gradient(90deg, var(--neu-accent), var(--neu-accent-hi))";

  return (
    <div className="w-full space-y-2">
      {label || valueDisplay ? (
        <div className="flex items-center justify-between gap-2 text-xs">
          {label ? (
            <span className="font-medium text-[var(--neu-ink-secondary)]">{label}</span>
          ) : (
            <span />
          )}
          {valueDisplay ? (
            <span
              style={{ fontFamily: "var(--neu-font-mono)" }}
              className="font-semibold tabular-nums text-[var(--neu-ink-strong)]"
            >
              {valueDisplay}
            </span>
          ) : null}
        </div>
      ) : null}
      <div className="relative flex h-6 items-center">
        <div className="neu-inset-sm pointer-events-none h-2.5 w-full overflow-hidden rounded-full">
          <div
            style={{ width: `${pct}%`, background: fillBg }}
            className="h-full rounded-full transition-[width] duration-75"
          />
        </div>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          aria-label={label ?? "Slider"}
          onChange={(e) => onChange(Number(e.target.value))}
          className="neu-range neu-focusable absolute inset-0 h-full w-full rounded-full"
        />
      </div>
    </div>
  );
}

/**
 * Debossed Recessed Text Input with accessible edge whisper, cobalt focus ring, and coral LED alert.
 */
export interface NeuInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: React.ReactNode;
  error?: string;
}

export function NeuInput({ label, icon, error, className = "", id, ...props }: NeuInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errId = `${inputId}-error`;
  return (
    <div className="w-full space-y-1.5">
      {label ? (
        <label
          htmlFor={inputId}
          className="block text-xs font-semibold tracking-wide text-[var(--neu-ink-secondary)]"
        >
          {label}
        </label>
      ) : null}
      <div
        style={{
          borderColor: error ? "var(--neu-coral)" : undefined,
        }}
        className="neu-inset-sm flex items-center gap-2.5 rounded-[14px] px-3.5 py-2.5 focus-within:ring-2 focus-within:ring-[var(--neu-accent)]"
      >
        {icon ? <span className="shrink-0 text-[var(--neu-ink-muted)]">{icon}</span> : null}
        <input
          id={inputId}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error ? errId : undefined}
          style={{ fontFamily: "var(--neu-font-sans)" }}
          className={`w-full min-w-0 bg-transparent text-sm font-medium text-[var(--neu-ink-strong)] placeholder:text-[var(--neu-ink-muted)] focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
          {...props}
        />
        {error ? <NeuLedDot tone="coral" size="xs" /> : null}
      </div>
      {error ? (
        <p
          id={errId}
          role="alert"
          className="neu-panel-enter flex items-start gap-1.5 text-xs font-semibold text-[var(--neu-coral)]"
        >
          <AlertCircle size={13} className="mt-0.5 shrink-0" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}

/**
 * Recessed Pill Segmented Control with extruded active surface.
 */
export function NeuSegmentedControl<T extends string>({
  options,
  value,
  onChange,
  className = "",
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (next: T) => void;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      className={`neu-inset-sm inline-flex max-w-full flex-wrap items-center gap-1 rounded-[16px] p-1 ${className}`}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={`neu-focusable cursor-pointer rounded-[12px] px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-all duration-180 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--neu-accent)] ${
              active
                ? "neu-flat-sm text-[var(--neu-accent)]"
                : "text-[var(--neu-ink-secondary)] hover:text-[var(--neu-ink-strong)]"
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export function NeuBadge({
  children,
  led,
  className = "",
}: {
  children: React.ReactNode;
  led?: NeuLedTone;
  className?: string;
}) {
  return (
    <span
      className={`neu-inset-sm inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-[var(--neu-ink-strong)] ${className}`}
    >
      {led ? <NeuLedDot tone={led} size="xs" /> : null}
      {children}
    </span>
  );
}

/**
 * 6 Clean-Room Relief Spot Medallions sculpted purely from Soft UI CSS depth + crisp strokes.
 */
export type NeuMedallionKind = "dial" | "wave" | "thermo" | "shield" | "sliders" | "haptic";

export function NeuReliefMedallion({
  kind,
  active = false,
  className = "h-12 w-12",
}: {
  kind: NeuMedallionKind;
  active?: boolean;
  className?: string;
}) {
  const iconMap: Record<
    NeuMedallionKind,
    React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>
  > = {
    dial: Disc3,
    wave: Waves,
    thermo: Thermometer,
    shield: ShieldCheck,
    sliders: SlidersHorizontal,
    haptic: Fingerprint,
  };
  const Icon = iconMap[kind];
  return (
    <div
      className={`${
        active ? "neu-concave" : "neu-convex"
      } relative flex shrink-0 items-center justify-center rounded-full ${className}`}
    >
      <NeuIcon icon={Icon} size="md" active={active} />
      <span className="absolute top-1.5 right-1.5">
        <NeuLedDot tone={active ? "accent" : "off"} size="xs" />
      </span>
    </div>
  );
}

/* ==========================================================================
 * Interactive Primitives Laboratory (Default Scene Export)
 * ========================================================================== */

export function NeumorphismPrimitivesDemo({ locale = "zh" }: { locale?: NeuLocale } = {}) {
  const isZh = locale === "zh";

  // 1. Live Light-Angle & Elevation Sculptor State
  const [lightAngle, setLightAngle] = React.useState(145);
  const [distance, setDistance] = React.useState(10);
  const [blur, setBlur] = React.useState(20);
  const [intensity, setIntensity] = React.useState(100);
  const [radius, setRadius] = React.useState(26);
  const [relief, setRelief] = React.useState<NeuRelief>("flat");
  const [copiedCss, setCopiedCss] = React.useState(false);

  // 2. Accessible Controls & Contrast Lab State
  const [edgeWhispers, setEdgeWhispers] = React.useState(true);
  const [tactilePower, setTactilePower] = React.useState(true);
  const [ecoMode, setEcoMode] = React.useState(false);
  const [gainSlider, setGainSlider] = React.useState(68);
  const [demoMode, setDemoMode] = React.useState<"studio" | "ambient" | "focus">("studio");
  const [deviceInput, setDeviceInput] = React.useState("");

  // 3. Iconography Spec State
  const [strokeCompare, setStrokeCompare] = React.useState<"soft" | "thin">("soft");
  const [activeIconId, setActiveIconId] = React.useState("audio");

  // 4. Tactile Press-Depth Motion Lab State
  const [slowMo, setSlowMo] = React.useState(false);
  const [padHeld, setPadHeld] = React.useState(false);
  const [pressCount, setPressCount] = React.useState(0);
  const [raceRun, setRaceRun] = React.useState(0);
  const [raceOn, setRaceOn] = React.useState(true);

  // Compute live directional shadow vectors from lightAngle (degrees)
  const rad = (lightAngle * Math.PI) / 180;
  // Light comes FROM angle, so shadow casts along +cos/+sin while light edge catches opposite
  const dx = Math.round(Math.cos(rad) * distance * -1);
  const dy = Math.round(Math.sin(rad) * distance);
  const darkPct = Math.round(Math.min(100, Math.max(35, intensity)));
  const lightPct = Math.round(Math.min(100, Math.max(40, intensity)));

  const darkShadowColor = `color-mix(in srgb, var(--neu-shadow-dark) ${darkPct}%, transparent)`;
  const lightShadowColor = `color-mix(in srgb, var(--neu-shadow-light) ${lightPct}%, transparent)`;

  const liveShadow =
    relief === "inset"
      ? `inset ${dx}px ${dy}px ${blur}px ${darkShadowColor}, inset ${-dx}px ${-dy}px ${blur}px ${lightShadowColor}`
      : `${dx}px ${dy}px ${blur}px ${darkShadowColor}, ${-dx}px ${-dy}px ${blur}px ${lightShadowColor}`;

  const liveBackground =
    relief === "convex"
      ? `linear-gradient(${lightAngle}deg, var(--neu-grad-convex-start), var(--neu-grad-convex-end))`
      : relief === "concave"
        ? `linear-gradient(${lightAngle}deg, var(--neu-grad-concave-start), var(--neu-grad-concave-end))`
        : "var(--neu-bg)";

  const cssSnippet =
    relief === "inset"
      ? `box-shadow: inset ${dx}px ${dy}px ${blur}px var(--neu-shadow-dark), inset ${-dx}px ${-dy}px ${blur}px var(--neu-shadow-light);`
      : `box-shadow: ${dx}px ${dy}px ${blur}px var(--neu-shadow-dark), ${-dx}px ${-dy}px ${blur}px var(--neu-shadow-light);`;

  // Orbit position of light indicator around sculptor preview
  const orbX = 50 + Math.cos(rad) * 44;
  const orbY = 50 - Math.sin(rad) * 44;

  const handleCopyCss = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(cssSnippet).catch(() => {});
    }
    setCopiedCss(true);
    window.setTimeout(() => setCopiedCss(false), 1600);
  };

  const replayRace = () => {
    setRaceOn(false);
    setRaceRun((n) => n + 1);
    window.setTimeout(() => setRaceOn(true), 60);
  };

  const specIcons = [
    { id: "audio", label: isZh ? "声场" : "Audio", icon: Volume2, tone: "accent" as const },
    { id: "climate", label: isZh ? "温控" : "Climate", icon: Thermometer, tone: "amber" as const },
    { id: "light", label: isZh ? "照明" : "Light", icon: Lightbulb, tone: "amber" as const },
    { id: "airflow", label: isZh ? "新风" : "Airflow", icon: Fan, tone: "teal" as const },
    { id: "wifi", label: isZh ? "物联" : "Mesh", icon: Wifi, tone: "accent" as const },
    { id: "lock", label: isZh ? "门锁" : "Lock", icon: Lock, tone: "teal" as const },
    { id: "bio", label: isZh ? "指纹" : "Passkey", icon: Fingerprint, tone: "accent" as const },
    { id: "pulse", label: isZh ? "能耗" : "Watts", icon: Activity, tone: "teal" as const },
  ];

  const medallions: { kind: NeuMedallionKind; label: string }[] = [
    { kind: "dial", label: isZh ? "声学旋盘" : "Acoustic Dial" },
    { kind: "wave", label: isZh ? "空间波束" : "Spatial Wave" },
    { kind: "thermo", label: isZh ? "恒温传感" : "Climate Ring" },
    { kind: "shield", label: isZh ? "硬件加密" : "Vault Shield" },
    { kind: "sliders", label: isZh ? "模拟推子" : "EQ Faders" },
    { kind: "haptic", label: isZh ? "触觉反馈" : "Haptic Core" },
  ];

  return (
    <div className="neu-canvas min-h-screen w-full min-w-0 overflow-x-hidden px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl space-y-10">
        {/* Header */}
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <NeuBadge led="accent">
              {isZh
                ? "TN-THEME-001 · 现代无障碍新拟态原语实验室"
                : "TN-THEME-001 · Modern Accessible Soft UI Lab"}
            </NeuBadge>
            <h1
              style={{ fontFamily: "var(--neu-font-display)" }}
              className="text-2xl font-extrabold tracking-tight text-[var(--neu-ink-strong)] sm:text-4xl"
            >
              {isZh ? "新拟态浮雕物理与控件原语" : "Neumorphism Relief Physics & Primitives"}
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-[var(--neu-ink-secondary)]">
              {isZh
                ? "在单色柔光基底（#e6ebf2 / #232730）上以双侧物理光影雕刻界面，并以 >= 7:1 正文对比度、1px 边缘低语与钴蓝 LED 彻底解决经典新拟态的可用性痛点。"
                : "Extruded directly from a calibrated clay/silicone substrate (#e6ebf2 / #232730), upgraded with >= 7:1 slate typography, 1px edge whispers, and vivid Cobalt/Emerald LEDs."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <NeuBadge led="teal">WCAG AAA · 10.3:1</NeuBadge>
            <NeuBadge led="accent">4-Surface Relief</NeuBadge>
          </div>
        </header>

        {/* SECTION 1: Live Light-Angle & Elevation Sculptor */}
        <section className="neu-flat-lg rounded-[26px] p-5 sm:p-7">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2
                style={{ fontFamily: "var(--neu-font-display)" }}
                className="text-lg font-bold text-[var(--neu-ink-strong)] sm:text-xl"
              >
                {isZh
                  ? "1. 实时光源角度与浮雕高度雕塑仪"
                  : "1. Live Light-Angle & Elevation Sculptor"}
              </h2>
              <p className="mt-1 text-xs text-[var(--neu-ink-secondary)]">
                {isZh
                  ? "旋转光源方向、调节高度/模糊/强度，实时观测四态浮雕物理阴影公式。"
                  : "Orbit the light source and tune distance, blur, intensity, and surface curvature in real time."}
              </p>
            </div>
            <NeuSegmentedControl
              value={relief}
              onChange={setRelief}
              options={[
                { value: "flat", label: isZh ? "平面凸起 Flat" : "Flat" },
                { value: "convex", label: isZh ? "穹顶 Convex" : "Convex" },
                { value: "concave", label: isZh ? "凹皿 Concave" : "Concave" },
                { value: "inset", label: isZh ? "内嵌 Inset" : "Inset" },
              ]}
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Interactive Preview Stage */}
            <div className="flex flex-col items-center justify-center rounded-[22px] p-6 lg:col-span-6 neu-inset">
              <div className="relative flex h-64 w-full max-w-[300px] items-center justify-center">
                {/* Orbiting Light Source Sun Indicator */}
                <div
                  aria-hidden="true"
                  style={{
                    left: `${orbX}%`,
                    top: `${orbY}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                  className="pointer-events-none absolute z-10 flex h-8 w-8 items-center justify-center rounded-full neu-flat-sm"
                >
                  <Sun size={15} className="text-[var(--neu-amber)]" />
                </div>

                {/* Live Sculpted Specimen */}
                <div
                  style={{
                    borderRadius: `${radius}px`,
                    boxShadow: liveShadow,
                    background: liveBackground,
                    border: edgeWhispers
                      ? "1px solid var(--neu-edge-whisper)"
                      : "1px solid transparent",
                  }}
                  className="flex h-40 w-40 flex-col items-center justify-center gap-2 transition-[border-radius] duration-150 sm:h-44 sm:w-44"
                >
                  <NeuLedDot tone={relief === "inset" ? "teal" : "accent"} pulse size="md" />
                  <span
                    style={{ fontFamily: "var(--neu-font-display)" }}
                    className="text-sm font-bold uppercase tracking-wider text-[var(--neu-ink-strong)]"
                  >
                    {relief}
                  </span>
                  <span
                    style={{ fontFamily: "var(--neu-font-mono)" }}
                    className="text-[11px] tabular-nums text-[var(--neu-ink-secondary)]"
                  >
                    {lightAngle}° · {dx}px,{dy}px
                  </span>
                </div>
              </div>

              {/* Live Copyable CSS Readout */}
              <div className="mt-4 flex w-full min-w-0 items-center justify-between gap-2 rounded-[14px] px-3.5 py-2.5 neu-flat-sm">
                <code
                  style={{ fontFamily: "var(--neu-font-mono)" }}
                  className="min-w-0 flex-1 truncate text-[11px] text-[var(--neu-ink)]"
                >
                  {cssSnippet}
                </code>
                <NeuButton size="sm" onClick={handleCopyCss} className="shrink-0">
                  <NeuIcon
                    icon={copiedCss ? Check : Copy}
                    size="xs"
                    active={copiedCss}
                    tone="teal"
                  />
                  {copiedCss ? (isZh ? "已复制" : "Copied") : isZh ? "复制" : "Copy"}
                </NeuButton>
              </div>
            </div>

            {/* Sliders & Quadrant Controls */}
            <div className="flex flex-col justify-between space-y-5 lg:col-span-6">
              <div className="space-y-2">
                <div className="text-xs font-semibold text-[var(--neu-ink-secondary)]">
                  {isZh ? "光源象限预设" : "Light Source Quadrants"}
                </div>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {[
                    { deg: 145, label: isZh ? "左上 145°" : "TL 145°" },
                    { deg: 35, label: isZh ? "右上 35°" : "TR 35°" },
                    { deg: 225, label: isZh ? "左下 225°" : "BL 225°" },
                    { deg: 315, label: isZh ? "右下 315°" : "BR 315°" },
                  ].map((q) => (
                    <NeuButton
                      key={q.deg}
                      size="sm"
                      variant={lightAngle === q.deg ? "inset" : "flat"}
                      pressed={lightAngle === q.deg}
                      onClick={() => setLightAngle(q.deg)}
                    >
                      {q.label}
                    </NeuButton>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <NeuSlider
                  label={isZh ? "光源旋转角度 (Angle)" : "Light Angle"}
                  value={lightAngle}
                  min={0}
                  max={360}
                  onChange={setLightAngle}
                  valueDisplay={`${lightAngle}°`}
                  tone="amber"
                />
                <NeuSlider
                  label={isZh ? "浮雕投射距离 (Distance)" : "Elevation Distance"}
                  value={distance}
                  min={4}
                  max={20}
                  onChange={setDistance}
                  valueDisplay={`${distance}px`}
                />
                <NeuSlider
                  label={isZh ? "柔光扩散半径 (Blur)" : "Shadow Blur"}
                  value={blur}
                  min={8}
                  max={40}
                  onChange={setBlur}
                  valueDisplay={`${blur}px`}
                />
                <NeuSlider
                  label={isZh ? "对比光影强度 (Intensity)" : "Shadow Intensity"}
                  value={intensity}
                  min={45}
                  max={100}
                  onChange={setIntensity}
                  valueDisplay={`${intensity}%`}
                  tone="teal"
                />
                <NeuSlider
                  label={isZh ? "倒角圆润度 (Radius)" : "Corner Radius"}
                  value={radius}
                  min={10}
                  max={72}
                  onChange={setRadius}
                  valueDisplay={`${radius}px`}
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: 4-Surface Relief Gallery & Accessible Controls */}
        <section className="grid gap-6 lg:grid-cols-12">
          {/* 4-Surface Physics Cards */}
          <div className="space-y-4 lg:col-span-7">
            <h2
              style={{ fontFamily: "var(--neu-font-display)" }}
              className="text-lg font-bold text-[var(--neu-ink-strong)]"
            >
              {isZh ? "2. 四态浮雕表面物理规范" : "2. Four-Surface Relief Physics"}
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                {
                  key: "flat" as NeuRelief,
                  title: isZh ? "Flat · 平面凸起" : "Flat · Extruded",
                  desc: isZh
                    ? "双外阴影将模块从单色基底平稳托起，适用于卡片、默认按钮与面板容器。"
                    : "Dual outer shadows lift the module from the base plane. Default for cards & buttons.",
                  led: "accent" as NeuLedTone,
                },
                {
                  key: "inset" as NeuRelief,
                  title: isZh ? "Debossed · 内嵌凹陷" : "Debossed · Pressed",
                  desc: isZh
                    ? "双内阴影向内压出凹槽，专用于输入框、滑轨、进度槽与按下态。"
                    : "Dual inset shadows carve a well inward. Ideal for inputs, troughs, and active states.",
                  led: "teal" as NeuLedTone,
                },
                {
                  key: "convex" as NeuRelief,
                  title: isZh ? "Convex · 穹顶微凸" : "Convex · Dome",
                  desc: isZh
                    ? "叠加 145° 亮→暗表面渐变模拟硅胶微凸手感，用于播放键与旋钮中心。"
                    : "145° highlight-to-shade surface slope mimics a tactile dome for play hubs & knobs.",
                  led: "amber" as NeuLedTone,
                },
                {
                  key: "concave" as NeuRelief,
                  title: isZh ? "Concave · 凹皿内收" : "Concave · Dish",
                  desc: isZh
                    ? "反向暗→亮内收渐变呈现手指贴合的指窝曲面，用于黑胶盘与触控窝。"
                    : "Inverted shade-to-highlight dish contour invites thumb rest on platters & dials.",
                  led: "accent" as NeuLedTone,
                },
              ].map((item) => (
                <NeuSurface
                  key={item.key}
                  relief={item.key}
                  className="flex flex-col justify-between gap-3 rounded-[20px] p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      style={{ fontFamily: "var(--neu-font-display)" }}
                      className="text-sm font-bold text-[var(--neu-ink-strong)]"
                    >
                      {item.title}
                    </span>
                    <NeuLedDot tone={item.led} />
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--neu-ink-secondary)]">
                    {item.desc}
                  </p>
                  <code
                    style={{ fontFamily: "var(--neu-font-mono)" }}
                    className="text-[11px] font-semibold text-[var(--neu-accent)]"
                  >
                    .neu-{item.key}
                  </code>
                </NeuSurface>
              ))}
            </div>
          </div>

          {/* Interactive Accessible Controls Kit */}
          <NeuSurface
            relief="flat"
            className="flex flex-col justify-between space-y-5 rounded-[24px] p-5 sm:p-6 lg:col-span-5"
          >
            <div className="flex items-center justify-between gap-2">
              <h3
                style={{ fontFamily: "var(--neu-font-display)" }}
                className="text-base font-bold text-[var(--neu-ink-strong)]"
              >
                {isZh ? "现代高对比无障碍控件套件" : "Accessible Tactile Controls"}
              </h3>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--neu-teal)]">
                <Eye size={14} /> 10.3:1
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <NeuButton variant="accent">
                <NeuIcon icon={Power} size="xs" />
                {isZh ? "钴蓝主操作" : "Primary Cobalt"}
              </NeuButton>
              <NeuButton variant="convex">
                <NeuIcon icon={Sparkles} size="xs" active />
                {isZh ? "穹顶按钮" : "Convex"}
              </NeuButton>
              <NeuButton variant="flat" iconOnly aria-label={isZh ? "播放" : "Play"}>
                <NeuIcon icon={Play} size="sm" active />
              </NeuButton>
            </div>

            <NeuSegmentedControl
              value={demoMode}
              onChange={setDemoMode}
              options={[
                { value: "studio", label: isZh ? "监听" : "Studio" },
                { value: "ambient", label: isZh ? "氛围" : "Ambient" },
                { value: "focus", label: isZh ? "专注" : "Focus" },
              ]}
            />

            <div className="space-y-3 rounded-[16px] p-3.5 neu-inset-sm">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-[var(--neu-ink-strong)]">
                    {isZh ? "1px 边缘定义低语描边" : "1px Edge-Defining Whispers"}
                  </div>
                  <div className="text-[11px] text-[var(--neu-ink-muted)]">
                    {isZh
                      ? "确保强光屏幕下按钮轮廓仍清晰可辨"
                      : "Keeps silhouettes clear on low-contrast screens"}
                  </div>
                </div>
                <NeuToggle
                  checked={edgeWhispers}
                  onChange={setEdgeWhispers}
                  ariaLabel="Toggle 1px edge whispers"
                />
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-[var(--neu-divider)] pt-3">
                <div className="flex items-center gap-2">
                  <NeuLedDot tone={tactilePower ? "teal" : "off"} />
                  <span className="text-xs font-semibold text-[var(--neu-ink-strong)]">
                    {isZh ? "主动降噪电源" : "Acoustic Power"}
                  </span>
                </div>
                <NeuToggle
                  checked={tactilePower}
                  onChange={setTactilePower}
                  ariaLabel="Toggle power"
                  tone="teal"
                />
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-[var(--neu-divider)] pt-3">
                <div className="flex items-center gap-2">
                  <NeuLedDot tone={ecoMode ? "accent" : "off"} />
                  <span className="text-xs font-semibold text-[var(--neu-ink-strong)]">
                    {isZh ? "夜间节能待机" : "Eco Night Standby"}
                  </span>
                </div>
                <NeuToggle checked={ecoMode} onChange={setEcoMode} ariaLabel="Toggle eco" />
              </div>
            </div>

            <NeuSlider
              label={isZh ? "输出增益 (Output Gain)" : "Output Gain"}
              value={gainSlider}
              onChange={setGainSlider}
              valueDisplay={`${gainSlider}%`}
            />

            <NeuInput
              label={isZh ? "凹陷输入框（带钴蓝焦点环）" : "Debossed Input (Cobalt Focus Ring)"}
              placeholder={
                isZh ? "输入设备名称，如 Living Room Pod…" : "Device name, e.g. Studio Pod…"
              }
              value={deviceInput}
              onChange={(e) => setDeviceInput(e.target.value)}
              icon={<Headphones size={15} />}
            />
          </NeuSurface>
        </section>

        {/* SECTION 3: Soft-Rounded Iconography Spec & Relief Medallions */}
        <section className="neu-flat rounded-[24px] p-5 sm:p-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2
                style={{ fontFamily: "var(--neu-font-display)" }}
                className="text-lg font-bold text-[var(--neu-ink-strong)]"
              >
                {isZh
                  ? "3. 1.85px 圆润图标规范与浮雕徽章"
                  : "3. Soft-Rounded 1.85px Iconography & Medallions"}
              </h2>
              <p className="mt-1 text-xs text-[var(--neu-ink-secondary)]">
                {isZh
                  ? "点击下方图标查看静态板岩色切换为钴蓝/翠绿 LED 激活态的触感反馈。"
                  : "Click any control icon to inspect resting slate vs active LED illumination."}
              </p>
            </div>
            <NeuSegmentedControl
              value={strokeCompare}
              onChange={setStrokeCompare}
              options={[
                { value: "soft", label: isZh ? "标准 1.85px 软塑" : "Calibrated 1.85px" },
                { value: "thin", label: isZh ? "对比 1.25px 过细" : "Compare 1.25px" },
              ]}
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-7">
              {specIcons.map((item) => {
                const active = activeIconId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIconId(item.id)}
                    className={`neu-focusable flex cursor-pointer flex-col items-center gap-2.5 rounded-[18px] p-3.5 transition-all duration-180 ${
                      active ? "neu-inset-sm" : "neu-pressable"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span
                        style={{ fontFamily: "var(--neu-font-mono)" }}
                        className="text-[10px] text-[var(--neu-ink-muted)]"
                      >
                        {strokeCompare === "soft" ? "1.85" : "1.25"}
                      </span>
                      <NeuLedDot tone={active ? item.tone : "off"} size="xs" />
                    </div>
                    <NeuIcon
                      icon={item.icon}
                      size="lg"
                      strokeWidth={strokeCompare === "soft" ? 1.85 : 1.25}
                      active={active}
                      tone={item.tone}
                    />
                    <span className="text-xs font-semibold text-[var(--neu-ink-strong)]">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-[20px] p-4 lg:col-span-5 neu-inset-sm">
              <div className="mb-3 text-xs font-semibold text-[var(--neu-ink-secondary)]">
                {isZh ? "6 枚 Clean-Room 同心浮雕徽章" : "6 Clean-Room Relief Medallions"}
              </div>
              <div className="grid grid-cols-3 gap-3">
                {medallions.map((m, idx) => (
                  <div key={m.kind} className="flex flex-col items-center gap-2 py-1 text-center">
                    <NeuReliefMedallion kind={m.kind} active={idx % 2 === 0} />
                    <span className="text-[11px] font-medium text-[var(--neu-ink-secondary)]">
                      {m.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: Damped Tactile Press-Depth Motion Lab */}
        <section className="neu-flat rounded-[24px] p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2
                style={{ fontFamily: "var(--neu-font-display)" }}
                className="text-lg font-bold text-[var(--neu-ink-strong)]"
              >
                {isZh ? "4. 软硅胶阻尼按压动效实验室" : "4. Damped Tactile Press-Depth Motion Lab"}
              </h2>
              <p className="mt-1 text-xs text-[var(--neu-ink-secondary)]">
                {isZh
                  ? "新拟态动效拒绝 XY 漂浮弹跳，而是通过 Z 轴双阴影向内坍缩传递真实按键深度。"
                  : "Soft UI avoids XY floating bounce—expressing tactility via Z-axis shadow inversion into an inset well."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <NeuButton
                size="sm"
                variant={slowMo ? "inset" : "flat"}
                pressed={slowMo}
                onClick={() => setSlowMo((v) => !v)}
              >
                {slowMo
                  ? isZh
                    ? "慢放 0.4× 开启"
                    : "Slow-Mo 0.4× ON"
                  : isZh
                    ? "慢放 0.4×"
                    : "Slow-Mo 0.4×"}
              </NeuButton>
              <NeuButton size="sm" variant="accent" onClick={replayRace}>
                <NeuIcon icon={RotateCcw} size="xs" />
                {isZh ? "重播赛道" : "Replay Tracks"}
              </NeuButton>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            {/* Motion Curves Comparison Tracks */}
            <div key={raceRun} className="space-y-3.5 lg:col-span-7">
              {[
                {
                  name: isZh
                    ? "硅胶阻尼按压 (--neu-ease-press)"
                    : "Silicone Damped Press (--neu-ease-press)",
                  meta: "180ms · cubic-bezier(0.22, 0.61, 0.36, 1)",
                  dur: 180,
                  ease: "cubic-bezier(0.22, 0.61, 0.36, 1)",
                  tone: "accent" as const,
                },
                {
                  name: isZh
                    ? "开关滑动落位 (--neu-ease-settle)"
                    : "Toggle Cushion Settle (--neu-ease-settle)",
                  meta: "240ms · cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                  dur: 240,
                  ease: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                  tone: "teal" as const,
                },
                {
                  name: isZh
                    ? "温控表盘平滑扫掠 (--neu-dur-dial)"
                    : "Thermostat Dial Sweep (--neu-dur-dial)",
                  meta: "340ms · cubic-bezier(0.22, 0.61, 0.36, 1)",
                  dur: 340,
                  ease: "cubic-bezier(0.22, 0.61, 0.36, 1)",
                  tone: "amber" as const,
                },
              ].map((track) => (
                <div key={track.name} className="space-y-1.5 rounded-[16px] p-3.5 neu-inset-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[var(--neu-ink-strong)]">{track.name}</span>
                    <span
                      style={{ fontFamily: "var(--neu-font-mono)" }}
                      className="text-[11px] text-[var(--neu-ink-muted)]"
                    >
                      {track.meta}
                    </span>
                  </div>
                  <div className="relative h-7 w-full overflow-hidden rounded-full px-1 neu-inset-sm">
                    <div
                      style={{
                        transitionProperty: "transform",
                        transitionDuration: `${track.dur * (slowMo ? 2.8 : 1)}ms`,
                        transitionTimingFunction: track.ease,
                        transform: raceOn ? "translateX(calc(100% - 26px))" : "translateX(0%)",
                      }}
                      className="h-full w-full py-0.5"
                    >
                      <span className="neu-convex flex h-5 w-6 items-center justify-center rounded-full">
                        <NeuLedDot tone={track.tone} size="xs" />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Press-Depth Silicone Pad */}
            <div className="flex flex-col items-center justify-center gap-4 rounded-[20px] p-6 text-center lg:col-span-5 neu-inset">
              <button
                type="button"
                onPointerDown={() => {
                  setPadHeld(true);
                  setPressCount((c) => c + 1);
                }}
                onPointerUp={() => setPadHeld(false)}
                onPointerLeave={() => setPadHeld(false)}
                onKeyDown={(e) => {
                  if (e.key === " " || e.key === "Enter") {
                    setPadHeld(true);
                    setPressCount((c) => c + 1);
                  }
                }}
                onKeyUp={() => setPadHeld(false)}
                style={{
                  transitionDuration: `${180 * (slowMo ? 2.5 : 1)}ms`,
                }}
                className={`neu-focusable flex h-32 w-32 cursor-pointer flex-col items-center justify-center gap-2 rounded-full transition-all ${
                  padHeld ? "neu-inset-lg scale-[0.965]" : "neu-convex hover:scale-[1.01]"
                }`}
              >
                <NeuLedDot tone={padHeld ? "teal" : "accent"} pulse={!padHeld} size="md" />
                <span className="text-xs font-bold text-[var(--neu-ink-strong)]">
                  {padHeld
                    ? isZh
                      ? "已按压凹陷"
                      : "Debossed"
                    : isZh
                      ? "按住体验 Z 深度"
                      : "Hold Z-Depth"}
                </span>
                <span
                  style={{ fontFamily: "var(--neu-font-mono)" }}
                  className="text-[11px] tabular-nums text-[var(--neu-ink-muted)]"
                >
                  {padHeld ? "-4mm inset" : "+6mm extrude"}
                </span>
              </button>
              <div className="text-xs text-[var(--neu-ink-secondary)]">
                {isZh
                  ? `已触发触觉阻尼按压 ${pressCount} 次 · 松手平滑恢复凸起`
                  : `Triggered ${pressCount} tactile presses · Smooth zero-bounce settle`}
              </div>
            </div>
          </div>

          {/* Boundary States: Loading, Coral Validation & Disabled */}
          <div className="grid gap-4 rounded-[20px] p-5 sm:grid-cols-2 neu-flat-sm">
            <div className="min-w-0 space-y-3.5">
              <div className="text-xs font-bold text-[var(--neu-ink-strong)]">
                {isZh ? "阻尼加载、禁用与键盘焦点态" : "Silicone Loading, Disabled & Focus States"}
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <NeuButton variant="accent" size="sm" loading>
                  {isZh ? "正在校准中枢..." : "Calibrating..."}
                </NeuButton>
                <NeuButton variant="flat" size="sm" disabled>
                  {isZh ? "休眠锁定" : "Locked"}
                </NeuButton>
              </div>
              <NeuSpinner
                label={isZh ? "正在同步房间声学节点..." : "Syncing acoustic room nodes..."}
              />
            </div>
            <div className="min-w-0">
              <NeuInput
                label={isZh ? "凹陷输入框校验报错示例" : "Debossed Validation Specimen"}
                defaultValue="invalid-email"
                error={
                  isZh
                    ? "请输入有效中枢账户邮箱（含 @ 与域名）。"
                    : "Enter a valid bridge email containing @ and domain."
                }
              />
            </div>
          </div>

          {/* Do / Don't Guardrails */}
          <div className="grid gap-4 text-xs sm:grid-cols-2">
            <div className="space-y-1.5 rounded-[16px] p-4 neu-inset-sm">
              <div className="flex items-center gap-2 font-bold text-[var(--neu-teal)]">
                <NeuLedDot tone="teal" size="xs" />
                {isZh ? "✓ 现代新拟态准则 (Do)" : "✓ Modern Soft UI Discipline (Do)"}
              </div>
              <p className="leading-relaxed text-[var(--neu-ink-secondary)]">
                {isZh
                  ? "使用 #e6ebf2 / #232730 预留双侧光影余量，确保正文 >= 7:1 对比度，用 1px 边缘低语与钴蓝/翠绿 LED 明确可点击性与激活态。"
                  : "Reserve luminance headroom on #e6ebf2 / #232730, keep body ink >= 7:1, and pair 1px edge whispers with vivid Cobalt/Emerald LED indicators."}
              </p>
            </div>
            <div className="space-y-1.5 rounded-[16px] p-4 neu-inset-sm">
              <div className="flex items-center gap-2 font-bold text-[var(--neu-coral)]">
                <NeuLedDot tone="coral" size="xs" />
                {isZh ? "✕ 禁止经典误区 (Don't)" : "✕ Banned Classic Soft UI Pitfalls (Don't)"}
              </div>
              <p className="leading-relaxed text-[var(--neu-ink-secondary)]">
                {isZh
                  ? "严禁使用纯白 #fff 或纯黑 #000 背景，严禁浅灰字配浅灰底，严禁给列表每一行叠加重阴影，严禁卡片悬停漂浮弹跳。"
                  : "Never use pure #fff or #000 canvases, never use faint gray-on-gray text, never cast deep shadows on every list row, and never bounce cards on hover."}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default NeumorphismPrimitivesDemo;
