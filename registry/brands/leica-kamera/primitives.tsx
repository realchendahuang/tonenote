import {
  AlertCircle,
  AlertTriangle,
  Aperture,
  CheckCircle2,
  Focus,
  Info,
  Play,
  RotateCcw,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room Optikon Wetzlar concentric aperture-iris SVG mark
 * (zero Leica Camera AG script wordmarks or red-dot trademarks).
 */
export function OptikonMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="4" fill="var(--lca-ink)" />
      <circle cx="16" cy="16" r="10" stroke="var(--lca-bg)" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="5" stroke="var(--lca-bg)" strokeWidth="1.25" />
      <circle cx="16" cy="16" r="2.2" fill="var(--lca-crimson)" />
      <line x1="16" y1="6" x2="16" y2="11" stroke="var(--lca-bg)" strokeWidth="1.25" />
      <line x1="16" y1="21" x2="16" y2="26" stroke="var(--lca-bg)" strokeWidth="1.25" />
      <line x1="6" y1="16" x2="11" y2="16" stroke="var(--lca-bg)" strokeWidth="1.25" />
      <line x1="21" y1="16" x2="26" y2="16" stroke="var(--lca-bg)" strokeWidth="1.25" />
    </svg>
  );
}

export function LcaSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`lca-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function LcaSkeleton({ className = "" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--lca-radius-xs)" }}
      className={`lca-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type LcaButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger";
export type LcaButtonSize = "sm" | "md" | "lg";

export function LcaButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  type = "button",
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: LcaButtonVariant;
  size?: LcaButtonSize;
  loading?: boolean;
}) {
  const isDisabled = disabled || loading;

  const sizeClass: Record<LcaButtonSize, string> = {
    sm: "h-7 px-2.5 text-xs gap-1.5",
    md: "h-8 px-3.5 text-xs gap-1.5 sm:text-sm",
    lg: "h-10 px-5 text-sm gap-2",
  };

  const styleMap: Record<LcaButtonVariant, React.CSSProperties> = {
    primary: {
      backgroundColor: "var(--lca-primary)",
      color: "var(--lca-on-primary)",
      borderColor: "var(--lca-primary)",
    },
    secondary: {
      backgroundColor: "var(--lca-recessed)",
      color: "var(--lca-ink)",
      borderColor: "var(--lca-line)",
    },
    outline: {
      backgroundColor: "var(--lca-surface)",
      color: "var(--lca-ink)",
      borderColor: "var(--lca-line)",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--lca-ink-secondary)",
      borderColor: "transparent",
    },
    danger: {
      backgroundColor: "var(--lca-danger)",
      color: "var(--lca-on-danger)",
      borderColor: "var(--lca-danger)",
    },
  };

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        borderRadius: "var(--lca-radius-sm)",
        ...styleMap[variant],
      }}
      className={`lca-ctrl lca-focus inline-flex shrink-0 items-center justify-center border font-medium whitespace-nowrap ${
        sizeClass[size]
      } ${isDisabled ? "cursor-not-allowed opacity-52" : "cursor-pointer hover:brightness-95"} ${className}`}
      {...rest}
    >
      {loading ? <LcaSpinner size={size === "lg" ? 15 : 13} /> : null}
      {children}
    </button>
  );
}

export type LcaTone = "crimson" | "info" | "success" | "brass" | "danger" | "neutral";

export function LcaBadge({
  tone = "crimson",
  dot = false,
  pulse = false,
  mono = false,
  className = "",
  children,
}: {
  tone?: LcaTone;
  dot?: boolean;
  pulse?: boolean;
  mono?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const toneMap: Record<LcaTone, { bg: string; ink: string; border: string; dotColor: string }> = {
    crimson: {
      bg: "var(--lca-primary-soft)",
      ink: "var(--lca-primary-ink)",
      border: "var(--lca-primary-border)",
      dotColor: "var(--lca-crimson)",
    },
    info: {
      bg: "var(--lca-info-soft)",
      ink: "var(--lca-info-ink)",
      border: "var(--lca-info-border)",
      dotColor: "var(--lca-info-ink)",
    },
    success: {
      bg: "var(--lca-success-soft)",
      ink: "var(--lca-success-ink)",
      border: "var(--lca-success-border)",
      dotColor: "var(--lca-success-ink)",
    },
    brass: {
      bg: "var(--lca-warning-soft)",
      ink: "var(--lca-warning-ink)",
      border: "var(--lca-warning-border)",
      dotColor: "var(--lca-warning-ink)",
    },
    danger: {
      bg: "var(--lca-danger-soft)",
      ink: "var(--lca-danger-ink)",
      border: "var(--lca-danger-border)",
      dotColor: "var(--lca-danger)",
    },
    neutral: {
      bg: "var(--lca-recessed)",
      ink: "var(--lca-ink-secondary)",
      border: "var(--lca-line)",
      dotColor: "var(--lca-ink-muted)",
    },
  };

  const t = toneMap[tone];

  return (
    <span
      style={{
        backgroundColor: t.bg,
        color: t.ink,
        borderColor: t.border,
        borderRadius: "var(--lca-radius-xs)",
        fontFamily: mono ? "var(--lca-font-mono)" : "var(--lca-font-sans)",
      }}
      className={`lca-tabular inline-flex shrink-0 items-center gap-1.5 border px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap ${className}`}
    >
      {dot ? (
        <span
          style={{ backgroundColor: t.dotColor }}
          className={`h-1.5 w-1.5 rounded-full ${pulse ? "lca-meter-pulse" : ""}`}
        />
      ) : null}
      {children}
    </span>
  );
}

export function LcaPanel({
  tier = "surface",
  engravedLabel,
  header,
  extra,
  className = "",
  children,
}: {
  tier?: "surface" | "elevated" | "recessed";
  engravedLabel?: string;
  header?: React.ReactNode;
  extra?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  const bgMap = {
    surface: "var(--lca-surface)",
    elevated: "var(--lca-elevated)",
    recessed: "var(--lca-recessed)",
  };

  return (
    <section
      style={{
        backgroundColor: bgMap[tier],
        borderColor: "var(--lca-hairline)",
        borderRadius: "var(--lca-radius-md)",
        boxShadow: tier === "recessed" ? "none" : "var(--lca-shadow-print)",
      }}
      className={`min-w-0 overflow-hidden border ${className}`}
    >
      {engravedLabel || header || extra ? (
        <div
          style={{
            borderColor: "var(--lca-hairline)",
            backgroundColor: tier === "recessed" ? "transparent" : "var(--lca-recessed)",
          }}
          className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5"
        >
          <div className="min-w-0">
            {engravedLabel ? (
              <div className="lca-engraved text-[var(--lca-ink-muted)]">{engravedLabel}</div>
            ) : null}
            {header ? (
              <div className="text-sm font-semibold text-[var(--lca-ink)]">{header}</div>
            ) : null}
          </div>
          {extra ? <div className="shrink-0">{extra}</div> : null}
        </div>
      ) : null}
      <div className="min-w-0 p-4">{children}</div>
    </section>
  );
}

export function LcaDialScale({
  label,
  stops,
  value,
  onChange,
}: {
  label: string;
  stops: string[];
  value: string;
  onChange: (next: string) => void;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--lca-recessed)",
        borderColor: "var(--lca-hairline)",
        borderRadius: "var(--lca-radius-sm)",
      }}
      className="min-w-0 space-y-2 border p-3"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="lca-engraved text-[var(--lca-ink-muted)]">{label}</span>
        <span
          style={{ fontFamily: "var(--lca-font-mono)", color: "var(--lca-primary-ink)" }}
          className="lca-tabular text-xs font-bold"
        >
          {value}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-1">
        {stops.map((stop) => {
          const active = stop === value;
          return (
            <button
              key={stop}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(stop)}
              style={{
                backgroundColor: active ? "var(--lca-primary)" : "var(--lca-surface)",
                color: active ? "var(--lca-on-primary)" : "var(--lca-ink-secondary)",
                borderColor: active ? "var(--lca-primary)" : "var(--lca-line)",
                borderRadius: "var(--lca-radius-xs)",
                fontFamily: "var(--lca-font-mono)",
              }}
              className="lca-ctrl lca-focus lca-tabular flex-1 cursor-pointer border px-2 py-1.5 text-[11px] font-semibold whitespace-nowrap"
            >
              {stop}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export type FocalFrameMm = "28" | "35" | "50" | "90";

export function LcaViewfinderFrame({
  focalMm,
  aperture,
  shutter,
  iso,
  ev = "0.0",
  caption,
}: {
  focalMm: FocalFrameMm;
  aperture: string;
  shutter: string;
  iso: string;
  ev?: string;
  caption?: string;
}) {
  const insetMap: Record<FocalFrameMm, string> = {
    "28": "8%",
    "35": "14%",
    "50": "22%",
    "90": "32%",
  };
  const inset = insetMap[focalMm];

  return (
    <div
      style={{
        backgroundColor: "var(--lca-hud)",
        borderColor: "var(--lca-line-strong)",
        borderRadius: "var(--lca-radius-sm)",
        color: "var(--lca-hud-ink)",
      }}
      className="min-w-0 overflow-hidden border p-3.5"
    >
      <div
        style={{ borderColor: "var(--lca-hud-grid)" }}
        className="mb-2.5 flex flex-wrap items-center justify-between gap-2 border-b pb-2 font-mono text-[10px] tracking-[0.14em] uppercase"
      >
        <span style={{ color: "var(--lca-hud-brass)" }} className="lca-tabular font-semibold">
          BRIGHTLINE · {focalMm}MM
        </span>
        <span style={{ color: "var(--lca-hud-muted)" }} className="lca-tabular">
          {caption ?? "OPTICAL RANGEFINDER"}
        </span>
      </div>

      {/* Optical Chamber with Dynamic Proportional Brightline Brackets */}
      <div
        style={{
          borderColor: "var(--lca-hud-grid)",
          backgroundColor: "var(--lca-hud)",
        }}
        className="relative h-44 w-full overflow-hidden border"
      >
        {/* Subtle Architectural Study Grid Background */}
        <svg
          viewBox="0 0 320 176"
          fill="none"
          className="h-full w-full opacity-55"
          aria-hidden="true"
        >
          <line x1="160" y1="0" x2="160" y2="176" stroke="var(--lca-hud-grid)" strokeWidth="1" />
          <line x1="0" y1="88" x2="320" y2="88" stroke="var(--lca-hud-grid)" strokeWidth="1" />
          <path d="M24 148 L112 52 L192 148" stroke="var(--lca-hud-muted)" strokeWidth="1.2" />
          <path d="M132 148 L212 36 L296 148" stroke="var(--lca-hud-ink)" strokeWidth="1.3" />
          <circle cx="240" cy="48" r="14" stroke="var(--lca-hud-brass)" strokeWidth="1.2" />
        </svg>

        {/* Brightline Frame Brackets */}
        <div
          style={{
            top: inset,
            bottom: inset,
            left: inset,
            right: inset,
            transition: "all var(--lca-dur-plate) var(--lca-ease-shutter)",
          }}
          className="pointer-events-none absolute"
        >
          <span
            style={{ borderColor: "var(--lca-hud-ink)" }}
            className="absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2"
          />
          <span
            style={{ borderColor: "var(--lca-hud-ink)" }}
            className="absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2"
          />
          <span
            style={{ borderColor: "var(--lca-hud-ink)" }}
            className="absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2"
          />
          <span
            style={{ borderColor: "var(--lca-hud-ink)" }}
            className="absolute right-0 bottom-0 h-4 w-4 border-r-2 border-b-2"
          />
        </div>

        {/* Center Split-Image Rangefinder Patch */}
        <div
          style={{
            borderColor: "var(--lca-hud-muted)",
            backgroundColor: "var(--lca-hud-grid)",
          }}
          className="pointer-events-none absolute top-1/2 left-1/2 flex h-7 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[2px] border"
        >
          <span
            style={{ backgroundColor: "var(--lca-hud-crimson)" }}
            className="lca-meter-pulse h-2 w-2 rounded-full"
          />
        </div>
      </div>

      {/* Bottom Luminous LED Exposure Strip */}
      <div
        style={{ borderColor: "var(--lca-hud-grid)" }}
        className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t pt-2 font-mono text-[11px]"
      >
        <span style={{ color: "var(--lca-hud-crimson)" }} className="lca-tabular font-semibold">
          {aperture} · {shutter}
        </span>
        <span style={{ color: "var(--lca-hud-muted)" }} className="lca-tabular">
          EV {ev}
        </span>
        <span style={{ color: "var(--lca-hud-ink)" }} className="lca-tabular font-semibold">
          {iso}
        </span>
      </div>
    </div>
  );
}

export function LcaInput({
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
          className="block text-xs font-semibold text-[var(--lca-ink-secondary)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        style={{
          backgroundColor: "var(--lca-surface)",
          color: "var(--lca-ink)",
          borderColor: error ? "var(--lca-danger)" : "var(--lca-line)",
          borderRadius: "var(--lca-radius-sm)",
          fontFamily: mono ? "var(--lca-font-mono)" : "var(--lca-font-sans)",
        }}
        className={`lca-ctrl lca-focus block h-9 w-full min-w-0 border px-3 text-xs sm:text-sm ${
          error ? "lca-input-error" : ""
        } ${className}`}
        {...rest}
      />
      {error ? (
        <p
          role="alert"
          style={{ color: "var(--lca-danger-ink)" }}
          className="flex items-center gap-1.5 text-xs font-medium"
        >
          <AlertCircle size={12} className="shrink-0" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p className="text-xs text-[var(--lca-ink-muted)]">{hint}</p>
      ) : null}
    </div>
  );
}

export function LcaSwitch({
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
        <div className="text-xs font-semibold text-[var(--lca-ink)] sm:text-sm">{label}</div>
        {description ? (
          <div className="text-xs leading-relaxed text-[var(--lca-ink-muted)]">{description}</div>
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
          backgroundColor: checked ? "var(--lca-primary)" : "var(--lca-line-strong)",
          borderRadius: "var(--lca-radius-pill)",
        }}
        className={`lca-ctrl lca-focus relative inline-flex h-5 w-9 shrink-0 items-center p-0.5 ${
          disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
        }`}
      >
        <span
          style={{
            backgroundColor: checked ? "var(--lca-on-primary)" : "var(--lca-surface)",
            transform: checked ? "translateX(16px)" : "translateX(0px)",
          }}
          className="lca-ctrl block h-4 w-4 rounded-full"
        />
      </button>
    </div>
  );
}

export function LcaBanner({
  tone = "info",
  title,
  description,
}: {
  tone?: "info" | "success" | "brass" | "danger";
  title: string;
  description?: string;
}) {
  const map = {
    info: {
      bg: "var(--lca-info-soft)",
      border: "var(--lca-info-border)",
      ink: "var(--lca-info-ink)",
      icon: <Info size={15} className="mt-0.5 shrink-0" />,
    },
    success: {
      bg: "var(--lca-success-soft)",
      border: "var(--lca-success-border)",
      ink: "var(--lca-success-ink)",
      icon: <CheckCircle2 size={15} className="mt-0.5 shrink-0" />,
    },
    brass: {
      bg: "var(--lca-warning-soft)",
      border: "var(--lca-warning-border)",
      ink: "var(--lca-warning-ink)",
      icon: <AlertTriangle size={15} className="mt-0.5 shrink-0" />,
    },
    danger: {
      bg: "var(--lca-danger-soft)",
      border: "var(--lca-danger-border)",
      ink: "var(--lca-danger-ink)",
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
        borderRadius: "var(--lca-radius-sm)",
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

export default function LeicaKameraPrimitives({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [aperture, setAperture] = React.useState("f/2");
  const [shutter, setShutter] = React.useState("1/1000");
  const [focalMm, setFocalMm] = React.useState<FocalFrameMm>("50");
  const [c2paEnabled, setC2paEnabled] = React.useState(true);
  const [serial, setSerial] = React.useState("OPT-541");
  const [loadingDemo, setLoadingDemo] = React.useState(false);
  const [motionActive, setMotionActive] = React.useState(false);
  const [motionKey, setMotionKey] = React.useState(0);

  const serialValid = /^OPT-[A-Z0-9]{3,4}-\d{4}$/.test(serial.trim().toUpperCase());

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
        backgroundColor: "var(--lca-bg)",
        color: "var(--lca-ink)",
        fontFamily: "var(--lca-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden"
    >
      <header
        style={{
          backgroundColor: "var(--lca-surface)",
          borderColor: "var(--lca-hairline)",
        }}
        className="border-b px-4 py-4 sm:px-6"
      >
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <OptikonMark className="h-8 w-8" />
            <div className="min-w-0">
              <div className="lca-engraved text-[var(--lca-ink-muted)]">
                OPTIKON WETZLAR · OPTICAL PRIMITIVES LAB
              </div>
              <h1
                style={{ fontFamily: "var(--lca-font-serif)" }}
                className="truncate text-lg font-medium tracking-tight text-[var(--lca-ink)] sm:text-xl"
              >
                {isZh
                  ? "韦茨拉尔光学原语与刻度拨盘实验室"
                  : "Wetzlar Optical Primitives & Dial Lab"}
              </h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <LcaBadge tone="crimson" dot pulse mono>
              50MM · ASPH
            </LcaBadge>
            <LcaBadge tone="success" mono>
              WCAG 2.1 AA
            </LcaBadge>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-5 px-4 py-6 sm:px-6">
        {/* 1. Brass / Rag Surface Ladder + Interactive Rangefinder Viewfinder */}
        <LcaPanel
          engravedLabel="01 · BRASS & ARCHIVAL PAPER LADDER + BRIGHTLINE HUD"
          header={
            isZh
              ? "黑漆黄铜 / 无酸棉纸层级与旁轴亮线取景器"
              : "Brass & Rag Paper Ladder + Rangefinder HUD"
          }
        >
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:col-span-6">
              {[
                {
                  name: "--lca-bg",
                  role: isZh ? "黄铜/棉纸基底" : "Body / Rag Floor",
                  bg: "var(--lca-bg)",
                },
                {
                  name: "--lca-surface",
                  role: isZh ? "铣削/卡纸面板" : "Milled / Mat",
                  bg: "var(--lca-surface)",
                },
                {
                  name: "--lca-elevated",
                  role: isZh ? "暗房放大镜层" : "Loupe Overlay",
                  bg: "var(--lca-elevated)",
                },
                {
                  name: "--lca-recessed",
                  role: isZh ? "印样凹槽托盘" : "Film Tray",
                  bg: "var(--lca-recessed)",
                },
                {
                  name: "--lca-hover",
                  role: isZh ? "阻尼悬停态" : "Detent Hover",
                  bg: "var(--lca-hover)",
                },
                {
                  name: "--lca-primary",
                  role: isZh ? "光学猩红焦点" : "Optical Crimson",
                  bg: "var(--lca-primary)",
                  onPrimary: true,
                },
              ].map((tile) => (
                <div
                  key={tile.name}
                  style={{
                    backgroundColor: tile.bg,
                    borderColor: "var(--lca-line)",
                    borderRadius: "var(--lca-radius-sm)",
                    color: tile.onPrimary ? "var(--lca-on-primary)" : "var(--lca-ink)",
                  }}
                  className="border p-3"
                >
                  <div
                    style={{ fontFamily: "var(--lca-font-mono)" }}
                    className="truncate text-[11px] font-semibold"
                  >
                    {tile.name}
                  </div>
                  <div
                    style={{
                      color: tile.onPrimary ? "var(--lca-on-primary)" : "var(--lca-ink-muted)",
                    }}
                    className="mt-1 text-xs"
                  >
                    {tile.role}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2.5 lg:col-span-6">
              <LcaViewfinderFrame
                focalMm={focalMm}
                aperture={aperture}
                shutter={`${shutter}s`}
                iso="ISO 400"
              />
              <div className="flex flex-wrap gap-1.5">
                {(["28", "35", "50", "90"] as FocalFrameMm[]).map((mm) => (
                  <LcaButton
                    key={mm}
                    variant={focalMm === mm ? "primary" : "outline"}
                    size="sm"
                    onClick={() => setFocalMm(mm)}
                  >
                    {mm}mm
                  </LcaButton>
                ))}
              </div>
            </div>
          </div>
        </LcaPanel>

        {/* 2. Interactive Engraved Aperture & Shutter Dial Scales */}
        <LcaPanel
          engravedLabel="02 · ENGRAVED LENS-BARREL & SHUTTER DIAL SCALES"
          header={
            <span className="inline-flex items-center gap-2">
              <Aperture size={15} style={{ color: "var(--lca-primary-ink)" }} />
              <span>
                {isZh ? "蚀刻光圈环与快门拨盘标尺" : "Engraved Aperture & Shutter Dial Scales"}
              </span>
            </span>
          }
        >
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            <LcaDialScale
              label={isZh ? "光圈刻度环 APERTURE" : "APERTURE RING"}
              stops={["f/1.4", "f/2", "f/2.8", "f/4", "f/5.6", "f/8", "f/11"]}
              value={aperture}
              onChange={setAperture}
            />
            <LcaDialScale
              label={isZh ? "快门速度盘 SHUTTER" : "SHUTTER SPEED DIAL"}
              stops={["1/2000", "1/1000", "1/500", "1/250", "1/125", "1/60"]}
              value={shutter}
              onChange={setShutter}
            />
          </div>
        </LcaPanel>

        {/* 3. Optical Buttons, Badges, Inputs & Skeletons */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <LcaPanel
            engravedLabel="03 · OPTICAL CONTROLS & ARCHIVAL BADGES"
            header={isZh ? "五类极简按钮与语义印记" : "Five Austere Buttons & Archival Badges"}
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <LcaButton variant="primary" size="md">
                  {isZh ? "释放快门" : "Commit Frame"}
                </LcaButton>
                <LcaButton variant="secondary" size="md">
                  {isZh ? "加入印样" : "Mark Keeper"}
                </LcaButton>
                <LcaButton variant="outline" size="md">
                  {isZh ? "导出 DNG" : "Export DNG"}
                </LcaButton>
                <LcaButton variant="ghost" size="md">
                  {isZh ? "重置" : "Reset"}
                </LcaButton>
                <LcaButton variant="danger" size="md">
                  {isZh ? "格式化卡槽" : "Format SD"}
                </LcaButton>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <LcaButton
                  variant="primary"
                  size="sm"
                  loading={loadingDemo}
                  onClick={triggerLoading}
                >
                  {isZh ? "测试加载态" : "Test Loading"}
                </LcaButton>
                <LcaButton variant="outline" size="sm" disabled>
                  {isZh ? "禁用态 Disabled" : "Disabled Control"}
                </LcaButton>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <LcaBadge tone="crimson" dot mono>
                  M-FRAME 50MM
                </LcaBadge>
                <LcaBadge tone="info" mono>
                  6-BIT CODED
                </LcaBadge>
                <LcaBadge tone="success" mono>
                  C2PA SIGNED
                </LcaBadge>
                <LcaBadge tone="brass" mono>
                  BRASS PATINA
                </LcaBadge>
                <LcaBadge tone="danger" mono>
                  CLIP +2.0 EV
                </LcaBadge>
                <LcaBadge tone="neutral" mono>
                  DNG 60MP
                </LcaBadge>
              </div>

              <LcaBanner
                tone="success"
                title={
                  isZh ? "硬件内容凭证 (C2PA) 已启用" : "Hardware Content Credentials (C2PA) Armed"
                }
                description={
                  isZh
                    ? "每张 14-bit 无损 DNG 原始底片均嵌入安全芯片数字签名。"
                    : "Every 14-bit lossless DNG negative carries a hardware-signed provenance seal."
                }
              />
            </div>
          </LcaPanel>

          <LcaPanel
            engravedLabel="04 · VALIDATED BODY REGISTRATION & STATES"
            header={
              isZh ? "机身校验输入、光学开关与骨架态" : "Validated Inputs, Switches & Skeletons"
            }
          >
            <div className="space-y-4">
              <LcaInput
                label={
                  isZh
                    ? "机身编号校验 (格式 OPT-M11-5418)"
                    : "Body Serial Validation (OPT-M11-5418)"
                }
                value={serial}
                onChange={(e) => setSerial(e.target.value)}
                mono
                error={
                  serialValid
                    ? undefined
                    : isZh
                      ? "请输入完整机身蚀刻编号，例如 OPT-M11-5418"
                      : "Enter complete engraved body serial, e.g. OPT-M11-5418"
                }
                hint={
                  serialValid
                    ? isZh
                      ? "机身蚀刻校验码通过，已匹配韦茨拉尔出厂档案。"
                      : "Engraved serial verified against Wetzlar optical archive."
                    : undefined
                }
              />

              <LcaSwitch
                checked={c2paEnabled}
                onChange={setC2paEnabled}
                label={isZh ? "拍摄时写入 C2PA 原始版权证书" : "Embed C2PA Content Credentials"}
                description={
                  isZh
                    ? "在不改变像素的前提下保存镜头型号、快门与时间戳加密哈希。"
                    : "Records cryptographically signed lens, shutter, and capture timestamp metadata."
                }
              />

              <div
                style={{ borderColor: "var(--lca-hairline)" }}
                className="space-y-2 border-t pt-3"
              >
                <div className="flex items-center justify-between text-xs text-[var(--lca-ink-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <Focus size={12} />
                    <span>
                      {isZh ? "暗房 60MP DNG 预览骨架态" : "Darkroom 60MP DNG Preview Skeleton"}
                    </span>
                  </span>
                  <span className="lca-engraved">14-BIT RAW</span>
                </div>
                <div className="grid grid-cols-12 gap-2">
                  <LcaSkeleton className="col-span-5 h-3.5" />
                  <LcaSkeleton className="col-span-4 h-3.5" />
                  <LcaSkeleton className="col-span-3 h-3.5" />
                </div>
              </div>
            </div>
          </LcaPanel>
        </div>

        {/* 4. 120ms Mechanical Shutter Motion Tracks */}
        <LcaPanel
          engravedLabel="05 · MECHANICAL SHUTTER & HELICOID MOTION"
          header={
            isZh
              ? "120ms 帘幕快门与 200ms 取景框线阻尼轨"
              : "120ms Shutter & 200ms Frameline Motion Tracks"
          }
          extra={
            <LcaButton variant="outline" size="sm" onClick={replayMotion}>
              {motionActive ? <RotateCcw size={12} /> : <Play size={12} />}
              <span>{isZh ? "重放" : "Replay"}</span>
            </LcaButton>
          }
        >
          <div className="space-y-3">
            {[
              {
                label: isZh
                  ? "光圈拨盘阻尼定位与按钮响应 · 120ms"
                  : "Aperture detent & control snap · 120ms",
                ms: 120,
              },
              {
                label: isZh
                  ? "旁轴亮线框缩放与图版切入 · 200ms"
                  : "Brightline frame resize & plate reveal · 200ms",
                ms: 200,
              },
            ].map((track) => (
              <div key={`${track.ms}-${motionKey}`} className="space-y-1">
                <div className="flex items-center justify-between text-xs text-[var(--lca-ink-secondary)]">
                  <span>{track.label}</span>
                  <span
                    style={{ fontFamily: "var(--lca-font-mono)" }}
                    className="lca-tabular text-[var(--lca-ink-muted)]"
                  >
                    {track.ms}ms
                  </span>
                </div>
                <div
                  style={{
                    backgroundColor: "var(--lca-recessed)",
                    borderRadius: "var(--lca-radius-xs)",
                  }}
                  className="h-2 w-full overflow-hidden p-0.5"
                >
                  <div
                    style={{
                      backgroundColor: "var(--lca-crimson)",
                      borderRadius: "var(--lca-radius-xs)",
                      width: motionActive ? "100%" : "8%",
                      transition: `width ${track.ms * 2}ms var(--lca-ease-shutter)`,
                    }}
                    className="h-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </LcaPanel>
      </main>
    </div>
  );
}
