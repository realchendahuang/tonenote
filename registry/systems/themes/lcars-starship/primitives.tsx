import {
  Activity,
  AlertCircle,
  AlertTriangle,
  Compass,
  Cpu,
  Crosshair,
  Database,
  Gauge,
  Layers,
  Play,
  Radar,
  Radio,
  RefreshCw,
  RotateCcw,
  Shield,
  ShieldAlert,
  SlidersHorizontal,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import * as React from "react";

export type LcarsLocale = "zh" | "en";
export type LcarsCondition = "normal" | "yellow" | "red";
export type LcarsTone = "peach" | "amber" | "lavender" | "sky" | "crimson";

export function lcarsConditionClass(condition: LcarsCondition): string {
  if (condition === "red") return "lcr-red-alert";
  if (condition === "yellow") return "lcr-yellow-alert";
  return "";
}

/**
 * Clean-room geometric Meridian orbital compass emblem for USS Meridian NCC-407.
 * Zero proprietary franchise chevrons or delta insignia.
 */
export function LcarsEmblemMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <circle
        cx="18"
        cy="18"
        r="15"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeDasharray="64 16 14 10"
      />
      <circle cx="18" cy="18" r="9.5" stroke="var(--lcr-elbow-primary)" strokeWidth="2.2" />
      <path
        d="M18 3.5V10.5M18 25.5V32.5M3.5 18H10.5M25.5 18H32.5"
        stroke="var(--lcr-elbow-accent)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <rect x="15" y="15" width="6" height="6" rx="3" fill="var(--lcr-elbow-sky)" />
    </svg>
  );
}

/**
 * Calibrated 1.75px illuminated bridge instrumentation icon wrapper over lucide-react.
 */
export type LcarsIconSize = "xs" | "sm" | "md" | "lg";

const LCR_ICON_SPEC: Record<LcarsIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.85 },
  sm: { px: 16, stroke: 1.75 },
  md: { px: 18, stroke: 1.75 },
  lg: { px: 22, stroke: 1.65 },
};

export function LcarsIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: LcarsIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = LCR_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

const TONE_FILL: Record<LcarsTone, { bg: string; ink: string; text: string; soft: string }> = {
  peach: {
    bg: "var(--lcr-peach)",
    ink: "var(--lcr-on-pill)",
    text: "var(--lcr-peach-text)",
    soft: "var(--lcr-peach-soft)",
  },
  amber: {
    bg: "var(--lcr-amber)",
    ink: "var(--lcr-on-pill)",
    text: "var(--lcr-amber-text)",
    soft: "var(--lcr-amber-soft)",
  },
  lavender: {
    bg: "var(--lcr-lavender)",
    ink: "var(--lcr-on-pill)",
    text: "var(--lcr-lavender-text)",
    soft: "var(--lcr-lavender-soft)",
  },
  sky: {
    bg: "var(--lcr-sky)",
    ink: "var(--lcr-on-pill)",
    text: "var(--lcr-sky-text)",
    soft: "var(--lcr-sky-soft)",
  },
  crimson: {
    bg: "var(--lcr-crimson)",
    ink: "var(--lcr-on-crimson)",
    text: "var(--lcr-crimson-text)",
    soft: "var(--lcr-crimson-soft)",
  },
};

export interface LcarsRailItem {
  code: string;
  label: string;
  tone?: LcarsTone;
  active?: boolean;
  onClick?: () => void;
}

/**
 * Iconic pure-CSS LCARS Asymmetric Swept L-Elbow Console Frame.
 * Features top-left & bottom-left 36px/26px outer swept curves, concave inverse fillet
 * cutouts carved in --lcr-bg-cutout, segmented horizontal cap bars, and left spine rail.
 */
export function LcarsElbowFrame({
  code = "LCARS 407",
  title,
  subtitle,
  footerCode = "NCC-407 · USS MERIDIAN",
  condition = "normal",
  railItems = [],
  headerSlot,
  children,
  className = "",
}: {
  code?: string;
  title?: string;
  subtitle?: string;
  footerCode?: string;
  condition?: LcarsCondition;
  railItems?: LcarsRailItem[];
  headerSlot?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  const isAlert = condition !== "normal";

  return (
    <div className={`w-full min-w-0 ${className}`}>
      {/* TOP SWEPT L-ELBOW + SEGMENTED HEADER BAR */}
      <div className="flex w-full min-w-0 items-stretch">
        {/* Left Swept Elbow Cap */}
        <div
          style={{
            width: "var(--lcr-rail-w)",
            backgroundColor: "var(--lcr-elbow-primary)",
            color: "var(--lcr-elbow-ink)",
          }}
          className="lcr-elbow-tl lcr-transition flex min-h-[48px] shrink-0 flex-col justify-end px-2 pb-1.5 text-right sm:min-h-[56px] sm:px-3 sm:pb-2"
        >
          <span className="lcr-mono truncate text-[9px] font-bold tracking-[0.08em] sm:text-[11px]">
            {code}
          </span>
        </div>

        {/* Right Top Horizontal Rail + Concave Inverse Fillet Cutout */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Segmented Top Bar */}
          <div
            style={{ height: "var(--lcr-bar-h)" }}
            className="flex w-full min-w-0 items-stretch gap-1"
          >
            {/* Primary bridge connecting seamlessly into the elbow */}
            <div
              style={{ backgroundColor: "var(--lcr-elbow-primary)" }}
              className="lcr-transition h-full w-6 shrink-0 sm:w-12"
            />
            {/* Secondary accent pill segment */}
            <div
              style={{
                backgroundColor: "var(--lcr-elbow-accent)",
                color: "var(--lcr-elbow-ink)",
              }}
              className={`lcr-transition hidden h-full items-center px-3 sm:flex ${
                condition === "red" ? "lcr-alert-pulse" : ""
              }`}
            >
              <span className="lcr-mono text-[10px] font-bold tracking-[0.12em]">
                {condition === "red"
                  ? "RED ALERT"
                  : condition === "yellow"
                    ? "YELLOW ALERT"
                    : "407-82.4"}
              </span>
            </div>
            {/* Expanding title or bar rail */}
            {title ? (
              <div className="flex min-w-0 flex-1 items-center justify-between gap-2 px-1.5 sm:px-3">
                <span className="lcr-display truncate text-sm font-bold tracking-[0.08em] text-[var(--lcr-peach-text)] sm:text-lg">
                  {title}
                </span>
                {subtitle ? (
                  <span className="lcr-mono hidden truncate text-[10px] tracking-[0.1em] text-[var(--lcr-ink-muted)] md:inline">
                    {subtitle}
                  </span>
                ) : null}
              </div>
            ) : (
              <div
                style={{ backgroundColor: "var(--lcr-elbow-secondary)" }}
                className="lcr-transition h-full flex-1"
              />
            )}
            {/* Sky Accent Bar + Rounded Right Half-Cap */}
            <div
              style={{ backgroundColor: "var(--lcr-elbow-sky)" }}
              className="lcr-transition hidden h-full w-8 shrink-0 md:block"
            />
            <div
              style={{ backgroundColor: "var(--lcr-elbow-primary)" }}
              className={`lcr-cap-right lcr-transition h-full w-5 shrink-0 sm:w-8 ${
                isAlert ? "lcr-alert-pulse" : ""
              }`}
              aria-hidden="true"
            />
          </div>

          {/* Inner Inverse Fillet Cutout + Optional Header Action Row */}
          <div className="flex min-w-0 flex-1 items-start justify-between gap-2">
            <div
              style={{ backgroundColor: "var(--lcr-elbow-primary)" }}
              className="lcr-fillet-tl lcr-transition"
              aria-hidden="true"
            />
            {headerSlot ? (
              <div className="min-w-0 flex-1 pt-2 pb-1 pl-1 sm:pl-2">{headerSlot}</div>
            ) : null}
          </div>
        </div>
      </div>

      {/* MIDDLE SPINE RAIL + CONSOLE CONTENT VIEWPORT */}
      <div className="mt-1 flex w-full min-w-0 items-stretch">
        {/* Vertical Left LCARS Spine Column */}
        <div style={{ width: "var(--lcr-rail-w)" }} className="flex shrink-0 flex-col gap-1">
          {railItems.length > 0
            ? railItems.map((item, idx) => {
                const toneKey: LcarsTone =
                  condition === "red"
                    ? "crimson"
                    : condition === "yellow"
                      ? "amber"
                      : (item.tone ??
                        (idx % 3 === 0 ? "lavender" : idx % 3 === 1 ? "amber" : "sky"));
                const styleObj = TONE_FILL[toneKey];
                const railStyle: React.CSSProperties = {
                  backgroundColor: styleObj.bg,
                  color: styleObj.ink,
                  opacity: item.active === false ? 0.78 : 1,
                };
                const railInner = (
                  <>
                    <span className="lcr-mono truncate text-[8.5px] font-bold tracking-[0.06em] sm:text-[10px]">
                      {item.code}
                    </span>
                    <span className="lcr-display hidden truncate text-[11px] leading-tight font-bold sm:block">
                      {item.label}
                    </span>
                  </>
                );
                if (item.onClick) {
                  return (
                    <button
                      key={item.code}
                      type="button"
                      onClick={item.onClick}
                      style={railStyle}
                      className="lcr-transition flex min-h-[38px] w-full cursor-pointer flex-col justify-end px-1.5 py-1.5 text-right hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lcr-sky)] sm:min-h-[44px] sm:px-3"
                    >
                      {railInner}
                    </button>
                  );
                }
                return (
                  <div
                    key={item.code}
                    style={railStyle}
                    className="lcr-transition flex min-h-[38px] w-full flex-col justify-end px-1.5 py-1.5 text-right sm:min-h-[44px] sm:px-3"
                  >
                    {railInner}
                  </div>
                );
              })
            : null}

          {/* Lower Spine Stretch Block */}
          <div
            style={{
              backgroundColor: "var(--lcr-elbow-secondary)",
              color: "var(--lcr-elbow-ink)",
            }}
            className="lcr-transition flex min-h-[28px] flex-1 flex-col justify-end px-1.5 pb-1.5 text-right sm:px-3"
          >
            <span className="lcr-mono truncate text-[8px] font-bold opacity-80 sm:text-[9.5px]">
              SYS-04
            </span>
          </div>
        </div>

        {/* Recessed Main Console Viewport */}
        <div className="min-w-0 flex-1 py-2 pl-3 sm:py-3 sm:pl-6">{children}</div>
      </div>

      {/* BOTTOM SWEPT L-ELBOW + SEGMENTED FOOTER BAR */}
      <div className="mt-1 flex w-full min-w-0 items-stretch">
        {/* Bottom-Left Swept Elbow Cap */}
        <div
          style={{
            width: "var(--lcr-rail-w)",
            backgroundColor: "var(--lcr-elbow-secondary)",
            color: "var(--lcr-elbow-ink)",
          }}
          className="lcr-elbow-bl lcr-transition flex min-h-[38px] shrink-0 flex-col justify-start px-2 pt-1.5 text-right sm:min-h-[44px] sm:px-3 sm:pt-2"
        >
          <span className="lcr-mono truncate text-[8.5px] font-bold tracking-[0.08em] sm:text-[10px]">
            407-END
          </span>
        </div>

        {/* Right Bottom Concave Inverse Fillet + Segmented Footer Rail */}
        <div className="flex min-w-0 flex-1 flex-col justify-end">
          <div className="flex items-end">
            <div
              style={{ backgroundColor: "var(--lcr-elbow-secondary)" }}
              className="lcr-fillet-bl lcr-transition"
              aria-hidden="true"
            />
          </div>
          <div className="flex h-[18px] w-full min-w-0 items-stretch gap-1 sm:h-[20px]">
            <div
              style={{ backgroundColor: "var(--lcr-elbow-secondary)" }}
              className="lcr-transition h-full w-8 shrink-0 sm:w-14"
            />
            <div
              style={{ backgroundColor: "var(--lcr-elbow-sky)" }}
              className="lcr-transition h-full w-10 shrink-0 sm:w-20"
            />
            <div className="flex min-w-0 flex-1 items-center justify-end px-2">
              <span className="lcr-mono truncate text-[9.5px] font-semibold tracking-[0.12em] uppercase text-[var(--lcr-ink-muted)] sm:text-[10px]">
                {footerCode}
              </span>
            </div>
            <div
              style={{ backgroundColor: "var(--lcr-elbow-accent)" }}
              className="lcr-transition hidden h-full w-12 shrink-0 sm:block"
            />
            <div
              style={{ backgroundColor: "var(--lcr-elbow-primary)" }}
              className="lcr-cap-right lcr-transition h-full w-5 shrink-0 sm:w-8"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Solid-state optical scanner loader (honors prefers-reduced-motion).
 */
export function LcarsLoader({
  size = "sm",
  label,
  className = "",
}: {
  size?: "xs" | "sm" | "md";
  label?: string;
  className?: string;
}) {
  const trackCls = size === "xs" ? "h-2 w-10" : size === "md" ? "h-3 w-20" : "h-2.5 w-14";

  return (
    <span
      role="status"
      aria-live="polite"
      className={`lcr-mono inline-flex items-center gap-2 text-xs text-[var(--lcr-sky-text)] ${className}`}
    >
      <span
        style={{
          backgroundColor: "var(--lcr-rule)",
        }}
        className={`lcr-pill relative inline-block shrink-0 overflow-hidden ${trackCls}`}
        aria-hidden="true"
      >
        <span
          style={{ backgroundColor: "currentColor" }}
          className="lcr-bar-scan lcr-pill absolute inset-y-0 left-0 w-1/3"
        />
      </span>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

/**
 * Iconic LCARS Capacitive Pill / Half-Cap Command Button.
 * Supports full 7-state boundaries: hover, active, focus-visible, loading (aria-busy), disabled.
 */
export interface LcarsPillButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: LcarsTone | "outline";
  shape?: "pill" | "cap-left" | "cap-right" | "block";
  size?: "sm" | "md";
  code?: string;
  loading?: boolean;
}

export function LcarsPillButton({
  tone = "peach",
  shape = "pill",
  size = "md",
  code,
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: LcarsPillButtonProps) {
  const shapeClass =
    shape === "cap-left"
      ? "lcr-cap-left"
      : shape === "cap-right"
        ? "lcr-cap-right"
        : shape === "block"
          ? "rounded-[2px]"
          : "lcr-pill";

  const sizeClass =
    size === "sm" ? "h-9 px-3.5 text-xs tracking-[0.06em]" : "h-10 px-4 text-xs tracking-[0.08em]";

  const isOutline = tone === "outline";
  const toneData = isOutline ? null : TONE_FILL[tone];

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={
        isOutline
          ? {
              borderColor: "var(--lcr-rule-strong)",
              backgroundColor: "transparent",
              color: "var(--lcr-ink)",
            }
          : {
              borderColor: toneData?.bg,
              backgroundColor: toneData?.bg,
              color: toneData?.ink,
            }
      }
      className={[
        "lcr-transition lcr-display inline-flex cursor-pointer select-none items-center justify-center gap-2 border font-bold uppercase whitespace-nowrap",
        isOutline
          ? "hover:border-[var(--lcr-peach)] hover:text-[var(--lcr-peach-text)]"
          : "hover:brightness-110 active:scale-[0.98]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lcr-sky)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        shapeClass,
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <LcarsLoader size="xs" className="text-current" /> : null}
      {code ? <span className="lcr-mono text-[10px] font-semibold opacity-80">{code}</span> : null}
      <span className="inline-flex items-center gap-1.5">{children}</span>
    </button>
  );
}

/**
 * Accessible LCARS Console Input with error (aria-invalid + role="alert"), hint, and disabled states.
 */
export interface LcarsInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  code?: string;
  error?: string;
  hint?: string;
  mono?: boolean;
}

export function LcarsInput({
  id,
  label,
  code,
  error,
  hint,
  mono = false,
  className = "",
  ...props
}: LcarsInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0">
      {label ? (
        <label
          htmlFor={inputId}
          className="mb-1.5 flex items-center justify-between gap-2 text-[11px] font-bold tracking-[0.08em] uppercase"
        >
          <span className="lcr-display text-[var(--lcr-amber-text)]">{label}</span>
          {code ? (
            <span className="lcr-mono text-[10px] text-[var(--lcr-ink-muted)]">{code}</span>
          ) : null}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        style={{
          borderColor: error ? "var(--lcr-crimson)" : "var(--lcr-rule-strong)",
          backgroundColor: "var(--lcr-bg)",
          color: "var(--lcr-ink)",
          borderRadius: "var(--lcr-radius-block)",
        }}
        className={[
          "lcr-transition h-10 w-full border-2 border-l-8 px-3 text-sm placeholder:text-[var(--lcr-ink-muted)]",
          error ? "border-l-[var(--lcr-crimson)]" : "border-l-[var(--lcr-peach)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lcr-sky)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          mono ? "lcr-mono text-xs" : "",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 inline-flex items-start gap-1.5 text-xs font-medium text-[var(--lcr-crimson-text)]"
        >
          <LcarsIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-1 text-[11px] text-[var(--lcr-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Calibrated AA LCARS Status Badge (strictly inline-flex items-center gap-1.5).
 */
export function LcarsBadge({
  children,
  tone = "peach",
  solid = false,
  className = "",
}: {
  children: React.ReactNode;
  tone?: LcarsTone | "muted";
  solid?: boolean;
  className?: string;
}) {
  if (tone === "muted") {
    return (
      <span
        style={{
          borderColor: "var(--lcr-rule-strong)",
          backgroundColor: "var(--lcr-bg-surface)",
          color: "var(--lcr-ink-secondary)",
        }}
        className={`lcr-pill lcr-mono inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.1em] uppercase whitespace-nowrap ${className}`}
      >
        {children}
      </span>
    );
  }

  const t = TONE_FILL[tone];
  return (
    <span
      style={
        solid
          ? {
              borderColor: t.bg,
              backgroundColor: t.bg,
              color: t.ink,
            }
          : {
              borderColor: t.bg,
              backgroundColor: t.soft,
              color: t.text,
            }
      }
      className={`lcr-pill lcr-mono inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[10px] font-bold tracking-[0.1em] uppercase whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Capacitive LCARS Capsule Toggle Switch (role="switch").
 */
export function LcarsToggle({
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
        borderColor: checked ? "var(--lcr-peach)" : "var(--lcr-rule-strong)",
        backgroundColor: checked ? "var(--lcr-peach-soft)" : "var(--lcr-bg)",
      }}
      className="lcr-pill lcr-transition relative inline-flex h-6 w-12 shrink-0 cursor-pointer items-center border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lcr-sky)]"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--lcr-peach)" : "var(--lcr-ink-muted)",
          transform: checked ? "translateX(24px)" : "translateX(0px)",
          transition: "transform var(--lcr-dur-snap) var(--lcr-ease-lcars)",
        }}
        className="lcr-pill block h-4 w-4"
      />
    </button>
  );
}

/**
 * Segmented LCARS Horizontal Telemetry Status Bar.
 */
export function LcarsStatusBar({
  label,
  code,
  value,
  unit = "%",
  tone = "peach",
  sublabel,
  className = "",
}: {
  label: string;
  code?: string;
  value: number;
  unit?: string;
  tone?: LcarsTone;
  sublabel?: string;
  className?: string;
}) {
  const clamped = Math.max(0, Math.min(100, value));
  const t = TONE_FILL[tone];

  return (
    <div className={`min-w-0 ${className}`}>
      <div className="mb-1 flex items-baseline justify-between gap-2">
        <div className="flex min-w-0 items-baseline gap-2">
          {code ? (
            <span style={{ color: t.text }} className="lcr-mono shrink-0 text-[10px] font-bold">
              {code}
            </span>
          ) : null}
          <span className="lcr-display truncate text-xs font-bold tracking-[0.06em] text-[var(--lcr-ink)]">
            {label}
          </span>
        </div>
        <span style={{ color: t.text }} className="lcr-mono shrink-0 text-xs font-bold">
          {clamped.toFixed(0)}
          {unit}
        </span>
      </div>
      <div
        style={{
          backgroundColor: "var(--lcr-bg-elevated)",
          borderColor: "var(--lcr-rule)",
        }}
        className="lcr-pill relative h-3.5 w-full overflow-hidden border"
      >
        <div
          style={{
            width: `${clamped}%`,
            backgroundColor: t.bg,
            transition: "width var(--lcr-dur-sweep) var(--lcr-ease-lcars)",
          }}
          className="lcr-segment-track h-full"
        />
      </div>
      {sublabel ? (
        <div className="lcr-mono mt-1 text-[10px] text-[var(--lcr-ink-muted)]">{sublabel}</div>
      ) : null}
    </div>
  );
}

/**
 * Iconic LCARS Multi-Column Tabular Telemetry Matrix with interactive channel selection
 * and one-click subspace cycle refresh.
 */
const DEFAULT_MATRIX_ROWS = [
  ["407-019", "882-410", "004-912", "771-304", "192-845"],
  ["615-220", "309-774", "948-113", "220-658", "504-119"],
  ["118-904", "441-528", "763-081", "890-442", "337-601"],
  ["902-317", "156-890", "407-552", "624-198", "815-730"],
];

export function LcarsTelemetryMatrix({
  locale = "zh",
  compact = false,
  condition = "normal",
  className = "",
}: {
  locale?: LcarsLocale;
  compact?: boolean;
  condition?: LcarsCondition;
  className?: string;
}) {
  const isZh = locale === "zh";
  const [seed, setSeed] = React.useState(0);
  const [activeCell, setActiveCell] = React.useState<{ r: number; c: number }>({ r: 0, c: 2 });

  const rows = React.useMemo(() => {
    const visibleRows = compact ? DEFAULT_MATRIX_ROWS.slice(0, 3) : DEFAULT_MATRIX_ROWS;
    if (seed === 0) return visibleRows;
    return visibleRows.map((row, ri) =>
      row.map((_, ci) => {
        const a = String(((seed * 137 + ri * 73 + ci * 41 + 407) % 899) + 100);
        const b = String(((seed * 251 + ri * 59 + ci * 97 + 112) % 899) + 100);
        return `${a}-${b}`;
      })
    );
  }, [seed, compact]);

  const colTones: LcarsTone[] =
    condition === "red"
      ? ["crimson", "peach", "crimson", "amber", "crimson"]
      : condition === "yellow"
        ? ["amber", "peach", "amber", "sky", "amber"]
        : ["peach", "amber", "sky", "lavender", "peach"];

  const selectedCode = rows[activeCell.r]?.[activeCell.c] ?? rows[0][0];

  return (
    <div
      style={{
        backgroundColor: "var(--lcr-screen-bg)",
        borderColor: "var(--lcr-screen-rule)",
      }}
      className={`min-w-0 rounded-[4px] border p-3 ${className}`}
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            style={{
              backgroundColor:
                condition === "red"
                  ? "var(--lcr-crimson)"
                  : condition === "yellow"
                    ? "var(--lcr-amber)"
                    : "var(--lcr-sky)",
            }}
            className="lcr-pill lcr-data-flicker h-2 w-4"
            aria-hidden="true"
          />
          <span className="lcr-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--lcr-screen-muted)]">
            {isZh ? `遥测信道 · LOCK ${selectedCode}` : `TELEMETRY MATRIX · LOCK ${selectedCode}`}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setSeed((s) => s + 1)}
          style={{
            backgroundColor: "var(--lcr-elbow-accent)",
            color: "var(--lcr-elbow-ink)",
          }}
          className="lcr-pill lcr-mono lcr-transition inline-flex cursor-pointer items-center gap-1 px-2.5 py-0.5 text-[10px] font-bold uppercase hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lcr-sky)]"
        >
          <LcarsIcon icon={RefreshCw} size="xs" />
          <span>{isZh ? "刷新序列" : "CYCLE"}</span>
        </button>
      </div>

      <div className="grid grid-cols-3 gap-1 sm:grid-cols-5">
        {rows.map((row, ri) =>
          row.map((val, ci) => {
            const isSelected = activeCell.r === ri && activeCell.c === ci;
            const toneKey = colTones[ci % colTones.length];
            const colorMap: Record<LcarsTone, string> = {
              peach: "var(--lcr-screen-peach)",
              amber: "var(--lcr-screen-amber)",
              lavender: "var(--lcr-screen-lavender)",
              sky: "var(--lcr-screen-sky)",
              crimson: "var(--lcr-screen-crimson)",
            };
            const fillMap: Record<LcarsTone, string> = {
              peach: "var(--lcr-peach)",
              amber: "var(--lcr-amber)",
              lavender: "var(--lcr-lavender)",
              sky: "var(--lcr-sky)",
              crimson: "var(--lcr-crimson)",
            };
            return (
              <button
                key={`${ri}-${ci}`}
                type="button"
                onClick={() => setActiveCell({ r: ri, c: ci })}
                style={
                  isSelected
                    ? {
                        backgroundColor: fillMap[toneKey],
                        color:
                          toneKey === "crimson" ? "var(--lcr-on-crimson)" : "var(--lcr-on-pill)",
                      }
                    : {
                        backgroundColor: "var(--lcr-screen-surface)",
                        color: colorMap[toneKey],
                      }
                }
                className="lcr-mono lcr-transition cursor-pointer rounded-[2px] px-1.5 py-1 text-right text-[11px] font-semibold tracking-[0.04em] hover:brightness-125 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--lcr-sky)]"
              >
                {val}
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}

/**
 * Iconic Bridge Condition Switcher: Normal Cruise / Yellow Alert / Red Alert.
 */
export function LcarsAlertSwitch({
  condition,
  onChange,
  locale = "zh",
}: {
  condition: LcarsCondition;
  onChange: (next: LcarsCondition) => void;
  locale?: LcarsLocale;
}) {
  const isZh = locale === "zh";
  const modes: {
    id: LcarsCondition;
    label: string;
    shape: "cap-left" | "block" | "cap-right";
    activeBg: string;
    activeInk: string;
  }[] = [
    {
      id: "normal",
      label: isZh ? "常规巡航" : "NORMAL",
      shape: "cap-left",
      activeBg: "var(--lcr-sky)",
      activeInk: "var(--lcr-on-pill)",
    },
    {
      id: "yellow",
      label: isZh ? "黄色戒备" : "YELLOW",
      shape: "block",
      activeBg: "var(--lcr-amber)",
      activeInk: "var(--lcr-on-pill)",
    },
    {
      id: "red",
      label: isZh ? "红色警报" : "RED ALERT",
      shape: "cap-right",
      activeBg: "var(--lcr-crimson)",
      activeInk: "var(--lcr-on-crimson)",
    },
  ];

  return (
    <div
      role="radiogroup"
      aria-label={isZh ? "舰桥戒备状态" : "Bridge Alert Condition"}
      className="inline-flex max-w-full flex-wrap items-center gap-1"
    >
      {modes.map((m) => {
        const active = condition === m.id;
        const shapeCls =
          m.shape === "cap-left"
            ? "lcr-cap-left"
            : m.shape === "cap-right"
              ? "lcr-cap-right"
              : "rounded-[2px]";

        return (
          <button
            key={m.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(m.id)}
            style={
              active
                ? {
                    backgroundColor: m.activeBg,
                    color: m.activeInk,
                    borderColor: m.activeBg,
                  }
                : {
                    backgroundColor: "var(--lcr-bg-surface)",
                    color: "var(--lcr-ink-secondary)",
                    borderColor: "var(--lcr-rule-strong)",
                  }
            }
            className={[
              "lcr-transition lcr-display inline-flex h-8 cursor-pointer items-center gap-1.5 border px-3 text-[11px] font-bold tracking-[0.08em] uppercase whitespace-nowrap",
              "hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lcr-sky)]",
              shapeCls,
            ].join(" ")}
          >
            {m.id === "red" && active ? (
              <span
                className="lcr-alert-pulse h-1.5 w-1.5 rounded-full bg-current"
                aria-hidden="true"
              />
            ) : null}
            <span>{m.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/**
 * Full Interactive Primitives Lab for LCARS Starship Console (TN-THEME-027).
 */
export function LcarsStarshipPrimitivesDemo({ locale = "zh" }: { locale?: LcarsLocale } = {}) {
  const isZh = locale === "zh";

  const [condition, setCondition] = React.useState<LcarsCondition>("normal");
  const [selectedRail, setSelectedRail] = React.useState("01-ELBOW");
  const [warpLevel, setWarpLevel] = React.useState(88);
  const [shieldLevel, setShieldLevel] = React.useState(94);
  const [sensorLevel, setSensorLevel] = React.useState(76);
  const [slowFactor, setSlowFactor] = React.useState<1 | 2>(1);
  const [sweepActive, setSweepActive] = React.useState(true);
  const [sweepCount, setSweepCount] = React.useState(0);
  const [beepCue, setBeepCue] = React.useState(true);

  const SWATCHES = [
    {
      token: "--lcr-bg",
      label: isZh ? "舰桥纯黑 / 日间星图白" : "Bridge Void / Daylight Chart",
      hex: "#000000 / #F4EFE6",
      note: isZh ? "主画布与弯管内凹裁切色" : "Primary Canvas & Fillet Cutout",
    },
    {
      token: "--lcr-peach",
      label: isZh ? "LCARS 蜜桃橙" : "LCARS Peach",
      hex: "#FF9966 (TEXT #9E3F0F)",
      note: isZh ? "主弯管与指令胶囊 (>8.2:1)" : "Primary Elbow & Pill (>8.2:1)",
    },
    {
      token: "--lcr-amber",
      label: isZh ? "遥测琥珀黄" : "Telemetry Amber",
      hex: "#FFAA00 (TEXT #7D4B00)",
      note: isZh ? "辅轨分段与黄色戒备" : "Secondary Rail & Yellow Alert",
    },
    {
      token: "--lcr-lavender",
      label: isZh ? "子空间薰衣草" : "Subspace Lavender",
      hex: "#CC99CC (TEXT #6F3B78)",
      note: isZh ? "下弯管脊柱与科学分区" : "Lower Spine & Science Bank",
    },
    {
      token: "--lcr-sky",
      label: isZh ? "星图天际蓝" : "Sensor Sky",
      hex: "#99CCFF (TEXT #1A558C)",
      note: isZh ? "传感器焦点与航向读数" : "Focus Ring & Astrometrics",
    },
    {
      token: "--lcr-crimson",
      label: isZh ? "红色警报绯红" : "Red Alert Crimson",
      hex: "#CC4444 / #B82929",
      note: isZh ? "红色警报与表单异常告警" : "Red Alert & Error Boundary",
    },
  ];

  const MOTION_TRACKS = [
    {
      id: "snap",
      code: "90MS",
      label: isZh ? "电容胶囊瞬时锁存" : "Capacitive Pill Latch",
      spec: "90ms · --lcr-dur-snap · zero bounce",
      durationMs: 90 * slowFactor,
      accent: "var(--lcr-peach)",
    },
    {
      id: "sweep",
      code: "220MS",
      label: isZh ? "遥测分段光条展开" : "Segmented Telemetry Sweep",
      spec: "220ms · --lcr-dur-sweep · linear settle",
      durationMs: 220 * slowFactor,
      accent: "var(--lcr-sky)",
    },
    {
      id: "alert",
      code: "340MS",
      label: isZh ? "三级戒备色轨切换" : "Bridge Alert Condition Shift",
      spec: "340ms · --lcr-dur-alert · chromatic lock",
      durationMs: 340 * slowFactor,
      accent: "var(--lcr-amber)",
    },
    {
      id: "scan",
      code: "600MS",
      label: isZh ? "长程传感器扇区回扫" : "Subspace Sector Scan Pass",
      spec: "600ms · --lcr-ease-lcars · isolinear bus",
      durationMs: 600 * slowFactor,
      accent: "var(--lcr-lavender)",
    },
  ];

  return (
    <div
      className={`lcr-root min-h-full w-full overflow-x-hidden ${lcarsConditionClass(condition)}`}
    >
      <div className="mx-auto max-w-[1200px] px-3 py-6 sm:px-6 sm:py-10">
        <LcarsElbowFrame
          code="LCARS 407"
          title={isZh ? "子午号星舰 · LCARS 原语实验室" : "USS MERIDIAN · LCARS PRIMITIVES LAB"}
          subtitle="TN-THEME-027 · STARDATE 40782.4"
          footerCode="LCARS 407.8 // CLEAN-ROOM PRIMITIVES SPECIMEN"
          condition={condition}
          railItems={[
            {
              code: "01-ELBOW",
              label: isZh ? "弯管几何" : "ELBOWS",
              tone: "peach",
              active: selectedRail === "01-ELBOW",
              onClick: () => setSelectedRail("01-ELBOW"),
            },
            {
              code: "02-COLOR",
              label: isZh ? "色板校准" : "PALETTE",
              tone: "amber",
              active: selectedRail === "02-COLOR",
              onClick: () => setSelectedRail("02-COLOR"),
            },
            {
              code: "03-PILLS",
              label: isZh ? "胶囊原语" : "CONTROLS",
              tone: "lavender",
              active: selectedRail === "03-PILLS",
              onClick: () => setSelectedRail("03-PILLS"),
            },
            {
              code: "04-OPTIC",
              label: isZh ? "等线动效" : "MOTION",
              tone: "sky",
              active: selectedRail === "04-OPTIC",
              onClick: () => setSelectedRail("04-OPTIC"),
            },
          ]}
          headerSlot={
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <LcarsBadge tone="peach">
                  <LcarsIcon icon={Cpu} size="xs" />
                  <span>TN-THEME-027</span>
                </LcarsBadge>
                <LcarsBadge tone="sky">
                  <span>
                    {isZh ? `当前焦点：${selectedRail}` : `ACTIVE CHANNEL: ${selectedRail}`}
                  </span>
                </LcarsBadge>
              </div>
              <LcarsAlertSwitch condition={condition} onChange={setCondition} locale={locale} />
            </div>
          }
        >
          {/* SECTION 01: Live Telemetry Matrix & Segmented Status Bars */}
          <section className="mb-10">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
              <div className="min-w-0">
                <span className="lcr-mono text-[10px] font-bold tracking-[0.14em] uppercase text-[var(--lcr-amber-text)]">
                  {isZh
                    ? "01 · 弯管框架与实时遥测矩阵"
                    : "01 · SWEPT ELBOW FRAME & TELEMETRY MATRIX"}
                </span>
                <h1 className="lcr-display mt-1 text-2xl font-bold text-[var(--lcr-ink)] sm:text-3xl">
                  {isZh
                    ? "非对称弯管 × 等宽数字遥测 × 分段能量条"
                    : "Asymmetric L-Elbows × Numeric Matrix × Segmented Bars"}
                </h1>
              </div>
              <LcarsPillButton
                size="sm"
                tone="sky"
                shape="pill"
                onClick={() => {
                  setWarpLevel((v) => (v >= 95 ? 64 : v + 11));
                  setShieldLevel((v) => (v >= 96 ? 72 : v + 8));
                  setSensorLevel((v) => (v >= 94 ? 58 : v + 14));
                }}
              >
                <LcarsIcon icon={Zap} size="xs" />
                <span>{isZh ? "调制曲速读数" : "PULSE TELEMETRY"}</span>
              </LcarsPillButton>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-7">
                <LcarsTelemetryMatrix locale={locale} condition={condition} />
              </div>
              <div
                style={{
                  backgroundColor: "var(--lcr-bg-surface)",
                  borderColor: "var(--lcr-rule)",
                }}
                className="min-w-0 space-y-3.5 rounded-[4px] border p-4 lg:col-span-5"
              >
                <LcarsStatusBar
                  code="EPS-01"
                  label={isZh ? "曲速核心输出" : "WARP CORE OUTPUT"}
                  value={warpLevel}
                  tone={condition === "red" ? "crimson" : "peach"}
                />
                <LcarsStatusBar
                  code="DEF-04"
                  label={isZh ? "主偏导护盾矩阵" : "DEFLECTOR SHIELD GRID"}
                  value={shieldLevel}
                  tone={condition === "yellow" ? "amber" : "sky"}
                />
                <LcarsStatusBar
                  code="SEN-09"
                  label={isZh ? "子空间长程阵列" : "SUBSPACE SENSOR ARRAY"}
                  value={sensorLevel}
                  tone="lavender"
                />
              </div>
            </div>
          </section>

          {/* SECTION 02: Dual-Mode Spectral Palette & AA Calibration */}
          <section style={{ borderColor: "var(--lcr-rule)" }} className="mb-10 border-t pt-8">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
              <div className="min-w-0">
                <span className="lcr-mono text-[10px] font-bold tracking-[0.14em] uppercase text-[var(--lcr-peach-text)]">
                  {isZh ? "02 · 双模式高对比光谱纪律" : "02 · DUAL-MODE SPECTRAL PALETTE"}
                </span>
                <h2 className="lcr-display mt-1 text-xl font-bold text-[var(--lcr-ink)] sm:text-2xl">
                  {isZh
                    ? "纯黑舰桥控制台 × 日间星图 AA 文本校准"
                    : "Pitch-Black Bridge Void × Daylight Chart AA Calibration"}
                </h2>
              </div>
              <LcarsBadge
                tone={
                  condition === "red" ? "crimson" : condition === "yellow" ? "amber" : "lavender"
                }
              >
                <span>
                  {condition === "red"
                    ? isZh
                      ? "状态：红色警报覆盖"
                      : "CONDITION: RED ALERT"
                    : condition === "yellow"
                      ? isZh
                        ? "状态：黄色戒备"
                        : "CONDITION: YELLOW ALERT"
                      : isZh
                        ? "状态：常规巡航"
                        : "CONDITION: NORMAL"}
                </span>
              </LcarsBadge>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {SWATCHES.map((sw) => (
                <div
                  key={sw.token}
                  style={{
                    borderColor: "var(--lcr-rule)",
                    backgroundColor: "var(--lcr-bg-surface)",
                  }}
                  className="flex min-w-0 items-center gap-3 rounded-[4px] border p-3.5"
                >
                  <span
                    style={{
                      backgroundColor: `var(${sw.token})`,
                      borderColor: "var(--lcr-rule-strong)",
                    }}
                    className="lcr-cap-left h-11 w-10 shrink-0 border"
                  />
                  <div className="min-w-0">
                    <div className="lcr-display truncate text-sm font-bold text-[var(--lcr-ink)]">
                      {sw.label}
                    </div>
                    <div className="lcr-mono truncate text-[10px] font-semibold text-[var(--lcr-amber-text)]">
                      {sw.hex}
                    </div>
                    <div className="truncate text-[11px] text-[var(--lcr-ink-muted)]">
                      {sw.note}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 03: Pill Shapes, 7-State Boundaries & 1.75px Bridge Icons */}
          <section style={{ borderColor: "var(--lcr-rule)" }} className="mb-10 border-t pt-8">
            <div className="mb-4">
              <span className="lcr-mono text-[10px] font-bold tracking-[0.14em] uppercase text-[var(--lcr-lavender-text)]">
                {isZh
                  ? "03 · 胶囊指令控件、7 态边界与 1.75PX 舰桥图标"
                  : "03 · CAPACITIVE PILLS, 7-STATE BOUNDARIES & 1.75PX ICONS"}
              </span>
              <h2 className="lcr-display mt-1 text-xl font-bold text-[var(--lcr-ink)] sm:text-2xl">
                {isZh
                  ? "半圆端帽按钮、错误态校验与仪器图标矩阵"
                  : "Half-Cap Controls, Validation Boundaries & Icon Specimen"}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div
                style={{
                  borderColor: "var(--lcr-rule)",
                  backgroundColor: "var(--lcr-bg-surface)",
                }}
                className="min-w-0 space-y-4 rounded-[4px] border p-4 lg:col-span-6"
              >
                <div className="flex flex-wrap gap-2">
                  <LcarsPillButton tone="peach" shape="cap-left" code="01">
                    {isZh ? "启动曲速" : "ENGAGE"}
                  </LcarsPillButton>
                  <LcarsPillButton tone="amber" shape="block" code="02">
                    {isZh ? "护盾同步" : "SHIELDS"}
                  </LcarsPillButton>
                  <LcarsPillButton tone="lavender" shape="cap-right" code="03">
                    {isZh ? "子空间通信" : "COMMS"}
                  </LcarsPillButton>
                  <LcarsPillButton tone="sky" shape="pill">
                    <LcarsIcon icon={Radar} size="xs" />
                    <span>{isZh ? "扇区扫描" : "SCAN"}</span>
                  </LcarsPillButton>
                  <LcarsPillButton tone="crimson" shape="pill">
                    <LcarsIcon icon={ShieldAlert} size="xs" />
                    <span>{isZh ? "全舰戒备" : "RED ALERT"}</span>
                  </LcarsPillButton>
                  <LcarsPillButton tone="peach" shape="pill" loading>
                    <span>{isZh ? "检索星图" : "QUERYING"}</span>
                  </LcarsPillButton>
                  <LcarsPillButton tone="outline" shape="pill" disabled>
                    <span>{isZh ? "核心锁定" : "LOCKED"}</span>
                  </LcarsPillButton>
                </div>

                <div
                  style={{ borderColor: "var(--lcr-rule)" }}
                  className="space-y-3 border-t pt-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <LcarsLoader
                      size="sm"
                      label={
                        isZh ? "等线性处理器总线同步中 · 407.8" : "ISOLINEAR BUS SYNCING · 407.8"
                      }
                    />
                    <div className="inline-flex items-center gap-2">
                      <span className="lcr-mono text-[10px] text-[var(--lcr-ink-muted)]">
                        {isZh ? "触控音阶" : "CHIRP"}
                      </span>
                      <LcarsToggle
                        checked={beepCue}
                        onChange={setBeepCue}
                        ariaLabel={isZh ? "切换控制台提示音" : "Toggle console audio chirp"}
                      />
                    </div>
                  </div>

                  <LcarsInput
                    label={
                      isZh
                        ? "指令权限编码（Error 边界示例）"
                        : "COMMAND REGISTRY CODE (ERROR BOUNDARY)"
                    }
                    code="NCC-407-*"
                    value="NCC-???"
                    readOnly
                    mono
                    error={
                      isZh
                        ? "舰员编码格式异常：必须以 NCC-407- 开头并附带 3 位以上权限后缀。"
                        : "Invalid command code: must start with NCC-407- followed by at least 3 characters."
                    }
                  />
                </div>
              </div>

              <div
                style={{
                  borderColor: "var(--lcr-rule)",
                  backgroundColor: "var(--lcr-bg-surface)",
                }}
                className="min-w-0 rounded-[4px] border p-4 lg:col-span-6"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="lcr-mono text-[10px] font-bold tracking-[0.12em] uppercase text-[var(--lcr-ink-muted)]">
                    {isZh ? "1.75PX 星舰仪表图标矩阵" : "1.75PX BRIDGE INSTRUMENT ICON MATRIX"}
                  </span>
                  <LcarsEmblemMark className="h-6 w-6 text-[var(--lcr-ink)]" />
                </div>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {[
                    { icon: Radar, label: "SENSORS", tone: "var(--lcr-sky-text)" },
                    { icon: Shield, label: "SHIELDS", tone: "var(--lcr-peach-text)" },
                    { icon: Gauge, label: "WARP", tone: "var(--lcr-amber-text)" },
                    { icon: Compass, label: "HELM", tone: "var(--lcr-lavender-text)" },
                    { icon: Cpu, label: "CORE", tone: "var(--lcr-sky-text)" },
                    { icon: Radio, label: "SUBSPACE", tone: "var(--lcr-peach-text)" },
                    { icon: Database, label: "LIBRARY", tone: "var(--lcr-lavender-text)" },
                    { icon: Crosshair, label: "TACTICAL", tone: "var(--lcr-crimson-text)" },
                    { icon: Activity, label: "BIO-MED", tone: "var(--lcr-sky-text)" },
                    { icon: Terminal, label: "CONSOLE", tone: "var(--lcr-amber-text)" },
                    { icon: Layers, label: "DECKS", tone: "var(--lcr-peach-text)" },
                    {
                      icon: SlidersHorizontal,
                      label: "EPS GRID",
                      tone: "var(--lcr-lavender-text)",
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      style={{
                        borderColor: "var(--lcr-rule-faint)",
                        backgroundColor: "var(--lcr-bg-elevated)",
                      }}
                      className="flex min-w-0 flex-col items-center justify-center gap-1.5 rounded-[3px] border py-2.5"
                    >
                      <span style={{ color: item.tone }}>
                        <LcarsIcon icon={item.icon} size="md" />
                      </span>
                      <span className="lcr-mono text-[9px] font-semibold text-[var(--lcr-ink-muted)]">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 04: Solid-State Optical Motion Lab & Do / Don't Redlines */}
          <section style={{ borderColor: "var(--lcr-rule)" }} className="border-t pt-8">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
              <div className="min-w-0">
                <span className="lcr-mono text-[10px] font-bold tracking-[0.14em] uppercase text-[var(--lcr-sky-text)]">
                  {isZh ? "04 · 等线性光驱节律演示" : "04 · SOLID-STATE OPTICAL MOTION LAB"}
                </span>
                <h2 className="lcr-display mt-1 text-xl font-bold text-[var(--lcr-ink)] sm:text-2xl">
                  {isZh
                    ? "零弹簧过冲 · 瞬时触控锁存与遥测扫描"
                    : "Zero Elastic Bounce · Instant Latch & Linear Telemetry Sweep"}
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <LcarsPillButton
                  size="sm"
                  tone={slowFactor === 2 ? "amber" : "outline"}
                  shape="cap-left"
                  onClick={() => setSlowFactor((f) => (f === 1 ? 2 : 1))}
                >
                  <span>{slowFactor === 2 ? "2× SLOW" : "1× REALTIME"}</span>
                </LcarsPillButton>
                <LcarsPillButton
                  size="sm"
                  tone="peach"
                  shape="cap-right"
                  onClick={() => {
                    setSweepActive((v) => !v);
                    setSweepCount((c) => c + 1);
                  }}
                >
                  <LcarsIcon icon={sweepActive ? RotateCcw : Play} size="xs" />
                  <span>{isZh ? "触发扫描演示" : "TRIGGER SWEEP"}</span>
                </LcarsPillButton>
              </div>
            </div>

            <div
              style={{
                borderColor: "var(--lcr-rule)",
                backgroundColor: "var(--lcr-bg-surface)",
              }}
              className="mb-5 divide-y rounded-[4px] border"
            >
              {MOTION_TRACKS.map((track) => (
                <div
                  key={`${track.id}-${sweepCount}`}
                  style={{ borderColor: "var(--lcr-rule-faint)" }}
                  className="grid grid-cols-1 gap-2.5 p-3.5 md:grid-cols-12 md:items-center"
                >
                  <div className="min-w-0 md:col-span-5">
                    <div className="flex items-center gap-2">
                      <span className="lcr-mono text-xs font-bold text-[var(--lcr-amber-text)]">
                        {track.code}
                      </span>
                      <span className="lcr-display text-sm font-bold text-[var(--lcr-ink)]">
                        {track.label}
                      </span>
                    </div>
                    <div className="lcr-mono text-[10px] text-[var(--lcr-ink-muted)]">
                      {track.spec}
                    </div>
                  </div>
                  <div className="min-w-0 md:col-span-7">
                    <div
                      style={{
                        borderColor: "var(--lcr-rule)",
                        backgroundColor: "var(--lcr-bg)",
                      }}
                      className="lcr-pill h-5 w-full overflow-hidden border p-0.5"
                    >
                      <div
                        style={{
                          backgroundColor: track.accent,
                          width: sweepActive ? "88%" : "14%",
                          transitionProperty: "width",
                          transitionDuration: `${track.durationMs}ms`,
                          transitionTimingFunction: "cubic-bezier(0.2, 0.85, 0.3, 1)",
                        }}
                        className="lcr-pill lcr-segment-track h-full"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div
                style={{
                  borderColor: "var(--lcr-rule)",
                  borderLeftColor: "var(--lcr-peach)",
                  backgroundColor: "var(--lcr-bg-surface)",
                }}
                className="min-w-0 rounded-[3px] border border-l-8 p-4"
              >
                <div className="lcr-mono mb-1.5 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase text-[var(--lcr-peach-text)]">
                  <LcarsIcon icon={Sparkles} size="xs" />
                  <span>{isZh ? "舰桥规范 · DO" : "BRIDGE DOCTRINE · DO"}</span>
                </div>
                <p className="text-xs leading-relaxed text-[var(--lcr-ink-secondary)]">
                  {isZh
                    ? "以纯 CSS 非对称弯管框定主视图，使用高对比实心色段胶囊与 AA 校准 *-text 文字令牌，在深色纯黑与浅色星图模式下均保持锐利清晰。"
                    : "Frame views with pure-CSS swept L-elbows, flat high-contrast pill rails, and AA-calibrated *-text tokens across Pitch Black and Daylight Chart modes."}
                </p>
              </div>

              <div
                style={{
                  borderColor: "var(--lcr-rule)",
                  borderLeftColor: "var(--lcr-crimson)",
                  backgroundColor: "var(--lcr-bg-surface)",
                }}
                className="min-w-0 rounded-[3px] border border-l-8 p-4"
              >
                <div className="lcr-mono mb-1.5 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase text-[var(--lcr-crimson-text)]">
                  <LcarsIcon icon={AlertTriangle} size="xs" />
                  <span>{isZh ? "严禁失格 · DON'T" : "BANNED SLOP · DON'T"}</span>
                </div>
                <p className="text-xs leading-relaxed text-[var(--lcr-ink-secondary)]">
                  {isZh
                    ? "禁止在浅色星图背景直接写亮蜜桃/天际蓝小字，禁止使用毛玻璃阴影或消费级弹性动效，禁止混入受版权保护的影视徽标。"
                    : "Never place raw pastel peach/sky text directly on #f4efe6 light charts, avoid blurry drop shadows or bouncy springs, and keep all lore clean-room."}
                </p>
              </div>
            </div>
          </section>
        </LcarsElbowFrame>
      </div>
    </div>
  );
}

export default LcarsStarshipPrimitivesDemo;
