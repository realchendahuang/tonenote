import {
  AlertCircle,
  ArrowUp,
  Brain,
  Check,
  ChevronDown,
  ChevronRight,
  Code2,
  Eye,
  Layers,
  Paperclip,
  RotateCcw,
  Sparkles,
  Square,
  Terminal,
  Zap,
} from "lucide-react";
import * as React from "react";

/**
 * Minimal hexagonal violet-indigo prism knot emblem.
 */
export function QwenPrismMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <polygon
        points="14,2.5 24,8.25 24,19.75 14,25.5 4,19.75 4,8.25"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M14 2.5V14M14 14L24 19.75M14 14L4 19.75"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polygon points="14,9.4 18.2,11.8 18.2,16.6 14,19 9.8,16.6 9.8,11.8" fill="currentColor" />
    </svg>
  );
}

export type QwModelId = "qwen3-max" | "qwen3-coder" | "qwen-vl" | "qwq-thinking";
export type QwThinkingBudget = 0 | 4 | 16 | 32;

export const QW_BUDGET_STEPS: readonly QwThinkingBudget[] = [0, 4, 16, 32] as const;

export interface QwModelSpec {
  id: QwModelId;
  name: string;
  apiId: string;
  badge: { zh: string; en: string };
  contextWindow: string;
  license: string;
  activeParams: string;
  defaultBudget: QwThinkingBudget;
  capability: { zh: string; en: string };
  note: { zh: string; en: string };
}

export const QW_MODELS: QwModelSpec[] = [
  {
    id: "qwen3-max",
    name: "Qwen3-Max",
    apiId: "qwen3-max-latest",
    badge: { zh: "混合思考主力", en: "Hybrid Flagship" },
    contextWindow: "256K",
    license: "DashScope / Apache-2.0",
    activeParams: "MoE Flagship",
    defaultBudget: 16,
    capability: { zh: "综合推理 · Artifacts 生成", en: "General Reasoning & Artifacts" },
    note: {
      zh: "支持按需调节思考预算，兼顾即时问答、复杂规划与交互式网页生成。",
      en: "Tunable hybrid thinking budget balancing instant answers, planning, and interactive Artifacts.",
    },
  },
  {
    id: "qwen3-coder",
    name: "Qwen3-Coder",
    apiId: "qwen3-coder-480b-a35b",
    badge: { zh: "开源代码专精", en: "Open Coder" },
    contextWindow: "256K",
    license: "Apache-2.0",
    activeParams: "35B Active / 480B",
    defaultBudget: 16,
    capability: { zh: "仓级重构 · 实时预览工坊", en: "Repo Refactor & Live Preview" },
    note: {
      zh: "面向仓库级重构、端到端前端组件生成与工具调用的高吞吐代码模型。",
      en: "Repository-scale refactoring, live HTML/React component generation, and agentic tool use.",
    },
  },
  {
    id: "qwen-vl",
    name: "Qwen-VL",
    apiId: "qwen2.5-vl-72b-instruct",
    badge: { zh: "多模态视觉", en: "Multimodal Vision" },
    contextWindow: "128K",
    license: "Apache-2.0",
    activeParams: "72B Vision-Lang",
    defaultBudget: 4,
    capability: { zh: "图表解析 · UI 视觉定位", en: "Charts, Docs & UI Grounding" },
    note: {
      zh: "高分辨率表格、架构图、代码截图与页面布局结构化提取。",
      en: "High-resolution chart parsing, architecture diagrams, and structured UI extraction.",
    },
  },
  {
    id: "qwq-thinking",
    name: "QwQ-Thinking",
    apiId: "qwq-32b",
    badge: { zh: "深度推理", en: "Deep Reasoning" },
    contextWindow: "128K",
    license: "Apache-2.0",
    activeParams: "32B Dense",
    defaultBudget: 32,
    capability: { zh: "数学证明 · 算法推导", en: "Math & Algorithmic Proofs" },
    note: {
      zh: "轻量高密度 32B 开源推理模型，适合本地 vLLM/Ollama 深度链式验证。",
      en: "Compact 32B open-weight reasoning model tuned for local vLLM/Ollama verification.",
    },
  },
];

export type QwIconSize = "xs" | "sm" | "md" | "lg";

const ICON_PX: Record<QwIconSize, number> = {
  xs: 14,
  sm: 16,
  md: 18,
  lg: 20,
};

const ICON_STROKE: Record<QwIconSize, number> = {
  xs: 1.75,
  sm: 1.65,
  md: 1.65,
  lg: 1.55,
};

export function QwIcon({
  icon: Icon,
  size = "sm",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: QwIconSize;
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

export function QwSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className={`qw-spinner shrink-0 ${className}`}
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1.8" />
      <path d="M14 8a6 6 0 0 0-6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function QwSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      className={`qw-skeleton ${className}`}
      style={{ borderRadius: "var(--qw-radius-sm)" }}
      aria-hidden="true"
    />
  );
}

export type QwButtonVariant = "primary" | "soft" | "outline" | "ghost" | "danger";

export function QwButton({
  variant = "primary",
  size = "md",
  pill = false,
  loading = false,
  disabled = false,
  className = "",
  style,
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: QwButtonVariant;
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
          backgroundColor: "var(--qw-primary)",
          color: "var(--qw-primary-fg)",
          border: "1px solid transparent",
        }
      : variant === "soft"
        ? {
            backgroundColor: "var(--qw-primary-soft)",
            color: "var(--qw-primary-text)",
            border: "1px solid var(--qw-primary-border)",
          }
        : variant === "outline"
          ? {
              backgroundColor: "var(--qw-bg-elevated)",
              color: "var(--qw-ink)",
              border: "1px solid var(--qw-border)",
            }
          : variant === "danger"
            ? {
                backgroundColor: "var(--qw-danger-soft)",
                color: "var(--qw-danger-ink)",
                border: "1px solid var(--qw-border-danger)",
              }
            : {
                backgroundColor: "transparent",
                color: "var(--qw-ink-secondary)",
                border: "1px solid transparent",
              };

  return (
    <button
      type={rest.type ?? "button"}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={`qw-control inline-flex items-center justify-center font-medium select-none focus-visible:outline-none ${sizeClass} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer hover:opacity-90"
      } ${className}`}
      style={{
        fontFamily: "var(--qw-font-sans)",
        borderRadius: pill ? "var(--qw-radius-pill)" : "var(--qw-radius-sm)",
        ...variantStyle,
        ...style,
      }}
      {...rest}
    >
      {loading ? <QwSpinner size={size === "sm" ? 13 : 14} /> : null}
      {children}
    </button>
  );
}

/**
 * Signature Qwen model selector pill (Qwen3-Max / Qwen3-Coder / Qwen-VL / QwQ-Thinking).
 */
export function QwModelPill({
  model,
  active,
  onClick,
  compact = false,
  className = "",
}: {
  model: QwModelSpec;
  active: boolean;
  onClick: () => void;
  compact?: boolean;
  className?: string;
}) {
  const IconComp =
    model.id === "qwen3-coder"
      ? Code2
      : model.id === "qwen-vl"
        ? Eye
        : model.id === "qwq-thinking"
          ? Brain
          : Sparkles;

  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`qw-control inline-flex cursor-pointer items-center gap-1.5 font-medium whitespace-nowrap focus-visible:outline-none ${
        compact ? "h-8 px-2.5 text-[12px]" : "h-9 px-3.5 text-[13px]"
      } ${className}`}
      style={{
        fontFamily: "var(--qw-font-sans)",
        borderRadius: "var(--qw-radius-pill)",
        backgroundColor: active ? "var(--qw-primary-soft)" : "var(--qw-bg-elevated)",
        border: `1px solid ${active ? "var(--qw-primary-border)" : "var(--qw-border)"}`,
        color: active ? "var(--qw-primary-text)" : "var(--qw-ink-secondary)",
      }}
    >
      <QwIcon icon={IconComp} size="xs" />
      <span>{model.name}</span>
      {!compact ? (
        <span
          className="qw-tabular hidden font-mono text-[10.5px] sm:inline"
          style={{ color: active ? "var(--qw-primary-text)" : "var(--qw-ink-muted)" }}
        >
          {model.contextWindow}
        </span>
      ) : null}
    </button>
  );
}

/**
 * Signature Qwen3 hybrid Thinking-Budget control (0K / 4K / 16K / 32K tokens).
 */
export function QwThinkingBudgetSlider({
  value,
  onChange,
  locale = "zh",
  compact = false,
  className = "",
}: {
  value: QwThinkingBudget;
  onChange: (next: QwThinkingBudget) => void;
  locale?: "zh" | "en";
  compact?: boolean;
  className?: string;
}) {
  const isZh = locale === "zh";
  const stepIndex = Math.max(0, QW_BUDGET_STEPS.indexOf(value));

  const modeCaption =
    value === 0
      ? isZh
        ? "直出模式 · 零推理开销"
        : "Direct · Zero thinking tokens"
      : value === 4
        ? isZh
          ? "轻量思考 · 4K 预算"
          : "Light thinking · 4K cap"
        : value === 16
          ? isZh
            ? "均衡深度 · 16K 预算"
            : "Balanced depth · 16K cap"
          : isZh
            ? "极限推演 · 32K 预算"
            : "Extended reasoning · 32K cap";

  if (compact) {
    return (
      <div
        className={`inline-flex items-center gap-1.5 px-2 py-1 ${className}`}
        style={{
          borderRadius: "var(--qw-radius-pill)",
          backgroundColor: value > 0 ? "var(--qw-primary-soft)" : "var(--qw-bg-surface)",
          border: `1px solid ${value > 0 ? "var(--qw-primary-border)" : "var(--qw-border)"}`,
        }}
      >
        <span
          className="inline-flex items-center gap-1 pl-1 text-[11.5px] font-medium"
          style={{ color: value > 0 ? "var(--qw-primary-text)" : "var(--qw-ink-secondary)" }}
        >
          <QwIcon icon={value > 0 ? Brain : Zap} size="xs" />
          <span className="hidden sm:inline">{isZh ? "思考预算" : "Budget"}</span>
        </span>
        <div
          className="inline-flex items-center gap-0.5 p-0.5"
          role="radiogroup"
          aria-label={isZh ? "思考预算档位" : "Thinking budget tier"}
          style={{
            borderRadius: "var(--qw-radius-pill)",
            backgroundColor: "var(--qw-bg-elevated)",
          }}
        >
          {QW_BUDGET_STEPS.map((tier) => {
            const active = tier === value;
            return (
              <button
                key={tier}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onChange(tier)}
                className="qw-control qw-tabular cursor-pointer px-2 py-0.5 font-mono text-[11px] font-medium focus-visible:outline-none"
                style={{
                  borderRadius: "var(--qw-radius-pill)",
                  backgroundColor: active ? "var(--qw-primary)" : "transparent",
                  color: active ? "var(--qw-primary-fg)" : "var(--qw-ink-muted)",
                }}
              >
                {tier}K
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`space-y-3 p-3.5 ${className}`}
      style={{
        borderRadius: "var(--qw-radius-md)",
        backgroundColor: "var(--qw-bg-surface)",
        border: "1px solid var(--qw-border)",
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span style={{ color: "var(--qw-primary-text)" }}>
            <QwIcon icon={value > 0 ? Brain : Zap} size="sm" />
          </span>
          <span className="text-[13px] font-semibold" style={{ color: "var(--qw-ink)" }}>
            {isZh ? "思考预算控制" : "Thinking Budget"}
          </span>
        </div>
        <span
          className="qw-tabular px-2 py-0.5 font-mono text-[11.5px] font-medium"
          style={{
            borderRadius: "var(--qw-radius-pill)",
            backgroundColor: value > 0 ? "var(--qw-primary-soft)" : "var(--qw-bg-subtle)",
            color: value > 0 ? "var(--qw-primary-text)" : "var(--qw-ink-secondary)",
            border: `1px solid ${value > 0 ? "var(--qw-primary-border)" : "var(--qw-border)"}`,
          }}
        >
          {value}K tokens
        </span>
      </div>

      <div className="space-y-2">
        <input
          type="range"
          min={0}
          max={QW_BUDGET_STEPS.length - 1}
          step={1}
          value={stepIndex}
          aria-label={isZh ? "调节思考预算档位" : "Adjust thinking budget"}
          aria-valuetext={`${value}K tokens`}
          onChange={(e) => {
            const idx = Number(e.target.value);
            const next = QW_BUDGET_STEPS[idx] ?? 16;
            onChange(next);
          }}
          className="h-1.5 w-full cursor-pointer appearance-none rounded-full"
          style={{
            backgroundColor: "var(--qw-border-strong)",
            accentColor: "var(--qw-primary)",
          }}
        />

        <div className="grid grid-cols-4 gap-1.5">
          {QW_BUDGET_STEPS.map((tier) => {
            const active = tier === value;
            return (
              <button
                key={tier}
                type="button"
                aria-pressed={active}
                onClick={() => onChange(tier)}
                className="qw-control qw-tabular cursor-pointer py-1.5 text-center font-mono text-[12px] font-medium focus-visible:outline-none"
                style={{
                  borderRadius: "var(--qw-radius-sm)",
                  backgroundColor: active ? "var(--qw-primary)" : "var(--qw-bg-elevated)",
                  color: active ? "var(--qw-primary-fg)" : "var(--qw-ink-secondary)",
                  border: `1px solid ${active ? "var(--qw-primary)" : "var(--qw-border)"}`,
                }}
              >
                {tier}K
              </button>
            );
          })}
        </div>
      </div>

      <p className="text-[12px]" style={{ color: "var(--qw-ink-muted)" }}>
        {modeCaption}
      </p>
    </div>
  );
}

/**
 * Circular violet-indigo Send / Stop action button.
 */
export function QwSendButton({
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
      className={`qw-control inline-flex h-8 w-8 shrink-0 items-center justify-center focus-visible:outline-none ${
        isDisabled ? "cursor-not-allowed opacity-40" : "cursor-pointer hover:opacity-90"
      }`}
      style={{
        borderRadius: "var(--qw-radius-pill)",
        backgroundColor: "var(--qw-primary)",
        color: "var(--qw-primary-fg)",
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
 * Collapsible Thinking-Budget readout trace used in Qwen Chat & Landing previews.
 */
export function QwThinkingBlock({
  usedTokens,
  budgetK,
  durationSec,
  thinking = false,
  steps,
  defaultOpen = false,
  locale = "zh",
}: {
  usedTokens: number;
  budgetK: QwThinkingBudget;
  durationSec: number;
  thinking?: boolean;
  steps: string[];
  defaultOpen?: boolean;
  locale?: "zh" | "en";
}) {
  const [open, setOpen] = React.useState(defaultOpen);
  const isZh = locale === "zh";

  const label = thinking
    ? isZh
      ? `正在思考中（预算 ${budgetK}K tokens）…`
      : `Reasoning (${budgetK}K token budget)…`
    : isZh
      ? `已思考 ${durationSec.toFixed(1)}s · 消耗 ${usedTokens.toLocaleString()} / ${budgetK}K tokens`
      : `Thought ${durationSec.toFixed(1)}s · ${usedTokens.toLocaleString()} / ${budgetK}K tokens`;

  return (
    <div className="space-y-2">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="qw-control qw-tabular inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium focus-visible:outline-none"
        style={{
          borderRadius: "var(--qw-radius-sm)",
          backgroundColor: "var(--qw-bg-surface)",
          color: "var(--qw-ink-secondary)",
          border: "1px solid var(--qw-border)",
        }}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${thinking ? "qw-think-pulse" : ""}`}
          style={{ backgroundColor: "var(--qw-primary-text)" }}
        />
        <span>{label}</span>
        <QwIcon icon={open ? ChevronDown : ChevronRight} size="xs" />
      </button>

      {open ? (
        <div
          className="qw-msg-in space-y-2 border-l-2 pl-3.5 text-[13px] leading-[1.68]"
          style={{
            borderColor: "var(--qw-think-rail)",
            color: "var(--qw-ink-secondary)",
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

export function QwTextField({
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
          style={{ color: "var(--qw-ink)" }}
        >
          {label}
        </label>
      ) : null}
      <div
        className={`qw-composer-ring flex items-center gap-2 px-3.5 ${
          hasError ? "qw-input-error" : ""
        }`}
        style={{
          borderRadius: pill ? "var(--qw-radius-pill)" : "var(--qw-radius-sm)",
          backgroundColor: "var(--qw-bg-surface)",
          border: `1px solid ${hasError ? "var(--qw-danger)" : "var(--qw-border)"}`,
        }}
      >
        {prefix ? (
          <span
            className="shrink-0 text-[13px] font-medium"
            style={{ color: "var(--qw-ink-secondary)" }}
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
            fontFamily: "var(--qw-font-sans)",
            color: "var(--qw-ink)",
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
          style={{ color: "var(--qw-danger-ink)" }}
        >
          <QwIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-[12px]" style={{ color: "var(--qw-ink-muted)" }}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export type QwBadgeTone = "neutral" | "brand" | "success" | "warning" | "danger";

export function QwBadge({
  tone = "neutral",
  children,
  className = "",
}: {
  tone?: QwBadgeTone;
  children: React.ReactNode;
  className?: string;
}) {
  const toneStyle: React.CSSProperties =
    tone === "brand"
      ? {
          backgroundColor: "var(--qw-primary-soft)",
          color: "var(--qw-primary-text)",
          border: "1px solid var(--qw-primary-border)",
        }
      : tone === "success"
        ? {
            backgroundColor: "var(--qw-success-soft)",
            color: "var(--qw-success-ink)",
            border: "1px solid transparent",
          }
        : tone === "warning"
          ? {
              backgroundColor: "var(--qw-warning-soft)",
              color: "var(--qw-warning-ink)",
              border: "1px solid transparent",
            }
          : tone === "danger"
            ? {
                backgroundColor: "var(--qw-danger-soft)",
                color: "var(--qw-danger-ink)",
                border: "1px solid var(--qw-border-danger)",
              }
            : {
                backgroundColor: "var(--qw-bg-subtle)",
                color: "var(--qw-ink-secondary)",
                border: "1px solid var(--qw-border-subtle)",
              };

  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-[11.5px] font-medium ${className}`}
      style={{
        borderRadius: "var(--qw-radius-pill)",
        ...toneStyle,
      }}
    >
      {children}
    </span>
  );
}

export function QwSwitch({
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
        <div className="text-[13.5px] font-medium" style={{ color: "var(--qw-ink)" }}>
          {label}
        </div>
        {description ? (
          <div className="text-[12.5px] leading-[1.5]" style={{ color: "var(--qw-ink-muted)" }}>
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
        className={`qw-control relative mt-0.5 inline-flex h-6 w-10 shrink-0 items-center p-0.5 focus-visible:outline-none ${
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        }`}
        style={{
          borderRadius: "var(--qw-radius-pill)",
          backgroundColor: checked ? "var(--qw-primary)" : "var(--qw-border-strong)",
        }}
      >
        <span
          className="block h-5 w-5 transition-transform duration-150"
          style={{
            borderRadius: "var(--qw-radius-pill)",
            backgroundColor: "var(--qw-primary-fg)",
            transform: checked ? "translateX(16px)" : "translateX(0px)",
          }}
        />
      </button>
    </div>
  );
}

export function QwCard({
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
        backgroundColor: elevated ? "var(--qw-bg-elevated)" : "var(--qw-bg-surface)",
        border: "1px solid var(--qw-border)",
        borderRadius: "var(--qw-radius-lg)",
        boxShadow: elevated ? "var(--qw-shadow-card)" : "none",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* ==========================================================================
 * Interactive Primitives Showcase (Rendered in "原语 / Primitives" tab)
 * ========================================================================== */
export default function QwenPrimitives({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [selectedModelId, setSelectedModelId] = React.useState<QwModelId>("qwen3-max");
  const [budget, setBudget] = React.useState<QwThinkingBudget>(16);
  const [streaming, setStreaming] = React.useState(false);
  const [loadingBtn, setLoadingBtn] = React.useState(false);
  const [pulseDemo, setPulseDemo] = React.useState(false);
  const [artifactSandbox, setArtifactSandbox] = React.useState(true);
  const [endpointUrl, setEndpointUrl] = React.useState(
    "https://dashscope.aliyuncs.com/compatible-mode/v1"
  );
  const [keyInput, setKeyInput] = React.useState("sk-qwen");
  const keyError =
    keyInput.length > 0 && keyInput.length < 16
      ? isZh
        ? "DashScope API Key 长度不足（需以 sk- 开头且不少于 16 位）"
        : "DashScope API Key must start with sk- and be at least 16 characters"
      : undefined;

  const activeModel = QW_MODELS.find((m) => m.id === selectedModelId) ?? QW_MODELS[0];

  const triggerLoading = () => {
    setLoadingBtn(true);
    window.setTimeout(() => setLoadingBtn(false), 1100);
  };

  return (
    <div
      className="min-h-full px-4 pt-8 pb-24 sm:px-8"
      style={{
        backgroundColor: "var(--qw-bg-canvas)",
        color: "var(--qw-ink)",
        fontFamily: "var(--qw-font-sans)",
      }}
    >
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Header */}
        <header
          className="flex flex-wrap items-center justify-between gap-4 border-b pb-6"
          style={{ borderColor: "var(--qw-border)" }}
        >
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center"
              style={{
                borderRadius: "var(--qw-radius-md)",
                backgroundColor: "var(--qw-primary-soft)",
                color: "var(--qw-primary-text)",
                border: "1px solid var(--qw-primary-border)",
              }}
            >
              <QwenPrismMark className="h-6 w-6" />
            </div>
            <div>
              <h1
                className="text-[20px] font-semibold tracking-[-0.02em]"
                style={{ fontFamily: "var(--qw-font-display)", color: "var(--qw-ink)" }}
              >
                {isZh ? "通义千问 Qwen 核心原语" : "Qwen Core Primitives"}
              </h1>
              <p className="text-[13px]" style={{ color: "var(--qw-ink-muted)" }}>
                {isZh
                  ? "冷薰衣草表面阶梯、紫靛主色系统、多模型胶囊与思考预算滑块"
                  : "Lavender-neutral surfaces, violet-indigo accent scale, model pills, and thinking-budget controls"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <QwBadge tone="brand">Plus Jakarta Sans · Inter</QwBadge>
            <QwBadge tone="neutral">JetBrains Mono</QwBadge>
            <QwBadge tone="success">Apache-2.0</QwBadge>
          </div>
        </header>

        {/* 1. Surface & Violet-Indigo Palette */}
        <section className="space-y-3">
          <h2 className="text-[14px] font-semibold" style={{ color: "var(--qw-ink)" }}>
            {isZh ? "冷薰衣草中性阶梯与紫靛品牌色" : "Lavender-Neutral Ladder & Violet-Indigo Scale"}
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { name: "Canvas", cssVar: "--qw-bg-canvas", hex: "#FFFFFF / #111218" },
              { name: "Sidebar", cssVar: "--qw-bg-sidebar", hex: "#F7F8FC / #181A22" },
              { name: "Surface", cssVar: "--qw-bg-surface", hex: "#F2F3F9 / #21232E" },
              { name: "Iris Soft", cssVar: "--qw-primary-soft", hex: "#F0EFFF / #27254A" },
              { name: "Primary", cssVar: "--qw-primary", hex: "#615CED / #7873F5" },
              { name: "Indigo Ink", cssVar: "--qw-ink", hex: "#14151F / #F3F4FA" },
            ].map((swatch) => (
              <div
                key={swatch.name}
                className="overflow-hidden border"
                style={{
                  borderColor: "var(--qw-border)",
                  borderRadius: "var(--qw-radius-md)",
                  backgroundColor: "var(--qw-bg-elevated)",
                }}
              >
                <div className="h-14 w-full" style={{ backgroundColor: `var(${swatch.cssVar})` }} />
                <div className="space-y-0.5 p-2.5">
                  <div className="text-[12px] font-medium" style={{ color: "var(--qw-ink)" }}>
                    {swatch.name}
                  </div>
                  <div
                    className="qw-tabular font-mono text-[10.5px]"
                    style={{ color: "var(--qw-ink-muted)" }}
                  >
                    {swatch.hex}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Model Selector Pills + Thinking Budget Slider + Composer */}
        <div className="grid gap-5 lg:grid-cols-2">
          <QwCard elevated className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[14px] font-semibold" style={{ color: "var(--qw-ink)" }}>
                {isZh ? "模型胶囊与 20px 输入舱" : "Model Pills & 20px Composer"}
              </h2>
              <QwBadge tone="brand">{activeModel.name}</QwBadge>
            </div>

            <div className="flex flex-wrap gap-2">
              {QW_MODELS.map((m) => (
                <QwModelPill
                  key={m.id}
                  model={m}
                  active={m.id === selectedModelId}
                  onClick={() => {
                    setSelectedModelId(m.id);
                    setBudget(m.defaultBudget);
                  }}
                />
              ))}
            </div>

            <div
              className="qw-composer-ring space-y-3 p-3.5"
              style={{
                borderRadius: "var(--qw-radius-composer)",
                backgroundColor: "var(--qw-bg-surface)",
                border: "1px solid var(--qw-border)",
                boxShadow: "var(--qw-shadow-composer)",
              }}
            >
              <div className="px-1 text-[13.5px] leading-[1.6]" style={{ color: "var(--qw-ink-body)" }}>
                {isZh
                  ? "生成一个带筛选器的实时推理吞吐看板 HTML，并在右侧预览。"
                  : "Build an interactive inference throughput dashboard HTML and preview it live."}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <QwThinkingBudgetSlider
                  compact
                  locale={locale}
                  value={budget}
                  onChange={setBudget}
                />
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label={isZh ? "上传图片或代码" : "Attach image or code"}
                    className="qw-control inline-flex h-8 w-8 cursor-pointer items-center justify-center"
                    style={{
                      borderRadius: "var(--qw-radius-pill)",
                      color: "var(--qw-ink-secondary)",
                    }}
                  >
                    <QwIcon icon={Paperclip} size="sm" />
                  </button>
                  <QwSendButton
                    streaming={streaming}
                    label={streaming ? (isZh ? "停止" : "Stop") : isZh ? "发送" : "Send"}
                    onClick={() => setStreaming((v) => !v)}
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <QwButton variant="primary" loading={loadingBtn} onClick={triggerLoading}>
                {isZh ? "部署 Artifact" : "Deploy Artifact"}
              </QwButton>
              <QwButton variant="soft" pill>
                <QwIcon icon={Layers} size="xs" />
                {isZh ? "分栏预览" : "Split Preview"}
              </QwButton>
              <QwButton variant="outline">{isZh ? "复制源码" : "Copy Source"}</QwButton>
              <QwButton variant="ghost" size="sm">
                <QwIcon icon={RotateCcw} size="xs" />
                {isZh ? "重置" : "Reset"}
              </QwButton>
              <QwButton variant="danger" size="sm">
                {isZh ? "吊销" : "Revoke"}
              </QwButton>
              <QwButton variant="primary" disabled size="sm">
                {isZh ? "不可用" : "Disabled"}
              </QwButton>
            </div>
          </QwCard>

          {/* 3. Interactive Thinking Budget Slider & Trace Readout */}
          <QwCard elevated className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[14px] font-semibold" style={{ color: "var(--qw-ink)" }}>
                {isZh ? "思考预算滑块与推演读数" : "Thinking-Budget Slider & Readout"}
              </h2>
              <QwButton variant="outline" size="sm" onClick={() => setPulseDemo((v) => !v)}>
                <QwIcon icon={Sparkles} size="xs" />
                {pulseDemo ? (isZh ? "结束推演态" : "Finish") : isZh ? "演示推演脉冲" : "Pulse"}
              </QwButton>
            </div>

            <QwThinkingBudgetSlider locale={locale} value={budget} onChange={setBudget} />

            <QwThinkingBlock
              locale={locale}
              budgetK={budget === 0 ? 4 : budget}
              usedTokens={budget === 0 ? 0 : budget === 4 ? 820 : budget === 16 ? 2140 : 6480}
              durationSec={budget === 0 ? 0.4 : budget === 4 ? 1.8 : budget === 16 ? 4.3 : 9.6}
              thinking={pulseDemo}
              defaultOpen
              steps={
                isZh
                  ? [
                      "确定目标组件结构：将指标卡、时间范围切换器和 SVG 柱状图解耦为单文件无依赖 HTML。",
                      "校验响应式布局与暗色模式变量映射，保证左侧对话与右侧预览同步更新。",
                    ]
                  : [
                      "Structure a zero-dependency interactive HTML artifact with KPI tiles, range toggles, and SVG bars.",
                      "Verify responsive split layout and token polarity so chat and live preview stay in sync.",
                    ]
              }
            />
          </QwCard>
        </div>

        {/* 4. Form Inputs, Switch, Status Badges & Streaming Skeleton */}
        <div className="grid gap-5 lg:grid-cols-2">
          <QwCard elevated className="space-y-4">
            <h2 className="text-[14px] font-semibold" style={{ color: "var(--qw-ink)" }}>
              {isZh ? "输入框与实时校验态" : "Validated Inputs & Endpoints"}
            </h2>
            <QwTextField
              id="qw-prim-key"
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              label={isZh ? "DashScope API Key（实时校验）" : "DashScope API Key (Live Validation)"}
              placeholder="sk-xxxxxxxxxxxxxxxx"
              error={keyError}
              prefix="Bearer"
            />
            <QwTextField
              id="qw-prim-endpoint"
              pill
              value={endpointUrl}
              onChange={(e) => setEndpointUrl(e.target.value)}
              label={isZh ? "OpenAI 兼容端点" : "OpenAI-Compatible Base URL"}
              hint={
                isZh
                  ? "支持无缝切换百炼云端或本地 vLLM / Ollama 推理服务"
                  : "Switch seamlessly between DashScope cloud or local vLLM / Ollama servers"
              }
              suffix={<QwIcon icon={Check} size="xs" className="opacity-75" />}
            />
          </QwCard>

          <QwCard elevated className="space-y-4">
            <h2 className="text-[14px] font-semibold" style={{ color: "var(--qw-ink)" }}>
              {isZh ? "状态徽章、沙箱开关与渲染骨架" : "Badges, Sandbox Switch & Skeleton"}
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <QwBadge tone="brand">{isZh ? "混合思考" : "Hybrid Think"}</QwBadge>
              <QwBadge tone="success">{isZh ? "服务在线" : "Healthy"}</QwBadge>
              <QwBadge tone="warning">{isZh ? "限流预警" : "Rate Advisory"}</QwBadge>
              <QwBadge tone="danger">{isZh ? "密钥失效" : "Revoked"}</QwBadge>
              <QwBadge tone="neutral">256K Context</QwBadge>
            </div>
            <QwSwitch
              checked={artifactSandbox}
              onChange={setArtifactSandbox}
              label={isZh ? "Artifacts 实时沙箱隔离渲染" : "Isolated Artifacts Sandbox Preview"}
              description={
                isZh
                  ? "在受控预览框内执行生成的 HTML 与脚本，防止外部状态污染"
                  : "Render generated HTML and scripts in a controlled preview frame"
              }
            />
            <div
              className="space-y-2 border-t pt-3.5"
              style={{ borderColor: "var(--qw-border)" }}
            >
              <div className="flex items-center gap-2 text-[12px]" style={{ color: "var(--qw-ink-muted)" }}>
                <QwIcon icon={Terminal} size="xs" />
                <span>{isZh ? "Artifact 流式编译骨架" : "Artifact Streaming Skeleton"}</span>
              </div>
              <QwSkeleton className="h-3.5 w-5/6" />
              <QwSkeleton className="h-3.5 w-2/3" />
              <QwSkeleton className="h-3.5 w-1/2" />
            </div>
          </QwCard>
        </div>
      </div>
    </div>
  );
}
