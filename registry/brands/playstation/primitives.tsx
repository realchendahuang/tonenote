import { AlertCircle, Check, Gamepad2, Play, RotateCcw, Sparkles, Trophy } from "lucide-react";
import * as React from "react";

/**
 * Clean-room AegisPlay Hub geometric shield-crest emblem (zero PlayStation trademarks).
 */
export function AegisPlayMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="10" fill="var(--psx-cobalt)" />
      <path
        d="M16 6.5L24.5 10.5V16.8C24.5 21.4 20.9 24.7 16 26C11.1 24.7 7.5 21.4 7.5 16.8V10.5L16 6.5Z"
        stroke="var(--psx-ink-on-cobalt)"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path d="M13.5 12.8L19.8 16L13.5 19.2V12.8Z" fill="var(--psx-ink-on-cobalt)" />
    </svg>
  );
}

export type ConsoleIconSize = "xs" | "sm" | "md" | "lg";

const CONSOLE_ICON_SPECS: Record<ConsoleIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.9 },
  sm: { px: 16, stroke: 1.8 },
  md: { px: 18, stroke: 1.8 },
  lg: { px: 22, stroke: 1.7 },
};

export function ConsoleIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: ConsoleIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = CONSOLE_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export interface ConsoleGameTitle {
  id: string;
  title: { zh: string; en: string };
  genre: { zh: string; en: string };
  chapter: { zh: string; en: string };
  specs: string;
  playtimeHrs: number;
  sizeGb: number;
  installed: boolean;
  cloudReady: boolean;
  accentHex: string;
  progressPct: number;
  trophies: { platinum: number; gold: number; silver: number; bronze: number };
  activities: {
    id: string;
    title: { zh: string; en: string };
    eta: { zh: string; en: string };
    pct: number;
    reward: "bronze" | "silver" | "gold" | "platinum";
  }[];
}

export const CONSOLE_GAMES: ConsoleGameTitle[] = [
  {
    id: "starfall",
    title: { zh: "星坠奥德赛", en: "Starfall Odyssey" },
    genre: { zh: "动作冒险 · 单人史诗", en: "Action Adventure · Story" },
    chapter: { zh: "第 7 章 · 轨道静海", en: "Ch. 07 · Orbital Meridian" },
    specs: "4K · 60 FPS · HDR",
    playtimeHrs: 46.5,
    sizeGb: 68.4,
    installed: true,
    cloudReady: true,
    accentHex: "#0070d1",
    progressPct: 84,
    trophies: { platinum: 1, gold: 6, silver: 14, bronze: 28 },
    activities: [
      {
        id: "act-1",
        title: { zh: "继续主线：穿越折射环", en: "Resume Story: Cross the Refraction Ring" },
        eta: { zh: "约 18 分钟", en: "~18 min" },
        pct: 72,
        reward: "gold",
      },
      {
        id: "act-2",
        title: { zh: "无伤击败星港守卫", en: "Flawless Clear: Starport Warden" },
        eta: { zh: "约 9 分钟", en: "~9 min" },
        pct: 40,
        reward: "platinum",
      },
    ],
  },
  {
    id: "neondrift",
    title: { zh: "极速蓝湾 GT", en: "Cobalt Drift GT" },
    genre: { zh: "拟真竞速 · 120Hz", en: "Sim Racing · 120Hz" },
    chapter: { zh: "雨夜筑波环道计时赛", en: "Rainstorm Circuit Time Trial" },
    specs: "4K · 120 FPS · VRR",
    playtimeHrs: 82.0,
    sizeGb: 94.2,
    installed: true,
    cloudReady: false,
    accentHex: "#0ea5e9",
    progressPct: 96,
    trophies: { platinum: 1, gold: 8, silver: 19, bronze: 34 },
    activities: [
      {
        id: "act-3",
        title: { zh: "大师级湿地圈速挑战", en: "Master Wet-Track Lap Trial" },
        eta: { zh: "约 6 分钟", en: "~6 min" },
        pct: 90,
        reward: "gold",
      },
      {
        id: "act-4",
        title: { zh: "车库调校：GT3 空气套件", en: "Garage Setup: GT3 Aero Package" },
        eta: { zh: "约 4 分钟", en: "~4 min" },
        pct: 100,
        reward: "silver",
      },
    ],
  },
  {
    id: "valkyrie",
    title: { zh: "女武神协议", en: "Valkyrie Protocol" },
    genre: { zh: "战术科幻 · 合作小队", en: "Tactical Sci-Fi · Co-op" },
    chapter: { zh: "北极阵列突袭行动", en: "Arctic Array Extraction" },
    specs: "4K · 60 FPS · 3D Audio",
    playtimeHrs: 24.3,
    sizeGb: 52.8,
    installed: true,
    cloudReady: true,
    accentHex: "#3b82f6",
    progressPct: 58,
    trophies: { platinum: 0, gold: 2, silver: 9, bronze: 21 },
    activities: [
      {
        id: "act-5",
        title: { zh: "四人小队速通：极地前哨", en: "4-Player Raid: Polar Outpost" },
        eta: { zh: "约 22 分钟", en: "~22 min" },
        pct: 50,
        reward: "silver",
      },
      {
        id: "act-6",
        title: { zh: "解锁脉冲步枪全配件", en: "Unlock Pulse Rifle Telemetry" },
        eta: { zh: "约 12 分钟", en: "~12 min" },
        pct: 65,
        reward: "bronze",
      },
    ],
  },
  {
    id: "citadel",
    title: { zh: "穹顶回响", en: "Citadel Echoes" },
    genre: { zh: "奇幻 RPG · 开放世界", en: "Fantasy RPG · Open World" },
    chapter: { zh: "云端石桥古遗址", en: "Cloudbridge Ancient Spire" },
    specs: "4K · Ray Tracing",
    playtimeHrs: 15.8,
    sizeGb: 78.6,
    installed: false,
    cloudReady: true,
    accentHex: "#6366f1",
    progressPct: 32,
    trophies: { platinum: 0, gold: 1, silver: 5, bronze: 14 },
    activities: [
      {
        id: "act-7",
        title: { zh: "云端串流试玩：序章塔楼", en: "Cloud Stream: Prologue Tower" },
        eta: { zh: "约 15 分钟", en: "~15 min" },
        pct: 32,
        reward: "bronze",
      },
    ],
  },
];

export function ConsoleSpinner({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className="psx-spinner shrink-0"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.24" strokeWidth="2" />
      <path d="M14 8a6 6 0 0 0-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function ConsoleSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--psx-radius-sm)" }}
      className={`psx-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type ConsoleButtonVariant = "cobalt" | "glass" | "ghost" | "danger";
export type ConsoleButtonSize = "sm" | "md" | "lg";

export interface ConsoleButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ConsoleButtonVariant;
  size?: ConsoleButtonSize;
  loading?: boolean;
}

export function ConsoleButton({
  variant = "cobalt",
  size = "md",
  loading = false,
  disabled,
  className = "",
  style,
  children,
  type = "button",
  ...rest
}: ConsoleButtonProps) {
  const isDisabled = Boolean(disabled || loading);
  const sizeClass =
    size === "sm"
      ? "h-8 px-3.5 text-xs gap-1.5"
      : size === "lg"
        ? "h-11 px-6 text-sm gap-2"
        : "h-9 px-4.5 text-xs sm:text-[13px] gap-1.5";

  const variantStyle: React.CSSProperties =
    variant === "cobalt"
      ? {
          backgroundColor: "var(--psx-cobalt)",
          color: "var(--psx-ink-on-cobalt)",
          border: "1px solid transparent",
        }
      : variant === "glass"
        ? {
            backgroundColor: "var(--psx-bg-subtle)",
            color: "var(--psx-ink)",
            border: "1px solid var(--psx-border)",
          }
        : variant === "danger"
          ? {
              backgroundColor: "var(--psx-danger-soft)",
              color: "var(--psx-danger-ink)",
              border: "1px solid var(--psx-border-danger)",
            }
          : {
              backgroundColor: "transparent",
              color: "var(--psx-ink-secondary)",
              border: "1px solid transparent",
            };

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        borderRadius: "var(--psx-radius-pill)",
        fontFamily: "var(--psx-font-sans)",
        ...variantStyle,
        ...style,
      }}
      className={`psx-spatial-motion psx-spatial-focus inline-flex items-center justify-center font-semibold whitespace-nowrap select-none ${sizeClass} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer hover:brightness-110"
      } ${className}`}
      {...rest}
    >
      {loading ? <ConsoleSpinner size={14} /> : null}
      {children}
    </button>
  );
}

export function ConsoleGlassCard({
  focused = false,
  radius = "md",
  className = "",
  style,
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement> & {
  focused?: boolean;
  radius?: "md" | "lg";
}) {
  return (
    <div
      style={{
        border: "1px solid var(--psx-border)",
        borderRadius: radius === "lg" ? "var(--psx-radius-lg)" : "var(--psx-radius-md)",
        boxShadow: "var(--psx-shadow-card)",
        ...style,
      }}
      className={`psx-smoked-glass psx-spatial-motion ${focused ? "psx-spatial-active" : ""} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}

export type TrophyTier = "bronze" | "silver" | "gold" | "platinum";

export function ConsoleTrophyBadge({
  tier,
  count,
  locale = "zh",
}: {
  tier: TrophyTier;
  count?: number;
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const spec: Record<TrophyTier, { color: string; bg: string; label: { zh: string; en: string } }> =
    {
      bronze: {
        color: "var(--psx-trophy-bronze)",
        bg: "var(--psx-trophy-bronze-soft)",
        label: { zh: "铜杯", en: "Bronze" },
      },
      silver: {
        color: "var(--psx-trophy-silver)",
        bg: "var(--psx-trophy-silver-soft)",
        label: { zh: "银杯", en: "Silver" },
      },
      gold: {
        color: "var(--psx-trophy-gold)",
        bg: "var(--psx-trophy-gold-soft)",
        label: { zh: "金杯", en: "Gold" },
      },
      platinum: {
        color: "var(--psx-trophy-platinum)",
        bg: "var(--psx-trophy-platinum-soft)",
        label: { zh: "白金", en: "Platinum" },
      },
    };
  const s = spec[tier];

  return (
    <span
      style={{
        backgroundColor: s.bg,
        color: s.color,
        border: "1px solid var(--psx-border)",
        borderRadius: "var(--psx-radius-pill)",
      }}
      className="psx-tabular inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap"
    >
      <ConsoleIcon icon={Trophy} size="xs" />
      <span>{isZh ? s.label.zh : s.label.en}</span>
      {count !== undefined ? (
        <span style={{ fontFamily: "var(--psx-font-mono)" }}>{count}</span>
      ) : null}
    </span>
  );
}

/**
 * Clean-room geometric controller shortcut legend (zero PlayStation trademark button symbols).
 */
export function ConsoleLegendBar({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const bindings = [
    { glyph: "◆", label: isZh ? "确认启动" : "Confirm" },
    { glyph: "◎", label: isZh ? "返回上层" : "Back" },
    { glyph: "◀▶", label: isZh ? "空间切换" : "Focus Tile" },
    { glyph: "≡", label: isZh ? "活动选项" : "Options" },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--psx-bg-glass)",
        border: "1px solid var(--psx-border)",
        borderRadius: "var(--psx-radius-pill)",
      }}
      className="psx-smoked-glass flex flex-wrap items-center justify-center gap-x-5 gap-y-2 px-4 py-2 text-[11px]"
    >
      {bindings.map((b) => (
        <span key={b.label} className="inline-flex items-center gap-1.5">
          <span
            style={{
              backgroundColor: "var(--psx-bg-subtle)",
              border: "1px solid var(--psx-border-strong)",
              color: "var(--psx-ink)",
              fontFamily: "var(--psx-font-mono)",
            }}
            className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[10px] font-bold"
            aria-hidden="true"
          >
            {b.glyph}
          </span>
          <span style={{ color: "var(--psx-ink-secondary)" }} className="font-medium">
            {b.label}
          </span>
        </span>
      ))}
    </div>
  );
}

export interface ConsoleTextFieldProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "size"
> {
  label?: string;
  hint?: string;
  error?: string | null;
  mono?: boolean;
  trailing?: React.ReactNode;
}

export function ConsoleTextField({
  id,
  label,
  hint,
  error,
  mono = false,
  trailing,
  disabled,
  className = "",
  ...rest
}: ConsoleTextFieldProps) {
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
          style={{ color: "var(--psx-ink)" }}
          className="block text-xs font-semibold"
        >
          {label}
        </label>
      ) : null}
      <div
        style={{
          backgroundColor: "var(--psx-bg-subtle)",
          border: "1.5px solid var(--psx-border)",
          borderRadius: "var(--psx-radius-sm)",
        }}
        className={`psx-input-shell flex items-center gap-2 px-3 py-2.5 ${
          hasError ? "psx-input-error" : ""
        } ${disabled ? "opacity-50" : ""}`}
      >
        <input
          id={fieldId}
          disabled={disabled}
          aria-invalid={hasError || undefined}
          aria-describedby={hasError ? errId : hint ? hintId : undefined}
          style={{
            color: "var(--psx-ink)",
            fontFamily: mono ? "var(--psx-font-mono)" : "var(--psx-font-sans)",
          }}
          className="w-full min-w-0 bg-transparent text-xs font-medium outline-none placeholder:text-[var(--psx-ink-muted)] disabled:cursor-not-allowed sm:text-[13px]"
          {...rest}
        />
        {trailing ? <div className="shrink-0">{trailing}</div> : null}
      </div>
      {hasError ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--psx-danger-ink)" }}
          className="flex items-start gap-1.5 text-[11px] font-medium leading-snug"
        >
          <ConsoleIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} style={{ color: "var(--psx-ink-muted)" }} className="text-[11px]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function ConsoleSwitch({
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
        backgroundColor: checked ? "var(--psx-cobalt)" : "var(--psx-bg-subtle)",
        border: "1px solid var(--psx-border-strong)",
      }}
      className={`psx-spatial-motion psx-spatial-focus relative inline-flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 ${
        disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
      }`}
    >
      <span
        style={{
          backgroundColor: "#ffffff",
          transform: checked ? "translateX(20px)" : "translateX(0px)",
          transition: "transform var(--psx-dur-focus) var(--psx-ease-spatial)",
        }}
        className="block h-4.5 w-4.5 rounded-full shadow-xs"
      />
    </button>
  );
}

export default function ConsolePrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [simLoading, setSimLoading] = React.useState(false);
  const [focusedTile, setFocusedTile] = React.useState(0);
  const [onlineId, setOnlineId] = React.useState("a!");
  const [spatialAudio, setSpatialAudio] = React.useState(true);
  const [raceRun, setRaceRun] = React.useState(0);
  const [raceOn, setRaceOn] = React.useState(true);

  const idInvalid = !/^[a-zA-Z0-9_-]{4,16}$/.test(onlineId);

  const triggerRace = () => {
    setRaceOn(false);
    setRaceRun((r) => r + 1);
    window.setTimeout(() => setRaceOn(true), 50);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--psx-bg-canvas)",
        color: "var(--psx-ink)",
        fontFamily: "var(--psx-font-sans)",
      }}
      className="psx-cobalt-bloom min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        <header
          style={{ borderBottom: "1px solid var(--psx-border)" }}
          className="flex flex-col justify-between gap-4 pb-5 sm:flex-row sm:items-end"
        >
          <div className="min-w-0 space-y-2">
            <div className="flex items-center gap-2">
              <AegisPlayMark className="h-7 w-7" />
              <span
                style={{ fontFamily: "var(--psx-font-mono)", color: "var(--psx-cobalt-ink)" }}
                className="text-[11px] font-semibold uppercase tracking-[0.12em]"
              >
                AEGISPLAY HUB · CONSOLE SPATIAL PRIMITIVES
              </span>
            </div>
            <h1
              style={{ fontFamily: "var(--psx-font-display)" }}
              className="text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl"
            >
              {isZh ? "主机钴蓝空间原语实验室" : "Console Spatial Cobalt Primitives Lab"}
            </h1>
            <p
              style={{ color: "var(--psx-ink-secondary)" }}
              className="max-w-2xl text-xs sm:text-sm"
            >
              {isZh
                ? "曜石钴蓝氛围光晕、2px 发光空间焦点环、16px–24px 烟熏玻璃活动卡、四阶奖杯徽章与七态交互边界。"
                : "Obsidian cobalt radial bloom, 2px luminous D-pad focus rings, 16px–24px smoked-glass cards, trophy tiers, and 7-state boundaries."}
            </p>
          </div>
          <ConsoleTrophyBadge tier="platinum" count={4} locale={locale} />
        </header>

        {/* Row 1: Spatial 2px Focus Demo + 7-State Controls */}
        <section className="grid gap-5 lg:grid-cols-12">
          <ConsoleGlassCard radius="lg" className="min-w-0 space-y-4 p-5 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <h2
                style={{ fontFamily: "var(--psx-font-display)" }}
                className="text-sm font-extrabold"
              >
                {isZh ? "1. 2px 发光空间焦点环" : "1. 2px Luminous Spatial Focus"}
              </h2>
              <span
                style={{ fontFamily: "var(--psx-font-mono)", color: "var(--psx-ink-muted)" }}
                className="text-[10px]"
              >
                D-PAD FOCUS
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {["Starfall", "Drift GT", "Valkyrie"].map((name, idx) => {
                const active = focusedTile === idx;
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setFocusedTile(idx)}
                    style={{
                      backgroundColor: active ? "var(--psx-cobalt-soft)" : "var(--psx-bg-subtle)",
                      border: "1px solid var(--psx-border)",
                      borderRadius: "var(--psx-radius-md)",
                    }}
                    className={`psx-spatial-motion psx-spatial-focus flex cursor-pointer flex-col items-start justify-between p-3 text-left ${
                      active ? "psx-spatial-active" : ""
                    }`}
                  >
                    <ConsoleIcon
                      icon={Gamepad2}
                      size="md"
                      className={
                        active ? "text-[var(--psx-cobalt-ink)]" : "text-[var(--psx-ink-muted)]"
                      }
                    />
                    <span className="mt-4 text-xs font-bold">{name}</span>
                  </button>
                );
              })}
            </div>

            <div className="space-y-2 pt-1">
              <div style={{ color: "var(--psx-ink-muted)" }} className="text-[11px] font-semibold">
                {isZh ? "四阶奖杯荣誉徽章" : "Four-Tier Trophy Badges"}
              </div>
              <div className="flex flex-wrap gap-2">
                <ConsoleTrophyBadge tier="platinum" count={2} locale={locale} />
                <ConsoleTrophyBadge tier="gold" count={17} locale={locale} />
                <ConsoleTrophyBadge tier="silver" count={47} locale={locale} />
                <ConsoleTrophyBadge tier="bronze" count={97} locale={locale} />
              </div>
            </div>
          </ConsoleGlassCard>

          <ConsoleGlassCard radius="lg" className="min-w-0 space-y-4 p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2
                style={{ fontFamily: "var(--psx-font-display)" }}
                className="text-sm font-extrabold"
              >
                {isZh ? "2. 主机按钮与七态表单校验" : "2. Console Buttons & 7-State Validation"}
              </h2>
              <ConsoleButton variant="glass" size="sm" onClick={() => setSimLoading((v) => !v)}>
                <ConsoleIcon icon={Sparkles} size="xs" />
                <span>
                  {simLoading
                    ? isZh
                      ? "停止云同步模拟"
                      : "Stop Sync"
                    : isZh
                      ? "模拟云存档同步"
                      : "Simulate Sync"}
                </span>
              </ConsoleButton>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <ConsoleButton variant="cobalt" loading={simLoading}>
                <span>{isZh ? "立即游玩" : "Play Game"}</span>
              </ConsoleButton>
              <ConsoleButton variant="glass">
                <span>{isZh ? "活动详情" : "View Activities"}</span>
              </ConsoleButton>
              <ConsoleButton variant="ghost">
                <span>{isZh ? "更多选项" : "Options"}</span>
              </ConsoleButton>
              <ConsoleButton variant="danger">
                <span>{isZh ? "卸载游戏" : "Delete"}</span>
              </ConsoleButton>
              <ConsoleButton variant="cobalt" disabled>
                <span>{isZh ? "禁用态" : "Disabled"}</span>
              </ConsoleButton>
            </div>

            <div className="grid gap-4 pt-1 sm:grid-cols-2">
              <ConsoleTextField
                label={
                  isZh ? "在线玩家 ID 校验 (实时 Error 态)" : "Online ID Validation (Live Error)"
                }
                value={onlineId}
                onChange={(e) => setOnlineId(e.target.value)}
                mono
                placeholder="aegis_pilot_09"
                error={
                  idInvalid
                    ? isZh
                      ? "在线 ID 须为 4–16 位字母、数字、下划线或短横线。"
                      : "Online ID must be 4–16 letters, numbers, hyphens, or underscores."
                    : null
                }
                hint={
                  isZh
                    ? "输入 aegis_pilot 即可清除校验错误"
                    : "Enter aegis_pilot to clear error state"
                }
              />

              <div className="min-w-0 space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs font-medium">
                  <span>{isZh ? "3D 空间音频输出" : "3D Spatial Audio"}</span>
                  <ConsoleSwitch
                    checked={spatialAudio}
                    onCheckedChange={setSpatialAudio}
                    label={isZh ? "3D 空间音频输出" : "3D Spatial Audio"}
                  />
                </div>
                <div
                  style={{
                    backgroundColor: "var(--psx-bg-subtle)",
                    border: "1px solid var(--psx-border)",
                    borderRadius: "var(--psx-radius-sm)",
                  }}
                  className="space-y-2 p-3"
                >
                  {simLoading ? (
                    <>
                      <ConsoleSkeleton className="h-3.5 w-3/4" />
                      <ConsoleSkeleton className="h-3 w-1/2" />
                    </>
                  ) : (
                    <div className="psx-tabular flex items-center justify-between text-xs font-semibold">
                      <span style={{ color: "var(--psx-ink-secondary)" }}>
                        {isZh ? "云存档已同步" : "Cloud saves synced"}
                      </span>
                      <span
                        style={{ color: "var(--psx-positive-ink)" }}
                        className="inline-flex items-center gap-1"
                      >
                        <ConsoleIcon icon={Check} size="xs" />
                        <span>4K · 120Hz</span>
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </ConsoleGlassCard>
        </section>

        {/* Row 2: Spatial Motion & Controller Legend */}
        <ConsoleGlassCard radius="lg" className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2
                style={{ fontFamily: "var(--psx-font-display)" }}
                className="text-sm font-extrabold"
              >
                {isZh ? "3. 主机空间动效曲线与按键图例" : "3. Spatial Motion & Action Legend"}
              </h2>
              <p style={{ color: "var(--psx-ink-muted)" }} className="text-xs">
                cubic-bezier(0.22, 1, 0.36, 1) · 180ms focus ring / 280ms activity card / 420ms
                bloom
              </p>
            </div>
            <ConsoleButton variant="glass" size="sm" onClick={triggerRace}>
              <ConsoleIcon icon={raceRun > 0 ? RotateCcw : Play} size="xs" />
              <span>{isZh ? "重放" : "Replay"}</span>
            </ConsoleButton>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { label: isZh ? "焦点环锁定 (180ms)" : "Focus Lock (180ms)", ms: 180 },
              { label: isZh ? "活动卡入场 (280ms)" : "Activity Reveal (280ms)", ms: 280 },
              { label: isZh ? "钴蓝光晕渐变 (420ms)" : "Ambient Bloom (420ms)", ms: 420 },
            ].map((t) => (
              <div
                key={`${t.label}-${raceRun}`}
                style={{
                  backgroundColor: "var(--psx-bg-subtle)",
                  border: "1px solid var(--psx-border)",
                  borderRadius: "var(--psx-radius-sm)",
                }}
                className="space-y-2 p-3"
              >
                <div className="text-xs font-semibold">{t.label}</div>
                <div
                  style={{ backgroundColor: "var(--psx-bg-card)" }}
                  className="h-2 w-full overflow-hidden rounded-full"
                >
                  <div
                    style={{
                      width: raceOn ? "100%" : "14%",
                      backgroundColor: "var(--psx-cobalt)",
                      transition: `width ${t.ms * 2.2}ms cubic-bezier(0.22, 1, 0.36, 1)`,
                    }}
                    className="h-full rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center pt-1">
            <ConsoleLegendBar locale={locale} />
          </div>
        </ConsoleGlassCard>
      </div>
    </div>
  );
}
