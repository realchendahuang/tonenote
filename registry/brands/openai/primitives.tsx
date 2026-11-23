import {
  Activity,
  AlertCircle,
  ArrowUp,
  Check,
  ChevronDown,
  Paperclip,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Square,
  Terminal,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room Veritas AI (清朗智能) concentric optical aperture glyph.
 * Zero OpenAI blossom or interwoven knot trademarks.
 */
export function VeritasMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <circle cx="14" cy="14" r="11.5" stroke="currentColor" strokeWidth="1.8" />
      <circle
        cx="14"
        cy="14"
        r="6.2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeDasharray="3.2 2.4"
      />
      <circle cx="14" cy="14" r="2.4" fill="currentColor" />
    </svg>
  );
}

export type OaiIconSize = "xs" | "sm" | "md" | "lg";

const OAI_ICON_SPECS: Record<OaiIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.75 },
  sm: { px: 16, stroke: 1.65 },
  md: { px: 18, stroke: 1.65 },
  lg: { px: 20, stroke: 1.55 },
};

export function OaiIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: OaiIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = OAI_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export interface OaiModelSpec {
  id: "veritas-4.5" | "veritas-o3" | "veritas-mini";
  label: string;
  tag: { zh: string; en: string };
  summary: { zh: string; en: string };
  contextWindow: string;
  latencyMs: number;
  inputPer1M: number;
  outputPer1M: number;
}

export const OAI_MODELS: OaiModelSpec[] = [
  {
    id: "veritas-4.5",
    label: "Veritas 4.5",
    tag: { zh: "旗舰全能", en: "Flagship" },
    summary: {
      zh: "适合长文档写作、跨学科分析与多轮深度对话",
      en: "Best for nuanced writing, synthesis, and multi-turn clarity",
    },
    contextWindow: "128K",
    latencyMs: 310,
    inputPer1M: 2.5,
    outputPer1M: 10.0,
  },
  {
    id: "veritas-o3",
    label: "Veritas o3-reason",
    tag: { zh: "深度推理", en: "Reasoning" },
    summary: {
      zh: "复杂算法推导、数学验证与多步架构决策",
      en: "Multi-step reasoning for algorithms, proofs, and architecture",
    },
    contextWindow: "200K",
    latencyMs: 680,
    inputPer1M: 5.0,
    outputPer1M: 15.0,
  },
  {
    id: "veritas-mini",
    label: "Veritas 4.5-mini",
    tag: { zh: "极速低成本", en: "Fast" },
    summary: {
      zh: "亚秒级响应、高并发结构化提取与轻量问答",
      en: "Sub-second latency for structured extraction and high throughput",
    },
    contextWindow: "128K",
    latencyMs: 145,
    inputPer1M: 0.15,
    outputPer1M: 0.6,
  },
];

export function OaiSpinner({ size = 15, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`oai-spinner inline-block shrink-0 rounded-full border-[1.75px] border-current border-t-transparent ${className}`}
    />
  );
}

export function OaiSkeleton({ className = "h-3.5 w-full" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      style={{ borderRadius: "var(--oai-radius-sm)" }}
      className={`oai-skeleton ${className}`}
    />
  );
}

export function OaiHealthDot({
  status = "healthy",
  pulse = true,
  label,
}: {
  status?: "healthy" | "degraded" | "offline";
  pulse?: boolean;
  label?: string;
}) {
  const color =
    status === "healthy"
      ? "var(--oai-health)"
      : status === "degraded"
        ? "var(--oai-warning)"
        : "var(--oai-danger)";
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--oai-ink-secondary)]">
      <span
        style={{ backgroundColor: color }}
        className={`h-2 w-2 shrink-0 rounded-full ${pulse && status === "healthy" ? "oai-health-pulse" : ""}`}
      />
      {label ? <span className="oai-tabular">{label}</span> : null}
    </span>
  );
}

export interface OaiButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "subtle" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export function OaiButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: OaiButtonProps) {
  const sizeClass =
    size === "sm"
      ? "h-8 px-3 text-xs gap-1.5"
      : size === "lg"
        ? "h-11 px-5 text-sm gap-2"
        : "h-9.5 px-4 text-[13px] gap-1.5";

  const styleMap: Record<NonNullable<OaiButtonProps["variant"]>, React.CSSProperties> = {
    primary: {
      backgroundColor: "var(--oai-action)",
      color: "var(--oai-action-ink)",
    },
    subtle: {
      backgroundColor: "var(--oai-bg-surface)",
      color: "var(--oai-ink)",
    },
    outline: {
      backgroundColor: "var(--oai-bg-elevated)",
      color: "var(--oai-ink)",
      border: "1px solid var(--oai-border-strong)",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--oai-ink-secondary)",
    },
    danger: {
      backgroundColor: "var(--oai-danger-soft)",
      color: "var(--oai-danger-ink)",
      border: "1px solid var(--oai-border-danger)",
    },
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{
        fontFamily: "var(--oai-font-sans)",
        ...styleMap[variant],
      }}
      className={[
        "oai-control inline-flex min-w-0 cursor-pointer select-none items-center justify-center rounded-full font-medium whitespace-nowrap",
        variant === "ghost" ? "hover:bg-[var(--oai-bg-surface)] hover:text-[var(--oai-ink)]" : "",
        variant === "subtle" ? "hover:bg-[var(--oai-bg-hover)]" : "",
        variant === "primary" ? "hover:opacity-90" : "",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oai-border-focus)] focus-visible:ring-offset-1",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <OaiSpinner size={size === "sm" ? 12 : 14} /> : null}
      {children}
    </button>
  );
}

/**
 * Signature stark circular Send / Stop control (#0d0d0d in Light, #ffffff in Dark).
 */
export function OaiSendButton({
  streaming = false,
  disabled = false,
  onClick,
  ariaLabel,
  size = "md",
}: {
  streaming?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  ariaLabel: string;
  size?: "sm" | "md";
}) {
  const dim = size === "sm" ? "h-8 w-8" : "h-9 w-9";
  return (
    <button
      type="button"
      disabled={!streaming && disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      style={{
        backgroundColor: "var(--oai-action)",
        color: "var(--oai-action-ink)",
      }}
      className={`oai-control inline-flex ${dim} shrink-0 cursor-pointer items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oai-border-focus)] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-30`}
    >
      {streaming ? (
        <Square size={12} fill="currentColor" strokeWidth={0} />
      ) : (
        <ArrowUp size={16} strokeWidth={2.2} />
      )}
    </button>
  );
}

export interface OaiTextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  hint?: string;
  error?: string | null;
}

export function OaiTextField({
  id,
  label,
  hint,
  error,
  className = "",
  ...props
}: OaiTextFieldProps) {
  const errId = `${id}-error`;
  const hintId = `${id}-hint`;
  return (
    <div className="min-w-0 space-y-1.5">
      <label htmlFor={id} className="block text-xs font-medium text-[var(--oai-ink-secondary)]">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : hint ? hintId : undefined}
        style={{
          backgroundColor: "var(--oai-bg-elevated)",
          borderColor: error ? "var(--oai-danger)" : "var(--oai-border-strong)",
          borderRadius: "var(--oai-radius-md)",
          color: "var(--oai-ink)",
        }}
        className={`oai-composer-ring w-full border px-3.5 py-2.5 text-sm outline-none placeholder:text-[var(--oai-ink-muted)] disabled:cursor-not-allowed disabled:opacity-50 ${
          error ? "oai-input-error" : ""
        } ${className}`}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--oai-danger-ink)" }}
          className="inline-flex items-center gap-1.5 text-xs font-medium"
        >
          <OaiIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="text-[11px] text-[var(--oai-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export type OaiBadgeTone = "neutral" | "health" | "warning" | "danger" | "ink";

const OAI_BADGE_MAP: Record<OaiBadgeTone, { bg: string; color: string; dot: string }> = {
  neutral: {
    bg: "var(--oai-bg-surface)",
    color: "var(--oai-ink-secondary)",
    dot: "var(--oai-ink-muted)",
  },
  health: {
    bg: "var(--oai-health-soft)",
    color: "var(--oai-health-ink)",
    dot: "var(--oai-health)",
  },
  warning: {
    bg: "var(--oai-warning-soft)",
    color: "var(--oai-warning-ink)",
    dot: "var(--oai-warning)",
  },
  danger: {
    bg: "var(--oai-danger-soft)",
    color: "var(--oai-danger-ink)",
    dot: "var(--oai-danger)",
  },
  ink: {
    bg: "var(--oai-action)",
    color: "var(--oai-action-ink)",
    dot: "var(--oai-action-ink)",
  },
};

export function OaiBadge({
  tone = "neutral",
  dot = false,
  pulse = false,
  children,
}: {
  tone?: OaiBadgeTone;
  dot?: boolean;
  pulse?: boolean;
  children: React.ReactNode;
}) {
  const t = OAI_BADGE_MAP[tone];
  return (
    <span
      style={{
        backgroundColor: t.bg,
        color: t.color,
        fontFamily: "var(--oai-font-sans)",
      }}
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap"
    >
      {dot ? (
        <span
          style={{ backgroundColor: t.dot }}
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${pulse ? "oai-health-pulse" : ""}`}
        />
      ) : null}
      {children}
    </span>
  );
}

export function OaiSwitch({
  checked,
  onChange,
  ariaLabel,
  disabled = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  ariaLabel: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      style={{
        backgroundColor: checked ? "var(--oai-health)" : "var(--oai-border-strong)",
      }}
      className="inline-flex h-6 w-10.5 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oai-border-focus)] focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-45"
    >
      <span
        style={{ backgroundColor: "#ffffff" }}
        className={`block h-5 w-5 rounded-full shadow-xs transition-transform duration-150 ${
          checked ? "translate-x-4.5" : "translate-x-0"
        }`}
      />
    </button>
  );
}

export function OaiCard({
  subtle = false,
  className = "",
  children,
}: {
  subtle?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: subtle ? "var(--oai-bg-sidebar)" : "var(--oai-bg-elevated)",
        borderColor: "var(--oai-border)",
        borderRadius: "var(--oai-radius-md)",
      }}
      className={`min-w-0 border ${className}`}
    >
      {children}
    </div>
  );
}

export default function OpenAIPrimitivesDemo({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [composerText, setComposerText] = React.useState(
    isZh
      ? "用 3 句话总结流式对话界面的极简留白原则"
      : "Summarize airy whitespace principles in 3 lines"
  );
  const [streaming, setStreaming] = React.useState(false);
  const [selectedModel, setSelectedModel] = React.useState<OaiModelSpec["id"]>("veritas-4.5");
  const [loadingDemo, setLoadingDemo] = React.useState(false);
  const [keyInput, setKeyInput] = React.useState("vr_bad");
  const [zeroRetention, setZeroRetention] = React.useState(true);
  const [raceOn, setRaceOn] = React.useState(true);

  const keyError =
    keyInput.trim().length > 0 && !/^sk-vr-[a-zA-Z0-9]{10,}$/.test(keyInput.trim())
      ? isZh
        ? "密钥须以 sk-vr- 开头并包含至少 10 位字母数字"
        : "Key must start with sk-vr- followed by at least 10 alphanumeric chars"
      : null;

  const surfaceSteps = [
    {
      name: isZh ? "主画布 Canvas" : "Main Canvas",
      token: "--oai-bg-canvas",
      lightHex: "#ffffff",
      darkHex: "#212121",
      bg: "var(--oai-bg-canvas)",
    },
    {
      name: isZh ? "侧栏轨道 Sidebar" : "Sidebar Rail",
      token: "--oai-bg-sidebar",
      lightHex: "#f9f9f9",
      darkHex: "#171717",
      bg: "var(--oai-bg-sidebar)",
    },
    {
      name: isZh ? "胶囊与输入面 Pill" : "Composer / Pill",
      token: "--oai-bg-surface",
      lightHex: "#f4f4f4",
      darkHex: "#2f2f2f",
      bg: "var(--oai-bg-surface)",
    },
    {
      name: isZh ? "极性主动作 Action" : "Stark Action",
      token: "--oai-action",
      lightHex: "#0d0d0d",
      darkHex: "#ffffff",
      bg: "var(--oai-action)",
      inverted: true,
    },
  ];

  const triggerMotion = () => {
    setRaceOn(false);
    window.setTimeout(() => setRaceOn(true), 60);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--oai-bg-canvas)",
        color: "var(--oai-ink)",
        fontFamily: "var(--oai-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-8 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Quiet Header */}
        <header className="flex flex-col justify-between gap-4 border-b border-[var(--oai-border)] pb-6 sm:flex-row sm:items-end">
          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <VeritasMark className="h-6 w-6 text-[var(--oai-ink)]" />
              <span className="text-xs font-medium text-[var(--oai-ink-secondary)]">
                {isZh
                  ? "清朗智能 · OpenAI 极净原语实验室"
                  : "Veritas AI · OpenAI Clarity Primitives Lab"}
              </span>
              <OaiHealthDot
                status="healthy"
                label={isZh ? "API 端点正常 · 99.98%" : "API Operational · 99.98%"}
              />
            </div>
            <h1 className="text-2xl font-semibold tracking-[-0.025em] sm:text-3xl">
              {isZh
                ? "极净留白、24px 输入舱与黑白圆形发送原语"
                : "Radical Whitespace, 24px Capsule & Circular Controls"}
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-[var(--oai-ink-secondary)]">
              {isZh
                ? "无渐变、无重影的静谧对话语言：#ffffff/#f9f9f9/#f4f4f4 亮色阶梯与 #212121/#171717/#2f2f2f 暗色阶梯，#10a37f 仅用于克制的健康心跳与校验开关。"
                : "Zero gradients, zero chrome clutter: #ffffff/#f9f9f9/#f4f4f4 light ladder, #212121/#171717/#2f2f2f dark ladder, and #10a37f strictly reserved for health dots and verified toggles."}
            </p>
          </div>
          <OaiBadge tone="health" dot pulse>
            #10a37f Health Only
          </OaiBadge>
        </header>

        {/* 1. Monochrome Surface Ladder */}
        <section className="space-y-3">
          <h2 className="text-sm font-semibold tracking-[-0.01em] text-[var(--oai-ink)]">
            {isZh ? "1. 四阶单色表面层次" : "1. Four-Step Monochrome Surface Ladder"}
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {surfaceSteps.map((s) => (
              <div
                key={s.token}
                style={{
                  backgroundColor: s.bg,
                  color: s.inverted ? "var(--oai-action-ink)" : "var(--oai-ink)",
                  borderColor: "var(--oai-border-strong)",
                  borderRadius: "var(--oai-radius-md)",
                }}
                className="min-w-0 space-y-2 border p-4"
              >
                <div className="text-xs font-semibold">{s.name}</div>
                <div
                  style={{ fontFamily: "var(--oai-font-mono)" }}
                  className="truncate text-[11px] opacity-80"
                >
                  {s.token}
                </div>
                <div
                  style={{ fontFamily: "var(--oai-font-mono)" }}
                  className="oai-tabular text-[11px] opacity-70"
                >
                  L {s.lightHex} · D {s.darkHex}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Signature 24px Composer Capsule & Circular Send/Stop */}
        <section className="grid gap-5 lg:grid-cols-12">
          <OaiCard className="min-w-0 space-y-4 p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold">
                {isZh
                  ? "2. 标志性 24px 悬浮输入舱与圆形发送/停止钮"
                  : "2. 24px Composer Capsule & Circular Send / Stop"}
              </h2>
              <div className="flex flex-wrap gap-1">
                {OAI_MODELS.map((m) => {
                  const active = m.id === selectedModel;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSelectedModel(m.id)}
                      style={{
                        backgroundColor: active ? "var(--oai-action)" : "var(--oai-bg-surface)",
                        color: active ? "var(--oai-action-ink)" : "var(--oai-ink-secondary)",
                      }}
                      className="oai-control cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oai-border-focus)]"
                    >
                      {m.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              style={{
                backgroundColor: "var(--oai-bg-surface)",
                borderColor: "var(--oai-border)",
                borderRadius: "var(--oai-radius-composer)",
                boxShadow: "var(--oai-shadow-composer)",
              }}
              className="oai-composer-ring border p-3"
            >
              <textarea
                rows={2}
                value={composerText}
                onChange={(e) => setComposerText(e.target.value)}
                aria-label={isZh ? "测试对话输入舱" : "Test composer input"}
                placeholder={isZh ? "向 Veritas 发送消息…" : "Message Veritas…"}
                className="w-full resize-none bg-transparent px-2 text-sm leading-relaxed text-[var(--oai-ink)] outline-none placeholder:text-[var(--oai-ink-muted)]"
              />
              <div className="mt-2 flex items-center justify-between gap-2 px-1">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label={isZh ? "附加文件" : "Attach file"}
                    className="oai-control inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[var(--oai-ink-secondary)] hover:bg-[var(--oai-bg-hover)] hover:text-[var(--oai-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oai-border-focus)]"
                  >
                    <OaiIcon icon={Paperclip} size="sm" />
                  </button>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[var(--oai-bg-elevated)] px-2.5 py-1 text-[11px] font-medium text-[var(--oai-ink-secondary)]">
                    <OaiIcon icon={Sparkles} size="xs" />
                    <span>{OAI_MODELS.find((m) => m.id === selectedModel)?.label}</span>
                    <OaiIcon icon={ChevronDown} size="xs" />
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {streaming ? (
                    <span className="inline-flex items-center gap-1.5 text-xs text-[var(--oai-ink-secondary)]">
                      <span className="oai-stream-dot h-2 w-2 rounded-full bg-[var(--oai-ink)]" />
                      <span>{isZh ? "流式输出中" : "Streaming"}</span>
                    </span>
                  ) : null}
                  <OaiSendButton
                    streaming={streaming}
                    disabled={composerText.trim().length === 0}
                    onClick={() => setStreaming((v) => !v)}
                    ariaLabel={
                      streaming
                        ? isZh
                          ? "停止生成"
                          : "Stop generating"
                        : isZh
                          ? "发送消息"
                          : "Send message"
                    }
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--oai-ink-muted)]">
              <span>
                {isZh
                  ? "点击圆形按钮可在发送箭头 (↑) 与停止方块 (■) 状态间即时切换。"
                  : "Click the circular disc to toggle between Send (↑) and Stop (■) states."}
              </span>
              <span style={{ fontFamily: "var(--oai-font-mono)" }}>radius: 24px</span>
            </div>
          </OaiCard>

          {/* 3. Calm Motion & Skeleton Preview */}
          <OaiCard subtle className="min-w-0 space-y-4 p-5 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold">
                {isZh ? "3. 静谧流式与加载骨架" : "3. Calm Stream & Skeleton"}
              </h2>
              <OaiButton variant="outline" size="sm" onClick={triggerMotion}>
                <OaiIcon icon={RotateCcw} size="xs" />
                <span>{isZh ? "重播" : "Replay"}</span>
              </OaiButton>
            </div>

            {raceOn ? (
              <div className="oai-msg-in space-y-2.5 rounded-[12px] border border-[var(--oai-border)] bg-[var(--oai-bg-elevated)] p-3.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <VeritasMark className="h-4 w-4" />
                    <span>Veritas 4.5</span>
                  </span>
                  <OaiHealthDot status="healthy" label="24 tok/s" />
                </div>
                <p className="text-xs leading-relaxed text-[var(--oai-ink-secondary)]">
                  {isZh
                    ? "助手文本直接落在纯画布上，避免厚重边框打断阅读心流。"
                    : "Assistant prose rests directly on the canvas with zero heavy bubble chrome."}
                  <span className="oai-stream-dot ml-1 inline-block h-2 w-2 rounded-full bg-[var(--oai-ink)] align-middle" />
                </p>
              </div>
            ) : (
              <div className="space-y-2 rounded-[12px] border border-[var(--oai-border)] bg-[var(--oai-bg-elevated)] p-3.5">
                <OaiSkeleton className="h-3 w-24" />
                <OaiSkeleton className="h-3 w-full" />
                <OaiSkeleton className="h-3 w-4/5" />
              </div>
            )}

            <div className="flex items-center justify-between rounded-[12px] border border-[var(--oai-border)] bg-[var(--oai-bg-elevated)] px-3.5 py-2.5">
              <div className="min-w-0">
                <div className="text-xs font-medium">
                  {isZh ? "零数据留存 (ZDR)" : "Zero Data Retention"}
                </div>
                <div className="text-[11px] text-[var(--oai-ink-muted)]">
                  {isZh ? "仅开关激活态使用 #10a37f" : "Switch active state uses #10a37f"}
                </div>
              </div>
              <OaiSwitch
                checked={zeroRetention}
                onChange={setZeroRetention}
                ariaLabel={isZh ? "切换零数据留存" : "Toggle Zero Data Retention"}
              />
            </div>
          </OaiCard>
        </section>

        {/* 4. 7-State Controls & Accessible Validation Boundaries */}
        <section className="grid gap-5 lg:grid-cols-12">
          <OaiCard className="min-w-0 space-y-4 p-5 lg:col-span-6">
            <h2 className="text-sm font-semibold">
              {isZh
                ? "4. 按钮七态边界（含加载与禁用）"
                : "4. Button 7-State Boundaries (Loading & Disabled)"}
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <OaiButton variant="primary">
                <OaiIcon icon={Play} size="xs" />
                <span>{isZh ? "运行提示" : "Run prompt"}</span>
              </OaiButton>
              <OaiButton variant="subtle">
                <OaiIcon icon={Terminal} size="xs" />
                <span>{isZh ? "查看代码" : "View code"}</span>
              </OaiButton>
              <OaiButton variant="outline">
                <OaiIcon icon={ShieldCheck} size="xs" />
                <span>{isZh ? "审计日志" : "Audit logs"}</span>
              </OaiButton>
              <OaiButton variant="ghost">
                <span>{isZh ? "取消" : "Cancel"}</span>
              </OaiButton>
              <OaiButton variant="danger" size="sm">
                <span>{isZh ? "吊销密钥" : "Revoke key"}</span>
              </OaiButton>
            </div>
            <div className="flex flex-wrap items-center gap-2 border-t border-[var(--oai-border)] pt-3.5">
              <OaiButton
                variant="primary"
                loading={loadingDemo}
                onClick={() => {
                  setLoadingDemo(true);
                  window.setTimeout(() => setLoadingDemo(false), 1200);
                }}
              >
                <span>
                  {loadingDemo
                    ? isZh
                      ? "推理中…"
                      : "Generating…"
                    : isZh
                      ? "触发加载态"
                      : "Test loading"}
                </span>
              </OaiButton>
              <OaiButton variant="outline" disabled>
                <span>{isZh ? "禁用态 Disabled" : "Disabled"}</span>
              </OaiButton>
              <OaiBadge tone="health" dot>
                {isZh ? "接口就绪" : "API Healthy"}
              </OaiBadge>
              <OaiBadge tone="warning" dot>
                {isZh ? "接近限流" : "Near rate limit"}
              </OaiBadge>
              <OaiBadge tone="danger" dot>
                {isZh ? "令牌过期" : "Token expired"}
              </OaiBadge>
            </div>
          </OaiCard>

          <OaiCard className="min-w-0 space-y-4 p-5 lg:col-span-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold">
                {isZh
                  ? "5. 表单实时校验与无障碍报错"
                  : "5. Live Form Validation & Accessible Errors"}
              </h2>
              <OaiIcon icon={Activity} size="sm" className="text-[var(--oai-ink-muted)]" />
            </div>
            <OaiTextField
              id="oai-lab-key"
              label={isZh ? "Veritas API 密钥格式校验" : "Veritas API Key Format Check"}
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              error={keyError}
              hint={
                isZh
                  ? "输入 sk-vr-9842ab10f2 可切换至通过态"
                  : "Enter sk-vr-9842ab10f2 to pass validation"
              }
              style={{ fontFamily: "var(--oai-font-mono)" }}
            />
            {!keyError && keyInput.trim().length > 0 ? (
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--oai-health-ink)]">
                <OaiIcon icon={Check} size="xs" />
                <span>{isZh ? "密钥格式验证通过" : "API key format verified"}</span>
              </div>
            ) : null}
          </OaiCard>
        </section>
      </div>
    </div>
  );
}
