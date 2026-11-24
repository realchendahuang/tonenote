import {
  Activity,
  AlertCircle,
  AlertTriangle,
  Check,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Factory,
  Info,
  Lock,
  Play,
  RotateCcw,
  ShieldAlert,
  Sliders,
  Wrench,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room TurbineOS SCADA rotary-blade emblem.
 * Zero Siemens trademarks or corporate wordmarks.
 */
export function TurbineMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect
        width="32"
        height="32"
        rx="4"
        fill="var(--smx-bg-elevated)"
        stroke="var(--smx-teal)"
        strokeWidth="1.5"
      />
      <circle cx="16" cy="16" r="3" fill="var(--smx-mint)" />
      <path
        d="M16 5.5L19 12.5H13L16 5.5ZM16 26.5L13 19.5H19L16 26.5ZM5.5 16L12.5 13V19L5.5 16ZM26.5 16L19.5 19V13L26.5 16Z"
        fill="var(--smx-teal)"
      />
    </svg>
  );
}

export type SmxNavSection = "overview" | "fleet" | "tuner" | "auth";

/**
 * Signature Siemens iX Application Shell (ix-application + ix-application-header + collapsible ix-menu).
 */
export function SmxAppShell({
  locale = "zh",
  activeSection,
  subtitle,
  headerActions,
  children,
}: {
  locale?: "zh" | "en";
  activeSection: SmxNavSection;
  subtitle?: string;
  headerActions?: React.ReactNode;
  children: React.ReactNode;
}) {
  const isZh = locale === "zh";
  const [expanded, setExpanded] = React.useState(true);

  const navItems: Array<{
    id: SmxNavSection;
    icon: typeof Factory;
    zh: string;
    en: string;
    badge?: string;
  }> = [
    { id: "overview", icon: Factory, zh: "产线总览", en: "Plant Overview" },
    { id: "fleet", icon: Cpu, zh: "PLC 集群", en: "PLC Fleet", badge: "1" },
    { id: "tuner", icon: Sliders, zh: "PID 调优", en: "PID Tuner" },
    { id: "auth", icon: Lock, zh: "工控权限", en: "Shift Auth" },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--smx-bg-canvas)",
        color: "var(--smx-ink)",
        fontFamily: "var(--smx-font-sans)",
      }}
      className="flex min-h-full w-full flex-col overflow-x-hidden"
    >
      {/* ix-application-header */}
      <header
        style={{
          backgroundColor: "var(--smx-bg-header)",
          borderColor: "var(--smx-border)",
        }}
        className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-2.5"
      >
        <div className="flex items-center gap-3">
          <TurbineMark className="h-7 w-7" />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold tracking-[0.06em] text-[var(--smx-ink)] uppercase">
                TURBINEOS SCADA
              </span>
              <span
                style={{
                  backgroundColor: "var(--smx-bg-surface)",
                  borderColor: "var(--smx-border)",
                  color: "var(--smx-teal-ink)",
                }}
                className="rounded-[2px] border px-1.5 py-0.5 font-mono text-[10px] font-bold"
              >
                MUNICH-NORTH
              </span>
            </div>
            {subtitle ? (
              <div className="font-mono text-[10.5px] text-[var(--smx-ink-muted)]">{subtitle}</div>
            ) : null}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <SmxBadge tone="mint" liveDot>
            OPC-UA 14 ms
          </SmxBadge>
          {headerActions}
        </div>
      </header>

      {/* Main Split: Collapsible Left ix-menu Rail + Content Canvas */}
      <div className="flex min-w-0 flex-1 flex-col md:flex-row">
        <aside
          aria-label={isZh ? "工业控制台导航" : "SCADA Navigation"}
          style={{
            backgroundColor: "var(--smx-bg-rail)",
            borderColor: "var(--smx-border)",
          }}
          className={[
            "smx-relay flex shrink-0 flex-row items-center justify-between border-b md:flex-col md:items-stretch md:justify-start md:border-r md:border-b-0",
            expanded ? "md:w-48" : "md:w-14",
          ].join(" ")}
        >
          <div className="hidden items-center justify-between border-b border-[var(--smx-border)] px-3 py-2 md:flex">
            {expanded ? (
              <span className="font-mono text-[10px] font-bold tracking-[0.1em] text-[var(--smx-ink-muted)] uppercase">
                NAVIGATION
              </span>
            ) : null}
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-label={expanded ? "Collapse navigation rail" : "Expand navigation rail"}
              className="smx-relay ml-auto flex h-6 w-6 cursor-pointer items-center justify-center rounded-[2px] text-[var(--smx-ink-secondary)] hover:bg-[var(--smx-bg-hover)] hover:text-[var(--smx-ink)]"
            >
              {expanded ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
            </button>
          </div>

          <nav className="flex flex-1 flex-row gap-0.5 overflow-x-auto p-1.5 md:flex-col md:gap-1 md:p-2">
            {navItems.map((item) => {
              const active = item.id === activeSection;
              return (
                <div
                  key={item.id}
                  aria-current={active ? "page" : undefined}
                  style={{
                    backgroundColor: active ? "var(--smx-teal-soft)" : "transparent",
                    borderLeftColor: active ? "var(--smx-teal)" : "transparent",
                    color: active ? "var(--smx-teal-ink)" : "var(--smx-ink-secondary)",
                  }}
                  className="flex items-center gap-2.5 rounded-[2px] border-l-[3px] px-2.5 py-2 text-xs font-semibold whitespace-nowrap"
                >
                  <item.icon size={15} strokeWidth={1.75} className="shrink-0" />
                  <span className={expanded ? "inline" : "md:hidden"}>
                    {isZh ? item.zh : item.en}
                  </span>
                  {item.badge && expanded ? (
                    <span className="ml-auto hidden rounded-[2px] bg-[var(--smx-alarm)] px-1.5 py-0.5 font-mono text-[9.5px] font-bold text-white md:inline">
                      {item.badge}
                    </span>
                  ) : null}
                </div>
              );
            })}
          </nav>

          <div className="hidden border-t border-[var(--smx-border)] p-3 font-mono text-[10px] text-[var(--smx-ink-muted)] md:block">
            {expanded ? (
              <div className="space-y-0.5">
                <div className="font-bold text-[var(--smx-ink-secondary)]">SHIFT B · 14:22</div>
                <div>SIL-3 INTERLOCK ARMED</div>
              </div>
            ) : (
              <div className="text-center font-bold text-[var(--smx-mint-ink)]">S-B</div>
            )}
          </div>
        </aside>

        <main className="min-w-0 flex-1 p-4 sm:p-5">{children}</main>
      </div>
    </div>
  );
}

export type PidNodeId = "TURB-01" | "TURB-02" | "COMP-04" | "COOL-07";

/**
 * Interactive Combined-Cycle Steam Turbine P&ID Process Schematic SVG.
 */
export function SmxPidTopologySvg({
  selectedUnit,
  onSelectUnit,
}: {
  selectedUnit: PidNodeId;
  onSelectUnit: (id: PidNodeId) => void;
}) {
  const nodes: Array<{
    id: PidNodeId;
    x: number;
    y: number;
    w: number;
    h: number;
    label: string;
    metric: string;
    stroke: string;
  }> = [
    {
      id: "TURB-01",
      x: 16,
      y: 26,
      w: 118,
      h: 60,
      label: "TURB-01 · HP STEAM",
      metric: "184.2 MW · 142 bar",
      stroke: "var(--smx-mint)",
    },
    {
      id: "TURB-02",
      x: 166,
      y: 26,
      w: 118,
      h: 60,
      label: "TURB-02 · GAS CC",
      metric: "162.8 MW · 94.2 °C",
      stroke: "var(--smx-warning)",
    },
    {
      id: "COMP-04",
      x: 316,
      y: 26,
      w: 118,
      h: 60,
      label: "COMP-04 · SURGE",
      metric: "TRIPPED · 9.4 mm/s",
      stroke: "var(--smx-alarm)",
    },
    {
      id: "COOL-07",
      x: 166,
      y: 114,
      w: 118,
      h: 50,
      label: "COOL-07 · LOOP",
      metric: "4,820 m³/h · 18.4°C",
      stroke: "var(--smx-teal)",
    },
  ];

  return (
    <svg
      viewBox="0 0 450 180"
      className="h-auto w-full"
      role="img"
      aria-label="Combined-cycle steam turbine P&ID topology diagram"
    >
      {/* Subtle SCADA technical blueprint grid */}
      <g stroke="var(--smx-border)" strokeOpacity="0.45" strokeWidth="0.6">
        {[36, 72, 108, 144].map((y) => (
          <line key={y} x1="0" y1={y} x2="450" y2={y} />
        ))}
        {[90, 180, 270, 360].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="180" />
        ))}
      </g>

      {/* Process piping */}
      <path
        d="M134 56 H166 M284 56 H316 M75 86 V139 H166 M284 139 H375 V86"
        fill="none"
        stroke="var(--smx-teal)"
        strokeWidth="2"
        strokeOpacity="0.7"
      />
      {/* Steam Flow directional arrows */}
      <polygon points="154,52 162,56 154,60" fill="var(--smx-teal)" />
      <polygon points="304,52 312,56 304,60" fill="var(--smx-alarm)" />
      <polygon points="154,135 162,139 154,143" fill="var(--smx-mint)" />

      {/* Interactive P&ID Equipment Blocks */}
      {nodes.map((node) => {
        const active = selectedUnit === node.id;
        return (
          <g key={node.id} onClick={() => onSelectUnit(node.id)} style={{ cursor: "pointer" }}>
            <rect
              x={node.x}
              y={node.y}
              width={node.w}
              height={node.h}
              rx="3"
              fill={active ? "var(--smx-bg-elevated)" : "var(--smx-bg-surface)"}
              stroke={active ? "var(--smx-teal)" : node.stroke}
              strokeWidth={active ? "2.2" : "1.4"}
            />
            <rect x={node.x} y={node.y} width="4" height={node.h} rx="1" fill={node.stroke} />
            <text
              x={node.x + 11}
              y={node.y + 20}
              fill="var(--smx-ink)"
              fontSize="8.8"
              fontFamily="monospace"
              fontWeight="700"
            >
              {node.label}
            </text>
            <text
              x={node.x + 11}
              y={node.y + 39}
              fill="var(--smx-ink-secondary)"
              fontSize="8.4"
              fontFamily="monospace"
            >
              {node.metric}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

const toSmxTelemetryPath = (pts: number[]) =>
  pts
    .map((val, idx) => {
      const x = 32 + (idx / Math.max(1, pts.length - 1)) * 356;
      const y = 112 - Math.max(5, Math.min(100, val)) * 0.96;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

/**
 * Dual-Channel Industrial SCADA SVG Waveform & Load Trend Chart.
 */
export function SmxTelemetryTrendSvg({
  primaryPoints,
  secondaryPoints,
  unitLabel = "MW",
  warningY = 28,
}: {
  primaryPoints: number[];
  secondaryPoints: number[];
  unitLabel?: string;
  warningY?: number;
}) {
  const toPath = toSmxTelemetryPath;

  return (
    <svg viewBox="0 0 400 132" className="h-auto w-full" aria-hidden="true">
      {/* Y-Axis gridlines */}
      {[16, 48, 80, 112].map((y, idx) => (
        <g key={y}>
          <line x1="32" y1={y} x2="388" y2={y} stroke="var(--smx-border)" strokeWidth="0.8" />
          <text
            x="26"
            y={y + 3}
            textAnchor="end"
            fill="var(--smx-ink-muted)"
            fontSize="8"
            fontFamily="monospace"
          >
            {100 - idx * 33}
          </text>
        </g>
      ))}
      {/* Warning threshold dashed line */}
      <line
        x1="32"
        y1={warningY}
        x2="388"
        y2={warningY}
        stroke="var(--smx-warning)"
        strokeDasharray="4 4"
        strokeWidth="1"
      />
      {/* Primary Industrial Teal curve */}
      <polyline
        points={toPath(primaryPoints)}
        fill="none"
        stroke="var(--smx-teal)"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Secondary Dynamic Mint efficiency curve */}
      <polyline
        points={toPath(secondaryPoints)}
        fill="none"
        stroke="var(--smx-mint)"
        strokeWidth="1.6"
        strokeDasharray="3 2"
        strokeLinejoin="round"
      />
      <text
        x="388"
        y="126"
        textAnchor="end"
        fill="var(--smx-ink-muted)"
        fontSize="8"
        fontFamily="monospace"
      >
        UNIT: {unitLabel} · 500ms SAMPLE
      </text>
    </svg>
  );
}

/**
 * Official Siemens iX Event List Row (ix-event-list-item) with 4px severity stripe.
 */
export function SmxEventListItem({
  tone,
  timestamp,
  source,
  message,
  action,
}: {
  tone: SmxBadgeTone;
  timestamp: string;
  source: string;
  message: string;
  action?: React.ReactNode;
}) {
  const stripe =
    tone === "alarm"
      ? "var(--smx-alarm)"
      : tone === "warning"
        ? "var(--smx-warning)"
        : tone === "mint"
          ? "var(--smx-mint)"
          : "var(--smx-info)";

  return (
    <div
      style={{
        backgroundColor: "var(--smx-bg-canvas)",
        borderColor: "var(--smx-border)",
        borderLeftColor: stripe,
        borderRadius: "var(--smx-radius-sm)",
      }}
      className="flex flex-wrap items-center justify-between gap-2.5 border border-l-4 px-3 py-2.5 text-xs"
    >
      <div className="min-w-0 space-y-0.5">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px]">
          <span className="smx-tabular text-[var(--smx-ink-muted)]">{timestamp}</span>
          <span className="font-bold text-[var(--smx-teal-ink)]">{source}</span>
        </div>
        <div className="font-medium text-[var(--smx-ink)]">{message}</div>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function SmxSpinner({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className="smx-spinner shrink-0"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.28" strokeWidth="2" />
      <path d="M14 8A6 6 0 0 0 8 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function SmxSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--smx-radius-sm)" }}
      className={`smx-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type SmxButtonVariant = "primary" | "secondary" | "outline" | "alarm";

export interface SmxButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: SmxButtonVariant;
  size?: "sm" | "md";
  loading?: boolean;
}

export function SmxButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  style,
  type = "button",
  ...props
}: SmxButtonProps) {
  const isDisabled = disabled || loading;

  const variantStyle: React.CSSProperties =
    variant === "primary"
      ? {
          backgroundColor: "var(--smx-teal)",
          color: "var(--smx-ink-on-teal)",
          borderColor: "var(--smx-teal)",
        }
      : variant === "secondary"
        ? {
            backgroundColor: "var(--smx-bg-elevated)",
            color: "var(--smx-ink)",
            borderColor: "var(--smx-border-strong)",
          }
        : variant === "alarm"
          ? {
              backgroundColor: "var(--smx-alarm)",
              color: "#ffffff",
              borderColor: "var(--smx-alarm)",
            }
          : {
              backgroundColor: "transparent",
              color: "var(--smx-teal-ink)",
              borderColor: "var(--smx-teal)",
            };

  const sizeClass = size === "sm" ? "px-2.5 py-1.5 text-xs gap-1.5" : "px-3.5 py-2 text-xs gap-2";

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        ...variantStyle,
        borderRadius: "var(--smx-radius-md)",
        fontFamily: "var(--smx-font-sans)",
        ...style,
      }}
      className={[
        "smx-relay inline-flex min-w-0 cursor-pointer items-center justify-center border font-bold tracking-[0.01em] whitespace-nowrap select-none",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--smx-border-focus)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--smx-bg-canvas)]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <SmxSpinner size={size === "sm" ? 12 : 14} /> : null}
      {children}
    </button>
  );
}

export interface SmxTextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  hint?: string;
  error?: string | null;
}

export function SmxTextField({
  id,
  label,
  hint,
  error,
  className = "",
  ...props
}: SmxTextFieldProps) {
  const errId = `${id}-err`;
  const hintId = `${id}-hint`;
  return (
    <div className="min-w-0 space-y-1.5">
      <label
        htmlFor={id}
        className="block text-[11px] font-bold tracking-[0.05em] text-[var(--smx-ink-secondary)] uppercase"
      >
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : hint ? hintId : undefined}
        style={{
          backgroundColor: "var(--smx-bg-canvas)",
          borderColor: error ? "var(--smx-border-alarm)" : "var(--smx-border-strong)",
          borderRadius: "var(--smx-radius-md)",
          color: "var(--smx-ink)",
          fontFamily: "var(--smx-font-mono)",
        }}
        className={`smx-input-ring smx-relay w-full border px-3 py-2 text-xs outline-none ${
          error ? "smx-input-error" : ""
        } ${className}`}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--smx-alarm-ink)" }}
          className="inline-flex items-center gap-1.5 text-xs font-semibold"
        >
          <AlertCircle size={13} strokeWidth={1.85} className="shrink-0" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="text-[11px] text-[var(--smx-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export type SmxBadgeTone = "mint" | "alarm" | "warning" | "info" | "neutral";

export function SmxBadge({
  tone = "neutral",
  liveDot = false,
  children,
}: {
  tone?: SmxBadgeTone;
  liveDot?: boolean;
  children: React.ReactNode;
}) {
  const styles: Record<SmxBadgeTone, { bg: string; color: string; border: string; dot: string }> = {
    mint: {
      bg: "var(--smx-mint-soft)",
      color: "var(--smx-mint-ink)",
      border: "var(--smx-mint)",
      dot: "var(--smx-mint)",
    },
    alarm: {
      bg: "var(--smx-alarm-soft)",
      color: "var(--smx-alarm-ink)",
      border: "var(--smx-alarm)",
      dot: "var(--smx-alarm)",
    },
    warning: {
      bg: "var(--smx-warning-soft)",
      color: "var(--smx-warning-ink)",
      border: "var(--smx-warning)",
      dot: "var(--smx-warning)",
    },
    info: {
      bg: "var(--smx-info-soft)",
      color: "var(--smx-info-ink)",
      border: "var(--smx-info)",
      dot: "var(--smx-info)",
    },
    neutral: {
      bg: "var(--smx-bg-subtle)",
      color: "var(--smx-ink-secondary)",
      border: "var(--smx-border)",
      dot: "var(--smx-ink-muted)",
    },
  };
  const s = styles[tone];
  return (
    <span
      style={{
        backgroundColor: s.bg,
        color: s.color,
        borderColor: s.border,
        borderRadius: "var(--smx-radius-sm)",
      }}
      className="inline-flex items-center gap-1.5 border px-2 py-0.5 text-[11px] font-bold whitespace-nowrap"
    >
      {liveDot ? (
        <span
          style={{ backgroundColor: s.dot }}
          className="smx-live-dot h-1.5 w-1.5 shrink-0 rounded-full"
        />
      ) : null}
      <span>{children}</span>
    </span>
  );
}

export function SmxPanel({
  title,
  subtitle,
  action,
  elevated = false,
  className = "",
  children,
}: {
  title?: string;
  subtitle?: string;
  action?: React.ReactNode;
  elevated?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      style={{
        backgroundColor: elevated ? "var(--smx-bg-elevated)" : "var(--smx-bg-surface)",
        borderColor: "var(--smx-border)",
        borderRadius: "var(--smx-radius-md)",
        boxShadow: elevated ? "var(--smx-shadow-elevated)" : "var(--smx-shadow-card)",
      }}
      className={`min-w-0 border ${className}`}
    >
      {title ? (
        <header
          style={{
            borderColor: "var(--smx-border)",
            backgroundColor: "var(--smx-bg-header)",
          }}
          className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5"
        >
          <div className="min-w-0">
            <h2 className="text-xs font-bold tracking-[0.06em] text-[var(--smx-ink)] uppercase">
              {title}
            </h2>
            {subtitle ? (
              <p className="mt-0.5 text-[11px] text-[var(--smx-ink-muted)]">{subtitle}</p>
            ) : null}
          </div>
          {action ? <div className="shrink-0">{action}</div> : null}
        </header>
      ) : null}
      <div className="min-w-0 p-4">{children}</div>
    </section>
  );
}

export function SmxSwitch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      style={{
        backgroundColor: checked ? "var(--smx-teal)" : "var(--smx-bg-subtle)",
        borderColor: checked ? "var(--smx-teal)" : "var(--smx-border-strong)",
        borderRadius: "var(--smx-radius-pill)",
      }}
      className="smx-relay relative inline-flex h-5 w-10 shrink-0 cursor-pointer items-center border p-0.5 focus-visible:ring-2 focus-visible:ring-[var(--smx-border-focus)] focus-visible:outline-none"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--smx-ink-on-teal)" : "var(--smx-ink-muted)",
          transform: checked ? "translateX(19px)" : "translateX(0px)",
          borderRadius: "var(--smx-radius-pill)",
        }}
        className="smx-relay block h-3.5 w-3.5"
      />
    </button>
  );
}

export default function SiemensIxPrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [simLoading, setSimLoading] = React.useState(false);
  const [plcInterlock, setPlcInterlock] = React.useState(true);
  const [opcNode, setOpcNode] = React.useState("DB104.DBD12");
  const [selectedPid, setSelectedPid] = React.useState<PidNodeId>("TURB-01");
  const [raceRun, setRaceRun] = React.useState(0);
  const [raceOn, setRaceOn] = React.useState(false);

  const nodeInvalid = !/^DB\d+\.DB[A-Z]\d+$/.test(opcNode.trim());

  const runRelayTest = () => {
    setRaceOn(false);
    setRaceRun((n) => n + 1);
    window.setTimeout(() => setRaceOn(true), 40);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--smx-bg-canvas)",
        color: "var(--smx-ink)",
        fontFamily: "var(--smx-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        <div
          style={{
            backgroundColor: "var(--smx-bg-header)",
            borderColor: "var(--smx-border)",
            borderRadius: "var(--smx-radius-md)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border px-4 py-3"
        >
          <div className="flex items-center gap-3">
            <TurbineMark className="h-8 w-8" />
            <div>
              <div className="font-mono text-[11px] font-bold tracking-[0.08em] text-[var(--smx-teal-ink)] uppercase">
                {isZh ? "透平智控台 TURBINEOS · 原语实验室" : "TURBINEOS SCADA · PRIMITIVES LAB"}
              </div>
              <h1 className="text-base font-bold text-[var(--smx-ink)] sm:text-lg">
                {isZh
                  ? "Siemens iX 工业深蓝原语、P&ID 拓扑与告警事件流"
                  : "Industrial iX SCADA Primitives, P&ID Topology & Event List"}
              </h1>
            </div>
          </div>
          <SmxBadge tone="mint" liveDot>
            {isZh ? "PLC 总线同步" : "OPC-UA SYNC"}
          </SmxBadge>
        </div>

        {/* 1. Alarm Severity & Event List */}
        <SmxPanel
          title={
            isZh ? "1. 工业告警级别与 ix-event-list 事件行" : "1. Alarm Severity & ix-event-list"
          }
        >
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div
              style={{
                backgroundColor: "var(--smx-alarm-soft)",
                borderColor: "var(--smx-alarm)",
                borderRadius: "var(--smx-radius-sm)",
              }}
              className="flex items-center justify-between border-l-4 p-3"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-[var(--smx-alarm-ink)]">
                <ShieldAlert size={15} />
                <span>{isZh ? "Critical 紧急停机" : "Critical Fault"}</span>
              </div>
              <span className="smx-tabular font-mono text-sm font-bold text-[var(--smx-alarm-ink)]">
                01
              </span>
            </div>
            <div
              style={{
                backgroundColor: "var(--smx-warning-soft)",
                borderColor: "var(--smx-warning)",
                borderRadius: "var(--smx-radius-sm)",
              }}
              className="flex items-center justify-between border-l-4 p-3"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-[var(--smx-warning-ink)]">
                <AlertTriangle size={15} />
                <span>{isZh ? "Warning 越限预警" : "Warning Drift"}</span>
              </div>
              <span className="smx-tabular font-mono text-sm font-bold text-[var(--smx-warning-ink)]">
                03
              </span>
            </div>
            <div
              style={{
                backgroundColor: "var(--smx-info-soft)",
                borderColor: "var(--smx-info)",
                borderRadius: "var(--smx-radius-sm)",
              }}
              className="flex items-center justify-between border-l-4 p-3"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-[var(--smx-info-ink)]">
                <Info size={15} />
                <span>{isZh ? "Info 维保提醒" : "Info Notice"}</span>
              </div>
              <span className="smx-tabular font-mono text-sm font-bold text-[var(--smx-info-ink)]">
                05
              </span>
            </div>
            <div
              style={{
                backgroundColor: "var(--smx-mint-soft)",
                borderColor: "var(--smx-mint)",
                borderRadius: "var(--smx-radius-sm)",
              }}
              className="flex items-center justify-between border-l-4 p-3"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-[var(--smx-mint-ink)]">
                <span className="smx-live-dot h-2 w-2 rounded-full bg-[var(--smx-mint)]" />
                <span>{isZh ? "Nominal 标称运行" : "Nominal Run"}</span>
              </div>
              <span className="smx-tabular font-mono text-sm font-bold text-[var(--smx-mint-ink)]">
                18
              </span>
            </div>
          </div>

          <div className="mt-4 space-y-2">
            <SmxEventListItem
              tone="alarm"
              timestamp="14:19:42"
              source="COMP-04 · DB409"
              message={
                isZh
                  ? "喘振联锁触发停机（振动 9.4 mm/s）"
                  : "Surge interlock trip engaged (9.4 mm/s)"
              }
            />
            <SmxEventListItem
              tone="warning"
              timestamp="14:16:08"
              source="TURB-02 · DB204"
              message={isZh ? "前轴承油膜温度升至 94.2 °C" : "Front bearing oil film at 94.2 °C"}
            />
          </div>
        </SmxPanel>

        {/* 2. P&ID Process Schematic & Waveform Specimen */}
        <div className="grid gap-5 lg:grid-cols-2">
          <SmxPanel
            title={isZh ? "2. P&ID 联合循环工艺拓扑" : "2. Interactive P&ID Topology"}
            subtitle={selectedPid}
          >
            <SmxPidTopologySvg selectedUnit={selectedPid} onSelectUnit={setSelectedPid} />
          </SmxPanel>

          <SmxPanel
            title={isZh ? "3. 双通道 SVG 遥测趋势曲线" : "3. Dual-Channel Telemetry Waveform"}
            action={
              <SmxBadge tone="mint">
                <Activity size={11} />
                LIVE
              </SmxBadge>
            }
          >
            <SmxTelemetryTrendSvg
              primaryPoints={[72, 76, 80, 79, 85, 89, 87, 91, 90]}
              secondaryPoints={[60, 62, 65, 66, 68, 70, 69, 71, 72]}
            />
          </SmxPanel>
        </div>

        {/* 3. Buttons, Loading & Validated OPC-UA Field */}
        <div className="grid gap-5 lg:grid-cols-2">
          <SmxPanel
            title={
              isZh ? "4. 2px–4px 工控按钮与加载状态" : "4. 2px-4px Controls & Loading Boundaries"
            }
            action={
              <SmxButton variant="secondary" size="sm" onClick={() => setSimLoading((v) => !v)}>
                <Wrench size={13} />
                <span>
                  {simLoading
                    ? isZh
                      ? "停止轮询"
                      : "Stop Poll"
                    : isZh
                      ? "模拟 PLC 写入"
                      : "Simulate Write"}
                </span>
              </SmxButton>
            }
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <SmxButton variant="primary" loading={simLoading}>
                  <Cpu size={14} />
                  <span>
                    {simLoading
                      ? isZh
                        ? "正在写入寄存器…"
                        : "Writing Register…"
                      : isZh
                        ? "下发设定值"
                        : "Commit Setpoint"}
                  </span>
                </SmxButton>
                <SmxButton variant="secondary">
                  <span>{isZh ? "读取诊断" : "Read Diag"}</span>
                </SmxButton>
                <SmxButton variant="outline">
                  <span>{isZh ? "导出趋势" : "Export CSV"}</span>
                </SmxButton>
                <SmxButton variant="alarm">
                  <ShieldAlert size={14} />
                  <span>{isZh ? "紧急联锁停机" : "E-Stop Trip"}</span>
                </SmxButton>
                <SmxButton variant="secondary" disabled>
                  <span>{isZh ? "禁用态" : "Disabled"}</span>
                </SmxButton>
              </div>

              <div
                style={{
                  backgroundColor: "var(--smx-bg-canvas)",
                  borderColor: "var(--smx-border)",
                  borderRadius: "var(--smx-radius-sm)",
                }}
                className="space-y-2 border p-3"
              >
                {simLoading ? (
                  <>
                    <SmxSkeleton className="h-3.5 w-3/4" />
                    <SmxSkeleton className="h-3 w-1/2" />
                  </>
                ) : (
                  <div className="smx-tabular flex items-center justify-between font-mono text-xs">
                    <span className="text-[var(--smx-ink-secondary)]">TURB-01 · OPC-UA</span>
                    <span className="font-bold text-[var(--smx-mint-ink)]">
                      3,000 RPM · 184.2 MW
                    </span>
                  </div>
                )}
              </div>
            </div>
          </SmxPanel>

          <SmxPanel
            title={
              isZh ? "5. OPC-UA 寄存器校验与安全联锁" : "5. Register Validation & Interlock Switch"
            }
          >
            <div className="space-y-4">
              <SmxTextField
                id="smx-prim-opc"
                label={isZh ? "PLC 数据块寄存器地址" : "PLC Data Block Address"}
                value={opcNode}
                onChange={(e) => setOpcNode(e.target.value.toUpperCase())}
                placeholder="DB104.DBD12"
                error={
                  nodeInvalid
                    ? isZh
                      ? "地址格式无效：请输入如 DB104.DBD12 的标准寄存器编号。"
                      : "Invalid register syntax: enter format like DB104.DBD12."
                    : null
                }
                hint={
                  isZh
                    ? '修改格式以实时验证 aria-invalid 与 role="alert"'
                    : 'Edit syntax to trigger aria-invalid and role="alert" feedback'
                }
              />

              <div
                style={{
                  backgroundColor: "var(--smx-bg-canvas)",
                  borderColor: "var(--smx-border)",
                  borderRadius: "var(--smx-radius-sm)",
                }}
                className="flex items-center justify-between gap-3 border p-3"
              >
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[var(--smx-ink)]">
                    {isZh ? "安全写保护联锁" : "PLC Write Interlock"}
                  </div>
                  <div className="text-[11px] text-[var(--smx-ink-muted)]">
                    {plcInterlock
                      ? isZh
                        ? "已启用 · 写入设定点需经过上下限门控"
                        : "Enabled · Bounds-checked register commits"
                      : isZh
                        ? "维护旁路 · 仅限调试工程师使用"
                        : "Maintenance bypass · Commissioning only"}
                  </div>
                </div>
                <SmxSwitch
                  checked={plcInterlock}
                  onChange={setPlcInterlock}
                  label={isZh ? "安全写保护联锁" : "PLC Write Interlock"}
                />
              </div>
            </div>
          </SmxPanel>
        </div>

        {/* 4. Relay Motion Track */}
        <SmxPanel
          title={
            isZh ? "6. 110ms / 180ms 继电器动效测试" : "6. 110ms / 180ms Relay Motion Calibration"
          }
          action={
            <div className="flex items-center gap-2">
              <SmxButton variant="primary" size="sm" onClick={runRelayTest}>
                <Play size={12} />
                <span>{isZh ? "触发继电器" : "Trigger Relay"}</span>
              </SmxButton>
              <SmxButton variant="secondary" size="sm" onClick={() => setRaceOn(false)}>
                <RotateCcw size={12} />
              </SmxButton>
            </div>
          }
        >
          <div className="grid gap-3 md:grid-cols-2">
            {[
              { name: "Fast Snap (--smx-dur-fast · 110ms)", ms: 110, fill: "var(--smx-teal)" },
              { name: "Panel Base (--smx-dur-base · 180ms)", ms: 180, fill: "var(--smx-mint)" },
            ].map((track) => (
              <div
                key={`${track.name}-${raceRun}`}
                style={{
                  backgroundColor: "var(--smx-bg-canvas)",
                  borderColor: "var(--smx-border)",
                  borderRadius: "var(--smx-radius-sm)",
                }}
                className="space-y-2 border p-3"
              >
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="font-semibold text-[var(--smx-ink)]">{track.name}</span>
                  <span className="text-[10px] text-[var(--smx-ink-muted)]">{track.ms}ms</span>
                </div>
                <div
                  style={{
                    backgroundColor: "var(--smx-bg-subtle)",
                    borderRadius: "var(--smx-radius-sm)",
                  }}
                  className="h-2.5 w-full overflow-hidden"
                >
                  <div
                    style={{
                      width: raceOn ? "100%" : "12%",
                      backgroundColor: track.fill,
                      transitionProperty: "width",
                      transitionDuration: `${track.ms * 4}ms`,
                      transitionTimingFunction: "cubic-bezier(0.2, 0, 0, 1)",
                    }}
                    className="h-full"
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2 text-[11px] text-[var(--smx-ink-muted)]">
            <Check size={13} className="text-[var(--smx-mint-ink)]" />
            <span>
              {isZh
                ? "所有主操作青绿按钮 (#00CCCC) 严格搭配深藏青墨色 (#000028)，达 10.1:1 AAA 对比度。"
                : "All primary #00cccc Teal controls pair strictly with #000028 Deep Navy ink (10.1:1 AAA)."}
            </span>
          </div>
        </SmxPanel>
      </div>
    </div>
  );
}
