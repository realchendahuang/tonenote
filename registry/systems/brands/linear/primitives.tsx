import {
  Activity,
  AlertCircle,
  Command,
  Cpu,
  Filter,
  FolderGit2,
  GitBranch,
  GitPullRequest,
  Inbox,
  Layers,
  Loader2,
  Play,
  Plus,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import * as React from "react";

export type LinearLocale = "zh" | "en";
export type LinearIssueStatus = "backlog" | "todo" | "in-progress" | "done" | "canceled";
export type LinearPriority = "urgent" | "high" | "medium" | "low";

/**
 * Clean-room geometric orbital/horizon engineering mark (zero proprietary Linear logos).
 */
export function LinearApertureMark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.85" />
      <path
        d="M5.5 14.5L14.5 5.5M7.5 18L18 7.5M11.5 20L20 11.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Calibrated 1.5px surgical hairline functional icon wrapper over lucide-react.
 */
export type LinearIconSize = "xs" | "sm" | "md" | "lg";

const LINEAR_ICON_SPECS: Record<LinearIconSize, { px: number; stroke: number }> = {
  xs: { px: 13, stroke: 1.6 },
  sm: { px: 15, stroke: 1.5 },
  md: { px: 16, stroke: 1.5 },
  lg: { px: 18, stroke: 1.45 },
};

export function LinearIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: LinearIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = LINEAR_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Authentic Linear Issue Status SVG Glyphs:
 * Backlog (dashed), Todo (ring), In Progress (amber half-pie), Done (indigo check), Canceled.
 */
export function LinearStatusIcon({
  status,
  size = 15,
}: {
  status: LinearIssueStatus;
  size?: number;
}) {
  switch (status) {
    case "backlog":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          className="shrink-0"
          aria-hidden="true"
        >
          <circle
            cx="8"
            cy="8"
            r="5.75"
            stroke="var(--lin-ink-muted)"
            strokeWidth="1.4"
            strokeDasharray="2.1 2.1"
          />
        </svg>
      );
    case "todo":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          className="shrink-0"
          aria-hidden="true"
        >
          <circle cx="8" cy="8" r="5.75" stroke="var(--lin-ink-secondary)" strokeWidth="1.45" />
        </svg>
      );
    case "in-progress":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          className="shrink-0"
          aria-hidden="true"
        >
          <circle cx="8" cy="8" r="5.75" stroke="var(--lin-amber)" strokeWidth="1.45" />
          <path
            d="M8 4.25A3.75 3.75 0 0 1 11.75 8A3.75 3.75 0 0 1 8 11.75V4.25Z"
            fill="var(--lin-amber)"
          />
        </svg>
      );
    case "done":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          className="shrink-0"
          aria-hidden="true"
        >
          <circle cx="8" cy="8" r="6.25" fill="var(--lin-indigo)" />
          <path
            d="M5.4 8.1L7.15 9.85L10.75 6.25"
            stroke="var(--lin-white)"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "canceled":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          className="shrink-0"
          aria-hidden="true"
        >
          <circle cx="8" cy="8" r="5.75" stroke="var(--lin-ink-tertiary)" strokeWidth="1.4" />
          <path
            d="M5.8 5.8L10.2 10.2M10.2 5.8L5.8 10.2"
            stroke="var(--lin-ink-tertiary)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

/**
 * Authentic Linear 4-Level Signal Priority Glyphs (Urgent / High / Medium / Low).
 */
export function LinearPriorityIcon({
  priority,
  size = 14,
}: {
  priority: LinearPriority;
  size?: number;
}) {
  if (priority === "urgent") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 16 16"
        fill="none"
        className="shrink-0"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="12" height="12" rx="3" fill="var(--lin-orange)" />
        <path d="M8 5V8.6" stroke="var(--lin-white)" strokeWidth="1.7" strokeLinecap="round" />
        <circle cx="8" cy="11.1" r="0.9" fill="var(--lin-white)" />
      </svg>
    );
  }

  const litCount = priority === "high" ? 3 : priority === "medium" ? 2 : 1;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className="shrink-0"
      aria-hidden="true"
    >
      <rect
        x="2.5"
        y="9.5"
        width="2.4"
        height="4"
        rx="0.8"
        fill={litCount >= 1 ? "var(--lin-ink-secondary)" : "var(--lin-border-strong)"}
      />
      <rect
        x="6.8"
        y="6.5"
        width="2.4"
        height="7"
        rx="0.8"
        fill={litCount >= 2 ? "var(--lin-ink-secondary)" : "var(--lin-border-strong)"}
      />
      <rect
        x="11.1"
        y="3.5"
        width="2.4"
        height="10"
        rx="0.8"
        fill={litCount >= 3 ? "var(--lin-ink-secondary)" : "var(--lin-border-strong)"}
      />
    </svg>
  );
}

/**
 * Precision Monospace Keyboard Keycap (e.g., ⌘K, C, L).
 */
export function LinearKbd({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <kbd
      className={`lin-kbd inline-flex min-w-[20px] items-center justify-center px-1.5 py-0.5 text-[10.5px] font-medium leading-none ${className}`}
    >
      {children}
    </kbd>
  );
}

export interface LinearButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Measured linear.app button grammar:
   * - `chalk`: High-contrast #e5e5e6 pill/button (marketing primary CTA)
   * - `indigo`: Restrained #5e6ad2 app action CTA
   * - `surface`: Translucent stepped surface + 1px hairline + specular top edge
   * - `ghost`: Borderless dense toolbar control
   */
  variant?: "chalk" | "indigo" | "surface" | "ghost";
  size?: "xs" | "sm" | "md";
  pill?: boolean;
  loading?: boolean;
}

export function LinearButton({
  variant = "surface",
  size = "sm",
  pill = false,
  loading = false,
  disabled,
  className = "",
  style,
  children,
  ...props
}: LinearButtonProps) {
  const hasHiddenClass = /\bhidden\b/.test(className);
  const sizeClass =
    size === "xs"
      ? "h-7 px-2.5 text-xs gap-1.5"
      : size === "md"
        ? "h-10 px-4 text-sm gap-2"
        : "h-8 px-3 text-[13px] gap-1.5";

  const radiusClass = pill ? "rounded-full" : "rounded-[7px]";

  const styleMap: Record<NonNullable<LinearButtonProps["variant"]>, React.CSSProperties> = {
    chalk: {
      backgroundColor: "var(--lin-cta-chalk-bg)",
      color: "var(--lin-cta-chalk-fg)",
      border: "1px solid var(--lin-cta-chalk-border)",
    },
    indigo: {
      backgroundColor: "var(--lin-indigo)",
      color: "var(--lin-white)",
      border: "1px solid rgba(255,255,255,0.12)",
      boxShadow: "inset 0 1px 0 rgba(255,255,255,0.22)",
    },
    surface: {
      backgroundColor: "var(--lin-bg-translucent)",
      color: "var(--lin-ink)",
      border: "1px solid var(--lin-border)",
      boxShadow: "inset 0 1px 0 var(--lin-specular-top)",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--lin-ink-muted)",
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
        fontWeight: 510,
        ...styleMap[variant],
        ...style,
      }}
      className={[
        hasHiddenClass
          ? "lin-micro select-none items-center justify-center whitespace-nowrap"
          : "lin-micro inline-flex select-none items-center justify-center whitespace-nowrap",
        variant === "ghost"
          ? "hover:bg-[var(--lin-bg-hover)] hover:text-[var(--lin-ink)]"
          : variant === "indigo"
            ? "hover:bg-[var(--lin-indigo-bright)]"
            : "hover:brightness-110",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lin-indigo)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        radiusClass,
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

export interface LinearInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  mono?: boolean;
}

export function LinearInput({
  label,
  hint,
  error,
  mono = false,
  id,
  className = "",
  style,
  ...props
}: LinearInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const msgId = `${inputId}-msg`;

  return (
    <div className="w-full space-y-1.5">
      {label ? (
        <label
          htmlFor={inputId}
          className="block text-[11.5px] font-medium text-[var(--lin-ink-muted)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || hint ? msgId : undefined}
        style={{
          backgroundColor: "var(--lin-bg-base)",
          borderColor: error ? "var(--lin-red)" : "var(--lin-border)",
          fontFamily: mono ? "var(--lin-font-mono)" : undefined,
          ...style,
        }}
        className={[
          "lin-micro h-9 w-full rounded-[7px] border px-3 text-[13px] text-[var(--lin-ink)]",
          "placeholder:text-[var(--lin-ink-tertiary)]",
          "focus:border-[var(--lin-indigo)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--lin-indigo)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={msgId}
          role="alert"
          className="flex items-center gap-1.5 text-[11.5px] text-[var(--lin-red)]"
        >
          <AlertCircle size={12} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={msgId} className="text-[11px] text-[var(--lin-ink-tertiary)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function LinearSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return <div aria-hidden="true" className={`lin-skeleton ${className}`} />;
}

export type LinearTagTone = "neutral" | "indigo" | "blue" | "green" | "amber" | "orange" | "red";

const LINEAR_TAG_DOT: Record<LinearTagTone, string> = {
  neutral: "var(--lin-ink-muted)",
  indigo: "var(--lin-indigo-bright)",
  blue: "var(--lin-blue)",
  green: "var(--lin-green)",
  amber: "var(--lin-amber)",
  orange: "var(--lin-orange)",
  red: "var(--lin-red)",
};

export function LinearTag({
  tone = "neutral",
  dot = true,
  children,
}: {
  tone?: LinearTagTone;
  dot?: boolean;
  children: React.ReactNode;
}) {
  return (
    <span
      style={{
        backgroundColor: "var(--lin-bg-translucent)",
        borderColor: "var(--lin-border)",
        color: "var(--lin-ink-secondary)",
      }}
      className="inline-flex h-6 items-center gap-1.5 rounded-full border px-2.5 text-[11.5px] font-normal whitespace-nowrap"
    >
      {dot ? (
        <span
          style={{ backgroundColor: LINEAR_TAG_DOT[tone] }}
          className="h-1.5 w-1.5 shrink-0 rounded-full"
        />
      ) : null}
      <span>{children}</span>
    </span>
  );
}

export function LinearSwitch({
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
        backgroundColor: checked ? "var(--lin-indigo)" : "var(--lin-bg-active)",
        borderColor: checked ? "var(--lin-indigo-border)" : "var(--lin-border-strong)",
      }}
      className="lin-micro inline-flex h-[20px] w-[34px] shrink-0 items-center rounded-full border p-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lin-indigo)]"
    >
      <span
        style={{
          backgroundColor: "var(--lin-white)",
          transform: checked ? "translateX(14px)" : "translateX(0px)",
          transition: "transform var(--lin-dur-quick) var(--lin-ease-quad)",
        }}
        className="block h-3.5 w-3.5 rounded-full"
      />
    </button>
  );
}

export function LinearSegmentedControl<T extends string>({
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
        backgroundColor: "var(--lin-bg-base)",
        borderColor: "var(--lin-border)",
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
              backgroundColor: active ? "var(--lin-bg-elevated)" : "transparent",
              color: active ? "var(--lin-ink)" : "var(--lin-ink-muted)",
              boxShadow: active
                ? "inset 0 1px 0 var(--lin-specular-top), 0 0 0 1px var(--lin-border)"
                : "none",
              fontWeight: active ? 510 : 400,
            }}
            className="lin-micro rounded-[6px] px-2.5 py-1 text-xs whitespace-nowrap"
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

/* ==========================================================================
 * Interactive Linear Primitives Laboratory
 * ========================================================================== */
const STATUS_CYCLE: LinearIssueStatus[] = ["backlog", "todo", "in-progress", "done", "canceled"];

export function LinearPrimitivesDemo({ locale = "zh" }: { locale?: LinearLocale } = {}) {
  const isZh = locale === "zh";

  // 01. Surface, LCH Contrast & Specular Elevation Lab
  const [specularOn, setSpecularOn] = React.useState(true);
  const [highContrast, setHighContrast] = React.useState(false);

  // 02. Controls, Edge States & Status Glyphs
  const [demoStatus, setDemoStatus] = React.useState<LinearIssueStatus>("in-progress");
  const [demoPriority, setDemoPriority] = React.useState<LinearPriority>("high");
  const [autoAssign, setAutoAssign] = React.useState(true);
  const [branchSlug, setBranchSlug] = React.useState("feat/invalid space");
  const [syncLoading, setSyncLoading] = React.useState(false);

  const branchError = /\s/.test(branchSlug)
    ? isZh
      ? "分支名不能包含空格（示例：feat/sync-v3）"
      : "Branch slug cannot contain whitespace (e.g. feat/sync-v3)"
    : undefined;

  // 03. Iconography Spec
  const [strokeCompare, setStrokeCompare] = React.useState<"linear" | "default">("linear");
  const [selectedIconId, setSelectedIconId] = React.useState("command");

  // 04. Micro-Motion Lab
  const [slowMo, setSlowMo] = React.useState(false);
  const [raceActive, setRaceActive] = React.useState(true);
  const [raceRunId, setRaceRunId] = React.useState(0);
  const [cmdKey, setCmdKey] = React.useState(0);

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
      name: isZh ? "画布 Canvas" : "Canvas",
      token: "--lin-bg",
      hex: "#08090a",
      bg: "var(--lin-bg)",
    },
    {
      level: "L1",
      name: isZh ? "侧栏 Base" : "Base",
      token: "--lin-bg-base",
      hex: "#0f1011",
      bg: "var(--lin-bg-base)",
    },
    {
      level: "L2",
      name: isZh ? "面板 Panel" : "Panel",
      token: "--lin-bg-panel",
      hex: "#141516",
      bg: "var(--lin-bg-panel)",
    },
    {
      level: "L3",
      name: isZh ? "浮卡 Elevated" : "Elevated",
      token: "--lin-bg-elevated",
      hex: "#191a1b",
      bg: "var(--lin-bg-elevated)",
    },
  ];

  const devIcons = [
    { id: "command", icon: Command, label: isZh ? "命令面板" : "Command", role: "sm · ⌘K Palette" },
    { id: "inbox", icon: Inbox, label: isZh ? "收件箱" : "Inbox", role: "md · Triage" },
    { id: "layers", icon: Layers, label: isZh ? "项目视图" : "Projects", role: "md · Sidebar" },
    { id: "branch", icon: GitBranch, label: isZh ? "Git 分支" : "Branch", role: "xs · PR Link" },
    { id: "pr", icon: GitPullRequest, label: isZh ? "合并请求" : "Pull Req", role: "xs · Sync" },
    { id: "filter", icon: Filter, label: isZh ? "内联筛选" : "Filter", role: "sm · View Bar" },
    { id: "search", icon: Search, label: isZh ? "搜索" : "Search", role: "sm · Instant" },
    { id: "zap", icon: Zap, label: isZh ? "周期冲刺" : "Cycles", role: "md · Velocity" },
    { id: "activity", icon: Activity, label: isZh ? "燃尽指标" : "Pulse", role: "sm · Metrics" },
    { id: "terminal", icon: Terminal, label: isZh ? "CLI 同步" : "CLI", role: "sm · Dev" },
    { id: "cpu", icon: Cpu, label: isZh ? "引擎内核" : "Engine", role: "md · Sync" },
    { id: "git", icon: FolderGit2, label: isZh ? "仓库映射" : "Repo", role: "sm · Integration" },
  ];

  const activeIconMeta = devIcons.find((i) => i.id === selectedIconId) ?? devIcons[0];

  const motionTracks = [
    {
      id: "instant",
      name: isZh ? "行悬停进入（Instant Hover-In）" : "Row Hover-In (Instant)",
      spec: "0ms · --lin-dur-instant",
      durationMs: 12,
      easing: "linear",
      accent: "var(--lin-ink)",
    },
    {
      id: "quick",
      name: isZh ? "开关与标签快切（Quick Snap）" : "Switch & Chip Quick Snap",
      spec: "100ms · ease-out-quad",
      durationMs: 100,
      easing: "var(--lin-ease-quad)",
      accent: "var(--lin-blue)",
    },
    {
      id: "micro",
      name: isZh ? "核心 140ms 微动效（linear.app 实测）" : "Core 140ms Micro-Motion (Measured)",
      spec: "140ms · cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      durationMs: 140,
      easing: "var(--lin-ease-quad)",
      accent: "var(--lin-indigo-bright)",
    },
    {
      id: "menu",
      name: isZh ? "⌘K 命令面板浮现（Quint Reveal）" : "⌘K Palette Reveal (Quint)",
      spec: "220ms · cubic-bezier(0.23, 1, 0.32, 1)",
      durationMs: 220,
      easing: "var(--lin-ease-quint)",
      accent: "var(--lin-green)",
    },
  ];

  const speedMult = slowMo ? 3 : 1;

  return (
    <div
      style={{
        backgroundColor: "var(--lin-bg)",
        color: "var(--lin-ink)",
      }}
      className={`lin-root-type min-h-full p-5 sm:p-10 ${highContrast ? "lin-high-contrast" : ""}`}
    >
      <div className="mx-auto max-w-4xl space-y-12">
        {/* ================================================================
         * 01. Obsidian Surface Ladder, LCH Contrast & 1px Top-Edge Specular
         * ================================================================ */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span
                style={{ fontFamily: "var(--lin-font-mono)", color: "var(--lin-indigo-bright)" }}
                className="text-[11px] uppercase tracking-wider"
              >
                {isZh
                  ? "01 · 黑曜石递进表面阶梯与 LCH 高对比度"
                  : "01 · Obsidian Surface Ladder & LCH High-Contrast"}
              </span>
              <h2
                style={{ fontWeight: 510 }}
                className="lin-display mt-1 text-2xl tracking-[-0.025em] sm:text-3xl"
              >
                {isZh
                  ? "用四级极暗材质与顶部 1px 高光替代糊状阴影"
                  : "Four Stepped Charcoal Planes. Zero Muddy Shadows."}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-[var(--lin-ink-muted)]">
                <LinearSwitch
                  checked={highContrast}
                  onChange={setHighContrast}
                  ariaLabel="Toggle LCH high contrast"
                />
                <span>{isZh ? "LCH 高对比度" : "LCH High Contrast"}</span>
              </label>

              <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-[var(--lin-ink-muted)]">
                <LinearSwitch
                  checked={specularOn}
                  onChange={setSpecularOn}
                  ariaLabel="Toggle top specular highlight"
                />
                <span>{isZh ? "顶部镜面高光" : "Top Specular Edge"}</span>
              </label>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {surfaces.map((s) => (
              <div
                key={s.level}
                style={{
                  backgroundColor: s.bg,
                  borderColor: "var(--lin-border)",
                  boxShadow: specularOn ? "inset 0 1px 0 0 var(--lin-specular-top)" : "none",
                }}
                className="flex min-w-0 flex-col justify-between gap-6 rounded-[12px] border p-4"
              >
                <div className="flex items-center justify-between">
                  <span
                    style={{
                      fontFamily: "var(--lin-font-mono)",
                      backgroundColor: "var(--lin-bg-translucent)",
                      borderColor: "var(--lin-border)",
                    }}
                    className="rounded-[5px] border px-1.5 py-0.5 text-[10px] text-[var(--lin-ink-muted)]"
                  >
                    {s.level}
                  </span>
                  <span
                    style={{ fontFamily: "var(--lin-font-mono)" }}
                    className="text-[11px] text-[var(--lin-ink-tertiary)]"
                  >
                    {s.hex}
                  </span>
                </div>
                <div>
                  <div style={{ fontWeight: 510 }} className="text-xs text-[var(--lin-ink)]">
                    {s.name}
                  </div>
                  <div
                    style={{ fontFamily: "var(--lin-font-mono)" }}
                    className="mt-0.5 truncate text-[10.5px] text-[var(--lin-ink-muted)]"
                  >
                    {s.token}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================================================================
         * 02. Controls, Chalk vs Indigo Buttons & Issue Status/Priority Glyphs
         * ================================================================ */}
        <section className="grid gap-5 md:grid-cols-2">
          <div
            style={{ backgroundColor: "var(--lin-bg-panel)" }}
            className="lin-edge-card min-w-0 space-y-5 rounded-[12px] p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span
                style={{ fontFamily: "var(--lin-font-mono)" }}
                className="text-[11px] uppercase tracking-wider text-[var(--lin-ink-muted)]"
              >
                {isZh ? "02 · 按钮语法与快捷键键帽" : "02 · Button Grammar & Keycaps"}
              </span>
              <div className="flex items-center gap-1">
                <LinearKbd>⌘</LinearKbd>
                <LinearKbd>K</LinearKbd>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <LinearButton variant="chalk" pill>
                {isZh ? "立即开始" : "Get started"}
              </LinearButton>
              <LinearButton
                variant="indigo"
                loading={syncLoading}
                onClick={() => {
                  setSyncLoading(true);
                  window.setTimeout(() => setSyncLoading(false), 900);
                }}
              >
                {!syncLoading ? <LinearIcon icon={Plus} size="sm" /> : null}
                {syncLoading
                  ? isZh
                    ? "同步中…"
                    : "Syncing..."
                  : isZh
                    ? "新建 Issue"
                    : "New issue"}
              </LinearButton>
              <LinearButton variant="surface">
                <LinearIcon icon={SlidersHorizontal} size="xs" />
                {isZh ? "视图" : "Display"}
              </LinearButton>
              <LinearButton variant="ghost">{isZh ? "重置" : "Reset"}</LinearButton>
            </div>

            <div style={{ borderColor: "var(--lin-border)" }} className="space-y-3 border-t pt-4">
              <LinearInput
                mono
                label={
                  isZh
                    ? "Git 分支校验（清空空格恢复正常态）"
                    : "Git branch validation (remove space to clear error)"
                }
                value={branchSlug}
                onChange={(e) => setBranchSlug(e.target.value)}
                error={branchError}
              />
              <div className="flex items-center gap-2">
                <LinearSkeleton className="h-3 w-20" />
                <LinearSkeleton className="h-3 flex-1" />
              </div>
            </div>

            <div
              style={{ borderColor: "var(--lin-border)" }}
              className="flex flex-wrap items-center justify-between gap-3 border-t pt-4"
            >
              <div className="flex flex-wrap gap-1.5">
                <LinearTag tone="indigo">Engine</LinearTag>
                <LinearTag tone="green">Shipped</LinearTag>
                <LinearTag tone="amber">Cycle 24</LinearTag>
                <LinearTag tone="orange">Urgent</LinearTag>
                <LinearTag tone="blue">iOS</LinearTag>
              </div>

              <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-[var(--lin-ink-muted)]">
                <LinearSwitch
                  checked={autoAssign}
                  onChange={setAutoAssign}
                  ariaLabel="Auto triage"
                />
                <span>{isZh ? "自动分流" : "Auto-triage"}</span>
              </label>
            </div>
          </div>

          <div
            style={{ backgroundColor: "var(--lin-bg-panel)" }}
            className="lin-edge-card min-w-0 space-y-4 rounded-[12px] p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span
                style={{ fontFamily: "var(--lin-font-mono)" }}
                className="text-[11px] uppercase tracking-wider text-[var(--lin-ink-muted)]"
              >
                {isZh ? "工程状态环与优先级信号" : "Workflow Status & Priority Glyphs"}
              </span>
              <span
                style={{ fontFamily: "var(--lin-font-mono)" }}
                className="text-[11px] text-[var(--lin-ink-tertiary)]"
              >
                LIN-412
              </span>
            </div>

            {/* Interactive Status Picker */}
            <div className="flex flex-wrap gap-1.5">
              {STATUS_CYCLE.map((st) => {
                const active = st === demoStatus;
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setDemoStatus(st)}
                    style={{
                      backgroundColor: active ? "var(--lin-bg-elevated)" : "transparent",
                      borderColor: active ? "var(--lin-border-strong)" : "var(--lin-border)",
                      color: active ? "var(--lin-ink)" : "var(--lin-ink-muted)",
                    }}
                    className="lin-micro inline-flex items-center gap-1.5 rounded-[7px] border px-2.5 py-1.5 text-xs"
                  >
                    <LinearStatusIcon status={st} size={14} />
                    <span className="capitalize">{st.replace("-", " ")}</span>
                  </button>
                );
              })}
            </div>

            {/* Priority Signal Picker */}
            <div
              style={{ borderColor: "var(--lin-border)" }}
              className="flex flex-wrap items-center justify-between gap-2 border-t pt-3.5"
            >
              <div className="flex flex-wrap gap-1.5">
                {(["urgent", "high", "medium", "low"] as LinearPriority[]).map((p) => {
                  const active = p === demoPriority;
                  return (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setDemoPriority(p)}
                      style={{
                        backgroundColor: active ? "var(--lin-bg-elevated)" : "transparent",
                        borderColor: active ? "var(--lin-border-strong)" : "var(--lin-border)",
                        color: active ? "var(--lin-ink)" : "var(--lin-ink-muted)",
                      }}
                      className="lin-micro inline-flex items-center gap-1.5 rounded-[6px] border px-2 py-1 text-xs capitalize"
                    >
                      <LinearPriorityIcon priority={p} size={13} />
                      <span>{p}</span>
                    </button>
                  );
                })}
              </div>

              <span
                style={{ fontFamily: "var(--lin-font-mono)" }}
                className="text-[11px] text-[var(--lin-indigo-bright)]"
              >
                cv01 · ss03
              </span>
            </div>
          </div>
        </section>

        {/* ================================================================
         * 03. Surgical 1.5px Iconography Calibration
         * ================================================================ */}
        <section style={{ borderColor: "var(--lin-border)" }} className="space-y-5 border-t pt-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span
                style={{ fontFamily: "var(--lin-font-mono)", color: "var(--lin-indigo-bright)" }}
                className="text-[11px] uppercase tracking-wider"
              >
                {isZh ? "03 · 1.5px 手术级图标校准" : "03 · Surgical 1.5px Icon Calibration"}
              </span>
              <h3 style={{ fontWeight: 510 }} className="mt-1 text-xl tracking-[-0.02em]">
                {isZh
                  ? "在高密度 36px 任务行中保持锐利与空气感"
                  : "Crisp 1.5px Precision Inside Dense 36px Issue Rows"}
              </h3>
            </div>

            <LinearSegmentedControl
              value={strokeCompare}
              onChange={setStrokeCompare}
              options={[
                { value: "linear", label: "Linear 1.5px" },
                { value: "default", label: isZh ? "默认 2.0px" : "Default 2.0px" },
              ]}
            />
          </div>

          <div className="grid gap-4 lg:grid-cols-[220px_1fr]">
            <div
              style={{ backgroundColor: "var(--lin-bg-base)" }}
              className="lin-edge-card space-y-2 rounded-[12px] p-3.5"
            >
              {(
                [
                  { k: "xs", px: "13px", sw: 1.6, note: isZh ? "元数据 / PR" : "Meta / PR" },
                  { k: "sm", px: "15px", sw: 1.5, note: isZh ? "任务行 / 筛选" : "Rows / Filter" },
                  { k: "md", px: "16px", sw: 1.5, note: isZh ? "侧栏 / ⌘K" : "Sidebar / ⌘K" },
                  { k: "lg", px: "18px", sw: 1.45, note: isZh ? "Bento 特性" : "Bento Cards" },
                ] as const
              ).map((row) => {
                const sw = strokeCompare === "linear" ? row.sw : 2.0;
                return (
                  <div
                    key={row.k}
                    style={{
                      backgroundColor: "var(--lin-bg-panel)",
                      borderColor: "var(--lin-border)",
                    }}
                    className="flex items-center justify-between rounded-[8px] border px-2.5 py-2"
                  >
                    <div className="flex items-center gap-2">
                      <LinearIcon icon={activeIconMeta.icon} size={row.k} strokeWidth={sw} />
                      <div>
                        <div className="text-xs font-medium">
                          {row.k.toUpperCase()} · {row.px}
                        </div>
                        <div className="text-[10.5px] text-[var(--lin-ink-muted)]">{row.note}</div>
                      </div>
                    </div>
                    <span
                      style={{ fontFamily: "var(--lin-font-mono)" }}
                      className="text-[11px] text-[var(--lin-ink-tertiary)]"
                    >
                      {sw}px
                    </span>
                  </div>
                );
              })}
            </div>

            <div
              style={{ backgroundColor: "var(--lin-bg-panel)" }}
              className="lin-edge-card flex flex-col justify-between gap-3 rounded-[12px] p-4"
            >
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {devIcons.map((item) => {
                  const active = item.id === selectedIconId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedIconId(item.id)}
                      style={{
                        backgroundColor: active ? "var(--lin-bg-elevated)" : "transparent",
                        borderColor: active ? "var(--lin-border-strong)" : "var(--lin-border)",
                        color: active ? "var(--lin-ink)" : "var(--lin-ink-muted)",
                      }}
                      className="lin-row-hover flex flex-col items-center gap-1.5 rounded-[8px] border px-2 py-2.5 text-center"
                    >
                      <LinearIcon
                        icon={item.icon}
                        size="md"
                        strokeWidth={strokeCompare === "linear" ? 1.5 : 2.0}
                      />
                      <span className="truncate text-[11px]">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <div
                style={{
                  backgroundColor: "var(--lin-bg-base)",
                  borderColor: "var(--lin-border)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 rounded-[8px] border px-3 py-2 text-xs"
              >
                <div className="flex items-center gap-2">
                  <LinearIcon
                    icon={activeIconMeta.icon}
                    size="sm"
                    strokeWidth={strokeCompare === "linear" ? 1.5 : 2.0}
                  />
                  <span style={{ fontWeight: 510 }}>{activeIconMeta.label}</span>
                  <span className="text-[var(--lin-ink-muted)]">· {activeIconMeta.role}</span>
                </div>
                <span
                  style={{ fontFamily: "var(--lin-font-mono)" }}
                  className="text-[11px] text-[var(--lin-indigo-bright)]"
                >
                  strokeWidth={strokeCompare === "linear" ? "1.5" : "2.0"}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
         * 04. Snappy 140ms Micro-Motion Lab & Live ⌘K Reveal Sandbox
         * ================================================================ */}
        <section style={{ borderColor: "var(--lin-border)" }} className="space-y-5 border-t pt-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span
                style={{ fontFamily: "var(--lin-font-mono)", color: "var(--lin-indigo-bright)" }}
                className="text-[11px] uppercase tracking-wider"
              >
                {isZh
                  ? "04 · 140ms 锐利微动效赛道（linear.app 实测曲线）"
                  : "04 · Snappy 140ms Micro-Motion Lab (Measured linear.app)"}
              </span>
              <h3 style={{ fontWeight: 510 }} className="mt-1 text-xl tracking-[-0.02em]">
                {isZh
                  ? "0ms 即时响应 · 140ms 利落收束 · 零弹性冗余"
                  : "0ms Hover-In · 140ms Quad Settle · Zero Overshoot"}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <LinearSegmentedControl
                value={slowMo ? "3x" : "1x"}
                onChange={(v) => setSlowMo(v === "3x")}
                options={[
                  { value: "1x", label: isZh ? "1× 实速" : "1× Real" },
                  { value: "3x", label: isZh ? "3× 慢放" : "3× Slow-Mo" },
                ]}
              />
              <LinearButton variant="chalk" size="xs" onClick={replayTracks}>
                <LinearIcon icon={Play} size="xs" />
                {isZh ? "重播" : "Replay"}
              </LinearButton>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
            {/* 4-Track Speed Racetrack */}
            <div
              style={{ backgroundColor: "var(--lin-bg-panel)" }}
              className="lin-edge-card space-y-4 rounded-[12px] p-5"
            >
              {motionTracks.map((track) => {
                const effMs = track.durationMs * speedMult;
                return (
                  <div key={`${track.id}-${raceRunId}`} className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-1 text-xs">
                      <span style={{ fontWeight: 510 }}>{track.name}</span>
                      <span
                        style={{ fontFamily: "var(--lin-font-mono)" }}
                        className="text-[10.5px] text-[var(--lin-ink-muted)]"
                      >
                        {effMs}ms
                      </span>
                    </div>
                    <div
                      style={{
                        backgroundColor: "var(--lin-bg-base)",
                        borderColor: "var(--lin-border)",
                      }}
                      className="h-7 rounded-[7px] border px-1.5 py-1.5"
                    >
                      <div
                        style={{ containerType: "inline-size" }}
                        className="relative flex h-full w-full items-center"
                      >
                        <span
                          aria-hidden="true"
                          style={{ left: "88%", backgroundColor: "var(--lin-border-strong)" }}
                          className="pointer-events-none absolute top-0 bottom-0 w-px"
                        />
                        <span
                          style={{
                            backgroundColor: track.accent,
                            transform: raceActive
                              ? "translateX(calc(88cqi - 14px))"
                              : "translateX(0px)",
                            transition: raceActive
                              ? `transform ${effMs}ms ${track.easing}`
                              : "none",
                          }}
                          className="block h-3.5 w-3.5 rounded-full"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Live ⌘K Quint-Reveal Micro-Sandbox */}
            <div
              style={{ backgroundColor: "var(--lin-bg-base)" }}
              className="lin-edge-card flex flex-col justify-between gap-3 rounded-[12px] p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div style={{ fontWeight: 510 }} className="text-xs">
                    {isZh ? "⌘K 命令面板浮现（220ms）" : "⌘K Palette Reveal (220ms)"}
                  </div>
                  <div className="text-[11px] text-[var(--lin-ink-muted)]">
                    {isZh ? "仅浮层带 --lin-menu-shadow" : "Only floating menus cast shadow"}
                  </div>
                </div>
                <LinearButton variant="surface" size="xs" onClick={() => setCmdKey((k) => k + 1)}>
                  <LinearIcon icon={RotateCcw} size="xs" />
                  {isZh ? "重播" : "Trigger"}
                </LinearButton>
              </div>

              <div
                key={cmdKey}
                style={{
                  borderColor: "var(--lin-border-strong)",
                  animationDuration: `${220 * speedMult}ms`,
                }}
                className="lin-cmd-panel lin-cmd-enter rounded-[10px] border p-1.5 text-xs"
              >
                <div
                  style={{ borderColor: "var(--lin-border)" }}
                  className="flex items-center gap-2 border-b px-2.5 py-2 text-[var(--lin-ink-muted)]"
                >
                  <LinearIcon icon={Search} size="xs" />
                  <span>{isZh ? "输入指令或跳转任务…" : "Type a command or search..."}</span>
                </div>
                <div className="space-y-0.5 pt-1">
                  {[
                    { icon: Plus, label: isZh ? "创建新任务" : "Create new issue", kbd: "C" },
                    {
                      icon: Sparkles,
                      label: isZh ? "切换状态为 Done" : "Set status to Done",
                      kbd: "S",
                    },
                    {
                      icon: GitBranch,
                      label: isZh ? "复制 Git 分支名" : "Copy git branch",
                      kbd: "⇧⌘.",
                    },
                  ].map((cmd, idx) => (
                    <div
                      key={cmd.kbd}
                      style={{
                        backgroundColor: idx === 0 ? "var(--lin-bg-active)" : "transparent",
                        color: idx === 0 ? "var(--lin-ink)" : "var(--lin-ink-secondary)",
                      }}
                      className="lin-row-hover flex items-center justify-between rounded-[6px] px-2.5 py-1.5"
                    >
                      <span className="inline-flex items-center gap-2">
                        <LinearIcon icon={cmd.icon} size="xs" />
                        <span>{cmd.label}</span>
                      </span>
                      <LinearKbd>{cmd.kbd}</LinearKbd>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default LinearPrimitivesDemo;
