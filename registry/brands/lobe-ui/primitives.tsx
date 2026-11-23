import {
  AlertCircle,
  Check,
  ChevronDown,
  ChevronRight,
  Cpu,
  Play,
  RotateCcw,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room PrismChat Studio geometric faceted prism mark (zero LobeHub trademarks).
 */
export function PrismChatMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="8"
        fill="var(--lbe-primary)"
        stroke="var(--lbe-border-strong)"
        strokeWidth="1"
      />
      <path
        d="M16 7.5L23.5 21.5H8.5L16 7.5Z"
        stroke="var(--lbe-ink-on-primary)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M16 7.5V21.5M12.25 14.5H19.75"
        stroke="var(--lbe-ink-on-primary)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export type LobeIconSize = "xs" | "sm" | "md" | "lg";

const LOBE_ICON_SPECS: Record<LobeIconSize, { px: number; stroke: number }> = {
  xs: { px: 13, stroke: 1.8 },
  sm: { px: 15, stroke: 1.65 },
  md: { px: 17, stroke: 1.65 },
  lg: { px: 20, stroke: 1.55 },
};

export function LobeIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: LobeIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = LOBE_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export interface PrismModelSpec {
  id: string;
  label: string;
  vendor: string;
  contextWindow: number;
  latencyMs: number;
  tier: { zh: string; en: string };
  strength: { zh: string; en: string };
}

export const PRISM_MODELS: PrismModelSpec[] = [
  {
    id: "prism-4.5-pro",
    label: "Prism 4.5 Pro",
    vendor: "Prism Core",
    contextWindow: 128000,
    latencyMs: 380,
    tier: { zh: "旗舰多模态", en: "Flagship Multimodal" },
    strength: { zh: "复杂工具调用与架构推理", en: "Complex tool calls & architecture" },
  },
  {
    id: "helix-r1-reason",
    label: "Helix R1 Reason",
    vendor: "Helix Labs",
    contextWindow: 200000,
    latencyMs: 620,
    tier: { zh: "深度思考", en: "Deep Reasoning" },
    strength: { zh: "长上下文代码审计与数学验证", en: "Long-context code & math proofs" },
  },
  {
    id: "vesper-3-mini",
    label: "Vesper 3 Mini",
    vendor: "Vesper Fast",
    contextWindow: 64000,
    latencyMs: 145,
    tier: { zh: "极速轻量", en: "Ultra-Low Latency" },
    strength: { zh: "实时检索摘要与高并发路由", en: "Real-time RAG & fast routing" },
  },
];

export function LobeSpinner({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className="lbe-spinner shrink-0"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1.8" />
      <path d="M14 8a6 6 0 0 0-6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function LobeSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--lbe-radius-xs)" }}
      className={`lbe-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type LobeButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type LobeButtonSize = "sm" | "md" | "lg";

export interface LobeButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: LobeButtonVariant;
  size?: LobeButtonSize;
  loading?: boolean;
}

export function LobeButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  style,
  type = "button",
  ...rest
}: LobeButtonProps) {
  const isDisabled = Boolean(disabled || loading);
  const sizeClass =
    size === "sm"
      ? "h-8 px-3 text-xs gap-1.5"
      : size === "lg"
        ? "h-11 px-5 text-sm gap-2"
        : "h-9 px-4 text-xs sm:text-[13px] gap-1.5";

  const variantStyle: React.CSSProperties =
    variant === "primary"
      ? {
          backgroundColor: "var(--lbe-primary)",
          color: "var(--lbe-ink-on-primary)",
          border: "1px solid transparent",
        }
      : variant === "secondary"
        ? {
            backgroundColor: "var(--lbe-bg-subtle)",
            color: "var(--lbe-ink)",
            border: "1px solid var(--lbe-border)",
          }
        : variant === "danger"
          ? {
              backgroundColor: "var(--lbe-danger-soft)",
              color: "var(--lbe-danger-ink)",
              border: "1px solid var(--lbe-border-danger)",
            }
          : {
              backgroundColor: "transparent",
              color: "var(--lbe-ink-secondary)",
              border: "1px solid transparent",
            };

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        borderRadius: "var(--lbe-radius-sm)",
        fontFamily: "var(--lbe-font-sans)",
        ...variantStyle,
        ...style,
      }}
      className={`lbe-btn-motion lbe-focus-ring inline-flex items-center justify-center font-medium whitespace-nowrap select-none ${sizeClass} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer hover:brightness-105"
      } ${className}`}
      {...rest}
    >
      {loading ? <LobeSpinner size={size === "lg" ? 15 : 13} /> : null}
      {children}
    </button>
  );
}

export function LobeCard({
  surface = "card",
  elevated = false,
  className = "",
  style,
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement> & {
  surface?: "panel" | "card" | "subtle";
  elevated?: boolean;
}) {
  const bg =
    surface === "panel"
      ? "var(--lbe-bg-panel)"
      : surface === "subtle"
        ? "var(--lbe-bg-subtle)"
        : "var(--lbe-bg-card)";

  return (
    <div
      style={{
        backgroundColor: bg,
        border: "1px solid var(--lbe-border)",
        borderRadius: "var(--lbe-radius-md)",
        boxShadow: elevated ? "var(--lbe-shadow-elevated)" : "var(--lbe-shadow-card)",
        ...style,
      }}
      className={className}
      {...rest}
    >
      {children}
    </div>
  );
}

export type LobeBadgeTone = "neutral" | "positive" | "warning" | "danger" | "info";

export function LobeBadge({
  tone = "neutral",
  dot = false,
  className = "",
  children,
}: {
  tone?: LobeBadgeTone;
  dot?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const palette: Record<LobeBadgeTone, { bg: string; fg: string; dotColor: string }> = {
    neutral: {
      bg: "var(--lbe-bg-subtle)",
      fg: "var(--lbe-ink-secondary)",
      dotColor: "var(--lbe-ink-muted)",
    },
    positive: {
      bg: "var(--lbe-positive-soft)",
      fg: "var(--lbe-positive-ink)",
      dotColor: "var(--lbe-positive)",
    },
    warning: {
      bg: "var(--lbe-warning-soft)",
      fg: "var(--lbe-warning-ink)",
      dotColor: "var(--lbe-warning)",
    },
    danger: {
      bg: "var(--lbe-danger-soft)",
      fg: "var(--lbe-danger-ink)",
      dotColor: "var(--lbe-danger)",
    },
    info: {
      bg: "var(--lbe-info-soft)",
      fg: "var(--lbe-info-ink)",
      dotColor: "var(--lbe-info)",
    },
  };
  const p = palette[tone];

  return (
    <span
      style={{
        backgroundColor: p.bg,
        color: p.fg,
        border: "1px solid var(--lbe-border)",
        borderRadius: "var(--lbe-radius-pill)",
      }}
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap ${className}`}
    >
      {dot ? (
        <span
          style={{ backgroundColor: p.dotColor }}
          className="h-1.5 w-1.5 shrink-0 rounded-full"
          aria-hidden="true"
        />
      ) : null}
      <span>{children}</span>
    </span>
  );
}

export interface LobeTextFieldProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "size"
> {
  label?: string;
  hint?: string;
  error?: string | null;
  mono?: boolean;
  trailing?: React.ReactNode;
}

export function LobeTextField({
  id,
  label,
  hint,
  error,
  mono = false,
  trailing,
  disabled,
  className = "",
  ...rest
}: LobeTextFieldProps) {
  const autoId = React.useId();
  const fieldId = id ?? autoId;
  const errId = `${fieldId}-error`;
  const hintId = `${fieldId}-hint`;
  const hasError = Boolean(error);

  return (
    <div className={`min-w-0 space-y-1.5 ${className}`}>
      {label ? (
        <label
          htmlFor={fieldId}
          style={{ color: "var(--lbe-ink)" }}
          className="block text-xs font-medium"
        >
          {label}
        </label>
      ) : null}
      <div
        style={{
          backgroundColor: "var(--lbe-bg-panel)",
          border: "1px solid var(--lbe-border-strong)",
          borderRadius: "var(--lbe-radius-sm)",
        }}
        className={`lbe-input-shell flex items-center gap-2 px-3 py-2 ${
          hasError ? "lbe-input-error" : ""
        } ${disabled ? "opacity-50" : ""}`}
      >
        <input
          id={fieldId}
          disabled={disabled}
          aria-invalid={hasError || undefined}
          aria-describedby={hasError ? errId : hint ? hintId : undefined}
          style={{
            color: "var(--lbe-ink)",
            fontFamily: mono ? "var(--lbe-font-mono)" : "var(--lbe-font-sans)",
          }}
          className="w-full min-w-0 bg-transparent text-xs outline-none placeholder:text-[var(--lbe-ink-muted)] disabled:cursor-not-allowed sm:text-[13px]"
          {...rest}
        />
        {trailing ? <div className="shrink-0">{trailing}</div> : null}
      </div>
      {hasError ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--lbe-danger-ink)" }}
          className="flex items-start gap-1.5 text-[11px] leading-snug"
        >
          <LobeIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} style={{ color: "var(--lbe-ink-muted)" }} className="text-[11px]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function LobeSwitch({
  checked,
  onCheckedChange,
  disabled = false,
  label,
}: {
  checked: boolean;
  onCheckedChange: (next: boolean) => void;
  disabled?: boolean;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onCheckedChange(!checked)}
      style={{
        backgroundColor: checked ? "var(--lbe-primary)" : "var(--lbe-bg-subtle)",
        border: "1px solid var(--lbe-border-strong)",
      }}
      className={`lbe-btn-motion lbe-focus-ring relative inline-flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 ${
        disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
      }`}
    >
      <span
        style={{
          backgroundColor: checked ? "var(--lbe-ink-on-primary)" : "var(--lbe-ink-muted)",
          transform: checked ? "translateX(16px)" : "translateX(0px)",
          transition: "transform var(--lbe-dur-fast) var(--lbe-ease-studio)",
        }}
        className="block h-3.5 w-3.5 rounded-full"
      />
    </button>
  );
}

export function LobeTokenMeter({
  used,
  limit,
  inputTokens,
  outputTokens,
  locale = "zh",
}: {
  used: number;
  limit: number;
  inputTokens?: number;
  outputTokens?: number;
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const pct = Math.min(100, Math.round((used / Math.max(1, limit)) * 100));
  const barColor =
    pct >= 90 ? "var(--lbe-danger)" : pct >= 75 ? "var(--lbe-warning)" : "var(--lbe-primary)";

  return (
    <div
      style={{
        backgroundColor: "var(--lbe-bg-panel)",
        border: "1px solid var(--lbe-border)",
        borderRadius: "var(--lbe-radius-sm)",
      }}
      className="lbe-tabular space-y-2 p-3"
    >
      <div className="flex items-center justify-between gap-2 text-[11px]">
        <span style={{ color: "var(--lbe-ink-secondary)" }} className="font-medium">
          {isZh ? "上下文 Token 占用" : "Context Window"}
        </span>
        <span
          style={{ fontFamily: "var(--lbe-font-mono)", color: "var(--lbe-ink)" }}
          className="font-medium"
        >
          {used.toLocaleString()} / {limit.toLocaleString()} ({pct}%)
        </span>
      </div>
      <div
        style={{
          backgroundColor: "var(--lbe-bg-subtle)",
          borderRadius: "var(--lbe-radius-pill)",
        }}
        className="h-1.5 w-full overflow-hidden"
      >
        <div
          style={{
            width: `${pct}%`,
            backgroundColor: barColor,
            transition: "width var(--lbe-dur-panel) var(--lbe-ease-studio)",
          }}
          className="h-full rounded-full"
        />
      </div>
      {inputTokens !== undefined && outputTokens !== undefined ? (
        <div
          style={{ fontFamily: "var(--lbe-font-mono)", color: "var(--lbe-ink-muted)" }}
          className="flex flex-wrap items-center justify-between gap-2 text-[10px]"
        >
          <span>
            {isZh ? "输入" : "IN"}: {inputTokens.toLocaleString()}
          </span>
          <span>
            {isZh ? "输出" : "OUT"}: {outputTokens.toLocaleString()}
          </span>
        </div>
      ) : null}
    </div>
  );
}

export function LobeToolAccordion({
  name,
  latencyMs,
  status = "success",
  argsJson,
  resultJson,
  defaultOpen = false,
  locale = "zh",
}: {
  name: string;
  latencyMs: number;
  status?: "success" | "running" | "error";
  argsJson: string;
  resultJson: string;
  defaultOpen?: boolean;
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [open, setOpen] = React.useState(defaultOpen);

  return (
    <div
      style={{
        backgroundColor: "var(--lbe-bg-panel)",
        border: "1px solid var(--lbe-border)",
        borderRadius: "var(--lbe-radius-sm)",
      }}
      className="overflow-hidden"
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="lbe-btn-motion lbe-focus-ring flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-2 text-left"
      >
        <span className="flex min-w-0 items-center gap-2">
          <LobeIcon
            icon={open ? ChevronDown : ChevronRight}
            size="xs"
            className="text-[var(--lbe-ink-muted)]"
          />
          <LobeIcon icon={Wrench} size="xs" className="text-[var(--lbe-info)]" />
          <span
            style={{ fontFamily: "var(--lbe-font-mono)", color: "var(--lbe-ink)" }}
            className="truncate text-[11px] font-medium"
          >
            {name}
          </span>
        </span>
        <span className="lbe-tabular flex shrink-0 items-center gap-2">
          <span
            style={{ fontFamily: "var(--lbe-font-mono)", color: "var(--lbe-ink-muted)" }}
            className="text-[10px]"
          >
            {latencyMs}ms
          </span>
          <LobeBadge
            tone={status === "success" ? "positive" : status === "error" ? "danger" : "info"}
            dot
          >
            {status === "success"
              ? isZh
                ? "完成"
                : "OK"
              : status === "error"
                ? isZh
                  ? "异常"
                  : "ERR"
                : isZh
                  ? "调用中"
                  : "RUN"}
          </LobeBadge>
        </span>
      </button>

      {open ? (
        <div
          style={{
            borderTop: "1px solid var(--lbe-border)",
            backgroundColor: "var(--lbe-bg-code)",
          }}
          className="lbe-msg-enter space-y-2.5 p-3"
        >
          <div className="space-y-1">
            <div
              style={{ color: "var(--lbe-ink-muted)" }}
              className="text-[10px] font-medium uppercase tracking-[0.08em]"
            >
              {isZh ? "请求参数 (Arguments)" : "Arguments"}
            </div>
            <pre
              style={{
                fontFamily: "var(--lbe-font-mono)",
                color: "var(--lbe-ink-secondary)",
                border: "1px solid var(--lbe-border)",
                borderRadius: "var(--lbe-radius-xs)",
              }}
              className="overflow-x-auto p-2 text-[11px] leading-relaxed"
            >
              {argsJson}
            </pre>
          </div>
          <div className="space-y-1">
            <div
              style={{ color: "var(--lbe-ink-muted)" }}
              className="text-[10px] font-medium uppercase tracking-[0.08em]"
            >
              {isZh ? "返回结果 (Output)" : "Output"}
            </div>
            <pre
              style={{
                fontFamily: "var(--lbe-font-mono)",
                color: "var(--lbe-ink)",
                border: "1px solid var(--lbe-border)",
                borderRadius: "var(--lbe-radius-xs)",
              }}
              className="overflow-x-auto p-2 text-[11px] leading-relaxed"
            >
              {resultJson}
            </pre>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default function LobePrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [simLoading, setSimLoading] = React.useState(false);
  const [apiKeySample, setApiKeySample] = React.useState("sk-bad-key");
  const [streamEnabled, setStreamEnabled] = React.useState(true);
  const [tokenUsage, setTokenUsage] = React.useState(42800);
  const [raceRun, setRaceRun] = React.useState(0);
  const [raceOn, setRaceOn] = React.useState(true);

  const keyInvalid = !apiKeySample.startsWith("sk-prism-") || apiKeySample.length < 18;

  const triggerRace = () => {
    setRaceOn(false);
    setRaceRun((r) => r + 1);
    window.setTimeout(() => setRaceOn(true), 60);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--lbe-bg-canvas)",
        color: "var(--lbe-ink)",
        fontFamily: "var(--lbe-font-sans)",
      }}
      className="lbe-ambient-hero min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Header */}
        <header
          style={{ borderBottom: "1px solid var(--lbe-border)" }}
          className="flex flex-col justify-between gap-4 pb-5 sm:flex-row sm:items-end"
        >
          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <PrismChatMark className="h-7 w-7" />
              <span
                style={{ fontFamily: "var(--lbe-font-mono)", color: "var(--lbe-ink-muted)" }}
                className="text-[11px] uppercase tracking-[0.12em]"
              >
                PRISMCHAT STUDIO · LOBE-UI PRIMITIVES
              </span>
            </div>
            <h1 className="text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
              {isZh ? "曜石黑 AI 工坊原语实验室" : "Obsidian AI Studio Primitives Lab"}
            </h1>
            <p
              style={{ color: "var(--lbe-ink-secondary)" }}
              className="max-w-2xl text-xs sm:text-sm"
            >
              {isZh
                ? "三阶哑光曜石层级、1px 半透明细线边框、单色银白主按钮、七态输入边界与可展开工具调用气泡。"
                : "Three-tier matte obsidian surfaces, 1px translucent hairlines, silver-white controls, 7-state boundaries, and tool-call accordions."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <LobeBadge tone="neutral">1px Hairline</LobeBadge>
            <LobeBadge tone="positive" dot>
              AA 4.5:1+
            </LobeBadge>
          </div>
        </header>

        {/* Row 1: Three-Tier Surfaces & Button Matrix */}
        <section className="grid gap-5 lg:grid-cols-12">
          <LobeCard surface="panel" className="min-w-0 space-y-4 p-5 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold">
                {isZh ? "1. 三阶哑光表面层级" : "1. Three-Tier Obsidian Surfaces"}
              </h2>
              <span
                style={{ fontFamily: "var(--lbe-font-mono)", color: "var(--lbe-ink-muted)" }}
                className="text-[11px]"
              >
                --lbe-bg-*
              </span>
            </div>
            <div className="space-y-2.5">
              {(
                [
                  {
                    token: "--lbe-bg-canvas",
                    bg: "var(--lbe-bg-canvas)",
                    label: isZh ? "画布基底 (Canvas)" : "Root Canvas",
                    hex: "#000000 / #ffffff",
                  },
                  {
                    token: "--lbe-bg-panel",
                    bg: "var(--lbe-bg-panel)",
                    label: isZh ? "侧栏与检视器 (Panel)" : "Rail & Inspector Panel",
                    hex: "#0e0e0e / #f8f8f8",
                  },
                  {
                    token: "--lbe-bg-card",
                    bg: "var(--lbe-bg-card)",
                    label: isZh ? "消息卡片 (Card)" : "Message & Preset Card",
                    hex: "#161616 / #ffffff",
                  },
                  {
                    token: "--lbe-bg-subtle",
                    bg: "var(--lbe-bg-subtle)",
                    label: isZh ? "药丸与微抬井 (Subtle)" : "Pill & Input Well",
                    hex: "#1e1e1e / #f1f1f1",
                  },
                ] as const
              ).map((tier) => (
                <div
                  key={tier.token}
                  style={{
                    backgroundColor: tier.bg,
                    border: "1px solid var(--lbe-border)",
                    borderRadius: "var(--lbe-radius-sm)",
                  }}
                  className="flex items-center justify-between gap-2 px-3 py-2.5 text-xs"
                >
                  <div className="min-w-0">
                    <div className="font-medium">{tier.label}</div>
                    <div
                      style={{ fontFamily: "var(--lbe-font-mono)", color: "var(--lbe-ink-muted)" }}
                      className="text-[10px]"
                    >
                      {tier.token}
                    </div>
                  </div>
                  <span
                    style={{
                      fontFamily: "var(--lbe-font-mono)",
                      color: "var(--lbe-ink-secondary)",
                    }}
                    className="shrink-0 text-[10px]"
                  >
                    {tier.hex}
                  </span>
                </div>
              ))}
            </div>
          </LobeCard>

          <LobeCard surface="card" className="min-w-0 space-y-4 p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold">
                {isZh ? "2. 单色主按钮与七态边界" : "2. Monochrome Controls & 7-State Boundaries"}
              </h2>
              <LobeButton variant="secondary" size="sm" onClick={() => setSimLoading((v) => !v)}>
                <LobeIcon icon={Sparkles} size="xs" />
                <span>
                  {simLoading
                    ? isZh
                      ? "结束加载模拟"
                      : "Stop Loading"
                    : isZh
                      ? "模拟推理加载"
                      : "Simulate Loading"}
                </span>
              </LobeButton>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <LobeButton variant="primary" loading={simLoading}>
                <span>{isZh ? "银白主按钮" : "Primary Silver"}</span>
              </LobeButton>
              <LobeButton variant="secondary">
                <LobeIcon icon={Cpu} size="xs" />
                <span>{isZh ? "细线次按钮" : "Secondary"}</span>
              </LobeButton>
              <LobeButton variant="ghost">
                <span>{isZh ? "幽灵操作" : "Ghost"}</span>
              </LobeButton>
              <LobeButton variant="danger">
                <span>{isZh ? "终止会话" : "Stop Run"}</span>
              </LobeButton>
              <LobeButton variant="primary" disabled>
                <span>{isZh ? "禁用态" : "Disabled"}</span>
              </LobeButton>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <LobeBadge tone="positive" dot>
                {isZh ? "已连接" : "Connected"}
              </LobeBadge>
              <LobeBadge tone="info" dot>
                {isZh ? "工具调用" : "Tool Ready"}
              </LobeBadge>
              <LobeBadge tone="warning" dot>
                {isZh ? "上下文 82%" : "82% Context"}
              </LobeBadge>
              <LobeBadge tone="danger" dot>
                {isZh ? "配额受限" : "Rate Limited"}
              </LobeBadge>
            </div>

            <div className="grid gap-4 pt-2 sm:grid-cols-2">
              <LobeTextField
                label={
                  isZh ? "API 密钥格式校验 (实时 Error 态)" : "API Key Validation (Live Error)"
                }
                value={apiKeySample}
                onChange={(e) => setApiKeySample(e.target.value)}
                mono
                placeholder="sk-prism-live-98a4..."
                error={
                  keyInvalid
                    ? isZh
                      ? "密钥须以 sk-prism- 开头且长度不少于 18 位。"
                      : "Key must start with sk-prism- and be at least 18 characters."
                    : null
                }
                hint={
                  isZh
                    ? "输入 sk-prism-demo-202601 即可通过校验"
                    : "Enter sk-prism-demo-202601 to clear validation"
                }
              />

              <div className="min-w-0 space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span style={{ color: "var(--lbe-ink-secondary)" }}>
                    {isZh ? "流式输出响应" : "Stream responses"}
                  </span>
                  <LobeSwitch
                    checked={streamEnabled}
                    onCheckedChange={setStreamEnabled}
                    label={isZh ? "流式输出响应" : "Stream responses"}
                  />
                </div>
                <div
                  style={{
                    backgroundColor: "var(--lbe-bg-panel)",
                    border: "1px solid var(--lbe-border)",
                    borderRadius: "var(--lbe-radius-sm)",
                  }}
                  className="space-y-2 p-3"
                >
                  {simLoading ? (
                    <>
                      <LobeSkeleton className="h-3.5 w-3/4" />
                      <LobeSkeleton className="h-3 w-1/2" />
                    </>
                  ) : (
                    <div className="flex items-center justify-between text-xs">
                      <span style={{ color: "var(--lbe-ink-secondary)" }}>
                        {isZh ? "推理通道就绪" : "Inference channel ready"}
                      </span>
                      <span
                        style={{ color: "var(--lbe-positive-ink)" }}
                        className="inline-flex items-center gap-1 font-medium"
                      >
                        <LobeIcon icon={Check} size="xs" />
                        <span>380ms</span>
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </LobeCard>
        </section>

        {/* Row 2: Token Meter & Tool Accordion */}
        <section className="grid gap-5 lg:grid-cols-12">
          <LobeCard surface="card" className="min-w-0 space-y-4 p-5 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold">
                {isZh ? "3. 上下文 Token 计量器" : "3. Context Token Meter"}
              </h2>
              <span
                style={{ fontFamily: "var(--lbe-font-mono)", color: "var(--lbe-ink-muted)" }}
                className="text-[11px]"
              >
                128K MAX
              </span>
            </div>
            <LobeTokenMeter
              used={tokenUsage}
              limit={128000}
              inputTokens={Math.round(tokenUsage * 0.78)}
              outputTokens={Math.round(tokenUsage * 0.22)}
              locale={locale}
            />
            <div className="flex flex-wrap gap-1.5">
              {[18400, 42800, 102400, 121600].map((v) => (
                <LobeButton
                  key={v}
                  variant={tokenUsage === v ? "primary" : "secondary"}
                  size="sm"
                  onClick={() => setTokenUsage(v)}
                >
                  <span style={{ fontFamily: "var(--lbe-font-mono)" }}>
                    {Math.round(v / 1000)}K
                  </span>
                </LobeButton>
              ))}
            </div>
          </LobeCard>

          <LobeCard surface="card" className="min-w-0 space-y-4 p-5 lg:col-span-7">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold">
                {isZh ? "4. 工具调用折叠气泡" : "4. Tool-Call Accordion Bubble"}
              </h2>
              <span className="inline-flex items-center gap-1 text-[11px] text-[var(--lbe-ink-muted)]">
                <LobeIcon icon={Terminal} size="xs" />
                <span>JSON Payload</span>
              </span>
            </div>
            <LobeToolAccordion
              name="prism.knowledge_retrieve"
              latencyMs={142}
              status="success"
              defaultOpen
              locale={locale}
              argsJson={`{\n  "collection": "architecture-rfc-2026",\n  "topK": 4,\n  "rerank": true\n}`}
              resultJson={`{\n  "hits": 4,\n  "topScore": 0.942,\n  "excerpt": "Multi-region streaming gateway uses 1px hairline obsidian panes."\n}`}
            />
          </LobeCard>
        </section>

        {/* Row 3: Motion Lab */}
        <LobeCard surface="panel" className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold">
                {isZh ? "5. 工坊微光动效曲线" : "5. Studio Motion Signature"}
              </h2>
              <p style={{ color: "var(--lbe-ink-muted)" }} className="text-xs">
                cubic-bezier(0.22, 1, 0.36, 1) · 140ms / 220ms / 320ms
              </p>
            </div>
            <LobeButton variant="secondary" size="sm" onClick={triggerRace}>
              <LobeIcon icon={raceRun > 0 ? RotateCcw : Play} size="xs" />
              <span>{isZh ? "重放曲线" : "Replay"}</span>
            </LobeButton>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { label: isZh ? "细线与按钮 (140ms)" : "Hairline Snap (140ms)", ms: 140 },
              { label: isZh ? "检视器抽屉 (220ms)" : "Inspector Glide (220ms)", ms: 220 },
              { label: isZh ? "流式消息入场 (320ms)" : "Stream Enter (320ms)", ms: 320 },
            ].map((track) => (
              <div
                key={`${track.label}-${raceRun}`}
                style={{
                  backgroundColor: "var(--lbe-bg-card)",
                  border: "1px solid var(--lbe-border)",
                  borderRadius: "var(--lbe-radius-sm)",
                }}
                className="space-y-2 p-3"
              >
                <div className="text-xs font-medium">{track.label}</div>
                <div
                  style={{ backgroundColor: "var(--lbe-bg-subtle)" }}
                  className="h-1.5 w-full overflow-hidden rounded-full"
                >
                  <div
                    style={{
                      width: raceOn ? "100%" : "12%",
                      backgroundColor: "var(--lbe-primary)",
                      transition: `width ${track.ms * 2.2}ms cubic-bezier(0.22, 1, 0.36, 1)`,
                    }}
                    className="h-full rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </LobeCard>
      </div>
    </div>
  );
}
