import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Crown,
  Eye,
  EyeOff,
  Heart,
  Info,
  MessageSquare,
  Radio,
  Shield,
  ShieldAlert,
  Sparkles,
  Star,
  Tv,
  Users,
  X,
  Zap,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room PulseCast Live broadcast aperture emblem (zero Twitch trademarks).
 */
export function PulseCastMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect
        x="3.5"
        y="2.5"
        width="22"
        height="22"
        rx="5"
        fill="var(--twc-brand-violet)"
        opacity="0.24"
      />
      <rect
        x="1.5"
        y="4.5"
        width="22"
        height="22"
        rx="5"
        fill="var(--twc-surface-elevated)"
        stroke="var(--twc-brand-violet)"
        strokeWidth="1.6"
      />
      <circle cx="12.5" cy="15.5" r="3" fill="var(--twc-scarlet)" />
      <path
        d="M8.5 11.5C10.7 9.3 14.3 9.3 16.5 11.5"
        stroke="var(--twc-ink)"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M6.2 9.2C9.7 5.7 15.3 5.7 18.8 9.2"
        stroke="var(--twc-brand-violet)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function TwcIcon({
  icon: Icon,
  size = "md",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}) {
  const px = size === "xs" ? 12 : size === "sm" ? 14 : size === "lg" ? 20 : 16;
  const stroke = size === "xs" ? 1.9 : size === "sm" ? 1.8 : size === "lg" ? 1.7 : 1.8;
  return (
    <Icon size={px} strokeWidth={stroke} className={`shrink-0 ${className}`} aria-hidden="true" />
  );
}

export function TwcSpinner({ size = 14 }: { size?: number }) {
  return (
    <span
      style={{
        width: size,
        height: size,
        borderColor: "currentColor",
        borderRightColor: "transparent",
      }}
      className="twc-spinner inline-block shrink-0 rounded-full border-[1.75px]"
      aria-hidden="true"
    />
  );
}

export type TwcStreamArtId = "speedrun" | "esports" | "shader" | "boss" | "rhythm" | "tactical";

/**
 * Bespoke clean-room 16:9 vector live broadcast stage frames (with streamer cam inset).
 */
export function TwcStreamArt({
  artId,
  showCam = true,
  className = "h-full w-full",
}: {
  artId: TwcStreamArtId;
  showCam?: boolean;
  className?: string;
}) {
  const uid = React.useId().replace(/:/g, "");

  return (
    <svg
      viewBox="0 0 320 180"
      preserveAspectRatio="xMidYMid slice"
      className={`block ${className}`}
      aria-hidden="true"
    >
      {artId === "speedrun" && (
        <>
          <defs>
            <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#140b29" />
              <stop offset="55%" stopColor="#2e145c" />
              <stop offset="100%" stopColor="#0f2544" />
            </linearGradient>
          </defs>
          <rect width="320" height="180" fill={`url(#${uid}-bg)`} />
          {/* Speedrun canyon track & horizon */}
          <polygon points="0,180 95,94 225,94 320,180" fill="#0b0d17" opacity="0.88" />
          <path
            d="M24 180 L124 94 M296 180 L196 94"
            stroke="#9146ff"
            strokeWidth="2.5"
            opacity="0.75"
          />
          <path
            d="M-10 144 Q152 66 330 108"
            stroke="#38bdf8"
            strokeWidth="3"
            fill="none"
            opacity="0.82"
          />
          <circle cx="160" cy="64" r="28" fill="#b388ff" opacity="0.26" />
          <polygon points="108,118 164,96 206,108 150,128" fill="#e0f2fe" />
          <polygon points="108,118 52,134 114,124" fill="#38bdf8" opacity="0.8" />
          {/* Speedrun LiveSplit HUD box top-right */}
          <rect
            x="228"
            y="14"
            width="78"
            height="46"
            rx="4"
            fill="#0e0e10"
            fillOpacity="0.84"
            stroke="#2f2f35"
          />
          <text x="236" y="29" fill="#a8a6b4" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
            SECTOR 09
          </text>
          <text
            x="236"
            y="42"
            fill="#74eba4"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            -00:14.28
          </text>
          <text x="236" y="53" fill="#efeff1" fontSize="8" fontFamily="JetBrains Mono, monospace">
            34:18.04
          </text>
        </>
      )}

      {artId === "esports" && (
        <>
          <defs>
            <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#120d24" />
              <stop offset="50%" stopColor="#261347" />
              <stop offset="100%" stopColor="#1e1024" />
            </linearGradient>
          </defs>
          <rect width="320" height="180" fill={`url(#${uid}-bg)`} />
          {/* Stage beams */}
          <polygon points="20,0 120,180 48,180" fill="#9146ff" opacity="0.2" />
          <polygon points="300,0 272,180 200,180" fill="#38bdf8" opacity="0.18" />
          <polygon points="0,180 68,108 252,108 320,180" fill="#0e0e12" />
          {/* Scoreboard broadcast banner */}
          <rect
            x="78"
            y="14"
            width="164"
            height="24"
            rx="4"
            fill="#0e0e10"
            fillOpacity="0.88"
            stroke="#9146ff"
          />
          <text
            x="96"
            y="29"
            fill="#38bdf8"
            fontSize="9"
            fontWeight="800"
            fontFamily="JetBrains Mono, monospace"
          >
            NOVA 2
          </text>
          <text x="150" y="29" fill="#a8a6b4" fontSize="8" fontFamily="JetBrains Mono, monospace">
            BO5
          </text>
          <text
            x="184"
            y="29"
            fill="#f472b6"
            fontSize="9"
            fontWeight="800"
            fontFamily="JetBrains Mono, monospace"
          >
            1 VEX
          </text>
          {/* Arena tactical minimap hologram */}
          <polygon
            points="104,132 160,96 216,132 160,156"
            fill="#18181b"
            stroke="#b388ff"
            strokeWidth="1.6"
          />
          <circle cx="144" cy="124" r="4" fill="#38bdf8" />
          <circle cx="178" cy="128" r="4" fill="#f472b6" />
        </>
      )}

      {artId === "shader" && (
        <>
          <defs>
            <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0b1320" />
              <stop offset="55%" stopColor="#172554" />
              <stop offset="100%" stopColor="#3b0764" />
            </linearGradient>
          </defs>
          <rect width="320" height="180" fill={`url(#${uid}-bg)`} />
          {/* Audio-reactive WebGPU shader rings */}
          <circle
            cx="204"
            cy="88"
            r="54"
            stroke="#38bdf8"
            strokeWidth="1.8"
            fill="none"
            opacity="0.65"
          />
          <circle
            cx="204"
            cy="88"
            r="38"
            stroke="#b388ff"
            strokeWidth="2.5"
            fill="none"
            opacity="0.85"
          />
          <circle cx="204" cy="88" r="20" fill="#9146ff" opacity="0.45" />
          {/* Code pane left */}
          <rect
            x="14"
            y="18"
            width="114"
            height="120"
            rx="5"
            fill="#0e0e10"
            fillOpacity="0.88"
            stroke="#2f2f35"
          />
          <rect x="24" y="32" width="58" height="4" rx="2" fill="#b388ff" />
          <rect x="24" y="44" width="84" height="4" rx="2" fill="#38bdf8" opacity="0.8" />
          <rect x="32" y="56" width="66" height="4" rx="2" fill="#74eba4" opacity="0.8" />
          <rect x="32" y="68" width="74" height="4" rx="2" fill="#cbc9d4" opacity="0.55" />
          <rect x="24" y="84" width="52" height="4" rx="2" fill="#fcd34d" opacity="0.8" />
          <rect x="32" y="96" width="80" height="4" rx="2" fill="#f9a8d4" opacity="0.7" />
        </>
      )}

      {artId === "boss" && (
        <>
          <defs>
            <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor="#121e24" />
              <stop offset="60%" stopColor="#1d393f" />
              <stop offset="100%" stopColor="#0a1216" />
            </linearGradient>
          </defs>
          <rect width="320" height="180" fill={`url(#${uid}-bg)`} />
          <circle cx="160" cy="64" r="38" fill="#74eba4" opacity="0.18" />
          <path d="M56 180 L96 76 L160 32 L224 76 L264 180 Z" fill="#0d1419" />
          <path d="M144 134 V98 A16 16 0 0 1 176 98 V134 Z" fill="#74eba4" opacity="0.75" />
          {/* Boss Health Bar bottom-center */}
          <rect x="52" y="150" width="160" height="8" rx="2" fill="#18181b" stroke="#45454e" />
          <rect x="54" y="152" width="112" height="4" rx="1" fill="#eb0400" />
        </>
      )}

      {artId === "rhythm" && (
        <>
          <defs>
            <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#260c2e" />
              <stop offset="55%" stopColor="#4c1d95" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>
          <rect width="320" height="180" fill={`url(#${uid}-bg)`} />
          <polygon points="62,180 122,20 198,20 258,180" fill="#0e0e10" opacity="0.85" />
          <rect x="128" y="64" width="24" height="8" rx="2" fill="#38bdf8" />
          <rect x="166" y="96" width="26" height="8" rx="2" fill="#f472b6" />
          <rect x="108" y="128" width="28" height="9" rx="2" fill="#fcd34d" />
          <line x1="72" y1="154" x2="248" y2="154" stroke="#b388ff" strokeWidth="3" />
        </>
      )}

      {artId === "tactical" && (
        <>
          <defs>
            <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1b1510" />
              <stop offset="55%" stopColor="#3f2714" />
              <stop offset="100%" stopColor="#11131a" />
            </linearGradient>
          </defs>
          <rect width="320" height="180" fill={`url(#${uid}-bg)`} />
          <g stroke="#fcd34d" strokeWidth="1" opacity="0.28" fill="none">
            <polygon points="74,48 102,32 130,48 130,80 102,96 74,80" />
            <polygon points="130,80 158,64 186,80 186,112 158,128 130,112" />
            <polygon points="186,48 214,32 242,48 242,80 214,96 186,80" />
          </g>
          <polygon
            points="132,148 148,84 172,84 188,148"
            fill="#18181b"
            stroke="#fcd34d"
            strokeWidth="1.5"
          />
          <rect x="148" y="96" width="24" height="6" rx="2" fill="#fcd34d" />
        </>
      )}

      {/* Optional Broadcaster Cam Inset */}
      {showCam && (
        <g>
          <rect
            x="244"
            y="120"
            width="64"
            height="46"
            rx="5"
            fill="#18181b"
            stroke="#9146ff"
            strokeWidth="1.8"
          />
          <circle cx="276" cy="136" r="8" fill="#cbc9d4" />
          <path d="M261 162 C264 148 288 148 291 162" fill="#9146ff" opacity="0.82" />
          <circle cx="252" cy="128" r="2.2" fill="#eb0400" />
        </g>
      )}
    </svg>
  );
}

export type TwcEmoteId = "hype" | "gg" | "fire" | "crown" | "clutch";

/**
 * Clean-room inline 18px vector broadcast chat emotes.
 */
export function TwcEmote({ id }: { id: TwcEmoteId }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className="mx-0.5 inline-block h-[17px] w-[17px] align-text-bottom"
      aria-label={id}
    >
      {id === "hype" && (
        <>
          <rect x="1" y="1" width="18" height="18" rx="4" fill="#9146ff" />
          <polygon points="11,3 5,11 10,11 9,17 15,9 10,9" fill="#fde047" />
        </>
      )}
      {id === "gg" && (
        <>
          <rect x="1" y="1" width="18" height="18" rx="4" fill="#15803d" />
          <text
            x="10"
            y="13.5"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="8.5"
            fontWeight="900"
            fontFamily="JetBrains Mono, monospace"
          >
            GG
          </text>
        </>
      )}
      {id === "fire" && (
        <>
          <rect x="1" y="1" width="18" height="18" rx="4" fill="#c8102e" />
          <path d="M10 3 C13 7 15 9 14 13 A4 4 0 0 1 6 13 C5 10 8 7 10 3 Z" fill="#fcd34d" />
        </>
      )}
      {id === "crown" && (
        <>
          <rect x="1" y="1" width="18" height="18" rx="4" fill="#6d28d9" />
          <polygon points="4,14 5,7 10,10 15,7 16,14" fill="#fcd34d" />
        </>
      )}
      {id === "clutch" && (
        <>
          <rect x="1" y="1" width="18" height="18" rx="4" fill="#0891b2" />
          <circle cx="10" cy="10" r="5" stroke="#ffffff" strokeWidth="1.8" fill="none" />
          <circle cx="10" cy="10" r="2" fill="#fde047" />
        </>
      )}
    </svg>
  );
}

export function TwcAvatar({
  initials,
  accent = "#9146ff",
  live = false,
  size = "md",
}: {
  initials: string;
  accent?: string;
  live?: boolean;
  size?: "sm" | "md" | "lg";
}) {
  const dim =
    size === "sm"
      ? "h-7 w-7 text-[10px]"
      : size === "lg"
        ? "h-11 w-11 text-[14px]"
        : "h-8 w-8 text-[11px]";
  return (
    <span className="relative inline-flex shrink-0">
      <span
        style={{
          backgroundColor: accent,
          color: "#ffffff",
          boxShadow: live ? "0 0 0 2px var(--twc-bg), 0 0 0 4px var(--twc-scarlet)" : "none",
          fontFamily: "var(--twc-font-display)",
        }}
        className={`inline-flex items-center justify-center rounded-full font-extrabold tracking-[-0.02em] ${dim}`}
      >
        {initials}
      </span>
      {live && size === "lg" && (
        <span
          style={{
            backgroundColor: "var(--twc-live)",
            color: "var(--twc-ink-on-live)",
            fontFamily: "var(--twc-font-mono)",
          }}
          className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 rounded-[3px] px-1 text-[8px] leading-[13px] font-extrabold uppercase"
        >
          LIVE
        </span>
      )}
    </span>
  );
}

export type TwcButtonVariant = "default" | "primary" | "live" | "mod" | "warn" | "ghost";

export function TwcButton({
  variant = "default",
  size = "md",
  loading = false,
  disabled = false,
  leftIcon,
  className = "",
  children,
  onClick,
  type = "button",
  ariaLabel,
}: {
  variant?: TwcButtonVariant;
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  disabled?: boolean;
  leftIcon?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  type?: "button" | "submit" | "reset";
  ariaLabel?: string;
}) {
  const [hovered, setHovered] = React.useState(false);
  const isDisabled = disabled || loading;

  const palette: Record<
    TwcButtonVariant,
    { bg: string; hoverBg: string; fg: string; border: string }
  > = {
    default: {
      bg: "var(--twc-surface-elevated)",
      hoverBg: "var(--twc-surface-hover)",
      fg: "var(--twc-ink)",
      border: "var(--twc-border-strong)",
    },
    primary: {
      bg: "var(--twc-primary)",
      hoverBg: "var(--twc-primary-hover)",
      fg: "var(--twc-ink-on-primary)",
      border: "transparent",
    },
    live: {
      bg: "var(--twc-live)",
      hoverBg: "var(--twc-live-hover)",
      fg: "var(--twc-ink-on-live)",
      border: "transparent",
    },
    mod: {
      bg: "var(--twc-mod)",
      hoverBg: "var(--twc-mod-hover)",
      fg: "var(--twc-ink-on-mod)",
      border: "transparent",
    },
    warn: {
      bg: "var(--twc-warn)",
      hoverBg: "var(--twc-warn-hover)",
      fg: "var(--twc-ink-on-warn)",
      border: "transparent",
    },
    ghost: {
      bg: "transparent",
      hoverBg: "var(--twc-surface-elevated)",
      fg: "var(--twc-ink-secondary)",
      border: "transparent",
    },
  };

  const p = palette[variant];
  const heightVar =
    size === "sm"
      ? "var(--twc-control-h-sm)"
      : size === "lg"
        ? "var(--twc-control-h-lg)"
        : "var(--twc-control-h)";
  const padClass =
    size === "sm" ? "px-2.5 text-[12px]" : size === "lg" ? "px-4 text-[13px]" : "px-3 text-[12px]";

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      aria-label={ariaLabel}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      style={{
        height: heightVar,
        backgroundColor: hovered && !isDisabled ? p.hoverBg : p.bg,
        color: p.fg,
        borderColor: p.border,
        borderRadius: "var(--twc-radius-sm)",
        fontFamily: "var(--twc-font-sans)",
      }}
      className={`twc-live-motion twc-focus-ring inline-flex shrink-0 items-center justify-center gap-1.5 border font-semibold whitespace-nowrap active:scale-[0.98] ${padClass} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
      } ${className}`}
    >
      {loading ? <TwcSpinner size={size === "sm" ? 12 : 14} /> : leftIcon}
      <span>{children}</span>
    </button>
  );
}

export function TwcLiveBadge({ viewers, label = "LIVE" }: { viewers?: string; label?: string }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5">
      <span
        style={{
          backgroundColor: "var(--twc-live)",
          color: "var(--twc-ink-on-live)",
          borderRadius: "var(--twc-radius-xs)",
          fontFamily: "var(--twc-font-mono)",
        }}
        className="inline-flex items-center gap-1 px-1.5 py-0.5 text-[10px] leading-none font-bold tracking-[0.06em] uppercase"
      >
        <span
          style={{ backgroundColor: "var(--twc-ink-on-live)" }}
          className="twc-live-pulse h-1.5 w-1.5 rounded-full"
        />
        <span>{label}</span>
      </span>
      {viewers && (
        <span
          style={{ color: "var(--twc-ink)", fontFamily: "var(--twc-font-mono)" }}
          className="twc-tabular inline-flex items-center gap-1 text-[11px] font-semibold"
        >
          <TwcIcon icon={Users} size="xs" />
          <span>{viewers}</span>
        </span>
      )}
    </span>
  );
}

export type TwcRole = "broadcaster" | "mod" | "vip" | "founder" | "sub" | "hype";

export function TwcRoleBadge({ role, compact = false }: { role: TwcRole; compact?: boolean }) {
  const cfg = {
    broadcaster: {
      bg: "var(--twc-live)",
      fg: "var(--twc-ink-on-live)",
      label: "HOST",
      icon: Radio,
    },
    mod: {
      bg: "var(--twc-mod-soft)",
      fg: "var(--twc-mod-ink)",
      label: "MOD",
      icon: Shield,
    },
    vip: {
      bg: "var(--twc-vip-soft)",
      fg: "var(--twc-vip-ink)",
      label: "VIP",
      icon: Crown,
    },
    founder: {
      bg: "var(--twc-founder-soft)",
      fg: "var(--twc-founder-ink)",
      label: "1ST",
      icon: Award,
    },
    sub: {
      bg: "var(--twc-sub-soft)",
      fg: "var(--twc-sub-ink)",
      label: "SUB",
      icon: Star,
    },
    hype: {
      bg: "var(--twc-hype-soft)",
      fg: "var(--twc-hype-ink)",
      label: "HYPE",
      icon: Zap,
    },
  }[role];

  return (
    <span
      style={{
        backgroundColor: cfg.bg,
        color: cfg.fg,
        borderRadius: "var(--twc-radius-xs)",
        fontFamily: "var(--twc-font-mono)",
      }}
      className={`inline-flex shrink-0 items-center gap-1 leading-none font-bold tracking-[0.04em] uppercase ${
        compact ? "px-1 py-0.5 text-[9.5px]" : "px-1.5 py-0.5 text-[10px]"
      }`}
    >
      <TwcIcon icon={cfg.icon} size="xs" />
      <span>{cfg.label}</span>
    </span>
  );
}

export type TwcTagTone = "neutral" | "primary" | "live" | "mod" | "vip" | "sub" | "hype";

export function TwcTag({
  tone = "neutral",
  active = false,
  onClick,
  children,
}: {
  tone?: TwcTagTone;
  active?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  const styles: Record<TwcTagTone, { bg: string; fg: string; border: string }> = {
    neutral: {
      bg: "var(--twc-surface-elevated)",
      fg: "var(--twc-ink-secondary)",
      border: "var(--twc-border)",
    },
    primary: {
      bg: "var(--twc-primary-soft)",
      fg: "var(--twc-primary-ink)",
      border: "transparent",
    },
    live: {
      bg: "var(--twc-live-soft)",
      fg: "var(--twc-live-ink)",
      border: "transparent",
    },
    mod: {
      bg: "var(--twc-mod-soft)",
      fg: "var(--twc-mod-ink)",
      border: "transparent",
    },
    vip: {
      bg: "var(--twc-vip-soft)",
      fg: "var(--twc-vip-ink)",
      border: "transparent",
    },
    sub: {
      bg: "var(--twc-sub-soft)",
      fg: "var(--twc-sub-ink)",
      border: "transparent",
    },
    hype: {
      bg: "var(--twc-hype-soft)",
      fg: "var(--twc-hype-ink)",
      border: "transparent",
    },
  };
  const s = styles[tone];

  if (onClick) {
    return (
      <button
        type="button"
        aria-pressed={active}
        onClick={onClick}
        style={{
          backgroundColor: active ? "var(--twc-primary-soft)" : s.bg,
          color: active ? "var(--twc-primary-ink)" : s.fg,
          borderColor: active ? "var(--twc-border-focus)" : s.border,
          borderRadius: "var(--twc-radius-xs)",
          fontFamily: "var(--twc-font-mono)",
        }}
        className="twc-live-motion twc-focus-ring twc-tabular inline-flex h-[26px] cursor-pointer items-center gap-1 border px-2 text-[11px] font-semibold whitespace-nowrap"
      >
        {children}
      </button>
    );
  }

  return (
    <span
      style={{
        backgroundColor: s.bg,
        color: s.fg,
        borderColor: s.border,
        borderRadius: "var(--twc-radius-xs)",
        fontFamily: "var(--twc-font-mono)",
      }}
      className="twc-tabular inline-flex items-center gap-1 border px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap"
    >
      {children}
    </span>
  );
}

export function TwcPanel({
  title,
  subtitle,
  headerRight,
  accentTop = false,
  offsetAccent = false,
  className = "",
  bodyClassName = "p-4",
  children,
}: {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  headerRight?: React.ReactNode;
  accentTop?: boolean;
  offsetAccent?: boolean;
  className?: string;
  bodyClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      style={{
        backgroundColor: "var(--twc-surface)",
        borderColor: offsetAccent ? "var(--twc-border-focus)" : "var(--twc-border)",
        borderRadius: "var(--twc-radius-lg)",
        boxShadow: offsetAccent ? "var(--twc-shadow-offset-violet)" : "var(--twc-shadow-card)",
      }}
      className={`min-w-0 overflow-hidden border ${className}`}
    >
      {accentTop && (
        <div style={{ backgroundColor: "var(--twc-brand-violet)" }} className="h-[2px] w-full" />
      )}
      {(title || headerRight) && (
        <div
          style={{ borderColor: "var(--twc-divider)" }}
          className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3"
        >
          <div className="min-w-0">
            {title && (
              <h3
                style={{ fontFamily: "var(--twc-font-display)", color: "var(--twc-ink)" }}
                className="truncate text-[14px] font-bold tracking-[-0.01em]"
              >
                {title}
              </h3>
            )}
            {subtitle && (
              <p style={{ color: "var(--twc-ink-muted)" }} className="mt-0.5 text-[12px]">
                {subtitle}
              </p>
            )}
          </div>
          {headerRight && <div className="flex shrink-0 items-center gap-2">{headerRight}</div>}
        </div>
      )}
      <div className={bodyClassName}>{children}</div>
    </section>
  );
}

export function TwcTabs<T extends string>({
  items,
  value,
  onChange,
}: {
  items: { id: T; label: string; count?: number }[];
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div
      role="tablist"
      style={{
        backgroundColor: "var(--twc-surface-inset)",
        borderColor: "var(--twc-border)",
        borderRadius: "var(--twc-radius-sm)",
      }}
      className="flex flex-wrap items-center gap-1 border p-1"
    >
      {items.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            style={{
              backgroundColor: active ? "var(--twc-surface-elevated)" : "transparent",
              color: active ? "var(--twc-primary-ink)" : "var(--twc-ink-secondary)",
              borderColor: active ? "var(--twc-border-focus)" : "transparent",
              borderRadius: "var(--twc-radius-xs)",
            }}
            className="twc-live-motion twc-focus-ring inline-flex h-[26px] cursor-pointer items-center gap-1.5 border px-2.5 text-[12px] font-semibold whitespace-nowrap"
          >
            <span>{item.label}</span>
            {item.count !== undefined && (
              <span
                style={{
                  color: active ? "var(--twc-primary-ink)" : "var(--twc-ink-muted)",
                  fontFamily: "var(--twc-font-mono)",
                }}
                className="twc-tabular text-[11px]"
              >
                {item.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export function TwcMetricTile({
  label,
  value,
  sub,
  tone = "neutral",
}: {
  label: string;
  value: string;
  sub?: string;
  tone?: "neutral" | "primary" | "live" | "mod" | "hype";
}) {
  const color = {
    neutral: "var(--twc-ink)",
    primary: "var(--twc-primary-ink)",
    live: "var(--twc-live-ink)",
    mod: "var(--twc-mod-ink)",
    hype: "var(--twc-hype-ink)",
  }[tone];

  return (
    <div
      style={{
        backgroundColor: "var(--twc-surface-elevated)",
        borderColor: "var(--twc-border)",
        borderRadius: "var(--twc-radius-md)",
      }}
      className="min-w-0 border px-3 py-2.5"
    >
      <div
        style={{ color: "var(--twc-ink-muted)", fontFamily: "var(--twc-font-mono)" }}
        className="truncate text-[10px] font-semibold tracking-[0.06em] uppercase"
      >
        {label}
      </div>
      <div
        style={{ color, fontFamily: "var(--twc-font-mono)" }}
        className="twc-tabular mt-0.5 truncate text-[16px] font-bold"
      >
        {value}
      </div>
      {sub && (
        <div style={{ color: "var(--twc-ink-muted)" }} className="mt-0.5 truncate text-[11px]">
          {sub}
        </div>
      )}
    </div>
  );
}

export function TwcAlert({
  tone = "primary",
  title,
  children,
  action,
}: {
  tone?: "primary" | "mod" | "sub" | "live";
  title: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  const cfg = {
    primary: {
      bg: "var(--twc-primary-soft)",
      fg: "var(--twc-primary-ink)",
      border: "var(--twc-border-focus)",
      icon: Info,
    },
    mod: {
      bg: "var(--twc-mod-soft)",
      fg: "var(--twc-mod-ink)",
      border: "var(--twc-mod)",
      icon: CheckCircle2,
    },
    sub: {
      bg: "var(--twc-sub-soft)",
      fg: "var(--twc-sub-ink)",
      border: "var(--twc-warn)",
      icon: AlertTriangle,
    },
    live: {
      bg: "var(--twc-live-soft)",
      fg: "var(--twc-live-ink)",
      border: "var(--twc-border-danger)",
      icon: ShieldAlert,
    },
  }[tone];

  return (
    <div
      role={tone === "live" ? "alert" : "status"}
      style={{
        backgroundColor: cfg.bg,
        borderColor: cfg.border,
        borderRadius: "var(--twc-radius-md)",
      }}
      className="flex flex-wrap items-start justify-between gap-3 border px-3.5 py-2.5"
    >
      <div className="flex min-w-0 flex-1 items-start gap-2.5">
        <span style={{ color: cfg.fg }} className="mt-0.5">
          <TwcIcon icon={cfg.icon} size="md" />
        </span>
        <div className="min-w-0 flex-1">
          <div style={{ color: cfg.fg }} className="text-[13px] font-semibold">
            {title}
          </div>
          <div
            style={{ color: "var(--twc-ink-secondary)" }}
            className="mt-0.5 text-[12px] leading-relaxed"
          >
            {children}
          </div>
        </div>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function TwcInput({
  label,
  value,
  onChange,
  placeholder,
  helper,
  error,
  disabled = false,
  mono = false,
  secret = false,
  onClear,
}: {
  label?: string;
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
  helper?: string;
  error?: string;
  disabled?: boolean;
  mono?: boolean;
  secret?: boolean;
  onClear?: () => void;
}) {
  const [revealed, setRevealed] = React.useState(false);
  const inputId = React.useId();
  const errId = `${inputId}-err`;

  return (
    <div className="min-w-0 space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          style={{ color: "var(--twc-ink-secondary)" }}
          className="block text-[12px] font-semibold"
        >
          {label}
        </label>
      )}
      <div
        style={{
          backgroundColor: "var(--twc-surface-inset)",
          borderColor: error ? "var(--twc-live)" : "var(--twc-border)",
          borderRadius: "var(--twc-radius-sm)",
          height: "var(--twc-control-h)",
        }}
        className={`twc-input-shell flex items-center gap-2 border px-2.5 ${
          error ? "twc-input-error" : ""
        } ${disabled ? "cursor-not-allowed opacity-45" : ""}`}
      >
        <input
          id={inputId}
          type={secret && !revealed ? "password" : "text"}
          value={value}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errId : undefined}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          style={{
            color: "var(--twc-ink)",
            fontFamily: mono ? "var(--twc-font-mono)" : "var(--twc-font-sans)",
          }}
          className="min-w-0 flex-1 bg-transparent text-[12px] outline-none placeholder:opacity-65"
        />
        {secret && (
          <button
            type="button"
            onClick={() => setRevealed((v) => !v)}
            aria-label={revealed ? "Hide secret" : "Reveal secret"}
            style={{ color: "var(--twc-ink-muted)" }}
            className="twc-focus-ring cursor-pointer rounded-[3px] p-0.5"
          >
            <TwcIcon icon={revealed ? EyeOff : Eye} size="sm" />
          </button>
        )}
        {onClear && value.length > 0 && !disabled && (
          <button
            type="button"
            onClick={onClear}
            aria-label="Clear input"
            style={{ color: "var(--twc-ink-muted)" }}
            className="twc-focus-ring cursor-pointer rounded-[3px] p-0.5"
          >
            <TwcIcon icon={X} size="sm" />
          </button>
        )}
      </div>
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--twc-live-ink)" }}
          className="text-[12px] font-medium"
        >
          {error}
        </p>
      ) : helper ? (
        <p style={{ color: "var(--twc-ink-muted)" }} className="text-[11px]">
          {helper}
        </p>
      ) : null}
    </div>
  );
}

export function TwcSwitch({
  label,
  description,
  checked,
  onChange,
  disabled = false,
}: {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (next: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-3 py-1">
      <div className="min-w-0 flex-1">
        <div style={{ color: "var(--twc-ink)" }} className="text-[13px] font-semibold">
          {label}
        </div>
        {description && (
          <p style={{ color: "var(--twc-ink-muted)" }} className="mt-0.5 text-[12px] leading-snug">
            {description}
          </p>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--twc-primary)" : "var(--twc-surface-elevated)",
          borderColor: checked ? "var(--twc-primary)" : "var(--twc-border-strong)",
          borderRadius: "var(--twc-radius-pill)",
        }}
        className={`twc-live-motion twc-focus-ring relative mt-0.5 inline-flex h-[20px] w-[38px] shrink-0 items-center border p-0.5 ${
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        }`}
      >
        <span
          style={{
            backgroundColor: checked ? "var(--twc-ink-on-primary)" : "var(--twc-ink)",
            transform: checked ? "translateX(16px)" : "translateX(0)",
          }}
          className="twc-live-motion h-3.5 w-3.5 rounded-full"
        />
      </button>
    </div>
  );
}

export function TwcSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--twc-radius-xs)" }}
      className={`twc-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export function TwcTopBar({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  return (
    <header
      style={{
        backgroundColor: "var(--twc-surface)",
        borderColor: "var(--twc-border)",
        borderRadius: "var(--twc-radius-md)",
      }}
      className="flex flex-wrap items-center justify-between gap-2.5 border px-3.5 py-2.5"
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <PulseCastMark className="h-6 w-6" />
        <div className="min-w-0">
          <div
            style={{ fontFamily: "var(--twc-font-display)", color: "var(--twc-ink)" }}
            className="truncate text-[14px] font-extrabold tracking-[-0.02em]"
          >
            {isZh ? "PulseCast Live · 脉冲直播" : "PulseCast Live"}
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2.5">
        <TwcLiveBadge viewers="18.4K" />
        <TwcTag tone="hype">1.4s Low Latency</TwcTag>
      </div>
    </header>
  );
}

export default function TwitchLivePrimitives({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [tab, setTab] = React.useState<"controls" | "roles" | "ingest">("controls");
  const [subLoading, setSubLoading] = React.useState(false);
  const [subscribed, setSubscribed] = React.useState(false);
  const [chatMsg, setChatMsg] = React.useState("Clean phase-2 parry!!");
  const [rtmpVal, setRtmpVal] = React.useState("http://insecure-ingest");
  const [slowMode, setSlowMode] = React.useState(true);
  const [subOnly, setSubOnly] = React.useState(false);

  const handleSub = () => {
    setSubLoading(true);
    window.setTimeout(() => {
      setSubLoading(false);
      setSubscribed((s) => !s);
    }, 550);
  };

  const rtmpError =
    rtmpVal.trim().length > 0 && !/^rtmps?:\/\/.+/i.test(rtmpVal.trim())
      ? isZh
        ? "推流地址必须以 rtmp:// 或 rtmps:// 开头。"
        : "Ingest endpoint must start with rtmp:// or rtmps://."
      : undefined;

  return (
    <div
      style={{
        backgroundColor: "var(--twc-bg)",
        backgroundImage: "var(--twc-stage-glow)",
        color: "var(--twc-ink)",
        fontFamily: "var(--twc-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-4">
        <TwcTopBar locale={locale} />

        <TwcPanel
          accentTop
          title={
            isZh
              ? "PulseCast 原语实验室 · 直播与弹幕组件"
              : "PulseCast Primitives Lab · Broadcast & Chat"
          }
          subtitle={
            isZh
              ? "暗黑剧场分层、故障紫焦点、LIVE 红标、角色徽章、矢量舞台帧与行内表情。"
              : "Theatre obsidian layers, Glitch Purple focus, LIVE badges, chat roles, vector thumbnails, and inline emotes."
          }
          headerRight={
            <TwcTabs
              value={tab}
              onChange={setTab}
              items={[
                { id: "controls", label: isZh ? "按钮原语" : "Actions", count: 6 },
                { id: "roles", label: isZh ? "角色与表情" : "Roles", count: 6 },
                { id: "ingest", label: isZh ? "校验与开关" : "Forms", count: 4 },
              ]}
            />
          }
        >
          <div className="space-y-4">
            {/* Broadcast CTA Matrix */}
            <div className="space-y-2">
              <div
                style={{ color: "var(--twc-ink-muted)", fontFamily: "var(--twc-font-mono)" }}
                className="text-[11px] font-semibold tracking-[0.06em] uppercase"
              >
                {isZh
                  ? "直播间动作按钮矩阵 (28px / 32px / 38px)"
                  : "Broadcast Action Matrix (28px / 32px / 38px)"}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <TwcButton
                  variant="primary"
                  size="lg"
                  loading={subLoading}
                  leftIcon={<TwcIcon icon={Star} size="sm" />}
                  onClick={handleSub}
                >
                  {subscribed
                    ? isZh
                      ? "已订阅 Tier 1"
                      : "Subscribed Tier 1"
                    : isZh
                      ? "订阅频道"
                      : "Subscribe"}
                </TwcButton>
                <TwcButton variant="live" leftIcon={<TwcIcon icon={Radio} size="sm" />}>
                  {isZh ? "护盾模式" : "Shield Mode"}
                </TwcButton>
                <TwcButton variant="mod" leftIcon={<TwcIcon icon={Shield} size="sm" />}>
                  {isZh ? "通过审核" : "Approve Chat"}
                </TwcButton>
                <TwcButton variant="warn" leftIcon={<TwcIcon icon={Zap} size="sm" />}>
                  {isZh ? "插播 30s 广告" : "Run 30s Ad"}
                </TwcButton>
                <TwcButton variant="default" leftIcon={<TwcIcon icon={Heart} size="sm" />}>
                  {isZh ? "关注" : "Follow"}
                </TwcButton>
                <TwcButton variant="ghost" size="sm" disabled>
                  {isZh ? "连麦锁定" : "Guest Locked"}
                </TwcButton>
              </div>
            </div>

            {/* LIVE, Role Badges, Emotes & Stream Previews */}
            <div
              style={{ borderColor: "var(--twc-divider)" }}
              className="grid gap-4 border-t pt-4 md:grid-cols-2"
            >
              <div className="min-w-0 space-y-2.5">
                <div
                  style={{ color: "var(--twc-ink-muted)", fontFamily: "var(--twc-font-mono)" }}
                  className="text-[11px] font-semibold tracking-[0.06em] uppercase"
                >
                  {isZh ? "LIVE 红标、身份徽章与行内表情" : "LIVE Badge, Roles & Inline Emotes"}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <TwcLiveBadge viewers="18.4K" />
                  <TwcRoleBadge role="broadcaster" />
                  <TwcRoleBadge role="mod" />
                  <TwcRoleBadge role="vip" />
                  <TwcRoleBadge role="founder" />
                  <TwcRoleBadge role="sub" />
                  <TwcRoleBadge role="hype" />
                </div>
                <div
                  style={{
                    backgroundColor: "var(--twc-surface-inset)",
                    borderColor: "var(--twc-border)",
                    borderRadius: "var(--twc-radius-sm)",
                  }}
                  className="flex flex-wrap items-center gap-2 border px-3 py-2 text-[12px]"
                >
                  <TwcAvatar initials="KN" live size="sm" />
                  <span style={{ color: "var(--twc-ink-secondary)" }}>
                    {isZh ? "行内弹幕表情：" : "Chat Emotes:"}
                  </span>
                  <TwcEmote id="hype" />
                  <TwcEmote id="gg" />
                  <TwcEmote id="fire" />
                  <TwcEmote id="crown" />
                  <TwcEmote id="clutch" />
                </div>
              </div>

              <div className="grid min-w-0 grid-cols-2 gap-2.5">
                {(["speedrun", "esports"] as const).map((art) => (
                  <div
                    key={art}
                    style={{
                      borderColor: "var(--twc-border)",
                      borderRadius: "var(--twc-radius-md)",
                    }}
                    className="overflow-hidden border"
                  >
                    <div className="aspect-video w-full">
                      <TwcStreamArt artId={art} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form Validation & Mode Switches */}
            <div
              style={{ borderColor: "var(--twc-divider)" }}
              className="grid gap-4 border-t pt-4 md:grid-cols-2"
            >
              <div className="min-w-0 space-y-3">
                <TwcInput
                  label={isZh ? "实时弹幕输入框" : "Live Chat Composer Input"}
                  value={chatMsg}
                  onChange={setChatMsg}
                  onClear={() => setChatMsg("")}
                  placeholder={isZh ? "发送一条弹幕..." : "Send a chat message..."}
                />
                <TwcInput
                  label={isZh ? "RTMP 推流节点" : "RTMP Ingest URL"}
                  value={rtmpVal}
                  onChange={setRtmpVal}
                  mono
                  error={rtmpError}
                  helper={
                    isZh
                      ? "输入 rtmps://ingest.pulsecast.live/app 以完成校验。"
                      : "Enter rtmps://ingest.pulsecast.live/app to validate."
                  }
                />
              </div>

              <div className="min-w-0 space-y-2.5">
                <TwcSwitch
                  label={isZh ? "弹幕慢速模式 (10s 间隔)" : "Chat Slow Mode (10s Cooldown)"}
                  description={
                    isZh
                      ? "高频赛事阶段限制非房管用户发言频率。"
                      : "Throttle non-moderator chat velocity during tournament finals."
                  }
                  checked={slowMode}
                  onChange={setSlowMode}
                />
                <TwcSwitch
                  label={isZh ? "仅限订阅者发言" : "Subscribers-Only Chat"}
                  description={
                    isZh
                      ? "开启后仅 Tier 1–3 订阅者与 VIP/房管可发送弹幕。"
                      : "Limit chat participation to active subscribers, VIPs, and Mods."
                  }
                  checked={subOnly}
                  onChange={setSubOnly}
                />
                <div className="space-y-1.5 pt-1">
                  <div
                    style={{ color: "var(--twc-ink-muted)" }}
                    className="text-[11px] font-medium"
                  >
                    {isZh ? "频道缩略图骨架加载态" : "Live Thumbnail Loading Skeleton"}
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <TwcSkeleton className="h-6" />
                    <TwcSkeleton className="h-6" />
                    <TwcSkeleton className="h-6" />
                  </div>
                </div>
              </div>
            </div>

            <TwcAlert
              tone="primary"
              title={isZh ? "Hype Train 4 级冲刺进行中" : "Hype Train Level 4 Active"}
              action={
                <TwcButton
                  variant="primary"
                  size="sm"
                  leftIcon={<TwcIcon icon={Sparkles} size="xs" />}
                >
                  {isZh ? "赠予订阅" : "Gift Sub"}
                </TwcButton>
              }
            >
              {isZh
                ? "过去 5 分钟新增 42 份订阅与 12,800 脉冲点数，解锁限定社区徽章。"
                : "42 new subscriptions and 12,800 Cheer points in the last 5 minutes — community badge tier unlocked."}
            </TwcAlert>
          </div>
        </TwcPanel>

        <div
          style={{ color: "var(--twc-ink-muted)", fontFamily: "var(--twc-font-mono)" }}
          className="flex flex-wrap items-center justify-between gap-2 px-1 text-[11px]"
        >
          <span className="inline-flex items-center gap-1.5">
            <TwcIcon icon={Tv} size="xs" />
            <span>PulseCast Broadcast Engine v4.8</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <TwcIcon icon={MessageSquare} size="xs" />
            <span>{isZh ? "RTMPS · 低延迟引擎就绪" : "RTMPS · Low-Latency Engine Ready"}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
