import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  Info,
  Radar,
  Shield,
  ShieldAlert,
  Wind,
} from "lucide-react";
import * as React from "react";

export type VlvTone = "primary" | "birch" | "safe" | "warn" | "danger" | "neutral";

/**
 * Clean-room HavenCompassMark serene Scandinavian horizon circle emblem
 * (zero Volvo iron-mark, diagonal grille slash, or trademarks).
 */
export function HavenCompassMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <circle
        cx="18"
        cy="18"
        r="16"
        fill="var(--vlv-surface)"
        stroke="var(--vlv-primary)"
        strokeWidth="1.5"
      />
      <circle cx="18" cy="18" r="9.5" stroke="var(--vlv-birch-border)" strokeWidth="1.4" />
      <line x1="7" y1="18" x2="29" y2="18" stroke="var(--vlv-primary)" strokeWidth="1.3" />
      <circle cx="18" cy="18" r="2.5" fill="var(--vlv-primary)" />
    </svg>
  );
}

/**
 * Clean-room Scandinavian electric touring SUV silhouette with roof LiDAR dome
 * and calm SafeSpace detection horizon. Uses 100% --vlv-* tokens.
 */
export function SanctuaryCabinSchematic({
  atmosphere = "birch",
  lidarActive = true,
  className = "w-full h-auto",
}: {
  atmosphere?: "birch" | "wool" | "fjord";
  lidarActive?: boolean;
  className?: string;
}) {
  const cabinFill =
    atmosphere === "birch"
      ? "var(--vlv-surface-birch)"
      : atmosphere === "wool"
        ? "var(--vlv-surface-wool)"
        : "var(--vlv-surface-elevated)";

  return (
    <svg viewBox="0 0 440 156" fill="none" className={className} aria-hidden="true">
      {/* Calm SafeSpace LiDAR horizon arcs */}
      {lidarActive && (
        <g className="vlv-perimeter-breath">
          <path
            d="M158 34 C112 30 68 42 26 68"
            stroke="var(--vlv-primary)"
            strokeWidth="1.4"
            strokeDasharray="4 4"
            opacity="0.7"
          />
          <path
            d="M158 34 C118 44 82 62 42 94"
            stroke="var(--vlv-safe)"
            strokeWidth="1.2"
            strokeDasharray="3 4"
            opacity="0.6"
          />
          <circle cx="160" cy="34" r="3" fill="var(--vlv-primary)" />
        </g>
      )}

      {/* Quiet studio ground horizon */}
      <line x1="16" y1="128" x2="424" y2="128" stroke="var(--vlv-border-strong)" strokeWidth="1" />

      {/* Clean-room Nordic SUV body silhouette */}
      <path
        d="M68 108 L74 82 C82 72 118 66 154 62 L188 38 C236 33 306 34 358 42 L392 66 C400 72 404 86 404 108 Z"
        fill={cabinFill}
        stroke="var(--vlv-ink)"
        strokeWidth="1.5"
      />
      {/* Roof LiDAR dome */}
      <path d="M168 48 L184 39 L196 39 L186 48 Z" fill="var(--vlv-primary)" opacity="0.85" />
      {/* Calm greenhouse windows */}
      <path
        d="M166 63 L194 45 C238 41 298 42 346 49 L364 63 Z"
        fill="var(--vlv-surface)"
        stroke="var(--vlv-ink-secondary)"
        strokeWidth="1.2"
      />
      <line x1="252" y1="43" x2="252" y2="63" stroke="var(--vlv-border-strong)" strokeWidth="1.2" />
      <line x1="316" y1="45" x2="316" y2="63" stroke="var(--vlv-border-strong)" strokeWidth="1.2" />

      {/* Quiet LED lamp cues */}
      <rect x="74" y="82" width="16" height="3" rx="1.5" fill="var(--vlv-primary)" />
      <rect x="388" y="76" width="12" height="3" rx="1.5" fill="var(--vlv-danger)" />

      {/* Wheels */}
      <circle
        cx="138"
        cy="108"
        r="22"
        fill="var(--vlv-bg)"
        stroke="var(--vlv-ink)"
        strokeWidth="2"
      />
      <circle
        cx="138"
        cy="108"
        r="12"
        fill="var(--vlv-surface)"
        stroke="var(--vlv-border-strong)"
        strokeWidth="1.2"
      />
      <circle
        cx="340"
        cy="108"
        r="22"
        fill="var(--vlv-bg)"
        stroke="var(--vlv-ink)"
        strokeWidth="2"
      />
      <circle
        cx="340"
        cy="108"
        r="12"
        fill="var(--vlv-surface)"
        stroke="var(--vlv-border-strong)"
        strokeWidth="1.2"
      />
    </svg>
  );
}

export function VlvIcon({
  icon: Icon,
  size = "sm",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}) {
  const px = size === "xs" ? 14 : size === "sm" ? 16 : size === "md" ? 18 : 22;
  const stroke = size === "xs" ? 1.7 : size === "lg" ? 1.45 : 1.6;
  return (
    <Icon size={px} strokeWidth={stroke} className={`shrink-0 ${className}`} aria-hidden="true" />
  );
}

export function VlvSpinner({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <span
      className={`vlv-spinner inline-block shrink-0 rounded-full border-2 border-current border-r-transparent ${className}`}
      aria-hidden="true"
    />
  );
}

export interface VlvButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "birch" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export function VlvButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  style,
  children,
  type = "button",
  onMouseEnter,
  onMouseLeave,
  ...rest
}: VlvButtonProps) {
  const [hovered, setHovered] = React.useState(false);
  const isDisabled = disabled || loading;

  const height =
    size === "sm"
      ? "var(--vlv-control-h-sm)"
      : size === "lg"
        ? "var(--vlv-control-h-lg)"
        : "var(--vlv-control-h)";
  const padClass =
    size === "sm"
      ? "px-3.5 text-[12.5px]"
      : size === "lg"
        ? "px-6 text-[14px]"
        : "px-4.5 text-[13px]";

  let bg = "var(--vlv-primary)";
  let color = "var(--vlv-ink-on-primary)";
  let borderColor = "transparent";

  if (variant === "primary") {
    bg = hovered && !isDisabled ? "var(--vlv-primary-hover)" : "var(--vlv-primary)";
    color = "var(--vlv-ink-on-primary)";
  } else if (variant === "birch") {
    bg = hovered && !isDisabled ? "var(--vlv-birch-hover)" : "var(--vlv-birch)";
    color = "var(--vlv-ink-on-birch)";
  } else if (variant === "secondary") {
    bg = hovered && !isDisabled ? "var(--vlv-surface-hover)" : "var(--vlv-surface)";
    color = "var(--vlv-ink)";
    borderColor = "var(--vlv-border-strong)";
  } else if (variant === "ghost") {
    bg = hovered && !isDisabled ? "var(--vlv-surface-hover)" : "transparent";
    color = "var(--vlv-ink)";
  } else {
    bg = hovered && !isDisabled ? "var(--vlv-danger-hover)" : "var(--vlv-danger)";
    color = "var(--vlv-ink-on-danger)";
  }

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      onMouseEnter={(e) => {
        setHovered(true);
        onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        setHovered(false);
        onMouseLeave?.(e);
      }}
      style={{
        height,
        borderRadius: "var(--vlv-radius-md)",
        backgroundColor: bg,
        color,
        borderColor,
        ...style,
      }}
      className={`vlv-glide vlv-focus inline-flex items-center justify-center gap-2 border font-medium whitespace-nowrap select-none ${padClass} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
      } ${className}`}
      {...rest}
    >
      {loading && <VlvSpinner className="h-3.5 w-3.5" />}
      {children}
    </button>
  );
}

const BADGE_STYLE: Record<VlvTone, { bg: string; ink: string; border: string; dot: string }> = {
  primary: {
    bg: "var(--vlv-primary-soft)",
    ink: "var(--vlv-primary-ink)",
    border: "var(--vlv-primary-border)",
    dot: "var(--vlv-primary)",
  },
  birch: {
    bg: "var(--vlv-birch-soft)",
    ink: "var(--vlv-birch-ink)",
    border: "var(--vlv-birch-border)",
    dot: "var(--vlv-birch)",
  },
  safe: {
    bg: "var(--vlv-safe-soft)",
    ink: "var(--vlv-safe-ink)",
    border: "var(--vlv-safe-border)",
    dot: "var(--vlv-safe)",
  },
  warn: {
    bg: "var(--vlv-warn-soft)",
    ink: "var(--vlv-warn-ink)",
    border: "var(--vlv-warn-border)",
    dot: "var(--vlv-warn)",
  },
  danger: {
    bg: "var(--vlv-danger-soft)",
    ink: "var(--vlv-danger-ink)",
    border: "var(--vlv-danger-border)",
    dot: "var(--vlv-danger)",
  },
  neutral: {
    bg: "var(--vlv-surface-elevated)",
    ink: "var(--vlv-ink-secondary)",
    border: "var(--vlv-border)",
    dot: "var(--vlv-ink-muted)",
  },
};

export function VlvBadge({
  tone = "neutral",
  dot = false,
  mono = false,
  className = "",
  children,
}: {
  tone?: VlvTone;
  dot?: boolean;
  mono?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const s = BADGE_STYLE[tone];
  return (
    <span
      style={{
        backgroundColor: s.bg,
        color: s.ink,
        borderColor: s.border,
        borderRadius: "var(--vlv-radius-pill)",
        fontFamily: mono ? "var(--vlv-font-mono)" : "var(--vlv-font-sans)",
      }}
      className={`inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[11px] leading-[1.45] font-medium whitespace-nowrap ${className}`}
    >
      {dot && (
        <span
          style={{ backgroundColor: s.dot }}
          className="h-1.5 w-1.5 shrink-0 rounded-full"
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}

export function VlvPanel({
  surface = "default",
  eyebrow,
  title,
  serifTitle = false,
  action,
  className = "",
  children,
}: {
  surface?: "default" | "elevated" | "birch";
  eyebrow?: string;
  title?: string;
  serifTitle?: boolean;
  action?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  const bg =
    surface === "birch"
      ? "var(--vlv-surface-birch)"
      : surface === "elevated"
        ? "var(--vlv-surface-elevated)"
        : "var(--vlv-surface)";
  const border = surface === "birch" ? "var(--vlv-birch-border)" : "var(--vlv-border)";

  return (
    <section
      style={{
        backgroundColor: bg,
        borderColor: border,
        borderRadius: "var(--vlv-radius-lg)",
        boxShadow: surface === "default" ? "var(--vlv-shadow-card)" : "none",
      }}
      className={`min-w-0 border p-5 sm:p-6 ${className}`}
    >
      {(eyebrow || title || action) && (
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 space-y-1">
            {eyebrow && (
              <div
                style={{ color: "var(--vlv-ink-muted)", fontFamily: "var(--vlv-font-mono)" }}
                className="text-[10.5px] font-medium tracking-[0.12em] uppercase"
              >
                {eyebrow}
              </div>
            )}
            {title && (
              <h2
                style={{
                  color: "var(--vlv-ink)",
                  fontFamily: serifTitle ? "var(--vlv-font-serif)" : "var(--vlv-font-sans)",
                }}
                className={
                  serifTitle
                    ? "text-[22px] leading-[1.2] font-medium tracking-[-0.015em]"
                    : "text-[16.5px] leading-[1.3] font-semibold tracking-[-0.01em]"
                }
              >
                {title}
              </h2>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      {children}
    </section>
  );
}

export function VlvSafetyTile({
  eyebrow,
  value,
  unit,
  caption,
  tone = "safe",
  statusLabel,
}: {
  eyebrow: string;
  value: string;
  unit?: string;
  caption: string;
  tone?: VlvTone;
  statusLabel?: string;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--vlv-surface-elevated)",
        borderColor: "var(--vlv-border)",
        borderRadius: "var(--vlv-radius-md)",
      }}
      className="min-w-0 space-y-2 border p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          style={{ color: "var(--vlv-ink-muted)", fontFamily: "var(--vlv-font-mono)" }}
          className="text-[10.5px] font-medium tracking-[0.1em] uppercase"
        >
          {eyebrow}
        </span>
        {statusLabel && (
          <VlvBadge tone={tone} dot>
            {statusLabel}
          </VlvBadge>
        )}
      </div>
      <div className="flex items-baseline gap-1.5">
        <span
          style={{ color: "var(--vlv-ink)", fontFamily: "var(--vlv-font-mono)" }}
          className="vlv-tabular text-[24px] leading-[1.1] font-medium tracking-[-0.02em]"
        >
          {value}
        </span>
        {unit && (
          <span
            style={{ color: "var(--vlv-ink-muted)", fontFamily: "var(--vlv-font-mono)" }}
            className="text-[12px]"
          >
            {unit}
          </span>
        )}
      </div>
      <p style={{ color: "var(--vlv-ink-secondary)" }} className="text-[12.5px] leading-[1.55]">
        {caption}
      </p>
    </div>
  );
}

export function VlvSegmented<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: Array<{ value: T; label: string }>;
  value: T;
  onChange: (next: T) => void;
  label: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      style={{
        backgroundColor: "var(--vlv-surface-elevated)",
        borderColor: "var(--vlv-border)",
        borderRadius: "var(--vlv-radius-md)",
      }}
      className="grid grid-cols-2 gap-1 border p-1 sm:inline-flex sm:flex-wrap"
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt.value)}
            style={{
              borderRadius: "var(--vlv-radius-sm)",
              backgroundColor: active ? "var(--vlv-primary)" : "transparent",
              color: active ? "var(--vlv-ink-on-primary)" : "var(--vlv-ink-secondary)",
            }}
            className="vlv-glide vlv-focus vlv-tabular h-9 cursor-pointer px-3.5 text-[12.5px] font-medium whitespace-nowrap"
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export function VlvSwitch({
  checked,
  onChange,
  label,
  description,
  statusText,
  tone = "primary",
  disabled = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
  statusText?: string;
  tone?: "primary" | "safe";
  disabled?: boolean;
}) {
  const activeBg = tone === "safe" ? "var(--vlv-safe)" : "var(--vlv-primary)";
  const activeThumb = tone === "safe" ? "var(--vlv-ink-on-safe)" : "var(--vlv-ink-on-primary)";

  return (
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0 space-y-0.5">
        <div className="flex flex-wrap items-center gap-2">
          <span style={{ color: "var(--vlv-ink)" }} className="text-[13.5px] font-medium">
            {label}
          </span>
          {statusText && (
            <VlvBadge tone={checked ? tone : "neutral"} mono>
              {statusText}
            </VlvBadge>
          )}
        </div>
        {description && (
          <p style={{ color: "var(--vlv-ink-muted)" }} className="text-[12.5px] leading-[1.6]">
            {description}
          </p>
        )}
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          borderRadius: "var(--vlv-radius-pill)",
          backgroundColor: checked ? activeBg : "var(--vlv-surface-elevated)",
          borderColor: checked ? activeBg : "var(--vlv-border-strong)",
        }}
        className={`vlv-glide vlv-focus relative inline-flex h-7 w-12 shrink-0 items-center border p-0.5 ${
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        }`}
      >
        <span
          style={{
            backgroundColor: checked ? activeThumb : "var(--vlv-ink-muted)",
            transitionDuration: "var(--vlv-dur-fast)",
            transitionTimingFunction: "var(--vlv-ease-calm)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
          }}
          className="inline-block h-5 w-5 rounded-full transition-transform"
        />
      </button>
    </div>
  );
}

export function VlvInput({
  label,
  value,
  onChange,
  placeholder,
  error,
  helperText,
  mono = false,
  type = "text",
  id,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  error?: string;
  helperText?: string;
  mono?: boolean;
  type?: string;
  id?: string;
}) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const errId = `${inputId}-err`;

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={inputId}
        style={{ color: "var(--vlv-ink)" }}
        className="block text-[12.5px] font-medium"
      >
        {label}
      </label>
      <input
        id={inputId}
        type={type}
        value={value}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errId : undefined}
        onChange={(e) => onChange(e.target.value)}
        style={{
          height: "var(--vlv-control-h)",
          backgroundColor: "var(--vlv-surface)",
          color: "var(--vlv-ink)",
          borderColor: error ? "var(--vlv-danger)" : "var(--vlv-border-strong)",
          borderRadius: "var(--vlv-radius-md)",
          fontFamily: mono ? "var(--vlv-font-mono)" : "var(--vlv-font-sans)",
        }}
        className={`vlv-glide vlv-focus w-full border px-3.5 text-[13.5px] outline-none ${
          error ? "vlv-input-error" : ""
        }`}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--vlv-danger-ink)" }}
          className="text-[12px] font-medium"
        >
          {error}
        </p>
      ) : (
        helperText && (
          <p style={{ color: "var(--vlv-ink-muted)" }} className="text-[12px] leading-[1.55]">
            {helperText}
          </p>
        )
      )}
    </div>
  );
}

export function VlvAlert({
  tone = "primary",
  title,
  children,
}: {
  tone?: "primary" | "safe" | "warn" | "danger";
  title: string;
  children: React.ReactNode;
}) {
  const s = BADGE_STYLE[tone];
  const IconComp =
    tone === "safe"
      ? CheckCircle2
      : tone === "warn"
        ? AlertTriangle
        : tone === "danger"
          ? ShieldAlert
          : Info;

  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      style={{
        backgroundColor: s.bg,
        borderColor: s.border,
        borderRadius: "var(--vlv-radius-md)",
      }}
      className="flex items-start gap-3 border p-4"
    >
      <span style={{ color: s.ink }} className="mt-0.5 shrink-0">
        <VlvIcon icon={IconComp} size="md" />
      </span>
      <div className="min-w-0 space-y-0.5">
        <div style={{ color: s.ink }} className="text-[13.5px] font-semibold">
          {title}
        </div>
        <div style={{ color: "var(--vlv-ink-secondary)" }} className="text-[12.5px] leading-[1.6]">
          {children}
        </div>
      </div>
    </div>
  );
}

export function VlvSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--vlv-radius-sm)" }}
      className={`vlv-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export default function VolvoNordicPrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [headway, setHeadway] = React.useState<"1.5" | "2.0" | "2.5" | "3.0">("2.5");
  const [cleanZone, setCleanZone] = React.useState(true);
  const [driverMonitor, setDriverMonitor] = React.useState(true);
  const [calibrating, setCalibrating] = React.useState(false);
  const [chassisId, setChassisId] = React.useState("SH90-GOT-2026-412");
  const [chassisErr, setChassisErr] = React.useState("");

  const handleChassisChange = (next: string) => {
    setChassisId(next);
    if (!/^SH[0-9]{2}-[A-Z]{3}-[0-9]{4}-[0-9]{3}$/.test(next.trim())) {
      setChassisErr(
        isZh
          ? "请按 SH90-GOT-2026-412 格式输入车辆安全档案编码。"
          : "Enter a valid chassis dossier reference formatted like SH90-GOT-2026-412."
      );
    } else {
      setChassisErr("");
    }
  };

  const handleCalibrate = () => {
    setCalibrating(true);
    window.setTimeout(() => setCalibrating(false), 850);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--vlv-bg)",
        color: "var(--vlv-ink)",
        fontFamily: "var(--vlv-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        <header
          style={{
            backgroundColor: "var(--vlv-surface)",
            borderColor: "var(--vlv-border)",
            borderRadius: "var(--vlv-radius-lg)",
            boxShadow: "var(--vlv-shadow-card)",
          }}
          className="flex flex-col gap-4 border p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="flex min-w-0 items-center gap-3.5">
            <HavenCompassMark className="h-9 w-9" />
            <div className="min-w-0 space-y-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <h1
                  style={{ fontFamily: "var(--vlv-font-serif)" }}
                  className="text-[22px] leading-[1.2] font-medium tracking-[-0.015em]"
                >
                  {isZh
                    ? "Skandia Haven · 北欧安全静奢原语"
                    : "Skandia Haven · Volvo Nordic Primitives"}
                </h1>
                <VlvBadge tone="primary" dot>
                  {isZh ? "北欧蓝 · 白桦暖调" : "Nordic Blue · Birch"}
                </VlvBadge>
              </div>
              <p
                style={{ color: "var(--vlv-ink-secondary)" }}
                className="text-[13px] leading-[1.6]"
              >
                {isZh
                  ? "以低认知负荷与行车一瞥可读性为核心的北欧控件原语，兼顾霜白日间画布与午夜峡湾暗色座舱。"
                  : "Human-centric Scandinavian UI primitives tuned for eyes-in-motion legibility across frost-white daylight and midnight fjord-slate cabins."}
              </p>
            </div>
          </div>

          <VlvButton variant="primary" loading={calibrating} onClick={handleCalibrate}>
            <VlvIcon icon={Radar} size="sm" />
            <span>{isZh ? "自检 SafeSpace 传感器" : "Verify SafeSpace"}</span>
          </VlvButton>
        </header>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* 1. Calm Action Hierarchy & Glanceable Safety Tiles */}
          <VlvPanel
            className="lg:col-span-7"
            eyebrow={isZh ? "01 · 静奢交互与安全瓦片" : "01 · CALM CONTROLS & SAFETY TILES"}
            title={
              isZh
                ? "北欧蓝、白桦暖调与低眩光按钮谱系"
                : "Nordic Blue, Warm Birch & Safety Button Scale"
            }
          >
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <VlvButton variant="primary">{isZh ? "北欧蓝主操作" : "Nordic Blue CTA"}</VlvButton>
                <VlvButton variant="birch">{isZh ? "白桦内饰定制" : "Nordic Birch"}</VlvButton>
                <VlvButton variant="secondary">{isZh ? "次级框线" : "Secondary"}</VlvButton>
                <VlvButton variant="ghost">{isZh ? "静谧文本" : "Quiet Ghost"}</VlvButton>
                <VlvButton variant="danger">{isZh ? "安全中断" : "Safety Stop"}</VlvButton>
                <VlvButton variant="primary" disabled>
                  {isZh ? "禁用态" : "Disabled"}
                </VlvButton>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <VlvSafetyTile
                  eyebrow="LIDAR ROOF"
                  value="250"
                  unit="m"
                  tone="safe"
                  statusLabel={isZh ? "就绪" : "READY"}
                  caption={
                    isZh
                      ? "暗夜行人与障碍物前向识别范围。"
                      : "Forward pedestrian & obstacle horizon."
                  }
                />
                <VlvSafetyTile
                  eyebrow="CLEANZONE"
                  value="4"
                  unit="µg/m³"
                  tone="primary"
                  statusLabel="PM2.5"
                  caption={
                    isZh ? "座舱双级预过滤保持北欧林间洁净。" : "Pre-filtered cabin air quality."
                  }
                />
                <VlvSafetyTile
                  eyebrow="HEADWAY"
                  value={headway}
                  unit="s"
                  tone="birch"
                  statusLabel="PILOT"
                  caption={
                    isZh ? "当前 Pilot Assist 跟车安全时距。" : "Active Pilot Assist time gap."
                  }
                />
              </div>

              <div className="space-y-2">
                <div
                  style={{ color: "var(--vlv-ink-muted)", fontFamily: "var(--vlv-font-mono)" }}
                  className="text-[11px] font-medium tracking-[0.08em] uppercase"
                >
                  {isZh ? "PILOT ASSIST 跟车时距调节" : "PILOT ASSIST FOLLOWING HEADWAY"}
                </div>
                <VlvSegmented
                  label={isZh ? "跟车安全时距" : "Pilot Assist headway"}
                  value={headway}
                  onChange={setHeadway}
                  options={[
                    { value: "1.5", label: "1.5 s" },
                    { value: "2.0", label: "2.0 s" },
                    { value: "2.5", label: isZh ? "2.5 s 推荐" : "2.5 s Calm" },
                    { value: "3.0", label: "3.0 s" },
                  ]}
                />
              </div>
            </div>
          </VlvPanel>

          {/* 2. Calm Switches, Birch Surface & Validated Dossier Input */}
          <VlvPanel
            className="lg:col-span-5"
            surface="birch"
            eyebrow={isZh ? "02 · 温润白桦面板与校验" : "02 · NORDIC BIRCH PANEL & VALIDATION"}
            title={
              isZh ? "座舱守护开关与安全档案编码" : "Sanctuary Switches & Validated Dossier Field"
            }
          >
            <div className="space-y-4">
              <VlvSwitch
                checked={cleanZone}
                onChange={setCleanZone}
                tone="safe"
                label={isZh ? "CleanZone 远程预净化" : "CleanZone Pre-Purification"}
                statusText={cleanZone ? (isZh ? "运行中" : "ACTIVE") : isZh ? "待机" : "STANDBY"}
                description={
                  isZh
                    ? "出发前 10 分钟过滤细颗粒物与花粉，维持静谧呼吸。"
                    : "Clears fine particulates and pollen 10 minutes before departure."
                }
              />
              <VlvSwitch
                checked={driverMonitor}
                onChange={setDriverMonitor}
                tone="primary"
                label={isZh ? "Driver Understanding 专注监测" : "Driver Understanding Assist"}
                statusText={driverMonitor ? (isZh ? "守护中" : "GUARDING") : isZh ? "关闭" : "OFF"}
                description={
                  isZh
                    ? "柔和识别疲劳分神信号，仅在必要时提供温和辅助介入。"
                    : "Calmly senses distraction or fatigue and intervenes gently only when needed."
                }
              />

              <div style={{ borderColor: "var(--vlv-birch-border)" }} className="border-t pt-4">
                <VlvInput
                  label={isZh ? "车辆安全档案编码" : "Safety Dossier Reference"}
                  value={chassisId}
                  onChange={handleChassisChange}
                  mono
                  error={chassisErr}
                  helperText={
                    isZh
                      ? "修改连字符或数字位数即可验证温和的 --vlv-danger 错误提示。"
                      : "Alter a segment to inspect calm inline validation and Nordic Blue focus ring."
                  }
                />
              </div>

              <div className="grid grid-cols-3 gap-2 pt-1">
                <VlvSkeleton className="h-4" />
                <VlvSkeleton className="h-4" />
                <VlvSkeleton className="h-4" />
              </div>
            </div>
          </VlvPanel>

          {/* 3. Calm Safety Pills & Four-Tone Banners */}
          <VlvPanel
            className="lg:col-span-12"
            eyebrow={isZh ? "03 · 安全状态胶囊与提示横幅" : "03 · SAFETY STATUS PILLS & BANNERS"}
            title={isZh ? "克制分级的安全通知系统" : "Restrained Multi-Tier Safety Notifications"}
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <VlvBadge tone="primary" dot>
                  <VlvIcon icon={Shield} size="xs" />
                  {isZh ? "SafeSpace 4.2 在线" : "SafeSpace 4.2 Online"}
                </VlvBadge>
                <VlvBadge tone="birch" dot>
                  {isZh ? "北欧白桦 · 再生羊毛" : "Nordic Birch · Wool Blend"}
                </VlvBadge>
                <VlvBadge tone="safe" dot>
                  <VlvIcon icon={Wind} size="xs" />
                  {isZh ? "PM2.5 优 (4 µg/m³)" : "Air Optimal (4 µg/m³)"}
                </VlvBadge>
                <VlvBadge tone="warn" dot>
                  <VlvIcon icon={Eye} size="xs" />
                  {isZh ? "冬季路面霜冻提示" : "Frost Road Advisory"}
                </VlvBadge>
                <VlvBadge tone="danger" dot>
                  {isZh ? "安全带未系提醒" : "Belt Unfastened"}
                </VlvBadge>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <VlvAlert
                  tone="primary"
                  title={isZh ? "以人为本的静谧视觉层级" : "Human-Centric Glance Hierarchy"}
                >
                  {isZh
                    ? "高对比北欧蓝与充足留白降低夜间和高速行驶时的视线停留时间。"
                    : "Calibrated Nordic Blue and generous whitespace minimize glance time at highway speeds."}
                </VlvAlert>
                <VlvAlert
                  tone="safe"
                  title={isZh ? "全域传感器校准通过" : "Full Perimeter Sensor Calibration Passed"}
                >
                  {isZh
                    ? "车顶 LiDAR、5 颗毫米波雷达与 8 颗高清摄像头均处于最佳运行状态。"
                    : "Roof LiDAR, 5 radar units, and 8 cameras verified within nominal thresholds."}
                </VlvAlert>
                <VlvAlert
                  tone="warn"
                  title={isZh ? "湿滑路面安全时距建议" : "Slippery Surface Headway Advisory"}
                >
                  {isZh
                    ? "外界气温降至 1°C，建议将 Pilot Assist 跟车时距设为 2.5 s 以上。"
                    : "Ambient temperature reached 1°C; a 2.5 s or wider Pilot Assist gap is recommended."}
                </VlvAlert>
                <VlvAlert
                  tone="danger"
                  title={isZh ? "Care Key 绑定校验失败" : "Care Key Profile Verification Failed"}
                >
                  {isZh
                    ? "请核对车辆安全档案编码后再启用家庭成员最高限速配置。"
                    : "Verify the chassis dossier reference before activating a Care Key speed limit."}
                </VlvAlert>
              </div>
            </div>
          </VlvPanel>
        </div>
      </div>
    </div>
  );
}
