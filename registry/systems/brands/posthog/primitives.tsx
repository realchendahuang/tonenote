import {
  Activity,
  BarChart3,
  Check,
  Code2,
  Flag,
  Play,
  RotateCcw,
  Sparkles,
  Terminal,
  Video,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room HogStack geometric stacked telemetry mark (zero PostHog hedgehog trademarks).
 */
export function HogStackMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#151515" />
      <rect x="6" y="18" width="5" height="8" rx="1.5" fill="#1d4aff" />
      <rect x="13.5" y="13" width="5" height="13" rx="1.5" fill="#f9bd2b" />
      <rect x="21" y="7" width="5" height="19" rx="1.5" fill="#f54e00" />
    </svg>
  );
}

export type PostHogIconSize = "xs" | "sm" | "md" | "lg";

const PHG_ICON_SPECS: Record<PostHogIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.9 },
  sm: { px: 16, stroke: 1.85 },
  md: { px: 18, stroke: 1.85 },
  lg: { px: 22, stroke: 1.75 },
};

export function PostHogIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: PostHogIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = PHG_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function PostHogSpinner({
  size = 14,
  className = "",
  label = "Loading",
}: {
  size?: number;
  className?: string;
  label?: string;
}) {
  return (
    <span
      role="status"
      aria-label={label}
      style={{ width: size, height: size }}
      className={`phg-spinner shrink-0 ${className}`}
    />
  );
}

export function PostHogSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      style={{ borderRadius: "var(--phg-radius-xs)" }}
      className={`phg-skeleton ${className}`}
    />
  );
}

export interface PostHogButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "paper" | "yellow" | "orange" | "danger" | "dark" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

/**
 * Signature PostHog Tactile 2px Bottom-Shadow Bordered Technical Button.
 * Translates 2px down and collapses its solid bottom shadow on press.
 * Note: "orange" is strictly brand/CTA accent; use "danger" (--phg-red) for errors/destructive actions.
 */
export function PostHogButton({
  variant = "paper",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: PostHogButtonProps) {
  const isDisabled = disabled || loading;
  const sizeClass =
    size === "sm"
      ? "h-8 px-3 text-xs gap-1.5"
      : size === "lg"
        ? "h-11 px-5 text-[15px] gap-2"
        : "h-9.5 px-4 text-sm gap-1.5";

  const styleMap: Record<NonNullable<PostHogButtonProps["variant"]>, React.CSSProperties> = {
    paper: {
      backgroundColor: "var(--phg-bg-card)",
      color: "var(--phg-ink)",
      border: "1px solid var(--phg-border)",
      boxShadow: "0 2px 0 var(--phg-btn-lip)",
    },
    yellow: {
      backgroundColor: "var(--phg-yellow)",
      color: "var(--phg-ink-on-yellow)",
      border: "1px solid var(--phg-yellow-lip)",
      boxShadow: "0 2px 0 var(--phg-yellow-lip)",
    },
    orange: {
      backgroundColor: "var(--phg-orange-btn)",
      color: "var(--phg-on-color)",
      border: "1px solid var(--phg-orange-lip)",
      boxShadow: "0 2px 0 var(--phg-orange-lip)",
    },
    danger: {
      backgroundColor: "var(--phg-red-btn)",
      color: "var(--phg-on-color)",
      border: "1px solid var(--phg-red-lip)",
      boxShadow: "0 2px 0 var(--phg-red-lip)",
    },
    dark: {
      backgroundColor: "var(--phg-btn-dark-bg)",
      color: "var(--phg-btn-dark-fg)",
      border: "1px solid var(--phg-btn-dark-border)",
      boxShadow: "0 2px 0 var(--phg-btn-dark-lip)",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--phg-ink)",
      border: "1px solid transparent",
      boxShadow: "none",
    },
  };

  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        fontFamily: "var(--phg-font-sans)",
        borderRadius: "var(--phg-radius-sm)",
        ...styleMap[variant],
      }}
      className={[
        variant === "ghost"
          ? "inline-flex min-w-0 select-none items-center justify-center font-semibold whitespace-nowrap cursor-pointer transition-colors duration-150 hover:bg-[var(--phg-bg-hover)]"
          : "phg-tactile-btn inline-flex min-w-0 select-none items-center justify-center font-bold whitespace-nowrap cursor-pointer",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--phg-blue)] focus-visible:ring-offset-1",
        "disabled:cursor-not-allowed disabled:opacity-55",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <PostHogSpinner size={size === "sm" ? 12 : 14} /> : null}
      {children}
    </button>
  );
}

export type PostHogBadgeTone =
  | "yellow"
  | "orange"
  | "blue"
  | "green"
  | "purple"
  | "red"
  | "neutral";

const BADGE_TONES: Record<
  PostHogBadgeTone,
  { bg: string; color: string; border: string; dot: string }
> = {
  yellow: {
    bg: "var(--phg-yellow-soft)",
    color: "var(--phg-yellow-ink)",
    border: "rgba(184, 130, 8, 0.35)",
    dot: "var(--phg-yellow)",
  },
  orange: {
    bg: "var(--phg-orange-soft)",
    color: "var(--phg-orange-ink)",
    border: "rgba(245, 78, 0, 0.32)",
    dot: "var(--phg-orange)",
  },
  blue: {
    bg: "var(--phg-blue-soft)",
    color: "var(--phg-blue-ink)",
    border: "rgba(29, 74, 255, 0.32)",
    dot: "var(--phg-blue)",
  },
  green: {
    bg: "var(--phg-green-soft)",
    color: "var(--phg-green-ink)",
    border: "rgba(47, 158, 68, 0.32)",
    dot: "var(--phg-green)",
  },
  purple: {
    bg: "var(--phg-purple-soft)",
    color: "var(--phg-purple-ink)",
    border: "rgba(109, 79, 255, 0.32)",
    dot: "var(--phg-purple)",
  },
  red: {
    bg: "var(--phg-red-soft)",
    color: "var(--phg-red-ink)",
    border: "rgba(217, 56, 58, 0.32)",
    dot: "var(--phg-red)",
  },
  neutral: {
    bg: "var(--phg-bg-chrome)",
    color: "var(--phg-ink-secondary)",
    border: "var(--phg-border)",
    dot: "var(--phg-ink-muted)",
  },
};

export function PostHogBadge({
  tone = "neutral",
  dot = false,
  pulse = false,
  children,
}: {
  tone?: PostHogBadgeTone;
  dot?: boolean;
  pulse?: boolean;
  children: React.ReactNode;
}) {
  const s = BADGE_TONES[tone];
  return (
    <span
      style={{
        backgroundColor: s.bg,
        color: s.color,
        borderColor: s.border,
        fontFamily: "var(--phg-font-mono)",
        borderRadius: "var(--phg-radius-xs)",
      }}
      className="inline-flex items-center gap-1.5 border px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap"
    >
      {dot ? (
        <span
          style={{ backgroundColor: s.dot }}
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${pulse ? "phg-live-blink" : ""}`}
        />
      ) : null}
      {children}
    </span>
  );
}

export interface PostHogWindowTab {
  id: string;
  label: string;
  icon?: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
}

/**
 * Playful PostHog OS-Window container with mac/retro desktop dots, interactive tab strip, and breadcrumb bar.
 */
export function PostHogWindow({
  title,
  tabs,
  activeTab,
  onTabChange,
  rightSlot,
  className = "",
  bodyClassName = "p-5",
  children,
}: {
  title: string;
  tabs?: PostHogWindowTab[];
  activeTab?: string;
  onTabChange?: (id: string) => void;
  rightSlot?: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--phg-bg-card)",
        borderColor: "var(--phg-border)",
        borderRadius: "var(--phg-radius-md)",
        boxShadow: "var(--phg-shadow-window)",
      }}
      className={`min-w-0 overflow-hidden border ${className}`}
    >
      {/* OS Title / Tab Chrome */}
      <div
        style={{
          backgroundColor: "var(--phg-bg-chrome)",
          borderColor: "var(--phg-border)",
        }}
        className="flex flex-wrap items-center justify-between gap-2 border-b px-3 pt-2 pb-0"
      >
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          {/* Playful OS Window Dots */}
          <div className="flex shrink-0 items-center gap-1.5 pb-2 pr-1" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--phg-orange)] ring-1 ring-[var(--phg-border)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--phg-yellow)] ring-1 ring-[var(--phg-border)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--phg-green)] ring-1 ring-[var(--phg-border)]" />
          </div>

          {tabs && tabs.length > 0 ? (
            <div role="tablist" className="flex min-w-0 flex-wrap items-end gap-1">
              {tabs.map((tab) => {
                const active = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onTabChange?.(tab.id)}
                    style={{
                      backgroundColor: active ? "var(--phg-bg-card)" : "transparent",
                      color: active ? "var(--phg-ink)" : "var(--phg-ink-secondary)",
                      borderColor: active ? "var(--phg-border)" : "transparent",
                      borderRadius: "6px 6px 0 0",
                      fontFamily: "var(--phg-font-mono)",
                    }}
                    className={`relative -mb-px inline-flex cursor-pointer items-center gap-1.5 border border-b-0 px-2.5 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--phg-blue)] ${
                      active ? "z-10" : "hover:bg-[var(--phg-bg-hover)]"
                    }`}
                  >
                    {tab.icon ? (
                      <PostHogIcon
                        icon={tab.icon}
                        size="xs"
                        className={active ? "text-[var(--phg-orange-ink)]" : ""}
                      />
                    ) : null}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <span
              style={{ fontFamily: "var(--phg-font-mono)" }}
              className="truncate pb-2 text-xs font-bold text-[var(--phg-ink-secondary)]"
            >
              {title}
            </span>
          )}
        </div>

        {rightSlot ? <div className="pb-2">{rightSlot}</div> : null}
      </div>

      <div className={bodyClassName}>{children}</div>
    </div>
  );
}

export function PostHogSwitch({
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
        backgroundColor: checked ? "var(--phg-yellow)" : "var(--phg-bg-chrome)",
        borderColor: checked ? "var(--phg-yellow-lip)" : "var(--phg-border-strong)",
      }}
      className="inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-[5px] border p-0.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--phg-blue)]"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--phg-ink-on-yellow)" : "var(--phg-ink-muted)",
        }}
        className={`block h-4.5 w-4.5 rounded-[3px] transition-transform duration-150 ${
          checked ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
}

export default function PostHogPrimitivesDemo({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [pressCount, setPressCount] = React.useState(3);
  const [osTab, setOsTab] = React.useState("funnels");
  const [slowMo, setSlowMo] = React.useState(false);
  const [raceOn, setRaceOn] = React.useState(true);
  const [raceRun, setRaceRun] = React.useState(0);

  const dataSwatches = [
    {
      name: "Lemon Canvas",
      hex: "#eeefe9",
      text: "#151515",
      role: isZh ? "Lemon UI 官方底" : "Lemon UI Canvas",
    },
    {
      name: "PostHog Blue",
      hex: "#1d4aff",
      text: "#ffffff",
      role: isZh ? "三原色 · 主蓝" : "Primary Triad",
    },
    { name: "PostHog Yellow", hex: "#f9bd2b", text: "#151515", role: "10.7:1 AAA" },
    {
      name: "PostHog Orange",
      hex: "#f54e00",
      text: "#ffffff",
      role: isZh ? "仅品牌/链接，非报错" : "Brand Only · != Error",
    },
    {
      name: "Danger Red",
      hex: "#d9383a",
      text: "#ffffff",
      role: isZh ? "专用报错/$exception" : "Errors / $exception",
    },
    {
      name: "PostHog Dark",
      hex: "#1d1f27",
      text: "#f3f4ef",
      role: isZh ? "暗黑窗口卡片" : "3000 Dark Card",
    },
  ];

  const motionTracks = [
    {
      name: isZh ? "2px 物理下沉 · 90ms" : "2px Tactile Press · 90ms",
      curve: "cubic-bezier(0.2, 0, 0, 1)",
      ms: 90,
      color: "var(--phg-yellow)",
    },
    {
      name: isZh ? "实测悬停变色 · 150ms" : "Live Hover Snap · 150ms",
      curve: "cubic-bezier(0.4, 0, 0.2, 1)",
      ms: 150,
      color: "var(--phg-orange)",
    },
    {
      name: isZh ? "OS 标签切页 · 220ms" : "OS Tab Reveal · 220ms",
      curve: "cubic-bezier(0.2, 0, 0, 1)",
      ms: 220,
      color: "var(--phg-blue)",
    },
    {
      name: isZh ? "漏斗柱状更新 · 300ms" : "Funnel Bar Ease · 300ms",
      curve: "cubic-bezier(0.4, 0, 0.2, 1)",
      ms: 300,
      color: "var(--phg-green)",
    },
  ];

  const triggerRace = () => {
    setRaceOn(false);
    setRaceRun((n) => n + 1);
    window.setTimeout(() => setRaceOn(true), 60);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--phg-bg)",
        color: "var(--phg-ink)",
        fontFamily: "var(--phg-font-sans)",
      }}
      className="phg-paper-grid min-h-full w-full overflow-x-hidden px-4 py-8 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Top OS Window Header */}
        <PostHogWindow
          title="hogstack.os / design-system / primitives.tsx"
          rightSlot={
            <PostHogBadge tone="yellow" dot>
              v3000 · Warm Paper
            </PostHogBadge>
          }
          bodyClassName="p-6 sm:p-7"
        >
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="min-w-0 max-w-xl space-y-2.5">
              <div className="inline-flex items-center gap-2">
                <HogStackMark className="h-7 w-7" />
                <PostHogBadge tone="orange">
                  {isZh ? "PostHog 工程纸面原语实验室" : "PostHog Technical Paper Primitives Lab"}
                </PostHogBadge>
              </div>
              <h1
                style={{ fontFamily: "var(--phg-font-display)", color: "var(--phg-ink)" }}
                className="text-2xl font-extrabold tracking-[-0.025em] sm:text-4xl"
              >
                {isZh
                  ? "暖调工程纸、2px 机械底影按钮与 OS 窗口语法"
                  : "Warm technical paper, 2px tactile buttons & OS-window chrome"}
              </h1>
              <p className="text-sm leading-relaxed text-[var(--phg-ink-secondary)]">
                {isZh
                  ? "对齐 PostHog Lemon UI 官方规范：以 #eeefe9 暖米画布、1px 硬边框、2px 实体底影与 #1d4aff / #f54e00 / #f9bd2b 三原色构建高密度产品分析界面，报错语义严格使用独立危险红。"
                  : "Aligned with PostHog Lemon UI: matte #eeefe9 canvas, crisp 1px lines, 2px bottom-shadow buttons, and the #1d4aff / #f54e00 / #f9bd2b triad — with errors strictly isolated to Danger Red."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <PostHogButton variant="yellow" onClick={() => setPressCount((c) => c + 1)}>
                <PostHogIcon icon={Sparkles} size="xs" />
                <span className="phg-tabular">
                  {isZh ? `按压测试 (${pressCount})` : `Press tactile (${pressCount})`}
                </span>
              </PostHogButton>
              <PostHogButton variant="paper" onClick={() => setPressCount(0)}>
                <PostHogIcon icon={RotateCcw} size="xs" />
                <span>{isZh ? "清零" : "Reset"}</span>
              </PostHogButton>
            </div>
          </div>
        </PostHogWindow>

        {/* 1. Tactile 2px Bottom-Shadow Button Lab + OS Tab Playground */}
        <section className="grid gap-5 lg:grid-cols-12">
          <PostHogWindow title="buttons.spec.css — 2px bottom-shadow" className="lg:col-span-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2
                  style={{ fontFamily: "var(--phg-font-display)" }}
                  className="text-base font-extrabold"
                >
                  {isZh ? "1. 2px 实体底影技术按钮" : "1. Tactile 2px Bottom-Shadow Buttons"}
                </h2>
                <PostHogBadge tone="neutral">box-shadow: 0 2px 0</PostHogBadge>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <PostHogButton variant="yellow" onClick={() => setPressCount((c) => c + 1)}>
                  <PostHogIcon icon={Play} size="xs" />
                  <span>{isZh ? "免费开始使用" : "Get started - free"}</span>
                </PostHogButton>
                <PostHogButton variant="orange" onClick={() => setPressCount((c) => c + 1)}>
                  <PostHogIcon icon={Flag} size="xs" />
                  <span>{isZh ? "发布灰度规则" : "Deploy flag"}</span>
                </PostHogButton>
                <PostHogButton variant="paper" onClick={() => setPressCount((c) => c + 1)}>
                  <PostHogIcon icon={Terminal} size="xs" />
                  <span>{isZh ? "运行 HogQL" : "Run HogQL"}</span>
                </PostHogButton>
                <PostHogButton variant="dark" size="sm" onClick={() => setPressCount((c) => c + 1)}>
                  <PostHogIcon icon={Code2} size="xs" />
                  <span>{isZh ? "安装 SDK" : "Install SDK"}</span>
                </PostHogButton>
                <PostHogButton
                  variant="danger"
                  size="sm"
                  onClick={() => setPressCount((c) => c + 1)}
                >
                  <span>{isZh ? "吊销密钥" : "Revoke Key"}</span>
                </PostHogButton>
                <PostHogButton variant="paper" size="sm" loading>
                  <span>{isZh ? "查询中" : "Querying"}</span>
                </PostHogButton>
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t border-[var(--phg-border-subtle)] pt-3.5">
                <PostHogBadge tone="green" dot pulse>
                  {isZh ? "采集正常 14.2k/s" : "Ingesting 14.2k/s"}
                </PostHogBadge>
                <PostHogBadge tone="yellow">100% Rollout</PostHogBadge>
                <PostHogBadge tone="orange">Brand CTA</PostHogBadge>
                <PostHogBadge tone="red">$exception</PostHogBadge>
                <PostHogBadge tone="blue">HogQL 2.1</PostHogBadge>
                <PostHogBadge tone="purple">A/B Stat-Sig</PostHogBadge>
              </div>

              {/* Loading & Skeleton Boundary Preview */}
              <div className="grid gap-3 border-t border-[var(--phg-border-subtle)] pt-3.5 sm:grid-cols-2">
                <div className="flex items-center gap-2 text-xs text-[var(--phg-ink-secondary)]">
                  <PostHogSpinner size={14} />
                  <span style={{ fontFamily: "var(--phg-font-mono)" }}>
                    {isZh ? "ClickHouse 分片同步中…" : "Syncing ClickHouse shard..."}
                  </span>
                </div>
                <div className="space-y-1.5">
                  <PostHogSkeleton className="h-3 w-4/5" />
                  <PostHogSkeleton className="h-3 w-3/5" />
                </div>
              </div>
            </div>
          </PostHogWindow>

          <PostHogWindow
            title="os-tabs.window"
            tabs={[
              { id: "funnels", label: "funnels.hog", icon: BarChart3 },
              { id: "flags", label: "flags.json", icon: Flag },
              { id: "replay", label: "replay.log", icon: Video },
            ]}
            activeTab={osTab}
            onTabChange={setOsTab}
            className="lg:col-span-6"
          >
            <div className="phg-panel-pop space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-bold text-[var(--phg-ink)]">
                  {osTab === "funnels"
                    ? isZh
                      ? "2. OS 标签窗口 · 漏斗查询定义"
                      : "2. OS Tab Window · Funnel Spec"
                    : osTab === "flags"
                      ? isZh
                        ? "2. OS 标签窗口 · 灰度评估 JSON"
                        : "2. OS Tab Window · Flag Payload"
                      : isZh
                        ? "2. OS 标签窗口 · 会话事件流"
                        : "2. OS Tab Window · Replay Stream"}
                </span>
                <PostHogBadge tone="blue">6px 6px 0 0</PostHogBadge>
              </div>

              <pre
                style={{
                  backgroundColor: "var(--phg-code-bg)",
                  color: "var(--phg-code-ink)",
                  fontFamily: "var(--phg-font-mono)",
                  borderRadius: "var(--phg-radius-sm)",
                }}
                className="max-w-full overflow-x-auto p-3.5 text-xs leading-relaxed"
              >
                <code>
                  {osTab === "funnels"
                    ? `SELECT step_name, count(DISTINCT person_id)\nFROM events\nWHERE event IN ('$pageview', 'cli_init', 'first_event')\nGROUP BY step_name`
                    : osTab === "flags"
                      ? `{\n  "key": "new-hogql-autocomplete",\n  "active": true,\n  "rollout_percentage": 65,\n  "filters": { "plan": "pro" }\n}`
                      : `00:02.1  $pageview   /pricing\n00:08.4  click       button#start-free\n00:14.9  POST        /e/capture  200 OK (18ms)`}
                </code>
              </pre>
            </div>
          </PostHogWindow>
        </section>

        {/* 3. Warm Paper & Live Data Spectrum Swatches */}
        <PostHogWindow title="palette.tokens.css — warm paper + live posthog.com data colors">
          <div className="space-y-4">
            <h2
              style={{ fontFamily: "var(--phg-font-display)" }}
              className="text-base font-extrabold"
            >
              {isZh ? "3. 暖工程纸色阶与实测数据色谱" : "3. Warm Technical Paper & Data Spectrum"}
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {dataSwatches.map((sw) => (
                <div
                  key={sw.name}
                  style={{
                    backgroundColor: sw.hex,
                    color: sw.text,
                    borderColor: "var(--phg-border)",
                    borderRadius: "var(--phg-radius-sm)",
                  }}
                  className="flex min-w-0 flex-col justify-between border p-3"
                >
                  <span
                    style={{ fontFamily: "var(--phg-font-mono)" }}
                    className="text-[11px] font-bold"
                  >
                    {sw.hex}
                  </span>
                  <div className="mt-5">
                    <div className="truncate text-xs font-extrabold">{sw.name}</div>
                    <div className="truncate text-[10px] opacity-85">{sw.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </PostHogWindow>

        {/* 4. 150ms Technical Motion Lab */}
        <PostHogWindow
          title="motion.lab — live posthog.com 150ms cubic-bezier(0.4, 0, 0.2, 1)"
          rightSlot={
            <div className="flex items-center gap-1.5">
              <PostHogButton
                variant={slowMo ? "yellow" : "paper"}
                size="sm"
                onClick={() => setSlowMo((s) => !s)}
              >
                <span>{slowMo ? "0.3x" : "1x"}</span>
              </PostHogButton>
              <PostHogButton variant="orange" size="sm" onClick={triggerRace}>
                <PostHogIcon icon={Activity} size="xs" />
                <span>{isZh ? "重播" : "Replay"}</span>
              </PostHogButton>
            </div>
          }
        >
          <div className="grid gap-3 sm:grid-cols-2">
            {motionTracks.map((track) => (
              <div
                key={`${track.name}-${raceRun}`}
                style={{
                  backgroundColor: "var(--phg-bg)",
                  borderColor: "var(--phg-border-subtle)",
                  borderRadius: "var(--phg-radius-sm)",
                }}
                className="min-w-0 space-y-2 border p-3"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-[var(--phg-ink)]">{track.name}</span>
                  <span
                    style={{ fontFamily: "var(--phg-font-mono)" }}
                    className="truncate text-[10px] text-[var(--phg-ink-muted)]"
                  >
                    {track.curve}
                  </span>
                </div>
                <div
                  style={{ backgroundColor: "var(--phg-bg-chrome)" }}
                  className="h-2.5 w-full overflow-hidden rounded-[3px] border border-[var(--phg-border)]"
                >
                  <div
                    style={{
                      width: raceOn ? "100%" : "12%",
                      backgroundColor: track.color,
                      transitionProperty: "width",
                      transitionDuration: `${slowMo ? track.ms * 3.5 : track.ms}ms`,
                      transitionTimingFunction: track.curve,
                    }}
                    className="h-full"
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-[11px] text-[var(--phg-ink-muted)]">
            <PostHogIcon icon={Check} size="xs" className="text-[var(--phg-green-ink)]" />
            <span>
              {isZh
                ? "动效克制在 90ms–300ms 工程刻度内，严禁无意义漂浮与慢速渐变。"
                : "Motion stays crisp within 90ms–300ms engineering budgets with zero floaty parallax."}
            </span>
          </div>
        </PostHogWindow>
      </div>
    </div>
  );
}
