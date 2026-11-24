import {
  AlertTriangle,
  BatteryCharging,
  CheckCircle2,
  Cpu,
  Download,
  Gamepad2,
  Gauge,
  HardDrive,
  Info,
  Play,
  RefreshCw,
  Search,
  ShieldAlert,
  SlidersHorizontal,
  Wifi,
  X,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room DeckCore OS handheld aperture emblem (zero Valve/Steam trademarks).
 */
export function DeckCoreMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect
        width="28"
        height="28"
        rx="7"
        fill="var(--stm-surface-elevated)"
        stroke="var(--stm-border-strong)"
        strokeWidth="1.2"
      />
      <circle
        cx="14"
        cy="14"
        r="7.5"
        stroke="var(--stm-brand-blue)"
        strokeWidth="2.1"
        strokeDasharray="28 19"
        strokeLinecap="round"
      />
      <circle cx="14" cy="14" r="3.4" fill="var(--stm-ink)" />
      <circle cx="14" cy="14" r="1.4" fill="var(--stm-brand-blue)" />
    </svg>
  );
}

export function StmIcon({
  icon: Icon,
  size = "md",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}) {
  const px = size === "xs" ? 12 : size === "sm" ? 14 : size === "lg" ? 20 : 16;
  const stroke = size === "xs" ? 1.9 : size === "sm" ? 1.8 : size === "lg" ? 1.65 : 1.75;
  return (
    <Icon size={px} strokeWidth={stroke} className={`shrink-0 ${className}`} aria-hidden="true" />
  );
}

export function StmSpinner({ size = 14 }: { size?: number }) {
  return (
    <span
      style={{
        width: size,
        height: size,
        borderColor: "currentColor",
        borderRightColor: "transparent",
      }}
      className="stm-spinner inline-block shrink-0 rounded-full border-[1.75px]"
      aria-hidden="true"
    />
  );
}

export type StmGameArtId =
  | "valkyrie"
  | "bastion"
  | "chrono"
  | "solaris"
  | "harbor"
  | "tundra"
  | "aether"
  | "kurogane";

/**
 * Bespoke clean-room vector game cover & hero artwork for DeckCore OS capsules.
 */
export function StmGameArt({
  artId,
  className = "h-full w-full",
}: {
  artId: StmGameArtId;
  className?: string;
}) {
  const uid = React.useId().replace(/:/g, "");

  switch (artId) {
    case "valkyrie":
      return (
        <svg
          viewBox="0 0 320 200"
          preserveAspectRatio="xMidYMid slice"
          className={`block ${className}`}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#071a33" />
              <stop offset="52%" stopColor="#0f3e6e" />
              <stop offset="100%" stopColor="#1993eb" />
            </linearGradient>
            <radialGradient id={`${uid}-sun`} cx="78%" cy="24%" r="42%">
              <stop offset="0%" stopColor="#7aeaf8" stopOpacity="0.68" />
              <stop offset="100%" stopColor="#1993eb" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="320" height="200" fill={`url(#${uid}-bg)`} />
          <rect width="320" height="200" fill={`url(#${uid}-sun)`} />
          <circle cx="248" cy="48" r="32" fill="#e0f7ff" opacity="0.14" />
          <circle cx="248" cy="48" r="19" fill="#99e9ff" opacity="0.24" />
          {/* Orbital canyon silhouettes */}
          <path
            d="M0 142 L58 106 L124 134 L196 90 L264 118 L320 82 L320 200 L0 200 Z"
            fill="#081320"
            opacity="0.72"
          />
          {/* Maglev speedtrack arcs */}
          <path
            d="M-16 174 Q146 84 336 124"
            stroke="#5ce1ff"
            strokeWidth="4"
            fill="none"
            opacity="0.9"
          />
          <path
            d="M-16 188 Q154 106 336 144"
            stroke="#ffffff"
            strokeWidth="1.8"
            fill="none"
            opacity="0.52"
          />
          <path
            d="M-10 156 Q130 68 330 98"
            stroke="#1a9fff"
            strokeWidth="1.5"
            strokeDasharray="10 8"
            fill="none"
            opacity="0.6"
          />
          {/* Sleek anti-grav interceptor */}
          <polygon points="78,126 178,86 244,104 146,140" fill="#0d1b2a" />
          <polygon points="108,116 176,91 214,100 148,123" fill="#38bdf8" />
          <polygon points="154,100 184,92 198,97 168,104" fill="#e0f2fe" />
          {/* Engine plume */}
          <path d="M78 126 L22 146 L86 134 Z" fill="#7aeaf8" opacity="0.85" />
        </svg>
      );

    case "bastion":
      return (
        <svg
          viewBox="0 0 320 200"
          preserveAspectRatio="xMidYMid slice"
          className={`block ${className}`}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor="#0f1e25" />
              <stop offset="55%" stopColor="#17383d" />
              <stop offset="100%" stopColor="#0b171c" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" fill={`url(#${uid}-bg)`} />
          <circle cx="160" cy="64" r="46" fill="#59bf40" opacity="0.12" />
          <circle cx="160" cy="64" r="24" fill="#d9f99d" opacity="0.22" />
          {/* Citadel gothic spires */}
          <path
            d="M34 200 L34 114 L56 82 L78 114 L78 200 Z M116 200 L116 80 L160 32 L204 80 L204 200 Z M242 200 L242 108 L266 76 L290 108 L290 200 Z"
            fill="#0b141a"
            opacity="0.92"
          />
          {/* Illuminated archways */}
          <path d="M146 154 V116 A14 14 0 0 1 174 116 V154 Z" fill="#86eba6" opacity="0.72" />
          <path d="M49 160 V132 A7 7 0 0 1 63 132 V160 Z" fill="#5eead4" opacity="0.45" />
          <path d="M259 160 V132 A7 7 0 0 1 273 132 V160 Z" fill="#5eead4" opacity="0.45" />
          {/* Mist bridge */}
          <rect x="0" y="162" width="320" height="38" fill="#071015" opacity="0.78" />
          <circle cx="94" cy="118" r="2.2" fill="#bbf7d0" />
          <circle cx="222" cy="96" r="2.5" fill="#bbf7d0" />
          <circle cx="128" cy="62" r="1.8" fill="#86eba6" />
        </svg>
      );

    case "chrono":
      return (
        <svg
          viewBox="0 0 320 200"
          preserveAspectRatio="xMidYMid slice"
          className={`block ${className}`}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#231910" />
              <stop offset="55%" stopColor="#4c3114" />
              <stop offset="100%" stopColor="#1e1c24" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" fill={`url(#${uid}-bg)`} />
          {/* Tactical hex-grid overlay */}
          <g stroke="#f5b700" strokeWidth="1" opacity="0.22" fill="none">
            <polygon points="56,36 78,24 100,36 100,60 78,72 56,60" />
            <polygon points="100,60 122,48 144,60 144,84 122,96 100,84" />
            <polygon points="210,30 232,18 254,30 254,54 232,66 210,54" />
            <polygon points="232,66 254,54 276,66 276,90 254,102 232,90" />
          </g>
          {/* Angular mecha chassis silhouette */}
          <polygon points="116,184 134,92 162,72 190,92 208,184" fill="#13151d" />
          <polygon points="90,118 134,88 138,132 102,146" fill="#272c3d" />
          <polygon points="234,118 190,88 186,132 222,146" fill="#272c3d" />
          <polygon points="146,82 178,82 172,96 152,96" fill="#f5b700" />
          <rect x="150" y="108" width="24" height="6" rx="2" fill="#fbd06b" />
          <line
            x1="20"
            y1="170"
            x2="300"
            y2="170"
            stroke="#f5b700"
            strokeWidth="1.5"
            opacity="0.4"
          />
        </svg>
      );

    case "solaris":
      return (
        <svg
          viewBox="0 0 320 200"
          preserveAspectRatio="xMidYMid slice"
          className={`block ${className}`}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#16142e" />
              <stop offset="56%" stopColor="#2a2352" />
              <stop offset="100%" stopColor="#111827" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" fill={`url(#${uid}-bg)`} />
          {/* Orbital ring & solar core */}
          <circle cx="176" cy="94" r="44" fill="#f59e0b" opacity="0.88" />
          <circle
            cx="176"
            cy="94"
            r="56"
            stroke="#fde68a"
            strokeWidth="1.2"
            fill="none"
            opacity="0.35"
          />
          <ellipse
            cx="176"
            cy="98"
            rx="124"
            ry="32"
            transform="rotate(-14 176 98)"
            stroke="#38bdf8"
            strokeWidth="4"
            fill="none"
            opacity="0.82"
          />
          <ellipse
            cx="176"
            cy="98"
            rx="102"
            ry="24"
            transform="rotate(-14 176 98)"
            stroke="#e0f2fe"
            strokeWidth="1.4"
            strokeDasharray="8 6"
            fill="none"
            opacity="0.65"
          />
          {/* Orbital dock truss */}
          <rect x="28" y="138" width="120" height="12" rx="3" fill="#0f172a" />
          <rect
            x="44"
            y="128"
            width="22"
            height="32"
            rx="2"
            fill="#1e293b"
            stroke="#38bdf8"
            strokeWidth="1.2"
          />
          <circle cx="96" cy="48" r="2" fill="#ffffff" opacity="0.8" />
          <circle cx="276" cy="36" r="2.2" fill="#fde68a" opacity="0.85" />
          <circle cx="52" cy="72" r="1.5" fill="#93c5fd" opacity="0.7" />
        </svg>
      );

    case "harbor":
      return (
        <svg
          viewBox="0 0 320 200"
          preserveAspectRatio="xMidYMid slice"
          className={`block ${className}`}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#121c2b" />
              <stop offset="55%" stopColor="#1f3247" />
              <stop offset="100%" stopColor="#0c131d" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" fill={`url(#${uid}-bg)`} />
          {/* Lighthouse beam */}
          <polygon points="88,62 320,18 320,96 88,74" fill="#fde68a" opacity="0.16" />
          {/* Lighthouse tower */}
          <polygon points="74,158 82,58 94,58 102,158" fill="#0d1520" />
          <rect x="81" y="54" width="14" height="12" fill="#f5b700" />
          {/* Harbor cranes */}
          <path d="M188 158 V94 L246 72 L246 158" stroke="#0d1520" strokeWidth="6" fill="none" />
          <rect x="0" y="152" width="320" height="48" fill="#091018" />
          {/* Water shimmer */}
          <line x1="66" y1="168" x2="112" y2="168" stroke="#f5b700" strokeWidth="2" opacity="0.6" />
          <line
            x1="74"
            y1="178"
            x2="104"
            y2="178"
            stroke="#f5b700"
            strokeWidth="1.5"
            opacity="0.4"
          />
          <line
            x1="196"
            y1="172"
            x2="258"
            y2="172"
            stroke="#38bdf8"
            strokeWidth="1.5"
            opacity="0.45"
          />
        </svg>
      );

    case "tundra":
      return (
        <svg
          viewBox="0 0 320 200"
          preserveAspectRatio="xMidYMid slice"
          className={`block ${className}`}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1c1424" />
              <stop offset="50%" stopColor="#35192b" />
              <stop offset="100%" stopColor="#111622" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" fill={`url(#${uid}-bg)`} />
          {/* Aurora & radar sweeps */}
          <path
            d="M0 78 Q96 22 192 66 T320 40"
            stroke="#fb7185"
            strokeWidth="10"
            fill="none"
            opacity="0.22"
          />
          <path
            d="M0 96 Q104 44 210 82 T320 56"
            stroke="#38bdf8"
            strokeWidth="5"
            fill="none"
            opacity="0.26"
          />
          {/* Polar ridge & radar dome */}
          <path d="M0 162 L76 112 L152 146 L236 96 L320 144 L320 200 L0 200 Z" fill="#0d111a" />
          <circle cx="164" cy="126" r="24" fill="#1e293b" stroke="#fb7185" strokeWidth="2" />
          <circle cx="164" cy="126" r="10" fill="#cf3641" opacity="0.82" />
        </svg>
      );

    case "aether":
      return (
        <svg
          viewBox="0 0 320 200"
          preserveAspectRatio="xMidYMid slice"
          className={`block ${className}`}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0f2942" />
              <stop offset="55%" stopColor="#1b5978" />
              <stop offset="100%" stopColor="#26a0a8" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" fill={`url(#${uid}-bg)`} />
          {/* Floating archipelago */}
          <polygon points="46,120 124,120 96,162 66,154" fill="#0e2234" />
          <polygon points="194,94 282,94 252,148 214,138" fill="#0e2234" />
          <rect x="228" y="54" width="16" height="40" fill="#173852" />
          <polygon points="222,54 236,30 250,54" fill="#7aeaf8" opacity="0.75" />
          {/* Cloud bank & airship */}
          <ellipse cx="154" cy="70" rx="28" ry="11" fill="#e0f7ff" opacity="0.86" />
          <rect x="144" y="81" width="20" height="6" rx="2" fill="#0e141b" />
          <path
            d="M0 176 Q76 154 160 174 T320 166 L320 200 L0 200 Z"
            fill="#e0f7ff"
            opacity="0.22"
          />
        </svg>
      );

    case "kurogane":
      return (
        <svg
          viewBox="0 0 320 200"
          preserveAspectRatio="xMidYMid slice"
          className={`block ${className}`}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1c0f15" />
              <stop offset="55%" stopColor="#431521" />
              <stop offset="100%" stopColor="#12141c" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" fill={`url(#${uid}-bg)`} />
          <circle cx="160" cy="96" r="48" fill="#e11d48" opacity="0.78" />
          {/* Torii silhouette */}
          <rect x="92" y="72" width="136" height="10" rx="2" fill="#0d0e14" />
          <rect x="106" y="92" width="108" height="7" fill="#0d0e14" />
          <rect x="118" y="82" width="12" height="102" fill="#0d0e14" />
          <rect x="190" y="82" width="12" height="102" fill="#0d0e14" />
          {/* Diagonal blade slash */}
          <line
            x1="56"
            y1="166"
            x2="268"
            y2="34"
            stroke="#ffe4e6"
            strokeWidth="2.4"
            opacity="0.82"
          />
        </svg>
      );
  }
}

export type StmButtonVariant = "default" | "primary" | "verified" | "playable" | "danger" | "ghost";

export function StmButton({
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
  variant?: StmButtonVariant;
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
    StmButtonVariant,
    { bg: string; hoverBg: string; fg: string; border: string }
  > = {
    default: {
      bg: "var(--stm-surface-elevated)",
      hoverBg: "var(--stm-surface-hover)",
      fg: "var(--stm-ink)",
      border: "var(--stm-border-strong)",
    },
    primary: {
      bg: "var(--stm-primary)",
      hoverBg: "var(--stm-primary-hover)",
      fg: "var(--stm-ink-on-primary)",
      border: "transparent",
    },
    verified: {
      bg: "var(--stm-verified)",
      hoverBg: "var(--stm-verified-hover)",
      fg: "var(--stm-ink-on-verified)",
      border: "transparent",
    },
    playable: {
      bg: "var(--stm-playable)",
      hoverBg: "var(--stm-playable-hover)",
      fg: "var(--stm-ink-on-playable)",
      border: "transparent",
    },
    danger: {
      bg: "var(--stm-danger)",
      hoverBg: "var(--stm-danger-hover)",
      fg: "var(--stm-ink-on-danger)",
      border: "transparent",
    },
    ghost: {
      bg: "transparent",
      hoverBg: "var(--stm-surface-elevated)",
      fg: "var(--stm-ink-secondary)",
      border: "transparent",
    },
  };

  const p = palette[variant];
  const heightVar =
    size === "sm"
      ? "var(--stm-control-h-sm)"
      : size === "lg"
        ? "var(--stm-control-h-lg)"
        : "var(--stm-control-h)";
  const padClass =
    size === "sm"
      ? "px-2.5 text-[12px]"
      : size === "lg"
        ? "px-4 text-[14px]"
        : "px-3.5 text-[13px]";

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
        borderRadius: "var(--stm-radius-sm)",
        fontFamily: "var(--stm-font-sans)",
      }}
      className={`stm-deck-motion stm-focus-ring inline-flex shrink-0 items-center justify-center gap-1.5 border font-semibold whitespace-nowrap active:scale-[0.99] ${padClass} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
      } ${className}`}
    >
      {loading ? <StmSpinner size={size === "sm" ? 12 : 14} /> : leftIcon}
      <span>{children}</span>
    </button>
  );
}

export type StmCompatStatus = "verified" | "playable" | "unsupported";

/**
 * SteamOS circular Deck Verified / Playable / Unsupported icon badge for capsule overlays.
 */
export function StmCompatDisc({
  status,
  size = "md",
}: {
  status: StmCompatStatus;
  size?: "sm" | "md";
}) {
  const dim = size === "sm" ? "h-5 w-5" : "h-6 w-6";
  if (status === "verified") {
    return (
      <span
        style={{ backgroundColor: "var(--stm-verified-disc)", color: "var(--stm-ink-on-primary)" }}
        className={`inline-flex shrink-0 items-center justify-center rounded-full shadow-sm ${dim}`}
        aria-label="Deck Verified"
      >
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
          <path
            d="M3.5 8.2L6.6 11.2L12.5 5"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    );
  }
  if (status === "playable") {
    return (
      <span
        style={{
          backgroundColor: "var(--stm-playable-disc)",
          color: "var(--stm-ink-on-playable)",
        }}
        className={`inline-flex shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-black shadow-sm ${dim}`}
        aria-label="Deck Playable"
      >
        i
      </span>
    );
  }
  return (
    <span
      style={{ backgroundColor: "var(--stm-danger)", color: "var(--stm-ink-on-danger)" }}
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-black shadow-sm ${dim}`}
      aria-label="Unsupported"
    >
      ✕
    </span>
  );
}

export function StmCompatBadge({
  status,
  locale = "zh",
  compact = false,
}: {
  status: StmCompatStatus;
  locale?: "zh" | "en";
  compact?: boolean;
}) {
  const isZh = locale === "zh";
  const cfg = {
    verified: {
      bg: "var(--stm-verified-soft)",
      fg: "var(--stm-verified-ink)",
      icon: CheckCircle2,
      label: isZh ? "已认证" : "Verified",
    },
    playable: {
      bg: "var(--stm-playable-soft)",
      fg: "var(--stm-playable-ink)",
      icon: Info,
      label: isZh ? "可游玩" : "Playable",
    },
    unsupported: {
      bg: "var(--stm-danger-soft)",
      fg: "var(--stm-danger-ink)",
      icon: AlertTriangle,
      label: isZh ? "不支持" : "Unsupported",
    },
  }[status];

  return (
    <span
      style={{
        backgroundColor: cfg.bg,
        color: cfg.fg,
        borderRadius: "var(--stm-radius-xs)",
        fontFamily: "var(--stm-font-mono)",
      }}
      className={`inline-flex shrink-0 items-center gap-1 font-semibold whitespace-nowrap ${
        compact ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-0.5 text-[11px]"
      }`}
    >
      <StmIcon icon={cfg.icon} size="xs" />
      <span>{cfg.label}</span>
    </span>
  );
}

export type StmTagTone = "neutral" | "primary" | "verified" | "playable" | "danger" | "telemetry";

export function StmTag({
  tone = "neutral",
  dot = false,
  active = false,
  onClick,
  children,
}: {
  tone?: StmTagTone;
  dot?: boolean;
  active?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  const styles: Record<StmTagTone, { bg: string; fg: string; border: string }> = {
    neutral: {
      bg: "var(--stm-surface-elevated)",
      fg: "var(--stm-ink-secondary)",
      border: "var(--stm-border)",
    },
    primary: {
      bg: "var(--stm-primary-soft)",
      fg: "var(--stm-primary-ink)",
      border: "transparent",
    },
    verified: {
      bg: "var(--stm-verified-soft)",
      fg: "var(--stm-verified-ink)",
      border: "transparent",
    },
    playable: {
      bg: "var(--stm-playable-soft)",
      fg: "var(--stm-playable-ink)",
      border: "transparent",
    },
    danger: {
      bg: "var(--stm-danger-soft)",
      fg: "var(--stm-danger-ink)",
      border: "transparent",
    },
    telemetry: {
      bg: "var(--stm-telemetry-soft)",
      fg: "var(--stm-telemetry-ink)",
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
          backgroundColor: active ? "var(--stm-primary-soft)" : s.bg,
          color: active ? "var(--stm-primary-ink)" : s.fg,
          borderColor: active ? "var(--stm-border-focus)" : s.border,
          borderRadius: "var(--stm-radius-xs)",
          fontFamily: "var(--stm-font-mono)",
        }}
        className="stm-deck-motion stm-focus-ring stm-tabular inline-flex h-[26px] cursor-pointer items-center gap-1.5 border px-2 text-[11px] font-semibold whitespace-nowrap"
      >
        {dot && (
          <span
            style={{ backgroundColor: "currentColor" }}
            className="stm-hud-pulse h-1.5 w-1.5 rounded-full"
          />
        )}
        <span>{children}</span>
      </button>
    );
  }

  return (
    <span
      style={{
        backgroundColor: s.bg,
        color: s.fg,
        borderColor: s.border,
        borderRadius: "var(--stm-radius-xs)",
        fontFamily: "var(--stm-font-mono)",
      }}
      className="stm-tabular inline-flex items-center gap-1.5 border px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap"
    >
      {dot && (
        <span
          style={{ backgroundColor: "currentColor" }}
          className="stm-hud-pulse h-1.5 w-1.5 rounded-full"
        />
      )}
      <span>{children}</span>
    </span>
  );
}

export type StmGlyphKey =
  | "A"
  | "B"
  | "X"
  | "Y"
  | "LB"
  | "RB"
  | "L1"
  | "R1"
  | "MENU"
  | "STEAM"
  | "QAM";

export function StmGlyph({ button }: { button: StmGlyphKey }) {
  const isFace = button === "A" || button === "B" || button === "X" || button === "Y";
  const colorMap: Record<StmGlyphKey, { bg: string; fg: string; border: string; label: string }> = {
    A: {
      bg: "var(--stm-verified)",
      fg: "var(--stm-ink-on-verified)",
      border: "transparent",
      label: "A",
    },
    B: {
      bg: "var(--stm-danger)",
      fg: "var(--stm-ink-on-danger)",
      border: "transparent",
      label: "B",
    },
    X: {
      bg: "var(--stm-primary)",
      fg: "var(--stm-ink-on-primary)",
      border: "transparent",
      label: "X",
    },
    Y: {
      bg: "var(--stm-playable)",
      fg: "var(--stm-ink-on-playable)",
      border: "transparent",
      label: "Y",
    },
    LB: {
      bg: "var(--stm-surface-elevated)",
      fg: "var(--stm-ink)",
      border: "var(--stm-border-strong)",
      label: "LB",
    },
    RB: {
      bg: "var(--stm-surface-elevated)",
      fg: "var(--stm-ink)",
      border: "var(--stm-border-strong)",
      label: "RB",
    },
    L1: {
      bg: "var(--stm-surface-elevated)",
      fg: "var(--stm-ink)",
      border: "var(--stm-border-strong)",
      label: "L1",
    },
    R1: {
      bg: "var(--stm-surface-elevated)",
      fg: "var(--stm-ink)",
      border: "var(--stm-border-strong)",
      label: "R1",
    },
    MENU: {
      bg: "var(--stm-surface-elevated)",
      fg: "var(--stm-ink)",
      border: "var(--stm-border-strong)",
      label: "≡",
    },
    STEAM: {
      bg: "var(--stm-surface-elevated)",
      fg: "var(--stm-ink)",
      border: "var(--stm-border-strong)",
      label: "DECK",
    },
    QAM: {
      bg: "var(--stm-surface-elevated)",
      fg: "var(--stm-ink)",
      border: "var(--stm-border-strong)",
      label: "•••",
    },
  };
  const c = colorMap[button];

  return (
    <span
      style={{
        backgroundColor: c.bg,
        color: c.fg,
        borderColor: c.border,
        borderRadius: isFace ? "var(--stm-radius-pill)" : "var(--stm-radius-xs)",
        fontFamily: "var(--stm-font-mono)",
      }}
      className={`inline-flex shrink-0 items-center justify-center border text-[10px] leading-none font-bold ${
        isFace ? "h-5 w-5" : "h-5 px-1.5"
      }`}
    >
      {c.label}
    </span>
  );
}

export function StmGlyphBar({
  prompts,
  rightMeta,
}: {
  prompts: { button: StmGlyphKey; label: string; onClick?: () => void }[];
  rightMeta?: React.ReactNode;
}) {
  return (
    <footer
      style={{
        backgroundColor: "var(--stm-header-bg)",
        borderColor: "var(--stm-border)",
        borderRadius: "var(--stm-radius-md)",
      }}
      className="flex flex-wrap items-center justify-between gap-2.5 border px-3.5 py-2.5"
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        {prompts.map((item) =>
          item.onClick ? (
            <button
              key={`${item.button}-${item.label}`}
              type="button"
              onClick={item.onClick}
              style={{ color: "var(--stm-ink-secondary)" }}
              className="stm-focus-ring stm-deck-motion inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] px-1 py-0.5 text-[12px] font-medium hover:opacity-90"
            >
              <StmGlyph button={item.button} />
              <span>{item.label}</span>
            </button>
          ) : (
            <span
              key={`${item.button}-${item.label}`}
              style={{ color: "var(--stm-ink-secondary)" }}
              className="inline-flex items-center gap-1.5 text-[12px] font-medium"
            >
              <StmGlyph button={item.button} />
              <span>{item.label}</span>
            </span>
          )
        )}
      </div>
      {rightMeta && (
        <div
          style={{ color: "var(--stm-ink-muted)", fontFamily: "var(--stm-font-mono)" }}
          className="stm-tabular flex items-center gap-2 text-[11px]"
        >
          {rightMeta}
        </div>
      )}
    </footer>
  );
}

export function StmPanel({
  title,
  subtitle,
  headerRight,
  hud = false,
  accentTop = false,
  className = "",
  bodyClassName = "p-4",
  children,
}: {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  headerRight?: React.ReactNode;
  hud?: boolean;
  accentTop?: boolean;
  className?: string;
  bodyClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      style={{
        backgroundColor: hud ? "var(--stm-surface-hud)" : "var(--stm-surface)",
        borderColor: "var(--stm-border)",
        borderRadius: "var(--stm-radius-lg)",
        boxShadow: hud ? "var(--stm-shadow-hud)" : "var(--stm-shadow-card)",
      }}
      className={`min-w-0 overflow-hidden border ${className}`}
    >
      {accentTop && (
        <div style={{ backgroundColor: "var(--stm-brand-blue)" }} className="h-[2px] w-full" />
      )}
      {(title || headerRight) && (
        <div
          style={{ borderColor: "var(--stm-divider)" }}
          className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3"
        >
          <div className="min-w-0">
            {title && (
              <h3
                style={{ fontFamily: "var(--stm-font-display)", color: "var(--stm-ink)" }}
                className="truncate text-[15px] font-bold tracking-[0.01em]"
              >
                {title}
              </h3>
            )}
            {subtitle && (
              <p style={{ color: "var(--stm-ink-muted)" }} className="mt-0.5 text-[12px]">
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

export function StmShoulderTabs<T extends string>({
  items,
  value,
  onChange,
  showShoulders = true,
  shoulderStyle = "LB",
}: {
  items: { id: T; label: string; count?: number }[];
  value: T;
  onChange: (next: T) => void;
  showShoulders?: boolean;
  shoulderStyle?: "LB" | "L1";
}) {
  const currentIdx = items.findIndex((item) => item.id === value);
  const step = (delta: number) => {
    if (items.length === 0) return;
    const nextIdx = (currentIdx + delta + items.length) % items.length;
    onChange(items[nextIdx].id);
  };

  return (
    <div className="flex flex-wrap items-center gap-1.5" role="tablist">
      {showShoulders && (
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous tab"
          className="stm-focus-ring cursor-pointer rounded-[4px]"
        >
          <StmGlyph button={shoulderStyle === "L1" ? "L1" : "LB"} />
        </button>
      )}
      <div
        style={{
          backgroundColor: "var(--stm-surface-inset)",
          borderColor: "var(--stm-border)",
          borderRadius: "var(--stm-radius-sm)",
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
                backgroundColor: active ? "var(--stm-surface-elevated)" : "transparent",
                color: active ? "var(--stm-primary-ink)" : "var(--stm-ink-secondary)",
                borderColor: active ? "var(--stm-border-focus)" : "transparent",
                borderRadius: "var(--stm-radius-xs)",
              }}
              className="stm-deck-motion stm-focus-ring inline-flex h-[28px] cursor-pointer items-center gap-1.5 border px-2.5 text-[12px] font-semibold whitespace-nowrap"
            >
              <span>{item.label}</span>
              {item.count !== undefined && (
                <span
                  style={{
                    color: active ? "var(--stm-primary-ink)" : "var(--stm-ink-muted)",
                    fontFamily: "var(--stm-font-mono)",
                  }}
                  className="stm-tabular text-[11px]"
                >
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
      {showShoulders && (
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next tab"
          className="stm-focus-ring cursor-pointer rounded-[4px]"
        >
          <StmGlyph button={shoulderStyle === "L1" ? "R1" : "RB"} />
        </button>
      )}
    </div>
  );
}

export function StmTelemetryStat({
  label,
  value,
  unit,
  tone = "neutral",
}: {
  label: string;
  value: string;
  unit?: string;
  tone?: "neutral" | "primary" | "verified" | "playable" | "telemetry";
}) {
  const accent = {
    neutral: "var(--stm-ink)",
    primary: "var(--stm-primary-ink)",
    verified: "var(--stm-verified-ink)",
    playable: "var(--stm-playable-ink)",
    telemetry: "var(--stm-telemetry-ink)",
  }[tone];

  return (
    <div
      style={{
        backgroundColor: "var(--stm-surface-inset)",
        borderColor: "var(--stm-border)",
        borderRadius: "var(--stm-radius-sm)",
      }}
      className="min-w-0 border px-3 py-2"
    >
      <div
        style={{ color: "var(--stm-ink-muted)", fontFamily: "var(--stm-font-mono)" }}
        className="truncate text-[10px] font-semibold tracking-[0.08em] uppercase"
      >
        {label}
      </div>
      <div
        style={{ color: accent, fontFamily: "var(--stm-font-mono)" }}
        className="stm-tabular mt-0.5 flex items-baseline gap-1 text-[16px] font-bold"
      >
        <span>{value}</span>
        {unit && (
          <span style={{ color: "var(--stm-ink-muted)" }} className="text-[11px] font-medium">
            {unit}
          </span>
        )}
      </div>
    </div>
  );
}

export function StmAlert({
  tone = "primary",
  title,
  children,
  action,
}: {
  tone?: "primary" | "verified" | "playable" | "danger";
  title: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  const cfg = {
    primary: {
      bg: "var(--stm-primary-soft)",
      fg: "var(--stm-primary-ink)",
      border: "var(--stm-border-focus)",
      icon: Info,
    },
    verified: {
      bg: "var(--stm-verified-soft)",
      fg: "var(--stm-verified-ink)",
      border: "var(--stm-verified)",
      icon: CheckCircle2,
    },
    playable: {
      bg: "var(--stm-playable-soft)",
      fg: "var(--stm-playable-ink)",
      border: "var(--stm-playable)",
      icon: AlertTriangle,
    },
    danger: {
      bg: "var(--stm-danger-soft)",
      fg: "var(--stm-danger-ink)",
      border: "var(--stm-border-danger)",
      icon: ShieldAlert,
    },
  }[tone];

  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      style={{
        backgroundColor: cfg.bg,
        borderColor: cfg.border,
        borderRadius: "var(--stm-radius-md)",
      }}
      className="flex flex-wrap items-start justify-between gap-3 border px-3.5 py-2.5"
    >
      <div className="flex min-w-0 flex-1 items-start gap-2.5">
        <span style={{ color: cfg.fg }} className="mt-0.5">
          <StmIcon icon={cfg.icon} size="md" />
        </span>
        <div className="min-w-0 flex-1">
          <div style={{ color: cfg.fg }} className="text-[13px] font-semibold">
            {title}
          </div>
          <div
            style={{ color: "var(--stm-ink-secondary)" }}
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

export function StmInput({
  label,
  value,
  onChange,
  placeholder,
  helper,
  error,
  disabled = false,
  mono = false,
  type = "text",
  leftIcon,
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
  type?: "text" | "password";
  leftIcon?: React.ReactNode;
  onClear?: () => void;
}) {
  const inputId = React.useId();
  const errId = `${inputId}-err`;

  return (
    <div className="min-w-0 space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          style={{ color: "var(--stm-ink-secondary)" }}
          className="block text-[12px] font-semibold"
        >
          {label}
        </label>
      )}
      <div
        style={{
          backgroundColor: "var(--stm-surface-inset)",
          borderColor: error ? "var(--stm-danger)" : "var(--stm-border)",
          borderRadius: "var(--stm-radius-sm)",
          height: "var(--stm-control-h)",
        }}
        className={`stm-input-shell flex items-center gap-2 border px-2.5 ${
          error ? "stm-input-error" : ""
        } ${disabled ? "cursor-not-allowed opacity-45" : ""}`}
      >
        {leftIcon && <span style={{ color: "var(--stm-ink-muted)" }}>{leftIcon}</span>}
        <input
          id={inputId}
          type={type}
          value={value}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errId : undefined}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          style={{
            color: "var(--stm-ink)",
            fontFamily: mono ? "var(--stm-font-mono)" : "var(--stm-font-sans)",
          }}
          className="min-w-0 flex-1 bg-transparent text-[13px] outline-none placeholder:opacity-65"
        />
        {onClear && value.length > 0 && !disabled && (
          <button
            type="button"
            onClick={onClear}
            aria-label="Clear input"
            style={{ color: "var(--stm-ink-muted)" }}
            className="stm-focus-ring cursor-pointer rounded-[3px] p-0.5"
          >
            <StmIcon icon={X} size="sm" />
          </button>
        )}
      </div>
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--stm-danger-ink)" }}
          className="text-[12px] font-medium"
        >
          {error}
        </p>
      ) : helper ? (
        <p style={{ color: "var(--stm-ink-muted)" }} className="text-[11px]">
          {helper}
        </p>
      ) : null}
    </div>
  );
}

export function StmSwitch({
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
        <div style={{ color: "var(--stm-ink)" }} className="text-[13px] font-semibold">
          {label}
        </div>
        {description && (
          <p style={{ color: "var(--stm-ink-muted)" }} className="mt-0.5 text-[12px] leading-snug">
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
          backgroundColor: checked ? "var(--stm-primary)" : "var(--stm-surface-elevated)",
          borderColor: checked ? "var(--stm-primary)" : "var(--stm-border-strong)",
          borderRadius: "var(--stm-radius-pill)",
        }}
        className={`stm-deck-motion stm-focus-ring relative mt-0.5 inline-flex h-[22px] w-[40px] shrink-0 items-center border p-0.5 ${
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        }`}
      >
        <span
          style={{
            backgroundColor: checked ? "var(--stm-ink-on-primary)" : "var(--stm-ink)",
            transform: checked ? "translateX(18px)" : "translateX(0)",
          }}
          className="stm-deck-motion h-4 w-4 rounded-full"
        />
      </button>
    </div>
  );
}

export function StmSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--stm-radius-xs)" }}
      className={`stm-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export function StmStatusBar({
  locale = "zh",
  searchValue,
  onSearchChange,
  onToggleQam,
  qamOpen = false,
  downloadsText,
}: {
  locale?: "zh" | "en";
  searchValue?: string;
  onSearchChange?: (next: string) => void;
  onToggleQam?: () => void;
  qamOpen?: boolean;
  downloadsText?: string;
}) {
  const isZh = locale === "zh";
  return (
    <nav
      aria-label={isZh ? "掌机系统顶栏" : "Handheld System Bar"}
      style={{
        backgroundColor: "var(--stm-header-bg)",
        borderColor: "var(--stm-border)",
        borderRadius: "var(--stm-radius-md)",
      }}
      className="flex flex-wrap items-center justify-between gap-2.5 border px-3.5 py-2"
    >
      <div className="flex min-w-0 flex-1 items-center gap-2.5">
        <DeckCoreMark className="h-5 w-5" />
        <span
          style={{ fontFamily: "var(--stm-font-display)", color: "var(--stm-ink)" }}
          className="shrink-0 text-[13px] font-bold tracking-[0.02em]"
        >
          DeckCore OS
        </span>
        {onSearchChange !== undefined ? (
          <div
            style={{
              backgroundColor: "var(--stm-surface-inset)",
              borderColor: "var(--stm-border)",
              borderRadius: "var(--stm-radius-pill)",
            }}
            className="stm-input-shell flex h-[28px] w-full max-w-[240px] items-center gap-1.5 border px-2.5"
          >
            <span style={{ color: "var(--stm-ink-muted)" }}>
              <StmIcon icon={Search} size="xs" />
            </span>
            <input
              type="text"
              value={searchValue ?? ""}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={isZh ? "搜索游戏、好友或设置..." : "Search games, friends..."}
              style={{ color: "var(--stm-ink)" }}
              className="min-w-0 flex-1 bg-transparent text-[11.5px] outline-none placeholder:opacity-65"
            />
          </div>
        ) : (
          <span
            style={{
              backgroundColor: "var(--stm-surface-inset)",
              borderColor: "var(--stm-border)",
              color: "var(--stm-ink-muted)",
              borderRadius: "var(--stm-radius-pill)",
            }}
            className="hidden items-center gap-1.5 border px-2.5 py-0.5 text-[11px] sm:inline-flex"
          >
            <StmIcon icon={Search} size="xs" />
            <span>{isZh ? "搜索游戏与商店" : "Search Library & Store"}</span>
          </span>
        )}
      </div>

      <div
        style={{ color: "var(--stm-ink-secondary)", fontFamily: "var(--stm-font-mono)" }}
        className="stm-tabular flex flex-wrap items-center gap-2.5 text-[11px] font-medium"
      >
        <span
          style={{ color: "var(--stm-primary-ink)" }}
          className="hidden items-center gap-1 md:inline-flex"
        >
          <StmIcon icon={Download} size="xs" />
          <span>{downloadsText ?? (isZh ? "14.2 MB/s" : "14.2 MB/s")}</span>
        </span>
        <span className="inline-flex items-center gap-1">
          <StmIcon icon={Wifi} size="xs" />
          <span>Wi-Fi 6E</span>
        </span>
        <span
          className="inline-flex items-center gap-1"
          style={{ color: "var(--stm-verified-ink)" }}
        >
          <StmIcon icon={BatteryCharging} size="xs" />
          <span>78%</span>
        </span>
        <span style={{ color: "var(--stm-ink)" }}>21:14</span>
        {onToggleQam && (
          <button
            type="button"
            onClick={onToggleQam}
            aria-expanded={qamOpen}
            style={{
              backgroundColor: qamOpen ? "var(--stm-primary)" : "var(--stm-surface-elevated)",
              color: qamOpen ? "var(--stm-ink-on-primary)" : "var(--stm-ink)",
              borderColor: qamOpen ? "transparent" : "var(--stm-border-strong)",
              borderRadius: "var(--stm-radius-xs)",
            }}
            className="stm-deck-motion stm-focus-ring inline-flex h-[24px] cursor-pointer items-center gap-1 border px-2 text-[10.5px] font-bold"
          >
            <span>•••</span>
            <span className="hidden sm:inline">{isZh ? "快捷菜单" : "Quick"}</span>
          </button>
        )}
      </div>
    </nav>
  );
}

export default function SteamDeckPrimitives({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [shelfTab, setShelfTab] = React.useState<"recent" | "verified" | "hud">("recent");
  const [loadingPlay, setLoadingPlay] = React.useState(false);
  const [searchVal, setSearchVal] = React.useState("Valkyrie");
  const [pinVal, setPinVal] = React.useState("12");
  const [perGameProfile, setPerGameProfile] = React.useState(true);
  const [allowTearing, setAllowTearing] = React.useState(false);
  const [lastAction, setLastAction] = React.useState<string | null>(null);

  const triggerLaunch = () => {
    setLoadingPlay(true);
    setLastAction(
      isZh ? "正在校验着色器缓存与 Proton 9.0..." : "Verifying shader cache & Proton 9.0..."
    );
    window.setTimeout(() => {
      setLoadingPlay(false);
      setLastAction(
        isZh
          ? "已就绪：90 FPS · 11W TDP OLED 配置档已激活"
          : "Ready: 90 FPS · 11W TDP OLED profile active"
      );
    }, 650);
  };

  const pinError =
    pinVal.length > 0 && !/^\d{4}$/.test(pinVal)
      ? isZh
        ? "家庭监护 PIN 必须为 4 位纯数字。"
        : "Family View PIN must be exactly 4 numeric digits."
      : undefined;

  const sampleCapsules: { id: StmGameArtId; title: string; status: StmCompatStatus }[] = [
    { id: "valkyrie", title: "Valkyrie Drift EX", status: "verified" },
    { id: "bastion", title: "Hollow Bastion IX", status: "verified" },
    { id: "chrono", title: "Chrono Forge Tactics", status: "playable" },
    { id: "kurogane", title: "Kurogane Blade Zero", status: "verified" },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--stm-bg)",
        backgroundImage: "var(--stm-hero-glow)",
        color: "var(--stm-ink)",
        fontFamily: "var(--stm-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-4">
        <StmStatusBar locale={locale} />

        {/* Header Showcase */}
        <StmPanel
          accentTop
          title={
            isZh
              ? "DeckCore OS 原语实验室 · 手柄与胶囊组件"
              : "DeckCore OS Primitives Lab · Handheld & Capsules"
          }
          subtitle={
            isZh
              ? "深邃岩蓝掌机层级、电光蒸汽蓝焦点、矢量封面胶囊、兼容认证徽章与交互边界。"
              : "Deep slate handheld hierarchy, Electric Steam Blue focus, vector capsules, compatibility discs, and controls."
          }
          headerRight={
            <StmShoulderTabs
              shoulderStyle="L1"
              value={shelfTab}
              onChange={setShelfTab}
              items={[
                { id: "recent", label: isZh ? "核心按钮" : "Controls", count: 6 },
                { id: "verified", label: isZh ? "胶囊与认证" : "Capsules", count: 4 },
                { id: "hud", label: isZh ? "性能浮层" : "HUD", count: 3 },
              ]}
            />
          }
        >
          <div className="space-y-5">
            {/* Button Matrix */}
            <div className="space-y-2">
              <div
                style={{ color: "var(--stm-ink-muted)", fontFamily: "var(--stm-font-mono)" }}
                className="text-[11px] font-semibold tracking-[0.08em] uppercase"
              >
                {isZh
                  ? "手柄动作按钮矩阵 (28px / 36px / 42px)"
                  : "Handheld Action Button Matrix (28px / 36px / 42px)"}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <StmButton
                  variant="primary"
                  size="lg"
                  loading={loadingPlay}
                  leftIcon={<StmIcon icon={Play} size="sm" />}
                  onClick={triggerLaunch}
                >
                  {isZh ? "启动游戏" : "Play Title"}
                </StmButton>
                <StmButton variant="verified" leftIcon={<StmIcon icon={CheckCircle2} size="sm" />}>
                  {isZh ? "Deck 已认证" : "Great on Deck"}
                </StmButton>
                <StmButton
                  variant="playable"
                  leftIcon={<StmIcon icon={SlidersHorizontal} size="sm" />}
                >
                  {isZh ? "调整配置档" : "Tune Profile"}
                </StmButton>
                <StmButton variant="default" leftIcon={<StmIcon icon={HardDrive} size="sm" />}>
                  {isZh ? "移至 microSD" : "Move to SD"}
                </StmButton>
                <StmButton variant="danger" size="sm">
                  {isZh ? "卸载" : "Uninstall"}
                </StmButton>
                <StmButton variant="ghost" size="sm" disabled>
                  {isZh ? "云存档锁定" : "Cloud Locked"}
                </StmButton>
              </div>
              {lastAction && (
                <p
                  style={{ color: "var(--stm-primary-ink)", fontFamily: "var(--stm-font-mono)" }}
                  className="text-[12px]"
                >
                  {lastAction}
                </p>
              )}
            </div>

            {/* Bespoke Vector Capsule Samples */}
            <div style={{ borderColor: "var(--stm-divider)" }} className="space-y-2 border-t pt-4">
              <div
                style={{ color: "var(--stm-ink-muted)", fontFamily: "var(--stm-font-mono)" }}
                className="text-[11px] font-semibold tracking-[0.08em] uppercase"
              >
                {isZh ? "原创矢量游戏胶囊与兼容角标" : "Vector Game Capsules & Compatibility Discs"}
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {sampleCapsules.map((cap, idx) => (
                  <div
                    key={cap.id}
                    style={{
                      borderColor: idx === 0 ? "var(--stm-capsule-ring)" : "var(--stm-border)",
                      boxShadow: idx === 0 ? "var(--stm-shadow-capsule-focus)" : "none",
                      borderRadius: "var(--stm-radius-md)",
                    }}
                    className="relative overflow-hidden border"
                  >
                    <div className="aspect-[16/10] w-full">
                      <StmGameArt artId={cap.id} />
                    </div>
                    <div className="absolute right-2 bottom-2">
                      <StmCompatDisc status={cap.status} size="sm" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Compatibility Badges & Telemetry Tags */}
            <div
              style={{ borderColor: "var(--stm-divider)" }}
              className="grid gap-3 border-t pt-4 md:grid-cols-2"
            >
              <div className="min-w-0 space-y-2">
                <div
                  style={{ color: "var(--stm-ink-muted)", fontFamily: "var(--stm-font-mono)" }}
                  className="text-[11px] font-semibold tracking-[0.08em] uppercase"
                >
                  {isZh ? "三维兼容认证徽章与遥测标签" : "Compatibility Pills & Telemetry Tags"}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <StmCompatBadge status="verified" locale={locale} />
                  <StmCompatBadge status="playable" locale={locale} />
                  <StmCompatBadge status="unsupported" locale={locale} />
                  <StmTag tone="primary" dot>
                    Proton 9.0-4
                  </StmTag>
                  <StmTag tone="telemetry">FSR 2.2 · 800p</StmTag>
                </div>
              </div>

              <div className="grid min-w-0 grid-cols-2 gap-2 sm:grid-cols-3">
                <StmTelemetryStat label="FPS" value="90" unit="Hz" tone="verified" />
                <StmTelemetryStat label="TDP" value="11.0" unit="W" tone="primary" />
                <StmTelemetryStat label="FRAME" value="11.1" unit="ms" tone="telemetry" />
              </div>
            </div>

            {/* Form Validation & Switches */}
            <div
              style={{ borderColor: "var(--stm-divider)" }}
              className="grid gap-4 border-t pt-4 md:grid-cols-2"
            >
              <div className="min-w-0 space-y-3">
                <StmInput
                  label={isZh ? "游戏库快速筛选" : "Quick Library Filter"}
                  value={searchVal}
                  onChange={setSearchVal}
                  onClear={() => setSearchVal("")}
                  leftIcon={<StmIcon icon={Search} size="sm" />}
                  placeholder={
                    isZh ? "搜索游戏名或 Proton 版本..." : "Filter title or Proton runtime..."
                  }
                />
                <StmInput
                  label={isZh ? "家庭监护 4 位锁定 PIN" : "Family View 4-Digit PIN"}
                  value={pinVal}
                  onChange={setPinVal}
                  mono
                  error={pinError}
                  helper={
                    isZh
                      ? "输入 4 位数字（如 4820）即可生效。"
                      : "Enter 4 numeric digits (e.g., 4820)."
                  }
                />
              </div>

              <div className="min-w-0 space-y-3">
                <StmSwitch
                  label={isZh ? "启用逐游戏性能配置档" : "Use Per-Game Performance Profile"}
                  description={
                    isZh
                      ? "独立保存刷新率、TDP 功耗上限与 FSR 锐度参数。"
                      : "Save refresh rate, TDP wattage cap, and FSR sharpness per title."
                  }
                  checked={perGameProfile}
                  onChange={setPerGameProfile}
                />
                <StmSwitch
                  label={isZh ? "允许画面撕裂（低输入延迟）" : "Allow Screen Tearing (Low Latency)"}
                  description={
                    isZh
                      ? "在格斗与竞速游戏中绕过合成器垂直同步。"
                      : "Bypass compositor V-Sync for fighting and racing titles."
                  }
                  checked={allowTearing}
                  onChange={setAllowTearing}
                />
                <div className="space-y-1.5 pt-1">
                  <div
                    style={{ color: "var(--stm-ink-muted)" }}
                    className="text-[11px] font-medium"
                  >
                    {isZh ? "着色器骨架加载态" : "Shader Metadata Skeleton"}
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <StmSkeleton className="h-6" />
                    <StmSkeleton className="h-6" />
                    <StmSkeleton className="h-6" />
                  </div>
                </div>
              </div>
            </div>

            <StmAlert
              tone="verified"
              title={isZh ? "云存档与着色器缓存已同步" : "Cloud Saves & Shader Pre-Cache Synced"}
              action={
                <StmButton
                  variant="default"
                  size="sm"
                  leftIcon={<StmIcon icon={RefreshCw} size="xs" />}
                >
                  {isZh ? "复核" : "Verify"}
                </StmButton>
              }
            >
              {isZh
                ? "已为 14 款已安装游戏预编译 Vulkan 管线缓存，首次启动零卡顿。"
                : "Vulkan pipeline caches pre-compiled across 14 installed titles for stutter-free launches."}
            </StmAlert>
          </div>
        </StmPanel>

        <StmGlyphBar
          prompts={[
            {
              button: "STEAM",
              label: isZh ? "主菜单" : "Menu",
            },
            {
              button: "A",
              label: isZh ? "确认 / 启动" : "Play",
              onClick: triggerLaunch,
            },
            { button: "B", label: isZh ? "返回" : "Back" },
            { button: "X", label: isZh ? "选项" : "Options" },
            { button: "QAM", label: isZh ? "快捷访问" : "Quick Access" },
          ]}
          rightMeta={
            <>
              <StmIcon icon={Gamepad2} size="xs" />
              <span>DeckCore Input</span>
              <StmIcon icon={Cpu} size="xs" />
              <span>APU 62°C</span>
              <StmIcon icon={Gauge} size="xs" />
              <span>90Hz OLED</span>
            </>
          }
        />
      </div>
    </div>
  );
}
