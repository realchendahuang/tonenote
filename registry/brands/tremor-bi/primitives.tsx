import {
  AlertCircle,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Info,
  Play,
  RotateCcw,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room Meridian Ledger BI ascending bar emblem SVG (zero Tremor trademarks).
 */
export function MeridianPulseMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="var(--trm-primary)" />
      <rect
        x="7"
        y="18"
        width="4"
        height="7"
        rx="1.2"
        fill="var(--trm-ink-on-primary)"
        opacity="0.7"
      />
      <rect x="14" y="13" width="4" height="12" rx="1.2" fill="var(--trm-ink-on-primary)" />
      <rect x="21" y="8" width="4" height="17" rx="1.2" fill="var(--trm-ink-on-primary)" />
    </svg>
  );
}

export function TremorSpinner({
  size = 14,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`trm-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function TremorSkeleton({ className = "" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--trm-radius-sm)" }}
      className={`trm-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type TremorButtonVariant = "primary" | "secondary" | "light" | "destructive";
export type TremorButtonSize = "sm" | "md" | "lg";

export interface TremorButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: TremorButtonVariant;
  size?: TremorButtonSize;
  loading?: boolean;
}

export function TremorButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  children,
  ...rest
}: TremorButtonProps) {
  const isDisabled = disabled || loading;

  const sizeClass: Record<TremorButtonSize, string> = {
    sm: "h-8 px-2.5 text-xs gap-1.5",
    md: "h-9 px-3.5 text-xs gap-1.5 sm:text-sm",
    lg: "h-10 px-4 text-sm gap-2",
  };

  const styles: Record<TremorButtonVariant, React.CSSProperties> = {
    primary: {
      backgroundColor: "var(--trm-primary)",
      color: "var(--trm-ink-on-primary)",
      borderColor: "var(--trm-primary)",
    },
    secondary: {
      backgroundColor: "var(--trm-bg-surface)",
      color: "var(--trm-ink)",
      borderColor: "var(--trm-border-strong)",
      boxShadow: "var(--trm-shadow-card)",
    },
    light: {
      backgroundColor: "var(--trm-primary-soft)",
      color: "var(--trm-primary-ink-soft)",
      borderColor: "var(--trm-primary-border)",
    },
    destructive: {
      backgroundColor: "var(--trm-rose)",
      color: "var(--trm-ink-on-rose)",
      borderColor: "var(--trm-rose)",
    },
  };

  return (
    <button
      type={rest.type ?? "button"}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        ...styles[variant],
        borderRadius: "var(--trm-radius-sm)",
        fontFamily: "var(--trm-font-sans)",
      }}
      className={`trm-ctrl trm-focus inline-flex items-center justify-center border font-medium whitespace-nowrap ${
        sizeClass[size]
      } ${isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer hover:opacity-90 active:opacity-82"} ${className}`}
      {...rest}
    >
      {loading ? <TremorSpinner size={12} /> : null}
      {children}
    </button>
  );
}

export type TremorDeltaType =
  | "increase"
  | "moderateIncrease"
  | "unchanged"
  | "moderateDecrease"
  | "decrease";

export function TremorDeltaBadge({ type, label }: { type: TremorDeltaType; label: string }) {
  const map: Record<
    TremorDeltaType,
    { bg: string; ink: string; border: string; Icon: typeof ArrowUpRight }
  > = {
    increase: {
      bg: "var(--trm-emerald-soft)",
      ink: "var(--trm-emerald-ink)",
      border: "var(--trm-emerald-border)",
      Icon: ArrowUpRight,
    },
    moderateIncrease: {
      bg: "var(--trm-emerald-soft)",
      ink: "var(--trm-emerald-ink)",
      border: "var(--trm-emerald-border)",
      Icon: ArrowUpRight,
    },
    unchanged: {
      bg: "var(--trm-amber-soft)",
      ink: "var(--trm-amber-ink)",
      border: "var(--trm-amber-border)",
      Icon: ArrowRight,
    },
    moderateDecrease: {
      bg: "var(--trm-amber-soft)",
      ink: "var(--trm-amber-ink)",
      border: "var(--trm-amber-border)",
      Icon: ArrowDownRight,
    },
    decrease: {
      bg: "var(--trm-rose-soft)",
      ink: "var(--trm-rose-ink)",
      border: "var(--trm-rose-border)",
      Icon: ArrowDownRight,
    },
  };
  const cfg = map[type];
  const Icon = cfg.Icon;

  return (
    <span
      style={{
        backgroundColor: cfg.bg,
        color: cfg.ink,
        borderColor: cfg.border,
        borderRadius: "var(--trm-radius-pill)",
        fontFamily: "var(--trm-font-mono)",
      }}
      className="trm-tabular inline-flex items-center gap-0.5 border px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap"
    >
      <Icon size={12} className="shrink-0" />
      <span>{label}</span>
    </span>
  );
}

export type TremorBadgeTone =
  | "neutral"
  | "primary"
  | "emerald"
  | "amber"
  | "rose"
  | "violet"
  | "cyan";

export function TremorBadge({
  tone = "neutral",
  children,
}: {
  tone?: TremorBadgeTone;
  children: React.ReactNode;
}) {
  const toneMap: Record<TremorBadgeTone, { bg: string; ink: string; border: string }> = {
    neutral: {
      bg: "var(--trm-bg-subtle)",
      ink: "var(--trm-ink-secondary)",
      border: "var(--trm-border)",
    },
    primary: {
      bg: "var(--trm-primary-soft)",
      ink: "var(--trm-primary-ink-soft)",
      border: "var(--trm-primary-border)",
    },
    emerald: {
      bg: "var(--trm-emerald-soft)",
      ink: "var(--trm-emerald-ink)",
      border: "var(--trm-emerald-border)",
    },
    amber: {
      bg: "var(--trm-amber-soft)",
      ink: "var(--trm-amber-ink)",
      border: "var(--trm-amber-border)",
    },
    rose: {
      bg: "var(--trm-rose-soft)",
      ink: "var(--trm-rose-ink)",
      border: "var(--trm-rose-border)",
    },
    violet: {
      bg: "var(--trm-violet-soft)",
      ink: "var(--trm-violet-ink)",
      border: "var(--trm-violet-border)",
    },
    cyan: {
      bg: "var(--trm-cyan-soft)",
      ink: "var(--trm-cyan-ink)",
      border: "var(--trm-cyan-border)",
    },
  };
  const t = toneMap[tone];
  return (
    <span
      style={{
        backgroundColor: t.bg,
        color: t.ink,
        borderColor: t.border,
        borderRadius: "var(--trm-radius-sm)",
      }}
      className="inline-flex items-center gap-1 border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap"
    >
      {children}
    </span>
  );
}

export function TremorCard({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--trm-bg-surface)",
        borderColor: "var(--trm-border)",
        borderRadius: "var(--trm-radius-md)",
        boxShadow: "var(--trm-shadow-card)",
      }}
      className={`min-w-0 border ${className}`}
    >
      {children}
    </div>
  );
}

export function TremorSegmented<T extends string>({
  items,
  value,
  onChange,
  ariaLabel = "Timeframe",
}: {
  items: Array<{ id: T; label: string }>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      style={{
        backgroundColor: "var(--trm-bg-subtle)",
        borderColor: "var(--trm-border)",
        borderRadius: "var(--trm-radius-sm)",
      }}
      className="inline-flex flex-wrap items-center gap-0.5 border p-0.5"
    >
      {items.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            style={{
              backgroundColor: active ? "var(--trm-bg-surface)" : "transparent",
              color: active ? "var(--trm-ink)" : "var(--trm-ink-muted)",
              borderRadius: "var(--trm-radius-sm)",
              boxShadow: active ? "var(--trm-shadow-card)" : "none",
            }}
            className="trm-ctrl trm-focus cursor-pointer px-2.5 py-1 text-xs font-medium whitespace-nowrap"
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

export function TremorSparkline({
  values,
  strokeVar = "var(--trm-series-1)",
  className = "h-10 w-full",
}: {
  values: number[];
  strokeVar?: string;
  className?: string;
}) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const span = Math.max(1, max - min);
  const w = 140;
  const h = 40;
  const pad = 4;

  const pts = values.map((v, i) => {
    const x = values.length === 1 ? w / 2 : (i / (values.length - 1)) * (w - pad * 2) + pad;
    const y = h - pad - ((v - min) / span) * (h - pad * 2);
    return { x, y };
  });

  const linePath = pts
    .map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");
  const areaPath = `${linePath} L${pts[pts.length - 1].x.toFixed(1)} ${h} L${pts[0].x.toFixed(1)} ${h} Z`;
  const last = pts[pts.length - 1];

  return (
    <svg viewBox={`0 0 ${w} ${h}`} fill="none" className={className} aria-hidden="true">
      <path d={areaPath} fill={strokeVar} fillOpacity="0.12" />
      <path
        d={linePath}
        stroke={strokeVar}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={last.x} cy={last.y} r="2.8" fill={strokeVar} />
    </svg>
  );
}

export interface BarListEntry {
  name: string;
  value: number;
  displayValue: string;
}

export function TremorBarList({
  items,
  barVar = "var(--trm-primary-soft)",
  borderVar = "var(--trm-primary-border)",
}: {
  items: BarListEntry[];
  barVar?: string;
  borderVar?: string;
}) {
  const max = Math.max(1, ...items.map((i) => i.value));
  return (
    <div className="space-y-2">
      {items.map((item) => {
        const pct = Math.max(8, Math.round((item.value / max) * 100));
        return (
          <div key={item.name} className="flex items-center justify-between gap-3 text-xs">
            <div className="relative min-w-0 flex-1 overflow-hidden rounded-[6px]">
              <div
                style={{
                  width: `${pct}%`,
                  backgroundColor: barVar,
                  borderColor: borderVar,
                  borderRadius: "var(--trm-radius-sm)",
                }}
                className="trm-ctrl border px-2.5 py-1.5"
              >
                <span className="block truncate font-medium text-[var(--trm-ink)]">
                  {item.name}
                </span>
              </div>
            </div>
            <span
              style={{ fontFamily: "var(--trm-font-mono)" }}
              className="trm-tabular shrink-0 font-semibold text-[var(--trm-ink)]"
            >
              {item.displayValue}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export interface TrackerSlot {
  date: string;
  status: "ok" | "watch" | "incident";
  note: string;
}

export function TremorTracker({
  slots,
  selectedIndex,
  onSelect,
}: {
  slots: TrackerSlot[];
  selectedIndex: number;
  onSelect: (index: number) => void;
}) {
  const colorFor = (status: TrackerSlot["status"]) => {
    if (status === "ok") return "var(--trm-emerald)";
    if (status === "watch") return "var(--trm-amber)";
    return "var(--trm-rose)";
  };

  return (
    <div className="flex w-full items-center gap-1">
      {slots.map((slot, idx) => {
        const active = idx === selectedIndex;
        return (
          <button
            key={slot.date}
            type="button"
            aria-label={`${slot.date}: ${slot.note}`}
            aria-pressed={active}
            onClick={() => onSelect(idx)}
            style={{
              backgroundColor: colorFor(slot.status),
              borderRadius: "3px",
              opacity: active ? 1 : 0.84,
              transform: active ? "translateY(-2px)" : "translateY(0)",
            }}
            className="trm-ctrl trm-focus h-7 flex-1 cursor-pointer hover:-translate-y-0.5"
          />
        );
      })}
    </div>
  );
}

export function TremorInput({
  id,
  label,
  hint,
  error,
  value,
  onChange,
  placeholder,
  type = "text",
  disabled = false,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
  type?: string;
  disabled?: boolean;
}) {
  const errId = `${id}-err`;
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-xs font-medium text-[var(--trm-ink)] sm:text-sm">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errId : undefined}
        style={{
          backgroundColor: disabled ? "var(--trm-bg-subtle)" : "var(--trm-bg-surface)",
          color: "var(--trm-ink)",
          borderColor: error ? "var(--trm-rose)" : "var(--trm-border-strong)",
          borderRadius: "var(--trm-radius-sm)",
        }}
        className={`trm-ctrl trm-focus w-full border px-3 py-2 text-sm placeholder:text-[var(--trm-ink-muted)] ${
          error ? "trm-input-error" : ""
        } ${disabled ? "cursor-not-allowed opacity-60" : ""}`}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--trm-rose-ink)" }}
          className="flex items-center gap-1.5 text-xs font-medium"
        >
          <AlertCircle size={13} className="shrink-0" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p className="text-xs text-[var(--trm-ink-muted)]">{hint}</p>
      ) : null}
    </div>
  );
}

export function TremorSwitch({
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
        <div className="text-xs font-medium text-[var(--trm-ink)] sm:text-sm">{label}</div>
        {description ? (
          <div className="mt-0.5 text-xs leading-relaxed text-[var(--trm-ink-muted)]">
            {description}
          </div>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--trm-primary)" : "var(--trm-bg-muted)",
          borderRadius: "var(--trm-radius-pill)",
        }}
        className="trm-ctrl trm-focus relative inline-flex h-5.5 w-10 shrink-0 cursor-pointer items-center p-0.5"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--trm-ink-on-primary)" : "var(--trm-bg-surface)",
            transform: checked ? "translateX(18px)" : "translateX(0px)",
            transition: "transform var(--trm-dur-base) var(--trm-ease-standard)",
          }}
          className="block h-4.5 w-4.5 rounded-full shadow-sm"
        />
      </button>
    </div>
  );
}

export function TremorCallout({
  tone = "primary",
  title,
  body,
}: {
  tone?: "primary" | "emerald" | "amber" | "rose";
  title: string;
  body: string;
}) {
  const styles = {
    primary: {
      bg: "var(--trm-primary-soft)",
      ink: "var(--trm-primary-ink-soft)",
      border: "var(--trm-primary-border)",
      accent: "var(--trm-primary)",
      Icon: Info,
    },
    emerald: {
      bg: "var(--trm-emerald-soft)",
      ink: "var(--trm-emerald-ink)",
      border: "var(--trm-emerald-border)",
      accent: "var(--trm-emerald)",
      Icon: CheckCircle2,
    },
    amber: {
      bg: "var(--trm-amber-soft)",
      ink: "var(--trm-amber-ink)",
      border: "var(--trm-amber-border)",
      accent: "var(--trm-amber)",
      Icon: AlertCircle,
    },
    rose: {
      bg: "var(--trm-rose-soft)",
      ink: "var(--trm-rose-ink)",
      border: "var(--trm-rose-border)",
      accent: "var(--trm-rose)",
      Icon: AlertCircle,
    },
  }[tone];
  const Icon = styles.Icon;

  return (
    <div
      role={tone === "rose" ? "alert" : "status"}
      style={{
        backgroundColor: styles.bg,
        borderColor: styles.border,
        borderLeftColor: styles.accent,
        color: styles.ink,
        borderRadius: "var(--trm-radius-md)",
      }}
      className="trm-fade-in flex items-start gap-2.5 border border-l-4 p-3.5 text-xs"
    >
      <Icon size={15} className="mt-0.5 shrink-0" />
      <div className="min-w-0 space-y-0.5">
        <div className="font-semibold">{title}</div>
        <div className="leading-relaxed opacity-95">{body}</div>
      </div>
    </div>
  );
}

/**
 * Interactive Tremor BI Primitives Lab (Default Scene Export)
 */
export default function TremorBIPrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [period, setPeriod] = React.useState<"30d" | "90d" | "12m">("90d");
  const [loadingBtn, setLoadingBtn] = React.useState(false);
  const [selectedDay, setSelectedDay] = React.useState(11);
  const [costCenter, setCostCenter] = React.useState("CC-APAC-204");
  const [fieldError, setFieldError] = React.useState(false);
  const [strictTabular, setStrictTabular] = React.useState(true);
  const [motionKey, setMotionKey] = React.useState(0);
  const [motionActive, setMotionActive] = React.useState(true);

  const trackerSlots: TrackerSlot[] = [
    { date: "Day 01", status: "ok", note: "100% settled · 0.9s" },
    { date: "Day 02", status: "ok", note: "100% settled · 1.1s" },
    { date: "Day 03", status: "ok", note: "100% settled · 0.8s" },
    { date: "Day 04", status: "ok", note: "100% settled · 1.0s" },
    { date: "Day 05", status: "watch", note: "FX batch delay +4m" },
    { date: "Day 06", status: "ok", note: "100% settled · 0.9s" },
    { date: "Day 07", status: "ok", note: "100% settled · 1.0s" },
    { date: "Day 08", status: "ok", note: "100% settled · 0.9s" },
    { date: "Day 09", status: "ok", note: "100% settled · 0.8s" },
    { date: "Day 10", status: "incident", note: "Bank webhook retry (resolved)" },
    { date: "Day 11", status: "ok", note: "100% settled · 0.9s" },
    { date: "Day 12", status: "ok", note: "100% settled · 0.8s" },
    { date: "Day 13", status: "ok", note: "100% settled · 0.9s" },
    { date: "Day 14", status: "ok", note: "100% settled · 0.7s" },
  ];

  const sparkData =
    period === "30d"
      ? [34, 36, 35, 39, 41, 43, 46]
      : period === "90d"
        ? [28, 31, 33, 35, 40, 44, 48]
        : [19, 24, 29, 34, 39, 44, 49];

  const replayMotion = () => {
    setMotionActive(false);
    setMotionKey((k) => k + 1);
    window.setTimeout(() => setMotionActive(true), 60);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--trm-bg-canvas)",
        color: "var(--trm-ink)",
        fontFamily: "var(--trm-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Executive Header */}
      <header
        style={{
          backgroundColor: "var(--trm-bg-surface)",
          borderColor: "var(--trm-border)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <MeridianPulseMark className="h-7 w-7" />
            <div>
              <h1 className="text-sm font-bold text-[var(--trm-ink)] sm:text-base">
                {isZh ? "Tremor BI 原语与微图表实验室" : "Tremor BI Primitives & Micro-Charts Lab"}
              </h1>
              <p className="text-xs text-[var(--trm-ink-muted)]">
                {isZh
                  ? "极细 Slate KPI 卡片 · 增减胶囊 · 火花线 · BarList · SLA Tracker"
                  : "Hairline Slate KPI cards · Delta pills · Sparklines · BarList · Tracker"}
              </p>
            </div>
          </div>

          <TremorSegmented
            ariaLabel={isZh ? "统计周期" : "Reporting Period"}
            value={period}
            onChange={setPeriod}
            items={[
              { id: "30d", label: "30D" },
              { id: "90d", label: "90D" },
              { id: "12m", label: "12M" },
            ]}
          />
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
        {/* Section 1: KPI Cards + 5-Level Delta Pills + Sparklines */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <TremorCard className="space-y-3 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-[var(--trm-ink-muted)]">
                {isZh ? "净经常性收入 (Net ARR)" : "Net ARR"}
              </span>
              <TremorDeltaBadge type="increase" label="+14.2%" />
            </div>
            <div
              style={{ fontFamily: "var(--trm-font-mono)" }}
              className="trm-tabular text-2xl font-bold text-[var(--trm-ink)]"
            >
              {period === "30d" ? "$4.28M" : period === "90d" ? "$12.94M" : "$48.62M"}
            </div>
            <TremorSparkline values={sparkData} strokeVar="var(--trm-series-1)" />
          </TremorCard>

          <TremorCard className="space-y-3 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-[var(--trm-ink-muted)]">
                {isZh ? "净美元留存率 (NDR)" : "Net Dollar Retention"}
              </span>
              <TremorDeltaBadge type="unchanged" label="0.0%" />
            </div>
            <div
              style={{ fontFamily: "var(--trm-font-mono)" }}
              className="trm-tabular text-2xl font-bold text-[var(--trm-ink)]"
            >
              118.4%
            </div>
            <TremorSparkline
              values={[116, 117, 118, 118, 117, 119, 118.4]}
              strokeVar="var(--trm-series-2)"
            />
          </TremorCard>

          <TremorCard className="space-y-3 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-[var(--trm-ink-muted)]">
                {isZh ? "月度流失率 (Churn)" : "Logo Churn Rate"}
              </span>
              <TremorDeltaBadge type="decrease" label="-0.4%" />
            </div>
            <div
              style={{ fontFamily: "var(--trm-font-mono)" }}
              className="trm-tabular text-2xl font-bold text-[var(--trm-ink)]"
            >
              1.12%
            </div>
            <TremorSparkline
              values={[1.6, 1.5, 1.4, 1.32, 1.25, 1.18, 1.12]}
              strokeVar="var(--trm-series-3)"
            />
          </TremorCard>
        </section>

        {/* Section 2: Buttons, Five-Series Palette & BarList + Tracker */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <TremorCard className="space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold">
                {isZh
                  ? "1. 按钮变体与五通道图表语义色"
                  : "1. Button States & 5-Series Chart Palette"}
              </h2>
              <TremorButton variant="secondary" size="sm" onClick={() => setLoadingBtn((v) => !v)}>
                {loadingBtn
                  ? isZh
                    ? "停止加载"
                    : "Stop Loading"
                  : isZh
                    ? "切换加载态"
                    : "Toggle Loading"}
              </TremorButton>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <TremorButton variant="primary" loading={loadingBtn}>
                {isZh ? "导出财务报表" : "Export Ledger"}
              </TremorButton>
              <TremorButton variant="secondary" loading={loadingBtn}>
                {isZh ? "对比上季" : "Compare QoQ"}
              </TremorButton>
              <TremorButton variant="light">{isZh ? "配置口径" : "Edit Metric"}</TremorButton>
              <TremorButton variant="destructive">
                {isZh ? "锁定账期" : "Freeze Period"}
              </TremorButton>
              <TremorButton variant="primary" disabled>
                {isZh ? "禁用态" : "Disabled"}
              </TremorButton>
            </div>

            <div className="space-y-2 border-t border-[var(--trm-border)] pt-3">
              <div className="text-xs font-medium text-[var(--trm-ink-muted)]">
                {isZh ? "五通道语义分析序列 (--trm-series-1..5)" : "Five-Series Semantic Tokens"}
              </div>
              <div className="grid grid-cols-5 gap-2 text-center font-mono text-[10px]">
                {[
                  { id: "S1 Blue", color: "var(--trm-series-1)" },
                  { id: "S2 Emr", color: "var(--trm-series-2)" },
                  { id: "S3 Amb", color: "var(--trm-series-3)" },
                  { id: "S4 Vio", color: "var(--trm-series-4)" },
                  { id: "S5 Cyn", color: "var(--trm-series-5)" },
                ].map((s) => (
                  <div
                    key={s.id}
                    style={{
                      backgroundColor: "var(--trm-bg-subtle)",
                      borderColor: "var(--trm-border)",
                      borderRadius: "var(--trm-radius-sm)",
                    }}
                    className="space-y-1.5 border p-2"
                  >
                    <div
                      style={{ backgroundColor: s.color, borderRadius: "4px" }}
                      className="h-3 w-full"
                    />
                    <span className="block truncate text-[var(--trm-ink-secondary)]">{s.id}</span>
                  </div>
                ))}
              </div>
            </div>

            <TremorCallout
              tone="emerald"
              title={isZh ? "财务级 WCAG AA+ 双极护栏" : "Executive WCAG AA+ Polarity"}
              body={
                isZh
                  ? "亮色 #2563EB 配纯白字 (5.17:1)，暗色 #60A5FA 配深海墨 #08142B (7.21:1 AAA)，所有增减徽章均 >= 5.21:1。"
                  : "Light #2563EB pairs with #FFFFFF (5.17:1) and Dark #60A5FA pairs with #08142B (7.21:1 AAA)."
              }
            />
          </TremorCard>

          <TremorCard className="space-y-4 p-5 lg:col-span-6">
            <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold">
              <BarChart3 size={15} style={{ color: "var(--trm-primary-ink)" }} />
              <span>
                {isZh ? "2. BarList 排行条与 SLA Tracker" : "2. Ranked BarList & SLA Tracker"}
              </span>
            </h2>

            <TremorBarList
              items={[
                {
                  name: isZh ? "企业年度订阅 · Enterprise" : "Enterprise Annual",
                  value: 28400,
                  displayValue: "$28.4M",
                },
                {
                  name: isZh ? "增长型自助套餐 · Growth" : "Growth Self-Serve",
                  value: 13200,
                  displayValue: "$13.2M",
                },
                {
                  name: isZh ? "按量 API 计费 · Usage" : "Usage API Billing",
                  value: 7020,
                  displayValue: "$7.0M",
                },
              ]}
            />

            <div className="space-y-2 border-t border-[var(--trm-border)] pt-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-medium text-[var(--trm-ink)]">
                  {isZh
                    ? "14 天清结算流水线 SLA (点击块查看详情)"
                    : "14-Day Settlement SLA (Click any block)"}
                </span>
                <TremorBadge tone="emerald">99.94% OK</TremorBadge>
              </div>
              <TremorTracker
                slots={trackerSlots}
                selectedIndex={selectedDay}
                onSelect={setSelectedDay}
              />
              <div
                style={{
                  backgroundColor: "var(--trm-bg-subtle)",
                  borderRadius: "var(--trm-radius-sm)",
                  fontFamily: "var(--trm-font-mono)",
                }}
                className="trm-tabular flex items-center justify-between px-2.5 py-1.5 text-[11px] text-[var(--trm-ink-secondary)]"
              >
                <span>{trackerSlots[selectedDay].date}</span>
                <span>{trackerSlots[selectedDay].note}</span>
              </div>
            </div>
          </TremorCard>
        </div>

        {/* Section 3: Input 7-States, Skeletons & Analytical Motion */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <TremorCard className="space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold">
                {isZh
                  ? "3. 账目输入框、告警校验与骨架占位"
                  : "3. Ledger Input, Validation & Skeleton"}
              </h2>
              <TremorButton
                variant={fieldError ? "light" : "destructive"}
                size="sm"
                onClick={() => setFieldError((v) => !v)}
              >
                {fieldError
                  ? isZh
                    ? "清除报错"
                    : "Clear Error"
                  : isZh
                    ? "模拟报错态"
                    : "Trigger Error"}
              </TremorButton>
            </div>

            <TremorInput
              id="trm-lab-cc"
              label={isZh ? "成本中心编码" : "Cost Center Code"}
              hint={
                isZh
                  ? "格式：CC-REGION-NNN，用于财务归集"
                  : "Format: CC-REGION-NNN for general ledger rollup"
              }
              value={costCenter}
              onChange={setCostCenter}
              error={
                fieldError
                  ? isZh
                    ? "该成本中心已于 Q3 封账，请选择有效活跃编码。"
                    : "Cost center is locked for Q3 close; select an active budget code."
                  : undefined
              }
            />

            <TremorSwitch
              checked={strictTabular}
              onChange={setStrictTabular}
              label={
                isZh
                  ? "强制表格与图表采用等宽数字 (tabular-nums)"
                  : "Enforce tabular-nums across all KPIs"
              }
              description={
                isZh
                  ? "确保周期切换与货币折算时小数点垂直对齐零晃动。"
                  : "Keeps decimal points vertically aligned with zero horizontal jitter."
              }
            />

            <div className="space-y-2 border-t border-[var(--trm-border)] pt-3">
              <div className="flex items-center justify-between text-xs text-[var(--trm-ink-muted)]">
                <span>{isZh ? "数据仓库查询骨架屏" : "Warehouse Query Hydration Skeleton"}</span>
                <span className="inline-flex items-center gap-1.5 text-[var(--trm-primary-ink)]">
                  <TremorSpinner size={11} />
                  <span>{isZh ? "聚合中" : "Aggregating"}</span>
                </span>
              </div>
              <div className="grid grid-cols-12 gap-2">
                <TremorSkeleton className="col-span-5 h-3.5" />
                <TremorSkeleton className="col-span-4 h-3.5" />
                <TremorSkeleton className="col-span-3 h-3.5" />
              </div>
            </div>
          </TremorCard>

          <TremorCard className="space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold">
                {isZh ? "4. 无过冲分析动效轨道" : "4. Zero-Bounce Analytical Motion"}
              </h2>
              <TremorButton variant="secondary" size="sm" onClick={replayMotion}>
                {motionActive ? <RotateCcw size={12} /> : <Play size={12} />}
                <span>{isZh ? "重放动画" : "Replay"}</span>
              </TremorButton>
            </div>
            <p className="text-xs leading-relaxed text-[var(--trm-ink-secondary)]">
              {isZh
                ? "所有图表柱体与筛选器使用克制的 cubic-bezier(0.2, 0, 0, 1) 收敛曲线：零装饰回弹，维护财务报表冷静权威的视觉节奏。"
                : "Chart bars and period switches use taut cubic-bezier(0.2, 0, 0, 1) easing with zero bounce."}
            </p>
            <div className="space-y-3 pt-1">
              {[
                {
                  label: isZh ? "筛选与行悬停 · 120ms" : "Filter & row hover · 120ms",
                  ms: 120,
                  color: "var(--trm-series-1)",
                },
                {
                  label: isZh ? "统计周期切换 · 180ms" : "Period swap · 180ms",
                  ms: 180,
                  color: "var(--trm-series-2)",
                },
                {
                  label: isZh ? "SVG 柱体与抽屉展开 · 260ms" : "SVG bar & drawer reveal · 260ms",
                  ms: 260,
                  color: "var(--trm-series-3)",
                },
              ].map((t) => (
                <div key={`${t.ms}-${motionKey}`} className="space-y-1">
                  <div className="flex justify-between text-xs text-[var(--trm-ink-secondary)]">
                    <span>{t.label}</span>
                    <span style={{ fontFamily: "var(--trm-font-mono)" }} className="trm-tabular">
                      {t.ms}ms
                    </span>
                  </div>
                  <div
                    style={{
                      backgroundColor: "var(--trm-bg-subtle)",
                      borderRadius: "var(--trm-radius-sm)",
                    }}
                    className="h-2 w-full overflow-hidden p-0.5"
                  >
                    <div
                      style={{
                        backgroundColor: t.color,
                        borderRadius: "var(--trm-radius-sm)",
                        width: motionActive ? "100%" : "12%",
                        transition: `width ${t.ms * 2.1}ms cubic-bezier(0.2, 0, 0, 1)`,
                      }}
                      className="h-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </TremorCard>
        </div>
      </main>
    </div>
  );
}
