import {
  AlertCircle,
  ArrowUpRight,
  Compass,
  Grid2x2,
  Layers,
  LayoutGrid,
  Play,
  RotateCcw,
  Ruler,
  Shapes,
  SlidersHorizontal,
  Sparkles,
  Square,
  Triangle,
} from "lucide-react";
import * as React from "react";

type BauhausLocale = "zh" | "en";

export type BhsAccent = "ink" | "red" | "yellow" | "blue" | "none";
export type BhsMotifId =
  | "kandinsky-triad"
  | "dessau-stair"
  | "diagonal-axis"
  | "primary-balance"
  | "circle-grid"
  | "signal-tower";
export type BhsIconSize = "xs" | "sm" | "md" | "lg";

const BHS_ICON_SPEC: Record<BhsIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 2.1 },
  sm: { px: 16, stroke: 2 },
  md: { px: 18, stroke: 2 },
  lg: { px: 22, stroke: 1.9 },
};

/**
 * Clean-room Kandinsky geometric triad mark (Yellow Triangle, Crimson Square, Cobalt Circle).
 * Zero institutional Bauhaus trademarks.
 */
export function BhsTriadMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect
        x="1.5"
        y="1.5"
        width="33"
        height="33"
        fill="var(--bhs-bg-elevated)"
        stroke="var(--bhs-rule)"
        strokeWidth="2.5"
      />
      <line x1="18" y1="1.5" x2="18" y2="34.5" stroke="var(--bhs-rule)" strokeWidth="2" />
      <line x1="1.5" y1="18" x2="34.5" y2="18" stroke="var(--bhs-rule)" strokeWidth="2" />
      {/* Yellow Triangle top-left */}
      <polygon points="9.75,4.5 15.5,15.5 4,15.5" fill="var(--bhs-yellow)" />
      {/* Crimson Square top-right */}
      <rect x="21" y="5" width="10" height="10" fill="var(--bhs-red)" />
      {/* Cobalt Circle bottom-left */}
      <circle cx="9.75" cy="26.25" r="5.2" fill="var(--bhs-blue)" />
      {/* Structural Jet Cross bottom-right */}
      <rect x="22" y="21.5" width="8.5" height="3" fill="var(--bhs-ink)" />
      <rect x="22" y="27" width="8.5" height="3" fill="var(--bhs-ink)" />
    </svg>
  );
}

/**
 * Calibrated 2px Drafting-Pen Geometric Icon wrapper over lucide-react.
 */
export function BhsIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: BhsIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = BHS_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Six clean-room Constructivist SVG poster plates built strictly from circles, triangles, squares, and bars.
 */
export function BhsGeometricMotif({
  motif = "kandinsky-triad",
  className = "h-36 w-full",
}: {
  motif?: BhsMotifId;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 240 160"
      fill="none"
      className={className}
      role="img"
      aria-label={`Bauhaus geometric study: ${motif}`}
    >
      <rect width="240" height="160" fill="var(--bhs-bg-elevated)" />
      {motif === "kandinsky-triad" ? (
        <>
          <line x1="0" y1="112" x2="240" y2="112" stroke="var(--bhs-rule)" strokeWidth="2.5" />
          <line x1="152" y1="0" x2="152" y2="160" stroke="var(--bhs-rule)" strokeWidth="2.5" />
          <rect x="152" y="0" width="88" height="112" fill="var(--bhs-yellow)" />
          <circle
            cx="76"
            cy="58"
            r="36"
            fill="var(--bhs-blue)"
            stroke="var(--bhs-rule)"
            strokeWidth="2.5"
          />
          <polygon points="196,20 228,94 164,94" fill="var(--bhs-ink)" />
          <rect x="18" y="122" width="114" height="24" fill="var(--bhs-red)" />
          <rect x="168" y="126" width="56" height="14" fill="var(--bhs-ink)" />
        </>
      ) : motif === "dessau-stair" ? (
        <>
          <rect x="0" y="0" width="84" height="160" fill="var(--bhs-blue)" />
          <line x1="84" y1="0" x2="84" y2="160" stroke="var(--bhs-rule)" strokeWidth="2.5" />
          <rect x="84" y="20" width="38" height="26" fill="var(--bhs-ink)" />
          <rect x="114" y="46" width="44" height="26" fill="var(--bhs-red)" />
          <rect
            x="148"
            y="72"
            width="48"
            height="26"
            fill="var(--bhs-yellow)"
            stroke="var(--bhs-rule)"
            strokeWidth="2"
          />
          <rect x="184" y="98" width="56" height="26" fill="var(--bhs-ink)" />
          <circle
            cx="42"
            cy="54"
            r="24"
            fill="var(--bhs-bg-elevated)"
            stroke="var(--bhs-rule)"
            strokeWidth="2.5"
          />
          <rect x="18" y="106" width="48" height="10" fill="var(--bhs-yellow)" />
          <rect x="18" y="124" width="32" height="10" fill="var(--bhs-bg-elevated)" />
        </>
      ) : motif === "diagonal-axis" ? (
        <>
          <polygon points="0,160 140,0 240,0 240,160" fill="var(--bhs-bg-surface)" />
          <line x1="18" y1="150" x2="210" y2="12" stroke="var(--bhs-rule)" strokeWidth="5" />
          <circle
            cx="168"
            cy="100"
            r="38"
            fill="var(--bhs-red)"
            stroke="var(--bhs-rule)"
            strokeWidth="2.5"
          />
          <rect
            x="34"
            y="22"
            width="56"
            height="56"
            fill="var(--bhs-yellow)"
            stroke="var(--bhs-rule)"
            strokeWidth="2.5"
          />
          <polygon points="118,32 162,32 140,74" fill="var(--bhs-blue)" />
          <rect x="20" y="122" width="86" height="14" fill="var(--bhs-ink)" />
        </>
      ) : motif === "primary-balance" ? (
        <>
          <line x1="0" y1="80" x2="240" y2="80" stroke="var(--bhs-rule)" strokeWidth="2.5" />
          <line x1="120" y1="0" x2="120" y2="160" stroke="var(--bhs-rule)" strokeWidth="2.5" />
          <rect x="0" y="0" width="120" height="80" fill="var(--bhs-red)" />
          <circle cx="60" cy="40" r="22" fill="var(--bhs-bg-elevated)" />
          <rect x="120" y="80" width="120" height="80" fill="var(--bhs-blue)" />
          <polygon points="180,96 214,146 146,146" fill="var(--bhs-yellow)" />
          <rect x="144" y="24" width="72" height="14" fill="var(--bhs-ink)" />
          <rect x="144" y="48" width="44" height="14" fill="var(--bhs-yellow)" />
          <circle cx="42" cy="120" r="20" fill="var(--bhs-ink)" />
          <rect
            x="74"
            y="102"
            width="28"
            height="36"
            fill="var(--bhs-yellow)"
            stroke="var(--bhs-rule)"
            strokeWidth="2"
          />
        </>
      ) : motif === "circle-grid" ? (
        <>
          <rect x="0" y="0" width="240" height="44" fill="var(--bhs-ink)" />
          <circle cx="38" cy="22" r="11" fill="var(--bhs-red)" />
          <circle cx="72" cy="22" r="11" fill="var(--bhs-yellow)" />
          <circle cx="106" cy="22" r="11" fill="var(--bhs-blue)" />
          <line x1="0" y1="44" x2="240" y2="44" stroke="var(--bhs-rule)" strokeWidth="2.5" />
          <circle
            cx="66"
            cy="102"
            r="36"
            fill="var(--bhs-yellow)"
            stroke="var(--bhs-rule)"
            strokeWidth="2.5"
          />
          <circle
            cx="122"
            cy="102"
            r="36"
            fill="var(--bhs-blue)"
            fillOpacity="0.88"
            stroke="var(--bhs-rule)"
            strokeWidth="2.5"
          />
          <circle
            cx="178"
            cy="102"
            r="36"
            fill="var(--bhs-red)"
            fillOpacity="0.9"
            stroke="var(--bhs-rule)"
            strokeWidth="2.5"
          />
        </>
      ) : (
        <>
          <line x1="72" y1="0" x2="72" y2="160" stroke="var(--bhs-rule)" strokeWidth="2.5" />
          <line x1="168" y1="0" x2="168" y2="160" stroke="var(--bhs-rule)" strokeWidth="2.5" />
          <rect x="18" y="24" width="36" height="112" fill="var(--bhs-ink)" />
          <circle
            cx="120"
            cy="48"
            r="26"
            fill="var(--bhs-red)"
            stroke="var(--bhs-rule)"
            strokeWidth="2.5"
          />
          <rect
            x="92"
            y="88"
            width="56"
            height="48"
            fill="var(--bhs-yellow)"
            stroke="var(--bhs-rule)"
            strokeWidth="2.5"
          />
          <polygon
            points="204,24 226,136 182,136"
            fill="var(--bhs-blue)"
            stroke="var(--bhs-rule)"
            strokeWidth="2.5"
          />
        </>
      )}
    </svg>
  );
}

/**
 * Geometric Mechanical Loader (rotating square-circle compass ring, honors prefers-reduced-motion).
 */
export function BhsLoader({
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
      className={`bhs-mono inline-flex items-center gap-2 text-xs font-semibold ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`bhs-triad-spin shrink-0 ${dim}`}
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeOpacity="0.28"
          strokeWidth="2.5"
        />
        <path d="M12 3a9 9 0 0 1 9 9" stroke="currentColor" strokeWidth="2.5" />
        <rect x="9.5" y="9.5" width="5" height="5" fill="currentColor" />
      </svg>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

const ACCENT_HEADER_STYLE: Record<Exclude<BhsAccent, "none">, { bg: string; fg: string }> = {
  ink: { bg: "var(--bhs-ink)", fg: "var(--bhs-on-ink)" },
  red: { bg: "var(--bhs-red-fill)", fg: "var(--bhs-on-red)" },
  yellow: { bg: "var(--bhs-yellow-fill)", fg: "var(--bhs-on-yellow)" },
  blue: { bg: "var(--bhs-blue-fill)", fg: "var(--bhs-on-blue)" },
};

/**
 * Modular 2.5px-framed Constructivist Poster Block with strict 0px geometry.
 */
export function BhsPosterBlock({
  title,
  code,
  accent = "none",
  hatch = false,
  shadow = false,
  children,
  className = "",
}: {
  title?: string;
  code?: string;
  accent?: BhsAccent;
  hatch?: boolean;
  shadow?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const headerTone = accent !== "none" ? ACCENT_HEADER_STYLE[accent] : null;
  return (
    <div
      style={{
        backgroundColor: "var(--bhs-bg-elevated)",
        borderColor: "var(--bhs-rule)",
        borderWidth: "var(--bhs-rule-width)",
        borderRadius: "var(--bhs-radius-zero)",
        boxShadow: shadow ? "var(--bhs-shadow-block)" : "none",
      }}
      className={`min-w-0 overflow-hidden border ${hatch ? "bhs-diagonal-stripe" : ""} ${className}`}
    >
      {title || code ? (
        <div
          style={{
            backgroundColor: headerTone ? headerTone.bg : "var(--bhs-bg-surface)",
            color: headerTone ? headerTone.fg : "var(--bhs-ink)",
            borderBottomColor: "var(--bhs-rule)",
            borderBottomWidth: "var(--bhs-rule-width)",
          }}
          className="flex flex-wrap items-center justify-between gap-2 px-4 py-2"
        >
          <span className="bhs-display text-xs font-bold tracking-[0.12em] uppercase">
            {title ?? ""}
          </span>
          {code ? (
            <span className="bhs-mono text-[10px] font-semibold tracking-[0.14em] uppercase opacity-90">
              {code}
            </span>
          ) : null}
        </div>
      ) : null}
      <div className="min-w-0 p-4 sm:p-5">{children}</div>
    </div>
  );
}

/**
 * Sharp 0px Bauhaus Primary Action Button with hard block shadow & full 7-state boundaries.
 */
export interface BhsButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "ink" | "red" | "yellow" | "blue" | "outline";
  size?: "sm" | "md";
  loading?: boolean;
}

const BUTTON_STYLES: Record<NonNullable<BhsButtonProps["variant"]>, { bg: string; fg: string }> = {
  ink: { bg: "var(--bhs-ink)", fg: "var(--bhs-on-ink)" },
  red: { bg: "var(--bhs-red-fill)", fg: "var(--bhs-on-red)" },
  yellow: { bg: "var(--bhs-yellow-fill)", fg: "var(--bhs-on-yellow)" },
  blue: { bg: "var(--bhs-blue-fill)", fg: "var(--bhs-on-blue)" },
  outline: { bg: "var(--bhs-bg-elevated)", fg: "var(--bhs-ink)" },
};

export function BhsButton({
  variant = "ink",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: BhsButtonProps) {
  const tone = BUTTON_STYLES[variant];
  const isDisabled = disabled || loading;
  const sizeClass =
    size === "sm" ? "h-9 px-3.5 text-xs tracking-[0.08em]" : "h-10 px-4 text-xs tracking-[0.09em]";

  return (
    <button
      type={props.type ?? "button"}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        backgroundColor: tone.bg,
        color: tone.fg,
        borderColor: "var(--bhs-rule)",
        borderWidth: "var(--bhs-rule-width)",
        borderRadius: "var(--bhs-radius-zero)",
        boxShadow: isDisabled ? "none" : "var(--bhs-shadow-block)",
      }}
      className={[
        "bhs-display bhs-transition inline-flex cursor-pointer items-center justify-center gap-2 border font-bold uppercase",
        "hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bhs-blue)]",
        "disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:translate-x-0 disabled:hover:translate-y-0",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <BhsLoader size="xs" /> : null}
      {children}
    </button>
  );
}

/**
 * Bauhaus 0px Structural Form Input with accessible error state (aria-invalid & role="alert").
 */
export interface BhsInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  mono?: boolean;
}

export function BhsInput({
  id,
  label,
  error,
  hint,
  mono = false,
  className = "",
  ...props
}: BhsInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0">
      {label ? (
        <label
          htmlFor={inputId}
          className="bhs-mono mb-1.5 block text-[11px] font-bold tracking-[0.12em] uppercase text-[var(--bhs-ink)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        style={{
          borderColor: error ? "var(--bhs-red)" : "var(--bhs-rule)",
          borderWidth: "var(--bhs-rule-width)",
          backgroundColor: "var(--bhs-bg-elevated)",
          color: "var(--bhs-ink)",
          borderRadius: "var(--bhs-radius-zero)",
        }}
        className={[
          "bhs-transition h-10 w-full border px-3 text-sm placeholder:text-[var(--bhs-ink-muted)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bhs-blue)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          mono ? "bhs-mono text-xs" : "",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 inline-flex items-start gap-1.5 text-xs font-semibold text-[var(--bhs-red-text)]"
        >
          <BhsIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-1 text-[11px] text-[var(--bhs-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Bauhaus Primary Badge — strict 0px exhibition tag or pure 9999px geometric dot pill.
 */
export function BhsBadge({
  variant = "outline",
  shape = "square",
  children,
  className = "",
}: {
  variant?: "ink" | "red" | "yellow" | "blue" | "outline";
  shape?: "square" | "circle";
  children: React.ReactNode;
  className?: string;
}) {
  const tone = BUTTON_STYLES[variant];
  return (
    <span
      style={{
        backgroundColor: tone.bg,
        color: tone.fg,
        borderColor: "var(--bhs-rule)",
        borderWidth: "2px",
        borderRadius: shape === "circle" ? "var(--bhs-radius-circle)" : "var(--bhs-radius-zero)",
      }}
      className={`bhs-mono inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[10px] font-bold tracking-[0.12em] uppercase ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Modular 2.5px-ruled Horizontal Tab Bar with primary active block fill.
 */
export function BhsModularTabs<T extends string>({
  items,
  value,
  onChange,
  accent = "ink",
  className = "",
}: {
  items: Array<{ value: T; label: string; count?: number }>;
  value: T;
  onChange: (next: T) => void;
  accent?: "ink" | "red" | "yellow" | "blue";
  className?: string;
}) {
  const activeTone = BUTTON_STYLES[accent];
  return (
    <div
      role="tablist"
      style={{
        borderColor: "var(--bhs-rule)",
        borderWidth: "var(--bhs-rule-width)",
        borderRadius: "var(--bhs-radius-zero)",
        backgroundColor: "var(--bhs-bg-elevated)",
      }}
      className={`inline-flex flex-wrap border ${className}`}
    >
      {items.map((item, idx) => {
        const active = item.value === value;
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.value)}
            style={{
              backgroundColor: active ? activeTone.bg : "transparent",
              color: active ? activeTone.fg : "var(--bhs-ink)",
              borderLeftColor: idx > 0 ? "var(--bhs-rule)" : "transparent",
              borderLeftWidth: idx > 0 ? "2px" : "0px",
              borderRadius: "var(--bhs-radius-zero)",
            }}
            className="bhs-mono bhs-transition inline-flex cursor-pointer items-center gap-1.5 px-3 py-2 text-[11px] font-bold tracking-[0.1em] uppercase hover:bg-[var(--bhs-bg-surface)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--bhs-blue)]"
          >
            <span>{item.label}</span>
            {item.count !== undefined ? <span className="opacity-75">[{item.count}]</span> : null}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Pure-Geometry Switch: 0px outer track housing a 9999px Kandinsky circle thumb.
 */
export function BhsSwitch({
  checked,
  onChange,
  label,
  description,
  accent = "blue",
  disabled = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
  accent?: "red" | "yellow" | "blue";
  disabled?: boolean;
}) {
  const fillVar =
    accent === "red"
      ? "var(--bhs-red-fill)"
      : accent === "yellow"
        ? "var(--bhs-yellow-fill)"
        : "var(--bhs-blue-fill)";
  const thumbColor =
    accent === "yellow" && checked
      ? "var(--bhs-on-yellow)"
      : checked
        ? "#ffffff"
        : "var(--bhs-ink)";

  return (
    <div className="flex min-w-0 items-center justify-between gap-4">
      <div className="min-w-0">
        <div className="text-sm font-bold text-[var(--bhs-ink)]">{label}</div>
        {description ? (
          <div className="mt-0.5 text-xs text-[var(--bhs-ink-muted)]">{description}</div>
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
          backgroundColor: checked ? fillVar : "var(--bhs-bg-surface)",
          borderColor: "var(--bhs-rule)",
          borderWidth: "var(--bhs-rule-width)",
          borderRadius: "var(--bhs-radius-zero)",
        }}
        className="bhs-transition relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center border px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bhs-blue)] disabled:cursor-not-allowed disabled:opacity-45"
      >
        <span
          style={{
            backgroundColor: thumbColor,
            borderRadius: "var(--bhs-radius-circle)",
            transform: checked ? "translateX(22px)" : "translateX(0px)",
          }}
          className="bhs-transition block h-5 w-5"
        />
      </button>
    </div>
  );
}

/* ============================================================================
 * Interactive Bilingual Primitives Lab (default export)
 * ============================================================================ */

const MOTIF_GALLERY: Array<{ id: BhsMotifId; code: string; zh: string; en: string }> = [
  { id: "kandinsky-triad", code: "PL-01", zh: "康定斯基三原形", en: "Kandinsky Triad" },
  { id: "dessau-stair", code: "PL-02", zh: "德绍阶梯构成", en: "Dessau Stair" },
  { id: "diagonal-axis", code: "PL-03", zh: "构成主义斜轴", en: "Diagonal Axis" },
  { id: "primary-balance", code: "PL-04", zh: "四象限原色平衡", en: "Primary Balance" },
  { id: "circle-grid", code: "PL-05", zh: "三原色叠圆列阵", en: "Circle Triad" },
  { id: "signal-tower", code: "PL-06", zh: "工坊信号塔柱", en: "Signal Tower" },
];

export function BauhausPrimitivesDemo({ locale = "zh" }: { locale?: BauhausLocale }) {
  const isZh = locale === "zh";
  const [selectedMotif, setSelectedMotif] = React.useState<BhsMotifId>("kandinsky-triad");
  const [activeTab, setActiveTab] = React.useState<"triad" | "grid" | "states">("triad");
  const [demoLoading, setDemoLoading] = React.useState(false);
  const [showError, setShowError] = React.useState(true);
  const [gridEnabled, setGridEnabled] = React.useState(true);
  const [hatchEnabled, setHatchEnabled] = React.useState(false);
  const [motionOpen, setMotionOpen] = React.useState(false);
  const [slowFactor, setSlowFactor] = React.useState<1 | 2>(1);
  const [motionRun, setMotionRun] = React.useState(0);

  const triggerLoading = () => {
    setDemoLoading(true);
    window.setTimeout(() => setDemoLoading(false), 1200);
  };

  const motionTracks = [
    {
      id: "snap",
      code: "--bhs-dur-snap",
      label: isZh ? "直尺落位 · 阴影压实" : "T-Square Detent · Press Snap",
      spec: `${110 * slowFactor}ms · cubic-bezier(0.2, 0.9, 0.2, 1)`,
      durationMs: 110 * slowFactor,
      accent: "var(--bhs-red-fill)",
    },
    {
      id: "shift",
      code: "--bhs-dur-shift",
      label: isZh ? "圆点滑块 · 标签切换" : "Circle Thumb · Modular Tab",
      spec: `${220 * slowFactor}ms · cubic-bezier(0.2, 0.9, 0.2, 1)`,
      durationMs: 220 * slowFactor,
      accent: "var(--bhs-yellow-fill)",
    },
    {
      id: "construct",
      code: "--bhs-dur-construct",
      label: isZh ? "海报模组 · 零回弹进入" : "Poster Block · Zero-Overshoot Reveal",
      spec: `${380 * slowFactor}ms · cubic-bezier(0.2, 0.9, 0.2, 1)`,
      durationMs: 380 * slowFactor,
      accent: "var(--bhs-blue-fill)",
    },
  ];

  return (
    <div
      className={`bhs-root min-h-full w-full overflow-x-hidden ${gridEnabled ? "bhs-rule-grid" : ""}`}
    >
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Asymmetric Constructivist Hero Header */}
        <header
          style={{
            borderColor: "var(--bhs-rule)",
            borderWidth: "var(--bhs-rule-width)",
            backgroundColor: "var(--bhs-bg-elevated)",
            boxShadow: "var(--bhs-shadow-block)",
          }}
          className="mb-8 grid grid-cols-1 border md:grid-cols-12"
        >
          <div className="min-w-0 p-5 sm:p-6 md:col-span-8 md:border-r-[2.5px] md:border-[var(--bhs-rule)]">
            <div className="mb-3 flex flex-wrap items-center gap-2.5">
              <BhsTriadMark className="h-9 w-9" />
              <BhsBadge variant="ink">WF19 · TN-THEME-033</BhsBadge>
              <BhsBadge variant="yellow" shape="circle">
                0PX / 9999PX
              </BhsBadge>
            </div>
            <h1 className="bhs-display text-3xl leading-[1.02] font-extrabold tracking-[-0.03em] uppercase sm:text-4xl">
              {isZh ? "包豪斯原色几何 · 原语实验室" : "BAUHAUS PRIMARY · PRIMITIVES LAB"}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--bhs-ink-secondary)]">
              {isZh
                ? "基于 1919–1933 德绍包豪斯与构成主义海报秩序：2.5px 纯黑结构线、红黄蓝三原色色块、零圆角直角纪律与正圆例外。"
                : "Grounded in 1919–1933 Dessau Bauhaus and Constructivist exhibition posters: 2.5px structural rules, primary crimson/yellow/cobalt blocks, and strict 0px/circle geometry."}
            </p>
          </div>

          <div className="grid min-w-0 grid-cols-3 border-t-[2.5px] border-[var(--bhs-rule)] md:col-span-4 md:border-t-0">
            <div
              style={{ backgroundColor: "var(--bhs-red-fill)", color: "var(--bhs-on-red)" }}
              className="flex flex-col items-center justify-center border-r-[2.5px] border-[var(--bhs-rule)] p-4 text-center"
            >
              <span className="h-8 w-8 border-2 border-current" aria-hidden="true" />
              <span className="bhs-mono mt-2 text-[10px] font-bold tracking-[0.12em]">RED</span>
              <span className="bhs-mono text-[10px] opacity-90">#D62828</span>
            </div>
            <div
              style={{ backgroundColor: "var(--bhs-yellow-fill)", color: "var(--bhs-on-yellow)" }}
              className="flex flex-col items-center justify-center border-r-[2.5px] border-[var(--bhs-rule)] p-4 text-center"
            >
              <svg viewBox="0 0 32 28" className="h-8 w-8" aria-hidden="true">
                <polygon points="16,2 30,26 2,26" fill="currentColor" />
              </svg>
              <span className="bhs-mono mt-2 text-[10px] font-bold tracking-[0.12em]">YEL</span>
              <span className="bhs-mono text-[10px] opacity-90">#F2BE22</span>
            </div>
            <div
              style={{ backgroundColor: "var(--bhs-blue-fill)", color: "var(--bhs-on-blue)" }}
              className="flex flex-col items-center justify-center p-4 text-center"
            >
              <span className="h-8 w-8 rounded-full border-2 border-current" aria-hidden="true" />
              <span className="bhs-mono mt-2 text-[10px] font-bold tracking-[0.12em]">BLU</span>
              <span className="bhs-mono text-[10px] opacity-90">#1D4ED8</span>
            </div>
          </div>
        </header>

        {/* Section 1: 7-State Interactive Controls & Form Boundaries */}
        <section className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <BhsPosterBlock
            title={isZh ? "01 · 原色按钮与七态边界" : "01 · PRIMARY CONTROLS & 7 STATES"}
            code="0PX · 2.5PX RULE"
            accent="ink"
            hatch={hatchEnabled}
            shadow
            className="lg:col-span-7"
          >
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <BhsButton variant="ink">
                <BhsIcon icon={Compass} size="xs" />
                <span>{isZh ? "纯黑主指令" : "Jet Primary"}</span>
              </BhsButton>
              <BhsButton variant="red">
                <BhsIcon icon={Square} size="xs" />
                <span>{isZh ? "包豪斯红" : "Crimson"}</span>
              </BhsButton>
              <BhsButton variant="yellow">
                <BhsIcon icon={Triangle} size="xs" />
                <span>{isZh ? "镉黄高亮" : "Cadmium"}</span>
              </BhsButton>
              <BhsButton variant="blue">
                <BhsIcon icon={ArrowUpRight} size="xs" />
                <span>{isZh ? "钴蓝索引" : "Cobalt"}</span>
              </BhsButton>
              <BhsButton variant="outline">
                <span>{isZh ? "线框按钮" : "Outline"}</span>
              </BhsButton>
            </div>

            <div className="mb-5 flex flex-wrap items-center gap-3 border-t-2 border-[var(--bhs-rule-subtle)] pt-4">
              <BhsButton variant="blue" size="sm" loading={demoLoading} onClick={triggerLoading}>
                <span>
                  {demoLoading
                    ? isZh
                      ? "制版排印中..."
                      : "Typesetting..."
                    : isZh
                      ? "触发加载态"
                      : "Trigger Loading"}
                </span>
              </BhsButton>
              <BhsButton variant="outline" size="sm" disabled>
                <span>{isZh ? "禁用态 · DISABLED" : "DISABLED STATE"}</span>
              </BhsButton>
              <BhsLoader
                size="sm"
                label={isZh ? "几何校准运行中" : "Grid Calibration Active"}
                className="text-[var(--bhs-blue-text)]"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 border-t-2 border-[var(--bhs-rule-subtle)] pt-4 sm:grid-cols-2">
              <BhsInput
                label={isZh ? "工坊档案编号" : "WORKSHOP ARCHIVE ID"}
                mono
                defaultValue="WF19-DESSAU-04"
                hint={isZh ? "标准等宽格式：WF19-XX" : "Tabular spec format: WF19-XX"}
              />
              <BhsInput
                label={isZh ? "校验报错边界态" : "VALIDATION ERROR BOUNDARY"}
                mono
                defaultValue="INVALID-CODE"
                error={
                  showError
                    ? isZh
                      ? "格式不符：需以 WF19- 开头并附带工坊编号。"
                      : "Invalid code: must begin with WF19- followed by workshop index."
                    : undefined
                }
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <BhsModularTabs
                accent="red"
                value={activeTab}
                onChange={setActiveTab}
                items={[
                  { value: "triad", label: isZh ? "三原色" : "Triad", count: 3 },
                  { value: "grid", label: isZh ? "网格线" : "Grid", count: 12 },
                  { value: "states", label: isZh ? "七态" : "States", count: 7 },
                ]}
              />
              <BhsButton size="sm" variant="outline" onClick={() => setShowError((v) => !v)}>
                <span>
                  {showError
                    ? isZh
                      ? "清除报错示例"
                      : "Clear Error"
                    : isZh
                      ? "显示报错示例"
                      : "Show Error"}
                </span>
              </BhsButton>
            </div>
          </BhsPosterBlock>

          <BhsPosterBlock
            title={isZh ? "02 · 构造材质与正圆开关" : "02 · SURFACE & CIRCLE SWITCHES"}
            code="RADIUS: 9999PX"
            accent="yellow"
            shadow
            className="lg:col-span-5"
          >
            <div className="space-y-4">
              <BhsSwitch
                checked={gridEnabled}
                onChange={setGridEnabled}
                accent="blue"
                label={isZh ? "48px 建筑构图辅助网格" : "48px Architectural Drafting Grid"}
                description={
                  isZh
                    ? "在画布底层叠印纯 CSS 几何坐标参考线。"
                    : "Overlay subtle pure-CSS 48px poster construction lines."
                }
              />
              <div className="border-t-2 border-[var(--bhs-rule-subtle)] pt-4">
                <BhsSwitch
                  checked={hatchEnabled}
                  onChange={setHatchEnabled}
                  accent="red"
                  label={isZh ? "构成主义 45° 对角斜纹" : "Constructivist 45° Diagonal Hatch"}
                  description={
                    isZh
                      ? "在主海报区块内启用经典苏联/包豪斯版画斜线纹理。"
                      : "Apply pure-CSS diagonal exhibition print hatching inside blocks."
                  }
                />
              </div>

              <div className="border-t-2 border-[var(--bhs-rule-subtle)] pt-4">
                <div className="bhs-mono mb-2.5 text-[10px] font-bold tracking-[0.14em] uppercase text-[var(--bhs-ink-muted)]">
                  {isZh ? "2PX 工程绘图图标比例" : "2PX DRAFTING ICON SCALE"}
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { icon: Ruler, size: "xs" as const, tag: "14px" },
                    { icon: Grid2x2, size: "sm" as const, tag: "16px" },
                    { icon: LayoutGrid, size: "md" as const, tag: "18px" },
                    { icon: Shapes, size: "lg" as const, tag: "22px" },
                  ].map((item) => (
                    <div
                      key={item.tag}
                      style={{
                        borderColor: "var(--bhs-rule)",
                        backgroundColor: "var(--bhs-bg-surface)",
                      }}
                      className="flex flex-col items-center justify-center border-2 p-2.5"
                    >
                      <BhsIcon icon={item.icon} size={item.size} />
                      <span className="bhs-mono mt-1.5 text-[10px] font-bold">{item.tag}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 border-t-2 border-[var(--bhs-rule-subtle)] pt-4">
                <BhsBadge variant="red">0PX PLATE</BhsBadge>
                <BhsBadge variant="blue" shape="circle">
                  CIRCLE EXCEPTION
                </BhsBadge>
                <BhsBadge variant="yellow">AA+ #111</BhsBadge>
              </div>
            </div>
          </BhsPosterBlock>
        </section>

        {/* Section 2: Clean-Room Constructivist SVG Plate Gallery */}
        <section className="mb-8">
          <BhsPosterBlock
            title={isZh ? "03 · 六枚构成主义几何版画" : "03 · SIX CONSTRUCTIVIST SVG PLATES"}
            code={selectedMotif.toUpperCase()}
            accent="blue"
            shadow
          >
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-5">
                <div
                  style={{
                    borderColor: "var(--bhs-rule)",
                    borderWidth: "var(--bhs-rule-width)",
                  }}
                  className="overflow-hidden border"
                >
                  <BhsGeometricMotif motif={selectedMotif} className="h-52 w-full" />
                </div>
                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="bhs-mono font-bold text-[var(--bhs-blue-text)]">
                    {MOTIF_GALLERY.find((m) => m.id === selectedMotif)?.code}
                  </span>
                  <span className="font-semibold text-[var(--bhs-ink)]">
                    {isZh
                      ? MOTIF_GALLERY.find((m) => m.id === selectedMotif)?.zh
                      : MOTIF_GALLERY.find((m) => m.id === selectedMotif)?.en}
                  </span>
                </div>
              </div>

              <div className="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-7">
                {MOTIF_GALLERY.map((item) => {
                  const active = item.id === selectedMotif;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedMotif(item.id)}
                      style={{
                        borderColor: active ? "var(--bhs-red)" : "var(--bhs-rule)",
                        borderWidth: "2px",
                        backgroundColor: active ? "var(--bhs-yellow-soft)" : "var(--bhs-bg)",
                        borderRadius: "var(--bhs-radius-zero)",
                      }}
                      className="bhs-transition min-w-0 cursor-pointer border p-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bhs-blue)]"
                    >
                      <BhsGeometricMotif
                        motif={item.id}
                        className="h-20 w-full border border-[var(--bhs-rule-subtle)]"
                      />
                      <div className="bhs-mono mt-2 text-[10px] font-bold text-[var(--bhs-ink-muted)]">
                        {item.code}
                      </div>
                      <div className="truncate text-xs font-bold text-[var(--bhs-ink)]">
                        {isZh ? item.zh : item.en}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </BhsPosterBlock>
        </section>

        {/* Section 3: Zero-Overshoot T-Square Motion & Craft Redlines */}
        <section>
          <BhsPosterBlock
            title={
              isZh ? "04 · 零回弹直尺动效与包豪斯戒律" : "04 · T-SQUARE MOTION & BAUHAUS DOCTRINE"
            }
            code="ZERO OVERSHOOT"
            accent="red"
            shadow
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--bhs-ink-secondary)]">
                <BhsIcon icon={SlidersHorizontal} size="sm" />
                <span>
                  {isZh
                    ? "机械直尺减速曲线，严禁弹性弹簧抖动。"
                    : "Architectural T-square deceleration with zero elastic bounce."}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <BhsButton
                  size="sm"
                  variant={slowFactor === 2 ? "yellow" : "outline"}
                  onClick={() => setSlowFactor((f) => (f === 1 ? 2 : 1))}
                >
                  <span>{slowFactor === 2 ? "2× SLOW" : "1× T-SQUARE"}</span>
                </BhsButton>
                <BhsButton
                  size="sm"
                  variant="ink"
                  onClick={() => {
                    setMotionOpen((v) => !v);
                    setMotionRun((r) => r + 1);
                  }}
                >
                  <BhsIcon icon={motionOpen ? RotateCcw : Play} size="xs" />
                  <span>{isZh ? "触发构图位移" : "Run Construction"}</span>
                </BhsButton>
              </div>
            </div>

            <div
              style={{
                borderColor: "var(--bhs-rule)",
                backgroundColor: "var(--bhs-bg)",
              }}
              className="mb-5 divide-y-2 divide-[var(--bhs-rule)] border-2"
            >
              {motionTracks.map((track) => (
                <div
                  key={`${track.id}-${motionRun}`}
                  className="grid grid-cols-1 gap-3 p-3.5 md:grid-cols-12 md:items-center"
                >
                  <div className="min-w-0 md:col-span-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="bhs-mono text-[11px] font-bold text-[var(--bhs-red-text)]">
                        {track.code}
                      </span>
                      <span className="text-xs font-bold text-[var(--bhs-ink)]">{track.label}</span>
                    </div>
                    <div className="bhs-mono mt-0.5 text-[10px] text-[var(--bhs-ink-muted)]">
                      {track.spec}
                    </div>
                  </div>
                  <div className="min-w-0 md:col-span-7">
                    <div
                      style={{
                        borderColor: "var(--bhs-rule)",
                        backgroundColor: "var(--bhs-bg-elevated)",
                      }}
                      className="h-6 w-full overflow-hidden border-2"
                    >
                      <div
                        style={{
                          backgroundColor: track.accent,
                          width: motionOpen ? "88%" : "12%",
                          transitionProperty: "width",
                          transitionDuration: `${track.durationMs}ms`,
                          transitionTimingFunction: "cubic-bezier(0.2, 0.9, 0.2, 1)",
                        }}
                        className="h-full"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div
                style={{
                  borderColor: "var(--bhs-rule)",
                  backgroundColor: "var(--bhs-bg-surface)",
                }}
                className="min-w-0 border-2 p-4"
              >
                <div className="bhs-mono mb-2 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase text-[var(--bhs-blue-text)]">
                  <BhsIcon icon={Sparkles} size="xs" />
                  <span>{isZh ? "包豪斯准绳 · DO" : "MODERNIST DISCIPLINE · DO"}</span>
                </div>
                <p className="text-xs leading-relaxed text-[var(--bhs-ink-secondary)]">
                  {isZh
                    ? "用 2.5px 纯黑结构线切分非对称版块，全站保持 0px 锐利直角与纯几何正圆对比，所有镉黄块配纯黑字、红蓝块配纯白字。"
                    : "Partition asymmetric layouts with 2.5px rules, uphold strict 0px/9999px polarity, pair cadmium yellow fills with #111111 ink, and keep crimson/cobalt fills high-contrast."}
                </p>
              </div>
              <div
                style={{
                  borderColor: "var(--bhs-rule)",
                  backgroundColor: "var(--bhs-bg-surface)",
                }}
                className="min-w-0 border-2 p-4"
              >
                <div className="bhs-mono mb-2 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase text-[var(--bhs-red-text)]">
                  <BhsIcon icon={Layers} size="xs" />
                  <span>{isZh ? "严禁装饰冗余 · DON'T" : "BANNED ORNAMENT · DON'T"}</span>
                </div>
                <p className="text-xs leading-relaxed text-[var(--bhs-ink-secondary)]">
                  {isZh
                    ? "严禁柔和圆角卡片（12px/16px）、高斯模糊投影、渐变玻璃拟态或在暖骨底纸上直接排印浅黄色小号文字。"
                    : "Never apply 12px/16px rounded SaaS cards, blurred drop shadows, frosted glass gradients, or low-contrast yellow text on warm poster bone."}
                </p>
              </div>
            </div>
          </BhsPosterBlock>
        </section>
      </div>
    </div>
  );
}

export default BauhausPrimitivesDemo;
