import * as React from "react";
import {
  AlertCircle,
  Clock,
  Compass,
  Grid2x2,
  Lock,
  Plane,
  Play,
  Radio,
  RefreshCw,
  RotateCcw,
  Settings,
  SlidersHorizontal,
  Terminal,
  Volume2,
  Wrench,
} from "lucide-react";

export type FlapLocale = "zh" | "en";
export type FlapTone = "white" | "yellow" | "emerald" | "coral";

/**
 * Clean-room electro-mechanical split-flap drum emblem (Solari Terminal 04).
 */
export function FlapTerminalMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect
        x="2"
        y="3"
        width="28"
        height="26"
        rx="3"
        fill="var(--flp-cabinet-bezel)"
        stroke="var(--flp-tile-border)"
        strokeWidth="1.4"
      />
      <rect x="6" y="7" width="9" height="18" rx="1.5" fill="var(--flp-tile-top)" />
      <rect x="17" y="7" width="9" height="18" rx="1.5" fill="var(--flp-tile-top)" />
      <text
        x="10.5"
        y="19.5"
        textAnchor="middle"
        fill="var(--flp-tile-yellow)"
        fontSize="11"
        fontWeight="700"
        fontFamily="IBM Plex Mono, monospace"
      >
        T
      </text>
      <text
        x="21.5"
        y="19.5"
        textAnchor="middle"
        fill="var(--flp-tile-ink)"
        fontSize="11"
        fontWeight="700"
        fontFamily="IBM Plex Mono, monospace"
      >
        4
      </text>
      <line x1="5" y1="16" x2="27" y2="16" stroke="var(--flp-tile-seam)" strokeWidth="1.4" />
      <rect x="4.5" y="14.5" width="2" height="3" fill="var(--flp-tile-pin)" />
      <rect x="25.5" y="14.5" width="2" height="3" fill="var(--flp-tile-pin)" />
    </svg>
  );
}

/**
 * Calibrated 1.6px Concourse Signage Icon wrapper over lucide-react.
 */
export type FlapIconSize = "xs" | "sm" | "md" | "lg";

const FLP_ICON_SPEC: Record<FlapIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.7 },
  sm: { px: 16, stroke: 1.6 },
  md: { px: 18, stroke: 1.6 },
  lg: { px: 22, stroke: 1.5 },
};

export function FlapIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: FlapIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = FLP_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Individual Pure-CSS Mechanical Split-Flap Character Cell.
 * Renders upper & lower shaded dark tiles split by a 1px horizontal hinge seam & side pins.
 */
export function SplitFlapCell({
  char = " ",
  tone = "white",
  size = "md",
  animate = false,
  delayMs = 0,
  durationMs,
}: {
  char?: string;
  tone?: FlapTone;
  size?: "xs" | "sm" | "md" | "lg";
  animate?: boolean;
  delayMs?: number;
  durationMs?: number;
}) {
  const glyph = (char || " ").slice(0, 1).toUpperCase();
  const colorMap: Record<FlapTone, string> = {
    white: "var(--flp-tile-ink)",
    yellow: "var(--flp-tile-yellow)",
    emerald: "var(--flp-tile-emerald)",
    coral: "var(--flp-tile-coral)",
  };

  const sizeClass =
    size === "xs"
      ? "h-6 w-[18px] text-[11px]"
      : size === "sm"
        ? "h-7 w-[22px] text-[13px]"
        : size === "lg"
          ? "h-11 w-[34px] text-[22px]"
          : "h-9 w-[26px] text-[16px]";

  return (
    <span
      style={{
        color: colorMap[tone],
        animationDelay: animate ? `${delayMs}ms` : undefined,
        animationDuration: animate && durationMs ? `${durationMs}ms` : undefined,
      }}
      className={`flp-tile font-bold tracking-normal ${sizeClass} ${
        animate ? "flp-hinge-active" : ""
      }`}
    >
      <span className="relative z-10 leading-none">{glyph === " " ? "\u00A0" : glyph}</span>
    </span>
  );
}

/**
 * Fixed-Length Mechanical Split-Flap Word Row with left-to-right cascade hinge flipping.
 */
export function SplitFlapWord({
  text,
  length,
  tone = "white",
  size = "md",
  cycleKey = 0,
  staggerMs = 28,
  durationMs,
  className = "",
}: {
  text: string;
  length?: number;
  tone?: FlapTone;
  size?: "xs" | "sm" | "md" | "lg";
  cycleKey?: number;
  staggerMs?: number;
  durationMs?: number;
  className?: string;
}) {
  const clean = text.toUpperCase();
  const targetLen = length ?? clean.length;
  const padded = clean.padEnd(targetLen, " ").slice(0, targetLen);
  const chars = Array.from(padded);

  return (
    <span
      aria-label={clean.trim() || "blank"}
      className={`inline-flex flex-wrap items-center gap-[3px] ${className}`}
    >
      {chars.map((ch, idx) => (
        <SplitFlapCell
          key={`${idx}-${ch}-${cycleKey}`}
          char={ch}
          tone={tone}
          size={size}
          animate={cycleKey > 0}
          delayMs={idx * staggerMs}
          durationMs={durationMs}
        />
      ))}
    </span>
  );
}

/**
 * Recessed Matte Anodized Split-Flap Cabinet Housing.
 */
export function FlapCabinet({
  title,
  rightMeta,
  children,
  className = "",
}: {
  title?: string;
  rightMeta?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`flp-cabinet min-w-0 p-3.5 sm:p-4 ${className}`}>
      {title || rightMeta ? (
        <div
          style={{ borderColor: "var(--flp-tile-border)" }}
          className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b pb-2"
        >
          <div className="flex items-center gap-2">
            <span
              style={{ backgroundColor: "var(--flp-tile-pin)" }}
              className="h-1.5 w-1.5 rounded-full"
              aria-hidden="true"
            />
            {title ? (
              <span
                style={{ color: "var(--flp-tile-muted)" }}
                className="flp-mono text-[10px] font-semibold tracking-[0.16em] uppercase"
              >
                {title}
              </span>
            ) : null}
          </div>
          {rightMeta ? <div className="flp-mono text-[10px]">{rightMeta}</div> : null}
        </div>
      ) : null}
      <div className="min-w-0">{children}</div>
    </div>
  );
}

/**
 * Mechanical Drum Rotor Loader (honors prefers-reduced-motion).
 */
export function FlapLoader({
  size = "sm",
  label,
  className = "",
}: {
  size?: "xs" | "sm" | "md";
  label?: string;
  className?: string;
}) {
  const dim = size === "xs" ? "h-3.5 w-3.5" : size === "md" ? "h-5 w-5" : "h-4 w-4";
  return (
    <span
      role="status"
      aria-live="polite"
      className={`flp-mono inline-flex items-center gap-2 text-xs text-[var(--flp-yellow-text)] ${className}`}
    >
      <svg
        viewBox="0 0 20 20"
        fill="none"
        className={`flp-rotor-spin shrink-0 ${dim}`}
        aria-hidden="true"
      >
        <circle
          cx="10"
          cy="10"
          r="7.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeDasharray="24 14"
        />
        <circle cx="10" cy="10" r="2.2" fill="currentColor" />
      </svg>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

/**
 * 7-State Concourse Dispatch Button (default, hover, active, focus-visible, disabled, loading).
 */
export function FlapButton({
  children,
  variant = "yellow",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  type = "button",
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "yellow" | "cabinet" | "outline" | "danger";
  size?: "sm" | "md";
  loading?: boolean;
}) {
  const isDisabled = disabled || loading;

  const variantStyle: Record<"yellow" | "cabinet" | "outline" | "danger", React.CSSProperties> = {
    yellow: {
      backgroundColor: "var(--flp-yellow-fill)",
      color: "var(--flp-on-yellow)",
      borderColor: "var(--flp-yellow-fill)",
    },
    cabinet: {
      backgroundColor: "var(--flp-cabinet-bezel)",
      color: "var(--flp-tile-ink)",
      borderColor: "var(--flp-tile-border)",
    },
    outline: {
      backgroundColor: "var(--flp-bg-elevated)",
      color: "var(--flp-ink)",
      borderColor: "var(--flp-rule-strong)",
    },
    danger: {
      backgroundColor: "var(--flp-coral-soft)",
      color: "var(--flp-coral-text)",
      borderColor: "var(--flp-coral)",
    },
  };

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        ...variantStyle[variant],
        borderRadius: "var(--flp-radius-tile)",
      }}
      className={`flp-transition flp-mono inline-flex cursor-pointer items-center justify-center gap-2 border font-semibold tracking-[0.06em] uppercase active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--flp-yellow)] disabled:cursor-not-allowed disabled:opacity-45 hover:brightness-95 ${
        size === "sm" ? "px-3 py-1.5 text-[11px]" : "px-4 py-2 text-xs"
      } ${className}`}
      {...rest}
    >
      {loading ? <FlapLoader size="xs" /> : null}
      {children}
    </button>
  );
}

/**
 * Dispatcher Console Input with 7-state boundaries (aria-invalid & role="alert").
 */
export function FlapInput({
  label,
  error,
  helperText,
  mono = false,
  className = "",
  id,
  disabled,
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
  helperText?: string;
  mono?: boolean;
}) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errId = `${inputId}-err`;

  return (
    <div className={`min-w-0 space-y-1.5 ${className}`}>
      {label ? (
        <label
          htmlFor={inputId}
          className="flp-mono block text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--flp-ink-secondary)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : undefined}
        style={{
          backgroundColor: "var(--flp-bg-elevated)",
          color: "var(--flp-ink)",
          borderColor: error ? "var(--flp-coral)" : "var(--flp-rule-strong)",
          borderRadius: "var(--flp-radius-tile)",
        }}
        className={`flp-transition w-full min-w-0 border px-3 py-2 text-sm placeholder:text-[var(--flp-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--flp-yellow)] disabled:cursor-not-allowed disabled:opacity-45 ${
          mono ? "flp-mono" : ""
        }`}
        {...rest}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          className="flex items-start gap-1.5 text-xs font-medium text-[var(--flp-coral-text)]"
        >
          <FlapIcon icon={AlertCircle} size="xs" className="mt-0.5 shrink-0" />
          <span>{error}</span>
        </p>
      ) : helperText ? (
        <p className="text-xs text-[var(--flp-ink-muted)]">{helperText}</p>
      ) : null}
    </div>
  );
}

/**
 * Concourse Signal Status Lamp Badge.
 */
export function FlapStatusLamp({
  status,
  label,
  blink = false,
}: {
  status: "boarding" | "ontime" | "delayed" | "scheduled";
  label: string;
  blink?: boolean;
}) {
  const map = {
    boarding: {
      dot: "var(--flp-emerald)",
      text: "var(--flp-emerald-text)",
      bg: "var(--flp-emerald-soft)",
      border: "var(--flp-emerald)",
    },
    ontime: {
      dot: "var(--flp-emerald)",
      text: "var(--flp-emerald-text)",
      bg: "var(--flp-emerald-soft)",
      border: "var(--flp-rule-strong)",
    },
    delayed: {
      dot: "var(--flp-coral)",
      text: "var(--flp-coral-text)",
      bg: "var(--flp-coral-soft)",
      border: "var(--flp-coral)",
    },
    scheduled: {
      dot: "var(--flp-yellow)",
      text: "var(--flp-yellow-text)",
      bg: "var(--flp-yellow-soft)",
      border: "var(--flp-yellow)",
    },
  };

  const s = map[status];
  return (
    <span
      style={{
        backgroundColor: s.bg,
        color: s.text,
        borderColor: s.border,
        borderRadius: "var(--flp-radius-tile)",
      }}
      className="flp-mono inline-flex items-center gap-1.5 border px-2 py-0.5 text-[10px] font-semibold tracking-[0.12em] uppercase"
    >
      <span
        style={{ backgroundColor: s.dot }}
        className={`h-1.5 w-1.5 rounded-full ${blink ? "flp-lamp-blink" : ""}`}
        aria-hidden="true"
      />
      <span>{label}</span>
    </span>
  );
}

/**
 * Concourse Rocker Segment Tabs.
 */
export function FlapSegmentTabs<T extends string>({
  items,
  value,
  onChange,
  className = "",
}: {
  items: Array<{ id: T; label: string; count?: number }>;
  value: T;
  onChange: (next: T) => void;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      style={{
        backgroundColor: "var(--flp-bg-surface)",
        borderColor: "var(--flp-rule)",
        borderRadius: "var(--flp-radius-tile)",
      }}
      className={`inline-flex max-w-full flex-wrap items-center gap-1 border p-1 ${className}`}
    >
      {items.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            style={{
              backgroundColor: active ? "var(--flp-cabinet-bezel)" : "transparent",
              color: active ? "var(--flp-tile-yellow)" : "var(--flp-ink-secondary)",
              borderColor: active ? "var(--flp-tile-border)" : "transparent",
              borderRadius: "var(--flp-radius-tile)",
            }}
            className="flp-mono flp-transition inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 text-[11px] font-semibold tracking-[0.08em] uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--flp-yellow)]"
          >
            <span>{item.label}</span>
            {item.count !== undefined ? <span className="opacity-70">{item.count}</span> : null}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Electro-Mechanical Toggle Switch.
 */
export function FlapSwitch({
  checked,
  onChange,
  label,
  hint,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  hint?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      style={{
        borderColor: checked ? "var(--flp-yellow)" : "var(--flp-rule)",
        backgroundColor: "var(--flp-bg-elevated)",
        borderRadius: "var(--flp-radius-tile)",
      }}
      className="flp-transition flex w-full min-w-0 cursor-pointer items-center justify-between gap-3 border px-3.5 py-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--flp-yellow)]"
    >
      <div className="min-w-0">
        <div className="text-sm font-medium text-[var(--flp-ink)]">{label}</div>
        {hint ? <div className="mt-0.5 text-xs text-[var(--flp-ink-muted)]">{hint}</div> : null}
      </div>
      <span
        style={{
          backgroundColor: checked ? "var(--flp-yellow-fill)" : "var(--flp-bg-surface)",
          borderColor: checked ? "var(--flp-yellow)" : "var(--flp-rule-strong)",
        }}
        className="flp-transition relative inline-flex h-5 w-10 shrink-0 items-center rounded-[2px] border p-0.5"
        aria-hidden="true"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--flp-on-yellow)" : "var(--flp-ink-muted)",
            transform: checked ? "translateX(18px)" : "translateX(0px)",
          }}
          className="flp-transition block h-3.5 w-3.5 rounded-[1px]"
        />
      </span>
    </button>
  );
}

/**
 * Bilingual Primitives Lab for Split-Flap Departure Board (Solari Terminal 04).
 */
export function SplitFlapPrimitivesDemo({ locale = "zh" }: { locale?: FlapLocale }) {
  const isZh = locale === "zh";
  const [boardWord, setBoardWord] = React.useState("TOKYO HND");
  const [boardTone, setBoardTone] = React.useState<FlapTone>("yellow");
  const [flipWave, setFlipWave] = React.useState(1);
  const [slowFactor, setSlowFactor] = React.useState<1 | 2>(1);
  const [motionRun, setMotionRun] = React.useState(0);
  const [gateOpen, setGateOpen] = React.useState(false);

  const PRESETS = [
    { text: "TOKYO HND", tone: "yellow" as FlapTone },
    { text: "BOARDING", tone: "emerald" as FlapTone },
    { text: "GATE B14", tone: "white" as FlapTone },
    { text: "DELAY 25M", tone: "coral" as FlapTone },
  ];

  const SWATCHES = [
    {
      name: isZh ? "阳极炭黑机柜" : "Anodized Charcoal",
      token: "--flp-bg",
      hex: "#121316 / #e7e9ec",
    },
    {
      name: isZh ? "机械翻牌盒" : "Cassette Bay",
      token: "--flp-cabinet-bezel",
      hex: "#0b0c0e / #181a1f",
    },
    {
      name: isZh ? "出发信号黄" : "Departure Yellow",
      token: "--flp-yellow",
      hex: "#f5c518 / #9a6f00",
    },
    {
      name: isZh ? "登机翡翠绿" : "Signal Emerald",
      token: "--flp-emerald",
      hex: "#22c55e / #15803d",
    },
  ];

  const MOTION_TRACKS = [
    {
      id: "lamp",
      code: "LAMP",
      label: isZh ? "信号灯继电器切换" : "Signal Lamp Relay",
      spec: `${140 * slowFactor}ms · cubic-bezier(0.2, 0.85, 0.3, 1)`,
      durationMs: 140 * slowFactor,
      accent: "var(--flp-emerald)",
    },
    {
      id: "flap",
      code: "HINGE",
      label: isZh ? "单枚字符翻牌落位" : "Single Flap Hinge Drop",
      spec: `${190 * slowFactor}ms · @keyframes flp-hinge`,
      durationMs: 190 * slowFactor,
      accent: "var(--flp-yellow)",
    },
    {
      id: "cascade",
      code: "WAVE",
      label: isZh ? "整行级联波浪刷新" : "Multi-Cell Cascade Wave",
      spec: `${320 * slowFactor}ms · 28ms stagger/cell`,
      durationMs: 320 * slowFactor,
      accent: "var(--flp-coral)",
    },
  ];

  return (
    <div className="flp-root min-h-full w-full overflow-x-hidden px-4 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-5xl space-y-12">
        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--flp-rule)] pb-6">
          <div className="flex items-center gap-3">
            <FlapTerminalMark className="h-9 w-9" />
            <div className="min-w-0">
              <div className="flp-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--flp-yellow-text)]">
                SOLARI TERMINAL 04 · TN-BRAND-086
              </div>
              <h1 className="flp-display text-2xl font-bold uppercase sm:text-3xl">
                {isZh ? "机械翻牌原语实验室" : "Split-Flap Primitives Lab"}
              </h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <FlapStatusLamp status="boarding" label={isZh ? "机柜在线" : "DRUM ONLINE"} blink />
            <FlapStatusLamp status="scheduled" label="40 BLADES" />
          </div>
        </header>

        {/* Section 01: Live Interactive Split-Flap Character Composer */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="flp-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--flp-yellow-text)]">
                {isZh ? "01 · 实时机械翻牌测试台" : "01 · LIVE SPLIT-FLAP CELL COMPOSER"}
              </span>
              <h2 className="flp-display mt-1 text-xl font-bold uppercase sm:text-2xl">
                {isZh ? "纯 CSS 1px 铰链轴缝与级联翻页" : "Pure-CSS 1px Hinge Seam & Cascade Flip"}
              </h2>
            </div>
            <FlapButton size="sm" variant="yellow" onClick={() => setFlipWave((w) => w + 1)}>
              <FlapIcon icon={RefreshCw} size="xs" />
              <span>{isZh ? "触发级联翻牌" : "Trigger Flip"}</span>
            </FlapButton>
          </div>

          <FlapCabinet
            title="CONCOURSE MODULE · 10-CELL CASSETTE"
            rightMeta={
              <span style={{ color: "var(--flp-tile-yellow)" }}>{`WAVE #0${flipWave}`}</span>
            }
          >
            <div className="space-y-4">
              <div className="overflow-x-auto pb-1">
                <SplitFlapWord
                  text={boardWord}
                  length={10}
                  tone={boardTone}
                  size="lg"
                  cycleKey={flipWave}
                  durationMs={190 * slowFactor}
                />
              </div>

              <div className="grid grid-cols-1 gap-3 border-t border-[var(--flp-tile-border)] pt-3 sm:grid-cols-12 sm:items-end">
                <div className="min-w-0 sm:col-span-6">
                  <label
                    htmlFor="flp-lab-input"
                    style={{ color: "var(--flp-tile-muted)" }}
                    className="flp-mono mb-1 block text-[10px] font-semibold tracking-[0.14em] uppercase"
                  >
                    {isZh ? "输入翻牌字母（最多 10 位）" : "COMPOSE FLAP TEXT (MAX 10 CHARS)"}
                  </label>
                  <input
                    id="flp-lab-input"
                    type="text"
                    maxLength={10}
                    value={boardWord}
                    onChange={(e) => {
                      setBoardWord(e.target.value.toUpperCase());
                      setFlipWave((w) => w + 1);
                    }}
                    style={{
                      backgroundColor: "var(--flp-tile-top)",
                      color: "var(--flp-tile-ink)",
                      borderColor: "var(--flp-tile-border)",
                    }}
                    className="flp-mono w-full rounded-[3px] border px-3 py-1.5 text-sm uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--flp-yellow)]"
                  />
                </div>
                <div className="flex flex-wrap gap-1.5 sm:col-span-6 sm:justify-end">
                  {PRESETS.map((p) => (
                    <button
                      key={p.text}
                      type="button"
                      onClick={() => {
                        setBoardWord(p.text);
                        setBoardTone(p.tone);
                        setFlipWave((w) => w + 1);
                      }}
                      style={{
                        backgroundColor: "var(--flp-tile-top)",
                        color: "var(--flp-tile-ink)",
                        borderColor: "var(--flp-tile-border)",
                      }}
                      className="flp-mono flp-transition cursor-pointer rounded-[3px] border px-2.5 py-1.5 text-[10px] font-semibold tracking-[0.08em] hover:border-[var(--flp-yellow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--flp-yellow)]"
                    >
                      {p.text}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </FlapCabinet>
        </section>

        {/* Section 02: Color Architecture */}
        <section className="space-y-4">
          <span className="flp-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--flp-yellow-text)]">
            {isZh ? "02 · 机柜材质与信号色系" : "02 · CABINET CHASSIS & SIGNAL PALETTE"}
          </span>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SWATCHES.map((sw) => (
              <div
                key={sw.token}
                style={{
                  backgroundColor: "var(--flp-bg-surface)",
                  borderColor: "var(--flp-rule)",
                  borderRadius: "var(--flp-radius-bay)",
                }}
                className="min-w-0 border p-4"
              >
                <div
                  style={{
                    backgroundColor: `var(${sw.token})`,
                    borderColor: "var(--flp-rule-strong)",
                  }}
                  className="mb-3 h-11 w-full rounded-[2px] border"
                />
                <div className="text-sm font-semibold text-[var(--flp-ink)]">{sw.name}</div>
                <div className="flp-mono mt-0.5 text-[11px] text-[var(--flp-ink-muted)]">
                  {sw.token}
                </div>
                <div className="flp-mono mt-1 text-[10px] text-[var(--flp-ink-secondary)]">
                  {sw.hex}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 03: 7-State Controls & 1.6px Concourse Icons */}
        <section className="space-y-5">
          <div className="min-w-0">
            <span className="flp-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--flp-yellow-text)]">
              {isZh ? "03 · 七态调度控件与 1.6PX 航站图标" : "03 · 7-STATE CONTROLS & 1.6PX ICONS"}
            </span>
            <h2 className="flp-display mt-1 text-xl font-bold uppercase sm:text-2xl">
              {isZh ? "完整交互边界与故障校验" : "Loading, Disabled & Fault Validation States"}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div
              style={{
                backgroundColor: "var(--flp-bg-surface)",
                borderColor: "var(--flp-rule)",
                borderRadius: "var(--flp-radius-bay)",
              }}
              className="min-w-0 space-y-4 border p-5 lg:col-span-6"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <FlapButton variant="yellow">
                  <FlapIcon icon={Plane} size="xs" />
                  <span>{isZh ? "下发登机口" : "Dispatch Gate"}</span>
                </FlapButton>
                <FlapButton variant="cabinet">
                  <FlapIcon icon={Radio} size="xs" />
                  <span>{isZh ? "播报 PA" : "Broadcast"}</span>
                </FlapButton>
                <FlapButton variant="yellow" loading>
                  <span>{isZh ? "鼓轮同步中" : "Syncing..."}</span>
                </FlapButton>
                <FlapButton variant="outline" disabled>
                  <span>{isZh ? "联锁锁定" : "Interlocked"}</span>
                </FlapButton>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--flp-rule)] pt-4">
                <FlapLoader
                  size="sm"
                  label={
                    isZh ? "步进电机正在校准 04 号机柜..." : "Stepper drum calibrating Bay 04..."
                  }
                />
                <FlapStatusLamp status="delayed" label="GATE HOLD" />
              </div>

              <FlapInput
                label={isZh ? "调度员工号校验（Error 态示例）" : "DISPATCHER BADGE (ERROR STATE)"}
                value="T4-??"
                readOnly
                mono
                error={
                  isZh
                    ? "工号格式无效：必须以 T4- 开头并包含 4 位数字。"
                    : "Invalid badge ID: must start with T4- followed by 4 digits."
                }
              />
            </div>

            <div
              style={{
                backgroundColor: "var(--flp-bg-surface)",
                borderColor: "var(--flp-rule)",
                borderRadius: "var(--flp-radius-bay)",
              }}
              className="min-w-0 space-y-4 border p-5 lg:col-span-6"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flp-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--flp-ink-muted)]">
                  {isZh ? "1.6PX 航站楼工业图标矩阵" : "1.6PX CONCOURSE SIGNAGE ICONS"}
                </span>
                <span className="flp-mono text-[11px] text-[var(--flp-yellow-text)]">
                  STROKE 1.60PX
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                {[
                  { icon: Plane, label: "FLIGHT" },
                  { icon: Clock, label: "UTC" },
                  { icon: Radio, label: "PA BUS" },
                  { icon: Volume2, label: "CLACK" },
                  { icon: RefreshCw, label: "FLIP" },
                  { icon: Compass, label: "RUNWAY" },
                  { icon: Terminal, label: "BAY 04" },
                  { icon: Lock, label: "LOCK" },
                  { icon: Wrench, label: "DRUM" },
                  { icon: Grid2x2, label: "MATRIX" },
                  { icon: SlidersHorizontal, label: "CADENCE" },
                  { icon: Settings, label: "RELAY" },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{
                      borderColor: "var(--flp-rule-faint)",
                      backgroundColor: "var(--flp-bg-elevated)",
                    }}
                    className="flex min-w-0 flex-col items-center justify-center gap-1.5 rounded-[3px] border py-3"
                  >
                    <FlapIcon
                      icon={item.icon}
                      size="md"
                      className="text-[var(--flp-yellow-text)]"
                    />
                    <span className="flp-mono text-[9px] text-[var(--flp-ink-muted)]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 04: Mechanical Motion Timing Lab */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="flp-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--flp-yellow-text)]">
                {isZh ? "04 · 机械翻牌铰链动效" : "04 · HINGE MOTION TIMING LAB"}
              </span>
              <h2 className="flp-display mt-1 text-xl font-bold uppercase sm:text-2xl">
                {isZh ? "重力下落翻页 × 阶梯级联刷新" : "Gravity Flap Drop × Staggered Wave"}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <FlapButton
                size="sm"
                variant={slowFactor === 2 ? "cabinet" : "outline"}
                onClick={() => setSlowFactor((f) => (f === 1 ? 2 : 1))}
              >
                <span>{slowFactor === 2 ? "2× SLOW" : "1× DRUM"}</span>
              </FlapButton>
              <FlapButton
                size="sm"
                variant="yellow"
                onClick={() => {
                  setGateOpen((v) => !v);
                  setMotionRun((r) => r + 1);
                  setFlipWave((w) => w + 1);
                }}
              >
                <FlapIcon icon={gateOpen ? RotateCcw : Play} size="xs" />
                <span>{isZh ? "测试翻牌波" : "Fire Cascade"}</span>
              </FlapButton>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "var(--flp-bg-surface)",
              borderColor: "var(--flp-rule)",
              borderRadius: "var(--flp-radius-bay)",
            }}
            className="divide-y divide-[var(--flp-rule-faint)] border"
          >
            {MOTION_TRACKS.map((track) => (
              <div
                key={`${track.id}-${motionRun}`}
                className="grid grid-cols-1 gap-3 p-4 md:grid-cols-12 md:items-center"
              >
                <div className="min-w-0 md:col-span-5">
                  <div className="flex items-center gap-2">
                    <span className="flp-mono text-xs font-semibold text-[var(--flp-yellow-text)]">
                      {track.code}
                    </span>
                    <span className="text-xs font-medium text-[var(--flp-ink)]">{track.label}</span>
                  </div>
                  <div className="flp-mono mt-0.5 text-[11px] text-[var(--flp-ink-muted)]">
                    {track.spec}
                  </div>
                </div>
                <div className="min-w-0 md:col-span-7">
                  <div
                    style={{
                      borderColor: "var(--flp-rule)",
                      backgroundColor: "var(--flp-bg)",
                    }}
                    className="h-6 w-full overflow-hidden rounded-[2px] border"
                  >
                    <div
                      style={{
                        backgroundColor: track.accent,
                        width: gateOpen ? "86%" : "14%",
                        transitionProperty: "width",
                        transitionDuration: `${track.durationMs}ms`,
                        transitionTimingFunction: "cubic-bezier(0.2, 0.85, 0.3, 1)",
                      }}
                      className="h-full"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default SplitFlapPrimitivesDemo;
