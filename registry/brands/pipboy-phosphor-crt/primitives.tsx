import {
  Activity,
  AlertTriangle,
  BatteryCharging,
  Check,
  Compass,
  Cpu,
  Gauge,
  HeartPulse,
  Radio,
  Shield,
  Sliders,
  Terminal,
  Zap,
} from "lucide-react";
import * as React from "react";

export type PpbLocale = "zh" | "en";
export type PpbTubeId = "p31" | "p3";
export type PpbIconSize = "xs" | "sm" | "md" | "lg";
export type PpbBadgeTone = "tube" | "phosphor" | "amber" | "rad" | "danger" | "muted";
export type PpbLimbId = "head" | "torso" | "leftArm" | "rightArm" | "legs";

export function ppbTubeClass(tube: PpbTubeId): string {
  return `ppb-tube-${tube}`;
}

const ICON_SCALE: Record<PpbIconSize, { size: number; strokeWidth: number }> = {
  xs: { size: 14, strokeWidth: 1.8 },
  sm: { size: 16, strokeWidth: 1.75 },
  md: { size: 18, strokeWidth: 1.7 },
  lg: { size: 22, strokeWidth: 1.65 },
};

/**
 * Clean-room VAULTFIELD MARK-IV wrist-oscilloscope emblem.
 */
export function PpbVaultMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      role="img"
      aria-label="VAULTFIELD MARK-IV Phosphor CRT Mark"
    >
      <rect
        x="3"
        y="4"
        width="30"
        height="28"
        rx="4"
        fill="var(--ppb-tube-soft)"
        stroke="var(--ppb-tube)"
        strokeWidth="1.6"
      />
      <rect
        x="6.5"
        y="8"
        width="23"
        height="16"
        rx="2"
        fill="var(--ppb-bg-deep)"
        stroke="var(--ppb-border-strong)"
        strokeWidth="1.2"
      />
      <path
        d="M8.5 16 H13 L15.5 11.5 L18.5 20.5 L21 14 L23 16 H27.5"
        stroke="var(--ppb-tube)"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="28" r="1.5" fill="var(--ppb-tube)" />
      <rect x="14.5" y="26.8" width="6" height="2.4" rx="1" fill="var(--ppb-tube)" />
      <rect x="22.5" y="26.8" width="6" height="2.4" rx="1" fill="var(--ppb-border-strong)" />
    </svg>
  );
}

/**
 * Rugged phosphor CRT screen frame with corner reticles and optional scanline film.
 */
export function PpbCrtFrame({
  active = false,
  scanlines = true,
  className = "",
  children,
}: {
  active?: boolean;
  scanlines?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${active ? "ppb-panel-active" : "ppb-panel"} relative overflow-hidden p-4 sm:p-5 ${className}`}
    >
      {scanlines ? (
        <div
          aria-hidden="true"
          className="ppb-scanlines pointer-events-none absolute inset-0 z-0 opacity-85"
        />
      ) : null}
      {/* Crisp corner oscilloscope bracket reticles */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1.5 left-1.5 z-10 h-2.5 w-2.5 border-t-2 border-l-2 border-[var(--ppb-tube)] opacity-75"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1.5 right-1.5 z-10 h-2.5 w-2.5 border-t-2 border-r-2 border-[var(--ppb-tube)] opacity-75"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 left-1.5 z-10 h-2.5 w-2.5 border-b-2 border-l-2 border-[var(--ppb-tube)] opacity-75"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-1.5 bottom-1.5 z-10 h-2.5 w-2.5 border-r-2 border-b-2 border-[var(--ppb-tube)] opacity-75"
      />
      <div className="relative z-10 min-w-0">{children}</div>
    </div>
  );
}

/**
 * Chunky discrete segmented vitality / AP / radiation CRT bar gauge.
 */
export function PpbSegmentedBar({
  label,
  value,
  max = 100,
  segments = 12,
  unit = "%",
  tone = "tube",
  className = "",
}: {
  label: string;
  value: number;
  max?: number;
  segments?: number;
  unit?: string;
  tone?: "tube" | "rad" | "amber" | "danger";
  className?: string;
}) {
  const clamped = Math.max(0, Math.min(max, value));
  const ratio = max > 0 ? clamped / max : 0;
  const filledCount = Math.round(ratio * segments);

  const fillVar =
    tone === "rad"
      ? "var(--ppb-rad-fill)"
      : tone === "amber"
        ? "var(--ppb-amber-fill)"
        : tone === "danger"
          ? "var(--ppb-danger-fill)"
          : "var(--ppb-tube-fill)";

  const textVar =
    tone === "rad"
      ? "var(--ppb-rad-text)"
      : tone === "amber"
        ? "var(--ppb-amber-text)"
        : tone === "danger"
          ? "var(--ppb-danger-text)"
          : "var(--ppb-tube-text)";

  return (
    <div className={`min-w-0 space-y-1.5 ${className}`}>
      <div className="flex items-center justify-between gap-2">
        <span className="ppb-mono text-[11px] font-semibold tracking-[0.1em] text-[var(--ppb-ink-sub)] uppercase">
          {label}
        </span>
        <span className="ppb-mono text-[12px] font-bold" style={{ color: textVar }}>
          {Math.round(clamped)}/{max} {unit}
        </span>
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuenow={Math.round(clamped)}
        aria-valuemin={0}
        aria-valuemax={max}
        className="flex gap-1 rounded-[var(--ppb-radius-ctrl)] border border-[var(--ppb-border)] bg-[var(--ppb-bg-deep)] p-1"
      >
        {Array.from({ length: segments }, (_, idx) => {
          const lit = idx < filledCount;
          return (
            <span
              key={idx}
              className="ppb-transition h-3 flex-1 rounded-[var(--ppb-radius-seg)]"
              style={{
                backgroundColor: lit ? fillVar : "var(--ppb-bg-surface)",
                opacity: lit ? 1 : 0.55,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

/**
 * Analog-digital Geiger ionizing radiation dosimeter dial.
 */
export function PpbGeigerGauge({
  rateMSv,
  locale = "zh",
}: {
  rateMSv: number;
  locale?: PpbLocale;
}) {
  const isZh = locale === "zh";
  const clamped = Math.max(0.05, Math.min(8.5, rateMSv));
  const norm = (clamped - 0.05) / (8.5 - 0.05);
  const angleDeg = -125 + norm * 250;
  const cpm = Math.round(clamped * 185);
  const riskTone: PpbBadgeTone = clamped >= 5.0 ? "danger" : clamped >= 2.2 ? "rad" : "tube";
  const riskLabel =
    clamped >= 5.0
      ? isZh
        ? "高危辐射"
        : "CRITICAL"
      : clamped >= 2.2
        ? isZh
          ? "中度警戒"
          : "ELEVATED"
        : isZh
          ? "安全本底"
          : "NOMINAL";

  const needleColor =
    clamped >= 5.0 ? "var(--ppb-danger)" : clamped >= 2.2 ? "var(--ppb-rad)" : "var(--ppb-tube)";

  return (
    <div className="ppb-chamber flex flex-col items-center p-4">
      <div className="flex w-full items-center justify-between gap-2">
        <span className="ppb-mono text-[10.5px] font-semibold tracking-[0.12em] text-[var(--ppb-ink-muted)] uppercase">
          {isZh ? "盖革剂量仪" : "GEIGER DOSIMETER"}
        </span>
        <PpbBadge tone={riskTone}>{riskLabel}</PpbBadge>
      </div>
      <svg
        viewBox="0 0 180 124"
        fill="none"
        className="mt-2 h-32 w-full max-w-[210px]"
        role="img"
        aria-label={`Geiger rate ${clamped.toFixed(2)} mSv/h`}
      >
        <path
          d="M26 98 A64 64 0 1 1 154 98"
          stroke="var(--ppb-border)"
          strokeWidth="10"
          strokeLinecap="butt"
        />
        <path
          d="M26 98 A64 64 0 0 1 90 22"
          stroke="var(--ppb-tube)"
          strokeWidth="10"
          strokeOpacity="0.82"
          strokeLinecap="butt"
        />
        <path
          d="M93 22 A64 64 0 0 1 142 52"
          stroke="var(--ppb-rad)"
          strokeWidth="10"
          strokeOpacity="0.85"
          strokeLinecap="butt"
        />
        <path
          d="M144 55 A64 64 0 0 1 154 98"
          stroke="var(--ppb-danger)"
          strokeWidth="10"
          strokeOpacity="0.88"
          strokeLinecap="butt"
        />
        {/* Graticule ticks */}
        {[-120, -80, -40, 0, 40, 80, 120].map((deg) => (
          <line
            key={deg}
            x1="90"
            y1="30"
            x2="90"
            y2="39"
            stroke="var(--ppb-ink-muted)"
            strokeWidth="1.4"
            transform={`rotate(${deg} 90 86)`}
          />
        ))}
        {/* Deflecting Dosimeter Needle */}
        <g transform={`rotate(${angleDeg} 90 86)`}>
          <line
            x1="90"
            y1="86"
            x2="90"
            y2="34"
            stroke={needleColor}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>
        <circle cx="90" cy="86" r="6" fill={needleColor} />
        <circle cx="90" cy="86" r="2.5" fill="var(--ppb-bg-deep)" />
        <text
          x="90"
          y="113"
          textAnchor="middle"
          fill="var(--ppb-ink)"
          fontSize="14"
          fontWeight="700"
          fontFamily="var(--ppb-font-mono)"
        >
          {clamped.toFixed(2)} mSv/h
        </text>
      </svg>
      <div className="mt-1 grid w-full grid-cols-2 gap-2 border-t border-[var(--ppb-border-faint)] pt-2.5 text-center">
        <div>
          <div className="ppb-mono text-[10px] text-[var(--ppb-ink-muted)] uppercase">CPM</div>
          <div className="ppb-mono text-[13px] font-bold text-[var(--ppb-ink)]">{cpm}</div>
        </div>
        <div>
          <div className="ppb-mono text-[10px] text-[var(--ppb-ink-muted)] uppercase">
            {isZh ? "屏蔽效能" : "SHIELD"}
          </div>
          <div className="ppb-mono text-[13px] font-bold text-[var(--ppb-tube-text)]">
            {Math.max(12, Math.round(98 - clamped * 7.5))}%
          </div>
        </div>
      </div>
    </div>
  );
}

function limbColor(val: number): string {
  return val < 55 ? "var(--ppb-danger)" : val < 80 ? "var(--ppb-rad)" : "var(--ppb-tube)";
}

/**
 * Interactive 5-zone anatomical diagnostic wireframe scanner.
 */
export function PpbBioScanWireframe({
  limbs,
  selectedLimb,
  onSelectLimb,
  locale = "zh",
}: {
  limbs: Record<PpbLimbId, number>;
  selectedLimb: PpbLimbId;
  onSelectLimb: (limb: PpbLimbId) => void;
  locale?: PpbLocale;
}) {
  const isZh = locale === "zh";

  const labels: Record<PpbLimbId, { zh: string; en: string }> = {
    head: { zh: "头部", en: "HEAD" },
    torso: { zh: "躯干", en: "TORSO" },
    leftArm: { zh: "左臂", en: "L-ARM" },
    rightArm: { zh: "右臂", en: "R-ARM" },
    legs: { zh: "下肢", en: "LEGS" },
  };

  return (
    <div className="ppb-chamber flex flex-col items-center p-4">
      <div className="flex w-full items-center justify-between gap-2">
        <span className="ppb-mono text-[10.5px] font-semibold tracking-[0.12em] text-[var(--ppb-ink-muted)] uppercase">
          {isZh ? "五区体征线框扫描" : "BIO-LIMB WIREFRAME"}
        </span>
        <span className="ppb-mono text-[11px] font-bold text-[var(--ppb-tube-text)]">
          {labels[selectedLimb][isZh ? "zh" : "en"]} · {limbs[selectedLimb]}%
        </span>
      </div>
      <svg
        viewBox="0 0 180 184"
        fill="none"
        className="mt-2 h-44 w-full max-w-[190px]"
        role="img"
        aria-label={
          isZh ? "交互式五部位体征诊断线框图" : "Interactive 5-zone bio-limb diagnostic wireframe"
        }
      >
        {/* Graticule backdrop lines */}
        <line
          x1="20"
          y1="45"
          x2="160"
          y2="45"
          stroke="var(--ppb-graticule-line)"
          strokeDasharray="3 3"
        />
        <line
          x1="20"
          y1="96"
          x2="160"
          y2="96"
          stroke="var(--ppb-graticule-line)"
          strokeDasharray="3 3"
        />
        <line
          x1="20"
          y1="146"
          x2="160"
          y2="146"
          stroke="var(--ppb-graticule-line)"
          strokeDasharray="3 3"
        />
        <line
          x1="90"
          y1="10"
          x2="90"
          y2="174"
          stroke="var(--ppb-graticule-line)"
          strokeDasharray="2 4"
        />

        {/* Head */}
        <circle
          cx="90"
          cy="30"
          r="15"
          fill={selectedLimb === "head" ? "var(--ppb-tube-soft)" : "transparent"}
          stroke={limbColor(limbs.head)}
          strokeWidth={selectedLimb === "head" ? "2.4" : "1.6"}
          className="cursor-pointer"
          onClick={() => onSelectLimb("head")}
        />
        {/* Torso */}
        <rect
          x="68"
          y="50"
          width="44"
          height="54"
          rx="5"
          fill={selectedLimb === "torso" ? "var(--ppb-tube-soft)" : "transparent"}
          stroke={limbColor(limbs.torso)}
          strokeWidth={selectedLimb === "torso" ? "2.4" : "1.6"}
          className="cursor-pointer"
          onClick={() => onSelectLimb("torso")}
        />
        {/* Left Arm */}
        <rect
          x="44"
          y="54"
          width="16"
          height="52"
          rx="4"
          fill={selectedLimb === "leftArm" ? "var(--ppb-tube-soft)" : "transparent"}
          stroke={limbColor(limbs.leftArm)}
          strokeWidth={selectedLimb === "leftArm" ? "2.4" : "1.6"}
          className="cursor-pointer"
          onClick={() => onSelectLimb("leftArm")}
        />
        {/* Right Arm */}
        <rect
          x="120"
          y="54"
          width="16"
          height="52"
          rx="4"
          fill={selectedLimb === "rightArm" ? "var(--ppb-tube-soft)" : "transparent"}
          stroke={limbColor(limbs.rightArm)}
          strokeWidth={selectedLimb === "rightArm" ? "2.4" : "1.6"}
          className="cursor-pointer"
          onClick={() => onSelectLimb("rightArm")}
        />
        {/* Legs */}
        <g className="cursor-pointer" onClick={() => onSelectLimb("legs")}>
          <rect
            x="69"
            y="110"
            width="17"
            height="60"
            rx="4"
            fill={selectedLimb === "legs" ? "var(--ppb-tube-soft)" : "transparent"}
            stroke={limbColor(limbs.legs)}
            strokeWidth={selectedLimb === "legs" ? "2.4" : "1.6"}
          />
          <rect
            x="94"
            y="110"
            width="17"
            height="60"
            rx="4"
            fill={selectedLimb === "legs" ? "var(--ppb-tube-soft)" : "transparent"}
            stroke={limbColor(limbs.legs)}
            strokeWidth={selectedLimb === "legs" ? "2.4" : "1.6"}
          />
        </g>
      </svg>

      {/* Accessible Keyboard Zone Buttons */}
      <div className="mt-2 flex flex-wrap justify-center gap-1.5">
        {(Object.keys(labels) as PpbLimbId[]).map((id) => {
          const active = selectedLimb === id;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={active}
              onClick={() => onSelectLimb(id)}
              className={`ppb-mono ppb-transition rounded-[var(--ppb-radius-ctrl)] border px-2 py-1 text-[10.5px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ppb-tube)] ${
                active
                  ? "border-[var(--ppb-tube)] bg-[var(--ppb-tube-fill)] text-[var(--ppb-on-tube)]"
                  : "border-[var(--ppb-border)] bg-[var(--ppb-bg-card)] text-[var(--ppb-ink-sub)] hover:border-[var(--ppb-border-strong)] hover:text-[var(--ppb-ink)]"
              }`}
            >
              {labels[id][isZh ? "zh" : "en"]} {limbs[id]}%
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Tactile mechanical rotary hardware tab rail (STAT / INV / DATA / MAP / RADIO).
 */
export function PpbRotaryTabs<T extends string>({
  items,
  value,
  onChange,
}: {
  items: Array<{ id: T; code: string; label: string }>;
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div role="tablist" className="ppb-deck flex flex-wrap items-center gap-1.5 p-1.5">
      {items.map((item) => {
        const selected = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(item.id)}
            className={`ppb-transition relative flex items-center gap-1.5 rounded-[var(--ppb-radius-ctrl)] border px-3 py-1.5 text-[12px] font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ppb-tube)] ${
              selected
                ? "border-[var(--ppb-tube)] bg-[var(--ppb-tube-fill)] text-[var(--ppb-on-tube)]"
                : "border-transparent bg-transparent text-[var(--ppb-ink-sub)] hover:border-[var(--ppb-border-strong)] hover:bg-[var(--ppb-bg-card)] hover:text-[var(--ppb-ink)]"
            }`}
          >
            <span className="ppb-mono text-[10.5px] tracking-[0.08em] uppercase">{item.code}</span>
            <span className="ppb-display text-[12px]">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/**
 * Live CRT Phosphor Tube Filter Switcher (P31 Green vs. P3 Amber).
 */
export function PpbTubeSwitcher({
  tube,
  onChange,
  locale = "zh",
}: {
  tube: PpbTubeId;
  onChange: (next: PpbTubeId) => void;
  locale?: PpbLocale;
}) {
  const isZh = locale === "zh";
  return (
    <div
      className="ppb-deck inline-flex flex-wrap items-center gap-1 p-1"
      role="group"
      aria-label={isZh ? "荧光管滤镜切换" : "CRT Phosphor Filter Switch"}
    >
      <button
        type="button"
        aria-pressed={tube === "p31"}
        onClick={() => onChange("p31")}
        className={`ppb-mono ppb-transition rounded-[var(--ppb-radius-ctrl)] px-2.5 py-1 text-[11px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ppb-tube)] ${
          tube === "p31"
            ? "bg-[var(--ppb-phosphor-fill)] text-[var(--ppb-on-phosphor)]"
            : "text-[var(--ppb-ink-sub)] hover:bg-[var(--ppb-bg-card)] hover:text-[var(--ppb-ink)]"
        }`}
      >
        {isZh ? "P31 绿磷管" : "P31 GREEN"}
      </button>
      <button
        type="button"
        aria-pressed={tube === "p3"}
        onClick={() => onChange("p3")}
        className={`ppb-mono ppb-transition rounded-[var(--ppb-radius-ctrl)] px-2.5 py-1 text-[11px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ppb-tube)] ${
          tube === "p3"
            ? "bg-[var(--ppb-amber-fill)] text-[var(--ppb-on-amber)]"
            : "text-[var(--ppb-ink-sub)] hover:bg-[var(--ppb-bg-card)] hover:text-[var(--ppb-ink)]"
        }`}
      >
        {isZh ? "P3 琥珀管" : "P3 AMBER"}
      </button>
    </div>
  );
}

export function PpbIcon({
  icon: Icon,
  size = "sm",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: PpbIconSize;
  className?: string;
}) {
  const cfg = ICON_SCALE[size];
  return <Icon size={cfg.size} strokeWidth={cfg.strokeWidth} className={className} />;
}

export function PpbSpinner({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className={`ppb-spinner-tick ${className}`}
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.8" strokeOpacity="0.28" />
      <path d="M8 2 A6 6 0 0 1 14 8" stroke="currentColor" strokeWidth="2" strokeLinecap="butt" />
    </svg>
  );
}

export function PpbBadge({
  tone = "tube",
  className = "",
  children,
}: {
  tone?: PpbBadgeTone;
  className?: string;
  children: React.ReactNode;
}) {
  const toneStyles: Record<PpbBadgeTone, React.CSSProperties> = {
    tube: {
      backgroundColor: "var(--ppb-tube-soft)",
      color: "var(--ppb-tube-text)",
      borderColor: "var(--ppb-tube)",
    },
    phosphor: {
      backgroundColor: "var(--ppb-phosphor-soft)",
      color: "var(--ppb-phosphor-text)",
      borderColor: "var(--ppb-phosphor)",
    },
    amber: {
      backgroundColor: "var(--ppb-amber-soft)",
      color: "var(--ppb-amber-text)",
      borderColor: "var(--ppb-amber)",
    },
    rad: {
      backgroundColor: "var(--ppb-rad-soft)",
      color: "var(--ppb-rad-text)",
      borderColor: "var(--ppb-rad)",
    },
    danger: {
      backgroundColor: "var(--ppb-danger-soft)",
      color: "var(--ppb-danger-text)",
      borderColor: "var(--ppb-danger)",
    },
    muted: {
      backgroundColor: "var(--ppb-bg-surface)",
      color: "var(--ppb-ink-sub)",
      borderColor: "var(--ppb-border)",
    },
  };

  return (
    <span
      style={toneStyles[tone]}
      className={`ppb-mono inline-flex items-center gap-1.5 rounded-[var(--ppb-radius-ctrl)] border px-2 py-0.5 text-[11px] font-semibold ${className}`}
    >
      {children}
    </span>
  );
}

export interface PpbButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost" | "danger";
  loading?: boolean;
}

export function PpbButton({
  variant = "primary",
  loading = false,
  disabled = false,
  className = "",
  type = "button",
  children,
  ...rest
}: PpbButtonProps) {
  const isDisabled = disabled || loading;

  const variantClass =
    variant === "primary"
      ? "border-[var(--ppb-tube)] bg-[var(--ppb-tube-fill)] text-[var(--ppb-on-tube)] hover:bg-[var(--ppb-tube-hover)]"
      : variant === "danger"
        ? "border-[var(--ppb-danger)] bg-[var(--ppb-danger-fill)] text-[var(--ppb-on-danger)] hover:bg-[var(--ppb-danger-hover)]"
        : variant === "ghost"
          ? "border-transparent bg-transparent text-[var(--ppb-ink-sub)] hover:bg-[var(--ppb-tube-soft)] hover:text-[var(--ppb-tube-text)]"
          : "border-[var(--ppb-border-strong)] bg-[var(--ppb-bg-card)] text-[var(--ppb-ink)] hover:border-[var(--ppb-tube)] hover:bg-[var(--ppb-tube-soft)] hover:text-[var(--ppb-tube-text)]";

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={`ppb-mono ppb-transition inline-flex items-center justify-center gap-1.5 rounded-[var(--ppb-radius-ctrl)] border px-3.5 py-2 text-[12px] font-bold tracking-[0.04em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ppb-tube)] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-45 ${variantClass} ${className}`}
      {...rest}
    >
      {loading ? <PpbSpinner /> : null}
      {children}
    </button>
  );
}

export interface PpbInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  helper?: string;
  error?: string;
}

export function PpbInput({ id, label, helper, error, className = "", ...rest }: PpbInputProps) {
  return (
    <div className="min-w-0 space-y-1.5">
      <label
        htmlFor={id}
        className="ppb-mono block text-[11.5px] font-semibold tracking-[0.06em] text-[var(--ppb-ink-sub)] uppercase"
      >
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? "true" : undefined}
        className={`ppb-mono ppb-transition w-full rounded-[var(--ppb-radius-ctrl)] border bg-[var(--ppb-bg-deep)] px-3 py-2 text-[13px] text-[var(--ppb-ink)] placeholder:text-[var(--ppb-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ppb-tube)] disabled:cursor-not-allowed disabled:opacity-45 ${
          error ? "border-[var(--ppb-danger)]" : "border-[var(--ppb-border-strong)]"
        } ${className}`}
        {...rest}
      />
      {error ? (
        <div
          role="alert"
          className="flex items-center gap-1.5 text-[12px] font-medium text-[var(--ppb-danger-text)]"
        >
          <PpbIcon icon={AlertTriangle} size="xs" className="shrink-0" />
          <span>{error}</span>
        </div>
      ) : helper ? (
        <div className="text-[11.5px] text-[var(--ppb-ink-muted)]">{helper}</div>
      ) : null}
    </div>
  );
}

export function PpbToggle({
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
    <div className="ppb-deck flex items-center justify-between gap-3 px-3.5 py-2.5">
      <div className="min-w-0">
        <div className="text-[13px] font-semibold text-[var(--ppb-ink)]">{label}</div>
        {description ? (
          <div className="mt-0.5 text-[11.5px] text-[var(--ppb-ink-muted)]">{description}</div>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`ppb-transition relative inline-flex h-6 w-11 shrink-0 items-center rounded-[var(--ppb-radius-ctrl)] border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ppb-tube)] disabled:cursor-not-allowed disabled:opacity-45 ${
          checked
            ? "border-[var(--ppb-tube)] bg-[var(--ppb-tube-fill)]"
            : "border-[var(--ppb-border-strong)] bg-[var(--ppb-bg-deep)]"
        }`}
      >
        <span
          className={`ppb-transition h-4 w-4 rounded-[2px] ${
            checked
              ? "translate-x-5 bg-[var(--ppb-on-tube)]"
              : "translate-x-0 bg-[var(--ppb-ink-muted)]"
          }`}
        />
      </button>
    </div>
  );
}

/**
 * Interactive Pip-Boy Phosphor CRT Primitives Lab (Default Scene Export).
 */
export default function PipboyPhosphorCrtPrimitives({ locale = "zh" }: { locale?: PpbLocale }) {
  const isZh = locale === "zh";
  const [tube, setTube] = React.useState<PpbTubeId>("p31");
  const [rotaryTab, setRotaryTab] = React.useState<"stat" | "inv" | "data">("stat");
  const [selectedLimb, setSelectedLimb] = React.useState<PpbLimbId>("torso");
  const [scanlinesOn, setScanlinesOn] = React.useState(true);
  const [loadingDemo, setLoadingDemo] = React.useState(false);
  const [inputCode, setInputCode] = React.useState("VFM04-ALPHA");

  const sampleLimbs: Record<PpbLimbId, number> = {
    head: 96,
    torso: 88,
    leftArm: 74,
    rightArm: 92,
    legs: 81,
  };

  const swatches = [
    { label: isZh ? "CRT 管壳" : "CRT Void", varName: "--ppb-bg" },
    { label: isZh ? "屏显面板" : "Screen Card", varName: "--ppb-bg-card" },
    { label: isZh ? "P31 绿磷" : "P31 Phosphor", varName: "--ppb-phosphor-fill" },
    { label: isZh ? "P3 琥珀" : "P3 Amber", varName: "--ppb-amber-fill" },
    { label: isZh ? "辐射警戒" : "Rad Band", varName: "--ppb-rad-fill" },
    { label: isZh ? "危急告警" : "Trauma Red", varName: "--ppb-danger-fill" },
  ];

  const iconItems = [
    { icon: Activity, name: "ECG" },
    { icon: Gauge, name: "RAD" },
    { icon: HeartPulse, name: "BIO" },
    { icon: BatteryCharging, name: "CELL" },
    { icon: Radio, name: "FREQ" },
    { icon: Compass, name: "NAV" },
    { icon: Shield, name: "ARMOR" },
    { icon: Cpu, name: "OS-04" },
    { icon: Terminal, name: "CLI" },
    { icon: Sliders, name: "CAL" },
    { icon: Zap, name: "AP" },
    { icon: Check, name: "OK" },
  ];

  const triggerSync = () => {
    setLoadingDemo(true);
    window.setTimeout(() => setLoadingDemo(false), 1100);
  };

  return (
    <div className={`ppb-root ${ppbTubeClass(tube)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-5 px-4 py-6 sm:px-8 sm:py-8">
        <PpbCrtFrame active scanlines={scanlinesOn}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <PpbVaultMark className="h-10 w-10 shrink-0" />
              <div className="min-w-0">
                <div className="ppb-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--ppb-tube-text)] uppercase">
                  VAULTFIELD MARK-IV · PRIMITIVES LAB
                </div>
                <h1 className="ppb-display text-[22px] font-bold text-[var(--ppb-ink)] sm:text-[26px]">
                  {isZh ? "单色荧光腕机原语实验室" : "Phosphor CRT Primitives Lab"}
                </h1>
              </div>
            </div>
            <PpbTubeSwitcher tube={tube} onChange={setTube} locale={locale} />
          </div>
        </PpbCrtFrame>

        {/* Swatches & Rotary Header */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <PpbCrtFrame scanlines={scanlinesOn}>
              <div className="ppb-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--ppb-ink-muted)] uppercase">
                {isZh ? "01 · 双极色阶与分段仪表" : "01 · POLARITY LADDER & SEGMENTED GAUGES"}
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {swatches.map((sw) => (
                  <div key={sw.varName} className="ppb-deck flex items-center gap-2.5 p-2">
                    <span
                      className="h-7 w-7 shrink-0 rounded-[var(--ppb-radius-seg)] border border-[var(--ppb-border-strong)]"
                      style={{ backgroundColor: `var(${sw.varName})` }}
                    />
                    <div className="min-w-0">
                      <div className="truncate text-[12px] font-semibold text-[var(--ppb-ink)]">
                        {sw.label}
                      </div>
                      <div className="ppb-mono truncate text-[10px] text-[var(--ppb-ink-muted)]">
                        {sw.varName}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 space-y-3 border-t border-[var(--ppb-border-faint)] pt-4">
                <PpbSegmentedBar
                  label={isZh ? "生命体征 HP" : "VITALITY HP"}
                  value={88}
                  max={100}
                  segments={14}
                  tone="tube"
                />
                <PpbSegmentedBar
                  label={isZh ? "行动点数 AP" : "ACTION AP"}
                  value={72}
                  max={100}
                  segments={14}
                  tone="amber"
                />
                <PpbSegmentedBar
                  label={isZh ? "累积辐射 RAD" : "EXPOSURE RAD"}
                  value={26}
                  max={100}
                  segments={14}
                  tone="rad"
                  unit="mSv"
                />
              </div>
            </PpbCrtFrame>

            <PpbCrtFrame scanlines={scanlinesOn}>
              <div className="ppb-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--ppb-ink-muted)] uppercase">
                {isZh ? "02 · 旋钮页签与七态硬件控件" : "02 · ROTARY TABS & 7-STATE CONTROLS"}
              </div>
              <div className="mt-3 space-y-4">
                <PpbRotaryTabs
                  value={rotaryTab}
                  onChange={setRotaryTab}
                  items={[
                    { id: "stat", code: "01", label: isZh ? "状态 STAT" : "STAT" },
                    { id: "inv", code: "02", label: isZh ? "物资 INV" : "INV" },
                    { id: "data", code: "03", label: isZh ? "数据 DATA" : "DATA" },
                  ]}
                />

                <div className="flex flex-wrap items-center gap-2">
                  <PpbButton variant="primary" loading={loadingDemo} onClick={triggerSync}>
                    {loadingDemo
                      ? isZh
                        ? "校准中..."
                        : "CALIBRATING..."
                      : isZh
                        ? "执行自检"
                        : "RUN SELF-TEST"}
                  </PpbButton>
                  <PpbButton variant="outline">{isZh ? "导出日志" : "DUMP LOG"}</PpbButton>
                  <PpbButton variant="danger">{isZh ? "紧急净辐" : "PURGE RAD"}</PpbButton>
                  <PpbButton variant="outline" disabled>
                    {isZh ? "锁定态" : "LOCKED"}
                  </PpbButton>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  <PpbBadge tone="tube">{isZh ? "P31 锁定" : "P31 LOCKED"}</PpbBadge>
                  <PpbBadge tone="amber">{isZh ? "P3 滤镜" : "P3 FILTER"}</PpbBadge>
                  <PpbBadge tone="rad">{isZh ? "0.42 mSv/h" : "0.42 mSv/h"}</PpbBadge>
                  <PpbBadge tone="danger">{isZh ? "左臂微损" : "L-ARM 74%"}</PpbBadge>
                  <PpbBadge tone="muted">{isZh ? "离线缓存" : "CACHED"}</PpbBadge>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <PpbInput
                    id="ppb-prim-code"
                    label={isZh ? "扇区呼号" : "SECTOR CALLSIGN"}
                    value={inputCode}
                    onChange={(e) => setInputCode(e.target.value)}
                    helper={isZh ? "支持键盘 Tab 焦点框校验" : "Keyboard focus-visible verified"}
                  />
                  <PpbInput
                    id="ppb-prim-err"
                    label={isZh ? "错误态示例" : "ERROR STATE SAMPLE"}
                    value="BAD-KEY"
                    readOnly
                    error={isZh ? "无效前缀：须以 VFM04- 开头" : "Invalid prefix: requires VFM04-"}
                  />
                </div>

                <PpbToggle
                  label={
                    isZh ? "CRT 扫描线薄膜（<=4.5% 透明度）" : "CRT Scanline Film (<=4.5% Alpha)"
                  }
                  description={
                    isZh
                      ? "纯装饰低对比光栅线，确保文字始终符合 WCAG 2.1 AA。"
                      : "Non-intrusive raster lines keeping all text crisp and WCAG AA safe."
                  }
                  checked={scanlinesOn}
                  onChange={setScanlinesOn}
                />
              </div>
            </PpbCrtFrame>
          </div>

          <div className="min-w-0 space-y-5 lg:col-span-5">
            <PpbCrtFrame scanlines={scanlinesOn}>
              <div className="ppb-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--ppb-ink-muted)] uppercase">
                {isZh ? "03 · 体征线框与盖革剂量仪" : "03 · BIO-WIREFRAME & GEIGER DIAL"}
              </div>
              <div className="mt-3 space-y-4">
                <PpbBioScanWireframe
                  limbs={sampleLimbs}
                  selectedLimb={selectedLimb}
                  onSelectLimb={setSelectedLimb}
                  locale={locale}
                />
                <PpbGeigerGauge rateMSv={1.18} locale={locale} />
              </div>
            </PpbCrtFrame>

            <PpbCrtFrame scanlines={scanlinesOn}>
              <div className="ppb-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--ppb-ink-muted)] uppercase">
                {isZh ? "04 · 1.75px 野战仪器图标阵" : "04 · 1.75PX FIELD INSTRUMENT ICONS"}
              </div>
              <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6">
                {iconItems.map((item) => (
                  <div
                    key={item.name}
                    className="ppb-deck flex flex-col items-center justify-center gap-1 py-2.5"
                  >
                    <PpbIcon icon={item.icon} size="md" className="text-[var(--ppb-tube-text)]" />
                    <span className="ppb-mono text-[9.5px] font-semibold text-[var(--ppb-ink-muted)]">
                      {item.name}
                    </span>
                  </div>
                ))}
              </div>
            </PpbCrtFrame>
          </div>
        </div>
      </div>
    </div>
  );
}
