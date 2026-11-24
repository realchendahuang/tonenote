import {
  AlertCircle,
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Cpu,
  Info,
  Layers,
  Play,
  RotateCcw,
  Sliders,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import * as React from "react";

export function EdgeLoomMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="6" fill="var(--kmo-primary)" />
      <path
        d="M7 16L13 10H24L18 16L24 22H13L7 16Z"
        stroke="var(--kmo-on-primary)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="15.5" cy="16" r="2.2" fill="var(--kmo-signal)" />
    </svg>
  );
}

export function KmoSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`kmo-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function KmoSkeleton({ className = "" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--kmo-radius-xs)" }}
      className={`kmo-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type KmoButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger";
export type KmoButtonSize = "sm" | "md" | "lg";

export function KmoButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  type = "button",
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: KmoButtonVariant;
  size?: KmoButtonSize;
  loading?: boolean;
}) {
  const isDisabled = disabled || loading;

  const sizeClass: Record<KmoButtonSize, string> = {
    sm: "h-7 px-2.5 text-xs gap-1.5",
    md: "h-8 px-3.5 text-xs gap-1.5 sm:text-sm",
    lg: "h-10 px-5 text-sm gap-2",
  };

  const styleMap: Record<KmoButtonVariant, React.CSSProperties> = {
    primary: {
      backgroundColor: "var(--kmo-primary)",
      color: "var(--kmo-on-primary)",
      borderColor: "var(--kmo-primary)",
    },
    secondary: {
      backgroundColor: "var(--kmo-recessed)",
      color: "var(--kmo-ink)",
      borderColor: "var(--kmo-hairline)",
    },
    outline: {
      backgroundColor: "var(--kmo-surface)",
      color: "var(--kmo-ink)",
      borderColor: "var(--kmo-line)",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--kmo-ink-secondary)",
      borderColor: "transparent",
    },
    danger: {
      backgroundColor: "var(--kmo-danger)",
      color: "var(--kmo-on-danger)",
      borderColor: "var(--kmo-danger)",
    },
  };

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        borderRadius: "var(--kmo-radius-sm)",
        ...styleMap[variant],
      }}
      className={`kmo-ctrl kmo-focus inline-flex shrink-0 items-center justify-center border font-medium whitespace-nowrap ${
        sizeClass[size]
      } ${isDisabled ? "cursor-not-allowed opacity-55" : "cursor-pointer hover:brightness-95 active:brightness-90"} ${className}`}
      {...rest}
    >
      {loading ? <KmoSpinner size={size === "lg" ? 15 : 13} /> : null}
      {children}
    </button>
  );
}

export type KmoTone = "brand" | "info" | "success" | "warning" | "danger" | "ai" | "neutral";

export function KmoBadge({
  tone = "brand",
  dot = false,
  pulse = false,
  mono = false,
  className = "",
  children,
}: {
  tone?: KmoTone;
  dot?: boolean;
  pulse?: boolean;
  mono?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const toneMap: Record<KmoTone, { bg: string; ink: string; border: string; dotColor: string }> = {
    brand: {
      bg: "var(--kmo-primary-soft)",
      ink: "var(--kmo-primary-ink)",
      border: "var(--kmo-primary-border)",
      dotColor: "var(--kmo-signal)",
    },
    info: {
      bg: "var(--kmo-info-soft)",
      ink: "var(--kmo-info-ink)",
      border: "var(--kmo-info-border)",
      dotColor: "var(--kmo-info-ink)",
    },
    success: {
      bg: "var(--kmo-success-soft)",
      ink: "var(--kmo-success-ink)",
      border: "var(--kmo-success-border)",
      dotColor: "var(--kmo-success)",
    },
    warning: {
      bg: "var(--kmo-warning-soft)",
      ink: "var(--kmo-warning-ink)",
      border: "var(--kmo-warning-border)",
      dotColor: "var(--kmo-warning)",
    },
    danger: {
      bg: "var(--kmo-danger-soft)",
      ink: "var(--kmo-danger-ink)",
      border: "var(--kmo-danger-border)",
      dotColor: "var(--kmo-danger)",
    },
    ai: {
      bg: "var(--kmo-ai-soft)",
      ink: "var(--kmo-ai-ink)",
      border: "var(--kmo-ai-border)",
      dotColor: "var(--kmo-ai-ink)",
    },
    neutral: {
      bg: "var(--kmo-recessed)",
      ink: "var(--kmo-ink-secondary)",
      border: "var(--kmo-hairline)",
      dotColor: "var(--kmo-ink-muted)",
    },
  };

  const t = toneMap[tone];

  return (
    <span
      style={{
        backgroundColor: t.bg,
        color: t.ink,
        borderColor: t.border,
        borderRadius: "var(--kmo-radius-xs)",
        fontFamily: mono ? "var(--kmo-font-mono)" : undefined,
      }}
      className={`inline-flex shrink-0 items-center gap-1.5 border px-2 py-0.5 text-xs font-medium whitespace-nowrap ${
        mono ? "kmo-tabular" : ""
      } ${className}`}
    >
      {dot ? (
        <span
          style={{
            backgroundColor: t.dotColor,
            borderRadius: "var(--kmo-radius-pill)",
          }}
          className={`h-1.5 w-1.5 shrink-0 ${pulse ? "kmo-pulse" : ""}`}
        />
      ) : null}
      {children}
    </span>
  );
}

export function KmoPanel({
  tier = "surface",
  header,
  extra,
  className = "",
  bodyClassName = "p-4 sm:p-5",
  children,
}: {
  tier?: "surface" | "elevated" | "recessed";
  header?: React.ReactNode;
  extra?: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  children: React.ReactNode;
}) {
  const bgVar =
    tier === "elevated"
      ? "var(--kmo-elevated)"
      : tier === "recessed"
        ? "var(--kmo-recessed)"
        : "var(--kmo-surface)";

  return (
    <section
      style={{
        backgroundColor: bgVar,
        borderColor: "var(--kmo-hairline)",
        borderRadius: "var(--kmo-radius-md)",
        boxShadow: tier === "elevated" ? "var(--kmo-shadow-elevated)" : "var(--kmo-shadow-low)",
      }}
      className={`min-w-0 border ${className}`}
    >
      {header ? (
        <div
          style={{ borderColor: "var(--kmo-hairline)" }}
          className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3 sm:px-5"
        >
          <div className="min-w-0 text-sm font-semibold text-[var(--kmo-ink)]">{header}</div>
          {extra ? <div className="shrink-0">{extra}</div> : null}
        </div>
      ) : null}
      <div className={bodyClassName}>{children}</div>
    </section>
  );
}

export function KmoInput({
  id,
  label,
  hint,
  error,
  value,
  onChange,
  placeholder,
  mono = false,
  disabled = false,
  prefix,
}: {
  id: string;
  label?: string;
  hint?: string;
  error?: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  mono?: boolean;
  disabled?: boolean;
  prefix?: React.ReactNode;
}) {
  return (
    <div className="min-w-0 space-y-1.5">
      {label ? (
        <label htmlFor={id} className="block text-xs font-medium text-[var(--kmo-ink)] sm:text-sm">
          {label}
        </label>
      ) : null}
      <div
        style={{
          backgroundColor: disabled ? "var(--kmo-recessed)" : "var(--kmo-surface)",
          borderColor: error ? "var(--kmo-danger)" : "var(--kmo-line)",
          borderRadius: "var(--kmo-radius-sm)",
        }}
        className={`kmo-ctrl kmo-focus flex h-9 items-center gap-2 border px-3 ${
          error ? "kmo-input-error" : ""
        } ${disabled ? "opacity-65" : ""}`}
      >
        {prefix ? <span className="shrink-0 text-[var(--kmo-ink-muted)]">{prefix}</span> : null}
        <input
          id={id}
          type="text"
          value={value}
          disabled={disabled}
          placeholder={placeholder}
          aria-invalid={Boolean(error) || undefined}
          onChange={(e) => onChange(e.target.value)}
          style={{ fontFamily: mono ? "var(--kmo-font-mono)" : undefined }}
          className="h-full w-full min-w-0 bg-transparent text-xs text-[var(--kmo-ink)] outline-none placeholder:text-[var(--kmo-ink-muted)] sm:text-sm"
        />
      </div>
      {error ? (
        <p
          role="alert"
          style={{ color: "var(--kmo-danger-ink)" }}
          className="flex items-center gap-1.5 text-xs"
        >
          <AlertCircle size={13} className="shrink-0" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p className="text-xs text-[var(--kmo-ink-muted)]">{hint}</p>
      ) : null}
    </div>
  );
}

export function KmoSwitch({
  checked,
  onChange,
  label,
  description,
  disabled = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <div className="text-sm font-medium text-[var(--kmo-ink)]">{label}</div>
        {description ? (
          <div className="mt-0.5 text-xs text-[var(--kmo-ink-muted)]">{description}</div>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--kmo-primary)" : "var(--kmo-line-strong)",
          borderRadius: "var(--kmo-radius-pill)",
        }}
        className={`kmo-ctrl kmo-focus relative inline-flex h-5 w-10 shrink-0 items-center p-0.5 ${
          disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
        }`}
      >
        <span
          style={{
            backgroundColor: checked ? "var(--kmo-on-primary)" : "var(--kmo-surface)",
            borderRadius: "var(--kmo-radius-pill)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
            transition: "transform var(--kmo-dur-fast) var(--kmo-ease-edge)",
          }}
          className="block h-4 w-4"
        />
      </button>
    </div>
  );
}

export function KmoBanner({
  tone = "info",
  title,
  description,
}: {
  tone?: "brand" | "info" | "success" | "warning" | "danger" | "ai";
  title: string;
  description?: string;
}) {
  const map: Record<
    "brand" | "info" | "success" | "warning" | "danger" | "ai",
    { bg: string; border: string; ink: string; Icon: typeof Info }
  > = {
    brand: {
      bg: "var(--kmo-primary-soft)",
      border: "var(--kmo-primary-border)",
      ink: "var(--kmo-primary-ink)",
      Icon: Cpu,
    },
    info: {
      bg: "var(--kmo-info-soft)",
      border: "var(--kmo-info-border)",
      ink: "var(--kmo-info-ink)",
      Icon: Info,
    },
    success: {
      bg: "var(--kmo-success-soft)",
      border: "var(--kmo-success-border)",
      ink: "var(--kmo-success-ink)",
      Icon: CheckCircle2,
    },
    warning: {
      bg: "var(--kmo-warning-soft)",
      border: "var(--kmo-warning-border)",
      ink: "var(--kmo-warning-ink)",
      Icon: AlertTriangle,
    },
    danger: {
      bg: "var(--kmo-danger-soft)",
      border: "var(--kmo-danger-border)",
      ink: "var(--kmo-danger-ink)",
      Icon: AlertCircle,
    },
    ai: {
      bg: "var(--kmo-ai-soft)",
      border: "var(--kmo-ai-border)",
      ink: "var(--kmo-ai-ink)",
      Icon: Sparkles,
    },
  };

  const { bg, border, ink, Icon } = map[tone];

  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      style={{
        backgroundColor: bg,
        borderColor: border,
        borderRadius: "var(--kmo-radius-sm)",
      }}
      className="flex items-start gap-2.5 border px-3.5 py-2.5"
    >
      <Icon size={16} style={{ color: ink }} className="mt-0.5 shrink-0" />
      <div className="min-w-0 text-xs sm:text-sm">
        <div style={{ color: ink }} className="font-semibold">
          {title}
        </div>
        {description ? (
          <div className="mt-0.5 text-xs leading-relaxed text-[var(--kmo-ink-secondary)]">
            {description}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function KmoSegmented<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (next: T) => void;
  options: ReadonlyArray<{ value: T; label: string; icon?: React.ReactNode }>;
}) {
  return (
    <div
      role="tablist"
      style={{
        backgroundColor: "var(--kmo-recessed)",
        borderColor: "var(--kmo-hairline)",
        borderRadius: "var(--kmo-radius-sm)",
      }}
      className="inline-flex flex-wrap items-center gap-1 border p-1"
    >
      {options.map((opt) => {
        const selected = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(opt.value)}
            style={{
              backgroundColor: selected ? "var(--kmo-surface)" : "transparent",
              color: selected ? "var(--kmo-primary-ink)" : "var(--kmo-ink-secondary)",
              borderRadius: "var(--kmo-radius-xs)",
              boxShadow: selected ? "var(--kmo-shadow-low)" : "none",
            }}
            className="kmo-ctrl kmo-focus inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1 text-xs font-medium whitespace-nowrap"
          >
            {opt.icon}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export function KmoTabs<T extends string>({
  value,
  onChange,
  items,
}: {
  value: T;
  onChange: (next: T) => void;
  items: ReadonlyArray<{ id: T; label: string; count?: number | string }>;
}) {
  return (
    <div
      role="tablist"
      style={{ borderColor: "var(--kmo-hairline)" }}
      className="flex flex-wrap items-center gap-4 border-b"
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
              color: active ? "var(--kmo-ink)" : "var(--kmo-ink-muted)",
              borderBottomColor: active ? "var(--kmo-signal)" : "transparent",
            }}
            className="kmo-ctrl kmo-focus -mb-px inline-flex cursor-pointer items-center gap-2 border-b-2 pb-2.5 text-xs font-semibold whitespace-nowrap sm:text-sm"
          >
            <span>{item.label}</span>
            {item.count !== undefined ? (
              <span
                style={{
                  backgroundColor: active ? "var(--kmo-primary-soft)" : "var(--kmo-recessed)",
                  color: active ? "var(--kmo-primary-ink)" : "var(--kmo-ink-muted)",
                  borderRadius: "var(--kmo-radius-xs)",
                  fontFamily: "var(--kmo-font-mono)",
                }}
                className="kmo-tabular px-1.5 py-0.5 text-[11px] font-medium"
              >
                {item.count}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

export function KmoCodeBlock({
  title,
  language = "ts",
  code,
  copyLabel = "Copy",
  copiedLabel = "Copied",
}: {
  title: string;
  language?: string;
  code: string;
  copyLabel?: string;
  copiedLabel?: string;
}) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--kmo-code)",
        borderColor: "var(--kmo-hairline)",
        borderRadius: "var(--kmo-radius-md)",
      }}
      className="overflow-hidden border"
    >
      <div
        style={{
          backgroundColor: "var(--kmo-recessed)",
          borderColor: "var(--kmo-hairline)",
        }}
        className="flex items-center justify-between gap-2 border-b px-3.5 py-2"
      >
        <div className="flex min-w-0 items-center gap-2 font-mono text-xs">
          <Terminal size={13} style={{ color: "var(--kmo-primary-ink)" }} className="shrink-0" />
          <span className="truncate font-semibold text-[var(--kmo-ink)]">{title}</span>
          <span
            style={{
              backgroundColor: "var(--kmo-surface)",
              borderColor: "var(--kmo-hairline)",
              borderRadius: "var(--kmo-radius-xs)",
            }}
            className="border px-1.5 py-0.5 text-[10px] text-[var(--kmo-ink-muted)] uppercase"
          >
            {language}
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          style={{
            backgroundColor: "var(--kmo-surface)",
            borderColor: "var(--kmo-line)",
            color: copied ? "var(--kmo-success-ink)" : "var(--kmo-ink-secondary)",
            borderRadius: "var(--kmo-radius-xs)",
          }}
          className="kmo-ctrl kmo-focus inline-flex shrink-0 cursor-pointer items-center gap-1 border px-2 py-0.5 text-[11px] font-medium"
        >
          {copied ? <Check size={11} /> : <Copy size={11} />}
          <span>{copied ? copiedLabel : copyLabel}</span>
        </button>
      </div>
      <pre
        style={{ fontFamily: "var(--kmo-font-mono)" }}
        className="overflow-x-auto p-3.5 text-xs leading-relaxed text-[var(--kmo-ink)]"
      >
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function KmoMeter({
  label,
  valueText,
  percent,
  tone = "brand",
}: {
  label: string;
  valueText: string;
  percent: number;
  tone?: "brand" | "info" | "success" | "warning" | "danger";
}) {
  const clamped = Math.max(0, Math.min(100, percent));
  const fillMap: Record<"brand" | "info" | "success" | "warning" | "danger", string> = {
    brand: "var(--kmo-signal)",
    info: "var(--kmo-info-ink)",
    success: "var(--kmo-success)",
    warning: "var(--kmo-warning)",
    danger: "var(--kmo-danger)",
  };

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="font-medium text-[var(--kmo-ink-secondary)]">{label}</span>
        <span
          style={{ fontFamily: "var(--kmo-font-mono)" }}
          className="kmo-tabular font-semibold text-[var(--kmo-ink)]"
        >
          {valueText}
        </span>
      </div>
      <div
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
        style={{
          backgroundColor: "var(--kmo-recessed)",
          borderColor: "var(--kmo-hairline)",
          borderRadius: "var(--kmo-radius-xs)",
        }}
        className="h-2 w-full overflow-hidden border"
      >
        <div
          style={{
            width: `${clamped}%`,
            backgroundColor: fillMap[tone],
            transition: "width 240ms var(--kmo-ease-edge)",
          }}
          className="h-full"
        />
      </div>
    </div>
  );
}

export function KmoKeyValue({
  label,
  value,
  mono = true,
}: {
  label: string;
  value: React.ReactNode;
  mono?: boolean;
}) {
  return (
    <div
      style={{ borderColor: "var(--kmo-hairline)" }}
      className="flex items-center justify-between gap-3 border-b py-2 text-xs last:border-b-0"
    >
      <span className="text-[var(--kmo-ink-muted)]">{label}</span>
      <span
        style={{ fontFamily: mono ? "var(--kmo-font-mono)" : undefined }}
        className={`${mono ? "kmo-tabular" : ""} font-semibold text-[var(--kmo-ink)]`}
      >
        {value}
      </span>
    </div>
  );
}

export function KmoToast({
  title,
  detail,
  tone = "success",
  onDismiss,
}: {
  title: string;
  detail?: string;
  tone?: "brand" | "success" | "warning" | "danger";
  onDismiss?: () => void;
}) {
  const accent =
    tone === "brand"
      ? "var(--kmo-signal)"
      : tone === "warning"
        ? "var(--kmo-warning)"
        : tone === "danger"
          ? "var(--kmo-danger)"
          : "var(--kmo-success)";

  return (
    <div
      role="status"
      style={{
        backgroundColor: "var(--kmo-elevated)",
        borderColor: "var(--kmo-line)",
        borderRadius: "var(--kmo-radius-md)",
        boxShadow: "var(--kmo-shadow-elevated)",
      }}
      className="kmo-panel-in flex items-start justify-between gap-3 border p-3.5"
    >
      <div className="flex min-w-0 items-start gap-2.5">
        <span
          style={{ backgroundColor: accent, borderRadius: "var(--kmo-radius-pill)" }}
          className="mt-1 h-2 w-2 shrink-0"
        />
        <div className="min-w-0">
          <div className="text-xs font-semibold text-[var(--kmo-ink)] sm:text-sm">{title}</div>
          {detail ? (
            <div
              style={{ fontFamily: "var(--kmo-font-mono)" }}
              className="mt-0.5 truncate text-xs text-[var(--kmo-ink-muted)]"
            >
              {detail}
            </div>
          ) : null}
        </div>
      </div>
      {onDismiss ? (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          style={{ borderRadius: "var(--kmo-radius-xs)" }}
          className="kmo-ctrl kmo-focus shrink-0 cursor-pointer p-1 text-[var(--kmo-ink-muted)] hover:bg-[var(--kmo-hover)]"
        >
          <X size={14} />
        </button>
      ) : null}
    </div>
  );
}

const SAMPLE_WORKER_SNIPPET = `export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const cached = await env.EDGE_KV.get(url.pathname, "json");
    if (cached) return Response.json(cached, { headers: { "x-edge-cache": "HIT" } });
    return fetch(request);
  },
};`;

export default function KumoPrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeTier, setActiveTier] = React.useState<"surface" | "elevated" | "recessed">(
    "surface"
  );
  const [activeTab, setActiveTab] = React.useState<"workers" | "r2" | "waf">("workers");
  const [routePattern, setRoutePattern] = React.useState("api.edgeloom.dev/v2/*");
  const [showError, setShowError] = React.useState(false);
  const [proxyOrange, setProxyOrange] = React.useState(true);
  const [showToast, setShowToast] = React.useState(true);
  const [motionKey, setMotionKey] = React.useState(0);
  const [motionActive, setMotionActive] = React.useState(true);

  const replayMotion = () => {
    setMotionActive(false);
    setMotionKey((k) => k + 1);
    window.setTimeout(() => setMotionActive(true), 40);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--kmo-bg)",
        color: "var(--kmo-ink)",
        fontFamily: "var(--kmo-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <header
        style={{
          backgroundColor: "var(--kmo-surface)",
          borderColor: "var(--kmo-hairline)",
        }}
        className="border-b px-4 py-4 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <EdgeLoomMark className="h-8 w-8" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1
                  style={{ fontFamily: "var(--kmo-font-display)" }}
                  className="text-base font-bold tracking-[-0.02em] sm:text-lg"
                >
                  {isZh ? "Cloudflare Kumo 组件原语库" : "Cloudflare Kumo Component Primitives"}
                </h1>
                <KmoBadge tone="brand" dot mono>
                  @edgeloom/kumo
                </KmoBadge>
              </div>
              <p className="mt-0.5 text-xs text-[var(--kmo-ink-muted)]">
                {isZh
                  ? "Base UI 键盘焦点规范、暖石/曜石表面阶梯、信号橙控件与等宽边缘遥测组件。"
                  : "Keyboard-first Base UI controls, warm-stone/obsidian surface tiers, signal-orange actions, and monospace telemetry."}
              </p>
            </div>
          </div>

          <KmoSegmented
            value={activeTier}
            onChange={setActiveTier}
            options={[
              { value: "surface", label: "surface" },
              { value: "elevated", label: "elevated" },
              { value: "recessed", label: "recessed" },
            ]}
          />
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-5 sm:px-6">
        {/* 1. Button Matrix & Surface Tier Inspector */}
        <KmoPanel
          tier={activeTier}
          header={
            <span className="inline-flex items-center gap-2">
              <Layers size={15} style={{ color: "var(--kmo-primary-ink)" }} />
              <span>
                {isZh
                  ? "1. 边缘控制按钮矩阵（5 变体 × 尺寸 / 加载 / 禁用）"
                  : "1. Edge Control Buttons (5 Variants × Sizes / Loading / Disabled)"}
              </span>
            </span>
          }
          extra={
            <KmoBadge tone="neutral" mono>
              tier: {activeTier}
            </KmoBadge>
          }
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <KmoButton variant="primary">{isZh ? "部署 Worker" : "Deploy Worker"}</KmoButton>
              <KmoButton variant="secondary">{isZh ? "刷新边缘缓存" : "Purge Cache"}</KmoButton>
              <KmoButton variant="outline">{isZh ? "检查 DNS 记录" : "Inspect DNS"}</KmoButton>
              <KmoButton variant="ghost">{isZh ? "复制 Ray ID" : "Copy Ray ID"}</KmoButton>
              <KmoButton variant="danger">{isZh ? "吊销 Token" : "Revoke Token"}</KmoButton>
              <KmoButton variant="primary" loading>
                {isZh ? "全球分发中" : "Propagating"}
              </KmoButton>
              <KmoButton variant="outline" disabled>
                {isZh ? "已锁定" : "Locked"}
              </KmoButton>
            </div>
            <div
              style={{ borderColor: "var(--kmo-hairline)" }}
              className="flex flex-wrap items-center justify-between gap-3 border-t pt-3.5"
            >
              <div className="flex flex-wrap items-center gap-2">
                <KmoButton variant="primary" size="sm">
                  {isZh ? "紧凑 sm" : "Compact sm"}
                </KmoButton>
                <KmoButton variant="outline" size="md">
                  {isZh ? "标准 md" : "Standard md"}
                </KmoButton>
                <KmoButton variant="primary" size="lg">
                  {isZh ? "发布生产版 lg" : "Publish Production lg"}
                </KmoButton>
              </div>
              <KmoButton variant="secondary" size="sm" onClick={() => setShowToast(true)}>
                {isZh ? "触发部署通知" : "Trigger Deploy Toast"}
              </KmoButton>
            </div>
          </div>
        </KmoPanel>

        {/* 2. Domain Badges, Banners & Validated Inputs */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <KmoPanel
            className="lg:col-span-6"
            header={
              isZh ? "2. 产品域遥测徽章、横幅与通知" : "2. Domain Telemetry Badges, Banners & Toast"
            }
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <KmoBadge tone="brand" dot pulse mono>
                  WORKERS · NRT
                </KmoBadge>
                <KmoBadge tone="success" dot mono>
                  200 OK · 0.9ms
                </KmoBadge>
                <KmoBadge tone="info" mono>
                  R2 · ZERO EGRESS
                </KmoBadge>
                <KmoBadge tone="ai" dot mono>
                  WORKERS AI · GPU
                </KmoBadge>
                <KmoBadge tone="warning" mono>
                  CHALLENGE · 429
                </KmoBadge>
                <KmoBadge tone="danger" mono>
                  WAF BLOCK · 403
                </KmoBadge>
                <KmoBadge tone="neutral" mono>
                  DNS ONLY
                </KmoBadge>
              </div>

              <div className="space-y-2.5">
                <KmoBanner
                  tone="brand"
                  title={
                    isZh
                      ? "Anycast 边缘路由已生效（330 个全球节点）"
                      : "Anycast edge routing live across 330 PoPs"
                  }
                  description={
                    isZh
                      ? "新版本 rev-94c9a0 已通过全球边缘同步校验，支持毫秒级回滚。"
                      : "Deployment rev-94c9a0 verified globally with instant single-click rollback."
                  }
                />
                <KmoBanner
                  tone="ai"
                  title={
                    isZh
                      ? "AI Gateway 缓存与速率限制已绑定"
                      : "AI Gateway caching & rate-limits active"
                  }
                  description={
                    isZh
                      ? "重复推理请求将直接命中边缘语义缓存，降低上游 Token 延迟。"
                      : "Identical inference prompts resolve directly from regional semantic cache."
                  }
                />
                {showToast ? (
                  <KmoToast
                    tone="success"
                    title={
                      isZh ? "Worker 部署完成 · edgeloom.dev" : "Worker deployed · edgeloom.dev"
                    }
                    detail="wrangler deploy · 330 PoPs synced in 1.8s"
                    onDismiss={() => setShowToast(false)}
                  />
                ) : null}
              </div>
            </div>
          </KmoPanel>

          <KmoPanel
            className="lg:col-span-6"
            header={
              <span className="inline-flex items-center gap-2">
                <Sliders size={15} style={{ color: "var(--kmo-primary-ink)" }} />
                <span>
                  {isZh
                    ? "3. 路由模式校验、代理开关与骨架屏"
                    : "3. Route Validation, Proxy Switch & Skeleton"}
                </span>
              </span>
            }
            extra={
              <KmoButton variant="outline" size="sm" onClick={() => setShowError((v) => !v)}>
                {showError
                  ? isZh
                    ? "恢复有效态"
                    : "Clear Error"
                  : isZh
                    ? "模拟语法错误"
                    : "Simulate Error"}
              </KmoButton>
            }
          >
            <div className="space-y-4">
              <KmoInput
                id="kmo-lab-route"
                mono
                label={isZh ? "Worker 边缘路由模式 (Route Glob)" : "Worker Route Pattern"}
                hint={
                  isZh
                    ? "必须包含有效主机名与路径通配符（例如 api.edgeloom.dev/v2/*）"
                    : "Must include hostname and path glob (e.g. api.edgeloom.dev/v2/*)"
                }
                value={routePattern}
                onChange={setRoutePattern}
                error={
                  showError
                    ? isZh
                      ? "路由模式包含未转义查询参数，请移除 ? 后的字符。"
                      : "Route glob cannot contain query string segments (?...)."
                    : undefined
                }
              />

              <KmoSwitch
                checked={proxyOrange}
                onChange={setProxyOrange}
                label={isZh ? "启用边缘橙云代理（Proxied）" : "Enable Orange-Cloud Edge Proxy"}
                description={
                  isZh
                    ? "开启后自动接入全球 WAF 清洗、DDoS 缓解与 Workers 边缘拦截。"
                    : "Routes traffic through global WAF scrubbing, DDoS mitigation, and Workers."
                }
              />

              <div
                style={{ borderColor: "var(--kmo-hairline)" }}
                className="space-y-2 border-t pt-3.5"
              >
                <div className="flex items-center justify-between text-xs text-[var(--kmo-ink-muted)]">
                  <span>{isZh ? "边缘日志流骨架" : "Edge Trace Skeleton"}</span>
                  <span className="inline-flex items-center gap-1.5 text-[var(--kmo-primary-ink)]">
                    <KmoSpinner size={11} />
                    <span style={{ fontFamily: "var(--kmo-font-mono)" }}>tailing...</span>
                  </span>
                </div>
                <div className="grid grid-cols-12 gap-2">
                  <KmoSkeleton className="col-span-3 h-3.5" />
                  <KmoSkeleton className="col-span-6 h-3.5" />
                  <KmoSkeleton className="col-span-3 h-3.5" />
                </div>
                <div className="grid grid-cols-12 gap-2">
                  <KmoSkeleton className="col-span-4 h-3.5" />
                  <KmoSkeleton className="col-span-5 h-3.5" />
                  <KmoSkeleton className="col-span-3 h-3.5" />
                </div>
              </div>
            </div>
          </KmoPanel>
        </div>

        {/* 4. Tabs, Quota Meters & Wrangler Code Block */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <KmoPanel
            className="lg:col-span-7"
            header={
              isZh
                ? "4. 代码容器、选项卡与等宽指标"
                : "4. Code Surface, Underline Tabs & Key-Values"
            }
          >
            <div className="space-y-4">
              <KmoTabs
                value={activeTab}
                onChange={setActiveTab}
                items={[
                  { id: "workers", label: "Workers", count: 14 },
                  { id: "r2", label: "R2 Buckets", count: 6 },
                  { id: "waf", label: "WAF Rules", count: 19 },
                ]}
              />
              {activeTab === "workers" ? (
                <KmoCodeBlock
                  title="src/edge-router.ts"
                  language="typescript"
                  code={SAMPLE_WORKER_SNIPPET}
                  copyLabel={isZh ? "复制" : "Copy"}
                  copiedLabel={isZh ? "已复制" : "Copied"}
                />
              ) : activeTab === "r2" ? (
                <div className="space-y-1">
                  <KmoKeyValue label="Bucket" value="media-prod-assets" />
                  <KmoKeyValue label="Storage Class" value="Standard · Multi-Region" />
                  <KmoKeyValue label="Egress Fee" value="$0.00 / TB" />
                  <KmoKeyValue label="Public Custom Domain" value="cdn.edgeloom.dev" />
                </div>
              ) : (
                <div className="space-y-1">
                  <KmoKeyValue label="Managed Ruleset" value="OWASP Core + Bot Fight" />
                  <KmoKeyValue label="Expression" value='(http.request.uri contains "../")' />
                  <KmoKeyValue label="Action" value="BLOCK 403" />
                  <KmoKeyValue label="Edge Eval Overhead" value="0.24 ms" />
                </div>
              )}
            </div>
          </KmoPanel>

          <KmoPanel
            className="lg:col-span-5"
            header={isZh ? "5. 配额仪表与 100ms 边缘动效" : "5. Quota Meters & 100ms Edge Motion"}
            extra={
              <KmoButton variant="outline" size="sm" onClick={replayMotion}>
                {motionActive ? <RotateCcw size={12} /> : <Play size={12} />}
                <span>{isZh ? "重放" : "Replay"}</span>
              </KmoButton>
            }
          >
            <div className="space-y-4">
              <KmoMeter
                label={isZh ? "Workers CPU 预算 (月度)" : "Workers CPU Budget (Monthly)"}
                valueText="68.4M / 100M ms"
                percent={68}
                tone="brand"
              />
              <KmoMeter
                label={isZh ? "R2 对象存储容量" : "R2 Object Storage"}
                valueText="4.2 TB / 10 TB"
                percent={42}
                tone="info"
              />
              <KmoMeter
                label={isZh ? "边缘缓存命中率" : "Edge Cache Hit Ratio"}
                valueText="97.4%"
                percent={97}
                tone="success"
              />

              <div
                style={{ borderColor: "var(--kmo-hairline)" }}
                className="space-y-2.5 border-t pt-3.5"
              >
                {[
                  {
                    label: isZh ? "细线与开关反馈 · 100ms" : "Hairline & switch · 100ms",
                    ms: 100,
                  },
                  {
                    label: isZh ? "追踪抽屉展开 · 160ms" : "Inspector reveal · 160ms",
                    ms: 160,
                  },
                ].map((track) => (
                  <div key={`${track.ms}-${motionKey}`} className="space-y-1">
                    <div className="flex items-center justify-between text-xs text-[var(--kmo-ink-secondary)]">
                      <span>{track.label}</span>
                      <span
                        style={{ fontFamily: "var(--kmo-font-mono)" }}
                        className="kmo-tabular text-[var(--kmo-ink-muted)]"
                      >
                        {track.ms}ms
                      </span>
                    </div>
                    <div
                      style={{
                        backgroundColor: "var(--kmo-recessed)",
                        borderRadius: "var(--kmo-radius-pill)",
                      }}
                      className="h-1.5 w-full overflow-hidden"
                    >
                      <div
                        style={{
                          backgroundColor: "var(--kmo-signal)",
                          borderRadius: "var(--kmo-radius-pill)",
                          width: motionActive ? "100%" : "8%",
                          transition: `width ${track.ms * 2}ms var(--kmo-ease-edge)`,
                        }}
                        className="h-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </KmoPanel>
        </div>
      </main>
    </div>
  );
}
