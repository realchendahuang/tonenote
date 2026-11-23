import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Info,
  Minus,
  Play,
  Plus,
  Radio,
  RotateCcw,
  Sliders,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room Klangverk Stockholm geometric quad-encoder & audio-pulse emblem
 * (zero Teenage Engineering trademarks or hardware CAD silhouettes).
 */
export function KlangverkMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="4" fill="var(--tge-ink)" />
      <circle cx="11" cy="11" r="3.4" stroke="var(--tge-oled-orange)" strokeWidth="2" />
      <circle cx="21" cy="11" r="3.4" stroke="var(--tge-oled-cobalt)" strokeWidth="2" />
      <circle cx="11" cy="21" r="3.4" stroke="var(--tge-oled-ochre)" strokeWidth="2" />
      <circle cx="21" cy="21" r="3.4" stroke="var(--tge-oled-mint)" strokeWidth="2" />
    </svg>
  );
}

export function TgeSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`tge-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function TgeSkeleton({ className = "" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--tge-radius-xs)" }}
      className={`tge-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type TgeButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger";
export type TgeButtonSize = "sm" | "md" | "lg";

export function TgeButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  type = "button",
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: TgeButtonVariant;
  size?: TgeButtonSize;
  loading?: boolean;
}) {
  const isDisabled = disabled || loading;

  const sizeClass: Record<TgeButtonSize, string> = {
    sm: "h-7 px-2.5 text-xs gap-1.5",
    md: "h-8 px-3.5 text-xs gap-1.5 sm:text-sm",
    lg: "h-10 px-5 text-sm gap-2",
  };

  const styleMap: Record<TgeButtonVariant, React.CSSProperties> = {
    primary: {
      backgroundColor: "var(--tge-primary)",
      color: "var(--tge-on-primary)",
      borderColor: "var(--tge-primary)",
      boxShadow: "var(--tge-shadow-key)",
    },
    secondary: {
      backgroundColor: "var(--tge-recessed)",
      color: "var(--tge-ink)",
      borderColor: "var(--tge-line)",
      boxShadow: "var(--tge-shadow-key)",
    },
    outline: {
      backgroundColor: "var(--tge-surface)",
      color: "var(--tge-ink)",
      borderColor: "var(--tge-line)",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--tge-ink-secondary)",
      borderColor: "transparent",
    },
    danger: {
      backgroundColor: "var(--tge-danger)",
      color: "var(--tge-on-danger)",
      borderColor: "var(--tge-danger)",
      boxShadow: "var(--tge-shadow-key)",
    },
  };

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        borderRadius: "var(--tge-radius-sm)",
        ...styleMap[variant],
      }}
      className={`tge-ctrl tge-focus inline-flex shrink-0 items-center justify-center border font-medium whitespace-nowrap ${
        sizeClass[size]
      } ${
        isDisabled
          ? "cursor-not-allowed opacity-52"
          : "cursor-pointer hover:brightness-95 active:translate-y-[1px]"
      } ${className}`}
      {...rest}
    >
      {loading ? <TgeSpinner size={size === "lg" ? 15 : 13} /> : null}
      {children}
    </button>
  );
}

export type TgeTone = "signal" | "cobalt" | "ochre" | "mint" | "danger" | "neutral";

export function TgeBadge({
  tone = "signal",
  dot = false,
  pulse = false,
  mono = false,
  className = "",
  children,
}: {
  tone?: TgeTone;
  dot?: boolean;
  pulse?: boolean;
  mono?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const toneMap: Record<TgeTone, { bg: string; ink: string; border: string; dotColor: string }> = {
    signal: {
      bg: "var(--tge-primary-soft)",
      ink: "var(--tge-primary-ink)",
      border: "var(--tge-primary-border)",
      dotColor: "var(--tge-signal)",
    },
    cobalt: {
      bg: "var(--tge-cobalt-soft)",
      ink: "var(--tge-cobalt-ink)",
      border: "var(--tge-cobalt-border)",
      dotColor: "var(--tge-cobalt)",
    },
    ochre: {
      bg: "var(--tge-ochre-soft)",
      ink: "var(--tge-ochre-ink)",
      border: "var(--tge-ochre-border)",
      dotColor: "var(--tge-ochre)",
    },
    mint: {
      bg: "var(--tge-mint-soft)",
      ink: "var(--tge-mint-ink)",
      border: "var(--tge-mint-border)",
      dotColor: "var(--tge-mint)",
    },
    danger: {
      bg: "var(--tge-danger-soft)",
      ink: "var(--tge-danger-ink)",
      border: "var(--tge-danger-border)",
      dotColor: "var(--tge-danger)",
    },
    neutral: {
      bg: "var(--tge-recessed)",
      ink: "var(--tge-ink-secondary)",
      border: "var(--tge-line)",
      dotColor: "var(--tge-ink-muted)",
    },
  };

  const t = toneMap[tone];

  return (
    <span
      style={{
        backgroundColor: t.bg,
        color: t.ink,
        borderColor: t.border,
        borderRadius: "var(--tge-radius-xs)",
        fontFamily: mono ? "var(--tge-font-mono)" : "var(--tge-font-sans)",
      }}
      className={`tge-tabular inline-flex shrink-0 items-center gap-1.5 border px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap ${className}`}
    >
      {dot ? (
        <span
          style={{ backgroundColor: t.dotColor }}
          className={`h-1.5 w-1.5 rounded-full ${pulse ? "tge-rec-pulse" : ""}`}
        />
      ) : null}
      {children}
    </span>
  );
}

export function TgePanel({
  tier = "surface",
  header,
  silkLabel,
  extra,
  className = "",
  children,
}: {
  tier?: "surface" | "elevated" | "recessed";
  header?: React.ReactNode;
  silkLabel?: string;
  extra?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  const bgMap = {
    surface: "var(--tge-surface)",
    elevated: "var(--tge-elevated)",
    recessed: "var(--tge-recessed)",
  };

  return (
    <section
      style={{
        backgroundColor: bgMap[tier],
        borderColor: "var(--tge-hairline)",
        borderRadius: "var(--tge-radius-md)",
        boxShadow: tier === "recessed" ? "none" : "var(--tge-shadow-panel)",
      }}
      className={`min-w-0 overflow-hidden border ${className}`}
    >
      {header || extra || silkLabel ? (
        <div
          style={{
            borderColor: "var(--tge-hairline)",
            backgroundColor: tier === "recessed" ? "transparent" : "var(--tge-recessed)",
          }}
          className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5"
        >
          <div className="min-w-0">
            {silkLabel ? (
              <div className="tge-silk text-[var(--tge-ink-muted)]">{silkLabel}</div>
            ) : null}
            {header ? (
              <div
                style={{ fontFamily: "var(--tge-font-display)" }}
                className="text-sm font-semibold text-[var(--tge-ink)]"
              >
                {header}
              </div>
            ) : null}
          </div>
          {extra ? <div className="shrink-0">{extra}</div> : null}
        </div>
      ) : null}
      <div className="min-w-0 p-4">{children}</div>
    </section>
  );
}

export type TgeEncoderChannel = "signal" | "cobalt" | "ochre" | "mint";

export function TgeEncoderKnob({
  channel,
  code,
  label,
  value,
  unit = "%",
  min = 0,
  max = 100,
  step = 5,
  onChange,
}: {
  channel: TgeEncoderChannel;
  code: string;
  label: string;
  value: number;
  unit?: string;
  min?: number;
  max?: number;
  step?: number;
  onChange: (next: number) => void;
}) {
  const channelMap: Record<
    TgeEncoderChannel,
    { ring: string; ink: string; soft: string; border: string }
  > = {
    signal: {
      ring: "var(--tge-signal)",
      ink: "var(--tge-primary-ink)",
      soft: "var(--tge-primary-soft)",
      border: "var(--tge-primary-border)",
    },
    cobalt: {
      ring: "var(--tge-cobalt)",
      ink: "var(--tge-cobalt-ink)",
      soft: "var(--tge-cobalt-soft)",
      border: "var(--tge-cobalt-border)",
    },
    ochre: {
      ring: "var(--tge-ochre)",
      ink: "var(--tge-ochre-ink)",
      soft: "var(--tge-ochre-soft)",
      border: "var(--tge-ochre-border)",
    },
    mint: {
      ring: "var(--tge-mint)",
      ink: "var(--tge-mint-ink)",
      soft: "var(--tge-mint-soft)",
      border: "var(--tge-mint-border)",
    },
  };

  const ch = channelMap[channel];
  const ratio = Math.max(0, Math.min(1, (value - min) / Math.max(1, max - min)));
  const angleDeg = -135 + ratio * 270;

  return (
    <div
      style={{
        backgroundColor: "var(--tge-surface)",
        borderColor: "var(--tge-hairline)",
        borderRadius: "var(--tge-radius-sm)",
      }}
      className="flex min-w-0 flex-col items-center gap-2 border p-3"
    >
      <div className="flex w-full items-center justify-between gap-1">
        <span className="tge-silk text-[var(--tge-ink-muted)]">{code}</span>
        <span
          style={{
            backgroundColor: ch.soft,
            color: ch.ink,
            borderColor: ch.border,
            borderRadius: "var(--tge-radius-xs)",
            fontFamily: "var(--tge-font-mono)",
          }}
          className="tge-tabular border px-1.5 py-0.5 text-[10px] font-semibold"
        >
          {value}
          {unit}
        </span>
      </div>

      {/* Tactile Circular Rotary Encoder Ring */}
      <div
        style={{
          borderColor: ch.ring,
          backgroundColor: "var(--tge-elevated)",
          boxShadow: "var(--tge-shadow-key)",
        }}
        className="relative flex h-12 w-12 items-center justify-center rounded-full border-[3px]"
        aria-hidden="true"
      >
        <div
          style={{
            transform: `rotate(${angleDeg}deg)`,
            transition: "transform var(--tge-dur-snap) var(--tge-ease-snap)",
          }}
          className="flex h-full w-full items-start justify-center pt-1.5"
        >
          <span style={{ backgroundColor: ch.ring }} className="h-3 w-1 rounded-full" />
        </div>
      </div>

      <div className="truncate text-xs font-medium text-[var(--tge-ink)]">{label}</div>

      <div className="flex w-full items-center justify-center gap-1.5">
        <button
          type="button"
          aria-label={`Decrease ${label}`}
          onClick={() => onChange(Math.max(min, value - step))}
          style={{
            backgroundColor: "var(--tge-recessed)",
            borderColor: "var(--tge-line)",
            borderRadius: "var(--tge-radius-xs)",
            color: "var(--tge-ink)",
          }}
          className="tge-ctrl tge-focus flex h-6 w-8 cursor-pointer items-center justify-center border hover:brightness-95"
        >
          <Minus size={11} strokeWidth={1.8} />
        </button>
        <button
          type="button"
          aria-label={`Increase ${label}`}
          onClick={() => onChange(Math.min(max, value + step))}
          style={{
            backgroundColor: "var(--tge-recessed)",
            borderColor: "var(--tge-line)",
            borderRadius: "var(--tge-radius-xs)",
            color: "var(--tge-ink)",
          }}
          className="tge-ctrl tge-focus flex h-6 w-8 cursor-pointer items-center justify-center border hover:brightness-95"
        >
          <Plus size={11} strokeWidth={1.8} />
        </button>
      </div>
    </div>
  );
}

export function TgeOledScreen({
  leftLabel,
  rightLabel,
  className = "",
  children,
}: {
  leftLabel: string;
  rightLabel?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--tge-oled)",
        borderColor: "var(--tge-line-strong)",
        borderRadius: "var(--tge-radius-sm)",
        color: "var(--tge-oled-ink)",
      }}
      className={`min-w-0 overflow-hidden border p-3.5 ${className}`}
    >
      <div
        style={{ borderColor: "var(--tge-oled-grid)" }}
        className="mb-2.5 flex flex-wrap items-center justify-between gap-2 border-b pb-2 font-mono text-[10px] tracking-[0.12em] uppercase"
      >
        <span style={{ color: "var(--tge-oled-orange)" }} className="font-semibold">
          {leftLabel}
        </span>
        {rightLabel ? (
          <span style={{ color: "var(--tge-oled-muted)" }} className="tge-tabular">
            {rightLabel}
          </span>
        ) : null}
      </div>
      {children}
    </div>
  );
}

export function TgeInput({
  label,
  hint,
  error,
  mono = false,
  id,
  className = "",
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  hint?: string;
  error?: string;
  mono?: boolean;
}) {
  const autoId = React.useId();
  const inputId = id ?? autoId;

  return (
    <div className="min-w-0 space-y-1.5">
      {label ? (
        <label
          htmlFor={inputId}
          className="block text-xs font-semibold text-[var(--tge-ink-secondary)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        style={{
          backgroundColor: "var(--tge-elevated)",
          color: "var(--tge-ink)",
          borderColor: error ? "var(--tge-danger)" : "var(--tge-line)",
          borderRadius: "var(--tge-radius-sm)",
          fontFamily: mono ? "var(--tge-font-mono)" : "var(--tge-font-sans)",
        }}
        className={`tge-ctrl tge-focus block h-9 w-full min-w-0 border px-3 text-xs sm:text-sm ${
          error ? "tge-input-error" : ""
        } ${className}`}
        {...rest}
      />
      {error ? (
        <p
          role="alert"
          style={{ color: "var(--tge-danger-ink)" }}
          className="flex items-center gap-1.5 text-xs font-medium"
        >
          <AlertCircle size={12} className="shrink-0" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p className="text-xs text-[var(--tge-ink-muted)]">{hint}</p>
      ) : null}
    </div>
  );
}

export function TgeSwitch({
  checked,
  onChange,
  label,
  description,
  disabled = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0 space-y-0.5">
        <div className="text-xs font-semibold text-[var(--tge-ink)] sm:text-sm">{label}</div>
        {description ? (
          <div className="text-xs leading-relaxed text-[var(--tge-ink-muted)]">{description}</div>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--tge-primary)" : "var(--tge-line-strong)",
          borderRadius: "var(--tge-radius-pill)",
        }}
        className={`tge-ctrl tge-focus relative inline-flex h-5 w-9 shrink-0 items-center p-0.5 ${
          disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
        }`}
      >
        <span
          style={{
            backgroundColor: checked ? "var(--tge-on-primary)" : "var(--tge-elevated)",
            transform: checked ? "translateX(16px)" : "translateX(0px)",
          }}
          className="tge-ctrl block h-4 w-4 rounded-full"
        />
      </button>
    </div>
  );
}

export function TgeBanner({
  tone = "cobalt",
  title,
  description,
}: {
  tone?: "cobalt" | "mint" | "ochre" | "danger";
  title: string;
  description?: string;
}) {
  const map = {
    cobalt: {
      bg: "var(--tge-cobalt-soft)",
      border: "var(--tge-cobalt-border)",
      ink: "var(--tge-cobalt-ink)",
      icon: <Info size={15} className="mt-0.5 shrink-0" />,
    },
    mint: {
      bg: "var(--tge-mint-soft)",
      border: "var(--tge-mint-border)",
      ink: "var(--tge-mint-ink)",
      icon: <CheckCircle2 size={15} className="mt-0.5 shrink-0" />,
    },
    ochre: {
      bg: "var(--tge-ochre-soft)",
      border: "var(--tge-ochre-border)",
      ink: "var(--tge-ochre-ink)",
      icon: <AlertTriangle size={15} className="mt-0.5 shrink-0" />,
    },
    danger: {
      bg: "var(--tge-danger-soft)",
      border: "var(--tge-danger-border)",
      ink: "var(--tge-danger-ink)",
      icon: <AlertCircle size={15} className="mt-0.5 shrink-0" />,
    },
  }[tone];

  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      style={{
        backgroundColor: map.bg,
        borderColor: map.border,
        color: map.ink,
        borderRadius: "var(--tge-radius-sm)",
      }}
      className="flex items-start gap-2.5 border px-3.5 py-2.5 text-xs"
    >
      {map.icon}
      <div className="min-w-0 space-y-0.5">
        <div className="font-semibold">{title}</div>
        {description ? <div className="leading-relaxed opacity-95">{description}</div> : null}
      </div>
    </div>
  );
}

export default function TeenageEngineeringPrimitives({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [cutoff, setCutoff] = React.useState(65);
  const [resonance, setResonance] = React.useState(40);
  const [drive, setDrive] = React.useState(30);
  const [lfo, setLfo] = React.useState(55);
  const [loadingDemo, setLoadingDemo] = React.useState(false);
  const [syncArmed, setSyncArmed] = React.useState(true);
  const [serial, setSerial] = React.useState("KV1-4820");
  const [motionActive, setMotionActive] = React.useState(false);
  const [motionKey, setMotionKey] = React.useState(0);

  const serialValid = /^KV[16]-\d{4}-[A-Z0-9]{4}$/.test(serial.trim().toUpperCase());

  const triggerLoading = () => {
    setLoadingDemo(true);
    window.setTimeout(() => setLoadingDemo(false), 900);
  };

  const replayMotion = () => {
    setMotionActive(false);
    setMotionKey((k) => k + 1);
    window.setTimeout(() => setMotionActive(true), 40);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--tge-bg)",
        color: "var(--tge-ink)",
        fontFamily: "var(--tge-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden"
    >
      <header
        style={{
          backgroundColor: "var(--tge-surface)",
          borderColor: "var(--tge-hairline)",
        }}
        className="border-b px-4 py-4 sm:px-6"
      >
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <KlangverkMark className="h-8 w-8" />
            <div className="min-w-0">
              <div className="tge-silk text-[var(--tge-ink-muted)]">
                KLANGVERK · STOCKHOLM PRIMITIVES LAB
              </div>
              <h1
                style={{ fontFamily: "var(--tge-font-display)" }}
                className="truncate text-lg font-bold tracking-tight text-[var(--tge-ink)] sm:text-xl"
              >
                {isZh ? "斯德哥尔摩硬件原语与编码器实验室" : "Stockholm Hardware Primitives Lab"}
              </h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <TgeBadge tone="signal" dot pulse mono>
              REC · 90MS
            </TgeBadge>
            <TgeBadge tone="mint" mono>
              WCAG 2.1 AA
            </TgeBadge>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-5 px-4 py-6 sm:px-6">
        {/* 1. Surface Ladder & Flush OLED Screen */}
        <TgePanel
          silkLabel="01 · MATERIAL & OLED SURFACE LADDER"
          header={
            isZh ? "阳极铝 / 曜石黑表面层级与嵌入式 OLED" : "Anodized Surface Ladder & Flush OLED"
          }
        >
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:col-span-7">
              {[
                {
                  name: "--tge-bg",
                  role: isZh ? "阳极铝底盘" : "Chassis Floor",
                  bg: "var(--tge-bg)",
                },
                {
                  name: "--tge-surface",
                  role: isZh ? "键区面板" : "Keydeck Surface",
                  bg: "var(--tge-surface)",
                },
                {
                  name: "--tge-elevated",
                  role: isZh ? "规格与旋钮" : "Elevated Cap",
                  bg: "var(--tge-elevated)",
                },
                {
                  name: "--tge-recessed",
                  role: isZh ? "编码器凹槽" : "Recessed Well",
                  bg: "var(--tge-recessed)",
                },
                {
                  name: "--tge-hover",
                  role: isZh ? "交互悬停态" : "Hover Surface",
                  bg: "var(--tge-hover)",
                },
                {
                  name: "--tge-primary",
                  role: isZh ? "信号橙主控" : "Signal Primary",
                  bg: "var(--tge-primary)",
                  onPrimary: true,
                },
              ].map((tile) => (
                <div
                  key={tile.name}
                  style={{
                    backgroundColor: tile.bg,
                    borderColor: "var(--tge-line)",
                    borderRadius: "var(--tge-radius-sm)",
                    color: tile.onPrimary ? "var(--tge-on-primary)" : "var(--tge-ink)",
                  }}
                  className="border p-3"
                >
                  <div
                    style={{ fontFamily: "var(--tge-font-mono)" }}
                    className="truncate text-[11px] font-semibold"
                  >
                    {tile.name}
                  </div>
                  <div
                    style={{
                      color: tile.onPrimary ? "var(--tge-on-primary)" : "var(--tge-ink-muted)",
                    }}
                    className="mt-1 text-xs"
                  >
                    {tile.role}
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5">
              <TgeOledScreen leftLabel="OLED · LIVE PARAM LINK" rightLabel="48 KHZ / 32-BIT">
                <svg viewBox="0 0 240 80" fill="none" className="h-20 w-full" aria-hidden="true">
                  <line
                    x1="0"
                    y1="40"
                    x2="240"
                    y2="40"
                    stroke="var(--tge-oled-grid)"
                    strokeWidth="1"
                  />
                  <line
                    x1="60"
                    y1="0"
                    x2="60"
                    y2="80"
                    stroke="var(--tge-oled-grid)"
                    strokeWidth="1"
                  />
                  <line
                    x1="120"
                    y1="0"
                    x2="120"
                    y2="80"
                    stroke="var(--tge-oled-grid)"
                    strokeWidth="1"
                  />
                  <line
                    x1="180"
                    y1="0"
                    x2="180"
                    y2="80"
                    stroke="var(--tge-oled-grid)"
                    strokeWidth="1"
                  />
                  <path
                    d={`M8 66 L${40 + cutoff * 1.1} ${66 - resonance * 0.52} L${120 + drive * 0.7} ${58 - lfo * 0.4} L232 66`}
                    stroke="var(--tge-oled-orange)"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path
                    d={`M8 40 Q 64 ${10 + (100 - resonance) * 0.3}, 120 40 T 232 40`}
                    stroke="var(--tge-oled-cobalt)"
                    strokeWidth="1.6"
                  />
                  <circle
                    cx={40 + cutoff * 1.1}
                    cy={66 - resonance * 0.52}
                    r="3.5"
                    fill="var(--tge-oled-ochre)"
                  />
                  <circle
                    cx={120 + drive * 0.7}
                    cy={58 - lfo * 0.4}
                    r="3.5"
                    fill="var(--tge-oled-mint)"
                  />
                </svg>
                <div className="mt-2 grid grid-cols-4 gap-1 font-mono text-[10px]">
                  <span style={{ color: "var(--tge-oled-orange)" }} className="tge-tabular">
                    A:{cutoff}
                  </span>
                  <span style={{ color: "var(--tge-oled-cobalt)" }} className="tge-tabular">
                    B:{resonance}
                  </span>
                  <span style={{ color: "var(--tge-oled-ochre)" }} className="tge-tabular">
                    C:{drive}
                  </span>
                  <span style={{ color: "var(--tge-oled-mint)" }} className="tge-tabular">
                    D:{lfo}
                  </span>
                </div>
              </TgeOledScreen>
            </div>
          </div>
        </TgePanel>

        {/* 2. Four Color-Coded Rotary Encoder Channels */}
        <TgePanel
          silkLabel="02 · QUAD COLOR-CODED ROTARY ENCODERS"
          header={
            isZh
              ? "四通道色码旋钮编码器（联动上方 OLED）"
              : "Quad Color-Coded Rotary Encoders (Linked to OLED)"
          }
          extra={
            <span className="inline-flex items-center gap-1.5 text-xs text-[var(--tge-ink-muted)]">
              <Sliders size={13} />
              <span>{isZh ? "点击 +/- 实时调节" : "Click +/- to modulate"}</span>
            </span>
          }
        >
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <TgeEncoderKnob
              channel="signal"
              code="ENC-A"
              label={isZh ? "滤波截止 Cutoff" : "Filter Cutoff"}
              value={cutoff}
              onChange={setCutoff}
            />
            <TgeEncoderKnob
              channel="cobalt"
              code="ENC-B"
              label={isZh ? "谐振 Resonance" : "Resonance"}
              value={resonance}
              onChange={setResonance}
            />
            <TgeEncoderKnob
              channel="ochre"
              code="ENC-C"
              label={isZh ? "磁带激励 Drive" : "Tape Drive"}
              value={drive}
              onChange={setDrive}
            />
            <TgeEncoderKnob
              channel="mint"
              code="ENC-D"
              label={isZh ? "调制速率 LFO" : "LFO Rate"}
              value={lfo}
              onChange={setLfo}
            />
          </div>
        </TgePanel>

        {/* 3. Tactile Buttons, Badges, Validated Inputs & Skeletons */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <TgePanel
            silkLabel="03 · TACTILE KEYCAPS & SILK BADGES"
            header={isZh ? "五类机械按键与多态徽章" : "Five Machined Keycaps & Silk Badges"}
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <TgeButton variant="primary" size="md">
                  {isZh ? "启动录音 Arm" : "Arm Track"}
                </TgeButton>
                <TgeButton variant="secondary" size="md">
                  {isZh ? "复制小节" : "Lift Bar"}
                </TgeButton>
                <TgeButton variant="outline" size="md">
                  {isZh ? "MIDI 跳线" : "MIDI Route"}
                </TgeButton>
                <TgeButton variant="ghost" size="md">
                  {isZh ? "旁通" : "Bypass"}
                </TgeButton>
                <TgeButton variant="danger" size="md">
                  {isZh ? "抹除磁带" : "Wipe Tape"}
                </TgeButton>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <TgeButton
                  variant="primary"
                  size="sm"
                  loading={loadingDemo}
                  onClick={triggerLoading}
                >
                  {isZh ? "触发加载态" : "Test Loading"}
                </TgeButton>
                <TgeButton variant="outline" size="sm" disabled>
                  {isZh ? "禁用态 Disabled" : "Disabled Key"}
                </TgeButton>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <TgeBadge tone="signal" dot mono>
                  CH-A SIGNAL
                </TgeBadge>
                <TgeBadge tone="cobalt" dot mono>
                  CH-B COBALT
                </TgeBadge>
                <TgeBadge tone="ochre" dot mono>
                  CH-C OCHRE
                </TgeBadge>
                <TgeBadge tone="mint" dot mono>
                  CH-D MINT
                </TgeBadge>
                <TgeBadge tone="danger" mono>
                  CLIP -0.1dB
                </TgeBadge>
                <TgeBadge tone="neutral" mono>
                  4TRK TAPE
                </TgeBadge>
              </div>

              <TgeBanner
                tone="mint"
                title={isZh ? "USB-C 32-bit 浮点音频直通已锁定" : "USB-C 32-Bit Float Audio Locked"}
                description={
                  isZh
                    ? "零驱动音频路由与主机时钟同步偏差 < 0.04 ms。"
                    : "Class-compliant stereo I/O locked within 0.04 ms clock jitter."
                }
              />
            </div>
          </TgePanel>

          <TgePanel
            silkLabel="04 · VALIDATED HARDWARE INPUTS & STATES"
            header={
              isZh ? "校验输入域、硬件开关与骨架态" : "Validated Inputs, Switches & Skeletons"
            }
          >
            <div className="space-y-4">
              <TgeInput
                label={
                  isZh
                    ? "设备序列号校验 (格式 KV1-4820-A9F2)"
                    : "Hardware Serial Validation (KV1-4820-A9F2)"
                }
                value={serial}
                onChange={(e) => setSerial(e.target.value)}
                mono
                error={
                  serialValid
                    ? undefined
                    : isZh
                      ? "请输入完整 13 位序列号，例如 KV1-4820-A9F2"
                      : "Enter full serial format such as KV1-4820-A9F2"
                }
                hint={
                  serialValid
                    ? isZh
                      ? "序列号校验通过，可安全刷入 Stockholm OS 2.4。"
                      : "Serial verified for Stockholm OS 2.4 firmware sync."
                    : undefined
                }
              />

              <TgeSwitch
                checked={syncArmed}
                onChange={setSyncArmed}
                label={isZh ? "PO / 模拟时钟脉冲输出" : "Analog Clock Sync Out"}
                description={
                  isZh
                    ? "通过 3.5mm 线路输出 2 PPQN 同步脉冲驱动外接便携鼓机。"
                    : "Transmit 2 PPQN sync pulse over 3.5mm TRS to external pocket gear."
                }
              />

              <div
                style={{ borderColor: "var(--tge-hairline)" }}
                className="space-y-2 border-t pt-3"
              >
                <div className="flex items-center justify-between text-xs text-[var(--tge-ink-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <Cpu size={12} />
                    <span>{isZh ? "采样包加载骨架态" : "Sample Bank Skeleton"}</span>
                  </span>
                  <span className="tge-silk">24-BIT PCM</span>
                </div>
                <div className="grid grid-cols-12 gap-2">
                  <TgeSkeleton className="col-span-5 h-3.5" />
                  <TgeSkeleton className="col-span-4 h-3.5" />
                  <TgeSkeleton className="col-span-3 h-3.5" />
                </div>
              </div>
            </div>
          </TgePanel>
        </div>

        {/* 4. 90ms Mechanical Snap Motion Track */}
        <TgePanel
          silkLabel="05 · CRITICALLY DAMPED DETENT MOTION"
          header={
            isZh ? "90ms 机械微动开关与零回弹卡点轨" : "90ms Scissor-Switch & Detent Motion Tracks"
          }
          extra={
            <TgeButton variant="outline" size="sm" onClick={replayMotion}>
              {motionActive ? <RotateCcw size={12} /> : <Play size={12} />}
              <span>{isZh ? "重放" : "Replay"}</span>
            </TgeButton>
          }
        >
          <div className="space-y-3">
            {[
              {
                label: isZh ? "机械按键与步进格触发 · 90ms" : "Keycap & step-pad toggle · 90ms",
                ms: 90,
                color: "var(--tge-signal)",
              },
              {
                label: isZh
                  ? "OLED 音色引擎与面板切换 · 150ms"
                  : "OLED engine & panel switch · 150ms",
                ms: 150,
                color: "var(--tge-cobalt)",
              },
            ].map((track) => (
              <div key={`${track.ms}-${motionKey}`} className="space-y-1">
                <div className="flex items-center justify-between text-xs text-[var(--tge-ink-secondary)]">
                  <span className="inline-flex items-center gap-1.5">
                    <Radio size={12} style={{ color: track.color }} />
                    <span>{track.label}</span>
                  </span>
                  <span
                    style={{ fontFamily: "var(--tge-font-mono)" }}
                    className="tge-tabular text-[var(--tge-ink-muted)]"
                  >
                    {track.ms}ms
                  </span>
                </div>
                <div
                  style={{
                    backgroundColor: "var(--tge-recessed)",
                    borderRadius: "var(--tge-radius-xs)",
                  }}
                  className="h-2 w-full overflow-hidden p-0.5"
                >
                  <div
                    style={{
                      backgroundColor: track.color,
                      borderRadius: "var(--tge-radius-xs)",
                      width: motionActive ? "100%" : "8%",
                      transition: `width ${track.ms * 2}ms var(--tge-ease-snap)`,
                    }}
                    className="h-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </TgePanel>
      </main>
    </div>
  );
}
