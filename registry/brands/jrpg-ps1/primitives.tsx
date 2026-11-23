import {
  AlertCircle,
  Compass,
  Disc,
  Flame,
  Gamepad2,
  Gem,
  HardDrive,
  Heart,
  Play,
  RotateCcw,
  Save,
  Shield,
  SlidersHorizontal,
  Snowflake,
  Sparkles,
  Swords,
  Volume2,
  Zap,
} from "lucide-react";
import * as React from "react";

export type Ps1Locale = "zh" | "en";
export type Ps1WindowTint = "cobalt" | "emerald" | "crimson";
export type Ps1OrbElement = "fire" | "ice" | "thunder" | "cure" | "aether" | "support" | "empty";

/**
 * Clean-room faceted Aether Crystal VII emblem (zero proprietary game or console logos).
 */
export function Ps1CrystalMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <polygon
        points="18,2 30,14 18,34 6,14"
        fill="url(#ps1-crystal-grad)"
        stroke="#e8f0ff"
        strokeWidth="1.5"
        strokeLinejoin="miter"
      />
      <polygon points="18,2 24,14 18,24 12,14" fill="#6ee0ff" fillOpacity="0.45" />
      <line x1="18" y1="2" x2="18" y2="34" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1" />
      <line x1="6" y1="14" x2="30" y2="14" stroke="#e8f0ff" strokeOpacity="0.55" strokeWidth="1" />
      <polygon points="18,9 21,14 18,19 15,14" fill="#ffd452" />
      <defs>
        <linearGradient
          id="ps1-crystal-grad"
          x1="18"
          y1="2"
          x2="18"
          y2="34"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#6ee0ff" />
          <stop offset="48%" stopColor="#0044cc" />
          <stop offset="100%" stopColor="#00144d" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Iconic 32-bit JRPG SVG white gloved-hand pointer cursor with horizontal bobbing animation.
 * Keeps fixed horizontal footprint so inactive menu rows never shift layout.
 */
export function Ps1PointerCursor({
  active = true,
  className = "",
}: {
  active?: boolean;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-5 w-7 shrink-0 items-center justify-center ${className}`}
    >
      <svg
        viewBox="0 0 32 22"
        fill="none"
        className={[
          "h-5 w-7 drop-shadow-[1px_2px_0_rgba(0,6,20,0.92)]",
          active ? "ps1-pointer-bob opacity-100" : "opacity-0",
        ].join(" ")}
      >
        {/* Cuff band */}
        <rect
          x="1.5"
          y="6.5"
          width="5"
          height="9"
          rx="1"
          fill="#56d4ff"
          stroke="#060913"
          strokeWidth="1.5"
        />
        {/* Gloved hand pointing right */}
        <path
          d="M6.5 7H17.5C18.8 7 19.6 5.4 18.6 4.2L16.5 2.4C15.8 1.8 16.3 1 17.3 1H20C21.5 1 22.8 2.1 23.6 3.5L25.5 6.8H29C30.1 6.8 31 7.6 31 8.8C31 10 30.1 10.8 29 10.8H22.2V12.6H25.2C26.2 12.6 26.8 13.3 26.8 14.2C26.8 15.1 26.2 15.7 25.2 15.7H21.2V17.3H23.2C24.1 17.3 24.6 17.9 24.6 18.7C24.6 19.6 24 20.2 23 20.2H12.2C9.2 20.2 6.5 18 6.5 15V7Z"
          fill="#ffffff"
          stroke="#060913"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Glove knuckle crease */}
        <line
          x1="12"
          y1="10.2"
          x2="17"
          y2="10.2"
          stroke="#8ba8de"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <line
          x1="12"
          y1="13.8"
          x2="17"
          y2="13.8"
          stroke="#8ba8de"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

/**
 * Calibrated 1.75px 32-Bit Console Icon wrapper over lucide-react.
 */
export type Ps1IconSize = "xs" | "sm" | "md" | "lg";

const PS1_ICON_SPEC: Record<Ps1IconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.85 },
  sm: { px: 16, stroke: 1.75 },
  md: { px: 18, stroke: 1.75 },
  lg: { px: 22, stroke: 1.65 },
};

export function Ps1Icon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: Ps1IconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = PS1_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Authentic PS1 Beveled Vertical Cobalt Gradient Window (or Strategy-Guide Panel).
 */
export function Ps1Window({
  variant = "cobalt",
  tint = "cobalt",
  title,
  badge,
  scanlines = false,
  children,
  className = "",
}: {
  variant?: "cobalt" | "panel";
  tint?: Ps1WindowTint;
  title?: string;
  badge?: React.ReactNode;
  scanlines?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const isCobalt = variant === "cobalt";
  const tintClass =
    isCobalt && tint === "emerald"
      ? "ps1-window-emerald"
      : isCobalt && tint === "crimson"
        ? "ps1-window-crimson"
        : "";

  return (
    <div
      className={[
        isCobalt ? "ps1-window" : "ps1-panel",
        tintClass,
        "min-w-0 overflow-hidden",
        className,
      ].join(" ")}
    >
      {scanlines ? (
        <div
          aria-hidden="true"
          className="ps1-scanline-grid pointer-events-none absolute inset-0 opacity-50"
        />
      ) : null}

      {title || badge ? (
        <div
          style={{
            borderColor: isCobalt ? "var(--ps1-win-rule)" : "var(--ps1-rule)",
          }}
          className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5"
        >
          {title ? (
            <div
              className={[
                "ps1-display text-xs font-bold tracking-[0.08em] uppercase",
                isCobalt
                  ? "ps1-text-shadow text-[var(--ps1-win-gold)]"
                  : "text-[var(--ps1-accent)]",
              ].join(" ")}
            >
              {title}
            </div>
          ) : null}
          {badge ? <div className="flex items-center gap-2">{badge}</div> : null}
        </div>
      ) : null}

      <div className="relative z-10 p-4">{children}</div>
    </div>
  );
}

/**
 * Active Time Battle (ATB), HP, MP, and Limit Gauge Bar with recessed console track.
 */
export function Ps1AtbBar({
  label,
  value,
  max = 100,
  tone = "atb",
  readout,
  onCobalt = false,
  compact = false,
  className = "",
}: {
  label?: string;
  value: number;
  max?: number;
  tone?: "atb" | "hp" | "mp" | "limit";
  readout?: string;
  onCobalt?: boolean;
  compact?: boolean;
  className?: string;
}) {
  const pct = Math.max(0, Math.min(100, max > 0 ? Math.round((value / max) * 100) : 0));
  const isReady = tone === "atb" && pct >= 100;
  const isLowHp = tone === "hp" && pct <= 25;

  const fillGradient = isLowHp
    ? "linear-gradient(90deg, #b51632 0%, #ff5c70 100%)"
    : tone === "hp"
      ? "linear-gradient(90deg, #15803d 0%, #4ade80 100%)"
      : tone === "mp"
        ? "linear-gradient(90deg, #0284c7 0%, #60c8ff 100%)"
        : tone === "limit"
          ? "linear-gradient(90deg, #d97706 0%, #ffd452 100%)"
          : isReady
            ? "linear-gradient(90deg, #56d4ff 0%, #ffd452 100%)"
            : "linear-gradient(90deg, #1d64f2 0%, #56d4ff 100%)";

  const labelColor = onCobalt ? "var(--ps1-win-ink-secondary)" : "var(--ps1-ink-muted)";
  const valueColor = isLowHp
    ? onCobalt
      ? "var(--ps1-win-danger)"
      : "var(--ps1-danger-text)"
    : isReady
      ? onCobalt
        ? "var(--ps1-win-gold)"
        : "var(--ps1-gold-text)"
      : onCobalt
        ? "var(--ps1-win-ink)"
        : "var(--ps1-ink)";

  return (
    <div className={`min-w-0 ${className}`}>
      {label || readout ? (
        <div className="mb-1 flex items-center justify-between gap-2 text-[11px]">
          {label ? (
            <span
              style={{ color: labelColor }}
              className="ps1-mono font-semibold tracking-[0.08em] uppercase"
            >
              {label}
            </span>
          ) : (
            <span />
          )}
          <span
            style={{ color: valueColor }}
            className={`ps1-mono font-semibold ${onCobalt ? "ps1-text-shadow" : ""}`}
          >
            {readout ?? `${pct}%`}
          </span>
        </div>
      ) : null}

      <div
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label ?? tone.toUpperCase()}
        style={{
          borderColor: onCobalt ? "rgba(232, 240, 255, 0.55)" : "var(--ps1-rule-strong)",
          backgroundColor: onCobalt ? "rgba(2, 6, 18, 0.78)" : "var(--ps1-bg-surface)",
        }}
        className={[
          "relative w-full overflow-hidden rounded-[2px] border",
          compact ? "h-2.5" : "h-3.5",
        ].join(" ")}
      >
        <div
          style={{
            width: `${pct}%`,
            backgroundImage: fillGradient,
            transition: "width 120ms linear",
          }}
          className={`h-full ${isReady ? "ps1-atb-ready" : ""}`}
        />
        {/* Crisp console gauge divider notches */}
        <div
          aria-hidden="true"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, transparent 0, transparent 24%, rgba(6, 9, 19, 0.4) 24%, rgba(6, 9, 19, 0.4) 25%)",
          }}
          className="pointer-events-none absolute inset-0"
        />
      </div>
    </div>
  );
}

/**
 * Faceted Crystal Loader (honors prefers-reduced-motion).
 */
export function Ps1Loader({
  size = "sm",
  label,
  onCobalt = false,
  className = "",
}: {
  size?: "xs" | "sm" | "md";
  label?: string;
  onCobalt?: boolean;
  className?: string;
}) {
  const dim = size === "xs" ? "h-3.5 w-3.5" : size === "md" ? "h-5 w-5" : "h-4 w-4";
  return (
    <span
      role="status"
      aria-live="polite"
      style={{ color: onCobalt ? "var(--ps1-win-cyan)" : "var(--ps1-cyan-text)" }}
      className={`ps1-mono inline-flex items-center gap-2 text-xs font-medium ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`ps1-crystal-spin shrink-0 ${dim}`}
        aria-hidden="true"
      >
        <polygon
          points="12,2 20,12 12,22 4,12"
          stroke="currentColor"
          strokeWidth="2"
          strokeOpacity="0.32"
        />
        <path
          d="M12 2L20 12L12 22"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="square"
        />
        <circle cx="12" cy="12" r="2" fill="currentColor" />
      </svg>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

/**
 * 32-Bit JRPG Command Button with loading, disabled, and optional gloved-hand pointer states.
 */
export interface Ps1ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "cobalt" | "cyan" | "gold" | "danger" | "outline" | "menu";
  size?: "sm" | "md";
  loading?: boolean;
  activePointer?: boolean;
}

export function Ps1Button({
  variant = "cyan",
  size = "md",
  loading = false,
  activePointer = false,
  disabled,
  className = "",
  children,
  ...props
}: Ps1ButtonProps) {
  const sizeClass =
    size === "sm" ? "h-9 px-3 text-xs tracking-[0.04em]" : "h-10 px-4 text-xs tracking-[0.05em]";

  const variantClass: Record<NonNullable<Ps1ButtonProps["variant"]>, string> = {
    cobalt:
      "border-2 border-[var(--ps1-window-border)] bg-[#002d8a] text-[var(--ps1-win-ink)] ps1-text-shadow hover:bg-[#003ca8]",
    cyan: "border border-[var(--ps1-accent-fill)] bg-[var(--ps1-accent-fill)] text-[var(--ps1-on-accent)] hover:opacity-90",
    gold: "border border-[var(--ps1-gold-fill)] bg-[var(--ps1-gold-fill)] text-[var(--ps1-on-gold)] hover:opacity-90",
    danger:
      "border border-[var(--ps1-danger-fill)] bg-[var(--ps1-danger-fill)] text-[var(--ps1-on-danger)] hover:opacity-90",
    outline:
      "border-2 border-[var(--ps1-rule-strong)] bg-transparent text-[var(--ps1-ink)] hover:bg-[var(--ps1-accent-soft)]",
    menu: "border border-[var(--ps1-win-rule)] bg-black/25 text-[var(--ps1-win-ink)] ps1-text-shadow hover:border-[var(--ps1-win-gold)] hover:bg-white/10",
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{ borderRadius: "var(--ps1-radius-sharp)" }}
      className={[
        "ps1-transition ps1-mono inline-flex cursor-pointer select-none items-center justify-center gap-1.5 font-semibold whitespace-nowrap",
        variantClass[variant],
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ps1-gold)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {activePointer && !disabled && !loading ? (
        <Ps1PointerCursor active className="-ml-1" />
      ) : null}
      {loading ? <Ps1Loader size="xs" className="text-current" /> : null}
      {children}
    </button>
  );
}

/**
 * Status, Level, Element & Memory-Card Telemetry Badge.
 */
export function Ps1Badge({
  children,
  tone = "muted",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "cobalt" | "cyan" | "gold" | "hp" | "danger" | "muted" | "win";
  className?: string;
}) {
  const toneStyles: Record<typeof tone, React.CSSProperties> = {
    cobalt: {
      borderColor: "var(--ps1-window-border)",
      backgroundColor: "#002470",
      color: "#f4f7ff",
    },
    cyan: {
      borderColor: "var(--ps1-cyan)",
      backgroundColor: "var(--ps1-cyan-soft)",
      color: "var(--ps1-cyan-text)",
    },
    gold: {
      borderColor: "var(--ps1-gold)",
      backgroundColor: "var(--ps1-gold-soft)",
      color: "var(--ps1-gold-text)",
    },
    hp: {
      borderColor: "var(--ps1-hp)",
      backgroundColor: "var(--ps1-hp-soft)",
      color: "var(--ps1-hp-text)",
    },
    danger: {
      borderColor: "var(--ps1-danger)",
      backgroundColor: "var(--ps1-danger-soft)",
      color: "var(--ps1-danger-text)",
    },
    muted: {
      borderColor: "var(--ps1-rule-strong)",
      backgroundColor: "var(--ps1-bg-surface)",
      color: "var(--ps1-ink-secondary)",
    },
    win: {
      borderColor: "rgba(232, 240, 255, 0.45)",
      backgroundColor: "rgba(0, 8, 28, 0.55)",
      color: "var(--ps1-win-gold)",
    },
  };

  return (
    <span
      style={{ borderRadius: "var(--ps1-radius-sharp)", ...toneStyles[tone] }}
      className={`ps1-mono inline-flex items-center gap-1.5 border px-2 py-0.5 text-[10px] font-semibold tracking-[0.08em] uppercase whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Accessible Console Form Input with error, aria-invalid, and role="alert".
 */
export interface Ps1InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  mono?: boolean;
  onCobalt?: boolean;
}

export function Ps1Input({
  id,
  label,
  error,
  hint,
  mono = false,
  onCobalt = false,
  className = "",
  ...props
}: Ps1InputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0">
      {label ? (
        <label
          htmlFor={inputId}
          style={{
            color: onCobalt ? "var(--ps1-win-ink-secondary)" : "var(--ps1-ink-muted)",
          }}
          className="ps1-mono mb-1.5 block text-[10px] font-semibold tracking-[0.1em] uppercase"
        >
          {label}
        </label>
      ) : null}

      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        style={{
          borderColor: error
            ? "var(--ps1-danger)"
            : onCobalt
              ? "rgba(232, 240, 255, 0.55)"
              : "var(--ps1-rule-strong)",
          backgroundColor: onCobalt ? "rgba(2, 8, 24, 0.72)" : "var(--ps1-bg)",
          color: onCobalt ? "var(--ps1-win-ink)" : "var(--ps1-ink)",
          borderRadius: "var(--ps1-radius-sharp)",
        }}
        className={[
          "ps1-transition h-10 w-full border-2 px-3 text-sm",
          onCobalt
            ? "placeholder:text-[var(--ps1-win-ink-muted)]"
            : "placeholder:text-[var(--ps1-ink-muted)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ps1-gold)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          mono ? "ps1-mono text-xs" : "",
          className,
        ].join(" ")}
        {...props}
      />

      {error ? (
        <p
          id={errorId}
          role="alert"
          style={{ color: onCobalt ? "var(--ps1-win-danger)" : "var(--ps1-danger-text)" }}
          className="mt-1.5 inline-flex items-start gap-1.5 text-xs font-medium"
        >
          <Ps1Icon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p
          id={hintId}
          style={{ color: onCobalt ? "var(--ps1-win-ink-muted)" : "var(--ps1-ink-muted)" }}
          className="mt-1 text-[11px]"
        >
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Tactile 32-Bit Console Option Switch (role="switch").
 */
export function Ps1Toggle({
  checked,
  onChange,
  ariaLabel,
  onCobalt = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  ariaLabel: string;
  onCobalt?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={() => onChange(!checked)}
      style={{
        borderColor: checked
          ? onCobalt
            ? "var(--ps1-win-gold)"
            : "var(--ps1-accent-fill)"
          : onCobalt
            ? "rgba(232, 240, 255, 0.45)"
            : "var(--ps1-rule-strong)",
        backgroundColor: checked
          ? onCobalt
            ? "rgba(255, 224, 120, 0.22)"
            : "var(--ps1-accent-soft)"
          : onCobalt
            ? "rgba(0, 8, 28, 0.65)"
            : "var(--ps1-bg-surface)",
        borderRadius: "var(--ps1-radius-sharp)",
      }}
      className="ps1-transition relative inline-flex h-6 w-12 shrink-0 cursor-pointer items-center border-2 p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ps1-gold)]"
    >
      <span
        style={{
          backgroundColor: checked
            ? onCobalt
              ? "var(--ps1-win-gold)"
              : "var(--ps1-accent-fill)"
            : onCobalt
              ? "var(--ps1-win-ink-muted)"
              : "var(--ps1-ink-muted)",
          transform: checked ? "translateX(22px)" : "translateX(0px)",
          borderRadius: "1px",
          transition: "transform var(--ps1-dur-cursor) var(--ps1-ease-menu)",
        }}
        className="block h-4 w-4"
      />
    </button>
  );
}

/**
 * Console Command Tab Strip (role="tablist").
 */
export function Ps1Tabs<T extends string>({
  options,
  value,
  onChange,
  onCobalt = false,
}: {
  options: { value: T; label: string; code?: string }[];
  value: T;
  onChange: (next: T) => void;
  onCobalt?: boolean;
}) {
  return (
    <div
      role="tablist"
      style={{
        borderColor: onCobalt ? "rgba(232, 240, 255, 0.4)" : "var(--ps1-rule-strong)",
        backgroundColor: onCobalt ? "rgba(0, 8, 28, 0.55)" : "var(--ps1-bg-surface)",
        borderRadius: "var(--ps1-radius-sharp)",
      }}
      className="inline-flex max-w-full flex-wrap items-center gap-1 border-2 p-1"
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
            style={{
              backgroundColor: active
                ? onCobalt
                  ? "var(--ps1-win-gold)"
                  : "var(--ps1-accent-fill)"
                : "transparent",
              color: active
                ? onCobalt
                  ? "#060913"
                  : "var(--ps1-on-accent)"
                : onCobalt
                  ? "var(--ps1-win-ink-secondary)"
                  : "var(--ps1-ink-secondary)",
              borderRadius: "2px",
            }}
            className="ps1-transition ps1-mono inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ps1-gold)]"
          >
            {opt.code ? <span className="opacity-80">{opt.code}</span> : null}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/**
 * Elemental Aether Orb Socket (supports weapon/armor linked-slot gold bridge).
 */
const ORB_COLOR_MAP: Record<Ps1OrbElement, string> = {
  fire: "var(--ps1-orb-fire)",
  ice: "var(--ps1-orb-ice)",
  thunder: "var(--ps1-orb-thunder)",
  cure: "var(--ps1-orb-cure)",
  aether: "var(--ps1-orb-aether)",
  support: "var(--ps1-orb-support)",
  empty: "transparent",
};

export function Ps1OrbSocket({
  element = "empty",
  label,
  selected = false,
  linked = false,
  size = "md",
  onClick,
  ariaLabel,
}: {
  element?: Ps1OrbElement;
  label?: string;
  selected?: boolean;
  linked?: boolean;
  size?: "sm" | "md";
  onClick?: () => void;
  ariaLabel?: string;
}) {
  const isFilled = element !== "empty";
  const orbColor = ORB_COLOR_MAP[element];
  const outerSize = size === "sm" ? "h-7 w-7" : "h-9 w-9";
  const innerSize = size === "sm" ? "h-4 w-4" : "h-5 w-5";

  const content = (
    <span className="relative inline-flex items-center">
      <span
        style={{
          borderColor: selected ? "var(--ps1-win-gold)" : "rgba(232, 240, 255, 0.65)",
          backgroundColor: "#040a1a",
          boxShadow: selected
            ? "0 0 0 2px rgba(255, 212, 82, 0.35), inset 0 2px 4px rgba(0,0,0,0.85)"
            : "inset 0 2px 4px rgba(0,0,0,0.85)",
        }}
        className={`ps1-transition relative z-10 inline-flex ${outerSize} items-center justify-center rounded-full border-2`}
      >
        {isFilled ? (
          <span
            style={{
              background: `radial-gradient(circle at 32% 30%, #ffffff 0%, ${orbColor} 42%, #060913 100%)`,
              boxShadow: `0 0 10px ${orbColor}`,
            }}
            className={`block ${innerSize} rounded-full`}
          />
        ) : (
          <span className="h-2 w-2 rounded-full border border-white/25" />
        )}
      </span>

      {/* Linked pair metallic connector bar */}
      {linked ? (
        <span
          aria-hidden="true"
          style={{
            background: "linear-gradient(180deg, #ffe078 0%, #b8860b 100%)",
          }}
          className="-mx-1 h-2 w-4 shrink-0 border-y border-[#060913]"
        />
      ) : null}
    </span>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel ?? label ?? element}
        title={label ?? element}
        className="group inline-flex cursor-pointer items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ps1-gold)]"
      >
        {content}
      </button>
    );
  }

  return (
    <span title={label ?? element} className="inline-flex items-center">
      {content}
    </span>
  );
}

/**
 * Full 5-Section Interactive Primitives Lab for PS1 JRPG Menu (TN-BRAND-054).
 */
export function JrpgPs1PrimitivesDemo({ locale = "zh" }: { locale?: Ps1Locale } = {}) {
  const isZh = locale === "zh";

  const [windowTint, setWindowTint] = React.useState<Ps1WindowTint>("cobalt");
  const [activeMenu, setActiveMenu] = React.useState(0);
  const [atbCharge, setAtbCharge] = React.useState(74);
  const [demoSockets, setDemoSockets] = React.useState<Ps1OrbElement[]>([
    "fire",
    "support",
    "cure",
    "empty",
  ]);
  const [selectedSocket, setSelectedSocket] = React.useState(0);
  const [soundChime, setSoundChime] = React.useState(true);
  const [slowFactor, setSlowFactor] = React.useState<1 | 2>(1);
  const [motionOpen, setMotionOpen] = React.useState(true);
  const [motionRun, setMotionRun] = React.useState(0);

  const MENU_ITEMS = [
    {
      id: "attack",
      label: isZh ? "剑技 · 苍穹斩" : "AETHER SLASH",
      desc: isZh ? "消耗 0 MP · 单体高暴击斩击" : "0 MP · Single-target blade strike",
    },
    {
      id: "magic",
      label: isZh ? "以太魔法 · 星辰" : "AETHER MAGIC",
      desc: isZh ? "调用联动晶球释放元素术式" : "Cast elemental spells from linked orbs",
    },
    {
      id: "orb",
      label: isZh ? "晶球配置 · 插槽" : "ORB MATRIX",
      desc: isZh ? "实时调整武器与防具的晶球共鸣" : "Rewire linked weapon & armor orb slots",
    },
    {
      id: "save",
      label: isZh ? "记忆卡存档" : "MEMORY CARD",
      desc: isZh ? "写入 Slot 1 存档块 MC1-AETH-007" : "Write state to Slot 1 block MC1-AETH-007",
    },
  ];

  const CYCLE_ELEMENTS: Ps1OrbElement[] = [
    "fire",
    "ice",
    "thunder",
    "cure",
    "aether",
    "support",
    "empty",
  ];

  const cycleOrbSlot = (index: number) => {
    setSelectedSocket(index);
    setDemoSockets((prev) =>
      prev.map((el, i) => {
        if (i !== index) return el;
        const nextIdx = (CYCLE_ELEMENTS.indexOf(el) + 1) % CYCLE_ELEMENTS.length;
        return CYCLE_ELEMENTS[nextIdx];
      })
    );
  };

  const SWATCHES = [
    {
      token: "--ps1-bg",
      label: isZh ? "午夜战场 / 攻略本天蓝纸" : "Midnight Stage / Guide Paper",
      hex: "#060913 / #EEF3FB",
      note: isZh ? "深色主舞台与浅色攻略纸底" : "Dark stage & printed guide base",
    },
    {
      token: "--ps1-window-top",
      label: isZh ? "钴蓝对话窗顶色" : "Cobalt Window Top",
      hex: "#003399 / #003CA8",
      note: isZh ? "标志性垂直渐变起始蓝" : "Signature vertical gradient top",
    },
    {
      token: "--ps1-window-bottom",
      label: isZh ? "深渊钴蓝底色" : "Abyss Cobalt Bottom",
      hex: "#000824 / #001140",
      note: isZh ? "窗口底部沉淀深蓝" : "Lower dialog box depth stop",
    },
    {
      token: "--ps1-accent-fill",
      label: isZh ? "ATB 荧光青 / 皇家蓝" : "ATB Cyan / Royal Cobalt",
      hex: "#56D4FF / #0039A6",
      note: isZh ? "核心动作与充能指示" : "Primary CTA & ATB charge",
    },
    {
      token: "--ps1-gold-fill",
      label: isZh ? "极限技鎏金" : "Limit Break Gold",
      hex: "#FFD452 / #8F5C00",
      note: isZh ? "高亮标题、金币与极限技" : "Menu headers, Gil & Limit Ready",
    },
    {
      token: "--ps1-danger-fill",
      label: isZh ? "濒危警示绯红" : "Critical HP Crimson",
      hex: "#C81E3A / #B51632",
      note: isZh ? "低血量与校验告警" : "Low HP & validation errors",
    },
  ];

  const MOTION_TRACKS = [
    {
      id: "cursor",
      code: "90MS",
      label: isZh ? "十字键光标切换 (--ps1-dur-cursor)" : "D-Pad Cursor Snap (--ps1-dur-cursor)",
      spec: "90ms · cubic-bezier(0.2, 0.9, 0.25, 1)",
      durationMs: 90 * slowFactor,
      accent: "var(--ps1-cyan)",
    },
    {
      id: "window",
      code: "140MS",
      label: isZh
        ? "钴蓝窗口垂直展开 (--ps1-dur-window)"
        : "Cobalt Window Expand (--ps1-dur-window)",
      spec: "140ms · scaleY(0.9 → 1) crisp detent",
      durationMs: 140 * slowFactor,
      accent: "var(--ps1-gold)",
    },
    {
      id: "confirm",
      code: "240MS",
      label: isZh
        ? "指令确认与晶球共鸣 (--ps1-dur-confirm)"
        : "Command Confirm Flash (--ps1-dur-confirm)",
      spec: "240ms · command lock & ATB dispatch",
      durationMs: 240 * slowFactor,
      accent: "var(--ps1-hp)",
    },
    {
      id: "bob",
      code: "900MS",
      label: isZh ? "白手套指针水平律动 (--ps1-dur-bob)" : "Gloved Pointer Bob (--ps1-dur-bob)",
      spec: "900ms · translateX(0 → 5px) infinite",
      durationMs: 420 * slowFactor,
      accent: "var(--ps1-accent-fill)",
    },
  ];

  return (
    <div className="ps1-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-8 sm:py-14">
        {/* Header */}
        <header className="mb-12">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <Ps1Badge tone="cobalt">
                <Ps1Icon icon={Gamepad2} size="xs" />
                <span>TN-BRAND-054</span>
              </Ps1Badge>
              <Ps1Badge tone="gold">
                <Ps1Icon icon={Disc} size="xs" />
                <span>{isZh ? "32位 · 以太水晶 VII" : "32-BIT · AETHER CRYSTAL VII"}</span>
              </Ps1Badge>
            </div>

            <Ps1Tabs<Ps1WindowTint>
              value={windowTint}
              onChange={setWindowTint}
              options={[
                { value: "cobalt", label: isZh ? "经典钴蓝" : "COBALT" },
                { value: "emerald", label: isZh ? "翠玉窗口" : "EMERALD" },
                { value: "crimson", label: isZh ? "绯红窗口" : "CRIMSON" },
              ]}
            />
          </div>

          <Ps1Window variant="panel" className="p-0">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
              <div className="flex min-w-0 items-start gap-4 md:col-span-8">
                <Ps1CrystalMark className="ps1-crystal-float mt-1 h-12 w-12 shrink-0" />
                <div className="min-w-0">
                  <p className="ps1-mono mb-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--ps1-cyan-text)]">
                    {isZh
                      ? "32位蓝框对话规范 · 原语实验室"
                      : "32-BIT COBALT WINDOW SPEC · PRIMITIVES LAB"}
                  </p>
                  <h1 className="ps1-display text-[clamp(1.65rem,4.2vw,2.85rem)] leading-[1.15] font-bold text-[var(--ps1-ink)]">
                    {isZh ? "PS1 蓝框对话 · 原语系统" : "PS1 JRPG Menu — Primitives Lab"}
                  </h1>
                </div>
              </div>

              <div className="min-w-0 md:col-span-4 md:text-right">
                <p className="ps1-pixel text-[10px] text-[var(--ps1-gold-text)]">
                  MEM CARD SLOT 1 · 15 BLOCKS
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--ps1-ink-muted)]">
                  {isZh
                    ? "垂直钴蓝渐变框、银白双层倒角边框、白手套跳动指针、ATB 行动条与联动晶球插槽。"
                    : "Beveled cobalt gradient windows, bouncing gloved-hand pointer, live ATB bars, and linked orb sockets."}
                </p>
              </div>
            </div>
          </Ps1Window>
        </header>

        {/* SECTION 01: Interactive Cobalt Window, Gloved Pointer & ATB Bar */}
        <section className="mb-14">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="ps1-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--ps1-cyan-text)]">
                {isZh
                  ? "01 · 钴蓝双框、白手套指针与 ATB 蓄力条"
                  : "01 · COBALT WINDOW, GLOVED POINTER & ATB BAR"}
              </span>
              <h2 className="ps1-display mt-1 text-xl font-bold sm:text-2xl">
                {isZh
                  ? "点击移动白手套指针并实时测试 ATB 行动槽"
                  : "Move the Gloved Pointer & Charge the ATB Gauge"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Ps1Button
                size="sm"
                variant="cyan"
                onClick={() => setAtbCharge((v) => Math.min(100, v + 26))}
              >
                <Ps1Icon icon={Zap} size="xs" />
                <span>{isZh ? "ATB 充能 +26%" : "CHARGE ATB +26%"}</span>
              </Ps1Button>
              <Ps1Button size="sm" variant="outline" onClick={() => setAtbCharge(18)}>
                <Ps1Icon icon={RotateCcw} size="xs" />
                <span>{isZh ? "重置行动槽" : "RESET"}</span>
              </Ps1Button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <Ps1Window
              tint={windowTint}
              title={isZh ? "COMMAND · 指令窗口" : "COMMAND MENU"}
              badge={<Ps1Badge tone="win">{isZh ? "白手套选定" : "POINTER LIVE"}</Ps1Badge>}
              scanlines
              className="lg:col-span-5"
            >
              <div className="space-y-1.5" role="menu">
                {MENU_ITEMS.map((item, idx) => {
                  const selected = activeMenu === idx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="menuitem"
                      onClick={() => setActiveMenu(idx)}
                      onMouseEnter={() => setActiveMenu(idx)}
                      style={{
                        backgroundColor: selected ? "rgba(255, 255, 255, 0.12)" : "transparent",
                        borderColor: selected ? "rgba(255, 224, 120, 0.65)" : "transparent",
                      }}
                      className="ps1-transition flex w-full cursor-pointer items-center gap-2 rounded-[2px] border px-2 py-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ps1-gold)]"
                    >
                      <Ps1PointerCursor active={selected} />
                      <span
                        className={[
                          "ps1-display ps1-text-shadow text-sm font-bold",
                          selected ? "text-[var(--ps1-win-gold)]" : "text-[var(--ps1-win-ink)]",
                        ].join(" ")}
                      >
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div
                style={{ borderColor: "var(--ps1-win-rule)" }}
                className="mt-3 border-t pt-3 text-xs text-[var(--ps1-win-ink-secondary)]"
              >
                {MENU_ITEMS[activeMenu].desc}
              </div>
            </Ps1Window>

            <Ps1Window
              tint={windowTint}
              title={isZh ? "PARTY TELEMETRY · 实时战况槽" : "PARTY TELEMETRY · ATB GAUGES"}
              badge={
                <Ps1Badge tone="win">
                  {atbCharge >= 100 ? (isZh ? "★ ATB 就绪" : "★ ATB READY") : `${atbCharge}%`}
                </Ps1Badge>
              }
              className="lg:col-span-7"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="ps1-display ps1-text-shadow text-base font-bold text-[var(--ps1-win-ink)]">
                      {isZh ? "凯伦 · 苍穹剑士 (LV 42)" : "KAELEN VANCE · LV 42"}
                    </div>
                    <div className="ps1-mono text-[11px] text-[var(--ps1-win-ink-muted)]">
                      {isZh
                        ? "前排 · 钴蓝刃 · 联动晶球 2 组"
                        : "FRONT ROW · COBALT EDGE · 2 LINKED PAIRS"}
                    </div>
                  </div>
                  <span className="ps1-pixel text-[10px] text-[var(--ps1-win-cyan)]">
                    {atbCharge >= 100 ? "READY!" : "CHARGING"}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Ps1AtbBar
                    label="HP"
                    value={3420}
                    max={3850}
                    tone="hp"
                    readout="3420 / 3850"
                    onCobalt
                  />
                  <Ps1AtbBar
                    label="MP"
                    value={248}
                    max={310}
                    tone="mp"
                    readout="248 / 310"
                    onCobalt
                  />
                </div>

                <Ps1AtbBar
                  label={isZh ? "ATB 行动条" : "ATB GAUGE"}
                  value={atbCharge}
                  max={100}
                  tone="atb"
                  readout={
                    atbCharge >= 100 ? (isZh ? "100% READY" : "100% READY") : `${atbCharge}%`
                  }
                  onCobalt
                />

                <Ps1AtbBar
                  label={isZh ? "极限技槽 LIMIT" : "LIMIT BREAK"}
                  value={78}
                  max={100}
                  tone="limit"
                  readout="LV 3 · 78%"
                  onCobalt
                />
              </div>
            </Ps1Window>
          </div>
        </section>

        {/* SECTION 02: Linked Aether Orb Sockets & Swatch Ledger */}
        <section style={{ borderColor: "var(--ps1-rule)" }} className="mb-14 border-t pt-10">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="ps1-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--ps1-cyan-text)]">
                {isZh
                  ? "02 · 联动以太晶球插槽与色板纪律"
                  : "02 · LINKED AETHER ORB SOCKETS & PALETTE"}
              </span>
              <h2 className="ps1-display mt-1 text-xl font-bold sm:text-2xl">
                {isZh
                  ? "点击任意晶球插槽切换元素共鸣"
                  : "Click Any Orb Socket to Cycle Elemental Resonance"}
              </h2>
            </div>
            <Ps1Badge tone="cyan">
              <Ps1Icon icon={Gem} size="xs" />
              <span>{isZh ? "点击孔位切换晶球" : "CLICK SLOTS TO CYCLE"}</span>
            </Ps1Badge>
          </div>

          <Ps1Window
            tint={windowTint}
            title={isZh ? "WEAPON LINKED SLOTS · 武器晶球插槽" : "WEAPON LINKED ORB SLOTS"}
            className="mb-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center">
                  <Ps1OrbSocket
                    element={demoSockets[0]}
                    linked
                    selected={selectedSocket === 0}
                    onClick={() => cycleOrbSlot(0)}
                    label={`Slot 1: ${demoSockets[0]}`}
                  />
                  <Ps1OrbSocket
                    element={demoSockets[1]}
                    selected={selectedSocket === 1}
                    onClick={() => cycleOrbSlot(1)}
                    label={`Slot 2: ${demoSockets[1]}`}
                  />
                </div>
                <span className="ps1-mono text-xs text-[var(--ps1-win-ink-muted)]">+</span>
                <div className="flex items-center gap-2">
                  <Ps1OrbSocket
                    element={demoSockets[2]}
                    selected={selectedSocket === 2}
                    onClick={() => cycleOrbSlot(2)}
                    label={`Slot 3: ${demoSockets[2]}`}
                  />
                  <Ps1OrbSocket
                    element={demoSockets[3]}
                    selected={selectedSocket === 3}
                    onClick={() => cycleOrbSlot(3)}
                    label={`Slot 4: ${demoSockets[3]}`}
                  />
                </div>
              </div>

              <div className="ps1-mono text-xs text-[var(--ps1-win-ink-secondary)]">
                {isZh
                  ? `当前孔位 #${selectedSocket + 1}：${demoSockets[selectedSocket].toUpperCase()} · 双槽金桥联动已激活`
                  : `SLOT #${selectedSocket + 1}: ${demoSockets[selectedSocket].toUpperCase()} · LINKED PAIR ACTIVE`}
              </div>
            </div>
          </Ps1Window>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SWATCHES.map((sw) => (
              <div
                key={sw.token}
                style={{
                  borderColor: "var(--ps1-rule)",
                  backgroundColor: "var(--ps1-bg-elevated)",
                  borderRadius: "var(--ps1-radius-window)",
                }}
                className="min-w-0 border-2 p-4"
              >
                <div className="flex items-center gap-3.5">
                  <span
                    style={{
                      backgroundColor: `var(${sw.token})`,
                      borderColor: "var(--ps1-rule-strong)",
                    }}
                    className="h-11 w-11 shrink-0 rounded-[2px] border-2"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[var(--ps1-ink)]">{sw.label}</div>
                    <div className="ps1-mono mt-0.5 text-[11px] font-semibold text-[var(--ps1-cyan-text)]">
                      {sw.hex}
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--ps1-ink-muted)]">{sw.note}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 03: Controls, States & 1.75px Tactical Icons */}
        <section style={{ borderColor: "var(--ps1-rule)" }} className="mb-14 border-t pt-10">
          <div className="mb-5">
            <span className="ps1-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--ps1-cyan-text)]">
              {isZh
                ? "03 · 指令控件、7 态边界与 1.75PX 图标"
                : "03 · COMMAND CONTROLS, STATES & 1.75PX ICONS"}
            </span>
            <h2 className="ps1-display mt-1 text-xl font-bold sm:text-2xl">
              {isZh
                ? "完整交互态按钮、表单校验与战术图标矩阵"
                : "Full State Controls, Form Errors & Tactical Icon Matrix"}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <Ps1Window
              variant="panel"
              title={isZh ? "CONTROLS · 控件状态" : "CONTROL STATES"}
              className="lg:col-span-6"
            >
              <div className="space-y-5">
                <div className="flex flex-wrap gap-2.5">
                  <Ps1Button variant="cobalt" activePointer>
                    <span>{isZh ? "蓝框主指令" : "Cobalt Confirm"}</span>
                  </Ps1Button>
                  <Ps1Button variant="cyan">
                    <Ps1Icon icon={Swords} size="xs" />
                    <span>{isZh ? "发动攻击" : "Strike"}</span>
                  </Ps1Button>
                  <Ps1Button variant="gold">
                    <Ps1Icon icon={Sparkles} size="xs" />
                    <span>{isZh ? "极限突破" : "Limit Break"}</span>
                  </Ps1Button>
                  <Ps1Button variant="danger">
                    <Ps1Icon icon={Flame} size="xs" />
                    <span>{isZh ? "删除存档" : "Erase Block"}</span>
                  </Ps1Button>
                  <Ps1Button variant="outline">
                    <Ps1Icon icon={Shield} size="xs" />
                    <span>{isZh ? "防御姿态" : "Guard"}</span>
                  </Ps1Button>
                  <Ps1Button variant="cyan" loading>
                    <span>{isZh ? "读取记忆卡" : "Loading Card..."}</span>
                  </Ps1Button>
                  <Ps1Button variant="outline" disabled>
                    <span>{isZh ? "沉默状态禁用" : "Silenced"}</span>
                  </Ps1Button>
                </div>

                <div
                  style={{ borderColor: "var(--ps1-rule)" }}
                  className="flex flex-wrap items-center justify-between gap-3 border-t pt-4"
                >
                  <Ps1Loader
                    size="sm"
                    label={isZh ? "正在同步记忆卡槽 1 数据..." : "Syncing Memory Card Slot 1..."}
                  />
                  <div className="inline-flex items-center gap-2">
                    <span className="ps1-mono text-[11px] text-[var(--ps1-ink-muted)]">
                      {isZh ? "光标音效" : "CURSOR SFX"}
                    </span>
                    <Ps1Toggle
                      checked={soundChime}
                      onChange={setSoundChime}
                      ariaLabel={isZh ? "切换光标音效" : "Toggle cursor chime"}
                    />
                  </div>
                </div>

                <Ps1Input
                  label={
                    isZh ? "记忆卡存档块编号（ERROR 校验态）" : "MEMORY CARD BLOCK ID (ERROR STATE)"
                  }
                  value="BAD-99"
                  readOnly
                  mono
                  error={
                    isZh
                      ? "无效的存档编号：必须以 MC1- 或 MC2- 开头并包含至少 4 位字符。"
                      : "Invalid save block ID: must begin with MC1- or MC2- followed by 4+ characters."
                  }
                />
              </div>
            </Ps1Window>

            <Ps1Window
              variant="panel"
              title={isZh ? "1.75PX 战术图标矩阵" : "1.75PX TACTICAL ICON MATRIX"}
              badge={<Ps1Badge tone="cyan">STROKE 1.75PX</Ps1Badge>}
              className="lg:col-span-6"
            >
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                {[
                  { icon: Swords, label: "ATTACK" },
                  { icon: Sparkles, label: "AETHER" },
                  { icon: Shield, label: "GUARD" },
                  { icon: Heart, label: "CURE" },
                  { icon: Flame, label: "FIRE" },
                  { icon: Snowflake, label: "ICE" },
                  { icon: Zap, label: "THUNDER" },
                  { icon: Gem, label: "ORBS" },
                  { icon: HardDrive, label: "MEMCARD" },
                  { icon: Save, label: "SAVE" },
                  { icon: Compass, label: "WORLD" },
                  { icon: Volume2, label: "SFX" },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{
                      borderColor: "var(--ps1-rule)",
                      backgroundColor: "var(--ps1-bg-surface)",
                    }}
                    className="flex min-w-0 flex-col items-center justify-center gap-1.5 rounded-[2px] border py-3"
                  >
                    <Ps1Icon icon={item.icon} size="md" className="text-[var(--ps1-accent)]" />
                    <span className="ps1-mono text-[10px] font-semibold text-[var(--ps1-ink-muted)]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </Ps1Window>
          </div>
        </section>

        {/* SECTION 04: Motion Lab & Do / Don't */}
        <section style={{ borderColor: "var(--ps1-rule)" }} className="border-t pt-10">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="ps1-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--ps1-cyan-text)]">
                {isZh ? "04 · 32位菜单动效与工艺准绳" : "04 · 32-BIT MENU MOTION LAB & CRAFT RULES"}
              </span>
              <h2 className="ps1-display mt-1 text-xl font-bold sm:text-2xl">
                {isZh
                  ? "利落十字键响应 × 蓝框展开节律"
                  : "Crisp D-Pad Detent × Cobalt Window Cadence"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Ps1Button
                size="sm"
                variant={slowFactor === 2 ? "gold" : "outline"}
                onClick={() => setSlowFactor((f) => (f === 1 ? 2 : 1))}
              >
                <Ps1Icon icon={SlidersHorizontal} size="xs" />
                <span>{slowFactor === 2 ? "2× SLOW" : "1× REALTIME"}</span>
              </Ps1Button>
              <Ps1Button
                size="sm"
                variant="cyan"
                onClick={() => {
                  setMotionOpen((v) => !v);
                  setMotionRun((r) => r + 1);
                }}
              >
                <Ps1Icon icon={motionOpen ? RotateCcw : Play} size="xs" />
                <span>{isZh ? "重放菜单动效" : "Replay Motion"}</span>
              </Ps1Button>
            </div>
          </div>

          <Ps1Window variant="panel" className="mb-6">
            <div className="divide-y divide-[var(--ps1-rule)]">
              {MOTION_TRACKS.map((track) => (
                <div
                  key={`${track.id}-${motionRun}`}
                  className="grid grid-cols-1 gap-3 py-3 first:pt-0 last:pb-0 md:grid-cols-12 md:items-center"
                >
                  <div className="min-w-0 md:col-span-5">
                    <div className="flex items-center gap-2">
                      <span className="ps1-mono text-xs font-bold text-[var(--ps1-cyan-text)]">
                        {track.code}
                      </span>
                      <span className="text-xs font-semibold text-[var(--ps1-ink)]">
                        {track.label}
                      </span>
                    </div>
                    <div className="ps1-mono mt-0.5 text-[11px] text-[var(--ps1-ink-muted)]">
                      {track.spec}
                    </div>
                  </div>
                  <div className="min-w-0 md:col-span-7">
                    <div
                      style={{
                        borderColor: "var(--ps1-rule-strong)",
                        backgroundColor: "var(--ps1-bg-surface)",
                      }}
                      className="h-5 w-full overflow-hidden rounded-[2px] border"
                    >
                      <div
                        style={{
                          backgroundColor: track.accent,
                          width: motionOpen ? "88%" : "12%",
                          transitionProperty: "width",
                          transitionDuration: `${track.durationMs}ms`,
                          transitionTimingFunction: "cubic-bezier(0.2, 0.9, 0.25, 1)",
                        }}
                        className="h-full"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Ps1Window>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Ps1Window
              variant="cobalt"
              tint={windowTint}
              title={isZh ? "蓝框准绳 · DO" : "32-BIT CRAFT · DO"}
            >
              <p className="ps1-text-shadow text-sm leading-relaxed text-[var(--ps1-win-ink-secondary)]">
                {isZh
                  ? "使用垂直钴蓝渐变（#003399 → #000824）搭配银白双层倒角框、固定占位的白手套指针与等宽 ATB/HP 读数；窗口内始终使用 --ps1-win-* 语义字色确保双模式 WCAG AA。"
                  : "Pair vertical cobalt gradients (#003399 → #000824) with silver-white double bevels, zero-shift gloved-hand cursors, tabular ATB/HP gauges, and --ps1-win-* window ink tokens."}
              </p>
            </Ps1Window>

            <Ps1Window variant="panel" title={isZh ? "严禁失格 · DON'T" : "BANNED SLOP · DON'T"}>
              <p className="text-sm leading-relaxed text-[var(--ps1-ink-secondary)]">
                {isZh
                  ? "禁止在浅色攻略本天蓝纸底直接放置高饱和亮青小字、禁止混入任何受版权保护的游戏商标或角色名，并严禁使用柔软果冻弹簧动画破坏 32 位指令手感。"
                  : "Never place raw neon cyan text directly on light strategy-guide paper, ban copyrighted franchise names or console logos, and avoid bouncy SaaS spring animations."}
              </p>
            </Ps1Window>
          </div>
        </section>
      </div>
    </div>
  );
}

export default JrpgPs1PrimitivesDemo;
