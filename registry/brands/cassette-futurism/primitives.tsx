import {
  Activity,
  AlertCircle,
  Cpu,
  Database,
  Disc,
  FastForward,
  Gauge,
  HardDrive,
  Orbit,
  Pause,
  Play,
  Power,
  Radio,
  Rewind,
  RotateCcw,
  Satellite,
  ShieldCheck,
  Signal,
  SlidersHorizontal,
  Square,
  Terminal,
  Wrench,
} from "lucide-react";
import * as React from "react";

export type CstLocale = "zh" | "en";
export type CstTapeMode = "idle" | "play" | "ff" | "rew";
export type CstLedTone = "olive" | "amber" | "orange" | "alert" | "off";

/**
 * Clean-room ORBIT-7 aerospace orbital trajectory & dual-capstan emblem
 * (zero proprietary space agency marks).
 */
export function CstOrbitMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="32" height="32" rx="4" stroke="currentColor" strokeWidth="1.6" />
      <ellipse
        cx="18"
        cy="18"
        rx="12.5"
        ry="5.5"
        transform="rotate(-28 18 18)"
        stroke="var(--cst-orange)"
        strokeWidth="1.6"
      />
      <circle cx="13" cy="18" r="3.2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="23" cy="18" r="3.2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="13" cy="18" r="1.1" fill="var(--cst-amber)" />
      <circle cx="23" cy="18" r="1.1" fill="var(--cst-amber)" />
      <line x1="13" y1="21.2" x2="23" y2="21.2" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="28" cy="11" r="1.8" fill="var(--cst-orange)" />
    </svg>
  );
}

/**
 * Calibrated 1.75px Silkscreened Aerospace Panel Icon wrapper over lucide-react.
 */
export type CstIconSize = "xs" | "sm" | "md" | "lg";

const CST_ICON_SPEC: Record<CstIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.8 },
  sm: { px: 16, stroke: 1.75 },
  md: { px: 18, stroke: 1.75 },
  lg: { px: 22, stroke: 1.65 },
};

export function CstIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: CstIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = CST_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Illuminated Hardware Annunciator LED with optional telemetry pulse.
 */
export function CstLed({
  tone = "olive",
  pulse = false,
  label,
  size = "sm",
  className = "",
}: {
  tone?: CstLedTone;
  pulse?: boolean;
  label?: string;
  size?: "xs" | "sm";
  className?: string;
}) {
  const colorMap: Record<CstLedTone, { bg: string; glow: string }> = {
    olive: { bg: "var(--cst-olive)", glow: "0 0 7px rgba(47, 158, 68, 0.58)" },
    amber: { bg: "var(--cst-amber)", glow: "0 0 8px rgba(245, 159, 0, 0.62)" },
    orange: { bg: "var(--cst-orange)", glow: "0 0 8px rgba(217, 72, 15, 0.58)" },
    alert: { bg: "var(--cst-alert)", glow: "0 0 8px rgba(201, 42, 42, 0.62)" },
    off: { bg: "var(--cst-rule-strong)", glow: "none" },
  };
  const dim = size === "xs" ? "h-2 w-2" : "h-2.5 w-2.5";

  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <span
        aria-hidden="true"
        style={{
          backgroundColor: colorMap[tone].bg,
          boxShadow: tone === "off" ? "inset 0 1px 1px rgba(0,0,0,0.45)" : colorMap[tone].glow,
        }}
        className={`inline-block shrink-0 rounded-full border border-black/30 ${dim} ${
          pulse && tone !== "off" ? "cst-led-pulse" : ""
        }`}
      />
      {label ? (
        <span className="cst-mono text-[10px] font-medium tracking-[0.1em] uppercase text-[var(--cst-ink-secondary)]">
          {label}
        </span>
      ) : null}
    </span>
  );
}

/**
 * Spinning Dual-Notch Magnetic Tape Hub Loader (honors prefers-reduced-motion).
 */
export function CstLoader({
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
      className={`cst-mono inline-flex items-center gap-2 text-xs text-[var(--cst-orange-text)] ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`cst-reel-spin-fast shrink-0 ${dim}`}
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.28" strokeWidth="2" />
        <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.8" />
        <line x1="12" y1="3" x2="12" y2="7.5" stroke="currentColor" strokeWidth="2.2" />
        <line x1="12" y1="16.5" x2="12" y2="21" stroke="currentColor" strokeWidth="2.2" />
        <line x1="3" y1="12" x2="7.5" y2="12" stroke="currentColor" strokeWidth="2.2" />
      </svg>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

/**
 * Molded Beveled Aerospace Hardware Chassis Panel with optional ribbed vent grille,
 * burnt signal orange identification stripe, and stenciled bay header.
 */
export function CstChassisPanel({
  bayCode,
  title,
  statusLed,
  statusLabel,
  ventGrille = "none",
  flightStripe = false,
  elevated = false,
  headerRight,
  children,
  className = "",
}: {
  bayCode?: string;
  title?: string;
  statusLed?: CstLedTone;
  statusLabel?: string;
  ventGrille?: "none" | "top" | "bottom";
  flightStripe?: boolean;
  elevated?: boolean;
  headerRight?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`${
        elevated ? "cst-chassis-elevated" : "cst-chassis"
      } relative min-w-0 overflow-hidden ${className}`}
    >
      {flightStripe ? <div className="cst-flight-stripe" aria-hidden="true" /> : null}

      {ventGrille === "top" ? (
        <div
          style={{ borderColor: "var(--cst-rule)" }}
          className="border-b px-4 py-2.5"
          aria-hidden="true"
        >
          <div className="cst-vent-grille" />
        </div>
      ) : null}

      {bayCode || title || statusLed || headerRight ? (
        <div
          style={{ borderColor: "var(--cst-rule)" }}
          className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5"
        >
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            {statusLed ? (
              <CstLed tone={statusLed} pulse={statusLed === "amber" || statusLed === "olive"} />
            ) : null}
            {bayCode ? (
              <span className="cst-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--cst-orange-text)]">
                {bayCode}
              </span>
            ) : null}
            {title ? (
              <span className="cst-display truncate text-xs font-bold tracking-[0.06em] uppercase text-[var(--cst-ink)]">
                {title}
              </span>
            ) : null}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {statusLabel ? (
              <span className="cst-mono text-[10px] tracking-[0.08em] uppercase text-[var(--cst-ink-secondary)]">
                {statusLabel}
              </span>
            ) : null}
            {headerRight}
          </div>
        </div>
      ) : null}

      <div className="min-w-0 p-4 sm:p-5">{children}</div>

      {ventGrille === "bottom" ? (
        <div
          style={{ borderColor: "var(--cst-rule)" }}
          className="border-t px-4 py-2.5"
          aria-hidden="true"
        >
          <div className="cst-vent-grille" />
        </div>
      ) : null}
    </div>
  );
}

/**
 * Dual-Spool SVG Magnetic Data Cassette Progress Deck with live rotational speed,
 * dynamic supply/take-up tape pack diameters, and recessed amber phosphor odometer.
 */
export function CstTapeReel({
  tapeCode = "ORB-07A · TELEMETRY",
  label,
  progress = 42,
  mode = "play",
  footage,
  statusLabel,
  compact = false,
  className = "",
}: {
  tapeCode?: string;
  label?: string;
  progress?: number;
  mode?: CstTapeMode;
  footage?: string;
  statusLabel?: string;
  compact?: boolean;
  className?: string;
}) {
  const clamped = Math.max(0, Math.min(100, progress));
  // Left supply spool shrinks as progress rises; right take-up spool grows
  const leftTapeRadius = 21 + ((100 - clamped) / 100) * 17;
  const rightTapeRadius = 21 + (clamped / 100) * 17;

  const spinClass =
    mode === "play"
      ? "cst-reel-spin"
      : mode === "ff"
        ? "cst-reel-spin-fast"
        : mode === "rew"
          ? "cst-reel-spin-reverse"
          : "";

  const displayFootage = footage ?? `${String(Math.round(clamped * 9.6)).padStart(4, "0")}.4 FT`;

  const modeBadge =
    statusLabel ??
    (mode === "play"
      ? "READ · 15 IPS"
      : mode === "ff"
        ? "FAST FWD · 90 IPS"
        : mode === "rew"
          ? "REWIND · 90 IPS"
          : "DECK STANDBY");

  const modeLedTone: CstLedTone =
    mode === "play" ? "olive" : mode === "ff" || mode === "rew" ? "amber" : "off";

  return (
    <div
      className={`cst-phosphor-screen min-w-0 overflow-hidden ${
        compact ? "p-3" : "p-4"
      } ${className}`}
    >
      {/* Top Cassette Shell Label Strip */}
      <div
        style={{ borderColor: "var(--cst-well-rule)" }}
        className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b pb-2"
      >
        <div className="flex min-w-0 items-center gap-2">
          <CstLed tone={modeLedTone} pulse={mode !== "idle"} size="xs" />
          <span className="cst-mono truncate text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--cst-well-amber)]">
            {tapeCode}
          </span>
        </div>
        <span className="cst-mono shrink-0 text-[10px] tracking-[0.1em] uppercase text-[var(--cst-well-secondary)]">
          {modeBadge}
        </span>
      </div>

      {/* Dual-Spool Magnetic Data Cassette Window */}
      <div className="relative mx-auto w-full max-w-[440px]">
        <svg
          viewBox="0 0 360 132"
          fill="none"
          className="h-auto w-full"
          role="img"
          aria-label={`${tapeCode} ${clamped}%`}
        >
          {/* Outer Molded Cassette Cartridge Frame */}
          <rect
            x="4"
            y="6"
            width="352"
            height="120"
            rx="6"
            fill="var(--cst-bg-well-surface)"
            stroke="var(--cst-well-rule)"
            strokeWidth="1.5"
          />
          {/* Burnt Orange Cassette Identification Stripe */}
          <rect x="16" y="14" width="328" height="7" rx="1.5" fill="var(--cst-orange)" />
          <rect x="276" y="14" width="68" height="7" rx="1.5" fill="var(--cst-amber)" />

          {/* Corner Screw Holes */}
          <circle cx="16" cy="114" r="3" fill="#0b0d0e" stroke="#454b52" strokeWidth="1" />
          <circle cx="344" cy="114" r="3" fill="#0b0d0e" stroke="#454b52" strokeWidth="1" />

          {/* Smoked Acrylic Spool Observation Window */}
          <rect
            x="38"
            y="29"
            width="284"
            height="72"
            rx="4"
            fill="#0a0c0e"
            stroke="#3c4248"
            strokeWidth="1.2"
          />

          {/* Magnetic Tape Ribbon Guide Path */}
          <path
            d={`M ${108} ${65 + leftTapeRadius * 0.72} L 136 93 L 224 93 L ${252} ${65 + rightTapeRadius * 0.72}`}
            stroke="#8a5a36"
            strokeWidth="2.5"
          />
          {/* Center Read/Write Magnetic Head Block */}
          <rect
            x="160"
            y="88"
            width="40"
            height="10"
            rx="1.5"
            fill="#2c3136"
            stroke="#5c636b"
            strokeWidth="1"
          />
          <rect x="174" y="86" width="12" height="4" fill="var(--cst-amber)" />

          {/* Left Supply Reel Pack */}
          <circle
            cx="108"
            cy="65"
            r={leftTapeRadius}
            fill="#3a281d"
            stroke="#6e4a31"
            strokeWidth="1.2"
          />
          {/* Left Spinning 6-Tooth Hub */}
          <g style={{ transformOrigin: "108px 65px" }} className={spinClass}>
            <circle cx="108" cy="65" r="17" fill="#d9d3c3" stroke="#1a1b19" strokeWidth="1.4" />
            <circle cx="108" cy="65" r="9.5" fill="#131618" stroke="#6c675b" strokeWidth="1.2" />
            <rect x="106.5" y="49" width="3" height="6" fill="#1a1b19" />
            <rect x="106.5" y="75" width="3" height="6" fill="#1a1b19" />
            <rect x="92" y="63.5" width="6" height="3" fill="#1a1b19" />
            <rect x="118" y="63.5" width="6" height="3" fill="#1a1b19" />
            <circle cx="108" cy="57.5" r="1.4" fill="var(--cst-orange)" />
          </g>

          {/* Right Take-Up Reel Pack */}
          <circle
            cx="252"
            cy="65"
            r={rightTapeRadius}
            fill="#3a281d"
            stroke="#6e4a31"
            strokeWidth="1.2"
          />
          {/* Right Spinning 6-Tooth Hub */}
          <g style={{ transformOrigin: "252px 65px" }} className={spinClass}>
            <circle cx="252" cy="65" r="17" fill="#d9d3c3" stroke="#1a1b19" strokeWidth="1.4" />
            <circle cx="252" cy="65" r="9.5" fill="#131618" stroke="#6c675b" strokeWidth="1.2" />
            <rect x="250.5" y="49" width="3" height="6" fill="#1a1b19" />
            <rect x="250.5" y="75" width="3" height="6" fill="#1a1b19" />
            <rect x="236" y="63.5" width="6" height="3" fill="#1a1b19" />
            <rect x="262" y="63.5" width="6" height="3" fill="#1a1b19" />
            <circle cx="252" cy="57.5" r="1.4" fill="var(--cst-amber)" />
          </g>

          {/* Center Window Tape Index Scale */}
          <line x1="156" y1="45" x2="204" y2="45" stroke="#454c54" strokeWidth="1" />
          <line x1="156" y1="42" x2="156" y2="48" stroke="#7d848d" strokeWidth="1" />
          <line x1="180" y1="41" x2="180" y2="49" stroke="var(--cst-amber)" strokeWidth="1.2" />
          <line x1="204" y1="42" x2="204" y2="48" stroke="#7d848d" strokeWidth="1" />

          {/* Bottom Trapezoid Capstan Housing */}
          <path
            d="M84 126L98 106H262L276 126H84Z"
            fill="#14171a"
            stroke="var(--cst-well-rule)"
            strokeWidth="1.2"
          />
          <circle cx="122" cy="116" r="3" fill="#4f565e" />
          <circle cx="238" cy="116" r="3" fill="#4f565e" />
          <rect
            x="164"
            y="112"
            width="32"
            height="8"
            rx="1"
            fill="#090b0c"
            stroke="#3c4248"
            strokeWidth="1"
          />
        </svg>
      </div>

      {/* Bottom Linear Progress Bar & Footage Counter */}
      <div className="mt-3 space-y-1.5">
        <div
          style={{ backgroundColor: "var(--cst-well-track)" }}
          className="h-2 w-full overflow-hidden rounded-[2px] border border-[var(--cst-well-rule)]"
        >
          <div
            style={{
              width: `${clamped}%`,
              backgroundColor: mode === "rew" ? "var(--cst-well-orange)" : "var(--cst-well-amber)",
              boxShadow: "var(--cst-amber-glow)",
              transition: "width 220ms linear",
            }}
            className="h-full"
          />
        </div>
        <div className="cst-mono flex flex-wrap items-center justify-between gap-2 text-[10px]">
          <span className="truncate text-[var(--cst-well-secondary)]">
            {label ?? "MAG-TAPE 6250 BPI · TRACK 1–4"}
          </span>
          <span className="shrink-0 font-semibold text-[var(--cst-well-amber)]">
            {displayFootage} · {Math.round(clamped)}%
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Physical Aerospace Flip Toggle Switch (role="switch") with molded housing guard,
 * tactile metallic toggle bat, and live status LED.
 */
export function CstFlipSwitch({
  checked,
  onChange,
  label,
  code,
  ariaLabel,
  tone = "olive",
  disabled = false,
  className = "",
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label?: string;
  code?: string;
  ariaLabel?: string;
  tone?: "olive" | "amber" | "orange";
  disabled?: boolean;
  className?: string;
}) {
  const activeColor =
    tone === "orange"
      ? "var(--cst-orange)"
      : tone === "amber"
        ? "var(--cst-amber)"
        : "var(--cst-olive)";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel ?? label ?? code ?? "Toggle switch"}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={[
        "cst-transition inline-flex cursor-pointer items-center gap-2.5 text-left select-none",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cst-orange)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        className,
      ].join(" ")}
    >
      {/* Recessed Metal Switch Housing & Pivot Bat */}
      <span
        style={{
          backgroundColor: "var(--cst-switch-plate)",
          borderColor: checked ? activeColor : "var(--cst-rule-strong)",
          boxShadow: "var(--cst-bevel-recessed)",
          borderRadius: "var(--cst-radius-sharp)",
        }}
        className="relative inline-flex h-7 w-12 shrink-0 items-center border p-1"
      >
        <span
          aria-hidden="true"
          style={{
            backgroundColor: checked ? activeColor : "var(--cst-rule-strong)",
            boxShadow: checked ? "0 0 6px rgba(245, 159, 0, 0.45)" : "none",
          }}
          className="absolute top-1/2 left-1.5 h-1.5 w-1.5 -translate-y-1/2 rounded-full"
        />
        <span
          style={{
            backgroundColor: "var(--cst-switch-bat)",
            borderColor: "var(--cst-switch-bat-border)",
            transform: checked ? "translateX(18px)" : "translateX(0px)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.8), 0 1px 2px rgba(0,0,0,0.35)",
            transition: "transform var(--cst-dur-switch) var(--cst-ease-detent)",
          }}
          className="relative z-10 block h-5 w-5 rounded-[2px] border"
        />
      </span>

      {label || code ? (
        <span className="min-w-0">
          {code ? (
            <span className="cst-mono block text-[9px] font-semibold tracking-[0.12em] uppercase text-[var(--cst-ink-secondary)]">
              {code} · {checked ? "ON" : "OFF"}
            </span>
          ) : null}
          {label ? (
            <span className="block truncate text-xs font-semibold text-[var(--cst-ink)]">
              {label}
            </span>
          ) : null}
        </span>
      ) : null}
    </button>
  );
}

/**
 * Tactile Beveled Console Action Button (supports loading, disabled, 5 variants).
 */
export interface CstButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "orange" | "amber" | "solid" | "outline" | "well";
  size?: "sm" | "md";
  loading?: boolean;
}

export function CstButton({
  variant = "orange",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: CstButtonProps) {
  const sizeClass =
    size === "sm" ? "h-9 px-3 text-xs tracking-[0.04em]" : "h-10 px-4 text-xs tracking-[0.06em]";

  const variantClass: Record<NonNullable<CstButtonProps["variant"]>, string> = {
    orange:
      "border border-[var(--cst-orange-fill)] bg-[var(--cst-orange-fill)] text-[var(--cst-on-orange)] shadow-[var(--cst-bevel-raised)] hover:brightness-105 active:translate-y-[1px]",
    amber:
      "border border-[var(--cst-amber-fill)] bg-[var(--cst-amber-fill)] text-[var(--cst-on-amber)] shadow-[var(--cst-bevel-raised)] hover:brightness-105 active:translate-y-[1px]",
    solid:
      "border border-[var(--cst-ink)] bg-[var(--cst-ink)] text-[var(--cst-bg)] shadow-[var(--cst-bevel-raised)] hover:opacity-90 active:translate-y-[1px]",
    outline:
      "border border-[var(--cst-rule-strong)] bg-[var(--cst-bg-elevated)] text-[var(--cst-ink)] shadow-[var(--cst-bevel-raised)] hover:border-[var(--cst-orange)] hover:text-[var(--cst-orange-text)] active:translate-y-[1px]",
    well: "border border-[var(--cst-well-rule)] bg-[var(--cst-bg-well-surface)] text-[var(--cst-well-ink)] hover:border-[var(--cst-well-amber)] hover:text-[var(--cst-well-amber)] active:translate-y-[1px]",
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{ borderRadius: "var(--cst-radius-sharp)" }}
      className={[
        "cst-transition cst-mono inline-flex cursor-pointer select-none items-center justify-center gap-1.5 font-semibold uppercase whitespace-nowrap",
        variantClass[variant],
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cst-orange)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <CstLoader size="xs" className="text-current" /> : null}
      {children}
    </button>
  );
}

/**
 * Stenciled Hardware Telemetry Badge.
 */
export function CstBadge({
  children,
  tone = "muted",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "orange" | "amber" | "olive" | "alert" | "muted" | "well";
  className?: string;
}) {
  const toneStyles: Record<typeof tone, React.CSSProperties> = {
    orange: {
      borderColor: "var(--cst-orange)",
      backgroundColor: "var(--cst-orange-soft)",
      color: "var(--cst-orange-text)",
    },
    amber: {
      borderColor: "var(--cst-amber-fill)",
      backgroundColor: "var(--cst-amber-soft)",
      color: "var(--cst-amber-text)",
    },
    olive: {
      borderColor: "var(--cst-olive)",
      backgroundColor: "var(--cst-olive-soft)",
      color: "var(--cst-olive-text)",
    },
    alert: {
      borderColor: "var(--cst-alert)",
      backgroundColor: "var(--cst-alert-soft)",
      color: "var(--cst-alert-text)",
    },
    muted: {
      borderColor: "var(--cst-rule-strong)",
      backgroundColor: "var(--cst-bg-elevated)",
      color: "var(--cst-ink-secondary)",
    },
    well: {
      borderColor: "var(--cst-well-rule)",
      backgroundColor: "var(--cst-bg-well)",
      color: "var(--cst-well-amber)",
    },
  };

  return (
    <span
      style={{ borderRadius: "var(--cst-radius-sharp)", ...toneStyles[tone] }}
      className={`cst-mono inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.1em] uppercase whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Recessed Console Input Field with accessible validation (aria-invalid & role="alert").
 */
export interface CstInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  mono?: boolean;
}

export function CstInput({
  id,
  label,
  error,
  hint,
  mono = false,
  className = "",
  ...props
}: CstInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0">
      {label ? (
        <label
          htmlFor={inputId}
          className="cst-mono mb-1.5 block text-[10px] font-semibold tracking-[0.1em] uppercase text-[var(--cst-ink-secondary)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        style={{
          borderColor: error ? "var(--cst-alert)" : "var(--cst-rule-strong)",
          backgroundColor: "var(--cst-bg-elevated)",
          color: "var(--cst-ink)",
          borderRadius: "var(--cst-radius-sharp)",
          boxShadow: "var(--cst-bevel-recessed)",
        }}
        className={[
          "cst-transition h-10 w-full border px-3 text-sm placeholder:text-[var(--cst-ink-muted)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cst-orange)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          mono ? "cst-mono text-xs" : "",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 inline-flex items-start gap-1.5 text-xs font-medium text-[var(--cst-alert-text)]"
        >
          <CstIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-1 text-[11px] text-[var(--cst-ink-secondary)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Pushbutton Console Selector Bank (role="tablist").
 */
export function CstTabs<T extends string>({
  options,
  value,
  onChange,
  className = "",
}: {
  options: { value: T; code?: string; label: string }[];
  value: T;
  onChange: (next: T) => void;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      style={{
        borderColor: "var(--cst-rule-strong)",
        backgroundColor: "var(--cst-bg-surface)",
        borderRadius: "var(--cst-radius-sharp)",
        boxShadow: "var(--cst-bevel-recessed)",
      }}
      className={`inline-flex max-w-full flex-wrap items-center gap-1 border p-1 ${className}`}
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
              backgroundColor: active ? "var(--cst-orange-fill)" : "transparent",
              color: active ? "var(--cst-on-orange)" : "var(--cst-ink-secondary)",
              borderRadius: "1px",
            }}
            className="cst-transition cst-mono inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold uppercase whitespace-nowrap hover:text-[var(--cst-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cst-orange)]"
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
 * Full 4-Section Interactive Primitives Lab for Cassette Futurism (TN-BRAND-055).
 */
export function CassetteFuturismPrimitivesDemo({ locale = "zh" }: { locale?: CstLocale } = {}) {
  const isZh = locale === "zh";

  const [tapeMode, setTapeMode] = React.useState<CstTapeMode>("play");
  const [tapeProgress, setTapeProgress] = React.useState(38);
  const [busAux, setBusAux] = React.useState(true);
  const [busGyro, setBusGyro] = React.useState(true);
  const [busRadio, setBusRadio] = React.useState(false);
  const [activeChannel, setActiveChannel] = React.useState<"ch1" | "ch2" | "ch3">("ch1");
  const [slowFactor, setSlowFactor] = React.useState<1 | 2>(1);
  const [relayLatched, setRelayLatched] = React.useState(true);
  const [relayRun, setRelayRun] = React.useState(0);

  React.useEffect(() => {
    if (tapeMode === "idle") return;
    const timer = window.setInterval(() => {
      setTapeProgress((prev) => {
        if (tapeMode === "play") return prev >= 98 ? 4 : prev + 1.2;
        if (tapeMode === "ff") return prev >= 98 ? 4 : prev + 3.5;
        return prev <= 2 ? 96 : prev - 3.5;
      });
    }, 450);
    return () => window.clearInterval(timer);
  }, [tapeMode]);

  const SWATCHES = [
    {
      token: "--cst-bg",
      label: isZh ? "模塑暖灰白 / 夜间深石板" : "Molded Putty ABS / Night Slate",
      hex: "#DDD8CB / #181A1C",
      note: isZh ? "主控制台外壳表面" : "Primary Console Canvas",
    },
    {
      token: "--cst-bg-surface",
      label: isZh ? "凹槽机箱灰 / 仪表壳体" : "Recessed Deck / Housing",
      hex: "#CFC9B8 / #232629",
      note: isZh ? "面板模块与开关座" : "Module Bay & Bezel",
    },
    {
      token: "--cst-orange-fill",
      label: isZh ? "宇航燃橙信号色" : "Burnt Signal Orange",
      hex: "#D9480F / #C23D0A",
      note: isZh ? "飞行识别条与主触发键" : "Flight Stripe & Primary CTA",
    },
    {
      token: "--cst-amber",
      label: isZh ? "琥珀荧光 LED" : "Phosphor Amber LED",
      hex: "#F59F00 / #FFB833",
      note: isZh ? "磁带计数器与示波读数" : "Tape Odometer & CRT Scope",
    },
    {
      token: "--cst-olive",
      label: isZh ? "橄榄绿遥测状态" : "Olive Telemetry Green",
      hex: "#2F9E44 / #5FD475",
      note: isZh ? "轨道锁定与总线正常" : "Nominal Bus & Lock LED",
    },
    {
      token: "--cst-ink",
      label: isZh ? "炭黑丝印 / 暖荧光米白" : "Stenciled Charcoal / Cream Ink",
      hex: "#1A1B19 / #ECE7DA",
      note: isZh ? "高对比丝印读数 (>10:1)" : "Primary Panel Ink (>10:1)",
    },
  ];

  const MOTION_TRACKS = [
    {
      id: "switch",
      code: "SW-01",
      label: isZh ? "物理拨片开关卡扣 (120ms)" : "Flip-Switch Mechanical Snap (120ms)",
      spec: "120ms · --cst-dur-switch · --cst-ease-detent",
      durationMs: 120 * slowFactor,
      accent: "var(--cst-orange-fill)",
    },
    {
      id: "latch",
      code: "BRK-02",
      label: isZh ? "断路器锁定归位 (200ms)" : "Breaker Relay Latch (200ms)",
      spec: "200ms · --cst-dur-latch · zero overshoot",
      durationMs: 200 * slowFactor,
      accent: "var(--cst-amber-fill)",
    },
    {
      id: "deck",
      code: "BAY-03",
      label: isZh ? "磁带舱面板启动浮现 (320ms)" : "Deck Boot Reveal (320ms)",
      spec: "320ms · --cst-dur-deck · translateY(5px → 0)",
      durationMs: 320 * slowFactor,
      accent: "var(--cst-olive)",
    },
  ];

  return (
    <div className="cst-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-8 sm:py-14">
        {/* Header Plate */}
        <header className="mb-12">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <CstBadge tone="orange">
                <CstIcon icon={Orbit} size="xs" />
                <span>TN-BRAND-055</span>
              </CstBadge>
              <CstBadge tone="well">
                <CstIcon icon={Disc} size="xs" />
                <span>ORBIT-7 · MAG-TAPE DECK</span>
              </CstBadge>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <CstLed tone="olive" pulse label={isZh ? "总线 28V 正常" : "BUS 28V NOMINAL"} />
              <CstLed tone="amber" label={isZh ? "磁带就绪" : "TAPE READY"} />
            </div>
          </div>

          <CstChassisPanel elevated flightStripe ventGrille="bottom">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
              <div className="min-w-0 md:col-span-8">
                <div className="mb-2 flex items-center gap-2.5">
                  <CstOrbitMark className="h-8 w-8 shrink-0 text-[var(--cst-ink)]" />
                  <p className="cst-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--cst-orange-text)]">
                    {isZh
                      ? "七号轨道磁带终端 · 硬件原语实验室"
                      : "ORBIT-7 FLIGHT SYSTEMS · HARDWARE PRIMITIVES LAB"}
                  </p>
                </div>
                <h1 className="cst-display text-[clamp(1.9rem,4.6vw,3.3rem)] leading-[1.06] font-bold uppercase text-[var(--cst-ink)]">
                  {isZh
                    ? "宇航磁带未来主义 · 硬件原语系统"
                    : "Cassette Futurism — Hardware Primitives"}
                </h1>
              </div>
              <div className="min-w-0 md:col-span-4 md:text-right">
                <CstBadge tone="amber">1978 SPEC · REV 7.4</CstBadge>
                <p className="mt-2 text-xs leading-relaxed text-[var(--cst-ink-secondary)]">
                  {isZh
                    ? "模塑暖灰白 ABS 外壳、纯 CSS 散热百叶格栅、双轴数据磁带舱、物理拨片开关与燃橙琥珀荧光读数。"
                    : "Molded putty-beige ABS bezels, pure-CSS vent grilles, dual-spool magnetic cassettes, flip toggles, and amber phosphor readouts."}
                </p>
              </div>
            </div>
          </CstChassisPanel>
        </header>

        {/* SECTION 01: Dual-Spool Magnetic Tape Transport & Vent Grilles */}
        <section className="mb-14">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="cst-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--cst-orange-text)]">
                {isZh
                  ? "01 · 双轴数据磁带传输舱与机箱格栅"
                  : "01 · DUAL-SPOOL MAGNETIC CASSETTE & VENT GRILLES"}
              </span>
              <h2 className="cst-display mt-1 text-2xl font-bold uppercase text-[var(--cst-ink)]">
                {isZh
                  ? "交互式磁带正转 / 快进 / 倒带卷盘"
                  : "Interactive Play / Fast-Forward / Rewind Transport"}
              </h2>
            </div>

            <CstTabs
              value={activeChannel}
              onChange={setActiveChannel}
              options={[
                { value: "ch1", code: "TRK-1", label: isZh ? "轨道姿态" : "Attitude" },
                { value: "ch2", code: "TRK-2", label: isZh ? "热控遥测" : "Thermal" },
                { value: "ch3", code: "TRK-3", label: isZh ? "地空语音" : "Voice" },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <CstChassisPanel
                bayCode="DECK-01"
                title={isZh ? "主数据磁带传输舱" : "PRIMARY DATA CASSETTE TRANSPORT"}
                statusLed={tapeMode === "idle" ? "off" : tapeMode === "play" ? "olive" : "amber"}
                statusLabel={`CH ${activeChannel.toUpperCase()}`}
                ventGrille="top"
              >
                <CstTapeReel
                  tapeCode={`ORB-07-${activeChannel.toUpperCase()} · DATA REEL`}
                  label={
                    isZh
                      ? "高密度 6250 BPI 宇航磁带 · 双轴动态卷径"
                      : "HIGH-DENSITY 6250 BPI FLIGHT TAPE · LIVE SPOOL PACK"
                  }
                  progress={tapeProgress}
                  mode={tapeMode}
                />

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <CstButton
                    size="sm"
                    variant={tapeMode === "rew" ? "amber" : "outline"}
                    onClick={() => setTapeMode("rew")}
                  >
                    <CstIcon icon={Rewind} size="xs" />
                    <span>{isZh ? "倒带" : "REW"}</span>
                  </CstButton>
                  <CstButton
                    size="sm"
                    variant={tapeMode === "play" ? "orange" : "outline"}
                    onClick={() => setTapeMode("play")}
                  >
                    <CstIcon icon={Play} size="xs" />
                    <span>{isZh ? "播放读取" : "PLAY"}</span>
                  </CstButton>
                  <CstButton
                    size="sm"
                    variant={tapeMode === "ff" ? "amber" : "outline"}
                    onClick={() => setTapeMode("ff")}
                  >
                    <CstIcon icon={FastForward} size="xs" />
                    <span>{isZh ? "快进" : "FFWD"}</span>
                  </CstButton>
                  <CstButton
                    size="sm"
                    variant={tapeMode === "idle" ? "solid" : "outline"}
                    onClick={() => setTapeMode("idle")}
                  >
                    <CstIcon icon={Square} size="xs" />
                    <span>{isZh ? "制动停止" : "STOP"}</span>
                  </CstButton>
                </div>
              </CstChassisPanel>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <CstChassisPanel
                bayCode="BUS-SW"
                title={isZh ? "物理任务总线拨片阵列" : "PHYSICAL BUS FLIP-SWITCH BANK"}
                statusLed={busAux || busGyro || busRadio ? "olive" : "off"}
                ventGrille="bottom"
                className="h-full"
              >
                <div className="space-y-4">
                  <div className="cst-chassis-recessed space-y-3 p-3.5">
                    <CstFlipSwitch
                      checked={busAux}
                      onChange={setBusAux}
                      code="SW-01"
                      label={isZh ? "主遥测总线 28V 供电" : "Primary Telemetry 28V Bus"}
                      tone="olive"
                    />
                    <div style={{ borderColor: "var(--cst-rule)" }} className="border-t pt-3">
                      <CstFlipSwitch
                        checked={busGyro}
                        onChange={setBusGyro}
                        code="SW-02"
                        label={isZh ? "惯性陀螺仪稳态锁" : "Inertial Gyro Stabilizer"}
                        tone="amber"
                      />
                    </div>
                    <div style={{ borderColor: "var(--cst-rule)" }} className="border-t pt-3">
                      <CstFlipSwitch
                        checked={busRadio}
                        onChange={setBusRadio}
                        code="SW-03"
                        label={isZh ? "S 波段地空高增益发信" : "S-Band High-Gain Uplink"}
                        tone="orange"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="cst-mono mb-1.5 text-[10px] font-semibold uppercase text-[var(--cst-ink-secondary)]">
                      {isZh ? "纯 CSS 纵向冷却格栅样条" : "PURE-CSS VERTICAL COOLING SLOTS"}
                    </div>
                    <div className="cst-vent-grille-vertical" aria-hidden="true" />
                  </div>
                </div>
              </CstChassisPanel>
            </div>
          </div>
        </section>

        {/* SECTION 02: Dual-Mode Putty ABS & Night Slate Swatch Ledger */}
        <section style={{ borderColor: "var(--cst-rule-strong)" }} className="mb-14 border-t pt-10">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <span className="cst-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--cst-orange-text)]">
                {isZh ? "02 · 双模式宇航硬件色板" : "02 · DUAL-MODE AEROSPACE PALETTE"}
              </span>
              <h2 className="cst-display mt-1 text-2xl font-bold uppercase text-[var(--cst-ink)]">
                {isZh
                  ? "模塑暖灰白 ABS × 夜间飞行甲板石板"
                  : "Molded Putty ABS × Night Flight-Deck Slate"}
              </h2>
            </div>
            <CstBadge tone="olive">WCAG AA &gt;= 4.5:1</CstBadge>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SWATCHES.map((sw) => (
              <div key={sw.token} className="cst-chassis-elevated min-w-0 p-4">
                <div className="flex items-center gap-3.5">
                  <span
                    style={{
                      backgroundColor: `var(${sw.token})`,
                      borderColor: "var(--cst-rule-strong)",
                    }}
                    className="h-11 w-11 shrink-0 rounded-[2px] border"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[var(--cst-ink)]">{sw.label}</div>
                    <div className="cst-mono mt-0.5 text-[11px] font-semibold text-[var(--cst-orange-text)]">
                      {sw.hex}
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--cst-ink-muted)]">{sw.note}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 03: 7-State Hardware Controls & 1.75px Silkscreen Icon Matrix */}
        <section style={{ borderColor: "var(--cst-rule-strong)" }} className="mb-14 border-t pt-10">
          <div className="mb-5">
            <span className="cst-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--cst-orange-text)]">
              {isZh
                ? "03 · 七态控制台按钮与 1.75PX 丝印图标"
                : "03 · 7-STATE CONTROLS & 1.75PX SILKSCREEN ICONS"}
            </span>
            <h2 className="cst-display mt-1 text-2xl font-bold uppercase text-[var(--cst-ink)]">
              {isZh
                ? "键帽按钮状态边界与宇航仪表面板图标"
                : "Keycap Button States & Flight Panel Icon Matrix"}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="cst-chassis min-w-0 space-y-5 p-5 lg:col-span-5">
              <div className="cst-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--cst-ink-secondary)]">
                {isZh ? "七态边界按钮与加载/错误校验" : "BUTTON VARIANTS, LOADING & ERROR STATES"}
              </div>
              <div className="flex flex-wrap gap-2.5">
                <CstButton variant="orange">
                  <CstIcon icon={Power} size="xs" />
                  <span>{isZh ? "点燃总线" : "ARM BUS"}</span>
                </CstButton>
                <CstButton variant="amber">
                  <CstIcon icon={Radio} size="xs" />
                  <span>{isZh ? "同步信标" : "SYNC LINK"}</span>
                </CstButton>
                <CstButton variant="solid">
                  <CstIcon icon={Terminal} size="xs" />
                  <span>{isZh ? "执行指令" : "EXECUTE"}</span>
                </CstButton>
                <CstButton variant="outline">
                  <CstIcon icon={HardDrive} size="xs" />
                  <span>{isZh ? "校验磁带" : "VERIFY TAPE"}</span>
                </CstButton>
                <CstButton variant="orange" loading>
                  <span>{isZh ? "读取卷盘中" : "SEEKING..."}</span>
                </CstButton>
                <CstButton variant="outline" disabled>
                  <span>{isZh ? "舱门互锁" : "INTERLOCK"}</span>
                </CstButton>
              </div>

              <div style={{ borderColor: "var(--cst-rule)" }} className="space-y-3 border-t pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <CstLoader
                    size="sm"
                    label={isZh ? "S 波段遥测帧校验 · 9600 BAUD" : "S-BAND FRAME SYNC · 9600 BAUD"}
                  />
                  <CstLed tone="olive" pulse label="LOCK" />
                </div>
                <CstInput
                  label={isZh ? "机组通行徽章号（Error 态示例）" : "CREW BADGE ID (ERROR STATE)"}
                  value="NASA-???"
                  readOnly
                  mono
                  error={
                    isZh
                      ? "徽章编码格式错误：请使用 ORB- 开头并附带 4 位编号（如 ORB-0714）。"
                      : "Invalid crew badge: start with ORB- followed by 4 digits (e.g. ORB-0714)."
                  }
                />
              </div>

              <div
                style={{ borderColor: "var(--cst-rule)" }}
                className="flex flex-wrap gap-2 border-t pt-4"
              >
                <CstBadge tone="orange">ATTITUDE</CstBadge>
                <CstBadge tone="amber">9600 BAUD</CstBadge>
                <CstBadge tone="olive">NOMINAL</CstBadge>
                <CstBadge tone="alert">ABORT LOCK</CstBadge>
              </div>
            </div>

            <div className="cst-chassis min-w-0 p-5 lg:col-span-7">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="cst-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--cst-ink-secondary)]">
                  {isZh ? "1.75PX 丝印面板图标标本" : "1.75PX SILKSCREENED PANEL ICON SPECIMEN"}
                </span>
                <span className="cst-mono text-[11px] font-semibold text-[var(--cst-orange-text)]">
                  STROKE 1.75PX
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                {[
                  { icon: Orbit, label: "ORBIT" },
                  { icon: Disc, label: "REEL" },
                  { icon: Radio, label: "UPLINK" },
                  { icon: Satellite, label: "SAT" },
                  { icon: Gauge, label: "PRESS" },
                  { icon: Cpu, label: "CORE" },
                  { icon: Database, label: "TAPE" },
                  { icon: Signal, label: "GAIN" },
                  { icon: Activity, label: "TELEM" },
                  { icon: Terminal, label: "CMD" },
                  { icon: ShieldCheck, label: "AUTH" },
                  { icon: Wrench, label: "MAINT" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="cst-chassis-elevated flex min-w-0 flex-col items-center justify-center gap-1.5 py-3"
                  >
                    <CstIcon icon={item.icon} size="md" className="text-[var(--cst-orange-text)]" />
                    <span className="cst-mono text-[9px] font-medium text-[var(--cst-ink-muted)]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 04: Mechanical Relay Detent Motion Lab */}
        <section style={{ borderColor: "var(--cst-rule-strong)" }} className="border-t pt-10">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="cst-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--cst-orange-text)]">
                {isZh ? "04 · 机械卡扣与继电器动效实验台" : "04 · RELAY DETENT & TAPE MOTION LAB"}
              </span>
              <h2 className="cst-display mt-1 text-2xl font-bold uppercase text-[var(--cst-ink)]">
                {isZh
                  ? "零弹簧过冲 · 干脆利落宇航开关阻尼"
                  : "Zero Bounce · Crisp Aerospace Switch Detents"}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <CstButton
                size="sm"
                variant={slowFactor === 2 ? "amber" : "outline"}
                onClick={() => setSlowFactor((f) => (f === 1 ? 2 : 1))}
              >
                <CstIcon icon={SlidersHorizontal} size="xs" />
                <span>{slowFactor === 2 ? "2× SLOW" : "1× REALTIME"}</span>
              </CstButton>
              <CstButton
                size="sm"
                variant="orange"
                onClick={() => {
                  setRelayLatched((v) => !v);
                  setRelayRun((r) => r + 1);
                }}
              >
                <CstIcon icon={relayLatched ? RotateCcw : Pause} size="xs" />
                <span>{isZh ? "触发继电器演示" : "Trigger Relay"}</span>
              </CstButton>
            </div>
          </div>

          <div className="cst-chassis mb-6 divide-y divide-[var(--cst-rule)]">
            {MOTION_TRACKS.map((track) => (
              <div
                key={`${track.id}-${relayRun}`}
                className="grid grid-cols-1 gap-3 p-4 md:grid-cols-12 md:items-center"
              >
                <div className="min-w-0 md:col-span-5">
                  <div className="flex items-center gap-2">
                    <span className="cst-mono text-xs font-bold text-[var(--cst-orange-text)]">
                      {track.code}
                    </span>
                    <span className="text-xs font-semibold text-[var(--cst-ink)]">
                      {track.label}
                    </span>
                  </div>
                  <div className="cst-mono mt-0.5 text-[11px] text-[var(--cst-ink-secondary)]">
                    {track.spec}
                  </div>
                </div>
                <div className="min-w-0 md:col-span-7">
                  <div className="cst-chassis-recessed h-6 w-full overflow-hidden p-0.5">
                    <div
                      style={{
                        backgroundColor: track.accent,
                        width: relayLatched ? "84%" : "12%",
                        transitionProperty: "width",
                        transitionDuration: `${track.durationMs}ms`,
                        transitionTimingFunction: "cubic-bezier(0.2, 0.9, 0.3, 1)",
                      }}
                      className="h-full rounded-[1px]"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div
              style={{ borderTopColor: "var(--cst-olive)" }}
              className="cst-chassis-elevated min-w-0 border-t-2 p-5"
            >
              <div className="cst-mono mb-2 text-[11px] font-bold uppercase text-[var(--cst-olive-text)]">
                {isZh ? "宇航硬件规范 · DO" : "HARDWARE DISCIPLINE · DO"}
              </div>
              <p className="text-sm leading-relaxed text-[var(--cst-ink-secondary)]">
                {isZh
                  ? "使用暖灰白模塑斜切机箱、纯 CSS 散热百叶格栅、深色凹槽荧光读数舱与 AA 级燃橙文本色，保持 1978 航天仪器面板的真实克制感。"
                  : "Pair warm molded ABS bevels, pure-CSS vent grilles, dark recessed phosphor wells, and AA-calibrated signal orange ink across both Light and Dark flight decks."}
              </p>
            </div>
            <div
              style={{ borderTopColor: "var(--cst-alert)" }}
              className="cst-chassis-elevated min-w-0 border-t-2 p-5"
            >
              <div className="cst-mono mb-2 text-[11px] font-bold uppercase text-[var(--cst-alert-text)]">
                {isZh ? "严禁失格 · DON'T" : "BANNED SLOP · DON'T"}
              </div>
              <p className="text-sm leading-relaxed text-[var(--cst-ink-secondary)]">
                {isZh
                  ? "严禁使用真实航天局商标徽标、禁止在暖灰白机箱上直接放低对比亮琥珀文字、禁止出现赛博朋克紫红渐变或消费级果冻回弹动画。"
                  : "Never include trademarked space agency logos, never print raw bright amber text directly on putty-beige panels, and ban cyberpunk neon gradients or bouncy rubber springs."}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default CassetteFuturismPrimitivesDemo;
