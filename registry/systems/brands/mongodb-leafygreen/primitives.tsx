import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Database,
  Info,
  Layers,
  Play,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import * as React from "react";

/**
 * Geometric Atlas document-brace & botanical prism emblem.
 */
export function AtlasDocumentMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect
        width="28"
        height="28"
        rx="6"
        fill="var(--lfg-surface-green)"
        stroke="var(--lfg-spring-ink)"
        strokeOpacity="0.4"
        strokeWidth="1.2"
      />
      <path
        d="M9.8 7.5C8.4 7.5 7.8 8.3 7.8 9.6V11.8C7.8 12.9 7.1 14 6 14C7.1 14 7.8 15.1 7.8 16.2V18.4C7.8 19.7 8.4 20.5 9.8 20.5"
        stroke="var(--lfg-spring-ink)"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M18.2 7.5C19.6 7.5 20.2 8.3 20.2 9.6V11.8C20.2 12.9 20.9 14 22 14C20.9 14 20.2 15.1 20.2 16.2V18.4C20.2 19.7 19.6 20.5 18.2 20.5"
        stroke="var(--lfg-spring-ink)"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <polygon points="14,9.6 17.4,14 14,18.4 10.6,14" fill="var(--lfg-spring)" />
    </svg>
  );
}

export const CanopyBracketMark = AtlasDocumentMark;

export type LfgIconSize = "xs" | "sm" | "md" | "lg";

const LFG_ICON_SPECS: Record<LfgIconSize, { px: number; stroke: number }> = {
  xs: { px: 12, stroke: 1.85 },
  sm: { px: 14, stroke: 1.7 },
  md: { px: 16, stroke: 1.7 },
  lg: { px: 20, stroke: 1.6 },
};

export function LfgIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: LfgIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = LFG_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function LfgSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`lfg-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function LfgSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      style={{ borderRadius: "var(--lfg-radius-sm)" }}
      className={`lfg-skeleton ${className}`}
    />
  );
}

export interface LfgButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "spring" | "forest" | "default" | "secondary" | "danger" | "ghost";
  size?: "xs" | "sm" | "md" | "lg";
  loading?: boolean;
}

export function LfgButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  style,
  children,
  ...props
}: LfgButtonProps) {
  const sizeClass =
    size === "xs"
      ? "h-7 px-2.5 text-[11px] gap-1"
      : size === "sm"
        ? "h-8 px-3 text-xs gap-1.5"
        : size === "lg"
          ? "h-10 px-5 text-sm gap-2"
          : "h-9 px-4 text-xs gap-1.5";

  const variantStyles: Record<NonNullable<LfgButtonProps["variant"]>, React.CSSProperties> = {
    primary: {
      backgroundColor: "var(--lfg-primary)",
      color: "var(--lfg-ink-on-primary)",
      border: "1px solid transparent",
    },
    spring: {
      backgroundColor: "var(--lfg-spring)",
      color: "var(--lfg-ink-on-spring)",
      border: "1px solid transparent",
    },
    forest: {
      backgroundColor: "var(--lfg-forest)",
      color: "var(--lfg-ink-on-forest)",
      border: "1px solid transparent",
    },
    default: {
      backgroundColor: "var(--lfg-surface-elevated)",
      color: "var(--lfg-ink)",
      border: "1px solid var(--lfg-border-strong)",
    },
    secondary: {
      backgroundColor: "var(--lfg-surface-elevated)",
      color: "var(--lfg-ink)",
      border: "1px solid var(--lfg-border-strong)",
    },
    danger: {
      backgroundColor: "var(--lfg-error)",
      color: "var(--lfg-ink-on-error)",
      border: "1px solid transparent",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--lfg-spring-ink)",
      border: "1px solid transparent",
    },
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{
        borderRadius: "var(--lfg-radius-sm)",
        ...variantStyles[variant],
        ...style,
      }}
      className={`lfg-btn-motion lfg-focus-ring inline-flex shrink-0 cursor-pointer items-center justify-center font-semibold whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-45 ${sizeClass} ${className}`}
      {...props}
    >
      {loading ? <LfgSpinner size={size === "lg" ? 14 : 12} /> : null}
      {children}
    </button>
  );
}

export type LfgBadgeTone = "spring" | "forest" | "blue" | "warn" | "error" | "purple" | "neutral";

export function LfgBadge({
  tone = "neutral",
  dot = false,
  pulse = false,
  interactive = false,
  selected = false,
  onClick,
  children,
  className = "",
}: {
  tone?: LfgBadgeTone;
  dot?: boolean;
  pulse?: boolean;
  interactive?: boolean;
  selected?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  const styles: Record<LfgBadgeTone, { bg: string; fg: string; dotColor: string; border: string }> =
    {
      spring: {
        bg: "var(--lfg-spring-soft)",
        fg: "var(--lfg-spring-ink)",
        dotColor: "var(--lfg-spring)",
        border: "var(--lfg-spring-ink)",
      },
      forest: {
        bg: "var(--lfg-forest)",
        fg: "var(--lfg-ink-on-forest)",
        dotColor: "var(--lfg-spring)",
        border: "var(--lfg-forest)",
      },
      blue: {
        bg: "var(--lfg-blue-soft)",
        fg: "var(--lfg-blue-ink)",
        dotColor: "var(--lfg-blue)",
        border: "var(--lfg-blue-soft)",
      },
      warn: {
        bg: "var(--lfg-warn-soft)",
        fg: "var(--lfg-warn-ink)",
        dotColor: "var(--lfg-warn)",
        border: "var(--lfg-warn-soft)",
      },
      error: {
        bg: "var(--lfg-error-soft)",
        fg: "var(--lfg-error-ink)",
        dotColor: "var(--lfg-error)",
        border: "var(--lfg-error-soft)",
      },
      purple: {
        bg: "var(--lfg-purple-soft)",
        fg: "var(--lfg-purple-ink)",
        dotColor: "var(--lfg-purple)",
        border: "var(--lfg-purple-soft)",
      },
      neutral: {
        bg: "var(--lfg-surface-elevated)",
        fg: "var(--lfg-ink-secondary)",
        dotColor: "var(--lfg-ink-muted)",
        border: "var(--lfg-border)",
      },
    };

  const t = styles[tone];
  const baseStyle: React.CSSProperties = {
    backgroundColor: t.bg,
    color: t.fg,
    borderColor: selected ? t.fg : tone === "spring" ? "var(--lfg-border)" : t.border,
    borderRadius: "var(--lfg-radius-sm)",
    fontFamily: "var(--lfg-font-mono)",
  };

  const dotEl = dot ? (
    <span
      style={{ backgroundColor: t.dotColor, borderRadius: "var(--lfg-radius-pill)" }}
      className={`h-1.5 w-1.5 shrink-0 ${pulse ? "lfg-pulse-node" : ""}`}
    />
  ) : null;

  if (interactive) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={selected}
        style={baseStyle}
        className={`lfg-btn-motion lfg-focus-ring lfg-tabular inline-flex shrink-0 cursor-pointer items-center gap-1.5 border px-2 py-0.5 text-[11px] font-semibold ${className}`}
      >
        {dotEl}
        {children}
      </button>
    );
  }

  return (
    <span
      style={baseStyle}
      className={`lfg-tabular inline-flex shrink-0 items-center gap-1.5 border px-2 py-0.5 text-[11px] font-semibold ${className}`}
    >
      {dotEl}
      {children}
    </span>
  );
}

export function LfgCard({
  title,
  serifTitle = false,
  subtitle,
  right,
  elevated = false,
  className = "",
  bodyClassName = "p-4",
  children,
}: {
  title?: string;
  serifTitle?: boolean;
  subtitle?: string;
  right?: React.ReactNode;
  elevated?: boolean;
  className?: string;
  bodyClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      style={{
        backgroundColor: "var(--lfg-surface)",
        borderColor: "var(--lfg-border)",
        borderRadius: "var(--lfg-radius-md)",
        boxShadow: elevated ? "var(--lfg-shadow-elevated)" : "var(--lfg-shadow-card)",
      }}
      className={`lfg-panel-in min-w-0 border ${className}`}
    >
      {title || right ? (
        <div
          style={{ borderColor: "var(--lfg-divider)" }}
          className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3"
        >
          <div className="min-w-0">
            {title ? (
              <h3
                className={`truncate font-semibold ${serifTitle ? "lfg-serif text-base tracking-[-0.015em]" : "text-sm"}`}
              >
                {title}
              </h3>
            ) : null}
            {subtitle ? (
              <p style={{ color: "var(--lfg-ink-muted)" }} className="truncate text-xs">
                {subtitle}
              </p>
            ) : null}
          </div>
          {right ? <div className="flex shrink-0 items-center gap-1.5">{right}</div> : null}
        </div>
      ) : null}
      <div className={bodyClassName}>{children}</div>
    </section>
  );
}

export type LfgBannerTone = "spring" | "blue" | "warn" | "error";

export function LfgBanner({
  tone = "spring",
  title,
  action,
  onDismiss,
  children,
  className = "",
}: {
  tone?: LfgBannerTone;
  title: string;
  action?: React.ReactNode;
  onDismiss?: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  const map: Record<
    LfgBannerTone,
    {
      bg: string;
      border: string;
      fg: string;
      Icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
    }
  > = {
    spring: {
      bg: "var(--lfg-surface-green)",
      border: "var(--lfg-spring)",
      fg: "var(--lfg-spring-ink)",
      Icon: CheckCircle2,
    },
    blue: {
      bg: "var(--lfg-blue-soft)",
      border: "var(--lfg-blue)",
      fg: "var(--lfg-blue-ink)",
      Icon: Info,
    },
    warn: {
      bg: "var(--lfg-warn-soft)",
      border: "var(--lfg-warn)",
      fg: "var(--lfg-warn-ink)",
      Icon: AlertTriangle,
    },
    error: {
      bg: "var(--lfg-error-soft)",
      border: "var(--lfg-error)",
      fg: "var(--lfg-error-ink)",
      Icon: ShieldAlert,
    },
  };
  const cfg = map[tone];
  return (
    <div
      style={{
        backgroundColor: cfg.bg,
        borderColor: cfg.border,
        borderRadius: "var(--lfg-radius-sm)",
      }}
      className={`flex items-start justify-between gap-2.5 border-l-[3px] px-3.5 py-2.5 ${className}`}
    >
      <div className="flex min-w-0 items-start gap-2.5">
        <span style={{ color: cfg.fg }} className="mt-0.5 shrink-0">
          <LfgIcon icon={cfg.Icon} size="md" />
        </span>
        <div className="min-w-0 space-y-0.5">
          <div style={{ color: cfg.fg }} className="text-xs font-semibold">
            {title}
          </div>
          <div style={{ color: "var(--lfg-ink-secondary)" }} className="text-xs leading-relaxed">
            {children}
          </div>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-1.5">
        {action}
        {onDismiss ? (
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss banner"
            style={{ color: "var(--lfg-ink-muted)" }}
            className="lfg-focus-ring cursor-pointer rounded p-1 hover:opacity-80"
          >
            <LfgIcon icon={X} size="xs" />
          </button>
        ) : null}
      </div>
    </div>
  );
}

export const LfgCallout = LfgBanner;

export function LfgCodeBlock({
  code,
  language = "BSON",
  filename,
  showLineNumbers = false,
  className = "",
}: {
  code: string;
  language?: string;
  filename?: string;
  showLineNumbers?: boolean;
  className?: string;
}) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };

  const lines = code.split("\n");

  return (
    <div
      style={{
        backgroundColor: "var(--lfg-surface-code)",
        borderColor: "var(--lfg-border)",
        borderRadius: "var(--lfg-radius-sm)",
      }}
      className={`overflow-hidden border ${className}`}
    >
      <div
        style={{
          backgroundColor: "var(--lfg-surface-elevated)",
          borderColor: "var(--lfg-divider)",
        }}
        className="flex items-center justify-between gap-2 border-b px-3 py-1.5"
      >
        <div className="flex min-w-0 items-center gap-2">
          <span
            style={{
              color: "var(--lfg-spring-ink)",
              fontFamily: "var(--lfg-font-mono)",
            }}
            className="text-[10px] font-semibold tracking-wider uppercase"
          >
            {language}
          </span>
          {filename ? (
            <span
              style={{ color: "var(--lfg-ink-muted)", fontFamily: "var(--lfg-font-mono)" }}
              className="truncate text-[11px]"
            >
              {filename}
            </span>
          ) : null}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          style={{
            color: copied ? "var(--lfg-spring-ink)" : "var(--lfg-ink-secondary)",
            fontFamily: "var(--lfg-font-mono)",
          }}
          className="lfg-btn-motion lfg-focus-ring inline-flex cursor-pointer items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-semibold"
        >
          <LfgIcon icon={copied ? Check : Copy} size="xs" />
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <div className="overflow-x-auto p-3">
        <pre
          style={{ fontFamily: "var(--lfg-font-mono)", color: "var(--lfg-ink)" }}
          className="text-xs leading-relaxed"
        >
          {showLineNumbers
            ? lines.map((line, i) => (
                <div key={i} className="flex gap-3">
                  <span
                    style={{ color: "var(--lfg-ink-muted)" }}
                    className="lfg-tabular w-5 shrink-0 text-right select-none"
                  >
                    {i + 1}
                  </span>
                  <span>{line}</span>
                </div>
              ))
            : code}
        </pre>
      </div>
    </div>
  );
}

export interface LfgFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  helperText?: string;
  error?: string | null;
  mono?: boolean;
  valid?: boolean;
}

export function LfgField({
  label,
  helperText,
  error,
  mono = false,
  valid = false,
  id,
  className = "",
  ...props
}: LfgFieldProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errId = `${inputId}-err`;

  return (
    <div className="min-w-0 space-y-1">
      <label htmlFor={inputId} className="block text-xs font-semibold">
        {label}
      </label>
      <div
        style={{
          backgroundColor: "var(--lfg-surface-code)",
          borderColor: error
            ? "var(--lfg-border-error)"
            : valid
              ? "var(--lfg-spring-ink)"
              : "var(--lfg-border-strong)",
          borderRadius: "var(--lfg-radius-sm)",
        }}
        className={`lfg-input-shell flex h-9 items-center gap-2 border px-3 ${
          error ? "lfg-input-error" : ""
        }`}
      >
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errId : undefined}
          style={{
            color: "var(--lfg-ink)",
            fontFamily: mono ? "var(--lfg-font-mono)" : "var(--lfg-font-sans)",
          }}
          className={`w-full min-w-0 bg-transparent text-xs outline-none placeholder:opacity-60 ${className}`}
          {...props}
        />
        {valid && !error ? (
          <span style={{ color: "var(--lfg-spring-ink)" }} className="shrink-0">
            <LfgIcon icon={CheckCircle2} size="sm" />
          </span>
        ) : null}
      </div>
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--lfg-error-ink)" }}
          className="text-[11px] font-medium"
        >
          {error}
        </p>
      ) : helperText ? (
        <p style={{ color: "var(--lfg-ink-muted)" }} className="text-[11px]">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}

export function LfgSegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel = "Segmented control",
  className = "",
}: {
  options: ReadonlyArray<{ value: T; label: string }>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel?: string;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      style={{
        backgroundColor: "var(--lfg-surface-code)",
        borderColor: "var(--lfg-border)",
        borderRadius: "var(--lfg-radius-sm)",
      }}
      className={`inline-flex flex-wrap items-center gap-0.5 border p-0.5 ${className}`}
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
              backgroundColor: active ? "var(--lfg-surface)" : "transparent",
              color: active ? "var(--lfg-ink)" : "var(--lfg-ink-secondary)",
              borderColor: active ? "var(--lfg-border-strong)" : "transparent",
              borderRadius: "var(--lfg-radius-sm)",
              boxShadow: active ? "var(--lfg-shadow-card)" : "none",
            }}
            className="lfg-btn-motion lfg-focus-ring cursor-pointer border px-2.5 py-1 text-xs font-semibold whitespace-nowrap"
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export function LfgTabs<T extends string>({
  tabs,
  activeId,
  onChange,
  className = "",
}: {
  tabs: ReadonlyArray<{ id: T; label: string; count?: number }>;
  activeId: T;
  onChange: (next: T) => void;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      style={{ borderColor: "var(--lfg-divider)" }}
      className={`flex flex-wrap items-center gap-1 border-b ${className}`}
    >
      {tabs.map((tab) => {
        const active = tab.id === activeId;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            style={{
              color: active ? "var(--lfg-spring-ink)" : "var(--lfg-ink-secondary)",
              borderBottomColor: active ? "var(--lfg-spring-ink)" : "transparent",
            }}
            className="lfg-btn-motion lfg-focus-ring -mb-px inline-flex cursor-pointer items-center gap-1.5 border-b-2 px-3 py-2 text-xs font-semibold whitespace-nowrap"
          >
            <span>{tab.label}</span>
            {tab.count !== undefined ? (
              <span
                style={{
                  backgroundColor: active
                    ? "var(--lfg-surface-green)"
                    : "var(--lfg-surface-elevated)",
                  color: active ? "var(--lfg-spring-ink)" : "var(--lfg-ink-muted)",
                  borderRadius: "var(--lfg-radius-pill)",
                  fontFamily: "var(--lfg-font-mono)",
                }}
                className="lfg-tabular px-1.5 py-0.2 text-[10px] font-semibold"
              >
                {tab.count}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

export function LfgToggle({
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
    <button
      type="button"
      role="switch"
      disabled={disabled}
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="lfg-focus-ring flex w-full cursor-pointer items-center justify-between gap-3 rounded-[6px] px-1 py-1 text-left disabled:cursor-not-allowed disabled:opacity-45"
    >
      <div className="min-w-0">
        {label ? <div className="text-xs font-semibold">{label}</div> : null}
        {description ? (
          <div style={{ color: "var(--lfg-ink-muted)" }} className="text-[11px]">
            {description}
          </div>
        ) : null}
      </div>
      <span
        style={{
          backgroundColor: checked ? "var(--lfg-forest)" : "var(--lfg-surface-elevated)",
          borderColor: checked ? "var(--lfg-spring)" : "var(--lfg-border-strong)",
          borderRadius: "var(--lfg-radius-pill)",
        }}
        className="lfg-btn-motion relative inline-flex h-5 w-9 shrink-0 items-center border p-0.5"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--lfg-spring)" : "var(--lfg-ink-secondary)",
            borderRadius: "var(--lfg-radius-pill)",
            transform: checked ? "translateX(16px)" : "translateX(0)",
          }}
          className="lfg-btn-motion h-3.5 w-3.5"
        />
      </span>
    </button>
  );
}

type CodeLang = "node" | "mongosh" | "python";

const CODE_EXAMPLES: Record<CodeLang, { lang: string; filename: string; code: string }> = {
  node: {
    lang: "TypeScript",
    filename: "vectorSearch.ts",
    code: `const results = await db.collection("catalog.products").aggregate([
  {
    $vectorSearch: {
      index: "product_embedding_hnsw",
      path: "embedding",
      queryVector,
      numCandidates: 150,
      limit: 8
    }
  },
  { $project: { sku: 1, title: 1, score: { $meta: "vectorSearchScore" } } }
]).toArray();`,
  },
  mongosh: {
    lang: "mongosh",
    filename: "atlas-explain.js",
    code: `db.orders_live.find({
  tenantId: "org_eu_42",
  status: "CAPTURED"
}).sort({ createdAt: -1 }).explain("executionStats");`,
  },
  python: {
    lang: "Python",
    filename: "ingest_pipeline.py",
    code: `pipeline = [
    {"$match": {"region": "eu-central-1", "tier": "M40"}},
    {"$group": {"_id": "$collection", "avgMs": {"$avg": "$latencyMs"}}},
    {"$sort": {"avgMs": -1}},
]
cursor = client["telemetry"]["query_metrics"].aggregate(pipeline)`,
  },
};

const LEAFYGREEN_SWATCHES = [
  { name: "MongoDB Black", hex: "#001E2B", fg: "#F9FBFA" },
  { name: "Spring Green", hex: "#00ED64", fg: "#001E2B" },
  { name: "Forest Green", hex: "#00684A", fg: "#FFFFFF" },
  { name: "Soft Green", hex: "#E3FCF7", fg: "#001E2B" },
  { name: "Gray Dark 4", hex: "#112733", fg: "#F9FBFA" },
  { name: "Elevated Card", hex: "#1C2D38", fg: "#F9FBFA" },
  { name: "LeafyGreen Blue", hex: "#016BF8", fg: "#FFFFFF" },
];

export default function MongoDbLeafyGreenPrimitives({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeTab, setActiveTab] = React.useState<"all" | "actions" | "inputs" | "type">("all");
  const [running, setRunning] = React.useState(false);
  const [codeLang, setCodeLang] = React.useState<CodeLang>("node");
  const [deployMode, setDeployMode] = React.useState<"dedicated" | "serverless" | "flex">(
    "dedicated"
  );
  const [collectionName, setCollectionName] = React.useState("catalog.embeddings_v3");
  const [collErr, setCollErr] = React.useState<string | null>(null);
  const [aliasName, setAliasName] = React.useState("atlas-prod-eu01");
  const [vectorIndex, setVectorIndex] = React.useState(true);
  const [autoScaling, setAutoScaling] = React.useState(true);
  const [showSkeleton, setShowSkeleton] = React.useState(false);
  const [showInfoBanner, setShowInfoBanner] = React.useState(true);
  const [activeOps, setActiveOps] = React.useState<string[]>(["$vectorSearch", "$match"]);

  const toggleOp = (op: string) => {
    setActiveOps((prev) => (prev.includes(op) ? prev.filter((x) => x !== op) : [...prev, op]));
  };

  const handleCollectionChange = (val: string) => {
    setCollectionName(val);
    if (!/^[a-z0-9_]+\.[a-z0-9_]+$/i.test(val.trim())) {
      setCollErr(
        isZh
          ? "集合命名空间必须遵循 database.collection 格式。"
          : "Collection namespace must match database.collection format."
      );
    } else {
      setCollErr(null);
    }
  };

  const showSection = (group: "actions" | "inputs" | "type") =>
    activeTab === "all" || activeTab === group;

  const snippet = CODE_EXAMPLES[codeLang];

  return (
    <div
      style={{
        backgroundColor: "var(--lfg-bg)",
        color: "var(--lfg-ink)",
        fontFamily: "var(--lfg-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top LeafyGreen Design Lab Header */}
      <header
        style={{
          backgroundColor: "var(--lfg-surface)",
          borderColor: "var(--lfg-border)",
        }}
        className="border-b px-4 py-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex min-w-0 items-center gap-3">
            <AtlasDocumentMark className="h-9 w-9" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="lfg-serif text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
                  {isZh ? "LeafyGreen 组件原语实验室" : "LeafyGreen Component Primitives"}
                </h1>
                <LfgBadge tone="spring" dot pulse>
                  v14 · Tokens
                </LfgBadge>
              </div>
              <p style={{ color: "var(--lfg-ink-muted)" }} className="mt-0.5 text-xs">
                {isZh
                  ? "MongoDB Black #001E2B · Spring Green #00ED64 · Forest Green #00684A · Source Serif 4 + Plus Jakarta Sans + Source Code Pro"
                  : "MongoDB Black #001E2B · Spring Green #00ED64 · Forest Green #00684A · Three-tier serif, geometric sans & Source Code Pro"}
              </p>
            </div>
          </div>

          <LfgTabs
            activeId={activeTab}
            onChange={setActiveTab}
            tabs={[
              { id: "all", label: isZh ? "全部组件" : "All", count: 8 },
              { id: "actions", label: isZh ? "按钮与提示" : "Actions", count: 3 },
              { id: "inputs", label: isZh ? "表单与控制" : "Controls", count: 3 },
              { id: "type", label: isZh ? "排印与代码" : "Type & Code", count: 2 },
            ]}
          />
        </div>
      </header>

      <div className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6 lg:px-8">
        {/* Swatch Strip */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
          {LEAFYGREEN_SWATCHES.map((sw) => (
            <div
              key={sw.hex}
              style={{
                backgroundColor: sw.hex,
                color: sw.fg,
                borderColor: "var(--lfg-border)",
                borderRadius: "var(--lfg-radius-sm)",
              }}
              className="flex flex-col justify-between border px-3 py-2.5"
            >
              <span className="truncate text-[11px] font-semibold">{sw.name}</span>
              <span className="lfg-mono mt-1 text-[10px] opacity-85">{sw.hex}</span>
            </div>
          ))}
        </div>

        {/* Section 1: Buttons, Badges & Banners */}
        {showSection("actions") ? (
          <div className="grid gap-5 lg:grid-cols-12">
            <LfgCard
              title={isZh ? "按钮变体与状态" : "Buttons & Interactive States"}
              subtitle={
                isZh
                  ? "Primary 按钮随明暗极性自动切换 Forest Green / Spring Green"
                  : "Polarity-aware Primary CTA alongside Forest, Spring, Default, and Danger variants"
              }
              serifTitle
              right={<LfgBadge tone="spring">6px Radius</LfgBadge>}
              className="lg:col-span-7"
              bodyClassName="space-y-4 p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-center gap-2">
                <LfgButton
                  variant="primary"
                  loading={running}
                  onClick={() => {
                    setRunning(true);
                    window.setTimeout(() => setRunning(false), 550);
                  }}
                >
                  {!running ? <LfgIcon icon={Play} size="sm" /> : null}
                  {isZh ? "运行查询" : "Run Query"}
                </LfgButton>
                <LfgButton variant="forest">
                  <LfgIcon icon={Database} size="sm" />
                  {isZh ? "创建集群" : "Create Cluster"}
                </LfgButton>
                <LfgButton variant="spring">
                  <LfgIcon icon={Sparkles} size="sm" />
                  {isZh ? "部署向量索引" : "Deploy Index"}
                </LfgButton>
                <LfgButton variant="default">
                  <LfgIcon icon={Layers} size="sm" />
                  {isZh ? "执行计划" : "Explain Plan"}
                </LfgButton>
                <LfgButton variant="danger">{isZh ? "删除集合" : "Drop Collection"}</LfgButton>
                <LfgButton variant="ghost" disabled>
                  {isZh ? "只读角色" : "Read-Only"}
                </LfgButton>
              </div>

              <div
                style={{ borderColor: "var(--lfg-divider)" }}
                className="space-y-2.5 border-t pt-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span style={{ color: "var(--lfg-ink-muted)" }} className="text-xs font-medium">
                    {isZh ? "语义状态徽章与可点击操作符标签" : "Status Badges & Operator Chips"}
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <LfgBadge tone="spring" dot pulse>
                      PRIMARY
                    </LfgBadge>
                    <LfgBadge tone="forest">ATLAS M40</LfgBadge>
                    <LfgBadge tone="blue">IXSCAN</LfgBadge>
                    <LfgBadge tone="purple">HNSW</LfgBadge>
                    <LfgBadge tone="warn">COLLSCAN</LfgBadge>
                    <LfgBadge tone="error">LOCKED</LfgBadge>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      { op: "$vectorSearch", tone: "purple" },
                      { op: "$match", tone: "spring" },
                      { op: "$lookup", tone: "blue" },
                      { op: "$project", tone: "warn" },
                      { op: "$limit", tone: "neutral" },
                    ] as const
                  ).map((item) => (
                    <LfgBadge
                      key={item.op}
                      tone={item.tone}
                      interactive
                      selected={activeOps.includes(item.op)}
                      onClick={() => toggleOp(item.op)}
                    >
                      {item.op}
                    </LfgBadge>
                  ))}
                </div>
              </div>
            </LfgCard>

            <LfgCard
              title={isZh ? "Banner 与 Callout 提示" : "Banners & Callouts"}
              serifTitle
              right={
                !showInfoBanner ? (
                  <LfgButton variant="ghost" size="xs" onClick={() => setShowInfoBanner(true)}>
                    <LfgIcon icon={RefreshCw} size="xs" />
                    {isZh ? "恢复提示" : "Restore"}
                  </LfgButton>
                ) : null
              }
              className="lg:col-span-5"
              bodyClassName="space-y-2.5 p-4"
            >
              <LfgBanner tone="spring" title={isZh ? "副本集同步健康" : "Replica Set Healthy"}>
                {isZh
                  ? "3 节点跨云副本集 Oplog 延迟 9ms，WiredTiger 缓存命中率 99.4%。"
                  : "3-node multi-cloud replica set lag at 9ms with 99.4% WiredTiger cache hits."}
              </LfgBanner>
              {showInfoBanner ? (
                <LfgBanner
                  tone="blue"
                  title={isZh ? "复合索引覆盖查询 (IXSCAN)" : "Covered IXSCAN Plan"}
                  onDismiss={() => setShowInfoBanner(false)}
                >
                  {isZh
                    ? "当前查询仅读取 B-Tree 索引键即可返回全部投影字段。"
                    : "Query satisfied directly from compound B-Tree index keys."}
                </LfgBanner>
              ) : null}
              <LfgBanner tone="warn" title={isZh ? "检测到 COLLSCAN 扫描" : "COLLSCAN Detected"}>
                {isZh
                  ? "建议在 orders_archive 上创建 { tenantId: 1, createdAt: -1 }。"
                  : "Create { tenantId: 1, createdAt: -1 } on orders_archive to eliminate scans."}
              </LfgBanner>
              <LfgBanner
                tone="error"
                title={isZh ? "未授权 CIDR 连接被拒" : "CIDR Handshake Blocked"}
              >
                {isZh
                  ? "来源 198.51.100.24 未加入项目 IP 访问白名单。"
                  : "Connection from 198.51.100.24 rejected by project IP Access List."}
              </LfgBanner>
            </LfgCard>
          </div>
        ) : null}

        {/* Section 2: Inputs, SegmentedControl, Toggle, Tabs & Skeleton */}
        {showSection("inputs") ? (
          <div className="grid gap-5 lg:grid-cols-12">
            <LfgCard
              title={isZh ? "表单输入与实时校验" : "TextInput & Inline Validation"}
              serifTitle
              className="lg:col-span-6"
              bodyClassName="space-y-4 p-4 sm:p-5"
            >
              <div className="grid gap-3.5 sm:grid-cols-2">
                <LfgField
                  label={isZh ? "集合命名空间 (db.collection)" : "Collection Namespace"}
                  mono
                  value={collectionName}
                  onChange={(e) => handleCollectionChange(e.target.value)}
                  error={collErr}
                  valid={!collErr && collectionName.length > 0}
                  helperText={
                    isZh
                      ? "移除点号即可预览内联错误提示状态。"
                      : "Remove the dot separator to preview inline validation."
                  }
                />
                <LfgField
                  label={isZh ? "集群别名" : "Cluster Alias"}
                  mono
                  value={aliasName}
                  onChange={(e) => setAliasName(e.target.value)}
                  valid={aliasName.trim().length >= 3}
                  helperText={isZh ? "用于 SRV 连接路由标识" : "Used in SRV routing metadata"}
                />
              </div>

              <div
                style={{ borderColor: "var(--lfg-divider)" }}
                className="flex flex-wrap items-center justify-between gap-3 border-t pt-3.5"
              >
                <div className="space-y-1">
                  <div className="text-xs font-semibold">
                    {isZh
                      ? "部署规格选择器 (SegmentedControl)"
                      : "Deployment Tier (SegmentedControl)"}
                  </div>
                  <p style={{ color: "var(--lfg-ink-muted)" }} className="text-[11px]">
                    {deployMode === "dedicated"
                      ? isZh
                        ? "专用分片 M40 · 16 GB RAM · NVMe 存储"
                        : "Dedicated M40 · 16 GB RAM · NVMe storage"
                      : deployMode === "serverless"
                        ? isZh
                          ? "按读写单元弹性计费 · 零预置容量"
                          : "Elastic read/write units · zero idle overhead"
                        : isZh
                          ? "开发测试 Flex 实例 · 快速原型验证"
                          : "Flex dev tier · rapid schema prototyping"}
                  </p>
                </div>
                <LfgSegmentedControl
                  value={deployMode}
                  onChange={setDeployMode}
                  ariaLabel="Deployment tier"
                  options={[
                    { value: "dedicated", label: "Dedicated" },
                    { value: "serverless", label: "Serverless" },
                    { value: "flex", label: "Flex" },
                  ]}
                />
              </div>
            </LfgCard>

            <LfgCard
              title={isZh ? "开关、加载骨架与图标刻度" : "Toggles, Skeletons & Icon Scale"}
              serifTitle
              right={
                <LfgButton variant="default" size="xs" onClick={() => setShowSkeleton((s) => !s)}>
                  {showSkeleton
                    ? isZh
                      ? "显示实际内容"
                      : "Show Content"
                    : isZh
                      ? "预览骨架屏"
                      : "Preview Skeleton"}
                </LfgButton>
              }
              className="lg:col-span-6"
              bodyClassName="space-y-3.5 p-4 sm:p-5"
            >
              <LfgToggle
                checked={vectorIndex}
                onChange={setVectorIndex}
                label={isZh ? "启用 HNSW 1536 维向量检索索引" : "Enable HNSW 1536-dim Vector Index"}
                description={
                  isZh
                    ? "在专用搜索节点上异步维护余弦相似度图索引。"
                    : "Maintains cosine similarity graph asynchronously on dedicated search nodes."
                }
              />
              <LfgToggle
                checked={autoScaling}
                onChange={setAutoScaling}
                label={isZh ? "存储与计算自动弹性扩容" : "Compute & Storage Auto-Scaling"}
                description={
                  isZh
                    ? "IOPS 连续 15 分钟超阈值时无停机升配至 M50。"
                    : "Zero-downtime scale-up to M50 when sustained IOPS exceed threshold."
                }
              />

              <div
                style={{ borderColor: "var(--lfg-divider)" }}
                className="space-y-2.5 border-t pt-3"
              >
                {showSkeleton ? (
                  <div className="space-y-2">
                    <LfgSkeleton className="h-4 w-2/3" />
                    <div className="grid grid-cols-3 gap-2">
                      <LfgSkeleton className="h-9" />
                      <LfgSkeleton className="h-9" />
                      <LfgSkeleton className="h-9" />
                    </div>
                  </div>
                ) : (
                  <div
                    style={{
                      backgroundColor: "var(--lfg-surface-elevated)",
                      borderColor: "var(--lfg-border)",
                      borderRadius: "var(--lfg-radius-sm)",
                    }}
                    className="flex flex-wrap items-center justify-between gap-2 border px-3 py-2.5"
                  >
                    <div className="flex items-center gap-3">
                      <LfgIcon icon={Database} size="xs" />
                      <LfgIcon icon={Terminal} size="sm" />
                      <LfgIcon icon={Layers} size="md" />
                      <LfgIcon icon={Code2} size="lg" />
                    </div>
                    <span
                      style={{ color: "var(--lfg-ink-muted)" }}
                      className="lfg-mono text-[11px]"
                    >
                      12px · 14px · 16px · 20px (1.7px stroke)
                    </span>
                  </div>
                )}
              </div>
            </LfgCard>
          </div>
        ) : null}

        {/* Section 3: 3-Tier Typography Specimen & Source Code Pro Code Block */}
        {showSection("type") ? (
          <div className="grid gap-5 lg:grid-cols-12">
            <LfgCard
              title={isZh ? "三体排印标本" : "Three-Tier Typography Specimen"}
              subtitle="Source Serif 4 · Plus Jakarta Sans · Source Code Pro"
              serifTitle
              className="lg:col-span-5"
              bodyClassName="space-y-4 p-4 sm:p-5"
            >
              <div
                style={{
                  backgroundColor: "var(--lfg-surface-code)",
                  borderColor: "var(--lfg-border)",
                  borderRadius: "var(--lfg-radius-sm)",
                }}
                className="space-y-3 border p-4"
              >
                <div>
                  <span
                    style={{ color: "var(--lfg-spring-ink)" }}
                    className="lfg-mono text-[10px] font-semibold uppercase"
                  >
                    Tier 1 · Display Serif (Source Serif 4 / Noto Serif SC)
                  </span>
                  <div className="lfg-serif mt-1 text-2xl leading-tight font-semibold tracking-[-0.02em]">
                    {isZh ? "构建面向未来的文档数据底座" : "Build faster with the document model."}
                  </div>
                </div>

                <div style={{ borderColor: "var(--lfg-divider)" }} className="border-t pt-3">
                  <span
                    style={{ color: "var(--lfg-blue-ink)" }}
                    className="lfg-mono text-[10px] font-semibold uppercase"
                  >
                    Tier 2 · Geometric UI Sans (Plus Jakarta Sans)
                  </span>
                  <p
                    style={{ color: "var(--lfg-ink-secondary)" }}
                    className="mt-1 text-xs leading-relaxed"
                  >
                    {isZh
                      ? "在单一分布式数据库引擎内统一事务文档、全文检索、向量召回与流式处理，减少跨系统同步复杂度。"
                      : "Unify operational documents, full-text search, vector embeddings, and stream processing in one distributed developer data platform."}
                  </p>
                </div>

                <div style={{ borderColor: "var(--lfg-divider)" }} className="border-t pt-3">
                  <span
                    style={{ color: "var(--lfg-purple-ink)" }}
                    className="lfg-mono text-[10px] font-semibold uppercase"
                  >
                    Tier 3 · BSON Monospace (Source Code Pro)
                  </span>
                  <div
                    style={{ color: "var(--lfg-spring-ink)" }}
                    className="lfg-mono lfg-tabular mt-1 text-xs"
                  >
                    ObjectId(&quot;673a91e4f02b8c0014a7&quot;) · 3.84 ms · 99.4% IXSCAN
                  </div>
                </div>
              </div>
            </LfgCard>

            <LfgCard
              title={isZh ? "LeafyGreen 代码块 (Source Code Pro)" : "LeafyGreen Code Block"}
              serifTitle
              right={
                <LfgSegmentedControl
                  value={codeLang}
                  onChange={setCodeLang}
                  ariaLabel="Driver language"
                  options={[
                    { value: "node", label: "Node.js" },
                    { value: "mongosh", label: "mongosh" },
                    { value: "python", label: "Python" },
                  ]}
                />
              }
              className="lg:col-span-7"
              bodyClassName="p-4 sm:p-5"
            >
              <LfgCodeBlock
                language={snippet.lang}
                filename={snippet.filename}
                code={snippet.code}
                showLineNumbers
              />
            </LfgCard>
          </div>
        ) : null}
      </div>
    </div>
  );
}
