import * as React from "react";
import {
  Activity,
  Boxes,
  Check,
  Command,
  Copy,
  Cpu,
  GitBranch,
  GitCommit,
  Globe,
  KeyRound,
  Layers,
  Lock,
  Play,
  RotateCcw,
  Server,
  ShieldCheck,
  Terminal,
  Zap,
} from "lucide-react";

/**
 * Clean-room Apex Edge geometric aperture mark (zero proprietary Vercel triangle logo).
 */
export function ApexApertureMark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect
        x="4"
        y="4"
        width="16"
        height="16"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M12 1.5V6.5M12 17.5V22.5M1.5 12H6.5M17.5 12H22.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
      <rect x="9.5" y="9.5" width="5" height="5" fill="currentColor" />
    </svg>
  );
}

export type GeistIconSize = "xs" | "sm" | "md" | "lg";

const GEIST_ICON_SPECS: Record<GeistIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.6 },
  sm: { px: 16, stroke: 1.5 },
  md: { px: 18, stroke: 1.5 },
  lg: { px: 20, stroke: 1.45 },
};

export function GeistIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: GeistIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = GEIST_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Architectural '+' corner crosshair glyph measured from vercel.com/geist (--cross-size).
 */
export function GeistCrosshair({
  position,
  visible = true,
}: {
  position: "tl" | "tr" | "bl" | "br";
  visible?: boolean;
}) {
  if (!visible) return null;
  const posClass = {
    tl: "-top-[9px] -left-[9px]",
    tr: "-top-[9px] -right-[9px]",
    bl: "-bottom-[9px] -left-[9px]",
    br: "-bottom-[9px] -right-[9px]",
  }[position];

  return (
    <svg
      viewBox="0 0 19 19"
      width="19"
      height="19"
      aria-hidden="true"
      style={{ color: "var(--gst-cross-color)" }}
      className={`pointer-events-none absolute z-20 ${posClass}`}
    >
      <path d="M9.5 2V17M2 9.5H17" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function GeistCrosshairFrame({
  dashed = false,
  crosshairs = true,
  className = "",
  children,
}: {
  dashed?: boolean;
  crosshairs?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        borderColor: "var(--gst-guide-color)",
        borderStyle: dashed ? "dashed" : "solid",
      }}
      className={`relative border ${className}`}
    >
      <GeistCrosshair position="tl" visible={crosshairs} />
      <GeistCrosshair position="tr" visible={crosshairs} />
      <GeistCrosshair position="bl" visible={crosshairs} />
      <GeistCrosshair position="br" visible={crosshairs} />
      {children}
    </div>
  );
}

export interface GeistButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "blue" | "danger";
  size?: "sm" | "md" | "lg";
  shape?: "rounded" | "pill";
  loading?: boolean;
}

export function GeistSpinner({
  size = 14,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`gst-spinner shrink-0 ${className}`}
    >
      <circle
        cx="8"
        cy="8"
        r="6"
        stroke="currentColor"
        strokeOpacity="0.24"
        strokeWidth="1.75"
      />
      <path
        d="M14 8a6 6 0 0 0-6-6"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function GeistSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return <div aria-hidden="true" className={`gst-skeleton rounded-[5px] ${className}`} />;
}

export interface GeistInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
  mono?: boolean;
}

export function GeistInput({
  id,
  label,
  helperText,
  error,
  mono = false,
  className = "",
  ...props
}: GeistInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  return (
    <div className="min-w-0 space-y-1.5">
      {label ? (
        <label
          htmlFor={inputId}
          className="block text-[11px] font-medium text-[var(--gst-gray-900)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={Boolean(error)}
        style={{
          backgroundColor: "var(--gst-bg-200)",
          boxShadow: error
            ? "0 0 0 1px var(--gst-red)"
            : "var(--gst-shadow-ring)",
          color: "var(--gst-gray-1000)",
          fontFamily: mono ? "var(--gst-font-mono)" : "var(--gst-font-sans)",
        }}
        className={`gst-btn-snap h-9 w-full rounded-[6px] px-3 text-xs outline-none placeholder:text-[var(--gst-gray-700)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--gst-blue)] disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
        {...props}
      />
      {error ? (
        <p role="alert" className="text-[11px] text-[var(--gst-red-ink)]">
          {error}
        </p>
      ) : helperText ? (
        <p className="text-[11px] text-[var(--gst-gray-700)]">{helperText}</p>
      ) : null}
    </div>
  );
}

export function GeistButton({
  variant = "primary",
  size = "md",
  shape = "rounded",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: GeistButtonProps) {
  const sizeClass =
    size === "sm"
      ? "h-8 px-3 text-xs gap-1.5"
      : size === "lg"
        ? "h-11 px-5 text-sm gap-2"
        : "h-9 px-3.5 text-[13px] gap-1.5";

  const radiusClass = shape === "pill" ? "rounded-full" : "rounded-[6px]";

  const styleMap: Record<NonNullable<GeistButtonProps["variant"]>, React.CSSProperties> = {
    primary: {
      backgroundColor: "var(--gst-gray-1000)",
      color: "var(--gst-bg-100)",
    },
    secondary: {
      backgroundColor: "var(--gst-bg-100)",
      color: "var(--gst-gray-1000)",
      boxShadow: "var(--gst-shadow-ring)",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--gst-gray-900)",
    },
    blue: {
      backgroundColor: "var(--gst-blue)",
      color: "#ffffff",
    },
    danger: {
      backgroundColor: "var(--gst-red-bg)",
      color: "var(--gst-red-ink)",
      boxShadow: "0 0 0 1px var(--gst-red-border)",
    },
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{
        fontFamily: "var(--gst-font-sans)",
        ...styleMap[variant],
      }}
      className={[
        "gst-btn-snap inline-flex cursor-pointer select-none items-center justify-center font-medium whitespace-nowrap",
        variant === "ghost"
          ? "hover:bg-[var(--gst-gray-100)] hover:text-[var(--gst-gray-1000)]"
          : variant === "secondary"
            ? "hover:bg-[var(--gst-gray-100)]"
            : "hover:opacity-90",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gst-blue)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        radiusClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <GeistSpinner size={size === "lg" ? 15 : 13} /> : null}
      {children}
    </button>
  );
}

export type GeistStatusTone = "ready" | "building" | "error" | "preview" | "neutral";

const STATUS_STYLE: Record<
  GeistStatusTone,
  { bg: string; border: string; color: string; dot: string }
> = {
  ready: {
    bg: "var(--gst-green-bg)",
    border: "var(--gst-green-border)",
    color: "var(--gst-green-ink)",
    dot: "var(--gst-green)",
  },
  building: {
    bg: "var(--gst-amber-bg)",
    border: "var(--gst-amber-border)",
    color: "var(--gst-amber-ink)",
    dot: "var(--gst-amber)",
  },
  error: {
    bg: "var(--gst-red-bg)",
    border: "var(--gst-red-border)",
    color: "var(--gst-red-ink)",
    dot: "var(--gst-red)",
  },
  preview: {
    bg: "var(--gst-blue-bg)",
    border: "var(--gst-blue-border)",
    color: "var(--gst-blue-ink)",
    dot: "var(--gst-blue)",
  },
  neutral: {
    bg: "var(--gst-gray-100)",
    border: "var(--gst-gray-400)",
    color: "var(--gst-gray-900)",
    dot: "var(--gst-gray-700)",
  },
};

export function GeistStatusPill({
  tone = "neutral",
  pulse = false,
  children,
}: {
  tone?: GeistStatusTone;
  pulse?: boolean;
  children: React.ReactNode;
}) {
  const s = STATUS_STYLE[tone];
  return (
    <span
      style={{
        backgroundColor: s.bg,
        borderColor: s.border,
        color: s.color,
        fontFamily: "var(--gst-font-sans)",
      }}
      className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap"
    >
      <span
        style={{ backgroundColor: s.dot }}
        className={`h-1.5 w-1.5 shrink-0 rounded-full ${pulse ? "gst-status-beacon" : ""}`}
      />
      {children}
    </span>
  );
}

export function GeistKbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd
      style={{
        backgroundColor: "var(--gst-bg-100)",
        borderColor: "var(--gst-gray-400)",
        color: "var(--gst-gray-900)",
        fontFamily: "var(--gst-font-mono)",
      }}
      className="inline-flex h-5 items-center rounded-[4px] border px-1.5 text-[10px] font-medium"
    >
      {children}
    </kbd>
  );
}

export function GeistSegmentedControl<T extends string>({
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
        backgroundColor: "var(--gst-bg-200)",
        boxShadow: "var(--gst-shadow-ring)",
      }}
      className="inline-flex max-w-full flex-wrap items-center gap-0.5 rounded-[7px] p-0.5"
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
              backgroundColor: active ? "var(--gst-gray-200)" : "transparent",
              color: active ? "var(--gst-gray-1000)" : "var(--gst-gray-900)",
              fontFamily: "var(--gst-font-sans)",
            }}
            className="gst-btn-snap gst-focus cursor-pointer rounded-[5px] px-2.5 py-1 text-xs font-medium whitespace-nowrap"
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

const GRAY_SCALE = [
  { step: 100, dark: "#1a1a1a", light: "#f2f2f2", role: { zh: "柔和组件底色 / 代码胶囊", en: "Subtle component fill & code pills" } },
  { step: 200, dark: "#1f1f1f", light: "#ebebeb", role: { zh: "交互悬停态 / 分段滑块", en: "Hover fill & segmented tabs" } },
  { step: 300, dark: "#292929", light: "#e6e6e6", role: { zh: "按压态 / 细微分隔线", en: "Active pressed fill & muted lines" } },
  { step: 400, dark: "#2e2e2e", light: "#ebebeb", role: { zh: "1px 结构边框与网格线", en: "Default 1px hairline border & grid guide" } },
  { step: 500, dark: "#454545", light: "#c9c9c9", role: { zh: "悬停聚焦边框", en: "Hovered / focused border ring" } },
  { step: 600, dark: "#878787", light: "#a8a8a8", role: { zh: "「+」十字准星顶点", en: "'+' intersection crosshairs" } },
  { step: 700, dark: "#8f8f8f", light: "#8f8f8f", role: { zh: "次要图标与时间戳", en: "Muted icons & log timestamps" } },
  { step: 800, dark: "#7d7d7d", light: "#7d7d7d", role: { zh: "高对比描边槽位与快捷键提示", en: "High-contrast icon slot & shortcuts" } },
  { step: 900, dark: "#a1a1a1", light: "#4d4d4d", role: { zh: "二级正文段落（WCAG AA+）", en: "Secondary body paragraphs (WCAG AA+)" } },
  { step: 1000, dark: "#ededed", light: "#171717", role: { zh: "主标题、主文本与反转按钮", en: "Primary ink & inverted CTA fill" } },
] as const;

export default function GeistPrimitivesDemo({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [activeStep, setActiveStep] = React.useState<number>(1000);
  const [gridDashed, setGridDashed] = React.useState(false);
  const [gridCrosshairs, setGridCrosshairs] = React.useState(true);
  const [gridCols, setGridCols] = React.useState<"2" | "3">("3");
  const [selectedIcon, setSelectedIcon] = React.useState("terminal");
  const [slowMo, setSlowMo] = React.useState(false);
  const [raceRun, setRaceRun] = React.useState(0);
  const [raceOn, setRaceOn] = React.useState(true);
  const [demoLoading, setDemoLoading] = React.useState(false);
  const [domainInput, setDomainInput] = React.useState("bad domain!");

  const domainError =
    domainInput.trim().length === 0
      ? isZh
        ? "域名不能为空"
        : "Domain is required"
      : !/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(domainInput.trim())
        ? isZh
          ? "请输入有效的完整域名（例如 app.apex-cloud.dev）"
          : "Enter a valid FQDN (e.g. app.apex-cloud.dev)"
        : undefined;

  const selectedGray = GRAY_SCALE.find((g) => g.step === activeStep) ?? GRAY_SCALE[9];

  const triggerRace = () => {
    setRaceOn(false);
    setRaceRun((n) => n + 1);
    window.setTimeout(() => setRaceOn(true), 50);
  };

  const iconItems = [
    { id: "terminal", icon: Terminal, label: "CLI" },
    { id: "branch", icon: GitBranch, label: isZh ? "分支" : "Branch" },
    { id: "commit", icon: GitCommit, label: "SHA" },
    { id: "globe", icon: Globe, label: isZh ? "边缘" : "Edge" },
    { id: "server", icon: Server, label: isZh ? "节点" : "Region" },
    { id: "cpu", icon: Cpu, label: isZh ? "算力" : "Compute" },
    { id: "key", icon: KeyRound, label: isZh ? "密钥" : "Secrets" },
    { id: "shield", icon: ShieldCheck, label: "TLS" },
  ];

  const motionTracks = [
    {
      label: isZh ? "1px 细线环 · 100ms" : "Hairline Ring · 100ms",
      curve: "cubic-bezier(0.4, 0, 0.2, 1)",
      ms: 100,
      accent: "var(--gst-gray-1000)",
    },
    {
      label: isZh ? "Geist 标准瞬切 · 150ms" : "Geist Standard · 150ms",
      curve: "cubic-bezier(0.4, 0, 0.2, 1)",
      ms: 150,
      accent: "var(--gst-blue)",
    },
    {
      label: isZh ? "布局展开 · 150ms ease-out" : "Layout Out · 150ms",
      curve: "cubic-bezier(0, 0, 0.2, 1)",
      ms: 150,
      accent: "var(--gst-green)",
    },
    {
      label: isZh ? "面板展开 · 200ms (--gst-ease-fn)" : "Panel Reveal · 200ms (--gst-ease-fn)",
      curve: "cubic-bezier(0.47, 0.09, 0, 0.91)",
      ms: 200,
      accent: "var(--gst-amber)",
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--gst-bg-200)",
        color: "var(--gst-gray-1000)",
        fontFamily: "var(--gst-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-8 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Top Architectural Crosshair Header */}
        <GeistCrosshairFrame className="bg-[var(--gst-bg-100)] p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--gst-gray-900)]">
                <ApexApertureMark className="h-4 w-4 text-[var(--gst-gray-1000)]" />
                <span style={{ fontFamily: "var(--gst-font-mono)" }}>
                  GEIST_SYSTEM // V2026
                </span>
              </div>
              <h1 className="text-2xl font-semibold tracking-[-0.05em] sm:text-4xl">
                {isZh
                  ? "黑白极简几何与 10 阶中性灰原语实验室"
                  : "Monochrome developer geometry & 10-step contrast lab"}
              </h1>
              <p className="text-sm leading-relaxed text-[var(--gst-gray-900)]">
                {isZh
                  ? "零模糊暗色阴影：纯黑 #000000 / #0a0a0a 层级、1px 结构细线环、十字准星栏网与 150ms 瞬时工程动效。"
                  : "Zero blurry dark shadows: pure #000000 / #0a0a0a plane stepping, 1px hairline rings, crosshair grids, and 150ms snap mechanics."}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <GeistKbd>⌘K</GeistKbd>
              <GeistStatusPill tone="ready" pulse>
                {isZh ? "全部节点正常" : "All Systems Ready"}
              </GeistStatusPill>
            </div>
          </div>
        </GeistCrosshairFrame>

        {/* 1. Geist 10-Step Contrast Gray Scale */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold tracking-[-0.03em]">
                {isZh ? "1. Geist 10 阶中性灰阶 (--gst-gray-100 ~ 1000)" : "1. Geist 10-Step Neutral Scale (100 – 1000)"}
              </h2>
              <p className="text-xs text-[var(--gst-gray-900)]">
                {isZh
                  ? "实测 vercel.com/geist/colors：点击任一色阶检视暗色 / 亮色映射与语义分工"
                  : "Live-measured from vercel.com/geist/colors: inspect dark/light hexes and functional assignments"}
              </p>
            </div>
            <span
              style={{ fontFamily: "var(--gst-font-mono)" }}
              className="text-xs text-[var(--gst-gray-900)]"
            >
              --gst-gray-{selectedGray.step}
            </span>
          </div>

          <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
            {GRAY_SCALE.map((g) => {
              const active = g.step === activeStep;
              return (
                <button
                  key={g.step}
                  type="button"
                  onClick={() => setActiveStep(g.step)}
                  className="gst-btn-snap group flex cursor-pointer flex-col items-center gap-1.5 text-center"
                >
                  <div
                    style={{
                      backgroundColor: `var(--gst-gray-${g.step})`,
                      boxShadow: active
                        ? "0 0 0 2px var(--gst-blue)"
                        : "var(--gst-shadow-ring)",
                    }}
                    className="h-12 w-full rounded-[6px]"
                  />
                  <span
                    style={{
                      fontFamily: "var(--gst-font-mono)",
                      color: active ? "var(--gst-gray-1000)" : "var(--gst-gray-700)",
                    }}
                    className="gst-tabular text-[11px] font-medium"
                  >
                    {g.step}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="gst-hairline-card flex flex-wrap items-center justify-between gap-4 rounded-[8px] p-4">
            <div className="flex items-center gap-3">
              <div
                style={{
                  backgroundColor: `var(--gst-gray-${selectedGray.step})`,
                  boxShadow: "var(--gst-shadow-ring)",
                }}
                className="h-10 w-10 shrink-0 rounded-[6px]"
              />
              <div>
                <div className="text-xs font-semibold text-[var(--gst-gray-1000)]">
                  --gst-gray-{selectedGray.step} · {selectedGray.role[locale]}
                </div>
                <div
                  style={{ fontFamily: "var(--gst-font-mono)" }}
                  className="mt-0.5 text-[11px] text-[var(--gst-gray-900)]"
                >
                  Dark: {selectedGray.dark} &nbsp;|&nbsp; Light: {selectedGray.light}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-[var(--gst-gray-900)]">
              <span className="rounded bg-[var(--gst-gray-100)] px-2 py-1 font-mono">
                bg-200: #000 / #fafafa
              </span>
              <span className="rounded bg-[var(--gst-gray-100)] px-2 py-1 font-mono">
                bg-100: #0a0a0a / #fff
              </span>
            </div>
          </div>
        </section>

        {/* 2. Interactive Crosshair Hairline Grid Builder */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold tracking-[-0.03em]">
                {isZh ? "2. 十字准星建筑网格构造器" : "2. Architectural Crosshair Grid Builder"}
              </h2>
              <p className="text-xs text-[var(--gst-gray-900)]">
                {isZh
                  ? "实时切换 1px 实线/虚线、角落「+」十字准星与栅格列数"
                  : "Toggle 1px solid vs dashed guides, corner '+' crosshairs, and column geometry"}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <GeistSegmentedControl
                value={gridDashed ? "dashed" : "solid"}
                onChange={(v) => setGridDashed(v === "dashed")}
                options={[
                  { value: "solid", label: isZh ? "实线 1px" : "Solid 1px" },
                  { value: "dashed", label: isZh ? "虚线 Dashed" : "Dashed" },
                ]}
              />
              <GeistSegmentedControl
                value={gridCrosshairs ? "on" : "off"}
                onChange={(v) => setGridCrosshairs(v === "on")}
                options={[
                  { value: "on", label: "+ Crosshairs" },
                  { value: "off", label: isZh ? "隐藏准星" : "No Marks" },
                ]}
              />
              <GeistSegmentedControl
                value={gridCols}
                onChange={setGridCols}
                options={[
                  { value: "2", label: "2 Col" },
                  { value: "3", label: "3 Col" },
                ]}
              />
            </div>
          </div>

          <GeistCrosshairFrame
            dashed={gridDashed}
            crosshairs={gridCrosshairs}
            className="bg-[var(--gst-bg-100)]"
          >
            <div
              style={{ borderColor: "var(--gst-guide-color)" }}
              className={`grid divide-y sm:divide-x sm:divide-y-0 ${
                gridCols === "3" ? "sm:grid-cols-3" : "sm:grid-cols-2"
              }`}
            >
              {[
                {
                  code: "EDGE_01",
                  title: isZh ? "零冷启动边缘函数" : "Zero-Cold-Start Edge",
                  metric: "14ms P50",
                },
                {
                  code: "CACHE_02",
                  title: isZh ? "全球增量静态再生" : "Global ISR Cache",
                  metric: "99.4% HIT",
                },
                ...(gridCols === "3"
                  ? [
                      {
                        code: "SEC_03",
                        title: isZh ? "瞬时防火墙规则" : "Instant Edge Firewall",
                        metric: "0ms Overhead",
                      },
                    ]
                  : []),
              ].map((cell) => (
                <div
                  key={cell.code}
                  style={{
                    borderColor: "var(--gst-guide-color)",
                    borderStyle: gridDashed ? "dashed" : "solid",
                  }}
                  className="space-y-2 p-5"
                >
                  <div
                    style={{ fontFamily: "var(--gst-font-mono)" }}
                    className="text-[11px] text-[var(--gst-gray-700)]"
                  >
                    {cell.code}
                  </div>
                  <div className="text-sm font-semibold">{cell.title}</div>
                  <div
                    style={{ fontFamily: "var(--gst-font-mono)" }}
                    className="gst-tabular text-xs text-[var(--gst-blue-ink)]"
                  >
                    {cell.metric}
                  </div>
                </div>
              ))}
            </div>
          </GeistCrosshairFrame>
        </section>

        {/* 3. Buttons, Status Pills & 1.5px Technical Icons */}
        <section className="grid gap-4 lg:grid-cols-2">
          <div className="gst-hairline-card space-y-4 rounded-[8px] p-5">
            <h2 className="text-sm font-semibold tracking-[-0.02em]">
              {isZh ? "3. 高反差黑白按钮与语义状态胶囊" : "3. Monochrome CTAs & Semantic Status Pills"}
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <GeistButton variant="primary">
                {isZh ? "立即部署" : "Deploy"}
              </GeistButton>
              <GeistButton variant="secondary">
                {isZh ? "查看日志" : "Inspect Logs"}
              </GeistButton>
              <GeistButton variant="primary" shape="pill">
                {isZh ? "开始构建" : "Start Deploying"}
              </GeistButton>
              <GeistButton variant="blue">
                {isZh ? "打开预览" : "Visit Preview"}
              </GeistButton>
              <GeistButton variant="ghost">{isZh ? "取消" : "Cancel"}</GeistButton>
              <GeistButton variant="danger">{isZh ? "回滚" : "Rollback"}</GeistButton>
            </div>
            <div
              style={{ borderColor: "var(--gst-guide-color)" }}
              className="flex flex-wrap items-center gap-2 border-t pt-3.5"
            >
              <GeistStatusPill tone="ready">Ready</GeistStatusPill>
              <GeistStatusPill tone="building" pulse>
                Building
              </GeistStatusPill>
              <GeistStatusPill tone="preview">Preview</GeistStatusPill>
              <GeistStatusPill tone="error">Error</GeistStatusPill>
              <GeistStatusPill tone="neutral">Queued</GeistStatusPill>
            </div>
          </div>

          <div className="gst-hairline-card space-y-4 rounded-[8px] p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold tracking-[-0.02em]">
                {isZh ? "4. 1.5px 精密工程图标规范" : "4. 1.5px Technical Icon Spec"}
              </h2>
              <span
                style={{ fontFamily: "var(--gst-font-mono)" }}
                className="text-[11px] text-[var(--gst-gray-700)]"
              >
                stroke=1.5px
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {iconItems.map((item) => {
                const active = selectedIcon === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedIcon(item.id)}
                    style={{
                      backgroundColor: active ? "var(--gst-gray-200)" : "var(--gst-bg-200)",
                      color: active ? "var(--gst-gray-1000)" : "var(--gst-gray-700)",
                      boxShadow: active
                        ? "0 0 0 1px var(--gst-gray-600)"
                        : "var(--gst-shadow-ring)",
                    }}
                    className="gst-btn-snap flex cursor-pointer flex-col items-center gap-1.5 rounded-[6px] py-2.5 text-center"
                  >
                    <GeistIcon icon={item.icon} size="sm" />
                    <span className="text-[11px] font-medium">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Boundary States: Loading, Skeleton, Form Error & Focus-Visible */}
        <section className="grid gap-4 lg:grid-cols-2">
          <div className="gst-hairline-card space-y-4 rounded-[8px] p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold tracking-[-0.02em]">
                {isZh ? "5. 加载态（Spinner & Skeleton）" : "5. Loading States (Spinner & Skeleton)"}
              </h2>
              <GeistButton
                variant="secondary"
                size="sm"
                onClick={() => setDemoLoading((v) => !v)}
              >
                {demoLoading ? (isZh ? "停止加载态" : "Stop Loading") : isZh ? "切换加载态" : "Toggle Loading"}
              </GeistButton>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <GeistButton variant="primary" loading={demoLoading}>
                {demoLoading ? (isZh ? "正在构建…" : "Deploying…") : isZh ? "触发部署" : "Deploy"}
              </GeistButton>
              <GeistButton variant="secondary" loading>
                {isZh ? "拉取日志" : "Fetching Logs"}
              </GeistButton>
              <GeistButton variant="secondary" disabled>
                {isZh ? "已禁用" : "Disabled"}
              </GeistButton>
            </div>
            <div
              style={{
                backgroundColor: "var(--gst-bg-200)",
                boxShadow: "var(--gst-shadow-ring)",
              }}
              className="space-y-2.5 rounded-[6px] p-3.5"
            >
              <div className="flex items-center justify-between gap-3">
                <GeistSkeleton className="h-3.5 w-36" />
                <GeistSkeleton className="h-5 w-16 rounded-full" />
              </div>
              <GeistSkeleton className="h-3 w-full" />
              <GeistSkeleton className="h-3 w-2/3" />
            </div>
          </div>

          <div className="gst-hairline-card space-y-4 rounded-[8px] p-5">
            <h2 className="text-sm font-semibold tracking-[-0.02em]">
              {isZh ? "6. 表单错误校验与 Focus-Visible" : "6. Form Validation & Focus-Visible"}
            </h2>
            <GeistInput
              label={isZh ? "自定义生产域名" : "Custom Production Domain"}
              value={domainInput}
              onChange={(e) => setDomainInput(e.target.value)}
              mono
              error={domainError}
              helperText={
                isZh
                  ? "格式有效时错误框恢复 1px 细线环，Tab 聚焦触发 2px Geist Blue 焦点环。"
                  : "Clears error ring when valid; Tab focus shows crisp 2px Geist Blue focus outline."
              }
            />
          </div>
        </section>

        {/* 7. Ultra-Snappy 150ms Motion Lab */}
        <div className="gst-hairline-card space-y-4 rounded-[8px] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold tracking-[-0.02em]">
                {isZh ? "7. 150ms 瞬切工程动效实验室" : "7. Ultra-Snappy 150ms Motion Lab"}
              </h2>
              <p className="text-xs text-[var(--gst-gray-900)]">
                {isZh
                  ? "基于 vercel.com/geist 实测 150ms cubic-bezier(0.4, 0, 0.2, 1) 与 --gst-ease-fn 曲线"
                  : "Live-measured vercel.com/geist 150ms transitions & --gst-ease-fn reveal curve with zero bounce"}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <GeistButton
                variant="secondary"
                size="sm"
                onClick={() => setSlowMo((v) => !v)}
              >
                {slowMo ? (isZh ? "慢动作: 3x" : "Slow-Mo: 3x") : isZh ? "常速: 1x" : "Speed: 1x"}
              </GeistButton>
              <GeistButton variant="primary" size="sm" onClick={triggerRace}>
                {raceRun === 0 ? <Play size={12} /> : <RotateCcw size={12} />}
                <span>{isZh ? "重放" : "Replay"}</span>
              </GeistButton>
            </div>
          </div>

          <div className="space-y-2.5">
            {motionTracks.map((t) => (
              <div
                key={`${t.label}-${raceRun}`}
                style={{
                  backgroundColor: "var(--gst-bg-200)",
                  boxShadow: "var(--gst-shadow-ring)",
                }}
                className="rounded-[6px] p-3"
              >
                <div className="mb-2 flex flex-wrap items-center justify-between gap-1 text-xs">
                  <span className="font-medium text-[var(--gst-gray-1000)]">{t.label}</span>
                  <code
                    style={{ fontFamily: "var(--gst-font-mono)" }}
                    className="text-[11px] text-[var(--gst-gray-700)]"
                  >
                    {t.curve}
                  </code>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--gst-gray-200)]">
                  <div
                    style={{
                      width: raceOn ? "100%" : "4%",
                      backgroundColor: t.accent,
                      transitionProperty: "width",
                      transitionDuration: `${t.ms * (slowMo ? 3 : 1)}ms`,
                      transitionTimingFunction: t.curve,
                    }}
                    className="h-full rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export { Activity, Boxes, Check, Command, Copy, Layers, Lock, Zap };
