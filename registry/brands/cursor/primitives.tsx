import {
  AlertCircle,
  Check,
  Command,
  GitBranch,
  Play,
  RotateCcw,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room TraceIDE (痕码编辑器) bracketed cursor-bar glyph.
 * Zero Cursor 3D isometric cube trademarks.
 */
export function TraceMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect
        x="2"
        y="2"
        width="24"
        height="24"
        rx="6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeOpacity="0.28"
      />
      <path
        d="M10.5 9.5L6.5 14L10.5 18.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.5 9.5L21.5 14L17.5 18.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="13" y="8.5" width="2" height="11" rx="1" fill="var(--crs-accent)" />
    </svg>
  );
}

export type CrsIconSize = "xs" | "sm" | "md" | "lg";

const CRS_ICON_SPECS: Record<CrsIconSize, { px: number; stroke: number }> = {
  xs: { px: 12, stroke: 1.85 },
  sm: { px: 14, stroke: 1.65 },
  md: { px: 16, stroke: 1.65 },
  lg: { px: 20, stroke: 1.55 },
};

export function CrsIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: CrsIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = CRS_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export interface CrsModelOption {
  id: "trace-composer-2" | "trace-fast-tab" | "trace-deep-diff";
  label: string;
  role: { zh: string; en: string };
}

export const CRS_MODELS: CrsModelOption[] = [
  {
    id: "trace-composer-2",
    label: "trace-composer-2",
    role: { zh: "多文件 Agent", en: "Multi-file Agent" },
  },
  {
    id: "trace-fast-tab",
    label: "trace-fast-tab",
    role: { zh: "毫秒幽灵补全", en: "Low-latency Tab" },
  },
  {
    id: "trace-deep-diff",
    label: "trace-deep-diff",
    role: { zh: "架构重构审校", en: "Deep Refactor" },
  },
];

export function CrsSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`crs-spinner inline-block shrink-0 rounded-full border-[1.75px] border-current border-t-transparent ${className}`}
    />
  );
}

export function CrsSkeleton({ className = "h-3.5 w-full" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      style={{ borderRadius: "var(--crs-radius-xs)" }}
      className={`crs-skeleton ${className}`}
    />
  );
}

export function CrsKbd({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <kbd
      style={{
        backgroundColor: "var(--crs-bg-subtle)",
        borderColor: "var(--crs-border-strong)",
        color: "var(--crs-ink-secondary)",
        borderRadius: "var(--crs-radius-xs)",
        fontFamily: "var(--crs-font-mono)",
      }}
      className={`inline-flex items-center justify-center border px-1.5 py-0.5 text-[10px] leading-none font-medium whitespace-nowrap ${className}`}
    >
      {children}
    </kbd>
  );
}

export interface CrsButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "subtle" | "outline" | "ghost" | "accept" | "reject";
  size?: "xs" | "sm" | "md";
  loading?: boolean;
}

export function CrsButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: CrsButtonProps) {
  const sizeClass =
    size === "xs"
      ? "h-6.5 px-2 text-[11px] gap-1"
      : size === "sm"
        ? "h-8 px-3 text-xs gap-1.5"
        : "h-9 px-3.5 text-[13px] gap-1.5";

  const styleMap: Record<NonNullable<CrsButtonProps["variant"]>, React.CSSProperties> = {
    primary: {
      backgroundColor: "var(--crs-action)",
      color: "var(--crs-action-ink)",
    },
    subtle: {
      backgroundColor: "var(--crs-bg-subtle)",
      color: "var(--crs-ink)",
      border: "1px solid var(--crs-border)",
    },
    outline: {
      backgroundColor: "transparent",
      color: "var(--crs-ink)",
      border: "1px solid var(--crs-border-strong)",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--crs-ink-secondary)",
    },
    accept: {
      backgroundColor: "var(--crs-diff-add-bg)",
      color: "var(--crs-diff-add-ink)",
      border: "1px solid var(--crs-diff-add-bar)",
    },
    reject: {
      backgroundColor: "var(--crs-diff-del-bg)",
      color: "var(--crs-diff-del-ink)",
      border: "1px solid var(--crs-diff-del-bar)",
    },
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{
        fontFamily: "var(--crs-font-sans)",
        borderRadius: "var(--crs-radius-sm)",
        ...styleMap[variant],
      }}
      className={[
        "crs-btn inline-flex min-w-0 cursor-pointer select-none items-center justify-center font-medium whitespace-nowrap",
        variant === "ghost" ? "hover:bg-[var(--crs-bg-hover)] hover:text-[var(--crs-ink)]" : "",
        variant === "primary" ? "hover:opacity-90" : "",
        variant === "subtle" || variant === "outline" ? "hover:bg-[var(--crs-bg-hover)]" : "",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--crs-border-focus)] focus-visible:ring-offset-1",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <CrsSpinner size={size === "xs" ? 11 : 13} /> : null}
      {children}
    </button>
  );
}

export interface CrsTextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  hint?: string;
  error?: string | null;
}

export function CrsTextField({
  id,
  label,
  hint,
  error,
  className = "",
  ...props
}: CrsTextFieldProps) {
  const errId = `${id}-error`;
  const hintId = `${id}-hint`;
  return (
    <div className="min-w-0 space-y-1.5">
      <label htmlFor={id} className="block text-xs font-medium text-[var(--crs-ink-secondary)]">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : hint ? hintId : undefined}
        style={{
          backgroundColor: "var(--crs-bg-canvas)",
          borderColor: error ? "var(--crs-diff-del-bar)" : "var(--crs-border-strong)",
          borderRadius: "var(--crs-radius-sm)",
          color: "var(--crs-ink)",
        }}
        className={`crs-input-ring w-full border px-3 py-2 text-xs outline-none placeholder:text-[var(--crs-ink-muted)] disabled:cursor-not-allowed disabled:opacity-45 ${
          error ? "crs-input-error" : ""
        } ${className}`}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--crs-diff-del-ink)" }}
          className="inline-flex items-center gap-1.5 text-[11px] font-medium"
        >
          <CrsIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="text-[11px] text-[var(--crs-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export type CrsBadgeTone = "neutral" | "accent" | "add" | "del" | "warning";

const CRS_BADGE_MAP: Record<CrsBadgeTone, { bg: string; color: string; border: string }> = {
  neutral: {
    bg: "var(--crs-bg-subtle)",
    color: "var(--crs-ink-secondary)",
    border: "var(--crs-border)",
  },
  accent: {
    bg: "var(--crs-accent-soft)",
    color: "var(--crs-accent-ink)",
    border: "transparent",
  },
  add: {
    bg: "var(--crs-diff-add-bg)",
    color: "var(--crs-diff-add-ink)",
    border: "transparent",
  },
  del: {
    bg: "var(--crs-diff-del-bg)",
    color: "var(--crs-diff-del-ink)",
    border: "transparent",
  },
  warning: {
    bg: "var(--crs-warning-soft)",
    color: "var(--crs-warning-ink)",
    border: "transparent",
  },
};

export function CrsBadge({
  tone = "neutral",
  children,
}: {
  tone?: CrsBadgeTone;
  children: React.ReactNode;
}) {
  const t = CRS_BADGE_MAP[tone];
  return (
    <span
      style={{
        backgroundColor: t.bg,
        color: t.color,
        borderColor: t.border,
        borderRadius: "var(--crs-radius-xs)",
      }}
      className="crs-tabular inline-flex items-center gap-1 border px-1.5 py-0.5 text-[10px] font-medium whitespace-nowrap"
    >
      {children}
    </span>
  );
}

export function CrsSwitch({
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
        backgroundColor: checked ? "var(--crs-action)" : "var(--crs-bg-subtle)",
        borderColor: checked ? "var(--crs-action)" : "var(--crs-border-strong)",
      }}
      className="inline-flex h-5.5 w-10 shrink-0 cursor-pointer items-center rounded-full border p-0.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--crs-border-focus)] focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-45"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--crs-action-ink)" : "var(--crs-ink-muted)",
        }}
        className={`block h-4 w-4 rounded-full transition-transform duration-150 ${
          checked ? "translate-x-4.5" : "translate-x-0"
        }`}
      />
    </button>
  );
}

export function CrsPanel({
  elevated = false,
  className = "",
  children,
}: {
  elevated?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: elevated ? "var(--crs-bg-elevated)" : "var(--crs-bg-panel)",
        borderColor: "var(--crs-border)",
        borderRadius: "var(--crs-radius-md)",
        boxShadow: "var(--crs-shadow-panel)",
      }}
      className={`min-w-0 border ${className}`}
    >
      {children}
    </div>
  );
}

export function CrsDiffLine({
  lineNo,
  type,
  code,
}: {
  lineNo: number;
  type: "add" | "del" | "ctx";
  code: string;
}) {
  const marker = type === "add" ? "+" : type === "del" ? "−" : " ";
  const lineClass =
    type === "add"
      ? "crs-diff-add"
      : type === "del"
        ? "crs-diff-del"
        : "border-l-2 border-transparent text-[var(--crs-ink-secondary)]";
  return (
    <div
      style={{ fontFamily: "var(--crs-font-mono)" }}
      className={`flex items-baseline gap-2.5 px-3 py-0.5 text-xs leading-6 ${lineClass}`}
    >
      <span className="crs-tabular w-6 shrink-0 select-none text-right text-[10px] text-[var(--crs-ink-muted)]">
        {lineNo}
      </span>
      <span className="w-3 shrink-0 select-none text-center font-semibold">{marker}</span>
      <span className="min-w-0 flex-1 overflow-x-auto whitespace-pre">{code}</span>
    </div>
  );
}

export default function CursorPrimitivesDemo({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [ghostAccepted, setGhostAccepted] = React.useState(false);
  const [hunkDecision, setHunkDecision] = React.useState<"pending" | "accepted" | "rejected">(
    "pending"
  );
  const [cmdkText, setCmdkText] = React.useState(
    isZh ? "为重试逻辑补充指数退避与 AbortSignal" : "Add exponential backoff with AbortSignal"
  );
  const [loadingApply, setLoadingApply] = React.useState(false);
  const [endpointUrl, setEndpointUrl] = React.useState("http://insecure-gateway.local");
  const [privacyMode, setPrivacyMode] = React.useState(true);

  const urlError =
    endpointUrl.trim().length > 0 && !/^https:\/\/[^\s/$.?#].[^\s]*$/.test(endpointUrl.trim())
      ? isZh
        ? "自定义推理端点必须使用 https:// 安全协议"
        : "Custom model endpoints must use https:// transport"
      : null;

  const surfaceTokens = [
    {
      name: isZh ? "暖炭黑曜画布" : "Editor Obsidian",
      token: "--crs-bg-canvas",
      dark: "#14120b",
      light: "#f7f7f4",
      bg: "var(--crs-bg-canvas)",
    },
    {
      name: isZh ? "侧栏文件面板" : "Sidebar Panel",
      token: "--crs-bg-panel",
      dark: "#1c1a14",
      light: "#eeeee8",
      bg: "var(--crs-bg-panel)",
    },
    {
      name: isZh ? "激活标签悬浮层" : "Elevated Surface",
      token: "--crs-bg-elevated",
      dark: "#26231b",
      light: "#ffffff",
      bg: "var(--crs-bg-elevated)",
    },
    {
      name: isZh ? "雪花石膏主动作" : "Alabaster Action",
      token: "--crs-action",
      dark: "#edecec",
      light: "#1b1913",
      bg: "var(--crs-action)",
      inverted: true,
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--crs-bg-canvas)",
        color: "var(--crs-ink)",
        fontFamily: "var(--crs-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-8 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Header */}
        <header className="flex flex-col justify-between gap-4 border-b border-[var(--crs-border)] pb-6 sm:flex-row sm:items-end">
          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <TraceMark className="h-6 w-6 text-[var(--crs-ink)]" />
              <span className="text-xs font-medium text-[var(--crs-ink-secondary)]">
                {isZh
                  ? "痕码编辑器 TraceIDE · Cursor 原语实验室"
                  : "TraceIDE · Cursor Editor Primitives Lab"}
              </span>
              <CrsBadge tone="accent">v2.4 · Agent</CrsBadge>
            </div>
            <h1 className="text-2xl font-semibold tracking-[-0.025em] sm:text-3xl">
              {isZh
                ? "暖炭黑曜表面、翠绿/玫瑰内联 Diff 与 ⌘K 原语"
                : "Warm Obsidian Canvas, Inline Diff Ribbons & ⌘K Primitives"}
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-[var(--crs-ink-secondary)]">
              {isZh
                ? "暗色默认 #14120b/#1c1a14/#26231b 配 #edecec 暖雪花石膏墨色，亮色切换至典藏米白 #f7f7f4/#eeeee8；内联 Diff 丝带与幽灵 Tab 补全专为长时编码打造。"
                : "Warm #14120b/#1c1a14/#26231b obsidian with #edecec alabaster ink by default, paired with #f7f7f4/#eeeee8 archival cream light mode, emerald/rose diff ribbons, and Tab ghost previews."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <CrsKbd>⌘K</CrsKbd>
            <CrsKbd>Tab</CrsKbd>
            <CrsKbd>⌘L</CrsKbd>
            <CrsKbd>Esc</CrsKbd>
          </div>
        </header>

        {/* 1. Surface Ladder */}
        <section className="space-y-3">
          <h2 className="text-xs font-semibold tracking-[0.04em] text-[var(--crs-ink-secondary)] uppercase">
            {isZh ? "1. 暖炭黑曜 × 典藏米白表面阶梯" : "1. Warm Obsidian & Archival Cream Ladder"}
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {surfaceTokens.map((s) => (
              <div
                key={s.token}
                style={{
                  backgroundColor: s.bg,
                  color: s.inverted ? "var(--crs-action-ink)" : "var(--crs-ink)",
                  borderColor: "var(--crs-border-strong)",
                  borderRadius: "var(--crs-radius-md)",
                }}
                className="min-w-0 space-y-1.5 border p-3.5"
              >
                <div className="text-xs font-semibold">{s.name}</div>
                <div
                  style={{ fontFamily: "var(--crs-font-mono)" }}
                  className="truncate text-[11px] opacity-80"
                >
                  {s.token}
                </div>
                <div
                  style={{ fontFamily: "var(--crs-font-mono)" }}
                  className="crs-tabular text-[10px] opacity-70"
                >
                  D {s.dark} · L {s.light}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Floating ⌘K Composer + Inline Monospace Diff Ribbon */}
        <section className="grid gap-5 lg:grid-cols-12">
          <CrsPanel className="min-w-0 space-y-4 p-4 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold">
                <CrsIcon icon={Command} size="sm" className="text-[var(--crs-accent-ink)]" />
                <span>
                  {isZh
                    ? "2. 悬浮 ⌘K 胶囊与内联 Diff 丝带"
                    : "2. Floating ⌘K Pill & Inline Diff Ribbon"}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <CrsBadge tone="add">+2</CrsBadge>
                <CrsBadge tone="del">−1</CrsBadge>
              </div>
            </div>

            {/* Floating ⌘K Pill */}
            <div
              style={{
                backgroundColor: "var(--crs-bg-composer)",
                borderColor: "var(--crs-border-strong)",
                borderRadius: "var(--crs-radius-lg)",
                boxShadow: "var(--crs-shadow-composer)",
              }}
              className="crs-input-ring flex flex-wrap items-center gap-2 border px-3 py-2"
            >
              <CrsKbd>⌘K</CrsKbd>
              <input
                type="text"
                value={cmdkText}
                onChange={(e) => setCmdkText(e.target.value)}
                aria-label={isZh ? "行内 ⌘K 指令" : "Inline Cmd+K prompt"}
                className="min-w-0 flex-1 bg-transparent text-xs text-[var(--crs-ink)] outline-none placeholder:text-[var(--crs-ink-muted)]"
              />
              <CrsButton variant="primary" size="xs" onClick={() => setHunkDecision("pending")}>
                <CrsIcon icon={Sparkles} size="xs" />
                <span>{isZh ? "生成 Diff" : "Generate"}</span>
              </CrsButton>
            </div>

            {/* Inline Diff Viewport */}
            <div
              style={{
                backgroundColor: "var(--crs-bg-canvas)",
                borderColor: "var(--crs-border)",
                borderRadius: "var(--crs-radius-sm)",
              }}
              className="crs-diff-settle overflow-hidden border"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--crs-border)] bg-[var(--crs-bg-panel)] px-3 py-1.5 text-[11px]">
                <span
                  style={{ fontFamily: "var(--crs-font-mono)" }}
                  className="text-[var(--crs-ink-secondary)]"
                >
                  src/net/retry.ts · L18-L21
                </span>
                <div className="flex items-center gap-1.5">
                  <CrsButton variant="accept" size="xs" onClick={() => setHunkDecision("accepted")}>
                    <CrsIcon icon={Check} size="xs" />
                    <span>{isZh ? "采纳" : "Accept"}</span>
                  </CrsButton>
                  <CrsButton variant="reject" size="xs" onClick={() => setHunkDecision("rejected")}>
                    <CrsIcon icon={X} size="xs" />
                    <span>{isZh ? "拒绝" : "Reject"}</span>
                  </CrsButton>
                </div>
              </div>
              <div className="py-1.5">
                <CrsDiffLine
                  lineNo={18}
                  type="ctx"
                  code="export async function fetchWithRetry(url: string, signal: AbortSignal) {"
                />
                {hunkDecision !== "accepted" ? (
                  <CrsDiffLine lineNo={19} type="del" code="  return await fetch(url);" />
                ) : null}
                {hunkDecision !== "rejected" ? (
                  <>
                    <CrsDiffLine
                      lineNo={19}
                      type="add"
                      code="  const delay = Math.min(2000, 120 * 2 ** attempt);"
                    />
                    <CrsDiffLine
                      lineNo={20}
                      type="add"
                      code="  return await fetch(url, { signal, keepalive: true });"
                    />
                  </>
                ) : null}
                <CrsDiffLine lineNo={21} type="ctx" code="}" />
              </div>
            </div>
          </CrsPanel>

          {/* 3. Tab Ghost Autocomplete + Motion */}
          <CrsPanel className="min-w-0 space-y-4 p-4 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xs font-semibold">
                {isZh ? "3. Tab 幽灵补全预览" : "3. Tab Ghost Autocomplete"}
              </h2>
              <CrsButton variant="ghost" size="xs" onClick={() => setGhostAccepted(false)}>
                <CrsIcon icon={RotateCcw} size="xs" />
                <span>{isZh ? "重置" : "Reset"}</span>
              </CrsButton>
            </div>

            <div
              style={{
                backgroundColor: "var(--crs-bg-canvas)",
                borderColor: "var(--crs-border)",
                borderRadius: "var(--crs-radius-sm)",
                fontFamily: "var(--crs-font-mono)",
              }}
              className="space-y-1.5 border p-3 text-xs leading-6"
            >
              <div className="text-[var(--crs-ink)]">const cached = tokenCache.get(key);</div>
              <div className="overflow-x-auto whitespace-pre">
                <span className="text-[var(--crs-ink)]">if (cached) </span>
                <span
                  style={{
                    color: ghostAccepted ? "var(--crs-ink)" : "var(--crs-ink-ghost)",
                  }}
                  className={ghostAccepted ? "crs-diff-settle" : "crs-ghost-in italic"}
                >
                  return cached.slice(0, maxTokens);
                </span>
                <span
                  style={{ backgroundColor: "var(--crs-accent)" }}
                  className="crs-caret ml-0.5 inline-block h-3.5 w-[2px] align-middle"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-[11px] text-[var(--crs-ink-muted)]">
                <CrsKbd>Tab</CrsKbd>
                <span>
                  {ghostAccepted
                    ? isZh
                      ? "已写入缓冲区"
                      : "Committed"
                    : isZh
                      ? "采纳幽灵建议"
                      : "Accept ghost"}
                </span>
              </div>
              <CrsButton
                variant={ghostAccepted ? "subtle" : "primary"}
                size="xs"
                onClick={() => setGhostAccepted((v) => !v)}
              >
                <span>
                  {ghostAccepted ? (isZh ? "撤回" : "Undo") : isZh ? "按 Tab 采纳" : "Accept Tab"}
                </span>
              </CrsButton>
            </div>

            <div className="flex items-center justify-between border-t border-[var(--crs-border)] pt-3">
              <div className="min-w-0">
                <div className="text-xs font-medium">
                  {isZh ? "隐私模式（零云端留存）" : "Privacy Mode"}
                </div>
                <div className="text-[11px] text-[var(--crs-ink-muted)]">
                  {isZh ? "代码片段仅驻留本地索引" : "Zero server-side code storage"}
                </div>
              </div>
              <CrsSwitch
                checked={privacyMode}
                onChange={setPrivacyMode}
                ariaLabel={isZh ? "切换隐私模式" : "Toggle Privacy Mode"}
              />
            </div>
          </CrsPanel>
        </section>

        {/* 4. 7-State Controls & Validation */}
        <section className="grid gap-5 lg:grid-cols-12">
          <CrsPanel className="min-w-0 space-y-4 p-4 lg:col-span-6">
            <h2 className="text-xs font-semibold">
              {isZh ? "4. 编辑器按钮七态边界与骨架屏" : "4. 7-State Editor Buttons & Skeletons"}
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <CrsButton variant="primary">
                <CrsIcon icon={Play} size="xs" />
                <span>{isZh ? "全部应用" : "Apply All"}</span>
              </CrsButton>
              <CrsButton variant="subtle">
                <CrsIcon icon={GitBranch} size="xs" />
                <span>main</span>
              </CrsButton>
              <CrsButton variant="outline">
                <CrsIcon icon={Terminal} size="xs" />
                <span>{isZh ? "运行测试" : "Run checks"}</span>
              </CrsButton>
              <CrsButton variant="accept" size="sm">
                <CrsIcon icon={Check} size="xs" />
                <span>{isZh ? "通过" : "Accept"}</span>
              </CrsButton>
              <CrsButton variant="reject" size="sm">
                <CrsIcon icon={X} size="xs" />
                <span>{isZh ? "驳回" : "Reject"}</span>
              </CrsButton>
            </div>
            <div className="flex flex-wrap items-center gap-2 border-t border-[var(--crs-border)] pt-3">
              <CrsButton
                variant="primary"
                size="sm"
                loading={loadingApply}
                onClick={() => {
                  setLoadingApply(true);
                  window.setTimeout(() => setLoadingApply(false), 1100);
                }}
              >
                <span>
                  {loadingApply
                    ? isZh
                      ? "正在索引…"
                      : "Indexing…"
                    : isZh
                      ? "触发加载态"
                      : "Test loading"}
                </span>
              </CrsButton>
              <CrsButton variant="outline" size="sm" disabled>
                <span>{isZh ? "禁用态 Disabled" : "Disabled"}</span>
              </CrsButton>
              <div className="flex min-w-28 flex-1 items-center gap-2">
                <CrsSkeleton className="h-2.5 w-16" />
                <CrsSkeleton className="h-2.5 flex-1" />
              </div>
            </div>
          </CrsPanel>

          <CrsPanel className="min-w-0 space-y-3 p-4 lg:col-span-6">
            <h2 className="text-xs font-semibold">
              {isZh ? "5. 表单边界校验与无障碍报错" : "5. Input Validation & Accessible Alert"}
            </h2>
            <CrsTextField
              id="crs-lab-endpoint"
              label={isZh ? "自定义模型代理地址" : "Custom Model Gateway URL"}
              value={endpointUrl}
              onChange={(e) => setEndpointUrl(e.target.value)}
              error={urlError}
              hint={
                isZh
                  ? "改为 https://api.traceide.dev/v1 即可通过校验"
                  : "Change to https://api.traceide.dev/v1 to clear error"
              }
              style={{ fontFamily: "var(--crs-font-mono)" }}
            />
            {!urlError && endpointUrl.trim().length > 0 ? (
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--crs-diff-add-ink)]">
                <CrsIcon icon={Check} size="xs" />
                <span>{isZh ? "TLS 端点校验通过" : "HTTPS endpoint verified"}</span>
              </div>
            ) : null}
          </CrsPanel>
        </section>
      </div>
    </div>
  );
}
