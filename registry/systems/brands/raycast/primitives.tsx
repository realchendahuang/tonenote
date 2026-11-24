import {
  AppWindow,
  Calculator,
  Clipboard,
  Code2,
  Command,
  CornerDownLeft,
  GitPullRequest,
  Globe,
  Keyboard,
  LayoutGrid,
  Palette,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import * as React from "react";

export type RaycastLocale = "zh" | "en";
export type RaycastTone = "crimson" | "blue" | "green" | "amber" | "purple" | "neutral";

/**
 * Clean-room geometric radiating prism launcher mark (zero proprietary Raycast logos).
 */
export function RaycastPrismMark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect
        x="2.5"
        y="2.5"
        width="19"
        height="19"
        rx="5.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeOpacity="0.9"
      />
      <path
        d="M7.5 16.5L16.5 7.5M10.5 7.5H16.5V13.5"
        stroke="var(--ray-crimson)"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="8" cy="8" r="1.4" fill="currentColor" fillOpacity="0.85" />
    </svg>
  );
}

/**
 * Calibrated 1.65px macOS utility icon wrapper over lucide-react.
 */
export type RaycastIconSize = "xs" | "sm" | "md" | "lg";

const RAYCAST_ICON_SPECS: Record<RaycastIconSize, { px: number; stroke: number }> = {
  xs: { px: 13, stroke: 1.75 },
  sm: { px: 15, stroke: 1.65 },
  md: { px: 16, stroke: 1.65 },
  lg: { px: 19, stroke: 1.6 },
};

export function RaycastIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: RaycastIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = RAYCAST_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Razor-crisp sculpted macOS keyboard shortcut keycap (⌘, ⇧, K, ↵).
 */
export function RaycastKbd({
  children,
  pressed = false,
  className = "",
}: {
  children: React.ReactNode;
  pressed?: boolean;
  className?: string;
}) {
  return (
    <kbd
      style={
        pressed
          ? {
              borderColor: "var(--ray-crimson-border)",
              backgroundColor: "var(--ray-crimson-soft)",
              color: "var(--ray-crimson-text)",
              transform: "translateY(1px) scale(0.96)",
            }
          : undefined
      }
      className={`ray-kbd inline-flex h-[22px] min-w-[22px] select-none items-center justify-center px-1.5 text-[11px] font-medium leading-none ${className}`}
    >
      {children}
    </kbd>
  );
}

export function RaycastSpinner({
  size = "sm",
  className = "",
}: {
  size?: "xs" | "sm" | "md";
  className?: string;
}) {
  const px = size === "xs" ? 12 : size === "md" ? 18 : 14;
  return (
    <svg
      width={px}
      height={px}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`ray-spinner shrink-0 ${className}`}
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1.75" />
      <path d="M8 2a6 6 0 0 1 6 6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

export function RaycastSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return <span aria-hidden="true" className={`ray-skeleton block rounded-[6px] ${className}`} />;
}

export function RaycastShortcut({
  keys,
  pressed = false,
  className = "",
}: {
  keys: string[];
  pressed?: boolean;
  className?: string;
}) {
  return (
    <span className={`inline-flex shrink-0 items-center gap-1 ${className}`}>
      {keys.map((k, idx) => (
        <RaycastKbd key={`${k}-${idx}`} pressed={pressed}>
          {k}
        </RaycastKbd>
      ))}
    </span>
  );
}

/**
 * Clean-room macOS rounded-squircle extension icon tile.
 */
const APP_ICON_TONES: Record<RaycastTone, { bg: string; border: string; fg: string }> = {
  crimson: {
    bg: "linear-gradient(180deg, rgba(255,99,99,0.22) 0%, rgba(229,72,77,0.12) 100%)",
    border: "rgba(255,99,99,0.34)",
    fg: "var(--ray-crimson-text)",
  },
  blue: {
    bg: "linear-gradient(180deg, rgba(86,194,255,0.22) 0%, rgba(9,105,218,0.12) 100%)",
    border: "rgba(86,194,255,0.32)",
    fg: "var(--ray-blue)",
  },
  green: {
    bg: "linear-gradient(180deg, rgba(95,201,146,0.22) 0%, rgba(22,121,75,0.12) 100%)",
    border: "rgba(95,201,146,0.32)",
    fg: "var(--ray-green)",
  },
  amber: {
    bg: "linear-gradient(180deg, rgba(255,188,51,0.22) 0%, rgba(154,91,0,0.12) 100%)",
    border: "rgba(255,188,51,0.32)",
    fg: "var(--ray-amber)",
  },
  purple: {
    bg: "linear-gradient(180deg, rgba(184,140,255,0.22) 0%, rgba(110,64,201,0.12) 100%)",
    border: "rgba(184,140,255,0.32)",
    fg: "var(--ray-purple)",
  },
  neutral: {
    bg: "var(--ray-bg-translucent)",
    border: "var(--ray-border)",
    fg: "var(--ray-ink)",
  },
};

export function RaycastAppIcon({
  icon,
  tone = "neutral",
  size = "sm",
  strokeWidth,
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  tone?: RaycastTone;
  size?: "sm" | "md" | "lg";
  strokeWidth?: number;
}) {
  const palette = APP_ICON_TONES[tone];
  const boxClass =
    size === "lg"
      ? "h-10 w-10 rounded-[11px]"
      : size === "md"
        ? "h-8 w-8 rounded-[9px]"
        : "h-6 w-6 rounded-[7px]";
  const iconSize: RaycastIconSize = size === "lg" ? "lg" : size === "md" ? "md" : "xs";

  return (
    <span
      style={{
        background: palette.bg,
        borderColor: palette.border,
        color: palette.fg,
        boxShadow: "inset 0 1px 0 var(--ray-specular-top)",
      }}
      className={`inline-flex shrink-0 items-center justify-center border ${boxClass}`}
    >
      <RaycastIcon icon={icon} size={iconSize} strokeWidth={strokeWidth} />
    </span>
  );
}

export interface RaycastButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Measured raycast.com button grammar:
   * - `metal`: Luminous #e6e6e6 dark-mode / #14151a light-mode hero CTA
   * - `crimson`: AA-calibrated solid crimson (#c92a35 / #c82832) with white ink
   * - `glass`: Translucent frosted hairline control
   * - `ghost`: Compact borderless toolbar control
   */
  variant?: "metal" | "crimson" | "glass" | "ghost";
  size?: "xs" | "sm" | "md";
  loading?: boolean;
}

export function RaycastButton({
  variant = "glass",
  size = "sm",
  loading = false,
  disabled,
  className = "",
  style,
  children,
  ...props
}: RaycastButtonProps) {
  const isDisabled = Boolean(disabled || loading);
  const hasHiddenClass = /\bhidden\b/.test(className);
  const sizeClass =
    size === "xs"
      ? "h-7 px-2.5 text-xs gap-1.5 rounded-[7px]"
      : size === "md"
        ? "h-10 px-4 text-sm gap-2 rounded-[8px]"
        : "h-8 px-3 text-[13px] gap-1.5 rounded-[8px]";

  const styleMap: Record<NonNullable<RaycastButtonProps["variant"]>, React.CSSProperties> = {
    metal: {
      backgroundColor: "var(--ray-cta-bg)",
      color: "var(--ray-cta-fg)",
      border: "1px solid transparent",
      boxShadow: "var(--ray-cta-shadow)",
    },
    crimson: {
      backgroundColor: "var(--ray-crimson-solid)",
      color: "#ffffff",
      border: "1px solid rgba(255,255,255,0.16)",
      boxShadow: "inset 0 1px 0 rgba(255,255,255,0.22)",
    },
    glass: {
      backgroundColor: "var(--ray-bg-translucent)",
      color: "var(--ray-ink)",
      border: "1px solid var(--ray-border)",
      boxShadow: "inset 0 1px 0 var(--ray-specular-top)",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--ray-ink-muted)",
      border: "1px solid transparent",
    },
  };

  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        fontWeight: 500,
        ...styleMap[variant],
        ...style,
      }}
      className={[
        hasHiddenClass
          ? "ray-micro select-none items-center justify-center whitespace-nowrap"
          : "ray-micro inline-flex select-none items-center justify-center whitespace-nowrap",
        variant === "ghost"
          ? "hover:bg-[var(--ray-bg-hover)] hover:text-[var(--ray-ink)]"
          : "hover:brightness-110",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ray-crimson)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <RaycastSpinner size={size === "xs" ? "xs" : "sm"} /> : null}
      {children}
    </button>
  );
}

const TAG_DOT_MAP: Record<RaycastTone, string> = {
  crimson: "var(--ray-crimson)",
  blue: "var(--ray-blue)",
  green: "var(--ray-green)",
  amber: "var(--ray-amber)",
  purple: "var(--ray-purple)",
  neutral: "var(--ray-ink-muted)",
};

export function RaycastTag({
  tone = "neutral",
  dot = true,
  children,
  className = "",
}: {
  tone?: RaycastTone;
  dot?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      style={{
        backgroundColor:
          tone === "crimson" ? "var(--ray-crimson-soft)" : "var(--ray-bg-translucent)",
        borderColor: tone === "crimson" ? "var(--ray-crimson-border)" : "var(--ray-border-subtle)",
        color: tone === "crimson" ? "var(--ray-crimson-text)" : "var(--ray-ink-secondary)",
      }}
      className={`inline-flex h-6 items-center gap-1.5 rounded-full border px-2.5 text-[11.5px] font-medium whitespace-nowrap ${className}`}
    >
      {dot ? (
        <span
          style={{ backgroundColor: TAG_DOT_MAP[tone] }}
          className="h-1.5 w-1.5 shrink-0 rounded-full"
        />
      ) : null}
      <span>{children}</span>
    </span>
  );
}

export function RaycastSwitch({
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
        backgroundColor: checked ? "var(--ray-crimson-solid)" : "var(--ray-bg-selected)",
        borderColor: checked ? "var(--ray-crimson-border)" : "var(--ray-border)",
      }}
      className="ray-micro inline-flex h-[20px] w-[36px] shrink-0 items-center rounded-full border p-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ray-crimson)]"
    >
      <span
        style={{
          backgroundColor: "#ffffff",
          transform: checked ? "translateX(16px)" : "translateX(0px)",
          transition: "transform var(--ray-dur-popover) var(--ray-ease-out)",
        }}
        className="block h-3.5 w-3.5 rounded-full shadow-sm"
      />
    </button>
  );
}

export function RaycastSegmentedControl<T extends string>({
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
        backgroundColor: "var(--ray-bg-surface)",
        borderColor: "var(--ray-border-subtle)",
      }}
      className="inline-flex max-w-full flex-wrap items-center gap-0.5 rounded-[9px] border p-0.5"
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
              backgroundColor: active ? "var(--ray-bg-elevated)" : "transparent",
              color: active ? "var(--ray-ink)" : "var(--ray-ink-muted)",
              boxShadow: active
                ? "inset 0 1px 0 var(--ray-specular-top), 0 0 0 1px var(--ray-border)"
                : "none",
              fontWeight: active ? 500 : 400,
            }}
            className="ray-micro rounded-[7px] px-2.5 py-1 text-xs whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ray-crimson)]"
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

/* ==========================================================================
 * Interactive Raycast Primitives Laboratory
 * ========================================================================== */
export default function RaycastPrimitivesDemo({ locale = "zh" }: { locale?: RaycastLocale } = {}) {
  const isZh = locale === "zh";

  // 01. Translucent Frosted Glass & Ambient Coral Glow Lab
  const [blurPx, setBlurPx] = React.useState(20);
  const [coralGlow, setCoralGlow] = React.useState(true);

  // 02. Tactile Keyboard Keycap Tester
  const [pressedShortcut, setPressedShortcut] = React.useState<string>("⌘ ⇧ K");
  const [keyLogCount, setKeyLogCount] = React.useState(1);

  // 03. Iconography & Squircle Extension Spec
  const [strokeMode, setStrokeMode] = React.useState<"raycast" | "default">("raycast");
  const [selectedExt, setSelectedExt] = React.useState("clipboard");

  // 04. Launcher Motion Racetrack & ⌘K Popover Sandbox
  const [slowMo, setSlowMo] = React.useState(false);
  const [raceActive, setRaceActive] = React.useState(true);
  const [raceRunId, setRaceRunId] = React.useState(0);
  const [popoverOpen, setPopoverOpen] = React.useState(true);
  const [popoverKey, setPopoverKey] = React.useState(0);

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
      name: isZh ? "黑曜画布" : "Obsidian",
      token: "--ray-bg",
      hex: "#0a0a0d",
      bg: "var(--ray-bg)",
    },
    {
      level: "L1",
      name: isZh ? "基础面板" : "Surface",
      token: "--ray-bg-surface",
      hex: "#111216",
      bg: "var(--ray-bg-surface)",
    },
    {
      level: "L2",
      name: isZh ? "卡片层" : "Panel",
      token: "--ray-bg-panel",
      hex: "#17181d",
      bg: "var(--ray-bg-panel)",
    },
    {
      level: "L3",
      name: isZh ? "聚焦层" : "Elevated",
      token: "--ray-bg-elevated",
      hex: "#202229",
      bg: "var(--ray-bg-elevated)",
    },
  ];

  const shortcutCombos = [
    { id: "⌘ Space", keys: ["⌘", "Space"], label: isZh ? "唤起主启动器" : "Summon Launcher" },
    { id: "⌘ ⇧ K", keys: ["⌘", "⇧", "K"], label: isZh ? "打开操作面板" : "Open Action Panel" },
    { id: "⌥ V", keys: ["⌥", "V"], label: isZh ? "剪贴板历史" : "Clipboard History" },
    { id: "↵", keys: ["↵"], label: isZh ? "立即执行指令" : "Execute Command" },
  ];

  const extIcons: {
    id: string;
    icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
    tone: RaycastTone;
    label: string;
    meta: string;
  }[] = [
    {
      id: "clipboard",
      icon: Clipboard,
      tone: "crimson",
      label: isZh ? "剪贴板" : "Clipboard",
      meta: "⌥V · History",
    },
    {
      id: "window",
      icon: AppWindow,
      tone: "blue",
      label: isZh ? "窗口管理" : "Windows",
      meta: "⌃⌥→ · Snap",
    },
    {
      id: "ai",
      icon: Sparkles,
      tone: "purple",
      label: isZh ? "AI 问答" : "Quick-Ask",
      meta: "⌘J · Local",
    },
    {
      id: "pr",
      icon: GitPullRequest,
      tone: "green",
      label: isZh ? "拉取请求" : "Git PRs",
      meta: "!pr · Review",
    },
    {
      id: "calc",
      icon: Calculator,
      tone: "amber",
      label: isZh ? "单位换算" : "Calculator",
      meta: "= · Instant",
    },
    {
      id: "snippets",
      icon: Code2,
      tone: "blue",
      label: isZh ? "代码片段" : "Snippets",
      meta: ";sql · Expand",
    },
    {
      id: "color",
      icon: Palette,
      tone: "crimson",
      label: isZh ? "取色器" : "Color Pick",
      meta: "⇧⌘C · Hex",
    },
    {
      id: "shell",
      icon: Terminal,
      tone: "neutral",
      label: isZh ? "脚本指令" : "Scripts",
      meta: "sh · Native",
    },
  ];

  const activeExt = extIcons.find((item) => item.id === selectedExt) ?? extIcons[0];

  const motionTracks = [
    {
      id: "snap",
      name: isZh ? "命令选行瞬切（Row Snap）" : "Command Row Snap",
      spec: "80ms · --ray-dur-snap",
      durationMs: 80,
      easing: "var(--ray-ease-out)",
      accent: "var(--ray-crimson)",
    },
    {
      id: "press",
      name: isZh ? "物理键帽按压（Keycap Press）" : "Keycap Press Detent",
      spec: "100ms · --ray-dur-press",
      durationMs: 100,
      easing: "var(--ray-ease-out)",
      accent: "var(--ray-amber)",
    },
    {
      id: "popover",
      name: isZh ? "⌘K 操作面板展开（Action Popover）" : "⌘K Action Popover",
      spec: "140ms · --ray-dur-popover",
      durationMs: 140,
      easing: "var(--ray-ease-smooth)",
      accent: "var(--ray-blue)",
    },
    {
      id: "launcher",
      name: isZh ? "悬浮启动器唤起（Launcher Open）" : "Launcher Modal Open",
      spec: "180ms · --ray-dur-launcher",
      durationMs: 180,
      easing: "var(--ray-ease-smooth)",
      accent: "var(--ray-green)",
    },
  ];

  const speedMult = slowMo ? 3 : 1;

  return (
    <div
      style={{
        backgroundColor: "var(--ray-bg)",
        color: "var(--ray-ink)",
      }}
      className="ray-root-type min-h-full p-5 sm:p-10"
    >
      <div className="mx-auto max-w-4xl space-y-12">
        {/* ================================================================
         * 01. Frosted Floating Launcher Glass & Coral-Crimson Ambient Glow
         * ================================================================ */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <span
                style={{ fontFamily: "var(--ray-font-mono)", color: "var(--ray-crimson-text)" }}
                className="text-[11px] uppercase tracking-wider"
              >
                {isZh
                  ? "01 · 磨砂悬浮材质与珊瑚绯红氛围光"
                  : "01 · Frosted Launcher Glass & Coral-Crimson Glow"}
              </span>
              <h2 className="mt-1 text-2xl font-semibold tracking-[-0.025em] sm:text-3xl">
                {isZh
                  ? "深邃黑曜石、20px 毛玻璃与 1px 锐利边界"
                  : "Obsidian Depth, 20px Frosted Glass & 1px Rim"}
              </h2>
            </div>

            <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-[var(--ray-ink-muted)]">
              <RaycastSwitch
                checked={coralGlow}
                onChange={setCoralGlow}
                ariaLabel={isZh ? "切换珊瑚绯红氛围光" : "Toggle Coral-Crimson ambient glow"}
              />
              <span>{isZh ? "珊瑚氛围光" : "Coral Glow"}</span>
            </label>
          </div>

          {/* Live Blur Sandbox Stage */}
          <div
            style={{
              backgroundColor: "var(--ray-bg-canvas)",
              borderColor: "var(--ray-border)",
              backgroundImage: coralGlow
                ? "radial-gradient(ellipse 68% 72% at 24% 20%, rgba(255,99,99,0.34), transparent 62%), radial-gradient(ellipse 55% 65% at 82% 80%, rgba(86,194,255,0.22), transparent 64%)"
                : "none",
            }}
            className="relative overflow-hidden rounded-[14px] border p-5 sm:p-6"
          >
            <div
              style={{
                backgroundColor: "var(--ray-glass)",
                borderColor: "var(--ray-border)",
                backdropFilter: `blur(${blurPx}px) saturate(160%)`,
                WebkitBackdropFilter: `blur(${blurPx}px) saturate(160%)`,
                boxShadow: "var(--ray-shadow-launcher)",
              }}
              className="mx-auto max-w-xl rounded-[14px] border p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
                <div className="inline-flex items-center gap-2 text-sm font-medium">
                  <RaycastPrismMark className="h-4 w-4" />
                  <span>{isZh ? "实时磨砂半径实验室" : "Live Frosted Glass Calibration"}</span>
                </div>
                <span
                  style={{ fontFamily: "var(--ray-font-mono)", color: "var(--ray-crimson-text)" }}
                  className="text-xs font-medium"
                >
                  blur({blurPx}px)
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <input
                  type="range"
                  min={0}
                  max={28}
                  value={blurPx}
                  onChange={(e) => setBlurPx(Number(e.target.value))}
                  aria-label={isZh ? "调整磨砂模糊强度" : "Adjust frosted blur radius"}
                  className="h-1.5 min-w-0 flex-1 accent-[var(--ray-crimson-solid)]"
                />
                <RaycastButton variant="glass" size="xs" onClick={() => setBlurPx(20)}>
                  {isZh ? "重置 20px" : "Reset 20px"}
                </RaycastButton>
              </div>
            </div>
          </div>

          {/* 4-Step Obsidian Ladder */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {surfaces.map((s) => (
              <div
                key={s.level}
                style={{
                  backgroundColor: s.bg,
                  borderColor: "var(--ray-border-subtle)",
                  boxShadow: "inset 0 1px 0 var(--ray-specular-top)",
                }}
                className="flex min-w-0 flex-col justify-between gap-5 rounded-[12px] border p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{
                      fontFamily: "var(--ray-font-mono)",
                      backgroundColor: "var(--ray-bg-translucent)",
                      borderColor: "var(--ray-border-subtle)",
                    }}
                    className="rounded-[5px] border px-1.5 py-0.5 text-[10.5px] text-[var(--ray-ink-muted)]"
                  >
                    {s.level}
                  </span>
                  <span
                    style={{ fontFamily: "var(--ray-font-mono)" }}
                    className="text-[11px] text-[var(--ray-ink-subtle)]"
                  >
                    {s.hex}
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-medium text-[var(--ray-ink)]">{s.name}</div>
                  <div
                    style={{ fontFamily: "var(--ray-font-mono)" }}
                    className="mt-0.5 truncate text-[10.5px] text-[var(--ray-ink-muted)]"
                  >
                    {s.token}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================================================================
         * 02. Tactile Keycap Grammar & Measured Metal / Crimson Buttons
         * ================================================================ */}
        <section className="grid gap-5 md:grid-cols-2">
          <div className="ray-surface-card min-w-0 space-y-5 rounded-[12px] p-5">
            <div className="flex items-center justify-between gap-2">
              <span
                style={{ fontFamily: "var(--ray-font-mono)" }}
                className="text-[11px] uppercase tracking-wider text-[var(--ray-ink-muted)]"
              >
                {isZh ? "02 · 按钮语法与标签" : "02 · Button Grammar & Tags"}
              </span>
              <RaycastShortcut keys={["⌘", "K"]} />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <RaycastButton variant="metal">
                <RaycastIcon icon={Command} size="xs" />
                <span>{isZh ? "下载 macOS 版" : "Download for Mac"}</span>
              </RaycastButton>
              <RaycastButton variant="crimson">
                <RaycastIcon icon={Sparkles} size="xs" />
                <span>{isZh ? "启动 AI 问答" : "Ask AI"}</span>
              </RaycastButton>
              <RaycastButton variant="glass">
                <RaycastIcon icon={Keyboard} size="xs" />
                <span>{isZh ? "快捷键" : "Hotkeys"}</span>
              </RaycastButton>
              <RaycastButton variant="ghost">{isZh ? "取消" : "Cancel"}</RaycastButton>
              <RaycastButton variant="glass" loading>
                <span>{isZh ? "同步中…" : "Syncing..."}</span>
              </RaycastButton>
            </div>

            <div
              style={{ borderColor: "var(--ray-border-subtle)" }}
              className="space-y-2 border-t pt-3"
            >
              <div className="flex items-center justify-between text-[11px] text-[var(--ray-ink-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <RaycastSpinner size="xs" className="text-[var(--ray-crimson-text)]" />
                  <span>{isZh ? "索引扩展命令中…" : "Indexing extensions..."}</span>
                </span>
                <span style={{ fontFamily: "var(--ray-font-mono)" }}>loading</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <RaycastSkeleton className="h-3 w-full" />
                <RaycastSkeleton className="h-3 w-4/5" />
                <RaycastSkeleton className="h-3 w-3/5" />
              </div>
            </div>

            <div
              style={{ borderColor: "var(--ray-border-subtle)" }}
              className="flex flex-wrap items-center gap-1.5 border-t pt-4"
            >
              <RaycastTag tone="crimson">Core Launcher</RaycastTag>
              <RaycastTag tone="blue">MCP Ready</RaycastTag>
              <RaycastTag tone="green">Native Swift</RaycastTag>
              <RaycastTag tone="amber">12ms</RaycastTag>
              <RaycastTag tone="purple">AI Pro</RaycastTag>
            </div>
          </div>

          <div className="ray-surface-card min-w-0 space-y-4 rounded-[12px] p-5">
            <div className="flex items-center justify-between gap-2">
              <span
                style={{ fontFamily: "var(--ray-font-mono)" }}
                className="text-[11px] uppercase tracking-wider text-[var(--ray-ink-muted)]"
              >
                {isZh ? "可点击键帽测试台" : "Interactive Keycap Tester"}
              </span>
              <span
                style={{ fontFamily: "var(--ray-font-mono)", color: "var(--ray-crimson-text)" }}
                className="text-[11px]"
              >
                #{keyLogCount} · {pressedShortcut}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {shortcutCombos.map((combo) => {
                const active = pressedShortcut === combo.id;
                return (
                  <button
                    key={combo.id}
                    type="button"
                    onClick={() => {
                      setPressedShortcut(combo.id);
                      setKeyLogCount((n) => n + 1);
                    }}
                    style={{
                      backgroundColor: active ? "var(--ray-bg-selected)" : "var(--ray-bg-surface)",
                      borderColor: active
                        ? "var(--ray-crimson-border)"
                        : "var(--ray-border-subtle)",
                    }}
                    className="ray-micro flex min-w-0 items-center justify-between gap-2 rounded-[9px] border px-3 py-2 text-left"
                  >
                    <span className="truncate text-xs font-medium text-[var(--ray-ink)]">
                      {combo.label}
                    </span>
                    <RaycastShortcut keys={combo.keys} pressed={active} />
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================
         * 03. Squircle Extension Icons & 1.65px Stroke Calibration
         * ================================================================ */}
        <section
          style={{ borderColor: "var(--ray-border-subtle)" }}
          className="space-y-5 border-t pt-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <span
                style={{ fontFamily: "var(--ray-font-mono)", color: "var(--ray-crimson-text)" }}
                className="text-[11px] uppercase tracking-wider"
              >
                {isZh
                  ? "03 · Squircle 扩展图标与 1.65px 标尺"
                  : "03 · Squircle Extension Tiles & 1.65px Icons"}
              </span>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.02em]">
                {isZh
                  ? "清晰辨识的 macOS 圆角方格扩展体系"
                  : "Scannable macOS Squircle Tiles for Instant Command Recognition"}
              </h3>
            </div>

            <RaycastSegmentedControl
              value={strokeMode}
              onChange={setStrokeMode}
              options={[
                { value: "raycast", label: "Raycast 1.65px" },
                { value: "default", label: isZh ? "默认 2.0px" : "Default 2.0px" },
              ]}
            />
          </div>

          <div className="ray-surface-card space-y-4 rounded-[12px] p-4">
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {extIcons.map((item) => {
                const active = item.id === selectedExt;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedExt(item.id)}
                    style={{
                      backgroundColor: active ? "var(--ray-bg-selected)" : "var(--ray-bg-surface)",
                      borderColor: active ? "var(--ray-border-strong)" : "var(--ray-border-subtle)",
                    }}
                    className="ray-row flex min-w-0 items-center gap-2.5 rounded-[10px] border p-2.5 text-left"
                  >
                    <RaycastAppIcon
                      icon={item.icon}
                      tone={item.tone}
                      size="md"
                      strokeWidth={strokeMode === "raycast" ? 1.65 : 2.0}
                    />
                    <div className="min-w-0">
                      <div className="truncate text-xs font-medium text-[var(--ray-ink)]">
                        {item.label}
                      </div>
                      <div
                        style={{ fontFamily: "var(--ray-font-mono)" }}
                        className="truncate text-[10.5px] text-[var(--ray-ink-muted)]"
                      >
                        {item.meta}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div
              style={{
                backgroundColor: "var(--ray-bg-surface)",
                borderColor: "var(--ray-border-subtle)",
              }}
              className="flex flex-wrap items-center justify-between gap-2 rounded-[9px] border px-3 py-2 text-xs"
            >
              <div className="inline-flex items-center gap-2">
                <RaycastAppIcon
                  icon={activeExt.icon}
                  tone={activeExt.tone}
                  size="sm"
                  strokeWidth={strokeMode === "raycast" ? 1.65 : 2.0}
                />
                <span className="font-medium">{activeExt.label}</span>
                <span className="text-[var(--ray-ink-muted)]">· {activeExt.meta}</span>
              </div>
              <span
                style={{ fontFamily: "var(--ray-font-mono)", color: "var(--ray-crimson-text)" }}
                className="text-[11px]"
              >
                strokeWidth={strokeMode === "raycast" ? "1.65" : "2.0"}
              </span>
            </div>
          </div>
        </section>

        {/* ================================================================
         * 04. Launcher Motion Racetrack & Live ⌘K Action Panel Sandbox
         * ================================================================ */}
        <section
          style={{ borderColor: "var(--ray-border-subtle)" }}
          className="space-y-5 border-t pt-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <span
                style={{ fontFamily: "var(--ray-font-mono)", color: "var(--ray-crimson-text)" }}
                className="text-[11px] uppercase tracking-wider"
              >
                {isZh ? "04 · 启动器极速微动效赛道" : "04 · Launcher Micro-Motion Racetrack"}
              </span>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.02em]">
                {isZh
                  ? "80ms 选行 · 140ms ⌘K 浮层 · 180ms 窗口落位"
                  : "80ms Row Snap · 140ms ⌘K Popover · 180ms Launcher Settle"}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <RaycastSegmentedControl
                value={slowMo ? "3x" : "1x"}
                onChange={(v) => setSlowMo(v === "3x")}
                options={[
                  { value: "1x", label: isZh ? "1× 实速" : "1× Real" },
                  { value: "3x", label: isZh ? "3× 慢放" : "3× Slow-Mo" },
                ]}
              />
              <RaycastButton variant="metal" size="xs" onClick={replayTracks}>
                <RaycastIcon icon={Play} size="xs" />
                <span>{isZh ? "重播" : "Replay"}</span>
              </RaycastButton>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="ray-surface-card min-w-0 space-y-4 rounded-[12px] p-5">
              {motionTracks.map((track) => {
                const effMs = track.durationMs * speedMult;
                return (
                  <div key={`${track.id}-${raceRunId}`} className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-1 text-xs">
                      <span className="font-medium">{track.name}</span>
                      <span
                        style={{ fontFamily: "var(--ray-font-mono)" }}
                        className="text-[10.5px] text-[var(--ray-ink-muted)]"
                      >
                        {effMs}ms
                      </span>
                    </div>
                    <div
                      style={{
                        backgroundColor: "var(--ray-bg-surface)",
                        borderColor: "var(--ray-border-subtle)",
                      }}
                      className="h-7 rounded-[7px] border px-1.5 py-1.5"
                    >
                      <div
                        style={{ containerType: "inline-size" }}
                        className="relative flex h-full w-full items-center"
                      >
                        <span
                          aria-hidden="true"
                          style={{ left: "88%", backgroundColor: "var(--ray-border-strong)" }}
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

            {/* Live ⌘K Popover Sandbox */}
            <div
              style={{
                backgroundColor: "var(--ray-bg-surface)",
                borderColor: "var(--ray-border-subtle)",
              }}
              className="flex min-w-0 flex-col justify-between gap-3 rounded-[12px] border p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-xs font-medium">
                    {isZh ? "⌘K 操作面板预览" : "⌘K Action Panel Preview"}
                  </div>
                  <div className="text-[11px] text-[var(--ray-ink-muted)]">
                    {isZh ? "磨砂浮层 · 140ms 展开" : "Frosted glass · 140ms bloom"}
                  </div>
                </div>
                <RaycastButton
                  variant="glass"
                  size="xs"
                  onClick={() => {
                    setPopoverOpen(true);
                    setPopoverKey((k) => k + 1);
                  }}
                >
                  <RaycastIcon icon={RotateCcw} size="xs" />
                  <span>{isZh ? "重播" : "Trigger"}</span>
                </RaycastButton>
              </div>

              {popoverOpen ? (
                <div
                  key={popoverKey}
                  style={{ animationDuration: `${140 * speedMult}ms` }}
                  className="ray-popover ray-popover-enter rounded-[11px] p-1.5 text-xs"
                >
                  <div
                    style={{ borderColor: "var(--ray-border-subtle)" }}
                    className="flex items-center gap-2 border-b px-2.5 py-2 text-[var(--ray-ink-muted)]"
                  >
                    <RaycastIcon icon={Search} size="xs" />
                    <span className="truncate">
                      {isZh ? "搜索操作指令…" : "Search for actions..."}
                    </span>
                  </div>
                  <div className="space-y-0.5 pt-1">
                    {[
                      {
                        icon: CornerDownLeft,
                        label: isZh ? "运行命令" : "Open Command",
                        keys: ["↵"],
                      },
                      {
                        icon: Zap,
                        label: isZh ? "配置全局快捷键" : "Configure Hotkey",
                        keys: ["⌘", ","],
                      },
                      {
                        icon: LayoutGrid,
                        label: isZh ? "置顶到首行" : "Pin to Top",
                        keys: ["⇧", "⌘", "P"],
                      },
                      {
                        icon: Globe,
                        label: isZh ? "复制深度链接" : "Copy Deeplink",
                        keys: ["⇧", "⌘", "C"],
                      },
                    ].map((row, i) => (
                      <div
                        key={row.label}
                        style={{
                          backgroundColor: i === 0 ? "var(--ray-bg-selected)" : "transparent",
                          color: i === 0 ? "var(--ray-ink)" : "var(--ray-ink-secondary)",
                        }}
                        className="ray-row flex items-center justify-between gap-2 rounded-[7px] px-2.5 py-1.5"
                      >
                        <span className="inline-flex min-w-0 items-center gap-1.5">
                          <RaycastIcon icon={row.icon} size="xs" />
                          <span className="truncate">{row.label}</span>
                        </span>
                        <RaycastShortcut keys={row.keys} />
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export { RaycastPrimitivesDemo };
