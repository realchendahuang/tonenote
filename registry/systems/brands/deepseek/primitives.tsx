import {
  AlertCircle,
  ArrowUp,
  Atom,
  Check,
  ChevronDown,
  ChevronRight,
  Globe,
  Paperclip,
  RotateCcw,
  Sparkles,
  Square,
  Terminal,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room DeepCompassMark geometric oceanic contour emblem.
 * Zero proprietary DeepSeek whale artwork.
 */
export function DeepCompassMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <circle cx="14" cy="14" r="11" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M8.5 16.4C10.3 12 13.4 9.6 18.6 9.1C17.8 14.3 15.4 17.5 10.8 19"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16.4" cy="11.6" r="1.65" fill="currentColor" />
    </svg>
  );
}

export interface DsModelSpec {
  id: "deepseek-chat" | "deepseek-reasoner" | "deepseek-flash";
  name: string;
  badge: { zh: string; en: string };
  contextWindow: string;
  inputHitPrice: string;
  inputMissPrice: string;
  outputPrice: string;
  note: { zh: string; en: string };
}

export const DS_MODELS: DsModelSpec[] = [
  {
    id: "deepseek-reasoner",
    name: "DeepSeek-R1",
    badge: { zh: "深度思考", en: "Reasoning" },
    contextWindow: "128K",
    inputHitPrice: "¥0.5",
    inputMissPrice: "¥2.0",
    outputPrice: "¥8.0",
    note: { zh: "显式思维链推理，适合数学、代码与复杂规划", en: "Explicit chain-of-thought for math, code, and planning" },
  },
  {
    id: "deepseek-chat",
    name: "DeepSeek-V3.2",
    badge: { zh: "通用主力", en: "General" },
    contextWindow: "128K",
    inputHitPrice: "¥0.2",
    inputMissPrice: "¥2.0",
    outputPrice: "¥3.0",
    note: { zh: "均衡响应速度与长文理解，支持工具调用与 JSON 输出", en: "Balanced latency and long-context fluency with tool calling" },
  },
  {
    id: "deepseek-flash",
    name: "DeepSeek-Flash",
    badge: { zh: "极速低成本", en: "Fast" },
    contextWindow: "128K",
    inputHitPrice: "¥0.1",
    inputMissPrice: "¥0.8",
    outputPrice: "¥1.6",
    note: { zh: "高频工程批处理、摘要抽取与实时交互优先", en: "High-throughput batch pipelines and low-latency workflows" },
  },
];

export type DsIconSize = "xs" | "sm" | "md" | "lg";

const ICON_PX: Record<DsIconSize, number> = {
  xs: 14,
  sm: 16,
  md: 18,
  lg: 20,
};

const ICON_STROKE: Record<DsIconSize, number> = {
  xs: 1.75,
  sm: 1.65,
  md: 1.65,
  lg: 1.55,
};

export function DsIcon({
  icon: Icon,
  size = "sm",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: DsIconSize;
  className?: string;
}) {
  return (
    <Icon
      size={ICON_PX[size]}
      strokeWidth={ICON_STROKE[size]}
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    />
  );
}

export function DsSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className={`ds-spinner shrink-0 ${className}`}
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1.8" />
      <path d="M14 8a6 6 0 0 0-6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function DsSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      className={`ds-skeleton ${className}`}
      style={{ borderRadius: "var(--ds-radius-sm)" }}
      aria-hidden="true"
    />
  );
}

export type DsButtonVariant = "primary" | "soft" | "outline" | "ghost" | "danger";

export function DsButton({
  variant = "primary",
  size = "md",
  pill = true,
  loading = false,
  disabled = false,
  className = "",
  style,
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: DsButtonVariant;
  size?: "sm" | "md" | "lg";
  pill?: boolean;
  loading?: boolean;
}) {
  const isDisabled = disabled || loading;

  const sizeClass =
    size === "sm"
      ? "h-8 px-3 text-[12.5px] gap-1.5"
      : size === "lg"
        ? "h-11 px-5 text-[14.5px] gap-2"
        : "h-9 px-4 text-[13.5px] gap-1.5";

  const variantStyle: React.CSSProperties =
    variant === "primary"
      ? {
          backgroundColor: "var(--ds-primary)",
          color: "var(--ds-primary-fg)",
          border: "1px solid transparent",
        }
      : variant === "soft"
        ? {
            backgroundColor: "var(--ds-primary-soft)",
            color: "var(--ds-primary-text)",
            border: "1px solid var(--ds-primary-border)",
          }
        : variant === "outline"
          ? {
              backgroundColor: "var(--ds-bg-elevated)",
              color: "var(--ds-ink)",
              border: "1px solid var(--ds-border)",
            }
          : variant === "danger"
            ? {
                backgroundColor: "var(--ds-danger-soft)",
                color: "var(--ds-danger-ink)",
                border: "1px solid var(--ds-border-danger)",
              }
            : {
                backgroundColor: "transparent",
                color: "var(--ds-ink-secondary)",
                border: "1px solid transparent",
              };

  return (
    <button
      type={rest.type ?? "button"}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={`ds-control inline-flex items-center justify-center font-medium select-none focus-visible:outline-none ${sizeClass} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer hover:opacity-90"
      } ${className}`}
      style={{
        fontFamily: "var(--ds-font-sans)",
        borderRadius: pill ? "var(--ds-radius-pill)" : "var(--ds-radius-sm)",
        ...variantStyle,
        ...style,
      }}
      {...rest}
    >
      {loading ? <DsSpinner size={size === "sm" ? 13 : 14} /> : null}
      {children}
    </button>
  );
}

/**
 * Signature DeepSeek composer toggle pill (DeepThink / Smart Search).
 * Active state shifts to --ds-primary-soft + --ds-primary-border + --ds-primary-text.
 */
export function DsTogglePill({
  active,
  onClick,
  icon,
  children,
  className = "",
}: {
  active: boolean;
  onClick: () => void;
  icon?: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`ds-control inline-flex h-8 cursor-pointer items-center gap-1.5 px-3 text-[12.5px] font-medium focus-visible:outline-none ${className}`}
      style={{
        fontFamily: "var(--ds-font-sans)",
        borderRadius: "var(--ds-radius-pill)",
        backgroundColor: active ? "var(--ds-primary-soft)" : "var(--ds-bg-elevated)",
        border: `1px solid ${active ? "var(--ds-primary-border)" : "var(--ds-border)"}`,
        color: active ? "var(--ds-primary-text)" : "var(--ds-ink)",
      }}
    >
      {icon ? <DsIcon icon={icon} size="xs" /> : null}
      <span>{children}</span>
    </button>
  );
}

/**
 * Signature DeepSeek circular blue Send / Stop action disc.
 */
export function DsSendButton({
  streaming = false,
  disabled = false,
  label,
  onClick,
}: {
  streaming?: boolean;
  disabled?: boolean;
  label: string;
  onClick?: () => void;
}) {
  const isDisabled = disabled && !streaming;
  return (
    <button
      type="button"
      aria-label={label}
      disabled={isDisabled}
      onClick={onClick}
      className={`ds-control inline-flex h-8 w-8 shrink-0 items-center justify-center focus-visible:outline-none ${
        isDisabled ? "cursor-not-allowed opacity-40" : "cursor-pointer hover:opacity-90"
      }`}
      style={{
        borderRadius: "var(--ds-radius-pill)",
        backgroundColor: "var(--ds-primary)",
        color: "var(--ds-primary-fg)",
      }}
    >
      {streaming ? (
        <Square size={11} fill="currentColor" strokeWidth={0} aria-hidden="true" />
      ) : (
        <ArrowUp size={16} strokeWidth={2.1} aria-hidden="true" />
      )}
    </button>
  );
}

/**
 * Signature collapsible DeepThink chain-of-thought reasoning block.
 */
export function DsThinkingTrace({
  durationSec,
  thinking = false,
  steps,
  defaultOpen = true,
  locale = "zh",
}: {
  durationSec: number;
  thinking?: boolean;
  steps: string[];
  defaultOpen?: boolean;
  locale?: "zh" | "en";
}) {
  const [open, setOpen] = React.useState(defaultOpen);
  const title = thinking
    ? locale === "zh"
      ? "正在深度思考…"
      : "Thinking deeply…"
    : locale === "zh"
      ? `已深度思考（用时 ${durationSec} 秒）`
      : `Thought for ${durationSec} seconds`;

  return (
    <div className="space-y-2">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="ds-control inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-[12.5px] font-medium focus-visible:outline-none"
        style={{
          borderRadius: "var(--ds-radius-sm)",
          backgroundColor: "var(--ds-bg-surface)",
          color: "var(--ds-ink-secondary)",
          border: "1px solid var(--ds-border-subtle)",
        }}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${thinking ? "ds-think-pulse" : ""}`}
          style={{ backgroundColor: "var(--ds-primary-text)" }}
        />
        <span>{title}</span>
        <DsIcon icon={open ? ChevronDown : ChevronRight} size="xs" />
      </button>

      {open ? (
        <div
          className="ds-msg-in space-y-2 border-l-2 pl-3.5 text-[13.5px] leading-[1.68]"
          style={{
            borderColor: "var(--ds-cot-rail)",
            color: "var(--ds-ink-secondary)",
          }}
        >
          {steps.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function DsTextField({
  id,
  label,
  hint,
  error,
  pill = false,
  prefix,
  suffix,
  className = "",
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label?: string;
  hint?: string;
  error?: string;
  pill?: boolean;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
}) {
  const hasError = Boolean(error);
  const describedBy = hasError ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <div className="space-y-1.5">
      {label ? (
        <label
          htmlFor={id}
          className="block text-[13px] font-medium"
          style={{ color: "var(--ds-ink)" }}
        >
          {label}
        </label>
      ) : null}
      <div
        className={`ds-composer-ring flex items-center gap-2 px-3.5 ${
          hasError ? "ds-input-error" : ""
        }`}
        style={{
          borderRadius: pill ? "var(--ds-radius-pill)" : "var(--ds-radius-sm)",
          backgroundColor: "var(--ds-bg-surface)",
          border: `1px solid ${hasError ? "var(--ds-danger)" : "var(--ds-border)"}`,
        }}
      >
        {prefix ? (
          <span
            className="shrink-0 text-[13.5px] font-medium"
            style={{ color: "var(--ds-ink)" }}
          >
            {prefix}
          </span>
        ) : null}
        <input
          id={id}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy}
          className={`h-10 min-w-0 flex-1 bg-transparent text-[13.5px] focus:outline-none ${className}`}
          style={{
            fontFamily: "var(--ds-font-sans)",
            color: "var(--ds-ink)",
          }}
          {...rest}
        />
        {suffix ? <div className="shrink-0">{suffix}</div> : null}
      </div>
      {hasError ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="flex items-center gap-1.5 text-[12px]"
          style={{ color: "var(--ds-danger-ink)" }}
        >
          <DsIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-[12px]" style={{ color: "var(--ds-ink-muted)" }}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export type DsBadgeTone = "neutral" | "brand" | "success" | "warning" | "danger";

export function DsBadge({
  tone = "neutral",
  children,
  className = "",
}: {
  tone?: DsBadgeTone;
  children: React.ReactNode;
  className?: string;
}) {
  const toneStyle: React.CSSProperties =
    tone === "brand"
      ? {
          backgroundColor: "var(--ds-primary-soft)",
          color: "var(--ds-primary-text)",
          border: "1px solid var(--ds-primary-border)",
        }
      : tone === "success"
        ? {
            backgroundColor: "var(--ds-success-soft)",
            color: "var(--ds-success-ink)",
            border: "1px solid transparent",
          }
        : tone === "warning"
          ? {
              backgroundColor: "var(--ds-warning-soft)",
              color: "var(--ds-warning-ink)",
              border: "1px solid transparent",
            }
          : tone === "danger"
            ? {
                backgroundColor: "var(--ds-danger-soft)",
                color: "var(--ds-danger-ink)",
                border: "1px solid var(--ds-border-danger)",
              }
            : {
                backgroundColor: "var(--ds-bg-subtle)",
                color: "var(--ds-ink-secondary)",
                border: "1px solid var(--ds-border-subtle)",
              };

  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-[11.5px] font-medium ${className}`}
      style={{
        borderRadius: "var(--ds-radius-pill)",
        ...toneStyle,
      }}
    >
      {children}
    </span>
  );
}

export function DsSwitch({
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
      <div className="min-w-0 space-y-0.5">
        <div className="text-[13.5px] font-medium" style={{ color: "var(--ds-ink)" }}>
          {label}
        </div>
        {description ? (
          <div className="text-[12.5px] leading-[1.5]" style={{ color: "var(--ds-ink-muted)" }}>
            {description}
          </div>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`ds-control relative mt-0.5 inline-flex h-6 w-10 shrink-0 items-center p-0.5 focus-visible:outline-none ${
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        }`}
        style={{
          borderRadius: "var(--ds-radius-pill)",
          backgroundColor: checked ? "var(--ds-primary)" : "var(--ds-border-strong)",
        }}
      >
        <span
          className="block h-5 w-5 transition-transform duration-150"
          style={{
            borderRadius: "var(--ds-radius-pill)",
            backgroundColor: "var(--ds-primary-fg)",
            transform: checked ? "translateX(16px)" : "translateX(0px)",
          }}
        />
      </button>
    </div>
  );
}

export function DsCard({
  elevated = false,
  className = "",
  style,
  children,
}: {
  elevated?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`p-5 ${className}`}
      style={{
        backgroundColor: elevated ? "var(--ds-bg-elevated)" : "var(--ds-bg-surface)",
        border: "1px solid var(--ds-border)",
        borderRadius: "var(--ds-radius-lg)",
        boxShadow: elevated ? "var(--ds-shadow-card)" : "none",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* ==========================================================================
 * Interactive Primitives Showcase (Rendered in ToneNote "原语 / Primitives" tab)
 * ========================================================================== */
export default function DeepSeekPrimitives({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [deepThink, setDeepThink] = React.useState(true);
  const [webSearch, setWebSearch] = React.useState(false);
  const [streaming, setStreaming] = React.useState(false);
  const [loadingBtn, setLoadingBtn] = React.useState(false);
  const [cacheOpt, setCacheOpt] = React.useState(true);
  const [streamDemo, setStreamDemo] = React.useState(false);
  const [apiAlias, setApiAlias] = React.useState("prod-reasoner-east");
  const [phoneVal, setPhoneVal] = React.useState("13800");
  const phoneError =
    phoneVal.length > 0 && phoneVal.length < 11
      ? isZh
        ? "请输入完整的 11 位中国大陆手机号"
        : "Enter a valid 11-digit mobile number"
      : undefined;

  const triggerLoading = () => {
    setLoadingBtn(true);
    window.setTimeout(() => setLoadingBtn(false), 1100);
  };

  return (
    <div
      className="min-h-full px-4 pt-8 pb-24 sm:px-8"
      style={{
        backgroundColor: "var(--ds-bg-canvas)",
        color: "var(--ds-ink)",
        fontFamily: "var(--ds-font-sans)",
      }}
    >
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Header */}
        <header
          className="flex flex-wrap items-center justify-between gap-4 border-b pb-6"
          style={{ borderColor: "var(--ds-border)" }}
        >
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center"
              style={{
                borderRadius: "var(--ds-radius-md)",
                backgroundColor: "var(--ds-primary-soft)",
                color: "var(--ds-primary-text)",
                border: "1px solid var(--ds-primary-border)",
              }}
            >
              <DeepCompassMark className="h-6 w-6" />
            </div>
            <div>
              <h1
                className="text-[20px] font-semibold tracking-[-0.02em]"
                style={{ fontFamily: "var(--ds-font-display)", color: "var(--ds-ink-display)" }}
              >
                {isZh ? "DeepSeek 核心原语" : "DeepSeek Core Primitives"}
              </h1>
              <p className="text-[13px]" style={{ color: "var(--ds-ink-muted)" }}>
                {isZh
                  ? "冷蓝中性阶梯、深度思考胶囊开关、可折叠思维链与七态交互边界"
                  : "Bluish-neutral surface ladder, DeepThink pill controls, reasoning rail, and states"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <DsBadge tone="brand">DM Sans · Inter</DsBadge>
            <DsBadge tone="neutral">JetBrains Mono</DsBadge>
            <DsBadge tone="success">{isZh ? "上下文缓存就绪" : "Cache Ready"}</DsBadge>
          </div>
        </header>

        {/* 1. Color & Surface Ladder */}
        <section className="space-y-3">
          <h2 className="text-[14px] font-semibold" style={{ color: "var(--ds-ink)" }}>
            {isZh ? "冷蓝中性表面与品牌色阶" : "Bluish-Neutral Surfaces & Brand Scale"}
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { name: "Canvas", cssVar: "--ds-bg-canvas", hex: "#FFFFFF / #151517" },
              { name: "Sidebar", cssVar: "--ds-bg-sidebar", hex: "#F9FAFB / #1B1B1C" },
              { name: "Surface", cssVar: "--ds-bg-surface", hex: "#F5F6F7 / #232324" },
              { name: "Ice Tint", cssVar: "--ds-primary-soft", hex: "#EDF3FE / #283142" },
              { name: "Primary", cssVar: "--ds-primary", hex: "#3964FE / #5686FE" },
              { name: "Display Ink", cssVar: "--ds-ink-display", hex: "#152443 / #F9FAFB" },
            ].map((item) => (
              <div
                key={item.name}
                className="overflow-hidden border"
                style={{
                  borderColor: "var(--ds-border)",
                  borderRadius: "var(--ds-radius-md)",
                  backgroundColor: "var(--ds-bg-elevated)",
                }}
              >
                <div className="h-14 w-full" style={{ backgroundColor: `var(${item.cssVar})` }} />
                <div className="space-y-0.5 p-2.5">
                  <div className="text-[12px] font-medium" style={{ color: "var(--ds-ink)" }}>
                    {item.name}
                  </div>
                  <div
                    className="ds-tabular font-mono text-[10.5px]"
                    style={{ color: "var(--ds-ink-muted)" }}
                  >
                    {item.hex}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Signature Composer Capsule & Buttons */}
        <div className="grid gap-5 lg:grid-cols-2">
          <DsCard elevated className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[14px] font-semibold" style={{ color: "var(--ds-ink)" }}>
                {isZh ? "深度思考与联网输入舱" : "DeepThink & Search Composer"}
              </h2>
              <DsBadge tone="brand">24px Capsule</DsBadge>
            </div>

            <div
              className="ds-composer-ring space-y-3 p-3.5"
              style={{
                borderRadius: "var(--ds-radius-composer)",
                backgroundColor: "var(--ds-bg-surface)",
                border: "1px solid var(--ds-border)",
                boxShadow: "var(--ds-shadow-composer)",
              }}
            >
              <div className="px-1 text-[13.5px]" style={{ color: "var(--ds-ink-body)" }}>
                {isZh
                  ? "比较 MoE 稀疏路由在长上下文推理中的显存带宽瓶颈。"
                  : "Compare MoE sparse routing memory-bandwidth bottlenecks in long-context reasoning."}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <DsTogglePill active={deepThink} onClick={() => setDeepThink((v) => !v)} icon={Atom}>
                    {isZh ? "深度思考" : "DeepThink"}
                  </DsTogglePill>
                  <DsTogglePill
                    active={webSearch}
                    onClick={() => setWebSearch((v) => !v)}
                    icon={Globe}
                  >
                    {isZh ? "智能搜索" : "Search"}
                  </DsTogglePill>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={isZh ? "上传附件" : "Attach file"}
                    className="ds-control inline-flex h-8 w-8 cursor-pointer items-center justify-center"
                    style={{
                      borderRadius: "var(--ds-radius-pill)",
                      color: "var(--ds-ink-secondary)",
                    }}
                  >
                    <DsIcon icon={Paperclip} size="sm" />
                  </button>
                  <DsSendButton
                    streaming={streaming}
                    label={streaming ? (isZh ? "停止生成" : "Stop") : isZh ? "发送" : "Send"}
                    onClick={() => setStreaming((v) => !v)}
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <DsButton variant="primary" loading={loadingBtn} onClick={triggerLoading}>
                {isZh ? "创建密钥" : "Create Key"}
              </DsButton>
              <DsButton variant="soft">{isZh ? "复制 Markdown" : "Copy Markdown"}</DsButton>
              <DsButton variant="outline">{isZh ? "接口文档" : "API Docs"}</DsButton>
              <DsButton variant="ghost" size="sm">
                <DsIcon icon={RotateCcw} size="xs" />
                {isZh ? "重置" : "Reset"}
              </DsButton>
              <DsButton variant="danger" size="sm">
                {isZh ? "吊销" : "Revoke"}
              </DsButton>
              <DsButton variant="primary" disabled size="sm">
                {isZh ? "已禁用" : "Disabled"}
              </DsButton>
            </div>
          </DsCard>

          {/* 3. Collapsible Reasoning Trace */}
          <DsCard elevated className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[14px] font-semibold" style={{ color: "var(--ds-ink)" }}>
                {isZh ? "可折叠思维链轨道" : "Collapsible Chain-of-Thought"}
              </h2>
              <DsButton
                variant="outline"
                size="sm"
                onClick={() => setStreamDemo((prev) => !prev)}
              >
                <DsIcon icon={Sparkles} size="xs" />
                {streamDemo ? (isZh ? "结束思考态" : "Finish") : isZh ? "演示思考脉冲" : "Pulse"}
              </DsButton>
            </div>

            <DsThinkingTrace
              locale={locale}
              durationSec={14}
              thinking={streamDemo}
              steps={
                isZh
                  ? [
                      "先拆解问题：MoE 架构在 Decode 阶段受限于 HBM 显存带宽而非 FLOPs，关键变量是激活参数占比与 KV Cache 压缩比。",
                      "结合 MLA（多头潜在注意力）将 KV 投影到低维潜空间后，长上下文内存占用可显著下降，同时保持注意力表达能力。",
                    ]
                  : [
                      "Decompose the bottleneck: autoregressive decoding in MoE models is HBM bandwidth-bound rather than compute-bound.",
                      "Pairing Multi-Head Latent Attention (MLA) compresses KV cache footprint dramatically while preserving long-context recall.",
                    ]
              }
            />

            <div className="space-y-1.5 pt-1 text-[14px] leading-[1.68]" style={{ color: "var(--ds-ink-body)" }}>
              <p>
                {isZh
                  ? "结论：在 128K 上下文窗口下，决定吞吐的核心在于 KV Cache 压缩与专家并行通信重叠，而非单卡峰值算力。"
                  : "Conclusion: At 128K context length, throughput hinges on KV-cache compression and overlapping all-to-all expert dispatch."}
              </p>
            </div>
          </DsCard>
        </div>

        {/* 4. Pill & Box Inputs, Switch, Status & Skeleton */}
        <div className="grid gap-5 lg:grid-cols-2">
          <DsCard elevated className="space-y-4">
            <h2 className="text-[14px] font-semibold" style={{ color: "var(--ds-ink)" }}>
              {isZh ? "全胶囊与表单校验态" : "Full-Pill & Validated Inputs"}
            </h2>
            <DsTextField
              id="ds-prim-phone"
              pill
              prefix="+86"
              value={phoneVal}
              onChange={(e) => setPhoneVal(e.target.value)}
              label={isZh ? "手机号登录输入框（实时校验）" : "Pill Mobile Input (Live Validation)"}
              placeholder={isZh ? "请输入手机号" : "Enter phone number"}
              error={phoneError}
              suffix={
                <span className="text-[12.5px] font-medium" style={{ color: "var(--ds-primary-text)" }}>
                  {isZh ? "发送验证码" : "Send code"}
                </span>
              }
            />
            <DsTextField
              id="ds-prim-key"
              value={apiAlias}
              onChange={(e) => setApiAlias(e.target.value)}
              label={isZh ? "API 密钥备注" : "API Key Label"}
              hint={isZh ? "用于区分环境与统计上下文缓存命中率" : "Tag environments to monitor context cache hit rates"}
              suffix={<DsIcon icon={Check} size="xs" className="opacity-70" />}
            />
          </DsCard>

          <DsCard elevated className="space-y-4">
            <h2 className="text-[14px] font-semibold" style={{ color: "var(--ds-ink)" }}>
              {isZh ? "开关、模型规格与加载骨架" : "Controls, Models & Loading Skeleton"}
            </h2>
            <DsSwitch
              checked={cacheOpt}
              onChange={setCacheOpt}
              label={isZh ? "自动启用上下文硬盘缓存" : "Automatic Context Disk Caching"}
              description={
                isZh
                  ? "重复前缀请求自动命中缓存，输入费用显著降低"
                  : "Reuse repeated prompt prefixes automatically for lower input cost"
              }
            />
            <div
              className="space-y-2 border-t pt-3.5"
              style={{ borderColor: "var(--ds-border)" }}
            >
              <div className="flex items-center gap-2 text-[12px]" style={{ color: "var(--ds-ink-muted)" }}>
                <DsIcon icon={Terminal} size="xs" />
                <span>{isZh ? "响应流骨架占位" : "Streaming Response Placeholder"}</span>
              </div>
              <DsSkeleton className="h-3.5 w-5/6" />
              <DsSkeleton className="h-3.5 w-3/4" />
              <DsSkeleton className="h-3.5 w-1/2" />
            </div>
          </DsCard>
        </div>
      </div>
    </div>
  );
}
