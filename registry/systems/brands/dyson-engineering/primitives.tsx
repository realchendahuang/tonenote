import {
  AlertCircle,
  Check,
  CheckCircle2,
  Cpu,
  Gauge,
  Info,
  SlidersHorizontal,
  Volume2,
  Wind,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room AeroVortex radial impeller emblem SVG (zero Dyson trademarks).
 */
export function AeroVortexMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="6" fill="var(--dys-carbon)" />
      <circle
        cx="16"
        cy="16"
        r="10"
        stroke="var(--dys-primary)"
        strokeWidth="2"
        strokeDasharray="16 6"
      />
      <circle cx="16" cy="16" r="5.5" stroke="var(--dys-copper)" strokeWidth="1.75" />
      <circle cx="16" cy="16" r="2.2" fill="var(--dys-ink-on-carbon)" />
      <path
        d="M16 6V10.5M26 16H21.5M16 26V21.5M6 16H10.5"
        stroke="var(--dys-ink-on-carbon)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DysonSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`dys-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function DysonSkeleton({ className = "" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--dys-radius-sm)" }}
      className={`dys-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type DysonButtonVariant = "primary" | "copper" | "carbon" | "outline" | "ghost" | "danger";
export type DysonButtonSize = "xs" | "sm" | "md" | "lg";

export interface DysonButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: DysonButtonVariant;
  size?: DysonButtonSize;
  loading?: boolean;
}

export function DysonButton({
  variant = "primary",
  size = "sm",
  loading = false,
  disabled = false,
  type = "button",
  className = "",
  style,
  children,
  ...rest
}: DysonButtonProps) {
  const isDisabled = disabled || loading;
  const [hovered, setHovered] = React.useState(false);

  const sizeClass: Record<DysonButtonSize, string> = {
    xs: "h-7 px-2.5 text-[11.5px] gap-1.5",
    sm: "h-8 px-3 text-xs gap-1.5",
    md: "h-9 px-4 text-[13px] gap-2",
    lg: "h-10 px-5 text-sm gap-2",
  };

  const getVariantStyle = (): React.CSSProperties => {
    switch (variant) {
      case "primary":
        return {
          backgroundColor:
            hovered && !isDisabled ? "var(--dys-primary-hover)" : "var(--dys-primary)",
          color: "var(--dys-ink-on-primary)",
          borderColor: hovered && !isDisabled ? "var(--dys-primary-hover)" : "var(--dys-primary)",
          boxShadow: "var(--dys-shadow-xs)",
        };
      case "copper":
        return {
          backgroundColor: hovered && !isDisabled ? "var(--dys-copper-hover)" : "var(--dys-copper)",
          color: "var(--dys-ink-on-copper)",
          borderColor: hovered && !isDisabled ? "var(--dys-copper-hover)" : "var(--dys-copper)",
          boxShadow: "var(--dys-shadow-xs)",
        };
      case "carbon":
        return {
          backgroundColor: hovered && !isDisabled ? "var(--dys-carbon-hover)" : "var(--dys-carbon)",
          color: "var(--dys-ink-on-carbon)",
          borderColor: hovered && !isDisabled ? "var(--dys-carbon-hover)" : "var(--dys-carbon)",
          boxShadow: "var(--dys-shadow-xs)",
        };
      case "outline":
        return {
          backgroundColor: hovered && !isDisabled ? "var(--dys-bg-hover)" : "var(--dys-bg-card)",
          color: "var(--dys-ink)",
          borderColor: hovered && !isDisabled ? "var(--dys-border-strong)" : "var(--dys-border)",
          boxShadow: "var(--dys-shadow-xs)",
        };
      case "ghost":
        return {
          backgroundColor: hovered && !isDisabled ? "var(--dys-bg-hover)" : "transparent",
          color: "var(--dys-ink)",
          borderColor: "transparent",
        };
      case "danger":
        return {
          backgroundColor: hovered && !isDisabled ? "var(--dys-danger-hover)" : "var(--dys-danger)",
          color: "var(--dys-ink-on-danger)",
          borderColor: hovered && !isDisabled ? "var(--dys-danger-hover)" : "var(--dys-danger)",
          boxShadow: "var(--dys-shadow-xs)",
        };
    }
  };

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        fontFamily: "var(--dys-font-sans)",
        borderRadius: "var(--dys-radius-sm)",
        ...getVariantStyle(),
        ...style,
      }}
      className={`dys-ctrl dys-focus inline-flex items-center justify-center border font-semibold whitespace-nowrap ${
        sizeClass[size]
      } ${isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"} ${className}`}
      {...rest}
    >
      {loading && <DysonSpinner size={13} />}
      {children}
    </button>
  );
}

export type DysonBadgeTone =
  | "fuchsia"
  | "copper"
  | "hepa"
  | "clean"
  | "warning"
  | "danger"
  | "neutral";

export function DysonBadge({
  tone = "neutral",
  children,
  className = "",
}: {
  tone?: DysonBadgeTone;
  children: React.ReactNode;
  className?: string;
}) {
  const toneStyle: Record<DysonBadgeTone, React.CSSProperties> = {
    fuchsia: {
      backgroundColor: "var(--dys-primary-soft)",
      color: "var(--dys-primary-ink)",
      borderColor: "var(--dys-primary-border)",
    },
    copper: {
      backgroundColor: "var(--dys-copper-soft)",
      color: "var(--dys-copper-ink)",
      borderColor: "var(--dys-copper-border)",
    },
    hepa: {
      backgroundColor: "var(--dys-hepa-soft)",
      color: "var(--dys-hepa-ink)",
      borderColor: "var(--dys-hepa-border)",
    },
    clean: {
      backgroundColor: "var(--dys-success-soft)",
      color: "var(--dys-success-ink)",
      borderColor: "var(--dys-success-border)",
    },
    warning: {
      backgroundColor: "var(--dys-warning-soft)",
      color: "var(--dys-warning-ink)",
      borderColor: "var(--dys-warning-border)",
    },
    danger: {
      backgroundColor: "var(--dys-danger-soft)",
      color: "var(--dys-danger-ink)",
      borderColor: "var(--dys-danger-border)",
    },
    neutral: {
      backgroundColor: "var(--dys-bg-muted)",
      color: "var(--dys-ink-secondary)",
      borderColor: "var(--dys-border)",
    },
  };

  return (
    <span
      style={{
        fontFamily: "var(--dys-font-mono)",
        borderRadius: "var(--dys-radius-xs)",
        ...toneStyle[tone],
      }}
      className={`inline-flex items-center gap-1 border px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

export function DysonCard({
  indexCode,
  title,
  action,
  className = "",
  children,
}: {
  indexCode?: string;
  title?: string;
  action?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      style={{
        backgroundColor: "var(--dys-bg-card)",
        borderColor: "var(--dys-border)",
        borderRadius: "var(--dys-radius-lg)",
        boxShadow: "var(--dys-shadow-card)",
      }}
      className={`min-w-0 border ${className}`}
    >
      {(indexCode || title || action) && (
        <div
          style={{ borderColor: "var(--dys-border)" }}
          className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3"
        >
          <div className="flex min-w-0 items-center gap-2">
            {indexCode && (
              <span
                style={{
                  backgroundColor: "var(--dys-bg-muted)",
                  color: "var(--dys-ink-muted)",
                  fontFamily: "var(--dys-font-mono)",
                  borderRadius: "var(--dys-radius-xs)",
                }}
                className="px-1.5 py-0.5 text-[10.5px] font-semibold tracking-wider uppercase"
              >
                {indexCode}
              </span>
            )}
            {title && (
              <h3
                style={{
                  fontFamily: "var(--dys-font-display)",
                  color: "var(--dys-ink)",
                }}
                className="truncate text-[15px] font-semibold tracking-[-0.015em]"
              >
                {title}
              </h3>
            )}
          </div>
          {action && <div className="flex shrink-0 items-center gap-2">{action}</div>}
        </div>
      )}
      {children}
    </section>
  );
}

export interface DysonInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export function DysonInput({ label, hint, error, id, className = "", ...rest }: DysonInputProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;

  return (
    <div className="min-w-0 space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          style={{ color: "var(--dys-ink)", fontFamily: "var(--dys-font-sans)" }}
          className="block text-xs font-semibold"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        aria-invalid={Boolean(error) || undefined}
        style={{
          backgroundColor: "var(--dys-bg-card)",
          color: "var(--dys-ink)",
          borderColor: error ? "var(--dys-danger)" : "var(--dys-input)",
          borderRadius: "var(--dys-radius-sm)",
          fontFamily: "var(--dys-font-sans)",
        }}
        className={`dys-ctrl dys-focus w-full border px-3 py-2 text-[13px] ${
          error ? "dys-input-error" : ""
        } ${className}`}
        {...rest}
      />
      {error ? (
        <p
          role="alert"
          style={{ color: "var(--dys-danger-ink)" }}
          className="flex items-center gap-1.5 text-xs font-medium"
        >
          <AlertCircle size={13} className="shrink-0" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p style={{ color: "var(--dys-ink-muted)" }} className="text-xs">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function DysonSwitch({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <div style={{ color: "var(--dys-ink)" }} className="text-[13px] font-semibold">
          {label}
        </div>
        {description && (
          <div style={{ color: "var(--dys-ink-muted)" }} className="mt-0.5 text-xs">
            {description}
          </div>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--dys-primary)" : "var(--dys-bg-muted)",
          borderColor: checked ? "var(--dys-primary)" : "var(--dys-border-strong)",
          borderRadius: "var(--dys-radius-pill)",
        }}
        className="dys-ctrl dys-focus relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--dys-ink-on-primary)" : "var(--dys-ink-muted)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
          }}
          className="dys-ctrl block h-4 w-4 rounded-full"
        />
      </button>
    </div>
  );
}

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
  meta?: string;
}

export function DysonSegmented<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
}: {
  options: Array<SegmentedOption<T>>;
  value: T;
  onChange: (val: T) => void;
  ariaLabel: string;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      style={{
        backgroundColor: "var(--dys-bg-muted)",
        borderColor: "var(--dys-border)",
        borderRadius: "var(--dys-radius-sm)",
      }}
      className="inline-flex max-w-full flex-wrap items-center gap-1 border p-1"
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt.value)}
            style={{
              backgroundColor: active ? "var(--dys-bg-card)" : "transparent",
              color: active ? "var(--dys-ink)" : "var(--dys-ink-muted)",
              borderColor: active ? "var(--dys-primary)" : "transparent",
              borderRadius: "var(--dys-radius-xs)",
              boxShadow: active ? "var(--dys-shadow-xs)" : "none",
            }}
            className="dys-ctrl dys-focus inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 text-xs font-semibold whitespace-nowrap"
          >
            {active && (
              <span
                style={{ backgroundColor: "var(--dys-primary)" }}
                className="h-1.5 w-1.5 rounded-full"
              />
            )}
            <span>{opt.label}</span>
            {opt.meta && (
              <span
                style={{ color: "var(--dys-ink-muted)", fontFamily: "var(--dys-font-mono)" }}
                className="dys-tabular text-[10.5px]"
              >
                {opt.meta}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export function DysonAlert({
  tone = "hepa",
  title,
  children,
}: {
  tone?: "hepa" | "clean" | "warning" | "danger";
  title?: string;
  children: React.ReactNode;
}) {
  const palette = {
    hepa: {
      bg: "var(--dys-hepa-soft)",
      border: "var(--dys-hepa-border)",
      ink: "var(--dys-hepa-ink)",
      icon: <Info size={15} className="mt-0.5 shrink-0" />,
    },
    clean: {
      bg: "var(--dys-success-soft)",
      border: "var(--dys-success-border)",
      ink: "var(--dys-success-ink)",
      icon: <CheckCircle2 size={15} className="mt-0.5 shrink-0" />,
    },
    warning: {
      bg: "var(--dys-warning-soft)",
      border: "var(--dys-warning-border)",
      ink: "var(--dys-warning-ink)",
      icon: <AlertCircle size={15} className="mt-0.5 shrink-0" />,
    },
    danger: {
      bg: "var(--dys-danger-soft)",
      border: "var(--dys-danger-border)",
      ink: "var(--dys-danger-ink)",
      icon: <AlertCircle size={15} className="mt-0.5 shrink-0" />,
    },
  }[tone];

  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      style={{
        backgroundColor: palette.bg,
        borderColor: palette.border,
        color: palette.ink,
        borderRadius: "var(--dys-radius-md)",
      }}
      className="flex items-start gap-2.5 border px-3.5 py-2.5 text-xs leading-relaxed"
    >
      {palette.icon}
      <div className="min-w-0 space-y-0.5">
        {title && <div className="font-semibold">{title}</div>}
        <div>{children}</div>
      </div>
    </div>
  );
}

export type AirflowStageId = "intake" | "cyclone" | "motor" | "hepa";

export interface AirflowStageInfo {
  id: AirflowStageId;
  code: string;
  title: { zh: string; en: string };
  metric: string;
  pressure: string;
  detail: { zh: string; en: string };
}

export const AIRFLOW_STAGES: AirflowStageInfo[] = [
  {
    id: "intake",
    code: "STG-01",
    title: { zh: "层流进气与激光测尘", en: "Laminar Intake & Optical Counter" },
    metric: "24.8 m/s",
    pressure: "-2.1 kPa",
    detail: {
      zh: "前置光学散射腔以 15,000 次/秒频率统计 10 µm 至 0.1 µm 微粒数量并实时回传功率模组。",
      en: "Optical diffraction sensor counts particulates down to 0.1 µm at 15,000 samples/s to modulate motor torque.",
    },
  },
  {
    id: "cyclone",
    code: "STG-02",
    title: { zh: "14 锥径向气旋分离", en: "14-Cone Radial Cyclone Array" },
    metric: "100,000 G",
    pressure: "-8.6 kPa",
    detail: {
      zh: "双层 14 组螺旋气旋产生高达 100,000 G 离心力，在不堵塞后级滤网前提下抛离微尘。",
      en: "Dual-tier 14 sculpted cyclone cones generate 100,000 G centrifugal force to separate fine dust without loss of suction.",
    },
  },
  {
    id: "motor",
    code: "STG-03",
    title: { zh: "古铜绕组数字叶轮马达", en: "Copper-Stator Hyper-Speed Motor" },
    metric: "125,000 RPM",
    pressure: "-14.2 kPa",
    detail: {
      zh: "陶瓷主轴与拉丝古铜定子以 125,000 RPM 驱动 8 叶片混流叶轮，实现 280 AW 持续气动功率。",
      en: "Ceramic-shaft digital motor with precision copper windings drives an 8-blade impeller at 125,000 RPM for 280 AW.",
    },
  },
  {
    id: "hepa",
    code: "STG-04",
    title: { zh: "密闭式 HEPA H13 排风腔", en: "Sealed HEPA H13 Exhaust Pleat" },
    metric: "99.97% @ 0.1µm",
    pressure: "-1.4 kPa",
    detail: {
      zh: "整机气压密封配合 6.4 米折叠 PTFE 纤维滤材，锁住 99.97% 超细微粒并经声学迷宫降噪排出。",
      en: "Whole-machine elastomeric sealing and 6.4m pleated PTFE media capture 99.97% of ultrafine particles through an acoustic baffle.",
    },
  },
];

export function DysonAirflowDiagram({
  activeStage,
  onSelectStage,
  powerMode = "auto",
  locale = "zh",
}: {
  activeStage: AirflowStageId;
  onSelectStage: (stage: AirflowStageId) => void;
  powerMode?: "eco" | "auto" | "boost";
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const stage = AIRFLOW_STAGES.find((s) => s.id === activeStage) ?? AIRFLOW_STAGES[1];
  const speedMultiplier = powerMode === "boost" ? "0.85s" : powerMode === "eco" ? "2.1s" : "1.4s";

  return (
    <div
      style={{
        backgroundColor: "var(--dys-bg-subtle)",
        borderColor: "var(--dys-border)",
        borderRadius: "var(--dys-radius-xl)",
      }}
      className="space-y-3 border p-3.5 sm:p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Wind size={15} style={{ color: "var(--dys-hepa-ink)" }} />
          <span
            style={{ fontFamily: "var(--dys-font-mono)", color: "var(--dys-ink)" }}
            className="text-xs font-semibold tracking-wider uppercase"
          >
            {isZh ? "剖面气动流道图解 · AV-X15" : "CUTAWAY AIRFLOW SCHEMATIC · AV-X15"}
          </span>
        </div>
        <DysonBadge
          tone={powerMode === "boost" ? "fuchsia" : powerMode === "auto" ? "hepa" : "clean"}
        >
          {powerMode.toUpperCase()} · {stage.code}
        </DysonBadge>
      </div>

      {/* Interactive Cutaway Chamber SVG */}
      <div
        style={{
          backgroundColor: "var(--dys-bg-card)",
          borderColor: "var(--dys-border)",
          borderRadius: "var(--dys-radius-lg)",
        }}
        className="overflow-hidden border p-2.5 sm:p-3"
      >
        <svg
          viewBox="0 0 640 210"
          fill="none"
          className="h-auto w-full"
          role="img"
          aria-label="Cutaway airflow diagram"
        >
          {/* Outer machined polycarbonate chassis */}
          <rect
            x="10"
            y="18"
            width="620"
            height="174"
            rx="10"
            fill="var(--dys-bg-subtle)"
            stroke="var(--dys-border-strong)"
            strokeWidth="1.5"
          />

          {/* Stage 1: Laminar Intake & Optical Counter */}
          <g onClick={() => onSelectStage("intake")} className="cursor-pointer">
            <rect
              x="24"
              y="34"
              width="126"
              height="142"
              rx="6"
              fill={activeStage === "intake" ? "var(--dys-hepa-soft)" : "var(--dys-bg-card)"}
              stroke={activeStage === "intake" ? "var(--dys-hepa)" : "var(--dys-border)"}
              strokeWidth={activeStage === "intake" ? "2" : "1.2"}
            />
            <path
              d="M36 74H138M36 105H138M36 136H138"
              stroke="var(--dys-hepa)"
              strokeWidth="2"
              style={{ animationDuration: speedMultiplier }}
              className="dys-airflow-stream"
            />
            <circle cx="88" cy="105" r="14" stroke="var(--dys-hepa)" strokeWidth="1.5" />
            <circle cx="88" cy="105" r="4" fill="var(--dys-hepa)" />
            <text
              x="36"
              y="54"
              fill="var(--dys-ink)"
              fontSize="11"
              fontFamily="var(--dys-font-mono)"
              fontWeight="600"
            >
              01 INTAKE
            </text>
            <text
              x="36"
              y="162"
              fill="var(--dys-ink-muted)"
              fontSize="10"
              fontFamily="var(--dys-font-mono)"
            >
              24.8 m/s
            </text>
          </g>

          {/* Stage 2: 14-Cone Radial Cyclone Array */}
          <g onClick={() => onSelectStage("cyclone")} className="cursor-pointer">
            <rect
              x="166"
              y="34"
              width="150"
              height="142"
              rx="6"
              fill={activeStage === "cyclone" ? "var(--dys-primary-soft)" : "var(--dys-bg-card)"}
              stroke={activeStage === "cyclone" ? "var(--dys-primary)" : "var(--dys-border)"}
              strokeWidth={activeStage === "cyclone" ? "2" : "1.2"}
            />
            <polygon
              points="182,62 298,84 298,126 182,148"
              fill="var(--dys-bg-muted)"
              stroke="var(--dys-primary)"
              strokeWidth="1.6"
            />
            <path
              d="M192 84C224 72 252 132 288 105"
              stroke="var(--dys-primary)"
              strokeWidth="2.2"
              style={{ animationDuration: speedMultiplier }}
              className="dys-airflow-stream"
            />
            <circle cx="240" cy="105" r="18" stroke="var(--dys-primary)" strokeWidth="1.4" />
            <circle cx="240" cy="105" r="5" fill="var(--dys-primary)" />
            <text
              x="178"
              y="54"
              fill="var(--dys-ink)"
              fontSize="11"
              fontFamily="var(--dys-font-mono)"
              fontWeight="600"
            >
              02 CYCLONE
            </text>
            <text
              x="178"
              y="162"
              fill="var(--dys-ink-muted)"
              fontSize="10"
              fontFamily="var(--dys-font-mono)"
            >
              100,000 G
            </text>
          </g>

          {/* Stage 3: Copper Stator Digital Motor */}
          <g onClick={() => onSelectStage("motor")} className="cursor-pointer">
            <rect
              x="332"
              y="34"
              width="136"
              height="142"
              rx="6"
              fill={activeStage === "motor" ? "var(--dys-copper-soft)" : "var(--dys-bg-card)"}
              stroke={activeStage === "motor" ? "var(--dys-copper)" : "var(--dys-border)"}
              strokeWidth={activeStage === "motor" ? "2" : "1.2"}
            />
            <rect
              x="356"
              y="68"
              width="88"
              height="74"
              rx="4"
              fill="var(--dys-bg-muted)"
              stroke="var(--dys-copper)"
              strokeWidth="1.8"
            />
            <line x1="376" y1="68" x2="376" y2="142" stroke="var(--dys-copper)" strokeWidth="1.4" />
            <line x1="400" y1="68" x2="400" y2="142" stroke="var(--dys-copper)" strokeWidth="1.4" />
            <line x1="424" y1="68" x2="424" y2="142" stroke="var(--dys-copper)" strokeWidth="1.4" />
            <path
              d="M346 105H454"
              stroke="var(--dys-copper)"
              strokeWidth="2.2"
              style={{ animationDuration: speedMultiplier }}
              className="dys-airflow-stream"
            />
            <text
              x="344"
              y="54"
              fill="var(--dys-ink)"
              fontSize="11"
              fontFamily="var(--dys-font-mono)"
              fontWeight="600"
            >
              03 STATOR
            </text>
            <text
              x="344"
              y="162"
              fill="var(--dys-ink-muted)"
              fontSize="10"
              fontFamily="var(--dys-font-mono)"
            >
              125k RPM
            </text>
          </g>

          {/* Stage 4: Sealed HEPA H13 Pleated Array */}
          <g onClick={() => onSelectStage("hepa")} className="cursor-pointer">
            <rect
              x="484"
              y="34"
              width="132"
              height="142"
              rx="6"
              fill={activeStage === "hepa" ? "var(--dys-success-soft)" : "var(--dys-bg-card)"}
              stroke={activeStage === "hepa" ? "var(--dys-success)" : "var(--dys-border)"}
              strokeWidth={activeStage === "hepa" ? "2" : "1.2"}
            />
            <path
              d="M502 68L514 142L526 68L538 142L550 68L562 142L574 68L586 142"
              stroke="var(--dys-success)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M586 105H606"
              stroke="var(--dys-success)"
              strokeWidth="2.2"
              style={{ animationDuration: speedMultiplier }}
              className="dys-airflow-stream"
            />
            <text
              x="496"
              y="54"
              fill="var(--dys-ink)"
              fontSize="11"
              fontFamily="var(--dys-font-mono)"
              fontWeight="600"
            >
              04 HEPA H13
            </text>
            <text
              x="496"
              y="162"
              fill="var(--dys-ink-muted)"
              fontSize="10"
              fontFamily="var(--dys-font-mono)"
            >
              99.97%
            </text>
          </g>
        </svg>
      </div>

      {/* Stage selector strip */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {AIRFLOW_STAGES.map((item) => {
          const active = item.id === activeStage;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectStage(item.id)}
              style={{
                backgroundColor: active ? "var(--dys-bg-card)" : "transparent",
                borderColor: active ? "var(--dys-primary)" : "var(--dys-border)",
                borderRadius: "var(--dys-radius-sm)",
              }}
              className="dys-ctrl dys-focus min-w-0 cursor-pointer border px-2.5 py-2 text-left"
            >
              <div
                style={{
                  color: active ? "var(--dys-primary-ink)" : "var(--dys-ink-muted)",
                  fontFamily: "var(--dys-font-mono)",
                }}
                className="text-[10.5px] font-semibold"
              >
                {item.code}
              </div>
              <div
                style={{ color: "var(--dys-ink)" }}
                className="mt-0.5 truncate text-xs font-semibold"
              >
                {isZh ? item.title.zh : item.title.en}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active stage engineering readout */}
      <div
        style={{
          backgroundColor: "var(--dys-bg-card)",
          borderColor: "var(--dys-border)",
          borderRadius: "var(--dys-radius-md)",
        }}
        className="dys-panel-in flex flex-col justify-between gap-2 border p-3 sm:flex-row sm:items-center"
      >
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span style={{ color: "var(--dys-ink)" }} className="text-[13px] font-semibold">
              {isZh ? stage.title.zh : stage.title.en}
            </span>
            <DysonBadge tone="neutral">{stage.pressure}</DysonBadge>
          </div>
          <p style={{ color: "var(--dys-ink-secondary)" }} className="text-xs leading-relaxed">
            {isZh ? stage.detail.zh : stage.detail.en}
          </p>
        </div>
        <div className="shrink-0 text-left sm:text-right">
          <div
            style={{ color: "var(--dys-ink-muted)", fontFamily: "var(--dys-font-mono)" }}
            className="text-[10px] font-semibold uppercase"
          >
            {isZh ? "测量峰值" : "PEAK OUTPUT"}
          </div>
          <div
            style={{ color: "var(--dys-primary-ink)", fontFamily: "var(--dys-font-mono)" }}
            className="dys-tabular text-base font-bold"
          >
            {stage.metric}
          </div>
        </div>
      </div>
    </div>
  );
}

export interface SpecMatrixRow {
  parameter: string;
  value: string;
  tolerance: string;
  status: string;
}

export function DysonSpecMatrix({
  rows,
  locale = "zh",
}: {
  rows: SpecMatrixRow[];
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  return (
    <div
      style={{
        borderColor: "var(--dys-border)",
        borderRadius: "var(--dys-radius-md)",
      }}
      className="overflow-x-auto border"
    >
      <table className="w-full min-w-[480px] border-collapse text-left text-xs">
        <thead>
          <tr
            style={{
              backgroundColor: "var(--dys-bg-muted)",
              borderColor: "var(--dys-border)",
              color: "var(--dys-ink-muted)",
              fontFamily: "var(--dys-font-mono)",
            }}
            className="border-b text-[11px] uppercase"
          >
            <th className="px-3 py-2 font-semibold">{isZh ? "工程参数" : "PARAMETER"}</th>
            <th className="px-3 py-2 font-semibold">{isZh ? "实测值" : "MEASURED"}</th>
            <th className="px-3 py-2 font-semibold">{isZh ? "公差标准" : "TOLERANCE"}</th>
            <th className="px-3 py-2 font-semibold">{isZh ? "校验" : "STATUS"}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.parameter}
              style={{ borderColor: "var(--dys-border)" }}
              className="border-b last:border-b-0"
            >
              <td style={{ color: "var(--dys-ink)" }} className="px-3 py-2.5 font-medium">
                {row.parameter}
              </td>
              <td
                style={{ color: "var(--dys-ink)", fontFamily: "var(--dys-font-mono)" }}
                className="dys-tabular px-3 py-2.5 font-semibold whitespace-nowrap"
              >
                {row.value}
              </td>
              <td
                style={{ color: "var(--dys-ink-muted)", fontFamily: "var(--dys-font-mono)" }}
                className="dys-tabular px-3 py-2.5 whitespace-nowrap"
              >
                {row.tolerance}
              </td>
              <td className="px-3 py-2.5 whitespace-nowrap">
                <DysonBadge tone="clean">
                  <Check size={11} />
                  <span>{row.status}</span>
                </DysonBadge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function DysonPrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [stage, setStage] = React.useState<AirflowStageId>("cyclone");
  const [powerMode, setPowerMode] = React.useState<"eco" | "auto" | "boost">("auto");
  const [serialCode, setSerialCode] = React.useState("AV-X15-8842");
  const [hepaLock, setHepaLock] = React.useState(true);
  const [showSkeleton, setShowSkeleton] = React.useState(false);
  const [busyAction, setBusyAction] = React.useState(false);

  const serialError =
    serialCode.trim().length < 6
      ? isZh
        ? "序列号需至少包含 6 位工程字符（如 AV-X15-8842）。"
        : "Serial code must contain at least 6 characters (e.g., AV-X15-8842)."
      : undefined;

  const triggerCalibration = () => {
    setBusyAction(true);
    window.setTimeout(() => setBusyAction(false), 900);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--dys-bg)",
        color: "var(--dys-ink)",
        fontFamily: "var(--dys-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-5">
        {/* Header */}
        <div
          style={{
            backgroundColor: "var(--dys-bg-card)",
            borderColor: "var(--dys-border)",
            borderRadius: "var(--dys-radius-lg)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border p-4"
        >
          <div className="flex min-w-0 items-center gap-3">
            <AeroVortexMark className="h-9 w-9" />
            <div className="min-w-0">
              <div
                style={{ fontFamily: "var(--dys-font-mono)", color: "var(--dys-primary-ink)" }}
                className="text-[11px] font-semibold tracking-wider uppercase"
              >
                AEROVORTEX LABS · TN-BRAND-097
              </div>
              <h1
                style={{ fontFamily: "var(--dys-font-display)" }}
                className="truncate text-lg font-bold tracking-[-0.02em] sm:text-xl"
              >
                {isZh ? "Dyson 精密空气动力学原语实验室" : "Dyson Engineering Primitives Lab"}
              </h1>
            </div>
          </div>
          <DysonSegmented
            ariaLabel={isZh ? "马达工况" : "Motor power mode"}
            value={powerMode}
            onChange={setPowerMode}
            options={[
              { value: "eco", label: isZh ? "节能 Eco" : "Eco", meta: "68k" },
              { value: "auto", label: isZh ? "自动 Auto" : "Auto", meta: "96k" },
              { value: "boost", label: isZh ? "强效 Boost" : "Boost", meta: "125k" },
            ]}
          />
        </div>

        {/* Interactive Cutaway Schematic */}
        <DysonCard
          indexCode="CAD-01"
          title={isZh ? "交互式四级气旋与 HEPA 剖面图" : "Interactive 4-Stage Cutaway Schematic"}
        >
          <div className="p-4">
            <DysonAirflowDiagram
              activeStage={stage}
              onSelectStage={setStage}
              powerMode={powerMode}
              locale={locale}
            />
          </div>
        </DysonCard>

        {/* CMF Buttons & Telemetry Badges */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <DysonCard
            indexCode="CMF-02"
            title={isZh ? "工程品红、拉丝古铜与碳黑按钮矩阵" : "Fuchsia, Copper & Carbon Actions"}
          >
            <div className="space-y-4 p-4">
              <div className="flex flex-wrap items-center gap-2">
                <DysonButton
                  variant="primary"
                  size="sm"
                  loading={busyAction}
                  onClick={triggerCalibration}
                >
                  <Gauge size={14} />
                  <span>{isZh ? "工程品红主控" : "Fuchsia Primary"}</span>
                </DysonButton>
                <DysonButton variant="copper" size="sm">
                  <Cpu size={14} />
                  <span>{isZh ? "拉丝古铜 CMF" : "Brushed Copper"}</span>
                </DysonButton>
                <DysonButton variant="carbon" size="sm">
                  <span>{isZh ? "哑光碳黑" : "Matte Carbon"}</span>
                </DysonButton>
                <DysonButton variant="outline" size="sm">
                  <span>{isZh ? "细线描边" : "Outline"}</span>
                </DysonButton>
                <DysonButton variant="ghost" size="sm">
                  <span>{isZh ? "轻态幽灵" : "Ghost"}</span>
                </DysonButton>
                <DysonButton variant="danger" size="sm">
                  <span>{isZh ? "热保护重置" : "Thermal Fault"}</span>
                </DysonButton>
                <DysonButton variant="primary" size="sm" disabled>
                  <span>{isZh ? "锁定态" : "Disabled"}</span>
                </DysonButton>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <DysonBadge tone="fuchsia">BOOST · 280 AW</DysonBadge>
                <DysonBadge tone="copper">COPPER STATOR</DysonBadge>
                <DysonBadge tone="hepa">PM0.1 · 0.1µm</DysonBadge>
                <DysonBadge tone="clean">HEPA H13 PASS</DysonBadge>
                <DysonBadge tone="warning">FILTER 18%</DysonBadge>
                <DysonBadge tone="danger">SEAL LEAK</DysonBadge>
                <DysonBadge tone="neutral">61.4 dBA</DysonBadge>
              </div>
            </div>
          </DysonCard>

          <DysonCard
            indexCode="CTL-03"
            title={isZh ? "序列校验表单与声学传感器开关" : "Validated Input & Calibration Controls"}
            action={
              <DysonButton
                variant="outline"
                size="xs"
                onClick={() => setShowSkeleton((prev) => !prev)}
              >
                <SlidersHorizontal size={12} />
                <span>
                  {showSkeleton
                    ? isZh
                      ? "显示实时值"
                      : "Show Live"
                    : isZh
                      ? "校准骨架"
                      : "Skeleton"}
                </span>
              </DysonButton>
            }
          >
            <div className="space-y-4 p-4">
              {showSkeleton ? (
                <div className="space-y-2.5">
                  <DysonSkeleton className="h-4 w-36" />
                  <DysonSkeleton className="h-9 w-full" />
                  <DysonSkeleton className="h-12 w-full" />
                </div>
              ) : (
                <>
                  <DysonInput
                    label={isZh ? "洁净室设备序列号" : "Clean-Room Serial Identifier"}
                    value={serialCode}
                    onChange={(e) => setSerialCode(e.target.value)}
                    error={serialError}
                    hint={
                      isZh
                        ? "用于拉取马达动平衡与 HEPA 出厂检定曲线"
                        : "Fetches factory rotor balance & HEPA certification"
                    }
                  />
                  <DysonSwitch
                    checked={hepaLock}
                    onChange={setHepaLock}
                    label={isZh ? "整机气密压差联锁" : "Whole-Machine Pressure Seal Interlock"}
                    description={
                      isZh
                        ? "检测到滤网未完全旋紧时自动限制至 Eco 档位"
                        : "Automatically caps motor to Eco when elastomeric gasket is unseated"
                    }
                  />
                  <DysonAlert
                    tone={hepaLock ? "clean" : "warning"}
                    title={isZh ? "声学与气密自检" : "Acoustic & Seal Check"}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Volume2 size={13} className="shrink-0" />
                      {hepaLock
                        ? isZh
                          ? "密封环压降正常（-1.4 kPa），HEPA H13 捕集率 99.97%。"
                          : "Elastomeric seal nominal (-1.4 kPa); HEPA H13 retention verified at 99.97%."
                        : isZh
                          ? "联锁已关闭：强效 Boost 档可能出现微尘旁路。"
                          : "Interlock bypassed: ultrafine bypass risk elevated during Boost runs."}
                    </span>
                  </DysonAlert>
                </>
              )}
            </div>
          </DysonCard>
        </div>

        {/* Spec Matrix */}
        <DysonCard
          indexCode="SPEC-04"
          title={isZh ? "工程检定参数矩阵" : "Engineered Verification Spec Matrix"}
        >
          <div className="p-4">
            <DysonSpecMatrix
              locale={locale}
              rows={[
                {
                  parameter: isZh ? "数字无刷马达峰值转速" : "Digital Brushless Motor Peak RPM",
                  value:
                    powerMode === "boost"
                      ? "125,000 RPM"
                      : powerMode === "auto"
                        ? "96,400 RPM"
                        : "68,200 RPM",
                  tolerance: "±250 RPM",
                  status: isZh ? "达标" : "PASS",
                },
                {
                  parameter: isZh ? "整机密封微粒捕集率" : "Whole-Machine Filtration Efficiency",
                  value: "99.97% @ 0.1 µm",
                  tolerance: "ISO 29463 H13",
                  status: isZh ? "认证" : "CERTIFIED",
                },
                {
                  parameter: isZh ? "半消声室 1m 声压级" : "Semi-Anechoic 1m Acoustic Output",
                  value:
                    powerMode === "boost"
                      ? "61.4 dBA"
                      : powerMode === "auto"
                        ? "52.0 dBA"
                        : "43.8 dBA",
                  tolerance: "<= 63.0 dBA",
                  status: isZh ? "静音达标" : "NOMINAL",
                },
              ]}
            />
          </div>
        </DysonCard>
      </div>
    </div>
  );
}
