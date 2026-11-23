import {
  Activity,
  AlertCircle,
  AudioWaveform,
  Check,
  Code2,
  Cpu,
  Disc3,
  Layers,
  Play,
  Radio,
  RotateCcw,
  Sliders,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import * as React from "react";

export type SynLocale = "zh" | "en";
export type SynChannelId = "magenta" | "cyan" | "gold" | "mint";
export type SynIconSize = "xs" | "sm" | "md" | "lg";

export type SynSyntaxTone =
  | "plain"
  | "magenta"
  | "cyan"
  | "gold"
  | "mint"
  | "coral"
  | "violet"
  | "muted"
  | "accent";

export interface SynCodeToken {
  text: string;
  tone?: SynSyntaxTone;
}

export interface SynCodeLine {
  tokens: SynCodeToken[];
  active?: boolean;
}

export function synChannelClass(channel: SynChannelId): string {
  return `syn-accent-${channel}`;
}

/**
 * Clean-room segmented 1984 Outrun sun & horizon emblem for Solstice '84.
 */
export function SynSunMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient
          id="syn-sun-grad"
          x1="18"
          y1="6"
          x2="18"
          y2="26"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="var(--syn-sun-top)" />
          <stop offset="56%" stopColor="var(--syn-sun-mid)" />
          <stop offset="100%" stopColor="var(--syn-sun-bot)" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="32"
        height="32"
        rx="6"
        fill="var(--syn-bg-deep)"
        stroke="var(--syn-border-strong)"
        strokeWidth="1.5"
      />
      <circle cx="18" cy="16.5" r="9" fill="url(#syn-sun-grad)" />
      <rect x="8.5" y="17.5" width="19" height="1.4" fill="var(--syn-bg-deep)" />
      <rect x="8.5" y="20.4" width="19" height="1.8" fill="var(--syn-bg-deep)" />
      <rect x="8.5" y="23.5" width="19" height="2.2" fill="var(--syn-bg-deep)" />
      <line
        x1="5.5"
        y1="26.8"
        x2="30.5"
        y2="26.8"
        stroke="var(--syn-accent)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <line
        x1="10"
        y1="29.8"
        x2="26"
        y2="29.8"
        stroke="var(--syn-cyan)"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeOpacity="0.8"
      />
    </svg>
  );
}

/**
 * Pure-CSS perspective horizon sun-grid architectural stage.
 */
export function SynHorizonGrid({
  animated = true,
  bpm = 118,
  label,
  className = "",
}: {
  animated?: boolean;
  bpm?: number;
  label?: string;
  className?: string;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--syn-bg-deep)",
        borderColor: "var(--syn-border-strong)",
        borderRadius: "var(--syn-radius-card)",
        boxShadow: "var(--syn-glow-ring)",
      }}
      className={`relative h-36 overflow-hidden border ${className}`}
    >
      {/* Atmospheric Horizon Sky Gradient */}
      <div
        style={{
          background:
            "radial-gradient(circle at 50% 60%, var(--syn-accent-soft) 0%, transparent 66%)",
        }}
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      {/* Segmented Outrun Sun Disc */}
      <div
        style={{
          background:
            "linear-gradient(180deg, var(--syn-sun-top) 0%, var(--syn-sun-mid) 56%, var(--syn-sun-bot) 100%)",
        }}
        className="pointer-events-none absolute top-3 left-1/2 h-16 w-16 -translate-x-1/2 overflow-hidden rounded-full"
        aria-hidden="true"
      >
        <div className="mt-7 h-[2px] w-full bg-[var(--syn-bg-deep)]" />
        <div className="mt-1.5 h-[2.5px] w-full bg-[var(--syn-bg-deep)]" />
        <div className="mt-1.5 h-[3px] w-full bg-[var(--syn-bg-deep)]" />
        <div className="mt-1.5 h-[3.5px] w-full bg-[var(--syn-bg-deep)]" />
      </div>

      {/* Laser Horizon Line */}
      <div
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, var(--syn-grid-horizon) 20%, var(--syn-accent) 50%, var(--syn-grid-horizon) 80%, transparent 100%)",
        }}
        className="pointer-events-none absolute inset-x-0 top-[76px] h-[2px]"
        aria-hidden="true"
      />

      {/* Pure-CSS 3D Perspective Grid Floor */}
      <div
        className={`syn-horizon-plane pointer-events-none absolute inset-x-[-28px] top-[77px] h-24 ${
          animated ? "syn-horizon-cruise" : ""
        }`}
        aria-hidden="true"
      />

      {/* Telemetry Overlay Chips */}
      <div className="relative z-10 flex h-full flex-col justify-between p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="syn-mono inline-flex items-center gap-1.5 rounded-[var(--syn-radius-pill)] border border-[var(--syn-border-strong)] bg-[var(--syn-bg-card)] px-2 py-0.5 text-[10px] font-semibold text-[var(--syn-accent-text)]">
            <span
              className={`h-1.5 w-1.5 rounded-full bg-[var(--syn-accent)] ${
                animated ? "syn-led-pulse" : ""
              }`}
              aria-hidden="true"
            />
            {label ?? "HORIZON GRID · 1984"}
          </span>
          <span className="syn-mono rounded-[var(--syn-radius-pill)] border border-[var(--syn-border)] bg-[var(--syn-bg-card)] px-2 py-0.5 text-[10px] font-semibold text-[var(--syn-cyan-text)]">
            {bpm} BPM
          </span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="syn-mono rounded-[var(--syn-radius-ctrl)] border border-[var(--syn-border)] bg-[var(--syn-bg-card)] px-2 py-0.5 text-[10px] text-[var(--syn-ink-muted)]">
            {animated ? "CRUISE: LOCKED" : "CRUISE: PAUSED"}
          </span>
          <span className="syn-mono rounded-[var(--syn-radius-ctrl)] border border-[var(--syn-border)] bg-[var(--syn-bg-card)] px-2 py-0.5 text-[10px] text-[var(--syn-gold-text)]">
            POLY-6 · STEREO
          </span>
        </div>
      </div>
    </div>
  );
}

const SYN_ICON_SPEC: Record<SynIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.8 },
  sm: { px: 16, stroke: 1.7 },
  md: { px: 18, stroke: 1.7 },
  lg: { px: 22, stroke: 1.6 },
};

export function SynIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: SynIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = SYN_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function SynLoader({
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
      className={`syn-mono inline-flex items-center gap-2 text-xs text-[var(--syn-accent-text)] ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`syn-orbit-spin shrink-0 ${dim}`}
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeOpacity="0.24"
          strokeWidth="2.3"
        />
        <path
          d="M12 3a9 9 0 0 1 8.5 6"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
      </svg>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

export interface SynButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "accent" | "magenta" | "cyan" | "gold" | "mint" | "surface" | "outline";
  size?: "sm" | "md";
  loading?: boolean;
}

export function SynButton({
  variant = "accent",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: SynButtonProps) {
  const sizeClass = size === "sm" ? "h-8 px-3 text-xs" : "h-10 px-4 text-xs";

  const variantClass: Record<NonNullable<SynButtonProps["variant"]>, string> = {
    accent:
      "border border-[var(--syn-accent-fill)] bg-[var(--syn-accent-fill)] text-[var(--syn-on-accent)] hover:opacity-92",
    magenta:
      "border border-[var(--syn-magenta-fill)] bg-[var(--syn-magenta-fill)] text-[var(--syn-on-magenta)] hover:opacity-92",
    cyan: "border border-[var(--syn-cyan-fill)] bg-[var(--syn-cyan-fill)] text-[var(--syn-on-cyan)] hover:opacity-92",
    gold: "border border-[var(--syn-gold-fill)] bg-[var(--syn-gold-fill)] text-[var(--syn-on-gold)] hover:opacity-92",
    mint: "border border-[var(--syn-mint-fill)] bg-[var(--syn-mint-fill)] text-[var(--syn-on-mint)] hover:opacity-92",
    surface:
      "border border-[var(--syn-border-strong)] bg-[var(--syn-bg-surface)] text-[var(--syn-ink)] hover:border-[var(--syn-accent)] hover:text-[var(--syn-accent-text)]",
    outline:
      "border border-[var(--syn-border-strong)] bg-transparent text-[var(--syn-ink)] hover:border-[var(--syn-accent)] hover:text-[var(--syn-accent-text)]",
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{ borderRadius: "var(--syn-radius-ctrl)" }}
      className={[
        "syn-transition inline-flex cursor-pointer select-none items-center justify-center gap-1.5 font-semibold whitespace-nowrap active:scale-[0.985]",
        variantClass[variant],
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--syn-accent)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <SynLoader size="xs" className="text-current" /> : null}
      {children}
    </button>
  );
}

export function SynBadge({
  children,
  tone = "accent",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "accent" | "magenta" | "cyan" | "gold" | "mint" | "coral" | "violet" | "muted";
  className?: string;
}) {
  const toneStyles: Record<typeof tone, React.CSSProperties> = {
    accent: {
      borderColor: "var(--syn-accent)",
      backgroundColor: "var(--syn-accent-soft)",
      color: "var(--syn-accent-text)",
    },
    magenta: {
      borderColor: "var(--syn-magenta)",
      backgroundColor: "var(--syn-magenta-soft)",
      color: "var(--syn-magenta-text)",
    },
    cyan: {
      borderColor: "var(--syn-cyan)",
      backgroundColor: "var(--syn-cyan-soft)",
      color: "var(--syn-cyan-text)",
    },
    gold: {
      borderColor: "var(--syn-gold)",
      backgroundColor: "var(--syn-gold-soft)",
      color: "var(--syn-gold-text)",
    },
    mint: {
      borderColor: "var(--syn-mint)",
      backgroundColor: "var(--syn-mint-soft)",
      color: "var(--syn-mint-text)",
    },
    coral: {
      borderColor: "var(--syn-coral)",
      backgroundColor: "var(--syn-coral-soft)",
      color: "var(--syn-coral-text)",
    },
    violet: {
      borderColor: "var(--syn-violet)",
      backgroundColor: "var(--syn-violet-soft)",
      color: "var(--syn-violet-text)",
    },
    muted: {
      borderColor: "var(--syn-border-strong)",
      backgroundColor: "var(--syn-bg-surface)",
      color: "var(--syn-ink-muted)",
    },
  };

  return (
    <span
      style={{ ...toneStyles[tone], borderRadius: "var(--syn-radius-pill)" }}
      className={`syn-mono inline-flex items-center gap-1 border px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.04em] whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

export interface SynInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helper?: string;
  error?: string;
}

export function SynInput({ label, helper, error, id, className = "", ...props }: SynInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errId = `${inputId}-err`;

  return (
    <div className="min-w-0 space-y-1.5">
      {label ? (
        <label htmlFor={inputId} className="block text-xs font-semibold text-[var(--syn-ink-sub)]">
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : undefined}
        style={{
          borderRadius: "var(--syn-radius-ctrl)",
          borderColor: error ? "var(--syn-coral)" : "var(--syn-border-strong)",
        }}
        className={[
          "syn-transition h-10 w-full min-w-0 border bg-[var(--syn-bg-deep)] px-3 text-sm text-[var(--syn-ink)] placeholder:text-[var(--syn-ink-muted)]",
          "hover:border-[var(--syn-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--syn-accent)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          className="flex items-center gap-1.5 text-xs font-medium text-[var(--syn-coral-text)]"
        >
          <SynIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : helper ? (
        <p className="text-xs text-[var(--syn-ink-muted)]">{helper}</p>
      ) : null}
    </div>
  );
}

export function SynToggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-1.5">
      <div className="min-w-0">
        <div className="text-sm font-semibold text-[var(--syn-ink)]">{label}</div>
        {description ? (
          <p className="mt-0.5 text-xs leading-relaxed text-[var(--syn-ink-muted)]">
            {description}
          </p>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        style={{
          borderColor: checked ? "var(--syn-accent)" : "var(--syn-border-strong)",
          backgroundColor: checked ? "var(--syn-accent-soft)" : "var(--syn-bg-deep)",
          borderRadius: "var(--syn-radius-pill)",
        }}
        className="syn-transition relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--syn-accent)]"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--syn-accent-fill)" : "var(--syn-ink-muted)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
          }}
          className="syn-transition block h-4 w-4 rounded-full"
        />
      </button>
    </div>
  );
}

export function SynTabs<T extends string>({
  items,
  value,
  onChange,
  ariaLabel = "Rack tabs",
}: {
  items: Array<{ id: T; label: string }>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      style={{ borderRadius: "var(--syn-radius-card)" }}
      className="inline-flex max-w-full flex-wrap items-center gap-1 border border-[var(--syn-border)] bg-[var(--syn-bg-surface)] p-1"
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
              borderRadius: "var(--syn-radius-ctrl)",
              backgroundColor: active ? "var(--syn-accent-fill)" : "transparent",
              color: active ? "var(--syn-on-accent)" : "var(--syn-ink-sub)",
            }}
            className="syn-transition cursor-pointer px-3 py-1.5 text-xs font-semibold whitespace-nowrap hover:text-[var(--syn-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--syn-accent)]"
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

const SYN_CHANNEL_OPTIONS: Array<{
  id: SynChannelId;
  zh: string;
  en: string;
  swatchVar: string;
}> = [
  { id: "magenta", zh: "落日洋红", en: "Magenta", swatchVar: "var(--syn-magenta)" },
  { id: "cyan", zh: "激光青", en: "Laser Cyan", swatchVar: "var(--syn-cyan)" },
  { id: "gold", zh: "镀铬金", en: "Chrome Gold", swatchVar: "var(--syn-gold)" },
  { id: "mint", zh: "信号薄荷", en: "Signal Mint", swatchVar: "var(--syn-mint)" },
];

export function SynChannelPicker({
  value,
  onChange,
  locale = "zh",
}: {
  value: SynChannelId;
  onChange: (next: SynChannelId) => void;
  locale?: SynLocale;
}) {
  const isZh = locale === "zh";
  return (
    <div
      role="radiogroup"
      aria-label={isZh ? "霓虹通道主色" : "Neon accent channel"}
      className="flex flex-wrap items-center gap-1.5"
    >
      {SYN_CHANNEL_OPTIONS.map((opt) => {
        const selected = opt.id === value;
        return (
          <button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(opt.id)}
            style={{
              borderRadius: "var(--syn-radius-pill)",
              borderColor: selected ? "var(--syn-accent)" : "var(--syn-border)",
              backgroundColor: selected ? "var(--syn-accent-soft)" : "var(--syn-bg-surface)",
              color: selected ? "var(--syn-accent-text)" : "var(--syn-ink-sub)",
            }}
            className="syn-transition inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--syn-accent)]"
          >
            <span
              style={{ backgroundColor: opt.swatchVar }}
              className="h-2.5 w-2.5 rounded-full"
              aria-hidden="true"
            />
            <span>{isZh ? opt.zh : opt.en}</span>
          </button>
        );
      })}
    </div>
  );
}

const SYN_TONE_VAR: Record<SynSyntaxTone, string> = {
  plain: "var(--syn-ink)",
  magenta: "var(--syn-magenta-text)",
  cyan: "var(--syn-cyan-text)",
  gold: "var(--syn-gold-text)",
  mint: "var(--syn-mint-text)",
  coral: "var(--syn-coral-text)",
  violet: "var(--syn-violet-text)",
  muted: "var(--syn-ink-muted)",
  accent: "var(--syn-accent-text)",
};

export function SynRackMonitor({
  title,
  lines,
  statusLeft = "SOLSTICE '84",
  statusRight = "48kHz · 0.4ms",
}: {
  title: string;
  lines: SynCodeLine[];
  statusLeft?: string;
  statusRight?: string;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--syn-bg-deep)",
        borderColor: "var(--syn-border-strong)",
        borderRadius: "var(--syn-radius-card)",
      }}
      className="min-w-0 overflow-hidden border"
    >
      {/* Monitor Chrome Titlebar */}
      <div
        style={{
          backgroundColor: "var(--syn-bg-card)",
          borderColor: "var(--syn-border)",
        }}
        className="flex items-center justify-between gap-2 border-b px-3.5 py-2"
      >
        <div className="flex min-w-0 items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[var(--syn-magenta)]" aria-hidden="true" />
          <span className="h-2 w-2 rounded-full bg-[var(--syn-gold)]" aria-hidden="true" />
          <span className="h-2 w-2 rounded-full bg-[var(--syn-cyan)]" aria-hidden="true" />
          <span className="syn-mono truncate text-xs font-semibold text-[var(--syn-ink-sub)]">
            {title}
          </span>
        </div>
        <span className="syn-mono shrink-0 text-[10px] font-semibold text-[var(--syn-accent-text)]">
          UTF-8
        </span>
      </div>

      {/* Scrollable Code Buffer */}
      <div className="overflow-x-auto px-3.5 py-3">
        <div className="syn-mono min-w-max space-y-0.5 text-[12px] leading-[1.75]">
          {lines.map((line, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: line.active ? "var(--syn-bg-active)" : "transparent",
                borderRadius: "3px",
              }}
              className="flex items-baseline gap-3 px-2"
            >
              <span className="w-5 shrink-0 select-none text-right text-[11px] text-[var(--syn-ink-muted)]">
                {idx + 1}
              </span>
              <div className="whitespace-pre">
                {line.tokens.map((tok, tIdx) => (
                  <span key={tIdx} style={{ color: SYN_TONE_VAR[tok.tone ?? "plain"] }}>
                    {tok.text}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Rack Status Strip */}
      <div
        style={{
          backgroundColor: "var(--syn-bg-surface)",
          borderColor: "var(--syn-border)",
        }}
        className="syn-mono flex flex-wrap items-center justify-between gap-2 border-t px-3.5 py-1.5 text-[10px] font-semibold"
      >
        <span className="inline-flex items-center gap-1.5 text-[var(--syn-accent-text)]">
          <span className="syn-led-pulse h-1.5 w-1.5 rounded-full bg-[var(--syn-accent)]" />
          {statusLeft}
        </span>
        <span className="text-[var(--syn-ink-muted)]">{statusRight}</span>
      </div>
    </div>
  );
}

const SWATCH_LEDGER = [
  { token: "--syn-bg", dark: "#262335", light: "#fcf5ee", label: { zh: "主画布", en: "Canvas" } },
  {
    token: "--syn-bg-deep",
    dark: "#1b1728",
    light: "#f3e6da",
    label: { zh: "深机架", en: "Deep Rack" },
  },
  {
    token: "--syn-bg-card",
    dark: "#241b2f",
    light: "#ffffff",
    label: { zh: "机架卡片", en: "Rack Card" },
  },
  {
    token: "--syn-bg-surface",
    dark: "#34294f",
    light: "#f6ece2",
    label: { zh: "抬升面板", en: "Deck Panel" },
  },
  {
    token: "--syn-magenta-fill",
    dark: "#ff7edb",
    light: "#a81977",
    label: { zh: "落日洋红", en: "Sunset Magenta" },
  },
  {
    token: "--syn-cyan-fill",
    dark: "#36f9f6",
    light: "#095f73",
    label: { zh: "激光青", en: "Laser Cyan" },
  },
  {
    token: "--syn-gold-fill",
    dark: "#fede5d",
    light: "#854a06",
    label: { zh: "镀铬金", en: "Chrome Gold" },
  },
  {
    token: "--syn-mint-fill",
    dark: "#72f1b8",
    light: "#0e694a",
    label: { zh: "信号薄荷", en: "Signal Mint" },
  },
];

const LAB_CODE: SynCodeLine[] = [
  { tokens: [{ text: "/* Solstice '84 · SynthWave Outrun Token Layer */", tone: "muted" }] },
  {
    tokens: [
      { text: ".dark ", tone: "magenta" },
      { text: "{ ", tone: "plain" },
      { text: "color-scheme", tone: "cyan" },
      { text: ": ", tone: "muted" },
      { text: "dark", tone: "gold" },
      { text: "; }", tone: "plain" },
    ],
  },
  {
    active: true,
    tokens: [
      { text: "  --syn-bg", tone: "mint" },
      { text: ": ", tone: "muted" },
      { text: "#262335", tone: "gold" },
      { text: "; ", tone: "muted" },
      { text: "/* twilight indigo */", tone: "muted" },
    ],
  },
  {
    tokens: [
      { text: "  --syn-accent", tone: "accent" },
      { text: ": ", tone: "muted" },
      { text: "var(--syn-magenta)", tone: "cyan" },
      { text: ";", tone: "muted" },
    ],
  },
];

export default function SynthwavePrimitivesLab({ locale = "zh" }: { locale?: SynLocale }) {
  const isZh = locale === "zh";
  const [channel, setChannel] = React.useState<SynChannelId>("magenta");
  const [cruise, setCruise] = React.useState(true);
  const [tab, setTab] = React.useState<"buttons" | "inputs" | "motion">("buttons");
  const [simLoading, setSimLoading] = React.useState(false);
  const [patchKey, setPatchKey] = React.useState("SOL84-DX7");
  const [keyErr, setKeyErr] = React.useState("");

  const handleLoadTest = () => {
    setSimLoading(true);
    window.setTimeout(() => setSimLoading(false), 650);
  };

  const handleValidateKey = (val: string) => {
    setPatchKey(val);
    if (val.trim().length > 0 && !val.trim().startsWith("SOL84-")) {
      setKeyErr(isZh ? "音色库编号需以 SOL84- 开头。" : "Patch bank ID must start with SOL84-.");
    } else {
      setKeyErr("");
    }
  };

  return (
    <div className={`syn-root ${synChannelClass(channel)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1200px] space-y-8 px-4 py-8 sm:px-8 sm:py-10">
        {/* Header Bar */}
        <div className="syn-card flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <SynSunMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="syn-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--syn-accent-text)] uppercase">
                TN-BRAND-147 · SOLSTICE &apos;84
              </div>
              <h1 className="syn-display truncate text-xl font-bold text-[var(--syn-ink)] sm:text-2xl">
                {isZh ? "落日合成波 '84 原语实验室" : "SynthWave '84 Primitives Lab"}
              </h1>
            </div>
          </div>
          <SynChannelPicker value={channel} onChange={setChannel} locale={locale} />
        </div>

        {/* Horizon Grid Stage + Monitor */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-3 lg:col-span-6">
            <SynHorizonGrid
              animated={cruise}
              bpm={118}
              label={isZh ? "地平线透视网格 · 1984" : "PERSPECTIVE SUN GRID · 1984"}
            />
            <div className="syn-card px-4 py-2">
              <SynToggle
                checked={cruise}
                onChange={setCruise}
                label={isZh ? "地平线激光网格巡航" : "Horizon Laser Grid Cruise"}
                description={
                  isZh
                    ? "纯 CSS 透视网格滚动（在 prefers-reduced-motion 下自动暂停）"
                    : "Pure-CSS perspective grid scroll (pauses under prefers-reduced-motion)"
                }
              />
            </div>
          </div>
          <div className="min-w-0 lg:col-span-6">
            <SynRackMonitor
              title="registry/synthwave-outrun/tokens.css"
              lines={LAB_CODE}
              statusLeft={`CHANNEL: ${channel.toUpperCase()}`}
              statusRight="WCAG 2.1 AA >= 4.5:1"
            />
          </div>
        </div>

        {/* Dual-Polarity Swatch Ledger */}
        <section className="syn-card space-y-4 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="syn-display text-lg font-bold text-[var(--syn-ink)]">
              {isZh ? "双极色板账本（暮色靛紫 / 复古落日纸）" : "Dual-Polarity Swatch Ledger"}
            </h2>
            <SynBadge tone="mint">{isZh ? "明暗全量 >= 4.5:1" : "ALL PAIRS >= 4.5:1 AA"}</SynBadge>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {SWATCH_LEDGER.map((sw) => (
              <div key={sw.token} className="syn-deck flex items-center gap-3 p-3">
                <span
                  style={{ backgroundColor: `var(${sw.token})` }}
                  className="h-8 w-8 shrink-0 rounded-[4px] border border-[var(--syn-border-strong)]"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <div className="truncate text-xs font-semibold text-[var(--syn-ink)]">
                    {isZh ? sw.label.zh : sw.label.en}
                  </div>
                  <div className="syn-mono truncate text-[10px] text-[var(--syn-ink-muted)]">
                    {sw.dark} / {sw.light}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 7-State Control & Motion Lab */}
        <section className="syn-card space-y-5 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="syn-display text-lg font-bold text-[var(--syn-ink)]">
              {isZh ? "七态机架控件与图标规范" : "7-State Rack Controls & Icon Scale"}
            </h2>
            <SynTabs
              value={tab}
              onChange={setTab}
              ariaLabel={isZh ? "实验室分组" : "Lab sections"}
              items={[
                { id: "buttons", label: isZh ? "按钮与徽章" : "Buttons & Badges" },
                { id: "inputs", label: isZh ? "输入与校验" : "Inputs & Alerts" },
                { id: "motion", label: isZh ? "图标与动效" : "Icons & Motion" },
              ]}
            />
          </div>

          {tab === "buttons" ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <SynButton variant="accent">
                  <SynIcon icon={Play} size="xs" />
                  {isZh ? "触发当前通道" : "Trigger Active"}
                </SynButton>
                <SynButton variant="cyan">{isZh ? "激光青" : "Laser Cyan"}</SynButton>
                <SynButton variant="gold">{isZh ? "镀铬金" : "Chrome Gold"}</SynButton>
                <SynButton variant="mint">{isZh ? "信号薄荷" : "Signal Mint"}</SynButton>
                <SynButton variant="surface">{isZh ? "机架表面" : "Rack Surface"}</SynButton>
                <SynButton variant="outline">{isZh ? "描边控制" : "Outlined"}</SynButton>
                <SynButton variant="accent" loading={simLoading} onClick={handleLoadTest}>
                  {simLoading
                    ? isZh
                      ? "同步中"
                      : "Syncing"
                    : isZh
                      ? "测试加载态"
                      : "Test Loading"}
                </SynButton>
                <SynButton variant="surface" disabled>
                  {isZh ? "禁用态" : "Disabled"}
                </SynButton>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <SynBadge tone="magenta">MAGENTA · AA</SynBadge>
                <SynBadge tone="cyan">CYAN · 48KHZ</SynBadge>
                <SynBadge tone="gold">GOLD · 118BPM</SynBadge>
                <SynBadge tone="mint">MINT · SYNCED</SynBadge>
                <SynBadge tone="violet">SHADER · GLSL</SynBadge>
                <SynBadge tone="coral">CLIP · ALERT</SynBadge>
                <SynBadge tone="muted">RACK · IDLE</SynBadge>
              </div>
            </div>
          ) : null}

          {tab === "inputs" ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <SynInput
                label={
                  isZh
                    ? "音色库序列号（输入非 SOL84- 触发告警）"
                    : "Patch Bank ID (type non-SOL84- for error)"
                }
                value={patchKey}
                onChange={(e) => handleValidateKey(e.target.value)}
                error={keyErr}
                helper={
                  isZh
                    ? "支持键盘 Tab 聚焦与 aria-invalid 读屏提示"
                    : "Supports focus-visible outline and aria-invalid"
                }
              />
              <div className="syn-deck flex flex-col justify-between gap-3 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[var(--syn-ink)]">
                    {isZh ? "快捷状态演示" : "Quick Validation Actions"}
                  </span>
                  <SynBadge tone={keyErr ? "coral" : "mint"}>
                    {keyErr ? (isZh ? "校验失败" : "INVALID") : isZh ? "校验通过" : "VALID"}
                  </SynBadge>
                </div>
                <div className="flex flex-wrap gap-2">
                  <SynButton
                    size="sm"
                    variant="surface"
                    onClick={() => handleValidateKey("BAD-KEY")}
                  >
                    {isZh ? "触发报错" : "Trigger Error"}
                  </SynButton>
                  <SynButton
                    size="sm"
                    variant="accent"
                    onClick={() => handleValidateKey("SOL84-DX7")}
                  >
                    <SynIcon icon={RotateCcw} size="xs" />
                    {isZh ? "恢复有效值" : "Restore Valid"}
                  </SynButton>
                </div>
              </div>
            </div>
          ) : null}

          {tab === "motion" ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="syn-deck space-y-3 p-4">
                <div className="syn-mono text-xs font-semibold text-[var(--syn-accent-text)]">
                  {isZh ? "1.7px 丝印图标家族" : "1.7px Silkscreen Icon Suite"}
                </div>
                <div className="flex flex-wrap items-center gap-3 text-[var(--syn-ink)]">
                  {[
                    AudioWaveform,
                    Radio,
                    Disc3,
                    Sliders,
                    Cpu,
                    Code2,
                    Layers,
                    Terminal,
                    Activity,
                    Sparkles,
                    Zap,
                    Check,
                  ].map((Icon, i) => (
                    <span
                      key={i}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--syn-radius-ctrl)] border border-[var(--syn-border)] bg-[var(--syn-bg-card)]"
                    >
                      <SynIcon icon={Icon} size="md" />
                    </span>
                  ))}
                </div>
              </div>
              <div className="syn-deck space-y-3 p-4">
                <div className="syn-mono text-xs font-semibold text-[var(--syn-cyan-text)]">
                  {isZh ? "合成器动效节拍标尺" : "Synth Motion Cadence"}
                </div>
                <div className="syn-mono space-y-1.5 text-xs text-[var(--syn-ink-sub)]">
                  <div className="flex justify-between">
                    <span>--syn-dur-detent</span>
                    <span className="text-[var(--syn-gold-text)]">110ms</span>
                  </div>
                  <div className="flex justify-between">
                    <span>--syn-dur-channel</span>
                    <span className="text-[var(--syn-cyan-text)]">200ms</span>
                  </div>
                  <div className="flex justify-between">
                    <span>--syn-dur-slide</span>
                    <span className="text-[var(--syn-magenta-text)]">300ms</span>
                  </div>
                  <div className="flex justify-between">
                    <span>--syn-dur-cruise</span>
                    <span className="text-[var(--syn-mint-text)]">6.4s linear</span>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
}
