import {
  AlertCircle,
  Aperture,
  Camera,
  Clock,
  Contrast,
  Eye,
  Film,
  Flame,
  Focus,
  Grid2x2,
  Layers,
  Play,
  RotateCcw,
  Scan,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Timer,
} from "lucide-react";
import * as React from "react";

type FilmLocale = "zh" | "en";

/**
 * Clean-room 6-blade mechanical iris diaphragm emblem (zero proprietary camera logos).
 */
export function FilmApertureMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="16" cy="16" r="10.5" stroke="var(--flm-amber)" strokeWidth="0.9" opacity="0.85" />
      <path d="M16 5.5L22.5 14" stroke="currentColor" strokeWidth="1.2" />
      <path d="M25.1 10.8L19.6 20.4" stroke="currentColor" strokeWidth="1.2" />
      <path d="M25.1 21.2L13.5 21.2" stroke="currentColor" strokeWidth="1.2" />
      <path d="M16 26.5L9.5 18" stroke="currentColor" strokeWidth="1.2" />
      <path d="M6.9 21.2L12.4 11.6" stroke="currentColor" strokeWidth="1.2" />
      <path d="M6.9 10.8L18.5 10.8" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="16" cy="16" r="2.2" fill="var(--flm-amber)" />
    </svg>
  );
}

/**
 * Calibrated 1.6px Machined Lens-Barrel Icon wrapper over lucide-react.
 */
export type FilmIconSize = "xs" | "sm" | "md" | "lg";

const FLM_ICON_SPEC: Record<FilmIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.7 },
  sm: { px: 16, stroke: 1.6 },
  md: { px: 18, stroke: 1.6 },
  lg: { px: 22, stroke: 1.5 },
};

export function FilmIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: FilmIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = FLM_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Iconic Quartz Camera-Back LCD Amber Date-Stamp ('26 11 22).
 */
export function FilmDateStamp({
  date = "'26 11 22",
  onDarkPlate = false,
  className = "",
}: {
  date?: string;
  onDarkPlate?: boolean;
  className?: string;
}) {
  return (
    <span
      style={{
        color: onDarkPlate ? "var(--flm-amber)" : "var(--flm-amber-text)",
        textShadow: onDarkPlate ? "0 0 8px rgba(255, 107, 43, 0.72)" : "var(--flm-amber-glow)",
      }}
      className={`flm-mono inline-block text-xs font-semibold tracking-[0.16em] uppercase ${className}`}
    >
      {date}
    </span>
  );
}

/**
 * Mechanical Film-Spool Loading Indicator (honors prefers-reduced-motion).
 */
export function FilmLoader({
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
      className={`flm-mono inline-flex items-center gap-2 text-xs text-[var(--flm-amber-text)] ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`flm-spool-spin shrink-0 ${dim}`}
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeOpacity="0.25"
          strokeWidth="2.2"
        />
        <path
          d="M12 3a9 9 0 0 1 8.485 6"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="square"
        />
        <circle cx="12" cy="12" r="2.2" fill="currentColor" />
      </svg>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

/**
 * Darkroom Form Input with accessible error state (aria-invalid & role="alert").
 */
export interface FilmInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  mono?: boolean;
}

export function FilmInput({
  id,
  label,
  error,
  hint,
  mono = false,
  className = "",
  ...props
}: FilmInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0">
      {label ? (
        <label
          htmlFor={inputId}
          className="flm-mono mb-1.5 block text-[10px] tracking-[0.1em] uppercase text-[var(--flm-ink-muted)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        style={{
          borderColor: error ? "var(--flm-grease)" : "var(--flm-rule-strong)",
          backgroundColor: "var(--flm-bg)",
          color: "var(--flm-ink)",
          borderRadius: "var(--flm-radius-sharp)",
        }}
        className={[
          "flm-transition h-10 w-full border px-3 text-sm placeholder:text-[var(--flm-ink-muted)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--flm-amber)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          mono ? "flm-mono text-xs" : "",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 inline-flex items-start gap-1.5 text-xs font-medium text-[var(--flm-grease-text)]"
        >
          <FilmIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-1 text-[11px] text-[var(--flm-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Pure-CSS 35mm Film Sprocket Perforation Strip container with top & bottom
 * notched rails and authentic edge rebate markings (24A · 25A · 26A · ISO 400).
 */
export function FilmSprocketStrip({
  stockLabel = "SILVER-400 · ISO 400",
  rebateCodes = ["24A", "25A", "26A", "27A"],
  children,
  className = "",
}: {
  stockLabel?: string;
  rebateCodes?: string[];
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--flm-bg-strip)",
        borderColor: "var(--flm-rule-strong)",
        borderRadius: "var(--flm-radius-frame)",
      }}
      className={`w-full overflow-hidden border ${className}`}
    >
      {/* Top Sprocket Perforations */}
      <div className="flm-sprocket-rail" aria-hidden="true" />

      {/* Top Celluloid Edge Rebate Strip */}
      <div
        style={{ color: "var(--flm-rebate-ink)" }}
        className="flm-mono flex flex-wrap items-center justify-between gap-2 px-3 py-1 text-[10px] tracking-[0.14em] uppercase"
      >
        <span className="truncate">▶ {stockLabel}</span>
        <div className="flex flex-wrap items-center gap-3">
          {rebateCodes.map((code) => (
            <span key={code}>▲ {code}</span>
          ))}
        </div>
      </div>

      {/* Filmstrip Frame Viewport */}
      <div className="px-3 py-2">{children}</div>

      {/* Bottom Celluloid Edge Rebate Strip */}
      <div
        style={{ color: "var(--flm-rebate-ink)" }}
        className="flm-mono flex flex-wrap items-center justify-between gap-2 px-3 py-1 text-[10px] tracking-[0.14em] uppercase opacity-90"
      >
        <span>DX 35MM SAFETY FILM · 36 EXP</span>
        <div className="flex flex-wrap items-center gap-3">
          {rebateCodes.map((code) => (
            <span key={`b-${code}`}>{code}</span>
          ))}
        </div>
      </div>

      {/* Bottom Sprocket Perforations */}
      <div className="flm-sprocket-rail" aria-hidden="true" />
    </div>
  );
}

/**
 * Mechanical Camera / Darkroom Action Button (strictly inline-flex items-center gap-1.5).
 */
export interface FilmButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "amber" | "grease" | "solid" | "outline" | "plate";
  size?: "sm" | "md";
  loading?: boolean;
}

export function FilmButton({
  variant = "amber",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: FilmButtonProps) {
  const sizeClass =
    size === "sm" ? "h-9 px-3 text-xs tracking-[0.04em]" : "h-10 px-4 text-xs tracking-[0.05em]";

  const variantClass: Record<NonNullable<FilmButtonProps["variant"]>, string> = {
    amber:
      "border border-[var(--flm-amber-fill)] bg-[var(--flm-amber-fill)] text-[var(--flm-on-amber)] hover:opacity-90",
    grease:
      "border border-[var(--flm-grease-fill)] bg-[var(--flm-grease-fill)] text-[var(--flm-on-grease)] hover:opacity-90",
    solid:
      "border border-[var(--flm-ink)] bg-[var(--flm-ink)] text-[var(--flm-bg)] hover:opacity-88",
    outline:
      "border border-[var(--flm-rule-strong)] bg-transparent text-[var(--flm-ink)] hover:border-[var(--flm-amber)] hover:text-[var(--flm-amber-text)]",
    plate:
      "border border-[var(--flm-plate-border)] bg-[var(--flm-plate-surface)] text-[var(--flm-plate-ink)] hover:border-[var(--flm-plate-amber)] hover:text-[var(--flm-plate-amber-hover)]",
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{ borderRadius: "var(--flm-radius-sharp)" }}
      className={[
        "flm-transition flm-mono inline-flex cursor-pointer select-none items-center justify-center gap-1.5 font-medium whitespace-nowrap",
        variantClass[variant],
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--flm-amber)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <FilmLoader size="xs" className="text-current" /> : null}
      {children}
    </button>
  );
}

/**
 * Optical Spec & Film Emulsion Badge (strictly inline-flex items-center gap-1.5).
 */
export function FilmBadge({
  children,
  tone = "muted",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "amber" | "grease" | "muted" | "strip";
  className?: string;
}) {
  const toneStyles: Record<typeof tone, React.CSSProperties> = {
    amber: {
      borderColor: "var(--flm-amber)",
      backgroundColor: "var(--flm-amber-soft)",
      color: "var(--flm-amber-text)",
    },
    grease: {
      borderColor: "var(--flm-grease)",
      backgroundColor: "var(--flm-grease-soft)",
      color: "var(--flm-grease-text)",
    },
    muted: {
      borderColor: "var(--flm-rule-strong)",
      backgroundColor: "var(--flm-bg-surface)",
      color: "var(--flm-ink-secondary)",
    },
    strip: {
      borderColor: "var(--flm-rule-strong)",
      backgroundColor: "var(--flm-bg-strip)",
      color: "var(--flm-rebate-ink)",
    },
  };

  return (
    <span
      style={{ borderRadius: "var(--flm-radius-sharp)", ...toneStyles[tone] }}
      className={`flm-mono inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[10px] font-medium tracking-[0.1em] uppercase whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Toggleable Darkroom Safelight Mode Switch (switches ambient OC-1A lamp glow).
 */
export function FilmSafelightSwitch({
  enabled,
  onToggle,
  locale = "zh",
}: {
  enabled: boolean;
  onToggle: () => void;
  locale?: FilmLocale;
}) {
  const isZh = locale === "zh";
  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      onClick={onToggle}
      style={{
        borderColor: enabled ? "var(--flm-grease)" : "var(--flm-rule-strong)",
        backgroundColor: enabled ? "var(--flm-grease-soft)" : "var(--flm-bg-surface)",
        color: enabled ? "var(--flm-grease-text)" : "var(--flm-ink)",
        borderRadius: "var(--flm-radius-sharp)",
      }}
      className="flm-transition flm-mono inline-flex h-9 cursor-pointer items-center gap-1.5 border px-3 text-[11px] font-medium tracking-[0.06em] uppercase whitespace-nowrap hover:border-[var(--flm-amber)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--flm-amber)]"
    >
      <span
        style={{
          backgroundColor: enabled ? "var(--flm-grease)" : "var(--flm-ink-muted)",
        }}
        className={`h-2 w-2 rounded-full ${enabled ? "flm-safelight-pulse" : ""}`}
      />
      <FilmIcon icon={Flame} size="xs" />
      <span>
        {enabled
          ? isZh
            ? "暗房安全灯：开启"
            : "SAFELIGHT: ON"
          : isZh
            ? "暗房安全灯：关"
            : "SAFELIGHT: OFF"}
      </span>
    </button>
  );
}

/**
 * Tactile Mechanical Toggle Switch (role="switch").
 */
export function FilmToggle({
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
        borderColor: checked ? "var(--flm-amber)" : "var(--flm-rule-strong)",
        backgroundColor: checked ? "var(--flm-amber-soft)" : "var(--flm-bg)",
        borderRadius: "var(--flm-radius-sharp)",
      }}
      className="flm-transition relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--flm-amber)]"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--flm-amber)" : "var(--flm-ink-muted)",
          transform: checked ? "translateX(20px)" : "translateX(0px)",
          borderRadius: "1px",
          transition: "transform var(--flm-dur-shutter) var(--flm-ease-shutter)",
        }}
        className="block h-4 w-4"
      />
    </button>
  );
}

/**
 * Shutter-Speed / Stock Notched Selector Tabs.
 */
export function FilmDialTabs<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; code?: string; label: string }[];
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div
      role="tablist"
      style={{
        borderColor: "var(--flm-rule-strong)",
        backgroundColor: "var(--flm-bg-surface)",
        borderRadius: "var(--flm-radius-sharp)",
      }}
      className="inline-flex max-w-full flex-wrap items-center gap-1 border p-1"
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
              backgroundColor: active ? "var(--flm-amber-fill)" : "transparent",
              color: active ? "var(--flm-on-amber)" : "var(--flm-ink-secondary)",
              borderRadius: "1px",
            }}
            className="flm-transition flm-mono inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium whitespace-nowrap hover:text-[var(--flm-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--flm-amber)]"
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
 * Clean-room 35mm Exposure Frame Plate renderer with stock emulsion curve,
 * optional Quartz LCD Amber Date-Stamp, and Red Grease-Pencil Select Ring.
 */
export type FilmScenePlate =
  | "street-rain"
  | "night-diner"
  | "coastal-fog"
  | "subway-platform"
  | "rooftop-dusk"
  | "botanical-shadow"
  | "portrait-studio"
  | "bridge-mist";

export type FilmStockId = "silver-400" | "amber-200" | "tungsten-800" | "chrome-100";

const STOCK_PALETTES: Record<
  FilmStockId,
  { sky: string; mid: string; shadow: string; highlight: string; accent: string }
> = {
  "silver-400": {
    sky: "#272726",
    mid: "#6e6c67",
    shadow: "#111110",
    highlight: "#e8e5dd",
    accent: "#b8b4aa",
  },
  "amber-200": {
    sky: "#2c251d",
    mid: "#7d684f",
    shadow: "#17120d",
    highlight: "#f1dfc3",
    accent: "#d99b52",
  },
  "tungsten-800": {
    sky: "#151f26",
    mid: "#334d5c",
    shadow: "#0c1116",
    highlight: "#d7e6ec",
    accent: "#ff6b2b",
  },
  "chrome-100": {
    sky: "#1d2729",
    mid: "#4e6b6a",
    shadow: "#101617",
    highlight: "#edf2ee",
    accent: "#d9b44a",
  },
};

export function FilmExposureFrame({
  scene,
  stock = "silver-400",
  frameNumber,
  dateStamp,
  greaseSelected = false,
  focused = false,
  aspect = "3/2",
  onClick,
  className = "",
}: {
  scene: FilmScenePlate;
  stock?: FilmStockId;
  frameNumber?: string;
  dateStamp?: string | null;
  greaseSelected?: boolean;
  focused?: boolean;
  aspect?: "3/2" | "16/10";
  onClick?: () => void;
  className?: string;
}) {
  const pal = STOCK_PALETTES[stock];
  const aspectCls = aspect === "16/10" ? "aspect-[16/10]" : "aspect-[3/2]";

  const renderPlate = () => {
    switch (scene) {
      case "street-rain":
        return (
          <svg viewBox="0 0 360 240" fill="none" className="h-full w-full" aria-hidden="true">
            <rect width="360" height="240" fill={pal.sky} />
            <rect x="0" y="146" width="360" height="94" fill={pal.shadow} />
            <rect x="28" y="32" width="66" height="114" fill={pal.mid} opacity="0.65" />
            <rect x="262" y="24" width="76" height="122" fill={pal.mid} opacity="0.55" />
            <circle cx="180" cy="116" r="24" fill={pal.highlight} opacity="0.22" />
            <circle cx="180" cy="116" r="8" fill={pal.accent} />
            <path d="M108 240L158 146H202L252 240H108Z" fill={pal.highlight} opacity="0.16" />
            <line
              x1="180"
              y1="154"
              x2="180"
              y2="232"
              stroke={pal.accent}
              strokeWidth="2"
              strokeDasharray="8 8"
            />
            <line x1="60" y1="54" x2="78" y2="54" stroke={pal.highlight} strokeWidth="2" />
            <line x1="60" y1="74" x2="78" y2="74" stroke={pal.highlight} strokeWidth="2" />
            <line x1="286" y1="52" x2="314" y2="52" stroke={pal.highlight} strokeWidth="2" />
            <line x1="286" y1="84" x2="314" y2="84" stroke={pal.accent} strokeWidth="2" />
          </svg>
        );
      case "night-diner":
        return (
          <svg viewBox="0 0 360 240" fill="none" className="h-full w-full" aria-hidden="true">
            <rect width="360" height="240" fill={pal.shadow} />
            <rect
              x="44"
              y="48"
              width="272"
              height="122"
              fill={pal.sky}
              stroke={pal.mid}
              strokeWidth="2"
            />
            <rect x="64" y="72" width="108" height="72" fill={pal.highlight} opacity="0.2" />
            <rect x="188" y="72" width="108" height="72" fill={pal.accent} opacity="0.26" />
            <line x1="44" y1="144" x2="316" y2="144" stroke={pal.highlight} strokeWidth="2" />
            <circle cx="118" cy="108" r="14" stroke={pal.highlight} strokeWidth="1.5" />
            <rect x="218" y="96" width="50" height="16" stroke={pal.accent} strokeWidth="2" />
            <line x1="0" y1="194" x2="360" y2="194" stroke={pal.mid} strokeWidth="1.5" />
            <ellipse cx="180" cy="212" rx="112" ry="10" fill={pal.accent} opacity="0.18" />
          </svg>
        );
      case "coastal-fog":
        return (
          <svg viewBox="0 0 360 240" fill="none" className="h-full w-full" aria-hidden="true">
            <rect width="360" height="240" fill={pal.highlight} opacity="0.22" />
            <rect width="360" height="132" fill={pal.sky} />
            <circle cx="244" cy="76" r="28" fill={pal.highlight} opacity="0.72" />
            <path d="M0 132Q92 118 180 132T360 132V240H0V132Z" fill={pal.mid} opacity="0.6" />
            <path d="M0 164Q110 154 220 166T360 162V240H0V164Z" fill={pal.shadow} />
            <line x1="74" y1="92" x2="74" y2="188" stroke={pal.highlight} strokeWidth="2" />
            <line
              x1="102"
              y1="112"
              x2="102"
              y2="188"
              stroke={pal.highlight}
              strokeWidth="1.5"
              opacity="0.75"
            />
            <line
              x1="130"
              y1="126"
              x2="130"
              y2="188"
              stroke={pal.highlight}
              strokeWidth="1.2"
              opacity="0.55"
            />
          </svg>
        );
      case "subway-platform":
        return (
          <svg viewBox="0 0 360 240" fill="none" className="h-full w-full" aria-hidden="true">
            <rect width="360" height="240" fill={pal.shadow} />
            <path d="M0 44L142 108V152L0 218V44Z" fill={pal.mid} opacity="0.45" />
            <path d="M360 44L218 108V152L360 218V44Z" fill={pal.sky} />
            <rect x="142" y="108" width="76" height="44" fill={pal.highlight} opacity="0.18" />
            <line x1="0" y1="184" x2="142" y2="144" stroke={pal.accent} strokeWidth="3" />
            <line x1="218" y1="144" x2="360" y2="184" stroke={pal.accent} strokeWidth="3" />
            <rect x="116" y="42" width="128" height="10" fill={pal.highlight} opacity="0.78" />
            <circle cx="164" cy="132" r="5" fill={pal.highlight} />
            <circle cx="196" cy="132" r="5" fill={pal.highlight} />
          </svg>
        );
      case "rooftop-dusk":
        return (
          <svg viewBox="0 0 360 240" fill="none" className="h-full w-full" aria-hidden="true">
            <rect width="360" height="240" fill={pal.sky} />
            <rect x="0" y="138" width="360" height="102" fill={pal.shadow} />
            <rect
              x="26"
              y="88"
              width="64"
              height="114"
              fill={pal.shadow}
              stroke={pal.mid}
              strokeWidth="1"
            />
            <rect
              x="108"
              y="64"
              width="78"
              height="138"
              fill={pal.shadow}
              stroke={pal.mid}
              strokeWidth="1"
            />
            <rect
              x="210"
              y="96"
              width="118"
              height="106"
              fill={pal.shadow}
              stroke={pal.mid}
              strokeWidth="1"
            />
            <path d="M0 112H360" stroke={pal.accent} strokeWidth="1.5" opacity="0.65" />
            <line x1="254" y1="36" x2="254" y2="96" stroke={pal.highlight} strokeWidth="1.5" />
            <circle cx="254" cy="36" r="4" fill={pal.accent} />
            <rect x="128" y="86" width="12" height="18" fill={pal.highlight} opacity="0.8" />
            <rect x="150" y="86" width="12" height="18" fill={pal.accent} opacity="0.8" />
          </svg>
        );
      case "botanical-shadow":
        return (
          <svg viewBox="0 0 360 240" fill="none" className="h-full w-full" aria-hidden="true">
            <rect width="360" height="240" fill={pal.mid} opacity="0.45" />
            <rect x="30" y="24" width="300" height="192" fill={pal.sky} />
            <path d="M30 24L210 216H30V24Z" fill={pal.highlight} opacity="0.16" />
            <path d="M180 216C182 146 196 92 246 42" stroke={pal.highlight} strokeWidth="2" />
            <ellipse
              cx="146"
              cy="134"
              rx="44"
              ry="18"
              transform="rotate(-24 146 134)"
              fill={pal.shadow}
              stroke={pal.highlight}
              strokeWidth="1.2"
            />
            <ellipse
              cx="222"
              cy="112"
              rx="42"
              ry="16"
              transform="rotate(18 222 112)"
              fill={pal.shadow}
              stroke={pal.accent}
              strokeWidth="1.2"
            />
            <line
              x1="30"
              y1="184"
              x2="330"
              y2="184"
              stroke={pal.highlight}
              strokeWidth="1"
              opacity="0.45"
            />
          </svg>
        );
      case "portrait-studio":
        return (
          <svg viewBox="0 0 360 240" fill="none" className="h-full w-full" aria-hidden="true">
            <rect width="360" height="240" fill={pal.shadow} />
            <ellipse cx="180" cy="112" rx="108" ry="88" fill={pal.mid} opacity="0.32" />
            <circle cx="180" cy="92" r="34" fill={pal.highlight} opacity="0.82" />
            <path
              d="M114 220C122 162 148 142 180 142C212 142 238 162 246 220"
              fill={pal.sky}
              stroke={pal.highlight}
              strokeWidth="1.5"
            />
            <line
              x1="60"
              y1="24"
              x2="60"
              y2="216"
              stroke={pal.accent}
              strokeWidth="1.2"
              opacity="0.6"
            />
            <line
              x1="300"
              y1="24"
              x2="300"
              y2="216"
              stroke={pal.mid}
              strokeWidth="1"
              opacity="0.5"
            />
          </svg>
        );
      case "bridge-mist":
        return (
          <svg viewBox="0 0 360 240" fill="none" className="h-full w-full" aria-hidden="true">
            <rect width="360" height="240" fill={pal.sky} />
            <rect x="0" y="164" width="360" height="76" fill={pal.shadow} />
            <line x1="0" y1="154" x2="360" y2="154" stroke={pal.highlight} strokeWidth="2.5" />
            <path d="M96 154V48M264 154V48" stroke={pal.highlight} strokeWidth="3" />
            <path
              d="M0 120Q48 118 96 54Q180 146 264 54Q312 118 360 120"
              stroke={pal.accent}
              strokeWidth="1.8"
            />
            <line
              x1="138"
              y1="98"
              x2="138"
              y2="154"
              stroke={pal.highlight}
              strokeWidth="1"
              opacity="0.6"
            />
            <line
              x1="180"
              y1="112"
              x2="180"
              y2="154"
              stroke={pal.highlight}
              strokeWidth="1"
              opacity="0.6"
            />
            <line
              x1="222"
              y1="98"
              x2="222"
              y2="154"
              stroke={pal.highlight}
              strokeWidth="1"
              opacity="0.6"
            />
          </svg>
        );
    }
  };

  const Wrapper = onClick ? "button" : "div";

  return (
    <Wrapper
      type={onClick ? "button" : undefined}
      onClick={onClick}
      style={{
        borderColor: focused ? "var(--flm-amber)" : "var(--flm-rule-strong)",
        borderRadius: "1px",
      }}
      className={[
        "flm-transition relative block w-full overflow-hidden border bg-[var(--flm-plate-bg)] text-left",
        aspectCls,
        onClick
          ? "cursor-pointer hover:border-[var(--flm-amber)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--flm-amber)]"
          : "",
        className,
      ].join(" ")}
    >
      {renderPlate()}

      {/* Fine silver-halide emulsion grain overlay */}
      <div
        className="flm-grain-overlay pointer-events-none absolute inset-0 opacity-65"
        aria-hidden="true"
      />

      {/* Top-Left Frame Number Pill */}
      {frameNumber ? (
        <span className="flm-mono pointer-events-none absolute top-2 left-2 bg-black/75 px-1.5 py-0.5 text-[10px] font-semibold tracking-[0.12em] text-[var(--flm-plate-ink)]">
          {frameNumber}
        </span>
      ) : null}

      {/* Bottom-Right Quartz LCD Amber Date-Stamp */}
      {dateStamp ? (
        <span className="pointer-events-none absolute right-2 bottom-1.5">
          <FilmDateStamp date={dateStamp} onDarkPlate />
        </span>
      ) : null}

      {/* Hand-Drawn Organic Red Grease-Pencil Select Ring */}
      {greaseSelected ? (
        <svg
          viewBox="0 0 360 240"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <path
            d="M36 42C94 12 276 14 328 46C352 84 348 182 316 208C254 234 98 228 40 200C12 162 12 72 48 34"
            stroke="var(--flm-grease)"
            strokeWidth="6"
            strokeLinecap="round"
            opacity="0.92"
          />
          <path
            d="M44 48C104 20 268 22 318 52"
            stroke="var(--flm-grease)"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.6"
          />
        </svg>
      ) : null}
    </Wrapper>
  );
}

/**
 * Full 5-Section Interactive Primitives Lab for 35mm Analog Film (TN-THEME-024).
 */
export function AnalogFilmPrimitivesDemo({ locale = "zh" }: { locale?: FilmLocale } = {}) {
  const isZh = locale === "zh";

  const [safelight, setSafelight] = React.useState(false);
  const [activeStock, setActiveStock] = React.useState<FilmStockId>("silver-400");
  const [showDateStamp, setShowDateStamp] = React.useState(true);
  const [greaseFrames, setGreaseFrames] = React.useState<string[]>(["25A"]);
  const [slowFactor, setSlowFactor] = React.useState<1 | 2>(1);
  const [shutterOpen, setShutterOpen] = React.useState(true);
  const [shutterRun, setShutterRun] = React.useState(0);

  const toggleGrease = (code: string) => {
    setGreaseFrames((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  const STRIP_FRAMES: { code: string; scene: FilmScenePlate; exif: string }[] = [
    { code: "24A", scene: "street-rain", exif: "35mm · f/2.0 · 1/250s" },
    { code: "25A", scene: "night-diner", exif: "50mm · f/1.4 · 1/60s" },
    { code: "26A", scene: "coastal-fog", exif: "28mm · f/5.6 · 1/500s" },
  ];

  const SWATCHES = [
    {
      token: "--flm-bg",
      label: isZh ? "暗房哑光黑 / 灯箱白" : "Darkroom Black / Lightbox",
      hex: "#10100F / #F5F3EE",
      note: isZh ? "放大机底座 / 透视看片台" : "Baseboard / Lightbox",
    },
    {
      token: "--flm-bg-surface",
      label: isZh ? "片盘深岩 / 亚麻灯桌" : "Enlarger Slate / Linen",
      hex: "#1A1917 / #EAE6DC",
      note: isZh ? "暗房面板与药水台" : "Tray & Panel Surface",
    },
    {
      token: "--flm-amber-fill",
      label: isZh ? "石英 LCD 琥珀橙" : "Quartz LCD Amber",
      hex: "#FF6B2B / #C4440D",
      note: isZh ? "日期戳与片边编号" : "Date-Stamp & Rebate",
    },
    {
      token: "--flm-grease",
      label: isZh ? "红蜡笔印样圈" : "Grease-Pencil Red",
      hex: "#EF4444 / #C82323",
      note: isZh ? "选片圈记与安全灯告警" : "Select Ring & Lamp",
    },
    {
      token: "--flm-ink",
      label: isZh ? "银盐相纸白 / 卤化银黑" : "Silver Paper / Halide Ink",
      hex: "#F0EDE6 / #141413",
      note: isZh ? "主文字与读数 (>13:1)" : "Primary Ink (>13:1)",
    },
    {
      token: "--flm-ink-muted",
      label: isZh ? "干片灰 / 放大镜灰" : "Dry-Down / Loupe Gray",
      hex: "#A19B90 / #59564E",
      note: isZh ? "EXIF 曝光元数据 (>5.7:1)" : "EXIF Readouts (>5.7:1)",
    },
  ];

  const MOTION_TRACKS = [
    {
      id: "shutter",
      code: "1/250s",
      label: isZh ? "机械快门触发 (110ms)" : "Mechanical Shutter Detent (110ms)",
      spec: "110ms · cubic-bezier(0.16, 1, 0.3, 1)",
      durationMs: 110 * slowFactor,
      accent: "var(--flm-amber-fill)",
    },
    {
      id: "advance",
      code: "24A→25A",
      label: isZh ? "胶片齿孔过片 (220ms)" : "Sprocket Frame Advance (220ms)",
      spec: "220ms · --flm-dur-advance · cog lock",
      durationMs: 220 * slowFactor,
      accent: "var(--flm-grease)",
    },
    {
      id: "safelight",
      code: "OC-1A",
      label: isZh ? "安全灯切换显色 (360ms)" : "Safelight Illumination Shift (360ms)",
      spec: "360ms · --flm-dur-safelight · smooth wash",
      durationMs: 360 * slowFactor,
      accent: "var(--flm-ink)",
    },
    {
      id: "develop",
      code: "D-76",
      label: isZh ? "显影药盘浮现 (420ms)" : "Silver-Halide Tray Reveal (420ms)",
      spec: "420ms · translateY(6px → 0) zero bounce",
      durationMs: 420 * slowFactor,
      accent: "var(--flm-ink-muted)",
    },
  ];

  return (
    <div
      className={`flm-root min-h-full w-full overflow-x-hidden ${safelight ? "flm-safelight" : ""}`}
    >
      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-8 sm:py-14">
        {/* Header with Live Darkroom Safelight Toggle */}
        <header className="mb-14">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <FilmBadge tone="amber">
                <FilmIcon icon={Film} size="xs" />
                <span>TN-THEME-024</span>
              </FilmBadge>
              <FilmBadge tone="strip">
                <FilmIcon icon={Aperture} size="xs" />
                <span>35MM · ISO 400 · DX</span>
              </FilmBadge>
            </div>
            <FilmSafelightSwitch
              enabled={safelight}
              onToggle={() => setSafelight((s) => !s)}
              locale={locale}
            />
          </div>

          <div
            style={{ borderColor: "var(--flm-rule-strong)" }}
            className="grid grid-cols-1 gap-6 border-t border-b py-6 md:grid-cols-12 md:items-end"
          >
            <div className="min-w-0 md:col-span-8">
              <p className="flm-mono mb-2 text-[11px] tracking-[0.16em] uppercase text-[var(--flm-amber-text)]">
                {isZh ? "暗房设计规范 · 原语实验室" : "DARKROOM SPECIFICATION · PRIMITIVES LAB"}
              </p>
              <h1 className="flm-display text-[clamp(2rem,5vw,3.6rem)] leading-[1.06] font-bold text-[var(--flm-ink)]">
                {isZh ? "35mm 胶片暗房 · 原语系统" : "35mm Analog Film — Darkroom Primitives"}
              </h1>
            </div>
            <div className="min-w-0 md:col-span-4 md:text-right">
              <FilmDateStamp date="'26 11 22" />
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--flm-ink-muted)]">
                {isZh
                  ? "纯 CSS 胶片齿孔条、石英橙红日期戳、红蜡笔选片圈与可切换暗房安全灯模式。"
                  : "Pure-CSS sprocket rails, quartz amber date-stamps, red grease-pencil rings, and OC-1A Safelight."}
              </p>
            </div>
          </div>
        </header>

        {/* SECTION 01: Pure-CSS 35mm Sprocket Perforation Strip & Contact Sheet Grease Pencil */}
        <section className="mb-16">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="flm-mono text-[11px] tracking-[0.14em] uppercase text-[var(--flm-amber-text)]">
                {isZh ? "01 · 35MM 齿孔条与红蜡笔圈选" : "01 · 35MM SPROCKET STRIP & GREASE PENCIL"}
              </span>
              <h2 className="flm-display mt-1 text-2xl font-bold sm:text-3xl">
                {isZh
                  ? "点击任意画幅切换红蜡笔选片圈与胶卷配方"
                  : "Click Frames to Mark Grease-Pencil Selects"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <FilmDialTabs
                value={activeStock}
                onChange={setActiveStock}
                options={[
                  { value: "silver-400", label: "SILVER-400" },
                  { value: "amber-200", label: "AMBER-200" },
                  { value: "tungsten-800", label: "TUNGSTEN-800" },
                ]}
              />
              <div className="inline-flex items-center gap-2">
                <span className="flm-mono text-[10px] uppercase text-[var(--flm-ink-muted)]">
                  {isZh ? "日期戳" : "DATE STAMP"}
                </span>
                <FilmToggle
                  checked={showDateStamp}
                  onChange={setShowDateStamp}
                  ariaLabel={isZh ? "切换石英日期戳" : "Toggle quartz date-stamp"}
                />
              </div>
            </div>
          </div>

          <FilmSprocketStrip
            stockLabel={`${activeStock.toUpperCase()} · ISO ${activeStock === "tungsten-800" ? "800" : activeStock === "amber-200" ? "200" : "400"}`}
            rebateCodes={["24A", "25A", "26A"]}
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {STRIP_FRAMES.map((frame) => {
                const marked = greaseFrames.includes(frame.code);
                return (
                  <div key={frame.code} className="min-w-0">
                    <FilmExposureFrame
                      scene={frame.scene}
                      stock={activeStock}
                      frameNumber={frame.code}
                      dateStamp={showDateStamp ? "'26 11 22" : null}
                      greaseSelected={marked}
                      focused={marked}
                      onClick={() => toggleGrease(frame.code)}
                    />
                    <div className="mt-1.5 flex items-center justify-between gap-2 px-0.5 text-[10px] text-[var(--flm-plate-ink-secondary)]">
                      <span className="flm-mono">{frame.exif}</span>
                      <span
                        style={{
                          color: marked ? "var(--flm-plate-grease)" : "var(--flm-plate-ink-muted)",
                        }}
                        className="flm-mono font-semibold uppercase"
                      >
                        {marked
                          ? isZh
                            ? "★ 红蜡笔选中"
                            : "★ SELECT"
                          : isZh
                            ? "点击圈选"
                            : "CLICK TO MARK"}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </FilmSprocketStrip>
        </section>

        {/* SECTION 02: Darkroom / Lightbox / Safelight Swatch Ledger */}
        <section style={{ borderColor: "var(--flm-rule)" }} className="mb-16 border-t pt-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="flm-mono text-[11px] tracking-[0.14em] uppercase text-[var(--flm-amber-text)]">
                {isZh ? "02 · 三态暗房色板纪律" : "02 · TRI-STATE DARKROOM PALETTE"}
              </span>
              <h2 className="flm-display mt-1 text-2xl font-bold sm:text-3xl">
                {isZh
                  ? "暗房哑光黑 × 馆藏灯箱白 × 安全灯模式"
                  : "Matte Black × Archival Lightbox × Safelight"}
              </h2>
            </div>
            <FilmBadge tone={safelight ? "grease" : "muted"}>
              <FilmIcon icon={safelight ? Flame : Sun} size="xs" />
              <span>
                {safelight
                  ? isZh
                    ? "当前状态：OC-1A 安全灯"
                    : "ACTIVE: OC-1A SAFELIGHT"
                  : isZh
                    ? "当前状态：标准中性校准"
                    : "ACTIVE: NEUTRAL CALIBRATION"}
              </span>
            </FilmBadge>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SWATCHES.map((sw) => (
              <div
                key={sw.token}
                style={{
                  borderColor: "var(--flm-rule)",
                  backgroundColor: "var(--flm-bg-surface)",
                  borderRadius: "var(--flm-radius-sharp)",
                }}
                className="min-w-0 border p-4"
              >
                <div className="flex items-center gap-3.5">
                  <span
                    style={{
                      backgroundColor: `var(${sw.token})`,
                      borderColor: "var(--flm-rule-strong)",
                    }}
                    className="h-11 w-11 shrink-0 rounded-[2px] border"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[var(--flm-ink)]">{sw.label}</div>
                    <div className="flm-mono mt-0.5 text-[11px] text-[var(--flm-amber-text)]">
                      {sw.hex}
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--flm-ink-muted)]">{sw.note}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 03: Controls & 1.6px Optical Lens-Barrel Icons */}
        <section style={{ borderColor: "var(--flm-rule)" }} className="mb-16 border-t pt-12">
          <div className="mb-6">
            <span className="flm-mono text-[11px] tracking-[0.14em] uppercase text-[var(--flm-amber-text)]">
              {isZh
                ? "03 · 机械按钮与 1.6PX 光学刻度图标"
                : "03 · SHUTTER CONTROLS & 1.6PX OPTICAL ICONS"}
            </span>
            <h2 className="flm-display mt-1 text-2xl font-bold sm:text-3xl">
              {isZh
                ? "取景器标尺控件与暗房工具图标"
                : "Viewfinder Instrument Controls & Icon Matrix"}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div
              style={{
                borderColor: "var(--flm-rule)",
                backgroundColor: "var(--flm-bg-surface)",
                borderRadius: "var(--flm-radius-sharp)",
              }}
              className="min-w-0 space-y-5 border p-5 lg:col-span-5"
            >
              <div className="flm-mono text-[10px] tracking-[0.14em] uppercase text-[var(--flm-ink-muted)]">
                {isZh ? "快门与印样操作按钮" : "SHUTTER & PROOFING ACTIONS"}
              </div>
              <div className="flex flex-wrap gap-2.5">
                <FilmButton variant="amber">
                  <FilmIcon icon={Camera} size="xs" />
                  <span>{isZh ? "释放快门" : "Expose Frame"}</span>
                </FilmButton>
                <FilmButton variant="grease">
                  <FilmIcon icon={Focus} size="xs" />
                  <span>{isZh ? "红蜡笔圈选" : "Grease Select"}</span>
                </FilmButton>
                <FilmButton variant="solid">
                  <FilmIcon icon={Timer} size="xs" />
                  <span>{isZh ? "开始药浴" : "Start Bath"}</span>
                </FilmButton>
                <FilmButton variant="outline">
                  <FilmIcon icon={Scan} size="xs" />
                  <span>{isZh ? "底片扫描" : "Scan Strip"}</span>
                </FilmButton>
                <FilmButton variant="amber" loading>
                  <span>{isZh ? "显影扫描中" : "Scanning..."}</span>
                </FilmButton>
                <FilmButton variant="outline" disabled>
                  <span>{isZh ? "片盒锁定" : "Locked"}</span>
                </FilmButton>
              </div>

              <div style={{ borderColor: "var(--flm-rule)" }} className="space-y-3 border-t pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <FilmLoader
                    size="sm"
                    label={isZh ? "D-76 药液循环搅拌 · 20.0°C" : "D-76 bath circulation · 20.0°C"}
                  />
                  <FilmBadge tone="strip">
                    <span>ISO 400 / 27°</span>
                  </FilmBadge>
                </div>
                <FilmInput
                  label={
                    isZh ? "底片冲扫编码校验（Error 态示例）" : "ROLL ORDER CODE (ERROR STATE)"
                  }
                  value="SLV-??"
                  readOnly
                  mono
                  error={
                    isZh
                      ? "冲扫单号格式不合法：请以 SLV- 开头并包含 4 位数字。"
                      : "Invalid order code: start with SLV- followed by 4 digits."
                  }
                />
              </div>

              <div
                style={{ borderColor: "var(--flm-rule)" }}
                className="flex flex-wrap items-center gap-2 border-t pt-4"
              >
                <FilmBadge tone="amber">
                  <FilmIcon icon={Clock} size="xs" />
                  <span>1/250S · F/2.0</span>
                </FilmBadge>
                <FilmBadge tone="grease">
                  <FilmIcon icon={Flame} size="xs" />
                  <span>PUSH +1 EV</span>
                </FilmBadge>
                <FilmBadge tone="muted">
                  <span>36 EXP · DX</span>
                </FilmBadge>
              </div>
            </div>

            <div
              style={{
                borderColor: "var(--flm-rule)",
                backgroundColor: "var(--flm-bg-surface)",
                borderRadius: "var(--flm-radius-sharp)",
              }}
              className="min-w-0 border p-5 lg:col-span-7"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="flm-mono text-[10px] tracking-[0.14em] uppercase text-[var(--flm-ink-muted)]">
                  {isZh ? "1.6PX 镜头筒刻线图标矩阵" : "1.6PX BARREL-ENGRAVED ICON SPECIMEN"}
                </span>
                <span className="flm-mono text-[11px] text-[var(--flm-amber-text)]">
                  STROKE 1.60PX
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                {[
                  { icon: Aperture, label: "IRIS" },
                  { icon: Camera, label: "BODY" },
                  { icon: Film, label: "35MM" },
                  { icon: Focus, label: "LOUPE" },
                  { icon: Timer, label: "BATH" },
                  { icon: Flame, label: "SAFE" },
                  { icon: Grid2x2, label: "SHEET" },
                  { icon: Contrast, label: "GRADE" },
                  { icon: Scan, label: "SCAN" },
                  { icon: Eye, label: "PROOF" },
                  { icon: Layers, label: "STOCK" },
                  { icon: SlidersHorizontal, label: "PUSH" },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{
                      borderColor: "var(--flm-rule-faint)",
                      backgroundColor: "var(--flm-bg-elevated)",
                    }}
                    className="flex min-w-0 flex-col items-center justify-center gap-1.5 rounded-[2px] border py-3"
                  >
                    <FilmIcon icon={item.icon} size="md" className="text-[var(--flm-amber-text)]" />
                    <span className="flm-mono text-[9px] text-[var(--flm-ink-muted)]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 04: Mechanical Shutter & Film-Advance Motion Lab */}
        <section style={{ borderColor: "var(--flm-rule)" }} className="border-t pt-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="flm-mono text-[11px] tracking-[0.14em] uppercase text-[var(--flm-amber-text)]">
                {isZh ? "04 · 快门顿挫与显影节律" : "04 · SHUTTER DETENT & DEVELOP MOTION LAB"}
              </span>
              <h2 className="flm-display mt-1 text-2xl font-bold sm:text-3xl">
                {isZh ? "利落机械过片 × 沉静药盘显影" : "Crisp Shutter Snap × Calm Emulsion Reveal"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <FilmButton
                size="sm"
                variant={slowFactor === 2 ? "grease" : "outline"}
                onClick={() => setSlowFactor((f) => (f === 1 ? 2 : 1))}
              >
                <span>{slowFactor === 2 ? "2× SLOW" : "1× SHUTTER"}</span>
              </FilmButton>
              <FilmButton
                size="sm"
                variant="amber"
                onClick={() => {
                  setShutterOpen((v) => !v);
                  setShutterRun((r) => r + 1);
                }}
              >
                <FilmIcon icon={shutterOpen ? RotateCcw : Play} size="xs" />
                <span>{isZh ? "触发快门演示" : "Trigger Shutter"}</span>
              </FilmButton>
            </div>
          </div>

          <div
            style={{
              borderColor: "var(--flm-rule)",
              backgroundColor: "var(--flm-bg-surface)",
              borderRadius: "var(--flm-radius-sharp)",
            }}
            className="mb-6 divide-y border"
          >
            {MOTION_TRACKS.map((track) => (
              <div
                key={`${track.id}-${shutterRun}`}
                style={{ borderColor: "var(--flm-rule-faint)" }}
                className="grid grid-cols-1 gap-3 p-4 md:grid-cols-12 md:items-center"
              >
                <div className="min-w-0 md:col-span-5">
                  <div className="flex items-center gap-2">
                    <span className="flm-mono text-xs font-semibold text-[var(--flm-amber-text)]">
                      {track.code}
                    </span>
                    <span className="text-xs font-medium text-[var(--flm-ink)]">{track.label}</span>
                  </div>
                  <div className="flm-mono mt-0.5 text-[11px] text-[var(--flm-ink-muted)]">
                    {track.spec}
                  </div>
                </div>
                <div className="min-w-0 md:col-span-7">
                  <div
                    style={{
                      borderColor: "var(--flm-rule)",
                      backgroundColor: "var(--flm-bg)",
                    }}
                    className="relative h-6 w-full overflow-hidden rounded-[2px] border"
                  >
                    <div
                      style={{
                        backgroundColor: track.accent,
                        width: shutterOpen ? "86%" : "10%",
                        transitionProperty: "width",
                        transitionDuration: `${track.durationMs}ms`,
                        transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
                      }}
                      className="h-full"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div
              style={{
                borderColor: "var(--flm-rule)",
                borderTopColor: "var(--flm-amber)",
                backgroundColor: "var(--flm-bg-surface)",
              }}
              className="min-w-0 rounded-[2px] border border-t-2 p-5"
            >
              <div className="flm-mono mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase text-[var(--flm-amber-text)]">
                <FilmIcon icon={Sparkles} size="xs" />
                <span>{isZh ? "暗房准绳 · DO" : "DARKROOM CRAFT · DO"}</span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--flm-ink-secondary)]">
                {isZh
                  ? "使用纯 CSS 35mm 齿孔边缘条、等宽片边编号、石英日期戳与高对比安全灯模式，保证浅色灯箱、深色暗房与安全灯三态皆达 WCAG AA。"
                  : "Frame negatives with pure-CSS 35mm sprocket rails, tabular edge rebates, quartz date-stamps, and WCAG AA Safelight tokens across light and dark modes."}
              </p>
            </div>
            <div
              style={{
                borderColor: "var(--flm-rule)",
                borderTopColor: "var(--flm-grease)",
                backgroundColor: "var(--flm-bg-surface)",
              }}
              className="min-w-0 rounded-[2px] border border-t-2 p-5"
            >
              <div className="flm-mono mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase text-[var(--flm-grease-text)]">
                <FilmIcon icon={Flame} size="xs" />
                <span>{isZh ? "严禁失格 · DON'T" : "BANNED SLOP · DON'T"}</span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--flm-ink-secondary)]">
                {isZh
                  ? "禁止在白色灯箱上直接使用低对比亮橙色小字、禁止混入真实胶卷商标或弹簧过冲特效，确保专业冲洗暗房的仪器秩序。"
                  : "Never render raw light-orange text directly on white lightboxes, ban trademarked camera/film logos, and eliminate bouncy consumer springs."}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default AnalogFilmPrimitivesDemo;
