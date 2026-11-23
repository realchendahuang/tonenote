import * as React from "react";
import {
  Bell,
  Check,
  Compass,
  Gamepad2,
  Hash,
  Headphones,
  MessageSquare,
  Mic,
  Pin,
  Play,
  Radio,
  Reply,
  Shield,
  Signal,
  Smile,
  Users,
  Volume2,
  X,
} from "lucide-react";

export type DiscordLocale = "zh" | "en";
export type DiscordPresence = "online" | "idle" | "dnd" | "offline";
export type DiscordRoleKind = "admin" | "maintainer" | "mod" | "boost";

/**
 * Clean-room geometric twin-wave community headset mark (zero proprietary Discord/Clyde logos).
 */
export function DiscordPulseMark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="3" width="20" height="18" rx="6" fill="currentColor" fillOpacity="0.16" />
      <path
        d="M6.5 14V11.5C6.5 8.46 8.96 6 12 6C15.04 6 17.5 8.46 17.5 11.5V14"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <rect x="5" y="12.5" width="3.2" height="5" rx="1.6" fill="currentColor" />
      <rect x="15.8" y="12.5" width="3.2" height="5" rx="1.6" fill="currentColor" />
      <circle cx="10.2" cy="12.8" r="1.15" fill="currentColor" />
      <circle cx="13.8" cy="12.8" r="1.15" fill="currentColor" />
    </svg>
  );
}

/**
 * Calibrated 1.85px warm rounded community icon wrapper over lucide-react.
 */
export type DiscordIconSize = "xs" | "sm" | "md" | "lg";

const DISCORD_ICON_SPECS: Record<DiscordIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.9 },
  sm: { px: 16, stroke: 1.85 },
  md: { px: 18, stroke: 1.85 },
  lg: { px: 20, stroke: 1.8 },
};

export function DiscordIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: DiscordIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = DISCORD_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function DiscordSpinner({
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
      className={`dsc-spinner shrink-0 ${className}`}
    >
      <circle
        cx="8"
        cy="8"
        r="6"
        stroke="currentColor"
        strokeOpacity="0.25"
        strokeWidth="1.9"
      />
      <path
        d="M8 2a6 6 0 0 1 6 6"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DiscordSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return <span aria-hidden="true" className={`dsc-skeleton block rounded-[6px] ${className}`} />;
}

export interface DiscordButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "blurple" | "positive" | "danger" | "secondary" | "white" | "ghost";
  size?: "xs" | "sm" | "md";
  loading?: boolean;
}

export function DiscordButton({
  variant = "blurple",
  size = "sm",
  loading = false,
  disabled,
  className = "",
  style,
  children,
  ...props
}: DiscordButtonProps) {
  const isDisabled = Boolean(disabled || loading);
  const hasHiddenClass = /\bhidden\b/.test(className);
  const sizeClass =
    size === "xs"
      ? "h-7 px-2.5 text-xs gap-1.5 rounded-[5px]"
      : size === "md"
        ? "h-10 px-4 text-sm gap-2 rounded-[10px]"
        : "h-8 px-3.5 text-[13px] gap-1.5 rounded-[6px]";

  const styleMap: Record<NonNullable<DiscordButtonProps["variant"]>, React.CSSProperties> = {
    blurple: {
      backgroundColor: "var(--dsc-blurple)",
      color: "var(--dsc-on-color)",
      border: "1px solid transparent",
    },
    positive: {
      backgroundColor: "var(--dsc-green-btn)",
      color: "var(--dsc-on-color)",
      border: "1px solid transparent",
    },
    danger: {
      backgroundColor: "var(--dsc-red)",
      color: "var(--dsc-on-color)",
      border: "1px solid transparent",
    },
    secondary: {
      backgroundColor: "var(--dsc-btn-secondary-bg)",
      color: "var(--dsc-btn-secondary-fg)",
      border: "1px solid transparent",
    },
    white: {
      backgroundColor: "var(--dsc-btn-white-bg)",
      color: "var(--dsc-btn-white-fg)",
      border: "1px solid var(--dsc-btn-white-border)",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--dsc-ink-muted)",
      border: "1px solid transparent",
    },
  };

  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        fontWeight: 600,
        ...styleMap[variant],
        ...style,
      }}
      className={[
        hasHiddenClass
          ? "dsc-micro select-none items-center justify-center whitespace-nowrap"
          : "dsc-micro inline-flex select-none items-center justify-center whitespace-nowrap",
        variant === "ghost"
          ? "hover:bg-[var(--dsc-bg-hover)] hover:text-[var(--dsc-ink)]"
          : "hover:brightness-110",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dsc-blurple)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <DiscordSpinner size={size === "xs" ? "xs" : "sm"} /> : null}
      {children}
    </button>
  );
}

/**
 * Colored Community Role Pill (Admin / Maintainer / Mod / Booster) — AA calibrated in Light & Dark.
 */
const ROLE_STYLES: Record<DiscordRoleKind, { color: string; bg: string; labelZh: string; labelEn: string }> = {
  admin: {
    color: "var(--dsc-role-admin)",
    bg: "var(--dsc-role-admin-bg)",
    labelZh: "管理员",
    labelEn: "Admin",
  },
  maintainer: {
    color: "var(--dsc-role-maintainer)",
    bg: "var(--dsc-role-maintainer-bg)",
    labelZh: "维护者",
    labelEn: "Maintainer",
  },
  mod: {
    color: "var(--dsc-role-mod)",
    bg: "var(--dsc-role-mod-bg)",
    labelZh: "版主",
    labelEn: "Mod",
  },
  boost: {
    color: "var(--dsc-role-boost)",
    bg: "var(--dsc-role-boost-bg)",
    labelZh: "助力者",
    labelEn: "Booster",
  },
};

export function DiscordRolePill({
  role,
  locale = "zh",
  label,
}: {
  role: DiscordRoleKind;
  locale?: DiscordLocale;
  label?: string;
}) {
  const spec = ROLE_STYLES[role];
  return (
    <span
      style={{
        backgroundColor: spec.bg,
        color: spec.color,
        borderColor: "var(--dsc-border)",
      }}
      className="inline-flex h-5 items-center gap-1.5 rounded-[5px] border px-2 text-[11px] font-semibold leading-none whitespace-nowrap"
    >
      <span
        style={{ backgroundColor: spec.color }}
        className="h-1.5 w-1.5 shrink-0 rounded-full"
      />
      <span>{label ?? (locale === "zh" ? spec.labelZh : spec.labelEn)}</span>
    </span>
  );
}

const PRESENCE_COLOR: Record<DiscordPresence, string> = {
  online: "var(--dsc-green-ring)",
  idle: "var(--dsc-amber-dot)",
  dnd: "var(--dsc-red)",
  offline: "#80848e",
};

/**
 * Community Avatar with optional #23a55a Live Speaking Ring & Presence Indicator.
 */
export function DiscordAvatar({
  initials,
  accent = "#5865f2",
  presence = "online",
  speaking = false,
  size = "md",
  showPresence = true,
}: {
  initials: string;
  accent?: string;
  presence?: DiscordPresence;
  speaking?: boolean;
  size?: "sm" | "md" | "lg";
  showPresence?: boolean;
}) {
  const boxClass =
    size === "lg"
      ? "h-12 w-12 text-sm"
      : size === "sm"
        ? "h-7 w-7 text-[11px]"
        : "h-9 w-9 text-xs";
  const dotClass =
    size === "lg"
      ? "h-3.5 w-3.5 border-[2.5px]"
      : size === "sm"
        ? "h-2.5 w-2.5 border-[2px]"
        : "h-3 w-3 border-[2px]";

  return (
    <span className="relative inline-flex shrink-0">
      <span
        style={{ backgroundColor: accent }}
        className={`inline-flex items-center justify-center rounded-full font-bold text-[var(--dsc-on-color)] select-none ${boxClass} ${
          speaking ? "dsc-speaking-ring" : ""
        }`}
      >
        {initials}
      </span>
      {showPresence ? (
        <span
          aria-hidden="true"
          style={{
            backgroundColor: PRESENCE_COLOR[presence],
            borderColor: "var(--dsc-bg-sidebar)",
          }}
          className={`absolute -right-0.5 -bottom-0.5 rounded-full ${dotClass}`}
        />
      ) : null}
    </span>
  );
}

/**
 * Signature Server Rail Icon: Circle (24px) -> Squircle (14px) Morph + Left Pill Indicator.
 */
export function DiscordServerTile({
  label,
  short,
  active = false,
  unread = false,
  badgeCount,
  accent = "var(--dsc-blurple)",
  onClick,
}: {
  label: string;
  short: string;
  active?: boolean;
  unread?: boolean;
  badgeCount?: number;
  accent?: string;
  onClick?: () => void;
}) {
  return (
    <div className="relative inline-flex items-center">
      <span
        aria-hidden="true"
        style={{
          backgroundColor: "var(--dsc-ink)",
          height: active ? "32px" : unread ? "8px" : "0px",
          opacity: active || unread ? 1 : 0,
        }}
        className="dsc-micro absolute -left-2.5 w-1 rounded-r-full"
      />
      <button
        type="button"
        title={label}
        aria-label={label}
        data-active={active ? "true" : "false"}
        onClick={onClick}
        style={{
          backgroundColor: active ? accent : "var(--dsc-bg-chat)",
          color: active ? "var(--dsc-on-color)" : "var(--dsc-ink)",
        }}
        className="dsc-server-tile relative inline-flex h-11 w-11 items-center justify-center text-xs font-bold select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dsc-blurple)]"
      >
        <span>{short}</span>
        {badgeCount && badgeCount > 0 ? (
          <span
            style={{
              backgroundColor: "var(--dsc-red)",
              borderColor: "var(--dsc-bg-rail)",
              fontFamily: "var(--dsc-font-mono)",
            }}
            className="absolute -right-1 -bottom-1 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full border-2 px-1 text-[9.5px] font-bold text-[var(--dsc-on-color)]"
          >
            {badgeCount}
          </span>
        ) : null}
      </button>
    </div>
  );
}

/**
 * Clickable Emoji Reaction Chip with Blurple active highlight & tabular counter.
 */
export function DiscordReactionChip({
  emoji,
  count,
  reacted,
  onToggle,
}: {
  emoji: string;
  count: number;
  reacted: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={reacted}
      style={{
        backgroundColor: reacted ? "var(--dsc-blurple-soft)" : "var(--dsc-bg-sidebar)",
        borderColor: reacted ? "var(--dsc-blurple-border)" : "var(--dsc-border)",
        color: reacted ? "var(--dsc-blurple-text)" : "var(--dsc-ink-secondary)",
      }}
      className="dsc-reaction inline-flex h-7 items-center gap-1.5 rounded-[7px] border px-2 text-xs font-semibold select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dsc-blurple)]"
    >
      <span aria-hidden="true">{emoji}</span>
      <span style={{ fontFamily: "var(--dsc-font-mono)" }} className="tabular-nums text-[11.5px]">
        {count}
      </span>
    </button>
  );
}

export function DiscordSwitch({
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
        backgroundColor: checked ? "var(--dsc-green-btn)" : "var(--dsc-switch-off-bg)",
      }}
      className="dsc-micro relative inline-flex h-6 w-10 shrink-0 items-center rounded-full p-[3px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dsc-blurple)]"
    >
      <span
        style={{
          backgroundColor: "var(--dsc-switch-thumb-bg)",
          color: "var(--dsc-switch-thumb-fg)",
          transform: checked ? "translateX(16px)" : "translateX(0px)",
          transition: "transform var(--dsc-dur-squircle) var(--dsc-ease-squircle)",
        }}
        className="inline-flex h-[18px] w-[18px] items-center justify-center rounded-full shadow-sm"
      >
        {checked ? <Check size={11} strokeWidth={2.8} /> : <X size={11} strokeWidth={2.6} />}
      </span>
    </button>
  );
}

export function DiscordSegmentedControl<T extends string>({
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
        backgroundColor: "var(--dsc-bg-rail)",
        borderColor: "var(--dsc-border)",
      }}
      className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-[8px] border p-1"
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
              backgroundColor: active ? "var(--dsc-blurple)" : "transparent",
              color: active ? "var(--dsc-on-color)" : "var(--dsc-ink-muted)",
            }}
            className="dsc-micro rounded-[6px] px-2.5 py-1 text-xs font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dsc-blurple)]"
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

/* ==========================================================================
 * Interactive Discord Primitives Laboratory
 * ========================================================================== */
export default function DiscordPrimitivesDemo({ locale = "zh" }: { locale?: DiscordLocale } = {}) {
  const isZh = locale === "zh";

  // 01. Mana Dark Theme Variant Switcher (Dark / Ash / Onyx)
  const [manaVariant, setManaVariant] = React.useState<"default" | "ash" | "onyx">("default");

  // 02. Server Rail & Live Speaking State
  const [activeServer, setActiveServer] = React.useState("pf");
  const [speakingOn, setSpeakingOn] = React.useState(true);
  const [presence, setPresence] = React.useState<DiscordPresence>("online");

  // 03. Reactions & Icon Calibration
  const [reactions, setReactions] = React.useState([
    { id: "r1", emoji: "🔥", count: 14, reacted: true },
    { id: "r2", emoji: "🚀", count: 9, reacted: false },
    { id: "r3", emoji: "⚡", count: 6, reacted: true },
    { id: "r4", emoji: "💜", count: 12, reacted: false },
  ]);
  const [strokeCompare, setStrokeCompare] = React.useState<"discord" | "thin">("discord");
  const [selectedIconId, setSelectedIconId] = React.useState("voice");

  // 04. Motion Racetrack
  const [slowMo, setSlowMo] = React.useState(false);
  const [raceActive, setRaceActive] = React.useState(true);
  const [raceRunId, setRaceRunId] = React.useState(0);

  const replayTracks = React.useCallback(() => {
    setRaceActive(false);
    setRaceRunId((n) => n + 1);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setRaceActive(true);
      });
    });
  }, []);

  const toggleReaction = (id: string) => {
    setReactions((prev) =>
      prev.map((r) =>
        r.id === id
          ? { ...r, reacted: !r.reacted, count: r.reacted ? r.count - 1 : r.count + 1 }
          : r,
      ),
    );
  };

  const manaPaletteHex: Record<
    "default" | "ash" | "onyx",
    { rail: string; sidebar: string; chat: string; composer: string }
  > = {
    default: { rail: "#121214", sidebar: "#16161a", chat: "#1a1a1e", composer: "#222327" },
    ash: { rail: "#1e1f22", sidebar: "#2b2d31", chat: "#313338", composer: "#383a40" },
    onyx: { rail: "#040405", sidebar: "#070709", chat: "#0c0c0f", composer: "#141418" },
  };
  const activeHex = manaPaletteHex[manaVariant];
  const manaThemeClass =
    manaVariant === "ash" ? "dsc-theme-ash" : manaVariant === "onyx" ? "dsc-theme-onyx" : "";

  const slateLadder = [
    {
      tier: "L0 · Rail",
      name: isZh ? "服务器轨" : "Server Rail",
      token: "--dsc-bg-rail",
      hex: activeHex.rail,
      bg: "var(--dsc-bg-rail)",
    },
    {
      tier: "L1 · Sidebar",
      name: isZh ? "频道与成员栏" : "Channel List",
      token: "--dsc-bg-sidebar",
      hex: activeHex.sidebar,
      bg: "var(--dsc-bg-sidebar)",
    },
    {
      tier: "L2 · Chat",
      name: isZh ? "消息主画布" : "Main Chat",
      token: "--dsc-bg-chat",
      hex: activeHex.chat,
      bg: "var(--dsc-bg-chat)",
    },
    {
      tier: "L3 · Composer",
      name: isZh ? "输入框与浮卡" : "Composer",
      token: "--dsc-bg-composer",
      hex: activeHex.composer,
      bg: "var(--dsc-bg-composer)",
    },
  ];

  const communityIcons = [
    { id: "voice", icon: Volume2, label: isZh ? "语音频道" : "Voice", meta: "16px · Channel" },
    { id: "hash", icon: Hash, label: isZh ? "文字频道" : "Text", meta: "16px · Channel" },
    { id: "mic", icon: Mic, label: isZh ? "麦克风" : "Mic", meta: "18px · Voice Dock" },
    { id: "headset", icon: Headphones, label: isZh ? "耳机监听" : "Deafen", meta: "18px · Voice Dock" },
    { id: "stage", icon: Radio, label: isZh ? "舞台直播" : "Stage", meta: "18px · Live" },
    { id: "users", icon: Users, label: isZh ? "在线成员" : "Members", meta: "18px · Roster" },
    { id: "smile", icon: Smile, label: isZh ? "表情回应" : "React", meta: "16px · Hover Bar" },
    { id: "reply", icon: Reply, label: isZh ? "引用回复" : "Reply", meta: "16px · Hover Bar" },
    { id: "pin", icon: Pin, label: isZh ? "置顶消息" : "Pin", meta: "16px · Channel" },
    { id: "bell", icon: Bell, label: isZh ? "通知提醒" : "Alerts", meta: "16px · Header" },
    { id: "shield", icon: Shield, label: isZh ? "身份权限" : "Roles", meta: "16px · Mod" },
    { id: "signal", icon: Signal, label: isZh ? "连接质量" : "Ping", meta: "16px · 22ms" },
  ];

  const activeIconMeta = communityIcons.find((i) => i.id === selectedIconId) ?? communityIcons[0];

  const motionTracks = [
    {
      id: "hover",
      name: isZh ? "消息悬停工具栏浮现（Hover Bar）" : "Message Hover Action Bar",
      durationMs: 120,
      easing: "var(--dsc-ease-standard)",
      accent: "var(--dsc-blurple)",
    },
    {
      id: "react",
      name: isZh ? "表情回应胶囊点击回弹（Reaction Pop）" : "Emoji Reaction Chip Pop",
      durationMs: 160,
      easing: "var(--dsc-ease-squircle)",
      accent: "var(--dsc-green-ring)",
    },
    {
      id: "squircle",
      name: isZh ? "服务器图标 24px → 14px 超椭圆变形" : "Server Tile Circle → Squircle Morph",
      durationMs: 180,
      easing: "var(--dsc-ease-squircle)",
      accent: "var(--dsc-fuchsia)",
    },
    {
      id: "panel",
      name: isZh ? "频道与侧栏抽屉切换（Panel Switch）" : "Channel & Thread Switch",
      durationMs: 220,
      easing: "var(--dsc-ease-standard)",
      accent: "var(--dsc-amber-dot)",
    },
  ];

  const speedMult = slowMo ? 3 : 1;

  return (
    <div
      style={{
        backgroundColor: "var(--dsc-bg-chat)",
        color: "var(--dsc-ink)",
      }}
      className={`dsc-root-type min-h-full p-5 sm:p-10 ${manaThemeClass}`}
    >
      <div className="mx-auto max-w-4xl space-y-12">
        {/* ================================================================
         * 01. Mana 4-Theme Surface Ladder (Dark / Ash / Onyx + Light)
         * ================================================================ */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <span
                style={{ fontFamily: "var(--dsc-font-mono)", color: "var(--dsc-blurple-text)" }}
                className="text-[11px] font-semibold uppercase tracking-wider"
              >
                {isZh
                  ? "01 · 2025 Mana 四主题阶梯（Dark / Ash / Onyx + Light）"
                  : "01 · 2025 Mana 4-Theme Ladder (Dark / Ash / Onyx + Light)"}
              </span>
              <h2 className="dsc-display-type mt-1 text-2xl font-extrabold sm:text-3xl">
                {isZh
                  ? "以左至右的温和亮度递进，取代厚重边框与阴影"
                  : "Four Calibrated Luminance Planes. Spatial Depth Without Shadow Clutter."}
              </h2>
            </div>

            <DiscordSegmentedControl
              value={manaVariant}
              onChange={setManaVariant}
              options={[
                { value: "default", label: isZh ? "Dark（新版默认）" : "Dark (Default)" },
                { value: "ash", label: isZh ? "Ash（经典）" : "Ash (Classic)" },
                { value: "onyx", label: "Onyx (OLED)" },
              ]}
            />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {slateLadder.map((step) => (
              <div
                key={step.tier}
                style={{
                  backgroundColor: step.bg,
                  borderColor: "var(--dsc-border)",
                }}
                className="flex min-w-0 flex-col justify-between gap-6 rounded-[12px] border p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{
                      fontFamily: "var(--dsc-font-mono)",
                      backgroundColor: "var(--dsc-bg-hover)",
                    }}
                    className="rounded-[5px] px-1.5 py-0.5 text-[10.5px] font-medium text-[var(--dsc-ink-secondary)]"
                  >
                    {step.tier}
                  </span>
                  <span
                    style={{ fontFamily: "var(--dsc-font-mono)" }}
                    className="text-[11px] text-[var(--dsc-ink-muted)]"
                  >
                    {step.hex}
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[var(--dsc-ink)]">{step.name}</div>
                  <div
                    style={{ fontFamily: "var(--dsc-font-mono)" }}
                    className="mt-0.5 truncate text-[10.5px] text-[var(--dsc-ink-muted)]"
                  >
                    {step.token}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Boundary State Preview: Loading & Skeleton */}
          <div
            style={{ backgroundColor: "var(--dsc-bg-sidebar)", borderColor: "var(--dsc-border)" }}
            className="flex flex-wrap items-center justify-between gap-4 rounded-[12px] border p-4"
          >
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <DiscordSkeleton className="h-9 w-9 shrink-0 rounded-full" />
              <div className="min-w-0 flex-1 space-y-1.5">
                <DiscordSkeleton className="h-3 w-32" />
                <DiscordSkeleton className="h-3 w-56 max-w-full" />
              </div>
            </div>
            <DiscordButton variant="blurple" size="xs" loading>
              <span>{isZh ? "连接语音中…" : "Connecting Voice..."}</span>
            </DiscordButton>
          </div>
        </section>

        {/* ================================================================
         * 02. Server Squircle Morph, #23a55a Speaking Ring & Role Pills
         * ================================================================ */}
        <section className="grid gap-5 md:grid-cols-2">
          <div
            style={{ backgroundColor: "var(--dsc-bg-sidebar)", borderColor: "var(--dsc-border)" }}
            className="min-w-0 space-y-5 rounded-[12px] border p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span
                style={{ fontFamily: "var(--dsc-font-mono)" }}
                className="text-[11px] font-semibold uppercase tracking-wider text-[var(--dsc-ink-muted)]"
              >
                {isZh ? "02 · 服务器超椭圆轨与身份组" : "02 · Server Squircle Rail & Roles"}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--dsc-blurple-text)]">
                <DiscordIcon icon={Compass} size="xs" />
                <span>24px → 14px</span>
              </span>
            </div>

            <div
              style={{ backgroundColor: "var(--dsc-bg-rail)" }}
              className="flex flex-wrap items-center gap-4 rounded-[10px] px-4 py-3"
            >
              {[
                { id: "pf", short: "PF", label: "PixelForge HQ", badge: 3, unread: true },
                { id: "au", short: "AU", label: "AudioLab", unread: true },
                { id: "rs", short: "RS", label: "Rust Guild", unread: false },
                { id: "dc", short: "DC", label: "Design Crit", badge: 1, unread: true },
              ].map((srv) => (
                <DiscordServerTile
                  key={srv.id}
                  label={srv.label}
                  short={srv.short}
                  active={activeServer === srv.id}
                  unread={srv.unread}
                  badgeCount={srv.badge}
                  onClick={() => setActiveServer(srv.id)}
                />
              ))}
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold text-[var(--dsc-ink-muted)]">
                {isZh ? "社区彩色身份组徽章（WCAG AA 双模式校准）" : "Colored Role Pills (AA Calibrated)"}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <DiscordRolePill role="admin" locale={locale} />
                <DiscordRolePill role="maintainer" locale={locale} />
                <DiscordRolePill role="mod" locale={locale} />
                <DiscordRolePill role="boost" locale={locale} />
              </div>
            </div>
          </div>

          <div
            style={{ backgroundColor: "var(--dsc-bg-sidebar)", borderColor: "var(--dsc-border)" }}
            className="min-w-0 space-y-5 rounded-[12px] border p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span
                style={{ fontFamily: "var(--dsc-font-mono)" }}
                className="text-[11px] font-semibold uppercase tracking-wider text-[var(--dsc-ink-muted)]"
              >
                {isZh ? "#23a55a 实时语音发言环" : "#23a55a Live Speaking Ring"}
              </span>
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-[var(--dsc-ink-secondary)]">
                <DiscordSwitch
                  checked={speakingOn}
                  onChange={setSpeakingOn}
                  ariaLabel={isZh ? "切换语音发言绿环" : "Toggle live speaking ring"}
                />
                <span>{speakingOn ? (isZh ? "发言中" : "Speaking") : isZh ? "静音" : "Idle"}</span>
              </label>
            </div>

            <div
              style={{ backgroundColor: "var(--dsc-bg-popout)", borderColor: "var(--dsc-border)" }}
              className="flex flex-wrap items-center justify-between gap-3 rounded-[10px] border p-4"
            >
              <div className="flex items-center gap-3">
                <DiscordAvatar
                  initials="KL"
                  accent="#5865f2"
                  presence={presence}
                  speaking={speakingOn}
                  size="lg"
                />
                <div className="min-w-0">
                  <div className="text-sm font-bold text-[var(--dsc-ink)]">Kael_Synth</div>
                  <div className="mt-0.5 inline-flex items-center gap-1.5 text-xs">
                    <DiscordIcon
                      icon={Signal}
                      size="xs"
                      className="text-[var(--dsc-green-text)]"
                    />
                    <span className="font-semibold text-[var(--dsc-green-text)]">
                      {speakingOn
                        ? isZh
                          ? "语音已连接 · 22ms"
                          : "Voice Connected · 22ms"
                        : isZh
                          ? "已静默监听"
                          : "Listening Silently"}
                    </span>
                  </div>
                </div>
              </div>

              <DiscordRolePill role="maintainer" locale={locale} />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(["online", "idle", "dnd", "offline"] as DiscordPresence[]).map((st) => {
                const active = st === presence;
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setPresence(st)}
                    style={{
                      backgroundColor: active ? "var(--dsc-bg-selected)" : "var(--dsc-bg-chat)",
                      borderColor: active ? "var(--dsc-blurple-border)" : "var(--dsc-border)",
                      color: active ? "var(--dsc-ink)" : "var(--dsc-ink-muted)",
                    }}
                    className="dsc-micro rounded-[6px] border px-2.5 py-1 text-xs font-semibold capitalize"
                  >
                    {st}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================
         * 03. Blurple Actions, Clickable Emoji Reactions & 1.85px Icons
         * ================================================================ */}
        <section
          style={{ borderColor: "var(--dsc-border)" }}
          className="space-y-5 border-t pt-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <span
                style={{ fontFamily: "var(--dsc-font-mono)", color: "var(--dsc-blurple-text)" }}
                className="text-[11px] font-semibold uppercase tracking-wider"
              >
                {isZh ? "03 · Blurple 操作、表情回应与 1.85px 社区图标" : "03 · Blurple Controls, Reactions & 1.85px Icons"}
              </span>
              <h3 className="dsc-display-type mt-1 text-xl font-bold">
                {isZh
                  ? "友好圆润的交互反馈与可点击表情计数器"
                  : "Warm Rounded Controls & Clickable Emoji Reaction Counters"}
              </h3>
            </div>

            <DiscordSegmentedControl
              value={strokeCompare}
              onChange={setStrokeCompare}
              options={[
                { value: "discord", label: "Discord 1.85px" },
                { value: "thin", label: isZh ? "极细 1.4px" : "Thin 1.4px" },
              ]}
            />
          </div>

          <div
            style={{ backgroundColor: "var(--dsc-bg-sidebar)", borderColor: "var(--dsc-border)" }}
            className="space-y-4 rounded-[12px] border p-5"
          >
            <div className="flex flex-wrap items-center gap-2">
              <DiscordButton variant="blurple">
                <DiscordIcon icon={MessageSquare} size="xs" />
                <span>{isZh ? "打开频道" : "Open Channel"}</span>
              </DiscordButton>
              <DiscordButton variant="positive">
                <DiscordIcon icon={Volume2} size="xs" />
                <span>{isZh ? "加入语音" : "Join Voice"}</span>
              </DiscordButton>
              <DiscordButton variant="secondary">
                <DiscordIcon icon={Gamepad2} size="xs" />
                <span>{isZh ? "共享屏幕" : "Share Screen"}</span>
              </DiscordButton>
              <DiscordButton variant="danger">
                <span>{isZh ? "断开连接" : "Disconnect"}</span>
              </DiscordButton>
            </div>

            <div
              style={{ borderColor: "var(--dsc-border)" }}
              className="flex flex-wrap items-center justify-between gap-3 border-t pt-4"
            >
              <div className="flex flex-wrap items-center gap-1.5">
                {reactions.map((r) => (
                  <DiscordReactionChip
                    key={r.id}
                    emoji={r.emoji}
                    count={r.count}
                    reacted={r.reacted}
                    onToggle={() => toggleReaction(r.id)}
                  />
                ))}
              </div>
              <span className="text-xs text-[var(--dsc-ink-muted)]">
                {isZh ? "点击任意表情实时增减计数" : "Click any reaction to toggle count"}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2 sm:grid-cols-6">
              {communityIcons.map((item) => {
                const active = item.id === selectedIconId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedIconId(item.id)}
                    style={{
                      backgroundColor: active ? "var(--dsc-bg-selected)" : "var(--dsc-bg-chat)",
                      borderColor: active ? "var(--dsc-blurple-border)" : "var(--dsc-border)",
                      color: active ? "var(--dsc-ink)" : "var(--dsc-ink-muted)",
                    }}
                    className="dsc-micro flex min-w-0 flex-col items-center gap-1.5 rounded-[8px] border px-2 py-2.5 text-center"
                  >
                    <DiscordIcon
                      icon={item.icon}
                      size="md"
                      strokeWidth={strokeCompare === "discord" ? 1.85 : 1.4}
                    />
                    <span className="truncate text-[11px] font-medium">{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div
              style={{ backgroundColor: "var(--dsc-bg-chat)", borderColor: "var(--dsc-border)" }}
              className="flex flex-wrap items-center justify-between gap-2 rounded-[8px] border px-3 py-2 text-xs"
            >
              <div className="inline-flex items-center gap-2">
                <DiscordIcon
                  icon={activeIconMeta.icon}
                  size="sm"
                  strokeWidth={strokeCompare === "discord" ? 1.85 : 1.4}
                />
                <span className="font-semibold">{activeIconMeta.label}</span>
                <span className="text-[var(--dsc-ink-muted)]">· {activeIconMeta.meta}</span>
              </div>
              <span
                style={{ fontFamily: "var(--dsc-font-mono)", color: "var(--dsc-blurple-text)" }}
                className="text-[11px]"
              >
                strokeWidth={strokeCompare === "discord" ? "1.85" : "1.4"}
              </span>
            </div>
          </div>
        </section>

        {/* ================================================================
         * 04. Community Motion Lab
         * ================================================================ */}
        <section
          style={{ borderColor: "var(--dsc-border)" }}
          className="space-y-5 border-t pt-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <span
                style={{ fontFamily: "var(--dsc-font-mono)", color: "var(--dsc-blurple-text)" }}
                className="text-[11px] font-semibold uppercase tracking-wider"
              >
                {isZh ? "04 · 社区微动效与超椭圆弹簧赛道" : "04 · Community Motion & Squircle Spring Lab"}
              </span>
              <h3 className="dsc-display-type mt-1 text-xl font-bold">
                {isZh
                  ? "120ms 悬停操作栏 · 160ms 表情回弹 · 180ms 超椭圆过渡"
                  : "120ms Hover Bar · 160ms Reaction Pop · 180ms Squircle Morph"}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <DiscordSegmentedControl
                value={slowMo ? "3x" : "1x"}
                onChange={(v) => setSlowMo(v === "3x")}
                options={[
                  { value: "1x", label: isZh ? "1× 实速" : "1× Real" },
                  { value: "3x", label: isZh ? "3× 慢放" : "3× Slow-Mo" },
                ]}
              />
              <DiscordButton variant="blurple" size="xs" onClick={replayTracks}>
                <DiscordIcon icon={Play} size="xs" />
                <span>{isZh ? "重播" : "Replay"}</span>
              </DiscordButton>
            </div>
          </div>

          <div
            style={{ backgroundColor: "var(--dsc-bg-sidebar)", borderColor: "var(--dsc-border)" }}
            className="space-y-4 rounded-[12px] border p-5"
          >
            {motionTracks.map((track) => {
              const effMs = track.durationMs * speedMult;
              return (
                <div key={`${track.id}-${raceRunId}`} className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-1 text-xs">
                    <span className="font-semibold">{track.name}</span>
                    <span
                      style={{ fontFamily: "var(--dsc-font-mono)" }}
                      className="text-[11px] text-[var(--dsc-ink-muted)]"
                    >
                      {effMs}ms
                    </span>
                  </div>
                  <div
                    style={{
                      backgroundColor: "var(--dsc-bg-rail)",
                      borderColor: "var(--dsc-border)",
                    }}
                    className="h-7 rounded-[7px] border px-1.5 py-1.5"
                  >
                    <div
                      style={{ containerType: "inline-size" }}
                      className="relative flex h-full w-full items-center"
                    >
                      <span
                        aria-hidden="true"
                        style={{ left: "88%", backgroundColor: "var(--dsc-border-strong)" }}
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
        </section>
      </div>
    </div>
  );
}

export { DiscordPrimitivesDemo };
