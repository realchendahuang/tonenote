import {
  Activity,
  AlertCircle,
  Box,
  Check,
  Copy,
  Cpu,
  Database,
  HardDrive,
  KeyRound,
  Loader2,
  Lock,
  Play,
  Radio,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Table2,
  Terminal,
  Webhook,
  Zap,
} from "lucide-react";
import * as React from "react";

export type SupabaseLocale = "zh" | "en";

/**
 * Clean-room geometric crystalline Postgres/prism emblem (zero proprietary Supabase logos).
 */
export function SupabaseBoltMark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5.5" fill="var(--sup-brand)" />
      <path d="M7.5 13.5L13 5.5V11.2H16.5L11 18.5V13.5H7.5Z" fill="var(--sup-on-brand)" />
    </svg>
  );
}

/**
 * Calibrated 1.5px precision technical icon wrapper over lucide-react.
 */
export type SupabaseIconSize = "xs" | "sm" | "md" | "lg";

const SUPABASE_ICON_SPECS: Record<SupabaseIconSize, { px: number; stroke: number }> = {
  xs: { px: 13, stroke: 1.6 },
  sm: { px: 15, stroke: 1.5 },
  md: { px: 16, stroke: 1.5 },
  lg: { px: 18, stroke: 1.45 },
};

export function SupabaseIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: SupabaseIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = SUPABASE_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export interface SupabaseButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Dual-register Supabase button grammar (all >= 5.4:1 WCAG AA/AAA):
   * - `emerald`: Bright #3ecf8e with deep #091911 forest ink (9.92:1 AAA)
   * - `studio`: Deep #006239 (Dark) / #047857 (Light) with pure #ffffff ink (>= 5.48:1 AA+)
   * - `surface`: Obsidian #1f1f1f / Light #ffffff with crisp 1px border
   * - `ghost`: Borderless Studio toolbar action
   */
  variant?: "emerald" | "studio" | "surface" | "ghost";
  size?: "xs" | "sm" | "md";
  loading?: boolean;
}

export function SupabaseButton({
  variant = "surface",
  size = "sm",
  loading = false,
  disabled,
  className = "",
  style,
  children,
  ...props
}: SupabaseButtonProps) {
  const sizeClass =
    size === "xs"
      ? "h-7 px-2.5 text-xs gap-1.5 rounded-[6px]"
      : size === "md"
        ? "h-10 px-4 text-sm gap-2 rounded-[8px]"
        : "h-8 px-3 text-[13px] gap-1.5 rounded-[7px]";

  const styleMap: Record<NonNullable<SupabaseButtonProps["variant"]>, React.CSSProperties> = {
    emerald: {
      backgroundColor: "var(--sup-brand)",
      color: "var(--sup-on-brand)",
      border: "1px solid var(--sup-brand)",
    },
    studio: {
      backgroundColor: "var(--sup-brand-deep)",
      color: "var(--sup-on-brand-deep)",
      border: "1px solid var(--sup-brand-border)",
    },
    surface: {
      backgroundColor: "var(--sup-bg-panel)",
      color: "var(--sup-ink)",
      border: "1px solid var(--sup-border)",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--sup-ink-muted)",
      border: "1px solid transparent",
    },
  };

  const isDisabled = Boolean(disabled || loading);

  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        ...styleMap[variant],
        ...style,
      }}
      className={[
        "sup-interactive inline-flex select-none items-center justify-center font-medium whitespace-nowrap",
        variant === "ghost"
          ? "hover:bg-[var(--sup-bg-hover)] hover:text-[var(--sup-ink)]"
          : variant === "emerald"
            ? "hover:bg-[var(--sup-brand-hover)]"
            : variant === "studio"
              ? "hover:bg-[var(--sup-brand-deep-hover)]"
              : "hover:border-[var(--sup-border-strong)] hover:bg-[var(--sup-bg-hover)]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sup-brand)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? (
        <Loader2
          size={size === "md" ? 15 : 13}
          strokeWidth={1.75}
          className="shrink-0 animate-spin"
          aria-hidden="true"
        />
      ) : null}
      {children}
    </button>
  );
}

export interface SupabaseInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  mono?: boolean;
  prefixIcon?: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
}

export function SupabaseInput({
  label,
  hint,
  error,
  mono = false,
  prefixIcon: PrefixIcon,
  id,
  className = "",
  style,
  ...props
}: SupabaseInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const msgId = `${inputId}-msg`;

  return (
    <div className="w-full space-y-1.5">
      {label ? (
        <label htmlFor={inputId} className="block text-xs font-medium text-[var(--sup-ink)]">
          {label}
        </label>
      ) : null}
      <div
        style={{
          backgroundColor: "var(--sup-bg-code)",
          borderColor: error ? "var(--sup-red)" : "var(--sup-border-strong)",
        }}
        className="sup-interactive flex h-9.5 items-center gap-2 rounded-[6px] border px-3 focus-within:border-[var(--sup-brand)] focus-within:outline-2 focus-within:outline-offset-1 focus-within:outline-[var(--sup-brand)]"
      >
        {PrefixIcon ? (
          <SupabaseIcon
            icon={PrefixIcon}
            size="xs"
            className={error ? "text-[var(--sup-red)]" : "text-[var(--sup-ink-muted)]"}
          />
        ) : null}
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? msgId : undefined}
          style={{
            color: "var(--sup-ink)",
            fontFamily: mono ? "var(--sup-font-mono)" : undefined,
            ...style,
          }}
          className={`w-full min-w-0 bg-transparent text-xs outline-none placeholder:text-[var(--sup-ink-muted)] disabled:cursor-not-allowed disabled:opacity-45 ${className}`}
          {...props}
        />
      </div>
      {error ? (
        <p
          id={msgId}
          role="alert"
          className="flex items-center gap-1.5 text-[11.5px] text-[var(--sup-red)]"
        >
          <AlertCircle size={12} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={msgId} className="text-[11px] text-[var(--sup-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function SupabaseSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return <div aria-hidden="true" className={`sup-skeleton ${className}`} />;
}

/**
 * Authentic Supabase Row Level Security (RLS) Policy Badge.
 */
export type SupabaseRlsTone = "protected" | "warning" | "public" | "danger";

const RLS_STYLE: Record<
  SupabaseRlsTone,
  { bg: string; border: string; text: string; icon: typeof ShieldCheck }
> = {
  protected: {
    bg: "var(--sup-brand-soft)",
    border: "var(--sup-brand-border)",
    text: "var(--sup-brand-text)",
    icon: ShieldCheck,
  },
  warning: {
    bg: "var(--sup-amber-soft)",
    border: "var(--sup-border-strong)",
    text: "var(--sup-amber)",
    icon: ShieldAlert,
  },
  public: {
    bg: "var(--sup-blue-soft)",
    border: "var(--sup-border-strong)",
    text: "var(--sup-blue)",
    icon: Lock,
  },
  danger: {
    bg: "var(--sup-red-soft)",
    border: "var(--sup-border-strong)",
    text: "var(--sup-red)",
    icon: ShieldAlert,
  },
};

export function SupabaseRlsBadge({
  tone = "protected",
  children,
}: {
  tone?: SupabaseRlsTone;
  children: React.ReactNode;
}) {
  const cfg = RLS_STYLE[tone];
  return (
    <span
      style={{
        backgroundColor: cfg.bg,
        borderColor: cfg.border,
        color: cfg.text,
      }}
      className="inline-flex h-6 items-center gap-1.5 rounded-full border px-2.5 text-[11px] font-medium whitespace-nowrap"
    >
      <SupabaseIcon icon={cfg.icon} size="xs" />
      <span>{children}</span>
    </span>
  );
}

/**
 * Compact Monospace HTTP / SQL / Realtime Event Method Tag.
 */
export type SupabaseMethodType =
  | "GET"
  | "POST"
  | "PATCH"
  | "DELETE"
  | "INSERT"
  | "UPDATE"
  | "SQL"
  | "BROADCAST";

export function SupabaseMethodBadge({ method }: { method: SupabaseMethodType }) {
  const colorMap: Record<SupabaseMethodType, { bg: string; fg: string }> = {
    GET: { bg: "var(--sup-blue-soft)", fg: "var(--sup-blue)" },
    POST: { bg: "var(--sup-brand-soft)", fg: "var(--sup-brand-text)" },
    INSERT: { bg: "var(--sup-brand-soft)", fg: "var(--sup-brand-text)" },
    PATCH: { bg: "var(--sup-amber-soft)", fg: "var(--sup-amber)" },
    UPDATE: { bg: "var(--sup-amber-soft)", fg: "var(--sup-amber)" },
    DELETE: { bg: "var(--sup-red-soft)", fg: "var(--sup-red)" },
    SQL: { bg: "var(--sup-purple-soft)", fg: "var(--sup-purple)" },
    BROADCAST: { bg: "var(--sup-purple-soft)", fg: "var(--sup-purple)" },
  };
  const c = colorMap[method];
  return (
    <span
      style={{ backgroundColor: c.bg, color: c.fg }}
      className="sup-mono inline-flex shrink-0 items-center rounded-[4px] px-1.5 py-0.5 text-[10.5px] font-semibold leading-none"
    >
      {method}
    </span>
  );
}

/**
 * Crisp 1px-bordered SQL / JSON Code Panel with safe wrapping (0 horizontal scrollbar).
 */
export function SupabaseCodeBlock({
  title,
  code,
  badge,
  copyLabel = "Copy",
  copiedLabel = "Copied",
}: {
  title?: string;
  code: string;
  badge?: string;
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
        backgroundColor: "var(--sup-bg-code)",
        borderColor: "var(--sup-border)",
      }}
      className="min-w-0 overflow-hidden rounded-[8px] border"
    >
      {title ? (
        <div
          style={{
            backgroundColor: "var(--sup-bg-panel)",
            borderColor: "var(--sup-border)",
          }}
          className="flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2"
        >
          <div className="flex min-w-0 items-center gap-2">
            <span className="sup-mono truncate text-[11px] font-medium text-[var(--sup-ink-secondary)]">
              {title}
            </span>
            {badge ? (
              <span
                style={{
                  backgroundColor: "var(--sup-brand-soft)",
                  color: "var(--sup-brand-text)",
                }}
                className="sup-mono rounded-[4px] px-1.5 py-0.5 text-[10px] font-semibold"
              >
                {badge}
              </span>
            ) : null}
          </div>
          <button
            type="button"
            onClick={handleCopy}
            style={{ color: copied ? "var(--sup-brand-text)" : "var(--sup-ink-muted)" }}
            className="sup-interactive inline-flex items-center gap-1 rounded-[5px] px-2 py-0.5 text-[11px] font-medium hover:bg-[var(--sup-bg-hover)] hover:text-[var(--sup-ink)]"
          >
            <SupabaseIcon icon={copied ? Check : Copy} size="xs" />
            <span>{copied ? copiedLabel : copyLabel}</span>
          </button>
        </div>
      ) : null}
      <pre
        style={{ color: "var(--sup-ink-secondary)" }}
        className="sup-mono m-0 p-3.5 text-[12px] leading-relaxed whitespace-pre-wrap break-words"
      >
        {code}
      </pre>
    </div>
  );
}

/**
 * Supabase Studio Emerald Toggle Switch.
 */
export function SupabaseSwitch({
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
        backgroundColor: checked ? "var(--sup-brand)" : "var(--sup-bg-panel)",
        borderColor: checked ? "var(--sup-brand)" : "var(--sup-border-strong)",
      }}
      className="sup-interactive inline-flex h-[20px] w-[36px] shrink-0 items-center rounded-full border p-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sup-brand)]"
    >
      <span
        style={{
          transform: checked ? "translateX(16px)" : "translateX(0px)",
          backgroundColor: checked ? "var(--sup-on-brand)" : "var(--sup-ink-muted)",
          transition: "transform 160ms var(--sup-ease-out)",
        }}
        className="block h-3.5 w-3.5 rounded-full"
      />
    </button>
  );
}

/**
 * Studio Tab / Mode Segmented Control.
 */
export function SupabaseSegmentedControl<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (val: T) => void;
}) {
  return (
    <div
      role="tablist"
      style={{
        backgroundColor: "var(--sup-bg)",
        borderColor: "var(--sup-border)",
      }}
      className="inline-flex max-w-full flex-wrap items-center gap-0.5 rounded-[8px] border p-0.5"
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
              backgroundColor: active ? "var(--sup-bg-panel)" : "transparent",
              color: active ? "var(--sup-ink)" : "var(--sup-ink-muted)",
              borderColor: active ? "var(--sup-border-strong)" : "transparent",
            }}
            className="sup-interactive rounded-[6px] border px-2.5 py-1 text-xs font-medium whitespace-nowrap"
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

/* ==========================================================================
 * Interactive Supabase Primitives Laboratory
 * ========================================================================== */
export function SupabasePrimitivesDemo({ locale = "zh" }: { locale?: SupabaseLocale } = {}) {
  const isZh = locale === "zh";

  // 02. Controls, Edge States & RLS Toggle
  const [rlsEnabled, setRlsEnabled] = React.useState(true);
  const [pgVectorOn, setPgVectorOn] = React.useState(true);
  const [queryLoading, setQueryLoading] = React.useState(false);
  const [schemaInput, setSchemaInput] = React.useState("public invalid");

  const schemaError = /^[a-z_][a-z0-9_]*$/.test(schemaInput)
    ? undefined
    : isZh
      ? "Schema 名称仅支持小写字母、数字与下划线（例如 public）"
      : "Schema name must use lowercase letters, digits, or underscores (e.g. public)";

  // 03. Iconography
  const [selectedIconId, setSelectedIconId] = React.useState("database");

  // 04. Motion Lab
  const [slowMo, setSlowMo] = React.useState(false);
  const [raceActive, setRaceActive] = React.useState(true);
  const [raceRunId, setRaceRunId] = React.useState(0);

  const replayTracks = React.useCallback(() => {
    setRaceActive(false);
    setRaceRunId((n) => n + 1);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setRaceActive(true);
      });
    });
  }, []);

  const surfaces = [
    {
      level: "L0",
      name: isZh ? "侧栏画布 Rail" : "Deep Rail",
      token: "--sup-bg",
      hex: "#121212",
      bg: "var(--sup-bg)",
    },
    {
      level: "L1",
      name: isZh ? "主工作台 Canvas" : "Studio Canvas",
      token: "--sup-bg-surface",
      hex: "#171717",
      bg: "var(--sup-bg-surface)",
    },
    {
      level: "L2",
      name: isZh ? "浮升面板 Panel" : "Panel Well",
      token: "--sup-bg-panel",
      hex: "#1f1f1f",
      bg: "var(--sup-bg-panel)",
    },
    {
      level: "B1",
      name: isZh ? "1px 结构描边" : "1px Hairline",
      token: "--sup-border",
      hex: "#2e2e2e",
      bg: "var(--sup-bg-hover)",
    },
  ];

  const devIcons = [
    {
      id: "database",
      icon: Database,
      label: isZh ? "Postgres 库" : "Postgres",
      role: "md · Core DB",
    },
    { id: "table", icon: Table2, label: isZh ? "数据表编辑" : "Table Editor", role: "md · Studio" },
    {
      id: "terminal",
      icon: Terminal,
      label: isZh ? "SQL 控制台" : "SQL Editor",
      role: "sm · Queries",
    },
    {
      id: "shield",
      icon: ShieldCheck,
      label: isZh ? "RLS 策略" : "RLS Guard",
      role: "sm · Security",
    },
    { id: "radio", icon: Radio, label: isZh ? "Realtime 流" : "Realtime", role: "sm · WebSocket" },
    { id: "zap", icon: Zap, label: isZh ? "边缘函数" : "Edge Funcs", role: "md · Deno" },
    { id: "key", icon: KeyRound, label: isZh ? "API 密钥" : "API Keys", role: "sm · Auth" },
    { id: "drive", icon: HardDrive, label: isZh ? "对象存储" : "Storage", role: "md · S3 CDN" },
    { id: "cpu", icon: Cpu, label: isZh ? "pgvector" : "pgvector", role: "sm · AI Index" },
    { id: "webhook", icon: Webhook, label: isZh ? "Webhook" : "Webhooks", role: "sm · Triggers" },
    {
      id: "activity",
      icon: Activity,
      label: isZh ? "查询诊断" : "Observability",
      role: "sm · Logs",
    },
    { id: "box", icon: Box, label: isZh ? "分支预览" : "Branching", role: "sm · Preview" },
  ];

  const activeIconMeta = devIcons.find((i) => i.id === selectedIconId) ?? devIcons[0];

  const motionTracks = [
    {
      id: "row",
      name: isZh ? "表格行悬停高亮（Row Hover）" : "Spreadsheet Row Hover",
      durationMs: 120,
      easing: "var(--sup-ease-out)",
      accent: "var(--sup-ink)",
    },
    {
      id: "toggle",
      name: isZh ? "RLS 开关与标签切换（UI Toggle）" : "RLS Switch & Chip Toggle",
      durationMs: 160,
      easing: "var(--sup-ease-out)",
      accent: "var(--sup-blue)",
    },
    {
      id: "btn",
      name: isZh
        ? "核心 200ms 控制台按钮（supabase.com 实测）"
        : "Core 200ms Studio CTA (Measured)",
      durationMs: 200,
      easing: "var(--sup-ease-out)",
      accent: "var(--sup-brand)",
    },
    {
      id: "nav",
      name: isZh ? "顶部导航与抽屉过渡（Nav Ease）" : "Navigation & Drawer Transition",
      durationMs: 300,
      easing: "var(--sup-ease-nav)",
      accent: "var(--sup-purple)",
    },
  ];

  const speedMult = slowMo ? 3 : 1;

  return (
    <div
      style={{ backgroundColor: "var(--sup-bg)", color: "var(--sup-ink)" }}
      className="sup-root min-h-full p-5 sm:p-10"
    >
      <div className="mx-auto max-w-4xl space-y-12">
        {/* ================================================================
         * 01. Obsidian Canvas Ladder (#121212 -> #171717 -> #1f1f1f) & 1px #2e2e2e
         * ================================================================ */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span
                style={{ color: "var(--sup-brand-text)" }}
                className="sup-mono text-[11px] font-semibold uppercase tracking-wider"
              >
                {isZh
                  ? "01 · 黑曜石三阶表面与 #2e2e2e 1px 精密描边"
                  : "01 · Obsidian Canvas Ladder & #2e2e2e 1px Hairlines"}
              </span>
              <h2 className="sup-display mt-1 text-2xl font-semibold sm:text-3xl">
                {isZh
                  ? "用 #121212 / #171717 / #1f1f1f 构筑代码编辑器级秩序"
                  : "Code-Editor Clarity Built on #121212 / #171717 / #1f1f1f"}
              </h2>
            </div>

            <div className="inline-flex items-center gap-2 text-xs">
              <SupabaseBoltMark className="h-5 w-5" />
              <span style={{ color: "var(--sup-ink-muted)" }} className="sup-mono">
                Postgres 17 · Studio
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {surfaces.map((s) => (
              <div
                key={s.level}
                style={{
                  backgroundColor: s.bg,
                  borderColor: "var(--sup-border)",
                }}
                className="flex min-w-0 flex-col justify-between gap-6 rounded-[8px] border p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{
                      backgroundColor: "var(--sup-bg-surface)",
                      borderColor: "var(--sup-border)",
                      color: "var(--sup-ink-muted)",
                    }}
                    className="sup-mono rounded-[5px] border px-1.5 py-0.5 text-[10px]"
                  >
                    {s.level}
                  </span>
                  <span style={{ color: "var(--sup-ink-muted)" }} className="sup-mono text-[11px]">
                    {s.hex}
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="truncate text-xs font-semibold">{s.name}</div>
                  <div
                    style={{ color: "var(--sup-ink-muted)" }}
                    className="sup-mono mt-0.5 truncate text-[10.5px]"
                  >
                    {s.token}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================================================================
         * 02. Dual-Register Emerald Buttons, RLS Badges & SQL Policy Block
         * ================================================================ */}
        <section className="grid gap-5 md:grid-cols-2">
          <div className="sup-panel min-w-0 space-y-5 rounded-[10px] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                style={{ color: "var(--sup-ink-muted)" }}
                className="sup-mono text-[11px] font-semibold uppercase tracking-wider"
              >
                {isZh ? "02 · 双态祖母绿按钮与 RLS 徽章" : "02 · Dual Emerald CTAs & RLS Badges"}
              </span>
              <span
                style={{
                  backgroundColor: "var(--sup-brand-soft)",
                  color: "var(--sup-brand-text)",
                }}
                className="sup-mono rounded-[4px] px-1.5 py-0.5 text-[10.5px] font-semibold"
              >
                AA+ 9.9:1 / 5.5:1
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <SupabaseButton variant="emerald">
                <SupabaseIcon icon={Zap} size="xs" />
                <span>{isZh ? "创建项目" : "Start project"}</span>
              </SupabaseButton>
              <SupabaseButton
                variant="studio"
                loading={queryLoading}
                onClick={() => {
                  setQueryLoading(true);
                  window.setTimeout(() => setQueryLoading(false), 850);
                }}
              >
                {!queryLoading ? <SupabaseIcon icon={Play} size="xs" /> : null}
                <span>
                  {queryLoading
                    ? isZh
                      ? "执行中…"
                      : "Running..."
                    : isZh
                      ? "运行 SQL"
                      : "Run query"}
                </span>
              </SupabaseButton>
              <SupabaseButton variant="surface">
                <SupabaseIcon icon={Table2} size="xs" />
                <span>{isZh ? "新建数据表" : "New table"}</span>
              </SupabaseButton>
              <SupabaseButton variant="ghost">{isZh ? "查看文档" : "Docs"}</SupabaseButton>
            </div>

            <div style={{ borderColor: "var(--sup-border)" }} className="space-y-3 border-t pt-4">
              <SupabaseInput
                mono
                label={
                  isZh
                    ? "Schema 命名校验（删除空格恢复正常态）"
                    : "Schema validation (remove space to clear error)"
                }
                value={schemaInput}
                onChange={(e) => setSchemaInput(e.target.value)}
                error={schemaError}
              />
              <div className="flex items-center gap-2">
                <SupabaseSkeleton className="h-3 w-20" />
                <SupabaseSkeleton className="h-3 flex-1" />
              </div>
            </div>

            <div style={{ borderColor: "var(--sup-border)" }} className="space-y-3 border-t pt-4">
              <div className="flex flex-wrap items-center gap-1.5">
                <SupabaseRlsBadge tone={rlsEnabled ? "protected" : "warning"}>
                  {rlsEnabled
                    ? isZh
                      ? "RLS 行级安全已启用"
                      : "RLS Enabled"
                    : isZh
                      ? "RLS 待配置策略"
                      : "RLS Disabled"}
                </SupabaseRlsBadge>
                <SupabaseRlsBadge tone="public">
                  {isZh ? "公开只读表" : "Public Read"}
                </SupabaseRlsBadge>
                <SupabaseMethodBadge method="INSERT" />
                <SupabaseMethodBadge method="SQL" />
                <SupabaseMethodBadge method="DELETE" />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-[var(--sup-ink-secondary)]">
                  <SupabaseSwitch
                    checked={rlsEnabled}
                    onChange={setRlsEnabled}
                    ariaLabel={isZh ? "切换 RLS 策略" : "Toggle RLS"}
                  />
                  <span>{isZh ? "强制 RLS 保护" : "Enforce RLS"}</span>
                </label>

                <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-[var(--sup-ink-secondary)]">
                  <SupabaseSwitch
                    checked={pgVectorOn}
                    onChange={setPgVectorOn}
                    ariaLabel={isZh ? "切换 pgvector 扩展" : "Toggle pgvector"}
                  />
                  <span className="sup-mono text-[11px]">
                    pgvector {pgVectorOn ? "v0.8" : "off"}
                  </span>
                </label>
              </div>
            </div>
          </div>

          <div className="sup-panel flex min-w-0 flex-col justify-between gap-4 rounded-[10px] p-5">
            <div className="flex items-center justify-between gap-2">
              <span
                style={{ color: "var(--sup-ink-muted)" }}
                className="sup-mono text-[11px] font-semibold uppercase tracking-wider"
              >
                {isZh ? "Postgres RLS 实时策略预览" : "Live Postgres RLS Policy"}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[var(--sup-brand-text)]">
                <span className="relative flex h-2 w-2">
                  <span
                    style={{ backgroundColor: "var(--sup-brand)" }}
                    className="sup-realtime-ring absolute inline-flex h-full w-full rounded-full"
                  />
                  <span
                    style={{ backgroundColor: "var(--sup-brand)" }}
                    className="relative inline-flex h-2 w-2 rounded-full"
                  />
                </span>
                <span className="sup-mono">Realtime OK</span>
              </span>
            </div>

            <SupabaseCodeBlock
              title="public.projects · policy.sql"
              badge={rlsEnabled ? "ACTIVE" : "BYPASS"}
              copyLabel={isZh ? "复制" : "Copy"}
              copiedLabel={isZh ? "已复制" : "Copied"}
              code={
                rlsEnabled
                  ? `CREATE POLICY "owner_select"\nON public.projects FOR SELECT\nUSING (auth.uid() = owner_id);`
                  : `-- Warning: RLS disabled on public.projects\nALTER TABLE public.projects\nENABLE ROW LEVEL SECURITY;`
              }
            />

            <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
              {["uuid", "text", "jsonb", "timestamptz", "vector(1536)"].map((colType) => (
                <span
                  key={colType}
                  style={{
                    backgroundColor: "var(--sup-bg-panel)",
                    borderColor: "var(--sup-border)",
                    color: "var(--sup-ink-secondary)",
                  }}
                  className="sup-mono rounded-[5px] border px-2 py-0.5"
                >
                  {colType}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
         * 03. Technical 1.5px Studio Iconography
         * ================================================================ */}
        <section style={{ borderColor: "var(--sup-border)" }} className="space-y-5 border-t pt-8">
          <div>
            <span
              style={{ color: "var(--sup-brand-text)" }}
              className="sup-mono text-[11px] font-semibold uppercase tracking-wider"
            >
              {isZh ? "03 · 1.5px 精密基础设施图标" : "03 · 1.5px Infrastructure Iconography"}
            </span>
            <h3 className="sup-display mt-1 text-xl font-semibold">
              {isZh
                ? "高密度数据表、SQL 工具栏与边缘计算模块统一描边语言"
                : "Consistent 1.5px Technical Weight Across Tables, SQL, and Edge Modules"}
            </h3>
          </div>

          <div className="sup-panel min-w-0 space-y-4 rounded-[10px] p-4">
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {devIcons.map((item) => {
                const active = item.id === selectedIconId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedIconId(item.id)}
                    style={{
                      backgroundColor: active ? "var(--sup-bg-panel)" : "transparent",
                      borderColor: active ? "var(--sup-brand-border)" : "var(--sup-border)",
                      color: active ? "var(--sup-brand-text)" : "var(--sup-ink-muted)",
                    }}
                    className="sup-interactive flex min-w-0 flex-col items-center gap-1.5 rounded-[7px] border px-2 py-2.5 text-center"
                  >
                    <SupabaseIcon icon={item.icon} size="md" />
                    <span
                      style={{ color: active ? "var(--sup-ink)" : "var(--sup-ink-muted)" }}
                      className="max-w-full truncate text-[11px] font-medium"
                    >
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              style={{
                backgroundColor: "var(--sup-bg-panel)",
                borderColor: "var(--sup-border)",
              }}
              className="flex flex-wrap items-center justify-between gap-2 rounded-[7px] border px-3 py-2 text-xs"
            >
              <span className="inline-flex items-center gap-2">
                <SupabaseIcon icon={activeIconMeta.icon} size="sm" />
                <span className="font-semibold">{activeIconMeta.label}</span>
                <span style={{ color: "var(--sup-ink-muted)" }}>· {activeIconMeta.role}</span>
              </span>
              <span style={{ color: "var(--sup-brand-text)" }} className="sup-mono text-[11px]">
                strokeWidth=1.5
              </span>
            </div>
          </div>
        </section>

        {/* ================================================================
         * 04. Measured 200ms Studio Motion Lab
         * ================================================================ */}
        <section style={{ borderColor: "var(--sup-border)" }} className="space-y-5 border-t pt-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span
                style={{ color: "var(--sup-brand-text)" }}
                className="sup-mono text-[11px] font-semibold uppercase tracking-wider"
              >
                {isZh
                  ? "04 · 200ms 控制台动效赛道（supabase.com 实测）"
                  : "04 · 200ms Studio Motion Lab (Measured)"}
              </span>
              <h3 className="sup-display mt-1 text-xl font-semibold">
                {isZh
                  ? "cubic-bezier(0.22, 1, 0.36, 1) 利落收束 · 零弹性冗余"
                  : "cubic-bezier(0.22, 1, 0.36, 1) Brisk Settle · Zero Bounce"}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <SupabaseSegmentedControl
                value={slowMo ? "3x" : "1x"}
                onChange={(v) => setSlowMo(v === "3x")}
                options={[
                  { value: "1x", label: isZh ? "1× 实速" : "1× Real" },
                  { value: "3x", label: isZh ? "3× 慢放" : "3× Slow-Mo" },
                ]}
              />
              <SupabaseButton variant="emerald" size="xs" onClick={replayTracks}>
                <SupabaseIcon icon={RotateCcw} size="xs" />
                <span>{isZh ? "重播" : "Replay"}</span>
              </SupabaseButton>
            </div>
          </div>

          <div className="sup-panel min-w-0 space-y-4 rounded-[10px] p-5">
            {motionTracks.map((track) => {
              const effMs = track.durationMs * speedMult;
              return (
                <div key={`${track.id}-${raceRunId}`} className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-medium">{track.name}</span>
                    <span
                      style={{ color: "var(--sup-ink-muted)" }}
                      className="sup-mono text-[11px]"
                    >
                      {effMs}ms
                    </span>
                  </div>
                  <div
                    style={{
                      backgroundColor: "var(--sup-bg)",
                      borderColor: "var(--sup-border)",
                    }}
                    className="h-7 rounded-[6px] border px-1.5 py-1.5"
                  >
                    <div
                      style={{ containerType: "inline-size" }}
                      className="relative flex h-full w-full items-center"
                    >
                      <span
                        aria-hidden="true"
                        style={{ left: "88%", backgroundColor: "var(--sup-border-strong)" }}
                        className="pointer-events-none absolute top-0 bottom-0 w-px"
                      />
                      <span
                        style={{
                          backgroundColor: track.accent,
                          transform: raceActive
                            ? "translateX(calc(88cqi - 14px))"
                            : "translateX(0px)",
                          transition: raceActive ? `transform ${effMs}ms ${track.easing}` : "none",
                        }}
                        className="block h-3.5 w-3.5 rounded-[4px]"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
            <div
              style={{
                backgroundColor: "var(--sup-bg-panel)",
                borderColor: "var(--sup-border)",
              }}
              className="flex flex-wrap items-center justify-between gap-2 rounded-[7px] border px-3 py-2 text-xs"
            >
              <span className="inline-flex items-center gap-2 text-[var(--sup-ink-secondary)]">
                <SupabaseIcon icon={Sparkles} size="xs" className="text-[var(--sup-brand-text)]" />
                <span>
                  {isZh
                    ? "所有过渡均在 prefers-reduced-motion 下瞬时收敛"
                    : "All motion curves collapse gracefully under prefers-reduced-motion"}
                </span>
              </span>
              <span style={{ color: "var(--sup-brand-text)" }} className="sup-mono text-[11px]">
                --sup-ease-out
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default SupabasePrimitivesDemo;
