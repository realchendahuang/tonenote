import {
  Activity,
  AlertCircle,
  CheckCircle2,
  Cpu,
  Crosshair,
  Eye,
  Lock,
  Play,
  Radio,
  RotateCcw,
  Scan,
  ShieldAlert,
  Sliders,
  Sparkles,
  Terminal,
  Wifi,
  Zap,
} from "lucide-react";
import * as React from "react";

export type CyberLocale = "zh" | "en";

/**
 * Chamfered hex-node sigil for NIGHTNET // KIRA.
 */
export function CyberMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <polygon
        points="4,2 22,2 26,6 26,24 22,26 6,26 2,22 2,4"
        stroke="var(--cpk-yellow-text)"
        strokeWidth="1.8"
      />
      <polygon
        points="9,8 19,8 20,9 20,19 19,20 9,20 8,19 8,9"
        stroke="var(--cpk-cyan)"
        strokeWidth="1.4"
      />
      <rect x="12" y="12" width="4" height="4" fill="var(--cpk-crimson)" />
    </svg>
  );
}

/**
 * Calibrated 1.75px Hardware-Etched Cybernetic Icon wrapper over lucide-react.
 */
export type CyberIconSize = "xs" | "sm" | "md" | "lg";

const CPK_ICON_SPEC: Record<CyberIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.85 },
  sm: { px: 16, stroke: 1.75 },
  md: { px: 18, stroke: 1.75 },
  lg: { px: 22, stroke: 1.6 },
};

export function CyberIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: CyberIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = CPK_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Scanline Sweep Cyberdeck Loader (honors prefers-reduced-motion).
 */
export function CyberLoader({
  size = "sm",
  label,
  className = "",
}: {
  size?: "xs" | "sm" | "md";
  label?: string;
  className?: string;
}) {
  const trackCls = size === "xs" ? "h-2.5 w-8" : size === "md" ? "h-3.5 w-16" : "h-3 w-12";
  return (
    <span
      role="status"
      aria-live="polite"
      className={`cpk-mono inline-flex items-center gap-2 text-xs font-semibold text-[var(--cpk-cyan-text)] ${className}`}
    >
      <span
        style={{
          borderColor: "var(--cpk-cyan)",
          backgroundColor: "var(--cpk-bg-recessed)",
        }}
        className={`relative inline-block shrink-0 overflow-hidden border ${trackCls}`}
        aria-hidden="true"
      >
        <span
          style={{ backgroundColor: "var(--cpk-cyan)" }}
          className="cpk-scan-sweep absolute inset-y-0 left-0 w-1/2"
        />
      </span>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

/**
 * Industrial Serial Barcode Tag (e.g. V-2077 // BREACH).
 */
export function CyberBarcodeTag({
  code = "V-2077 // BREACH",
  compact = false,
  className = "",
}: {
  code?: string;
  compact?: boolean;
  className?: string;
}) {
  const bars = compact ? [2, 1, 3, 1, 2, 1, 3, 2] : [3, 1, 2, 1, 4, 1, 2, 3, 1, 2, 1, 3];
  return (
    <div
      style={{
        borderColor: "var(--cpk-rule-strong)",
        backgroundColor: "var(--cpk-bg-surface)",
      }}
      className={`cpk-chamfer-sm inline-flex items-center gap-2 border px-2.5 py-1 ${className}`}
    >
      <span className="inline-flex items-center gap-[1.5px]" aria-hidden="true">
        {bars.map((w, idx) => (
          <span
            key={idx}
            style={{
              width: `${w}px`,
              backgroundColor: idx % 3 === 0 ? "var(--cpk-crimson)" : "var(--cpk-ink)",
            }}
            className="block h-3"
          />
        ))}
      </span>
      <span className="cpk-mono text-[10px] font-bold tracking-[0.14em] uppercase text-[var(--cpk-ink)]">
        {code}
      </span>
    </div>
  );
}

/**
 * Clipped Micro-Tag Telemetry Badge.
 */
export function CyberBadge({
  children,
  tone = "yellow",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "yellow" | "crimson" | "cyan" | "emerald" | "neutral";
  className?: string;
}) {
  const styles: Record<typeof tone, React.CSSProperties> = {
    yellow: {
      borderColor: "var(--cpk-yellow-fill)",
      backgroundColor: "var(--cpk-yellow-soft)",
      color: "var(--cpk-yellow-text)",
    },
    crimson: {
      borderColor: "var(--cpk-crimson)",
      backgroundColor: "var(--cpk-crimson-soft)",
      color: "var(--cpk-crimson-text)",
    },
    cyan: {
      borderColor: "var(--cpk-cyan)",
      backgroundColor: "var(--cpk-cyan-soft)",
      color: "var(--cpk-cyan-text)",
    },
    emerald: {
      borderColor: "var(--cpk-emerald)",
      backgroundColor: "var(--cpk-emerald-soft)",
      color: "var(--cpk-emerald-text)",
    },
    neutral: {
      borderColor: "var(--cpk-rule-strong)",
      backgroundColor: "var(--cpk-bg-surface)",
      color: "var(--cpk-ink-secondary)",
    },
  };

  return (
    <span
      style={styles[tone]}
      className={`cpk-chamfer-sm cpk-mono inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[10px] font-bold tracking-[0.12em] uppercase whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Dual-Layer Pure-CSS 45-Degree Chamfered Frame with Mechanical Border & Serial Header.
 */
export function CyberChamferCard({
  title,
  serial,
  tone = "yellow",
  hazard = false,
  glitchOffset = false,
  children,
  className = "",
}: {
  title?: string;
  serial?: string;
  tone?: "yellow" | "crimson" | "cyan" | "neutral";
  hazard?: boolean;
  glitchOffset?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const borderFill: Record<typeof tone, string> = {
    yellow: "var(--cpk-yellow-fill)",
    crimson: "var(--cpk-crimson)",
    cyan: "var(--cpk-cyan)",
    neutral: "var(--cpk-rule-strong)",
  };

  return (
    <div className={`relative min-w-0 ${className}`}>
      {glitchOffset ? (
        <div
          aria-hidden="true"
          style={{
            backgroundColor: "var(--cpk-crimson)",
            transform: "translate(3px, 3px)",
          }}
          className="cpk-chamfer pointer-events-none absolute inset-0 opacity-65"
        />
      ) : null}

      <div
        style={{ backgroundColor: borderFill[tone] }}
        className="cpk-chamfer relative min-w-0 p-[1.5px]"
      >
        <div
          style={{ backgroundColor: "var(--cpk-bg-surface)" }}
          className="cpk-chamfer cpk-scanlines min-w-0 overflow-hidden"
        >
          {hazard ? (
            <div className="cpk-hazard-bar h-2 w-full opacity-90" aria-hidden="true" />
          ) : null}

          {title || serial ? (
            <div
              style={{ borderColor: "var(--cpk-rule)" }}
              className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2"
            >
              {title ? (
                <span className="cpk-display text-sm font-bold tracking-[0.08em] uppercase text-[var(--cpk-ink)]">
                  {title}
                </span>
              ) : (
                <span />
              )}
              {serial ? (
                <span className="cpk-mono text-[10px] font-bold tracking-[0.14em] uppercase text-[var(--cpk-cyan-text)]">
                  {serial}
                </span>
              ) : null}
            </div>
          ) : null}

          <div className="min-w-0 p-4 sm:p-5">{children}</div>
        </div>
      </div>
    </div>
  );
}

/**
 * Pure-SVG Kiroshi Optics Mk.3 Target Reticle with Zoom Readout & Threat Lock.
 */
export function CyberKiroshiReticle({
  targetLabel,
  classification,
  zoom = "3.2×",
  distance = "18.4m",
  threat = "crimson",
  weakpoint,
  className = "",
}: {
  targetLabel: string;
  classification: string;
  zoom?: string;
  distance?: string;
  threat?: "crimson" | "cyan" | "yellow";
  weakpoint?: string;
  className?: string;
}) {
  const accentColor =
    threat === "crimson"
      ? "var(--cpk-crimson)"
      : threat === "cyan"
        ? "var(--cpk-cyan)"
        : "var(--cpk-yellow-fill)";
  const accentText =
    threat === "crimson"
      ? "var(--cpk-crimson-text)"
      : threat === "cyan"
        ? "var(--cpk-cyan-text)"
        : "var(--cpk-yellow-text)";

  return (
    <div
      style={{
        borderColor: accentColor,
        backgroundColor: "var(--cpk-bg-recessed)",
      }}
      className={`cpk-reticle-grid cpk-chamfer-sm relative overflow-hidden border p-3.5 ${className}`}
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
        <span className="font-bold tracking-[0.14em] uppercase text-[var(--cpk-cyan-text)]">
          KIROSHI OPTICS MK.3 // LOCK
        </span>
        <span className="font-bold" style={{ color: accentText }}>
          ZOOM {zoom} · {distance}
        </span>
      </div>

      <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-12">
        <div className="flex justify-center sm:col-span-5">
          <svg viewBox="0 0 140 140" fill="none" className="h-32 w-32 shrink-0" aria-hidden="true">
            {/* Outer Optical Ring */}
            <circle
              cx="70"
              cy="70"
              r="58"
              stroke="var(--cpk-cyan)"
              strokeWidth="1.2"
              strokeDasharray="16 6 4 6"
              opacity="0.7"
            />
            {/* Inner Threat Lock Ring */}
            <circle
              cx="70"
              cy="70"
              r="38"
              stroke={accentColor}
              strokeWidth="1.8"
              strokeDasharray="24 10"
            />
            {/* Precision Crosshair Axes */}
            <line x1="70" y1="6" x2="70" y2="26" stroke={accentColor} strokeWidth="1.6" />
            <line x1="70" y1="114" x2="70" y2="134" stroke={accentColor} strokeWidth="1.6" />
            <line x1="6" y1="70" x2="26" y2="70" stroke="var(--cpk-cyan)" strokeWidth="1.6" />
            <line x1="114" y1="70" x2="134" y2="70" stroke="var(--cpk-cyan)" strokeWidth="1.6" />
            {/* Corner Optical Brackets */}
            <path d="M22 36 V22 H36" stroke="var(--cpk-yellow-text)" strokeWidth="1.5" />
            <path d="M118 36 V22 H104" stroke="var(--cpk-yellow-text)" strokeWidth="1.5" />
            <path d="M22 104 V118 H36" stroke="var(--cpk-yellow-text)" strokeWidth="1.5" />
            <path d="M118 104 V118 H104" stroke="var(--cpk-yellow-text)" strokeWidth="1.5" />
            {/* Center Diamond Lock */}
            <polygon
              points="70,56 84,70 70,84 56,70"
              stroke={accentColor}
              strokeWidth="1.5"
              fill="var(--cpk-bg-surface)"
              fillOpacity="0.45"
            />
            <circle cx="70" cy="70" r="3.5" fill={accentColor} />
          </svg>
        </div>

        <div className="min-w-0 space-y-2 sm:col-span-7">
          <div className="cpk-display text-lg font-bold tracking-[0.06em] uppercase text-[var(--cpk-ink)]">
            {targetLabel}
          </div>
          <div className="cpk-mono text-[11px] font-bold" style={{ color: accentText }}>
            {classification}
          </div>
          {weakpoint ? (
            <div
              style={{
                borderColor: "var(--cpk-rule)",
                backgroundColor: "var(--cpk-bg-surface)",
              }}
              className="cpk-mono border px-2.5 py-1.5 text-[11px] text-[var(--cpk-ink-secondary)]"
            >
              {weakpoint}
            </div>
          ) : null}
          <div className="flex items-center gap-2 pt-0.5 font-mono text-[10px] text-[var(--cpk-ink-muted)]">
            <span
              style={{ backgroundColor: accentColor }}
              className="cpk-cursor-blink inline-block h-2 w-2"
            />
            <span>NEURAL TRACKING ACTIVE</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Segmented Cyberdeck RAM Allocation Gauge.
 */
export function CyberRamMeter({
  used,
  max,
  label,
  sublabel,
  className = "",
}: {
  used: number;
  max: number;
  label: string;
  sublabel?: string;
  className?: string;
}) {
  const safeMax = Math.max(1, max);
  const clampedUsed = Math.max(0, Math.min(used, safeMax));
  const hotThreshold = Math.floor(safeMax * 0.75);

  return (
    <div
      style={{
        borderColor: "var(--cpk-rule-strong)",
        backgroundColor: "var(--cpk-bg-surface)",
      }}
      className={`border p-3.5 ${className}`}
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="cpk-mono font-bold uppercase text-[var(--cpk-ink)]">{label}</span>
        <span className="cpk-mono font-bold text-[var(--cpk-cyan-text)]">
          {sublabel ?? `${clampedUsed} / ${safeMax} RAM`}
        </span>
      </div>
      <div
        className="grid gap-1"
        style={{ gridTemplateColumns: `repeat(${Math.min(safeMax, 24)}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: Math.min(safeMax, 24) }).map((_, idx) => {
          const scaledUsed = Math.round((clampedUsed / safeMax) * Math.min(safeMax, 24));
          const filled = idx < scaledUsed;
          const isHot = idx >= Math.round((hotThreshold / safeMax) * Math.min(safeMax, 24));
          return (
            <span
              key={idx}
              style={{
                backgroundColor: filled
                  ? isHot
                    ? "var(--cpk-crimson)"
                    : "var(--cpk-cyan)"
                  : "var(--cpk-bg-recessed)",
                borderColor: filled ? "transparent" : "var(--cpk-rule)",
              }}
              className="h-3 border"
            />
          );
        })}
      </div>
    </div>
  );
}

/**
 * Ripperdoc Cyberware Integrity & Thermal Load Bar.
 */
export function CyberVitalsBar({
  label,
  value,
  unit = "%",
  tone = "cyan",
  detail,
}: {
  label: string;
  value: number;
  unit?: string;
  tone?: "cyan" | "yellow" | "crimson" | "emerald";
  detail?: string;
}) {
  const clamped = Math.max(0, Math.min(100, value));
  const fillMap = {
    cyan: "var(--cpk-cyan)",
    yellow: "var(--cpk-yellow-fill)",
    crimson: "var(--cpk-crimson)",
    emerald: "var(--cpk-emerald)",
  };
  const textMap = {
    cyan: "var(--cpk-cyan-text)",
    yellow: "var(--cpk-yellow-text)",
    crimson: "var(--cpk-crimson-text)",
    emerald: "var(--cpk-emerald-text)",
  };

  return (
    <div className="min-w-0 space-y-1">
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="cpk-mono font-bold uppercase text-[var(--cpk-ink)]">{label}</span>
        <span className="cpk-mono font-bold" style={{ color: textMap[tone] }}>
          {value}
          {unit}
        </span>
      </div>
      <div
        style={{
          borderColor: "var(--cpk-rule-strong)",
          backgroundColor: "var(--cpk-bg-recessed)",
        }}
        className="h-3.5 w-full overflow-hidden border p-[2px]"
      >
        <div
          style={{
            width: `${clamped}%`,
            backgroundColor: fillMap[tone],
            transition: "width var(--cpk-dur-reveal) var(--cpk-ease-glitch)",
          }}
          className="h-full"
        />
      </div>
      {detail ? <p className="cpk-mono text-[10px] text-[var(--cpk-ink-muted)]">{detail}</p> : null}
    </div>
  );
}

/**
 * 45-Degree Chamfered Netrunner Action Button with Serial Tag & Glitch Shear.
 */
export interface CyberButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "yellow" | "crimson" | "cyan" | "ghost";
  size?: "sm" | "md";
  tag?: string;
  loading?: boolean;
}

export function CyberButton({
  variant = "yellow",
  size = "md",
  tag,
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: CyberButtonProps) {
  const sizeCls = size === "sm" ? "h-9 px-3.5 text-xs" : "h-10 px-4 text-xs sm:text-[13px]";

  const toneStyles: Record<NonNullable<CyberButtonProps["variant"]>, React.CSSProperties> = {
    yellow: {
      backgroundColor: "var(--cpk-yellow-fill)",
      color: "var(--cpk-on-yellow)",
      borderColor: "var(--cpk-yellow-fill)",
    },
    crimson: {
      backgroundColor: "var(--cpk-crimson-fill)",
      color: "var(--cpk-on-crimson)",
      borderColor: "var(--cpk-crimson)",
    },
    cyan: {
      backgroundColor: "var(--cpk-cyan-fill)",
      color: "var(--cpk-on-cyan)",
      borderColor: "var(--cpk-cyan)",
    },
    ghost: {
      backgroundColor: "var(--cpk-bg-elevated)",
      color: "var(--cpk-ink)",
      borderColor: "var(--cpk-rule-strong)",
    },
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={toneStyles[variant]}
      className={[
        "cpk-chamfer-sm cpk-glitch-hover cpk-mono inline-flex cursor-pointer select-none items-center justify-center gap-2 border font-bold tracking-[0.08em] uppercase whitespace-nowrap",
        "hover:brightness-110",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cpk-cyan)]",
        "disabled:cursor-not-allowed disabled:opacity-40",
        sizeCls,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <CyberLoader size="xs" /> : null}
      {children}
      {tag ? <span className="text-[10px] opacity-75">{tag}</span> : null}
    </button>
  );
}

/**
 * Chamfered Cyberdeck Text Input with inline validation state.
 */
export interface CyberInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  mono?: boolean;
}

export function CyberInput({
  id,
  label,
  error,
  hint,
  mono = false,
  className = "",
  ...props
}: CyberInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0">
      {label ? (
        <label
          htmlFor={inputId}
          className="cpk-mono mb-1.5 block text-[10px] font-bold tracking-[0.14em] uppercase text-[var(--cpk-ink-muted)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        style={{
          borderColor: error ? "var(--cpk-crimson)" : "var(--cpk-rule-strong)",
          backgroundColor: "var(--cpk-bg-elevated)",
          color: "var(--cpk-ink)",
        }}
        className={[
          "h-10 w-full border px-3 text-sm placeholder:text-[var(--cpk-ink-muted)]",
          "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--cpk-cyan)]",
          "disabled:cursor-not-allowed disabled:opacity-40",
          mono ? "cpk-mono text-xs" : "",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="cpk-mono mt-1.5 inline-flex items-start gap-1.5 text-[11px] font-bold text-[var(--cpk-crimson-text)]"
        >
          <CyberIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="cpk-mono mt-1 text-[10px] text-[var(--cpk-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Chamfered Netrunner Sector Tabs.
 */
export function CyberTabs<T extends string>({
  options,
  value,
  onChange,
  className = "",
}: {
  options: { value: T; label: string; code?: string }[];
  value: T;
  onChange: (next: T) => void;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      style={{
        borderColor: "var(--cpk-rule-strong)",
        backgroundColor: "var(--cpk-bg-surface)",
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
              backgroundColor: active ? "var(--cpk-yellow-fill)" : "transparent",
              color: active ? "var(--cpk-on-yellow)" : "var(--cpk-ink-secondary)",
            }}
            className="cpk-chamfer-sm cpk-mono inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-[11px] font-bold tracking-[0.08em] uppercase whitespace-nowrap hover:text-[var(--cpk-ink)] focus-visible:outline-2 focus-visible:outline-[var(--cpk-cyan)]"
          >
            {opt.code ? <span className="opacity-75">{opt.code}</span> : null}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/**
 * Neural Link Hardware Breaker Switch.
 */
export function CyberToggle({
  checked,
  onChange,
  ariaLabel,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  ariaLabel: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={() => onChange(!checked)}
      style={{
        borderColor: checked ? "var(--cpk-cyan)" : "var(--cpk-rule-strong)",
        backgroundColor: checked ? "var(--cpk-cyan-soft)" : "var(--cpk-bg-elevated)",
      }}
      className="relative inline-flex h-6 w-12 shrink-0 cursor-pointer items-center border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cpk-cyan)]"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--cpk-cyan)" : "var(--cpk-ink-muted)",
          transform: checked ? "translateX(22px)" : "translateX(0px)",
          transition: "transform var(--cpk-dur-shear) var(--cpk-ease-glitch)",
        }}
        className="block h-4 w-4"
      />
    </button>
  );
}

/**
 * Interactive Playable Breach Protocol Hexadecimal Code Matrix.
 * Players alternate Row / Column selection to match daemon sequences inside the buffer.
 */
interface DaemonTarget {
  id: string;
  name: string;
  effect: { zh: string; en: string };
  seq: string[];
}

interface BreachPreset {
  id: "kabuki" | "militech" | "subice";
  label: { zh: string; en: string };
  bufferSize: number;
  hintPath: { row: number; col: number }[];
  grid: string[][];
  daemons: DaemonTarget[];
}

const BREACH_PRESETS: BreachPreset[] = [
  {
    id: "kabuki",
    label: { zh: "歌舞伎中继点", en: "KABUKI RELAY" },
    bufferSize: 4,
    hintPath: [
      { row: 0, col: 0 },
      { row: 1, col: 0 },
      { row: 1, col: 3 },
      { row: 3, col: 3 },
    ],
    grid: [
      ["BD", "1C", "E9", "55"],
      ["55", "BD", "7A", "E9"],
      ["E9", "55", "1C", "BD"],
      ["1C", "7A", "BD", "55"],
    ],
    daemons: [
      {
        id: "datamine",
        name: "DATAMINE_V1",
        effect: { zh: "提取 4,200 欧元资金", en: "Extract €$ 4,200 eddies" },
        seq: ["BD", "55"],
      },
      {
        id: "icepick",
        name: "ICEPICK_BYPASS",
        effect: { zh: "全部快速破解 RAM 消耗 -2", en: "Reduce all Quickhack RAM cost by 2" },
        seq: ["55", "E9", "55"],
      },
      {
        id: "optic-jam",
        name: "OPTICS_JAMMER",
        effect: { zh: "关闭区域监控探头 3 分钟", en: "Disable local security cameras for 3m" },
        seq: ["BD", "55", "E9"],
      },
    ],
  },
  {
    id: "militech",
    label: { zh: "无人机巡逻枢纽", en: "DRONE HUB" },
    bufferSize: 5,
    hintPath: [
      { row: 0, col: 1 },
      { row: 2, col: 1 },
      { row: 2, col: 2 },
      { row: 0, col: 2 },
    ],
    grid: [
      ["7A", "1C", "FF", "BD"],
      ["BD", "E9", "55", "1C"],
      ["55", "E9", "BD", "7A"],
      ["1C", "55", "7A", "FF"],
    ],
    daemons: [
      {
        id: "turret-friend",
        name: "IFF_SPOOF",
        effect: { zh: "改写炮塔敌我识别列表", en: "Switch turret IFF targets to friendly" },
        seq: ["1C", "E9"],
      },
      {
        id: "shard-decrypt",
        name: "SHARD_KEYGEN",
        effect: { zh: "解锁轨道无人机加密分片", en: "Decrypt Orbital Drone key shard" },
        seq: ["1C", "E9", "BD", "FF"],
      },
    ],
  },
  {
    id: "subice",
    label: { zh: "企业黑墙边缘", en: "CORPO SUB-ICE" },
    bufferSize: 5,
    hintPath: [
      { row: 0, col: 2 },
      { row: 1, col: 2 },
      { row: 1, col: 0 },
      { row: 3, col: 0 },
    ],
    grid: [
      ["55", "7A", "FF", "1C"],
      ["BD", "1C", "E9", "55"],
      ["7A", "FF", "55", "BD"],
      ["1C", "E9", "BD", "7A"],
    ],
    daemons: [
      {
        id: "trace-kill",
        name: "TRACE_PURGE",
        effect: { zh: "清空黑墙反向追踪进度", en: "Purge hostile netrunner traceback" },
        seq: ["FF", "E9", "BD"],
      },
      {
        id: "vault-root",
        name: "ROOT_ESCALATE",
        effect: { zh: "提升子网根访问权限", en: "Escalate subnet root clearance" },
        seq: ["E9", "BD", "1C"],
      },
    ],
  },
];

function containsSubsequence(buffer: string[], seq: string[]): boolean {
  if (buffer.length < seq.length) return false;
  for (let i = 0; i <= buffer.length - seq.length; i++) {
    let ok = true;
    for (let j = 0; j < seq.length; j++) {
      if (buffer[i + j] !== seq[j]) {
        ok = false;
        break;
      }
    }
    if (ok) return true;
  }
  return false;
}

export function CyberBreachMatrix({
  locale = "zh",
  compact = false,
  onBreachComplete,
}: {
  locale?: CyberLocale;
  compact?: boolean;
  onBreachComplete?: (uploaded: string[]) => void;
}) {
  const isZh = locale === "zh";
  const [presetId, setPresetId] = React.useState<BreachPreset["id"]>("kabuki");
  const [picks, setPicks] = React.useState<{ row: number; col: number; code: string }[]>([]);
  const [showHint, setShowHint] = React.useState(false);

  const preset = BREACH_PRESETS.find((p) => p.id === presetId) ?? BREACH_PRESETS[0];
  const maxBuffer = preset.bufferSize;

  const step = picks.length;
  const isRowTurn = step % 2 === 0;
  const activeAxisIndex = step === 0 ? 0 : isRowTurn ? picks[step - 1].row : picks[step - 1].col;

  const bufferCodes = picks.map((p) => p.code);
  const completedDaemons = preset.daemons
    .filter((d) => containsSubsequence(bufferCodes, d.seq))
    .map((d) => d.id);

  const nextHintCell = showHint && step < preset.hintPath.length ? preset.hintPath[step] : null;
  const tracePct = Math.min(100, step * 18 + (completedDaemons.length > 0 ? 0 : step * 4));

  const switchPreset = (nextId: BreachPreset["id"]) => {
    setPresetId(nextId);
    setPicks([]);
    setShowHint(false);
  };

  const handleCellClick = (row: number, col: number) => {
    if (picks.length >= maxBuffer) return;
    if (picks.some((p) => p.row === row && p.col === col)) return;
    const valid = isRowTurn ? row === activeAxisIndex : col === activeAxisIndex;
    if (!valid) return;

    const next = [...picks, { row, col, code: preset.grid[row][col] }];
    setPicks(next);

    const nextCodes = next.map((p) => p.code);
    const done = preset.daemons
      .filter((d) => containsSubsequence(nextCodes, d.seq))
      .map((d) => d.name);
    if (done.length > 0) {
      onBreachComplete?.(done);
    }
  };

  const reset = () => {
    setPicks([]);
    setShowHint(false);
  };

  return (
    <div className="min-w-0 space-y-4">
      {/* Node Preset Selector */}
      {!compact ? (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CyberTabs
            value={presetId}
            onChange={switchPreset}
            options={BREACH_PRESETS.map((p, i) => ({
              value: p.id,
              code: `0${i + 1}`,
              label: isZh ? p.label.zh : p.label.en,
            }))}
          />
          <span className="cpk-mono text-[10px] font-bold text-[var(--cpk-crimson-text)]">
            {isZh ? `追踪风险 ${tracePct}%` : `ICE TRACE ${tracePct}%`}
          </span>
        </div>
      ) : null}

      {/* Buffer Slots Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="cpk-mono text-[10px] font-bold tracking-[0.12em] uppercase text-[var(--cpk-ink-muted)]">
            {isZh ? "缓冲区" : "BUFFER"}
          </span>
          {Array.from({ length: maxBuffer }).map((_, idx) => {
            const val = bufferCodes[idx];
            return (
              <span
                key={idx}
                style={{
                  borderColor: val ? "var(--cpk-yellow-fill)" : "var(--cpk-rule-strong)",
                  backgroundColor: val ? "var(--cpk-yellow-fill)" : "var(--cpk-bg-elevated)",
                  color: val ? "var(--cpk-on-yellow)" : "var(--cpk-ink-muted)",
                }}
                className="cpk-mono flex h-7 w-9 items-center justify-center border text-xs font-extrabold"
              >
                {val ?? "--"}
              </span>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <CyberButton size="sm" variant="cyan" onClick={() => setShowHint((h) => !h)}>
            <CyberIcon icon={Eye} size="xs" />
            <span>
              {isZh ? (showHint ? "隐藏路线" : "义眼提示") : showHint ? "HIDE" : "OPTIC HINT"}
            </span>
          </CyberButton>
          <CyberButton size="sm" variant="ghost" onClick={reset}>
            <CyberIcon icon={RotateCcw} size="xs" />
            <span>{isZh ? "重置" : "RESET"}</span>
          </CyberButton>
        </div>
      </div>

      {/* 4x4 Interactive Hex Matrix + Target Daemons */}
      <div className={`grid grid-cols-1 gap-4 ${compact ? "" : "md:grid-cols-12"}`}>
        <div
          style={{
            borderColor: "var(--cpk-rule-strong)",
            backgroundColor: "var(--cpk-bg-recessed)",
          }}
          className={`min-w-0 border p-3 ${compact ? "" : "md:col-span-6"}`}
        >
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="cpk-mono text-[10px] font-bold uppercase text-[var(--cpk-cyan-text)]">
              {picks.length >= maxBuffer
                ? isZh
                  ? "缓冲区已满 · 请重置"
                  : "BUFFER FULL · RESET"
                : isRowTurn
                  ? isZh
                    ? `选择第 ${activeAxisIndex + 1} 行十六进制码`
                    : `SELECT FROM ROW 0${activeAxisIndex + 1}`
                  : isZh
                    ? `选择第 ${activeAxisIndex + 1} 列十六进制码`
                    : `SELECT FROM COL 0${activeAxisIndex + 1}`}
            </span>
            <span className="cpk-mono text-[10px] text-[var(--cpk-ink-muted)]">
              {picks.length}/{maxBuffer}
            </span>
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            {preset.grid.map((rowArr, rIdx) =>
              rowArr.map((code, cIdx) => {
                const picked = picks.some((p) => p.row === rIdx && p.col === cIdx);
                const selectable =
                  picks.length < maxBuffer &&
                  !picked &&
                  (isRowTurn ? rIdx === activeAxisIndex : cIdx === activeAxisIndex);
                const isHinted =
                  selectable &&
                  nextHintCell !== null &&
                  nextHintCell.row === rIdx &&
                  nextHintCell.col === cIdx;

                return (
                  <button
                    key={`${preset.id}-${rIdx}-${cIdx}`}
                    type="button"
                    disabled={!selectable}
                    onClick={() => handleCellClick(rIdx, cIdx)}
                    style={{
                      borderColor: picked
                        ? "var(--cpk-crimson)"
                        : isHinted
                          ? "var(--cpk-yellow-fill)"
                          : selectable
                            ? "var(--cpk-cyan)"
                            : "var(--cpk-rule)",
                      backgroundColor: picked
                        ? "var(--cpk-crimson-soft)"
                        : isHinted
                          ? "var(--cpk-yellow-fill)"
                          : selectable
                            ? "var(--cpk-cyan-soft)"
                            : "var(--cpk-bg-surface)",
                      color: picked
                        ? "var(--cpk-crimson-text)"
                        : isHinted
                          ? "var(--cpk-on-yellow)"
                          : selectable
                            ? "var(--cpk-ink)"
                            : "var(--cpk-ink-muted)",
                    }}
                    className={[
                      "cpk-mono flex h-10 items-center justify-center border text-sm font-bold",
                      "focus-visible:outline-2 focus-visible:outline-[var(--cpk-cyan)]",
                      selectable
                        ? "cursor-pointer hover:bg-[var(--cpk-yellow-fill)] hover:text-[var(--cpk-on-yellow)]"
                        : "cursor-not-allowed opacity-60",
                    ].join(" ")}
                  >
                    {picked ? "[]" : code}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Daemon Sequences List */}
        <div className={`min-w-0 space-y-2.5 ${compact ? "" : "md:col-span-6"}`}>
          {preset.daemons.map((daemon) => {
            const uploaded = completedDaemons.includes(daemon.id);
            return (
              <div
                key={daemon.id}
                style={{
                  borderColor: uploaded ? "var(--cpk-cyan)" : "var(--cpk-rule)",
                  backgroundColor: uploaded ? "var(--cpk-cyan-soft)" : "var(--cpk-bg-elevated)",
                }}
                className="min-w-0 border p-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    {daemon.seq.map((s, idx) => (
                      <span
                        key={`${daemon.id}-${idx}`}
                        style={{
                          backgroundColor: uploaded
                            ? "var(--cpk-cyan-fill)"
                            : "var(--cpk-bg-surface)",
                          color: uploaded ? "var(--cpk-on-cyan)" : "var(--cpk-ink)",
                          borderColor: "var(--cpk-rule-strong)",
                        }}
                        className="cpk-mono border px-1.5 py-0.5 text-[11px] font-bold"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <CyberBadge tone={uploaded ? "cyan" : "neutral"}>
                    {uploaded ? (
                      <>
                        <CyberIcon icon={CheckCircle2} size="xs" />
                        <span>{isZh ? "已上传" : "UPLOADED"}</span>
                      </>
                    ) : (
                      <span>{daemon.name}</span>
                    )}
                  </CyberBadge>
                </div>
                <p className="mt-1.5 text-xs text-[var(--cpk-ink-secondary)]">
                  {isZh ? daemon.effect.zh : daemon.effect.en}
                </p>
              </div>
            );
          })}
          <p className="cpk-mono text-[10px] text-[var(--cpk-ink-muted)]">
            {isZh
              ? "提示：行列交替点击高亮十六进制格，或点击「义眼提示」标出推荐破译链路。"
              : "TIP: Alternate row/column locks to match sequences, or toggle OPTIC HINT for the optimal path."}
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive Cyberdeck Components Showcase for Cyberpunk 2077 Acid (TN-THEME-040).
 */
export function CyberpunkPrimitivesDemo({ locale = "zh" }: { locale?: CyberLocale } = {}) {
  const isZh = locale === "zh";
  const [sector, setSector] = React.useState<"breach" | "controls" | "motion">("breach");
  const [scanlinesOn, setScanlinesOn] = React.useState(true);
  const [slowFactor, setSlowFactor] = React.useState<1 | 2>(1);
  const [motionOpen, setMotionOpen] = React.useState(true);
  const [motionRun, setMotionRun] = React.useState(0);
  const [deckEvent, setDeckEvent] = React.useState<string>(
    isZh ? "接入仓就绪 · 等待指令触发" : "DECK STANDBY · AWAITING COMMAND"
  );
  const [demoRam, setDemoRam] = React.useState(14);

  const SWATCHES = [
    {
      token: "--cpk-yellow-fill",
      label: isZh ? "赛博电光黄 / 警示黑" : "Cyber Yellow / Stencil Ink",
      hex: "#FCEE0A / #0A0A0F",
      note: isZh ? "核心信号填充与主动作键" : "Signature Acid Signal",
    },
    {
      token: "--cpk-crimson",
      label: isZh ? "霓虹绯红 ICE 告警" : "Neon Crimson ICE",
      hex: "#FF003C / #D90033",
      note: isZh ? "错位阴影、热载警报与威胁" : "Glitch Offset & Alert",
    },
    {
      token: "--cpk-cyan",
      label: isZh ? "黑客电光青" : "Netrunner Cyan",
      hex: "#00F0FF / #007D8C",
      note: isZh ? "入侵矩阵轴线与扫描焦点" : "Breach Axis & Optics",
    },
    {
      token: "--cpk-bg",
      label: isZh ? "暗夜沥青 / 警示海报黄" : "Nocturne Asphalt / Hazard Yellow",
      hex: "#09090E / #FCEE0A",
      note: isZh ? "高反差夜网与海报基底" : "Night Deck / Poster Canvas",
    },
    {
      token: "--cpk-bg-surface",
      label: isZh ? "接入仓黑曜 / 海报米白" : "Cyberdeck / Poster Ivory",
      hex: "#13131D / #FFFDF0",
      note: isZh ? "切角卡片与任务台面" : "Chamfer Panel Surface",
    },
    {
      token: "--cpk-emerald",
      label: isZh ? "义体翡翠稳定态" : "Cyberware Emerald",
      hex: "#22E58A / #0A7A4B",
      note: isZh ? "神经链路稳定与诊断通过" : "Neural Link Nominal",
    },
  ];

  const MOTION_TRACKS = [
    {
      id: "shear",
      code: "90ms",
      label: isZh ? "故障切片悬停瞬移" : "Glitch-Slice Hover Shear",
      spec: "90ms · --cpk-dur-shear · steps(2, end) / cubic-bezier(0.16, 1, 0.3, 1)",
      durationMs: 90 * slowFactor,
      accent: "var(--cpk-crimson)",
    },
    {
      id: "lock",
      code: "160ms",
      label: isZh ? "十六进制矩阵行列锁定" : "Hex Matrix Axis Lock",
      spec: "160ms · --cpk-dur-lock · crisp target acquisition",
      durationMs: 160 * slowFactor,
      accent: "var(--cpk-cyan)",
    },
    {
      id: "reveal",
      code: "280ms",
      label: isZh ? "切角终端面板展开" : "Chamfer Deck Panel Settle",
      spec: "280ms · --cpk-dur-reveal · zero elastic bounce",
      durationMs: 280 * slowFactor,
      accent: "var(--cpk-yellow-fill)",
    },
  ];

  return (
    <div
      className={`cpk-root min-h-full w-full overflow-x-hidden ${scanlinesOn ? "cpk-scanlines" : ""}`}
    >
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-12">
        {/* Header */}
        <header className="mb-10">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <CyberBadge tone="yellow">
                <CyberMark className="h-3.5 w-3.5" />
                <span>KIROSHI // MK.3</span>
              </CyberBadge>
              <CyberBadge tone="crimson">
                <CyberIcon icon={ShieldAlert} size="xs" />
                <span>NIGHTNET // KIRA</span>
              </CyberBadge>
            </div>
            <CyberBarcodeTag code="V-2077 // BREACH" />
          </div>

          <div
            style={{ borderColor: "var(--cpk-rule-strong)" }}
            className="grid grid-cols-1 gap-5 border-t-2 border-b-2 py-6 md:grid-cols-12 md:items-end"
          >
            <div className="min-w-0 md:col-span-8">
              <p className="cpk-mono mb-1.5 text-[11px] font-bold tracking-[0.16em] uppercase text-[var(--cpk-cyan-text)]">
                {isZh ? "夜网接入仓 · 光学组件套件" : "NIGHTNET // KIRA · CYBERDECK KIT"}
              </p>
              <h1 className="cpk-display text-[clamp(2rem,4.8vw,3.4rem)] leading-[1.02] font-bold uppercase text-[var(--cpk-ink)]">
                {isZh ? "赛博霓虹切角 · 光学与终端控件" : "Cyberpunk Acid — Kiroshi HUD Kit"}
              </h1>
            </div>
            <div className="min-w-0 md:col-span-4 md:text-right">
              <div className="inline-flex items-center gap-2">
                <span className="cpk-mono text-[10px] font-bold uppercase text-[var(--cpk-ink-muted)]">
                  {isZh ? "扫描线滤镜" : "CRT SCANLINES"}
                </span>
                <CyberToggle
                  checked={scanlinesOn}
                  onChange={setScanlinesOn}
                  ariaLabel={isZh ? "切换扫描线纹理" : "Toggle scanline texture"}
                />
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--cpk-ink-muted)]">
                {isZh
                  ? "45° 机械切角、Kiroshi 义眼瞄准镜、电光黄/黑客青/绯红信号与可玩入侵矩阵。"
                  : "45-degree chamfer geometry, Kiroshi optics reticle, acid triad signals, and playable Breach Protocol matrix."}
              </p>
            </div>
          </div>
        </header>

        {/* SECTION 01: Interactive Breach Protocol Matrix & Deck Controls */}
        <section className="mb-12">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <span className="cpk-mono text-[11px] font-bold tracking-[0.14em] uppercase text-[var(--cpk-cyan-text)]">
                {isZh ? "01 · 入侵协议与接入仓交互控件" : "01 · BREACH MATRIX & DECK CONTROLS"}
              </span>
              <h2 className="cpk-display mt-1 text-2xl font-bold uppercase sm:text-3xl">
                {isZh
                  ? "实时破译十六进制矩阵与机械触发器"
                  : "Playable Hex Breach Matrix & Triggers"}
              </h2>
            </div>

            <CyberTabs
              value={sector}
              onChange={setSector}
              options={[
                { value: "breach", code: "01", label: isZh ? "入侵矩阵" : "BREACH" },
                { value: "controls", code: "02", label: isZh ? "交互控件" : "CONTROLS" },
                { value: "motion", code: "03", label: isZh ? "动效频谱" : "MOTION" },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <CyberChamferCard
              title={isZh ? "入侵协议 // 4×4 十六进制矩阵" : "BREACH PROTOCOL // 4×4 HEX MATRIX"}
              serial={sector === "breach" ? "ACTIVE · MULTI-NODE" : "MULTI-NODE"}
              tone={sector === "breach" ? "yellow" : "neutral"}
              hazard
              glitchOffset={sector === "breach"}
              className="lg:col-span-7"
            >
              <CyberBreachMatrix
                locale={locale}
                onBreachComplete={(list) =>
                  setDeckEvent(
                    isZh
                      ? `守护进程上传成功：${list.join(" + ")}`
                      : `DAEMONS UPLOADED: ${list.join(" + ")}`
                  )
                }
              />
            </CyberChamferCard>

            <CyberChamferCard
              title={isZh ? "接入仓机械控件与状态反馈" : "CYBERDECK TRIGGERS & FEEDBACK"}
              serial={sector === "controls" ? "ACTIVE · LIVE BUS" : "LIVE BUS"}
              tone={sector === "controls" ? "yellow" : "cyan"}
              glitchOffset={sector === "controls"}
              className="lg:col-span-5"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <CyberButton
                    variant="yellow"
                    tag="_01"
                    onClick={() => {
                      setDemoRam((r) => Math.min(24, r + 4));
                      setDeckEvent(
                        isZh
                          ? "已注入快速破解木马（+4 RAM 占用）"
                          : "QUICKHACK PAYLOAD INJECTED (+4 RAM)"
                      );
                    }}
                  >
                    <CyberIcon icon={Zap} size="xs" />
                    <span>{isZh ? "注入木马" : "UPLOAD"}</span>
                  </CyberButton>
                  <CyberButton
                    variant="crimson"
                    tag="ICE"
                    onClick={() => {
                      setDemoRam(22);
                      setDeckEvent(
                        isZh
                          ? "警告：触发义体过热脉冲，热载逼近上限"
                          : "ALERT: THERMAL OVERHEAT SURGE TRIGGERED"
                      );
                    }}
                  >
                    <CyberIcon icon={ShieldAlert} size="xs" />
                    <span>{isZh ? "熔断回路" : "OVERHEAT"}</span>
                  </CyberButton>
                  <CyberButton
                    variant="cyan"
                    tag="RAM"
                    onClick={() => {
                      setDemoRam(10);
                      setDeckEvent(
                        isZh
                          ? "子网 PING 完成：定位 6 个连线安保摄像头"
                          : "SUBNET PING OK: 6 LINKED CAMERAS TAGGED"
                      );
                    }}
                  >
                    <CyberIcon icon={Scan} size="xs" />
                    <span>{isZh ? "扫描节点" : "PING"}</span>
                  </CyberButton>
                  <CyberButton
                    variant="ghost"
                    onClick={() => {
                      setDemoRam(6);
                      setDeckEvent(
                        isZh
                          ? "链路已安全重置，释放闲置 RAM 槽位"
                          : "LINK ABORTED · IDLE RAM RECLAIMED"
                      );
                    }}
                  >
                    <span>{isZh ? "重置总线" : "FLUSH"}</span>
                  </CyberButton>
                  <CyberButton variant="yellow" loading>
                    <span>{isZh ? "破译中" : "DECRYPT"}</span>
                  </CyberButton>
                  <CyberButton variant="ghost" disabled>
                    <CyberIcon icon={Lock} size="xs" />
                    <span>{isZh ? "黑墙锁定" : "LOCKED"}</span>
                  </CyberButton>
                </div>

                <div
                  style={{
                    borderColor: "var(--cpk-cyan)",
                    backgroundColor: "var(--cpk-cyan-soft)",
                  }}
                  className="cpk-mono flex items-center gap-2 border px-3 py-2 text-[11px] font-bold text-[var(--cpk-cyan-text)]"
                >
                  <CyberIcon icon={Sparkles} size="xs" />
                  <span>{deckEvent}</span>
                </div>

                <CyberRamMeter
                  used={demoRam}
                  max={24}
                  label={isZh ? "实时 RAM 槽位" : "LIVE DECK RAM"}
                />

                <div style={{ borderColor: "var(--cpk-rule)" }} className="space-y-3 border-t pt-3">
                  <CyberLoader
                    size="sm"
                    label={isZh ? "正在穿透黑墙防火墙 ICE-9..." : "BYPASSING BLACKWALL ICE-9..."}
                  />
                  <CyberInput
                    label={isZh ? "神经芯片校验槽" : "NEURAL SHARD SLOT"}
                    value="INVALID-00"
                    readOnly
                    mono
                    error={
                      isZh
                        ? "芯片签名校验失败：必须以 KIRA- 开头并附带 4 位十六进制码。"
                        : "SHARD MISMATCH: ID must start with KIRA- followed by 4 hex digits."
                    }
                  />
                </div>
              </div>
            </CyberChamferCard>
          </div>
        </section>

        {/* SECTION 02: Kiroshi Optics Reticle & Cyberware Vitals */}
        <section style={{ borderColor: "var(--cpk-rule)" }} className="mb-12 border-t pt-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <CyberChamferCard
              title={isZh ? "02 · KIROSHI 义眼扫描瞄准镜" : "02 · KIROSHI OPTICS RETICLE"}
              serial="OPTIC MK.3"
              tone="cyan"
              className="lg:col-span-7"
            >
              <CyberKiroshiReticle
                targetLabel={isZh ? "军用级自动机枪塔 MK.IV" : "MILITECH AUTO-TURRET MK.IV"}
                classification={
                  isZh ? "高危安保节点 · ICE-04 防护" : "HOSTILE SECURITY NODE · ICE-04"
                }
                zoom="3.2×"
                distance="14.6m"
                threat="crimson"
                weakpoint={
                  isZh
                    ? "弱点：侧翼电源耦合器 · 易受「义体短路」攻击"
                    : "WEAKPOINT: FLANK POWER COUPLER · VULNERABLE TO SHORT CIRCUIT"
                }
              />
            </CyberChamferCard>

            <CyberChamferCard
              title={isZh ? "03 · 义体神经总线诊断条" : "03 · CYBERWARE VITALS METER"}
              serial="RIPPERDOC"
              tone="yellow"
              className="lg:col-span-5"
            >
              <div className="space-y-3.5">
                <CyberVitalsBar
                  label={isZh ? "Kiroshi 义眼光学同步" : "KIROSHI OPTICS SYNC"}
                  value={96}
                  tone="emerald"
                  detail={isZh ? "固件 v4.8 · 零色差漂移" : "FIRMWARE v4.8 · ZERO DRIFT"}
                />
                <CyberVitalsBar
                  label={isZh ? "前额叶 RAM 缓存负载" : "FRONTAL CORTEX RAM LOAD"}
                  value={68}
                  tone="cyan"
                  detail={isZh ? "Tetratronic Rippler Mk.4 · 正常" : "TETRATRONIC MK.4 · NOMINAL"}
                />
                <CyberVitalsBar
                  label={isZh ? "神经总线热载警报" : "NEURAL BUS THERMAL"}
                  value={84}
                  tone="crimson"
                  detail={isZh ? "建议执行液冷脉冲降温" : "RECOMMEND LIQUID COOLING FLUSH"}
                />
              </div>
            </CyberChamferCard>
          </div>
        </section>

        {/* SECTION 03: Acid Palette Swatches */}
        <section style={{ borderColor: "var(--cpk-rule)" }} className="mb-12 border-t pt-10">
          <div className="mb-5">
            <span className="cpk-mono text-[11px] font-bold tracking-[0.14em] uppercase text-[var(--cpk-cyan-text)]">
              {isZh ? "04 · 霓虹酸色调色板" : "04 · ACID SIGNAL PALETTE"}
            </span>
            <h2 className="cpk-display mt-1 text-2xl font-bold uppercase sm:text-3xl">
              {isZh
                ? "暗夜黑客终端 × 高电压警示海报黄"
                : "Nocturne Asphalt × High-Voltage Hazard Yellow"}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {SWATCHES.map((sw) => (
              <div
                key={sw.token}
                style={{
                  borderColor: "var(--cpk-rule-strong)",
                  backgroundColor: "var(--cpk-bg-surface)",
                }}
                className="cpk-chamfer-sm flex min-w-0 items-center gap-3.5 border p-4"
              >
                <span
                  style={{
                    backgroundColor: `var(${sw.token})`,
                    borderColor: "var(--cpk-rule-strong)",
                  }}
                  className="h-11 w-11 shrink-0 border"
                />
                <div className="min-w-0">
                  <div className="text-sm font-bold text-[var(--cpk-ink)]">{sw.label}</div>
                  <div className="cpk-mono text-[11px] font-bold text-[var(--cpk-cyan-text)]">
                    {sw.hex}
                  </div>
                  <div className="text-xs text-[var(--cpk-ink-muted)]">{sw.note}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 04: Hardware Icon Matrix & Glitch Motion Lab */}
        <section style={{ borderColor: "var(--cpk-rule)" }} className="border-t pt-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <CyberChamferCard
              title={isZh ? "05 · 1.75PX 义体光学图标" : "05 · 1.75PX OPTICS ICON MATRIX"}
              serial="STROKE 1.75PX"
              tone="neutral"
              className="lg:col-span-6"
            >
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                {[
                  { icon: Terminal, label: "DECK" },
                  { icon: Cpu, label: "SHARD" },
                  { icon: Crosshair, label: "OPTICS" },
                  { icon: ShieldAlert, label: "ICE" },
                  { icon: Zap, label: "SHOCK" },
                  { icon: Radio, label: "HOLO" },
                  { icon: Wifi, label: "NET" },
                  { icon: Activity, label: "PULSE" },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{
                      borderColor: "var(--cpk-rule)",
                      backgroundColor: "var(--cpk-bg-elevated)",
                    }}
                    className="flex min-w-0 flex-col items-center justify-center gap-1.5 border py-3"
                  >
                    <CyberIcon
                      icon={item.icon}
                      size="md"
                      className="text-[var(--cpk-yellow-text)]"
                    />
                    <span className="cpk-mono text-[10px] font-bold text-[var(--cpk-ink-muted)]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </CyberChamferCard>

            <CyberChamferCard
              title={isZh ? "06 · 故障剪切与扫描动效" : "06 · GLITCH SHEAR & SCAN MOTION"}
              serial="ZERO BOUNCE"
              tone="crimson"
              className="lg:col-span-6"
            >
              <div className="mb-4 flex flex-wrap items-center justify-end gap-2">
                <CyberButton
                  size="sm"
                  variant="ghost"
                  onClick={() => setSlowFactor((f) => (f === 1 ? 2 : 1))}
                >
                  <CyberIcon icon={Sliders} size="xs" />
                  <span>{slowFactor === 2 ? "2× SLOW" : "1× REAL"}</span>
                </CyberButton>
                <CyberButton
                  size="sm"
                  variant="crimson"
                  onClick={() => {
                    setMotionOpen((v) => !v);
                    setMotionRun((r) => r + 1);
                  }}
                >
                  <CyberIcon icon={motionOpen ? RotateCcw : Play} size="xs" />
                  <span>{isZh ? "触发信号" : "TRIGGER"}</span>
                </CyberButton>
              </div>

              <div className="space-y-3.5">
                {MOTION_TRACKS.map((track) => (
                  <div key={`${track.id}-${motionRun}`} className="min-w-0">
                    <div className="mb-1 flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-[var(--cpk-ink)]">{track.label}</span>
                      <span className="cpk-mono font-bold text-[var(--cpk-cyan-text)]">
                        {track.code}
                      </span>
                    </div>
                    <div
                      style={{
                        borderColor: "var(--cpk-rule-strong)",
                        backgroundColor: "var(--cpk-bg-recessed)",
                      }}
                      className="h-5 w-full overflow-hidden border p-[2px]"
                    >
                      <div
                        style={{
                          backgroundColor: track.accent,
                          width: motionOpen ? "86%" : "10%",
                          transitionProperty: "width",
                          transitionDuration: `${track.durationMs}ms`,
                          transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
                        }}
                        className="h-full"
                      />
                    </div>
                    <div className="cpk-mono mt-0.5 text-[10px] text-[var(--cpk-ink-muted)]">
                      {track.spec}
                    </div>
                  </div>
                ))}
              </div>
            </CyberChamferCard>
          </div>
        </section>
      </div>
    </div>
  );
}

export default CyberpunkPrimitivesDemo;
