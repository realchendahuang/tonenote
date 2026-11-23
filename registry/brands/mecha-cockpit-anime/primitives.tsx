import {
  Activity,
  AlertOctagon,
  Check,
  Cpu,
  Crosshair,
  Gauge,
  Hexagon,
  Radio,
  Shield,
  Sliders,
  Terminal,
  Zap,
} from "lucide-react";
import * as React from "react";

export type MchLocale = "zh" | "en";
export type MchAlertMode = "amber" | "vermilion";
export type MchIconSize = "xs" | "sm" | "md" | "lg";
export type MchBadgeTone = "alert" | "amber" | "vermilion" | "sync" | "cyan" | "muted";
export type MchHexCellStatus = "nominal" | "strain" | "breach";

export interface MchHexCell {
  id: string;
  code: string;
  label: { zh: string; en: string };
  integrity: number;
  status: MchHexCellStatus;
}

export function mchAlertClass(mode: MchAlertMode): string {
  return `mch-alert-${mode}`;
}

const ICON_SCALE: Record<MchIconSize, { size: number; strokeWidth: number }> = {
  xs: { size: 14, strokeWidth: 1.85 },
  sm: { size: 16, strokeWidth: 1.8 },
  md: { size: 18, strokeWidth: 1.75 },
  lg: { size: 22, strokeWidth: 1.7 },
};

/**
 * Clean-room AIGIS-07 interlocking hexagonal tri-core reticle emblem.
 */
export function MchHexEmblem({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      role="img"
      aria-label="AIGIS-07 Hexagonal Command Mark"
    >
      <polygon
        points="18,2.5 31.5,10.2 31.5,25.8 18,33.5 4.5,25.8 4.5,10.2"
        fill="var(--mch-alert-soft)"
        stroke="var(--mch-alert)"
        strokeWidth="1.6"
      />
      <polygon
        points="18,8 26.5,13 26.5,23 18,28 9.5,23 9.5,13"
        stroke="var(--mch-vermilion)"
        strokeWidth="1.3"
      />
      <line x1="18" y1="8" x2="18" y2="18" stroke="var(--mch-alert)" strokeWidth="1.4" />
      <line x1="26.5" y1="23" x2="18" y2="18" stroke="var(--mch-alert)" strokeWidth="1.4" />
      <line x1="9.5" y1="23" x2="18" y2="18" stroke="var(--mch-alert)" strokeWidth="1.4" />
      <circle cx="18" cy="18" r="2.6" fill="var(--mch-alert)" />
    </svg>
  );
}

/**
 * Armored HUD panel with optional JIS diagonal chevron rail and corner brackets.
 */
export function MchFrame({
  active = false,
  hazard = false,
  className = "",
  children,
}: {
  active?: boolean;
  hazard?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`${active ? "mch-panel-active" : "mch-panel"} overflow-hidden ${className}`}>
      {hazard ? (
        <div
          aria-hidden="true"
          className="mch-chevron-bar h-1.5 w-full border-b border-[var(--mch-border)]"
        />
      ) : null}
      <div className="relative p-4 sm:p-5">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1.5 left-1.5 h-2 w-2 border-t-2 border-l-2 border-[var(--mch-alert)] opacity-80"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-1.5 bottom-1.5 h-2 w-2 border-r-2 border-b-2 border-[var(--mch-alert)] opacity-80"
        />
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}

/**
 * Bold condensed multilingual Japanese/Chinese/English tactical warning banner.
 */
export function MchBanner({
  code,
  jp,
  zh,
  en,
  statusLabel,
  tone = "alert",
  locale = "zh",
}: {
  code: string;
  jp: string;
  zh: string;
  en: string;
  statusLabel?: string;
  tone?: MchBadgeTone;
  locale?: MchLocale;
}) {
  const isZh = locale === "zh";
  return (
    <div className="mch-chamber overflow-hidden">
      <div
        className="mch-chevron-bar h-1.5 w-full border-b border-[var(--mch-border)]"
        aria-hidden="true"
      />
      <div className="flex flex-col gap-2 px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="mch-mono text-[11px] font-bold tracking-[0.14em] text-[var(--mch-alert-text)] uppercase">
            {code}
          </span>
          <span className="mch-serif text-[17px] font-black tracking-[0.02em] text-[var(--mch-ink)] sm:text-[19px]">
            {jp}
          </span>
          <span className="mch-display text-[15px] font-bold text-[var(--mch-ink-sub)] uppercase sm:text-[16px]">
            {isZh ? zh : en}
          </span>
        </div>
        {statusLabel ? <MchBadge tone={tone}>{statusLabel}</MchBadge> : null}
      </div>
    </div>
  );
}

function hexPoints(cx: number, cy: number, r = 27): string {
  const pts: string[] = [];
  for (let i = 0; i < 6; i++) {
    const ang = (Math.PI / 180) * (60 * i - 30);
    pts.push(`${(cx + r * Math.cos(ang)).toFixed(1)},${(cy + r * Math.sin(ang)).toFixed(1)}`);
  }
  return pts.join(" ");
}

function strokeFor(status: MchHexCellStatus): string {
  return status === "breach"
    ? "var(--mch-vermilion)"
    : status === "strain"
      ? "var(--mch-amber)"
      : "var(--mch-sync)";
}

function fillFor(status: MchHexCellStatus): string {
  return status === "breach"
    ? "var(--mch-vermilion-soft)"
    : status === "strain"
      ? "var(--mch-amber-soft)"
      : "var(--mch-sync-soft)";
}

/**
 * Interactive 7-cell hexagonal honeycomb containment & alert grid.
 */
export function MchHexAlertGrid({
  cells,
  selectedId,
  onSelect,
  locale = "zh",
}: {
  cells: MchHexCell[];
  selectedId: string;
  onSelect: (id: string) => void;
  locale?: MchLocale;
}) {
  const isZh = locale === "zh";
  // 7-cell honeycomb cluster coordinates inside viewBox 0 0 260 170
  const coords = [
    { cx: 88, cy: 50 },
    { cx: 146, cy: 50 },
    { cx: 59, cy: 100 },
    { cx: 117, cy: 100 },
    { cx: 175, cy: 100 },
    { cx: 88, cy: 150 },
    { cx: 146, cy: 150 },
  ];

  const activeCell = cells.find((c) => c.id === selectedId) ?? cells[0];

  return (
    <div className="mch-chamber p-3.5">
      <div className="flex items-center justify-between gap-2">
        <span className="mch-mono text-[10.5px] font-bold tracking-[0.12em] text-[var(--mch-ink-muted)] uppercase">
          {isZh ? "蜂巢阻隔六边形矩阵" : "HONEYCOMB CONTAINMENT MATRIX"}
        </span>
        {activeCell ? (
          <MchBadge
            tone={
              activeCell.status === "breach"
                ? "vermilion"
                : activeCell.status === "strain"
                  ? "amber"
                  : "sync"
            }
          >
            {activeCell.code} · {activeCell.integrity}%
          </MchBadge>
        ) : null}
      </div>

      <svg
        viewBox="0 0 234 196"
        fill="none"
        className="mx-auto mt-2 h-44 w-full max-w-[260px]"
        role="img"
        aria-label={
          isZh ? "交互式蜂巢警戒六边形矩阵" : "Interactive honeycomb tactical alert matrix"
        }
      >
        {cells.slice(0, 7).map((cell, idx) => {
          const pos = coords[idx];
          const isSelected = cell.id === selectedId;
          return (
            <g key={cell.id} className="cursor-pointer" onClick={() => onSelect(cell.id)}>
              <polygon
                points={hexPoints(pos.cx, pos.cy, 27)}
                fill={fillFor(cell.status)}
                stroke={strokeFor(cell.status)}
                strokeWidth={isSelected ? "2.6" : "1.4"}
              />
              <text
                x={pos.cx}
                y={pos.cy - 2}
                textAnchor="middle"
                fill="var(--mch-ink)"
                fontSize="8.5"
                fontWeight="700"
                fontFamily="var(--mch-font-mono)"
              >
                {cell.code}
              </text>
              <text
                x={pos.cx}
                y={pos.cy + 10}
                textAnchor="middle"
                fill="var(--mch-ink-sub)"
                fontSize="7.5"
                fontWeight="600"
                fontFamily="var(--mch-font-mono)"
              >
                {cell.integrity}%
              </text>
            </g>
          );
        })}
      </svg>

      {/* Accessible Keyboard Selector Pills */}
      <div className="mt-2 flex flex-wrap justify-center gap-1.5">
        {cells.slice(0, 7).map((cell) => {
          const isSelected = cell.id === selectedId;
          return (
            <button
              key={cell.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(cell.id)}
              className={`mch-mono mch-transition rounded-[var(--mch-radius-ctrl)] border px-2 py-0.5 text-[10.5px] font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mch-alert)] ${
                isSelected
                  ? "border-[var(--mch-alert)] bg-[var(--mch-alert-fill)] text-[var(--mch-on-alert)]"
                  : "border-[var(--mch-border)] bg-[var(--mch-bg-card)] text-[var(--mch-ink-sub)] hover:border-[var(--mch-border-strong)] hover:text-[var(--mch-ink)]"
              }`}
            >
              {cell.code}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function buildWavePath(amp: number, phaseRad: number): string {
  const points: string[] = [];
  for (let x = 0; x <= 280; x += 8) {
    const t = (x / 280) * Math.PI * 4 + phaseRad;
    const y = 60 + Math.sin(t) * amp;
    points.push(`${x === 0 ? "M" : "L"}${x} ${y.toFixed(1)}`);
  }
  return points.join(" ");
}

/**
 * Dual-channel synchronized harmonic neural waveform oscilloscope monitor.
 */
export function MchWaveMonitor({
  syncGain,
  phaseOffset = 0,
  animated = true,
  locale = "zh",
}: {
  syncGain: number;
  phaseOffset?: number;
  animated?: boolean;
  locale?: MchLocale;
}) {
  const isZh = locale === "zh";
  const clampedGain = Math.max(40, Math.min(100, syncGain));
  const clampedPhase = Math.max(-18, Math.min(18, phaseOffset));
  const harmonicLock = Math.max(
    18,
    Math.min(100, Math.round(clampedGain - Math.abs(clampedPhase) * 1.4))
  );

  const pilotAmp = 14 + ((clampedGain - 40) / 60) * 26;
  const refPath = buildWavePath(34, 0);
  const pilotPath = buildWavePath(pilotAmp, ((clampedPhase * Math.PI) / 180) * 3);

  const lockTone: MchBadgeTone =
    harmonicLock >= 82 ? "sync" : harmonicLock >= 62 ? "amber" : "vermilion";

  return (
    <div className="mch-chamber p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="mch-mono text-[10.5px] font-bold tracking-[0.12em] text-[var(--mch-ink-muted)] uppercase">
          {isZh ? "双通道神经同步示波器" : "HARMONIC NEURAL WAVEFORM SCOPE"}
        </span>
        <MchBadge tone={lockTone}>
          {isZh ? `同步率 ${harmonicLock}%` : `SYNC ${harmonicLock}%`}
        </MchBadge>
      </div>

      <svg
        viewBox="0 0 280 120"
        fill="none"
        className="mt-2.5 h-32 w-full"
        role="img"
        aria-label={`Harmonic sync ${harmonicLock}% with phase offset ${clampedPhase} deg`}
      >
        {/* Calibrated Oscilloscope Graticule */}
        {[20, 40, 60, 80, 100].map((y) => (
          <line
            key={y}
            x1="0"
            y1={y}
            x2="280"
            y2={y}
            stroke="var(--mch-grid-line)"
            strokeWidth={y === 60 ? "1" : "0.7"}
            strokeDasharray={y === 60 ? undefined : "3 3"}
          />
        ))}
        {[40, 80, 120, 160, 200, 240].map((x) => (
          <line
            key={x}
            x1={x}
            y1="8"
            x2={x}
            y2="112"
            stroke="var(--mch-grid-line)"
            strokeWidth="0.7"
            strokeDasharray="3 3"
          />
        ))}

        {/* Reference Core Curve (Cyan Dashed) */}
        <path
          d={refPath}
          stroke="var(--mch-cyan)"
          strokeWidth="1.5"
          strokeDasharray="6 4"
          className={animated ? "mch-wave-drift" : ""}
        />

        {/* Pilot Neural Signal Curve (Active Alert Color) */}
        <path
          d={pilotPath}
          stroke={harmonicLock < 62 ? "var(--mch-vermilion)" : "var(--mch-alert)"}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>

      <div className="mt-2 grid grid-cols-3 gap-2 border-t border-[var(--mch-border-faint)] pt-2 text-center">
        <div>
          <div className="mch-mono text-[9.5px] text-[var(--mch-ink-muted)] uppercase">
            {isZh ? "增益" : "GAIN"}
          </div>
          <div className="mch-mono text-[12.5px] font-bold text-[var(--mch-ink)]">
            {clampedGain}%
          </div>
        </div>
        <div>
          <div className="mch-mono text-[9.5px] text-[var(--mch-ink-muted)] uppercase">
            {isZh ? "相位差" : "PHASE"}
          </div>
          <div className="mch-mono text-[12.5px] font-bold text-[var(--mch-alert-text)]">
            {clampedPhase >= 0 ? `+${clampedPhase}°` : `${clampedPhase}°`}
          </div>
        </div>
        <div>
          <div className="mch-mono text-[9.5px] text-[var(--mch-ink-muted)] uppercase">
            {isZh ? "载频" : "CARRIER"}
          </div>
          <div className="mch-mono text-[12.5px] font-bold text-[var(--mch-cyan-text)]">418 Hz</div>
        </div>
      </div>
    </div>
  );
}

/**
 * Live Tactical Alert Switcher (Condition Amber vs. Condition Red Vermilion).
 */
export function MchAlertSwitcher({
  mode,
  onChange,
  locale = "zh",
}: {
  mode: MchAlertMode;
  onChange: (next: MchAlertMode) => void;
  locale?: MchLocale;
}) {
  const isZh = locale === "zh";
  return (
    <div
      className="mch-deck inline-flex flex-wrap items-center gap-1 p-1"
      role="group"
      aria-label={isZh ? "战术警戒模式切换" : "Tactical Alert Condition Switch"}
    >
      <button
        type="button"
        aria-pressed={mode === "amber"}
        onClick={() => onChange("amber")}
        className={`mch-mono mch-transition rounded-[var(--mch-radius-ctrl)] px-2.5 py-1 text-[11px] font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mch-alert)] ${
          mode === "amber"
            ? "bg-[var(--mch-amber-fill)] text-[var(--mch-on-amber)]"
            : "text-[var(--mch-ink-sub)] hover:bg-[var(--mch-bg-card)] hover:text-[var(--mch-ink)]"
        }`}
      >
        {isZh ? "琥珀通常态" : "COND AMBER"}
      </button>
      <button
        type="button"
        aria-pressed={mode === "vermilion"}
        onClick={() => onChange("vermilion")}
        className={`mch-mono mch-transition rounded-[var(--mch-radius-ctrl)] px-2.5 py-1 text-[11px] font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mch-alert)] ${
          mode === "vermilion"
            ? "bg-[var(--mch-vermilion-fill)] text-[var(--mch-on-vermilion)]"
            : "text-[var(--mch-ink-sub)] hover:bg-[var(--mch-bg-card)] hover:text-[var(--mch-ink)]"
        }`}
      >
        {isZh ? "朱红一级警戒" : "COND RED"}
      </button>
    </div>
  );
}

export function MchIcon({
  icon: Icon,
  size = "sm",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: MchIconSize;
  className?: string;
}) {
  const cfg = ICON_SCALE[size];
  return <Icon size={cfg.size} strokeWidth={cfg.strokeWidth} className={className} />;
}

export function MchSpinner({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className={`mch-spinner-rot ${className}`}
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.8" strokeOpacity="0.28" />
      <path d="M8 2 A6 6 0 0 1 14 8" stroke="currentColor" strokeWidth="2.1" strokeLinecap="butt" />
    </svg>
  );
}

export function MchBadge({
  tone = "alert",
  className = "",
  children,
}: {
  tone?: MchBadgeTone;
  className?: string;
  children: React.ReactNode;
}) {
  const styles: Record<MchBadgeTone, React.CSSProperties> = {
    alert: {
      backgroundColor: "var(--mch-alert-soft)",
      color: "var(--mch-alert-text)",
      borderColor: "var(--mch-alert)",
    },
    amber: {
      backgroundColor: "var(--mch-amber-soft)",
      color: "var(--mch-amber-text)",
      borderColor: "var(--mch-amber)",
    },
    vermilion: {
      backgroundColor: "var(--mch-vermilion-soft)",
      color: "var(--mch-vermilion-text)",
      borderColor: "var(--mch-vermilion)",
    },
    sync: {
      backgroundColor: "var(--mch-sync-soft)",
      color: "var(--mch-sync-text)",
      borderColor: "var(--mch-sync)",
    },
    cyan: {
      backgroundColor: "var(--mch-cyan-soft)",
      color: "var(--mch-cyan-text)",
      borderColor: "var(--mch-cyan)",
    },
    muted: {
      backgroundColor: "var(--mch-bg-surface)",
      color: "var(--mch-ink-sub)",
      borderColor: "var(--mch-border)",
    },
  };

  return (
    <span
      style={styles[tone]}
      className={`mch-mono inline-flex items-center gap-1.5 rounded-[var(--mch-radius-pill)] border px-2 py-0.5 text-[11px] font-bold uppercase ${className}`}
    >
      {children}
    </span>
  );
}

export interface MchButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost" | "danger";
  loading?: boolean;
}

export function MchButton({
  variant = "primary",
  loading = false,
  disabled = false,
  className = "",
  type = "button",
  children,
  ...rest
}: MchButtonProps) {
  const isDisabled = disabled || loading;

  const variantClass =
    variant === "primary"
      ? "border-[var(--mch-alert)] bg-[var(--mch-alert-fill)] text-[var(--mch-on-alert)] hover:bg-[var(--mch-alert-hover)]"
      : variant === "danger"
        ? "border-[var(--mch-vermilion)] bg-[var(--mch-vermilion-fill)] text-[var(--mch-on-vermilion)] hover:bg-[var(--mch-vermilion-hover)]"
        : variant === "ghost"
          ? "border-transparent bg-transparent text-[var(--mch-ink-sub)] hover:bg-[var(--mch-alert-soft)] hover:text-[var(--mch-alert-text)]"
          : "border-[var(--mch-border-strong)] bg-[var(--mch-bg-card)] text-[var(--mch-ink)] hover:border-[var(--mch-alert)] hover:bg-[var(--mch-alert-soft)] hover:text-[var(--mch-alert-text)]";

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={`mch-mono mch-transition inline-flex items-center justify-center gap-1.5 rounded-[var(--mch-radius-ctrl)] border px-3.5 py-2 text-[12px] font-bold tracking-[0.05em] uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mch-alert)] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-45 ${variantClass} ${className}`}
      {...rest}
    >
      {loading ? <MchSpinner /> : null}
      {children}
    </button>
  );
}

export interface MchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  helper?: string;
  error?: string;
}

export function MchInput({ id, label, helper, error, className = "", ...rest }: MchInputProps) {
  return (
    <div className="min-w-0 space-y-1.5">
      <label
        htmlFor={id}
        className="mch-mono block text-[11px] font-bold tracking-[0.08em] text-[var(--mch-ink-sub)] uppercase"
      >
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? "true" : undefined}
        className={`mch-mono mch-transition w-full rounded-[var(--mch-radius-ctrl)] border bg-[var(--mch-bg-deep)] px-3 py-2 text-[13px] text-[var(--mch-ink)] placeholder:text-[var(--mch-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mch-alert)] disabled:cursor-not-allowed disabled:opacity-45 ${
          error ? "border-[var(--mch-vermilion)]" : "border-[var(--mch-border-strong)]"
        } ${className}`}
        {...rest}
      />
      {error ? (
        <div
          role="alert"
          className="flex items-center gap-1.5 text-[12px] font-semibold text-[var(--mch-vermilion-text)]"
        >
          <MchIcon icon={AlertOctagon} size="xs" className="shrink-0" />
          <span>{error}</span>
        </div>
      ) : helper ? (
        <div className="text-[11.5px] text-[var(--mch-ink-muted)]">{helper}</div>
      ) : null}
    </div>
  );
}

export function MchToggle({
  label,
  description,
  checked,
  onChange,
  disabled = false,
}: {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (next: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <div className="mch-deck flex items-center justify-between gap-3 px-3.5 py-2.5">
      <div className="min-w-0">
        <div className="text-[13px] font-semibold text-[var(--mch-ink)]">{label}</div>
        {description ? (
          <div className="mt-0.5 text-[11.5px] text-[var(--mch-ink-muted)]">{description}</div>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`mch-transition relative inline-flex h-6 w-11 shrink-0 items-center rounded-[var(--mch-radius-ctrl)] border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mch-alert)] disabled:cursor-not-allowed disabled:opacity-45 ${
          checked
            ? "border-[var(--mch-alert)] bg-[var(--mch-alert-fill)]"
            : "border-[var(--mch-border-strong)] bg-[var(--mch-bg-deep)]"
        }`}
      >
        <span
          className={`mch-transition h-4 w-4 rounded-[1px] ${
            checked
              ? "translate-x-5 bg-[var(--mch-on-alert)]"
              : "translate-x-0 bg-[var(--mch-ink-muted)]"
          }`}
        />
      </button>
    </div>
  );
}

export function MchTabs<T extends string>({
  items,
  value,
  onChange,
}: {
  items: Array<{ id: T; label: string }>;
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div role="tablist" className="mch-deck inline-flex flex-wrap items-center gap-1 p-1">
      {items.map((item) => {
        const selected = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(item.id)}
            className={`mch-mono mch-transition rounded-[var(--mch-radius-ctrl)] border px-3 py-1.5 text-[11.5px] font-bold uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mch-alert)] ${
              selected
                ? "border-[var(--mch-alert)] bg-[var(--mch-alert-fill)] text-[var(--mch-on-alert)]"
                : "border-transparent bg-transparent text-[var(--mch-ink-sub)] hover:bg-[var(--mch-bg-card)] hover:text-[var(--mch-ink)]"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

export const DEFAULT_HEX_CELLS: MchHexCell[] = [
  {
    id: "hx-1",
    code: "A-01",
    label: { zh: "前部装甲壁", en: "Forward Plate" },
    integrity: 96,
    status: "nominal",
  },
  {
    id: "hx-2",
    code: "A-02",
    label: { zh: "顶部力场环", en: "Upper Field Ring" },
    integrity: 82,
    status: "strain",
  },
  {
    id: "hx-3",
    code: "B-01",
    label: { zh: "左舷散热阵", en: "Port Thermal Cell" },
    integrity: 94,
    status: "nominal",
  },
  {
    id: "hx-4",
    code: "CORE",
    label: { zh: "中枢阻隔核", en: "Central Core Gate" },
    integrity: 99,
    status: "nominal",
  },
  {
    id: "hx-5",
    code: "B-02",
    label: { zh: "右舷屏障壁", en: "Starboard Barrier" },
    integrity: 44,
    status: "breach",
  },
  {
    id: "hx-6",
    code: "C-01",
    label: { zh: "下层电缆舱", en: "Lower Umbilical" },
    integrity: 78,
    status: "strain",
  },
  {
    id: "hx-7",
    code: "C-02",
    label: { zh: "备用能源槽", en: "Reserve Capacitor" },
    integrity: 91,
    status: "nominal",
  },
];

/**
 * Interactive Mecha Cockpit Anime Primitives Lab (Default Scene Export).
 */
export default function MechaCockpitAnimePrimitives({ locale = "zh" }: { locale?: MchLocale }) {
  const isZh = locale === "zh";
  const [alertMode, setAlertMode] = React.useState<MchAlertMode>("amber");
  const [selectedHex, setSelectedHex] = React.useState("hx-5");
  const [tab, setTab] = React.useState<"bridge" | "consensus" | "harmonic">("bridge");
  const [hazardOn, setHazardOn] = React.useState(true);
  const [loadingDemo, setLoadingDemo] = React.useState(false);
  const [pilotCallsign, setPilotCallsign] = React.useState("UNIT-07-PILOT");

  const swatches = [
    { label: isZh ? "驾驶舱漆黑" : "Cockpit Void", varName: "--mch-bg" },
    { label: isZh ? "战术面板" : "HUD Card", varName: "--mch-bg-card" },
    { label: isZh ? "信号琥珀" : "Signal Amber", varName: "--mch-amber-fill" },
    { label: isZh ? "警戒朱红" : "Alert Vermilion", varName: "--mch-vermilion-fill" },
    { label: isZh ? "谐波锁定" : "Sync Emerald", varName: "--mch-sync-fill" },
    { label: isZh ? "辅助遥测" : "Aux Cyan", varName: "--mch-cyan-fill" },
  ];

  const iconItems = [
    { icon: Hexagon, name: "HEX" },
    { icon: Activity, name: "SYNC" },
    { icon: Crosshair, name: "LOCK" },
    { icon: Shield, name: "FIELD" },
    { icon: Cpu, name: "CORE" },
    { icon: Gauge, name: "LOAD" },
    { icon: Radio, name: "COMM" },
    { icon: Zap, name: "PWR" },
    { icon: AlertOctagon, name: "WARN" },
    { icon: Terminal, name: "BUS" },
    { icon: Sliders, name: "CAL" },
    { icon: Check, name: "VOTE" },
  ];

  const handleTestConsensus = () => {
    setLoadingDemo(true);
    window.setTimeout(() => setLoadingDemo(false), 1000);
  };

  return (
    <div className={`mch-root ${mchAlertClass(alertMode)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-5 px-4 py-6 sm:px-8 sm:py-8">
        <MchFrame active hazard={hazardOn}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <MchHexEmblem className="h-10 w-10 shrink-0" />
              <div className="min-w-0">
                <div className="mch-mono text-[11px] font-bold tracking-[0.14em] text-[var(--mch-alert-text)] uppercase">
                  AIGIS-07 // PRIMITIVES & SIGNAGE LAB
                </div>
                <h1 className="mch-display text-[23px] font-bold text-[var(--mch-ink)] uppercase sm:text-[27px]">
                  {isZh ? "机甲驾驶舱与超算原语实验室" : "Mecha Cockpit Primitives Lab"}
                </h1>
              </div>
            </div>
            <MchAlertSwitcher mode={alertMode} onChange={setAlertMode} locale={locale} />
          </div>
          <div className="mt-4">
            <MchBanner
              code="CONDITION // 07"
              jp="機甲統合管制"
              zh="第一战术警戒态 · 双极对比度校核通过"
              en="TACTICAL HUD SPEC · DUAL POLARITY VERIFIED"
              statusLabel={alertMode === "amber" ? "AMBER" : "RED ALERT"}
              tone={alertMode === "amber" ? "amber" : "vermilion"}
              locale={locale}
            />
          </div>
        </MchFrame>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <MchFrame hazard={hazardOn}>
              <div className="mch-mono text-[11px] font-bold tracking-[0.12em] text-[var(--mch-ink-muted)] uppercase">
                {isZh
                  ? "01 · 漆黑与日光技师手册双极色阶"
                  : "01 · COCKPIT DARK & MANUAL LIGHT SWATCHES"}
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {swatches.map((sw) => (
                  <div key={sw.varName} className="mch-deck flex items-center gap-2.5 p-2">
                    <span
                      className="h-7 w-7 shrink-0 rounded-[var(--mch-radius-ctrl)] border border-[var(--mch-border-strong)]"
                      style={{ backgroundColor: `var(${sw.varName})` }}
                    />
                    <div className="min-w-0">
                      <div className="truncate text-[12px] font-semibold text-[var(--mch-ink)]">
                        {sw.label}
                      </div>
                      <div className="mch-mono truncate text-[10px] text-[var(--mch-ink-muted)]">
                        {sw.varName}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </MchFrame>

            <MchFrame hazard={hazardOn}>
              <div className="mch-mono text-[11px] font-bold tracking-[0.12em] text-[var(--mch-ink-muted)] uppercase">
                {isZh ? "02 · 七态航电控件与错误校验" : "02 · 7-STATE AVIONICS CONTROLS"}
              </div>
              <div className="mt-3 space-y-4">
                <MchTabs
                  value={tab}
                  onChange={setTab}
                  items={[
                    { id: "bridge", label: isZh ? "01 管制舱" : "01 BRIDGE" },
                    { id: "consensus", label: isZh ? "02 三重合议" : "02 CONSENSUS" },
                    { id: "harmonic", label: isZh ? "03 谐波同步" : "03 HARMONIC" },
                  ]}
                />

                <div className="flex flex-wrap items-center gap-2">
                  <MchButton variant="primary" loading={loadingDemo} onClick={handleTestConsensus}>
                    {loadingDemo
                      ? isZh
                        ? "表决运算中..."
                        : "VOTING..."
                      : isZh
                        ? "触发三重表决"
                        : "RUN CONSENSUS"}
                  </MchButton>
                  <MchButton variant="outline">{isZh ? "锁定相位" : "LOCK PHASE"}</MchButton>
                  <MchButton variant="danger">{isZh ? "紧急弹射" : "EJECT PLUG"}</MchButton>
                  <MchButton variant="outline" disabled>
                    {isZh ? "封印态" : "SEALED"}
                  </MchButton>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  <MchBadge tone="amber">{isZh ? "琥珀通常" : "COND AMBER"}</MchBadge>
                  <MchBadge tone="vermilion">{isZh ? "朱红警戒" : "COND RED"}</MchBadge>
                  <MchBadge tone="sync">{isZh ? "同步 94.6%" : "SYNC 94.6%"}</MchBadge>
                  <MchBadge tone="cyan">{isZh ? "总线 418Hz" : "BUS 418HZ"}</MchBadge>
                  <MchBadge tone="muted">{isZh ? "待机" : "STANDBY"}</MchBadge>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <MchInput
                    id="mch-prim-pilot"
                    label={isZh ? "驾驶员编号" : "PILOT CALLSIGN"}
                    value={pilotCallsign}
                    onChange={(e) => setPilotCallsign(e.target.value)}
                    helper={
                      isZh ? "键盘 Tab 焦点框符合高对比规范" : "High-contrast keyboard focus ring"
                    }
                  />
                  <MchInput
                    id="mch-prim-err"
                    label={isZh ? "插栓错误态示例" : "PLUG ERROR SAMPLE"}
                    value="ERR-99"
                    readOnly
                    error={
                      isZh
                        ? "认证失败：密匙须以 AGS07- 开头"
                        : "Auth failed: requires AGS07- prefix"
                    }
                  />
                </div>

                <MchToggle
                  label={isZh ? "JIS 斜纹警示边条" : "JIS Diagonal Hazard Trim"}
                  description={
                    isZh
                      ? "仅饰于面板顶缘 6px 边条，绝不覆盖正文或数据表格。"
                      : "Confined strictly to 6px top panel trim, never behind readable copy."
                  }
                  checked={hazardOn}
                  onChange={setHazardOn}
                />
              </div>
            </MchFrame>
          </div>

          <div className="min-w-0 space-y-5 lg:col-span-5">
            <MchFrame>
              <div className="mch-mono mb-3 text-[11px] font-bold tracking-[0.12em] text-[var(--mch-ink-muted)] uppercase">
                {isZh ? "03 · 蜂巢六边形阵与同步示波器" : "03 · HONEYCOMB GRID & WAVEFORM SCOPE"}
              </div>
              <div className="space-y-4">
                <MchHexAlertGrid
                  cells={DEFAULT_HEX_CELLS}
                  selectedId={selectedHex}
                  onSelect={setSelectedHex}
                  locale={locale}
                />
                <MchWaveMonitor syncGain={92} phaseOffset={2} locale={locale} />
              </div>
            </MchFrame>

            <MchFrame>
              <div className="mch-mono text-[11px] font-bold tracking-[0.12em] text-[var(--mch-ink-muted)] uppercase">
                {isZh ? "04 · 1.8px 航电与战术图标阵" : "04 · 1.8PX AVIONICS ICON SET"}
              </div>
              <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6">
                {iconItems.map((item) => (
                  <div
                    key={item.name}
                    className="mch-deck flex flex-col items-center justify-center gap-1 py-2.5"
                  >
                    <MchIcon icon={item.icon} size="md" className="text-[var(--mch-alert-text)]" />
                    <span className="mch-mono text-[9.5px] font-bold text-[var(--mch-ink-muted)]">
                      {item.name}
                    </span>
                  </div>
                ))}
              </div>
            </MchFrame>
          </div>
        </div>
      </div>
    </div>
  );
}
