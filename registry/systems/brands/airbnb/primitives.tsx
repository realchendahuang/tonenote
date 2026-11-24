import {
  AlertCircle,
  Building2,
  Calendar,
  Check,
  Compass,
  Flame,
  Heart,
  Home,
  KeyRound,
  Layers,
  Loader2,
  MapPin,
  Minus,
  Mountain,
  Play,
  Plus,
  Search,
  ShieldCheck,
  Sliders,
  Sparkles,
  Star,
  Trees,
  Users,
  Waves,
  Wifi,
} from "lucide-react";
import * as React from "react";

type Locale = "zh" | "en";

/**
 * Clean-room geometric Roofline & Hospitality Arch mark (ZERO copyrighted Airbnb Bélo logo).
 */
export function AbbRoofMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path
        d="M5.5 16.5L18 6.5L30.5 16.5"
        stroke="var(--abb-rausch)"
        strokeWidth="3.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 14.5V27.5C9.5 28.6 10.4 29.5 11.5 29.5H24.5C25.6 29.5 26.5 28.6 26.5 27.5V14.5"
        stroke="var(--abb-rausch)"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 29.5V22.5C14.5 20.6 16.1 19 18 19C19.9 19 21.5 20.6 21.5 22.5V29.5"
        stroke="var(--abb-rausch)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Refined 1.75px hospitality linear icon wrapper over lucide-react.
 */
export type AbbIconSize = "xs" | "sm" | "md" | "lg";

const ABB_ICON_SPECS: Record<AbbIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 2.0 },
  sm: { px: 16, stroke: 1.85 },
  md: { px: 20, stroke: 1.75 },
  lg: { px: 24, stroke: 1.65 },
};

export function AbbIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: AbbIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = ABB_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Six editorial clean-room SVG architectural stay vignettes for frameless 12px cards.
 */
export type AbbArtworkKind = "kyoto" | "amalfi" | "nordic" | "desert" | "lisbon" | "alpine";

export function AbbStayArtwork({
  kind,
  className = "h-full w-full",
}: {
  kind: AbbArtworkKind;
  className?: string;
}) {
  const uid = React.useId().replace(/:/g, "");

  if (kind === "kyoto") {
    return (
      <svg
        viewBox="0 0 400 320"
        preserveAspectRatio="xMidYMid slice"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`abb-kyoto-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#efe7db" />
            <stop offset="100%" stopColor="#dfd1be" />
          </linearGradient>
        </defs>
        <rect width="400" height="320" fill={`url(#abb-kyoto-sky-${uid})`} />
        {/* Warm morning sun */}
        <circle cx="318" cy="76" r="34" fill="#f9d8a7" opacity="0.85" />
        {/* Distant misty hills */}
        <path d="M0 165 Q110 118 220 152 T400 140 V320 H0Z" fill="#c7b8a3" opacity="0.6" />
        {/* Cedar timber machiya pavilion */}
        <polygon points="36,138 200,82 364,138" fill="#46372c" />
        <rect x="64" y="138" width="272" height="122" fill="#6b4f3a" />
        {/* Warm lit shoji lattice screens */}
        <rect x="92" y="156" width="84" height="96" fill="#fcf3df" />
        <rect x="200" y="156" width="108" height="96" fill="#f7e8ca" />
        <g stroke="#8a684d" strokeWidth="2.5">
          <line x1="120" y1="156" x2="120" y2="252" />
          <line x1="148" y1="156" x2="148" y2="252" />
          <line x1="92" y1="188" x2="176" y2="188" />
          <line x1="92" y1="220" x2="176" y2="220" />
          <line x1="236" y1="156" x2="236" y2="252" />
          <line x1="272" y1="156" x2="272" y2="252" />
          <line x1="200" y1="188" x2="308" y2="188" />
          <line x1="200" y1="220" x2="308" y2="220" />
        </g>
        {/* Engawa timber deck & raked gravel garden */}
        <rect x="44" y="252" width="312" height="16" fill="#513c2d" />
        <rect x="0" y="268" width="400" height="52" fill="#d9cfc0" />
        <path d="M0 284 H400 M0 298 H400 M0 310 H400" stroke="#c4b7a5" strokeWidth="2" />
        {/* Zen moss rock & maple branch */}
        <ellipse cx="102" cy="294" rx="34" ry="12" fill="#6b7f58" />
        <ellipse cx="320" cy="288" rx="22" ry="9" fill="#7c8f68" />
      </svg>
    );
  }

  if (kind === "amalfi") {
    return (
      <svg
        viewBox="0 0 400 320"
        preserveAspectRatio="xMidYMid slice"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`abb-amalfi-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9ed5f5" />
            <stop offset="60%" stopColor="#d9effc" />
            <stop offset="100%" stopColor="#fcecd7" />
          </linearGradient>
          <linearGradient id={`abb-amalfi-sea-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1b7ca8" />
            <stop offset="100%" stopColor="#289ac4" />
          </linearGradient>
        </defs>
        <rect width="400" height="320" fill={`url(#abb-amalfi-sky-${uid})`} />
        <circle cx="96" cy="72" r="28" fill="#fff4cf" />
        {/* Mediterranean Sea horizon */}
        <rect x="0" y="180" width="400" height="140" fill={`url(#abb-amalfi-sea-${uid})`} />
        <path
          d="M24 205 H120 M160 225 H265 M64 252 H175"
          stroke="#ffffff"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.32"
        />
        {/* Whitewashed cliffside villa arches */}
        <path d="M180 95 H390 V260 H180 Z" fill="#fbf7f0" />
        <rect x="172" y="88" width="224" height="12" rx="4" fill="#d97b59" />
        {/* Deep sunlit Mediterranean arches */}
        <path
          d="M210 218 V152 C210 134 224 120 242 120 C260 120 274 134 274 152 V218 Z"
          fill="#2e5975"
        />
        <path
          d="M298 218 V152 C298 134 312 120 330 120 C348 120 362 134 362 152 V218 Z"
          fill="#2e5975"
        />
        {/* Terracotta balcony terrace */}
        <rect x="148" y="218" width="252" height="18" fill="#e6ceb3" />
        <rect x="148" y="236" width="252" height="84" fill="#d6b492" />
        {/* Lemon tree foliage accent */}
        <circle cx="176" cy="202" r="22" fill="#4f854d" />
        <circle cx="168" cy="196" r="4" fill="#f7d348" />
        <circle cx="185" cy="206" r="4" fill="#f7d348" />
      </svg>
    );
  }

  if (kind === "nordic") {
    return (
      <svg
        viewBox="0 0 400 320"
        preserveAspectRatio="xMidYMid slice"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`abb-nordic-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e3446" />
            <stop offset="65%" stopColor="#3c5e72" />
            <stop offset="100%" stopColor="#94aeb8" />
          </linearGradient>
        </defs>
        <rect width="400" height="320" fill={`url(#abb-nordic-sky-${uid})`} />
        {/* Distant pine silhouettes */}
        <polygon points="48,255 82,126 116,255" fill="#223a3f" />
        <polygon points="300,255 338,118 376,255" fill="#1e3338" />
        <polygon points="10,260 44,160 78,260" fill="#2b474c" />
        {/* Snow ground */}
        <path d="M0 248 Q200 232 400 250 V320 H0Z" fill="#e8eff2" />
        {/* Iconic Nordic A-Frame Timber Cabin */}
        <polygon points="200,68 92,256 308,256" fill="#2c2926" />
        <polygon points="200,86 112,256 288,256" fill="#5c4636" />
        {/* Warm glowing glass triangle window */}
        <polygon points="200,114 140,242 260,242" fill="#ffcf82" />
        <line x1="200" y1="114" x2="200" y2="242" stroke="#3c2f25" strokeWidth="4" />
        <line x1="164" y1="190" x2="236" y2="190" stroke="#3c2f25" strokeWidth="4" />
        {/* Warm hearth glow on snow */}
        <ellipse cx="200" cy="274" rx="76" ry="14" fill="#ffcf82" opacity="0.45" />
      </svg>
    );
  }

  if (kind === "desert") {
    return (
      <svg
        viewBox="0 0 400 320"
        preserveAspectRatio="xMidYMid slice"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`abb-desert-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f2b88b" />
            <stop offset="55%" stopColor="#f8d8ba" />
            <stop offset="100%" stopColor="#fae9d4" />
          </linearGradient>
        </defs>
        <rect width="400" height="320" fill={`url(#abb-desert-sky-${uid})`} />
        <circle cx="88" cy="84" r="32" fill="#fff2d6" opacity="0.9" />
        {/* Sedona red rock mesas */}
        <path
          d="M0 198 L58 140 H134 L168 182 L245 148 H326 L364 198 H400 V320 H0Z"
          fill="#c97455"
          opacity="0.65"
        />
        {/* Minimalist Adobe Villa */}
        <rect x="92" y="156" width="224" height="106" rx="6" fill="#e6c4a8" />
        <rect x="218" y="128" width="98" height="34" rx="4" fill="#d9b293" />
        {/* Deep shaded window cutouts */}
        <rect x="116" y="182" width="64" height="58" rx="4" fill="#4f372d" />
        <path
          d="M214 262 V198 C214 184 226 172 240 172 C254 172 266 184 266 198 V262 Z"
          fill="#5e4034"
        />
        {/* Reflection plunge pool */}
        <rect x="0" y="262" width="400" height="58" fill="#d6a581" />
        <rect x="86" y="274" width="228" height="28" rx="6" fill="#5ba8b8" />
      </svg>
    );
  }

  if (kind === "lisbon") {
    return (
      <svg
        viewBox="0 0 400 320"
        preserveAspectRatio="xMidYMid slice"
        className={className}
        aria-hidden="true"
      >
        <rect width="400" height="320" fill="#d8ecfa" />
        {/* Warm Lisbon pastel facade */}
        <rect x="40" y="54" width="320" height="266" fill="#f5d9c6" />
        <rect x="40" y="40" width="320" height="22" fill="#d46348" />
        {/* Azulejo decorative tile band */}
        <rect x="40" y="62" width="320" height="20" fill="#2e679c" opacity="0.88" />
        {/* Tall sunlit balcony French doors */}
        <rect
          x="86"
          y="114"
          width="88"
          height="148"
          rx="44"
          fill="#fffaf2"
          stroke="#c9997c"
          strokeWidth="4"
        />
        <rect
          x="226"
          y="114"
          width="88"
          height="148"
          rx="44"
          fill="#fffaf2"
          stroke="#c9997c"
          strokeWidth="4"
        />
        <line x1="130" y1="114" x2="130" y2="262" stroke="#c9997c" strokeWidth="3" />
        <line x1="270" y1="114" x2="270" y2="262" stroke="#c9997c" strokeWidth="3" />
        {/* Wrought iron Juliet balconies */}
        <rect x="74" y="218" width="112" height="44" fill="none" stroke="#2d343d" strokeWidth="4" />
        <rect
          x="214"
          y="218"
          width="112"
          height="44"
          fill="none"
          stroke="#2d343d"
          strokeWidth="4"
        />
        {/* Terracotta pot accent */}
        <rect x="190" y="254" width="20" height="22" rx="3" fill="#c95b3c" />
        <circle cx="200" cy="244" r="14" fill="#4f8252" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 400 320"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`abb-alpine-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9cc2de" />
          <stop offset="100%" stopColor="#e8f1f8" />
        </linearGradient>
      </defs>
      <rect width="400" height="320" fill={`url(#abb-alpine-sky-${uid})`} />
      {/* Snow-capped peaks */}
      <polygon points="0,235 125,74 252,235" fill="#708ca3" />
      <polygon points="125,74 96,120 156,120" fill="#ffffff" />
      <polygon points="165,240 296,88 400,220 400,240" fill="#5c788f" />
      <polygon points="296,88 268,132 324,132" fill="#ffffff" />
      {/* Modern glass & cedar alpine chalet */}
      <rect x="72" y="168" width="256" height="96" rx="4" fill="#4a392d" />
      <rect x="92" y="182" width="142" height="72" fill="#ffe4b0" opacity="0.92" />
      <rect x="248" y="182" width="60" height="72" fill="#7ba2b8" />
      <rect x="56" y="156" width="288" height="14" rx="3" fill="#2c2623" />
      <rect x="0" y="264" width="400" height="56" fill="#edf3f7" />
    </svg>
  );
}

export interface AbbButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "dark" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export function AbbButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  style,
  children,
  ...props
}: AbbButtonProps) {
  const sizeClass =
    size === "sm"
      ? "min-h-[36px] px-3.5 py-1.5 text-xs gap-1.5"
      : size === "lg"
        ? "min-h-[48px] px-6 py-3 text-[15px] gap-2"
        : "min-h-[42px] px-5 py-2.5 text-sm gap-2";

  const isDisabled = Boolean(disabled || loading);

  if (variant === "primary") {
    return (
      <button
        type="button"
        disabled={isDisabled}
        aria-busy={loading || undefined}
        style={style}
        className={`abb-cta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--abb-ink)] ${sizeClass} ${className}`}
        {...props}
      >
        {loading ? (
          <Loader2
            size={size === "lg" ? 16 : 14}
            strokeWidth={2}
            className="shrink-0 animate-spin"
            aria-hidden="true"
          />
        ) : null}
        {children}
      </button>
    );
  }

  const variantStyle: Record<"dark" | "outline" | "ghost", React.CSSProperties> = {
    dark: {
      backgroundColor: "var(--abb-ink)",
      color: "var(--abb-bg)",
      border: "1px solid transparent",
    },
    outline: {
      backgroundColor: "var(--abb-surface)",
      color: "var(--abb-ink)",
      border: "1px solid var(--abb-border-strong)",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--abb-ink)",
      border: "1px solid transparent",
    },
  };

  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        fontFamily: "var(--abb-font-display)",
        borderRadius: "var(--abb-radius-btn)",
        transition:
          "transform 150ms var(--abb-ease-standard), background-color 200ms var(--abb-ease-standard)",
        ...variantStyle[variant],
        ...style,
      }}
      className={[
        "inline-flex cursor-pointer select-none items-center justify-center font-semibold active:scale-[0.97]",
        "hover:bg-[var(--abb-surface-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--abb-ink)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? (
        <Loader2
          size={size === "lg" ? 16 : 14}
          strokeWidth={2}
          className="shrink-0 animate-spin"
          aria-hidden="true"
        />
      ) : null}
      {children}
    </button>
  );
}

export interface AbbInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export function AbbInput({
  label,
  hint,
  error,
  id,
  className = "",
  style,
  ...props
}: AbbInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const msgId = `${inputId}-msg`;

  return (
    <div className="w-full space-y-1.5">
      <div
        style={{
          backgroundColor: "var(--abb-surface)",
          borderColor: error ? "var(--abb-error)" : "var(--abb-border)",
          transition: "border-color 180ms var(--abb-ease-standard)",
        }}
        className="rounded-[10px] border px-3.5 py-2.5 focus-within:border-[var(--abb-border-strong)] focus-within:outline-2 focus-within:outline-offset-1 focus-within:outline-[var(--abb-ink)]"
      >
        {label ? (
          <label
            htmlFor={inputId}
            className="block text-[10px] font-semibold tracking-wider text-[var(--abb-ink-muted)] uppercase"
          >
            {label}
          </label>
        ) : null}
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? msgId : undefined}
          style={{ color: "var(--abb-ink)", ...style }}
          className={`mt-0.5 w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-[var(--abb-ink-muted)] disabled:cursor-not-allowed disabled:opacity-45 ${className}`}
          {...props}
        />
      </div>
      {error ? (
        <p
          id={msgId}
          role="alert"
          className="flex items-center gap-1.5 text-xs font-medium text-[var(--abb-error)]"
        >
          <AlertCircle size={13} strokeWidth={2} className="shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={msgId} className="text-[11px] leading-relaxed text-[var(--abb-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function AbbSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return <div aria-hidden="true" className={`abb-skeleton ${className}`} />;
}

/**
 * Animated Wishlist Heart-Pop Button over listing photography.
 */
export function AbbHeartButton({
  saved,
  onToggle,
  ariaLabel = "Save stay",
  className = "",
}: {
  saved: boolean;
  onToggle: () => void;
  ariaLabel?: string;
  className?: string;
}) {
  const [animKey, setAnimKey] = React.useState(0);

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      aria-pressed={saved}
      onClick={(e) => {
        e.stopPropagation();
        setAnimKey((k) => k + 1);
        onToggle();
      }}
      className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-transform duration-150 hover:scale-108 active:scale-92 focus-visible:outline-2 focus-visible:outline-white ${className}`}
    >
      <Heart
        key={animKey}
        size={22}
        strokeWidth={2}
        className={saved ? "abb-heart-pop" : ""}
        fill={saved ? "var(--abb-rausch)" : "rgba(0, 0, 0, 0.45)"}
        stroke="var(--abb-white)"
      />
    </button>
  );
}

/**
 * Clean Hospitality Pill Badge (Guest favorite / Superhost / Verified).
 */
export function AbbBadge({
  variant = "overlay",
  className = "",
  children,
}: {
  variant?: "overlay" | "subtle" | "verified";
  className?: string;
  children: React.ReactNode;
}) {
  const styleMap: Record<"overlay" | "subtle" | "verified", React.CSSProperties> = {
    overlay: {
      backgroundColor: "rgba(255, 255, 255, 0.94)",
      color: "#222222",
      boxShadow: "0 2px 6px rgba(0, 0, 0, 0.14)",
    },
    subtle: {
      backgroundColor: "var(--abb-surface-soft)",
      color: "var(--abb-ink)",
      border: "1px solid var(--abb-border)",
    },
    verified: {
      backgroundColor: "var(--abb-teal-soft)",
      color: "var(--abb-teal-ink)",
    },
  };

  return (
    <span
      style={styleMap[variant]}
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-[-0.01em] ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Clean Airbnb-style toggle switch (warm charcoal active track + check thumb).
 */
export function AbbToggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="min-w-0">
        <div className="text-sm font-medium text-[var(--abb-ink)]">{label}</div>
        {description ? (
          <div className="mt-0.5 text-xs leading-relaxed text-[var(--abb-ink-muted)]">
            {description}
          </div>
        ) : null}
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--abb-ink)" : "var(--abb-border)",
          transition: "background-color 200ms var(--abb-ease-standard)",
        }}
        className="relative inline-flex h-8 w-12 shrink-0 cursor-pointer items-center rounded-full p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--abb-ink)]"
      >
        <span
          style={{
            transform: checked ? "translateX(16px)" : "translateX(0px)",
            transition: "transform 220ms var(--abb-ease-standard)",
            backgroundColor: "var(--abb-bg)",
            color: "var(--abb-ink)",
          }}
          className="flex h-7 w-7 items-center justify-center rounded-full shadow-xs"
        >
          {checked ? <Check size={14} strokeWidth={2.5} /> : null}
        </span>
      </button>
    </div>
  );
}

/**
 * Sticky Booking Price Breakdown Card with transparent itemized fee calculation.
 */
export function AbbPriceBreakdownCard({
  locale = "zh",
  nightlyRate = 240,
  nights = 4,
  guests = 2,
  rating = "4.97",
  reviewCount = 128,
  onReserve,
}: {
  locale?: Locale;
  nightlyRate?: number;
  nights?: number;
  guests?: number;
  rating?: string;
  reviewCount?: number;
  onReserve?: () => void;
}) {
  const isZh = locale === "zh";
  const [stayNights, setStayNights] = React.useState(nights);
  const [stayGuests, setStayGuests] = React.useState(guests);
  const [reserved, setReserved] = React.useState(false);

  const currency = isZh ? "¥" : "$";
  const displayNightly = isZh ? Math.round(nightlyRate * 7.2) : nightlyRate;
  const lodgingTotal = displayNightly * stayNights;
  const cleaningFee = isZh ? 280 : 40;
  const serviceFee = Math.round(lodgingTotal * 0.11);
  const grandTotal = lodgingTotal + cleaningFee + serviceFee;

  return (
    <div className="abb-floating-card space-y-4 p-5">
      {/* Nightly Price + Star Rating Header */}
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="flex items-baseline gap-1">
          <span
            style={{ fontFamily: "var(--abb-font-mono)" }}
            className="text-xl font-bold text-[var(--abb-ink)] tabular-nums"
          >
            {currency}
            {displayNightly.toLocaleString()}
          </span>
          <span className="text-xs text-[var(--abb-ink-muted)]">{isZh ? "/ 晚" : "night"}</span>
        </div>

        <div className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--abb-ink)]">
          <Star size={13} fill="currentColor" strokeWidth={1.5} />
          <span style={{ fontFamily: "var(--abb-font-mono)" }} className="tabular-nums">
            {rating}
          </span>
          <span className="text-[var(--abb-ink-muted)] underline">
            ({reviewCount} {isZh ? "条评价" : "reviews"})
          </span>
        </div>
      </div>

      {/* Stacked Hairline Date & Guest Selector */}
      <div className="overflow-hidden rounded-[10px] border border-[var(--abb-border)]">
        <div className="grid grid-cols-2 divide-x divide-[var(--abb-border)] border-b border-[var(--abb-border)]">
          <div className="min-w-0 px-3 py-2">
            <div className="text-[10px] font-bold tracking-wider text-[var(--abb-ink)] uppercase">
              {isZh ? "入住" : "CHECK-IN"}
            </div>
            <div className="mt-0.5 truncate text-xs text-[var(--abb-ink-secondary)]">
              {isZh ? "11月14日" : "Nov 14"}
            </div>
          </div>
          <div className="min-w-0 px-3 py-2">
            <div className="text-[10px] font-bold tracking-wider text-[var(--abb-ink)] uppercase">
              {isZh ? "退房" : "CHECKOUT"}
            </div>
            <div className="mt-0.5 flex items-center justify-between gap-1 text-xs text-[var(--abb-ink-secondary)]">
              <span className="tabular-nums">
                {stayNights} {isZh ? "晚" : "nights"}
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  aria-label="Decrease nights"
                  onClick={() => setStayNights((n) => Math.max(1, n - 1))}
                  className="flex h-5 w-5 cursor-pointer items-center justify-center rounded-full border border-[var(--abb-border)] hover:border-[var(--abb-ink)]"
                >
                  <Minus size={11} />
                </button>
                <button
                  type="button"
                  aria-label="Increase nights"
                  onClick={() => setStayNights((n) => Math.min(14, n + 1))}
                  className="flex h-5 w-5 cursor-pointer items-center justify-center rounded-full border border-[var(--abb-border)] hover:border-[var(--abb-ink)]"
                >
                  <Plus size={11} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between px-3 py-2">
          <div>
            <div className="text-[10px] font-bold tracking-wider text-[var(--abb-ink)] uppercase">
              {isZh ? "房客" : "GUESTS"}
            </div>
            <div className="mt-0.5 text-xs text-[var(--abb-ink-secondary)]">
              {stayGuests} {isZh ? "位成人" : stayGuests === 1 ? "guest" : "guests"}
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Decrease guests"
              onClick={() => setStayGuests((g) => Math.max(1, g - 1))}
              className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-[var(--abb-border)] text-[var(--abb-ink)] hover:border-[var(--abb-ink)]"
            >
              <Minus size={12} />
            </button>
            <button
              type="button"
              aria-label="Increase guests"
              onClick={() => setStayGuests((g) => Math.min(8, g + 1))}
              className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-[var(--abb-border)] text-[var(--abb-ink)] hover:border-[var(--abb-ink)]"
            >
              <Plus size={12} />
            </button>
          </div>
        </div>
      </div>

      {/* Primary Rausch Gradient CTA */}
      <AbbButton
        size="lg"
        variant="primary"
        className="w-full"
        onClick={() => {
          setReserved(true);
          onReserve?.();
        }}
      >
        {reserved
          ? isZh
            ? "✓ 已锁定免费取消预订"
            : "✓ Reservation Held"
          : isZh
            ? "立即预订"
            : "Reserve"}
      </AbbButton>

      <div className="text-center text-xs text-[var(--abb-ink-muted)]">
        {isZh
          ? "预订确认前暂不扣款 · 48 小时内免费取消"
          : "You won't be charged yet · Free cancellation"}
      </div>

      {/* Transparent Itemized Fee Breakdown */}
      <div className="space-y-2.5 border-t border-[var(--abb-border)] pt-3.5 text-xs">
        <div className="flex items-center justify-between text-[var(--abb-ink-secondary)]">
          <span className="underline">
            {currency}
            {displayNightly.toLocaleString()} × {stayNights} {isZh ? "晚" : "nights"}
          </span>
          <span style={{ fontFamily: "var(--abb-font-mono)" }} className="tabular-nums">
            {currency}
            {lodgingTotal.toLocaleString()}
          </span>
        </div>
        <div className="flex items-center justify-between text-[var(--abb-ink-secondary)]">
          <span className="underline">{isZh ? "清洁费" : "Cleaning fee"}</span>
          <span style={{ fontFamily: "var(--abb-font-mono)" }} className="tabular-nums">
            {currency}
            {cleaningFee.toLocaleString()}
          </span>
        </div>
        <div className="flex items-center justify-between text-[var(--abb-ink-secondary)]">
          <span className="underline">{isZh ? "平台服务费" : "HavenStay service fee"}</span>
          <span style={{ fontFamily: "var(--abb-font-mono)" }} className="tabular-nums">
            {currency}
            {serviceFee.toLocaleString()}
          </span>
        </div>
        <div className="flex items-center justify-between border-t border-[var(--abb-border)] pt-3 text-sm font-bold text-[var(--abb-ink)]">
          <span>{isZh ? "税前总价" : "Total before taxes"}</span>
          <span style={{ fontFamily: "var(--abb-font-mono)" }} className="tabular-nums">
            {currency}
            {grandTotal.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
}

export function AirbnbPrimitivesDemo({ locale = "zh" }: { locale?: Locale }) {
  const isZh = locale === "zh";

  const [pillFocus, setPillFocus] = React.useState<"where" | "dates" | "guests">("where");
  const [guestCount, setGuestCount] = React.useState(2);
  const [heartSaved, setHeartSaved] = React.useState(true);
  const [heartClicks, setHeartClicks] = React.useState(1);
  const [ctaLoading, setCtaLoading] = React.useState(false);
  const [guestEmail, setGuestEmail] = React.useState("linnea@");
  const [slowMo, setSlowMo] = React.useState(false);
  const [raceEnd, setRaceEnd] = React.useState(true);
  const [raceRun, setRaceRun] = React.useState(0);

  const emailError = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail.trim())
    ? undefined
    : isZh
      ? "请输入完整的电子邮箱以接收行程确认（例如 linnea@havenstay.co）"
      : "Enter a complete email address for trip receipts (e.g. linnea@havenstay.co)";

  const swatches = [
    { name: isZh ? "Rausch 珊瑚" : "Rausch Coral", hex: "#FF385C" },
    { name: isZh ? "深玫红悬停" : "Rausch Hover", hex: "#E00B41" },
    { name: isZh ? "暖炭黑墨" : "Charcoal Ink", hex: "#222222" },
    { name: isZh ? "柔雾灰" : "Soft Slate", hex: "#6A6A6A" },
    { name: isZh ? "发丝分割线" : "Hairline", hex: "#DDDDDD" },
    { name: isZh ? "外推暗底 (非官网)" : "Extrapolated Dark", hex: "#121212" },
  ];

  const icons = [
    { icon: Home, label: isZh ? "庭院" : "Courtyards" },
    { icon: Waves, label: isZh ? "海滨" : "Coastal" },
    { icon: Trees, label: isZh ? "木屋" : "Cabins" },
    { icon: Mountain, label: isZh ? "雪山" : "Alpine" },
    { icon: Building2, label: isZh ? "建筑" : "Design" },
    { icon: KeyRound, label: isZh ? "自助入住" : "Check-in" },
    { icon: Wifi, label: isZh ? "高速网络" : "Fast Wi-Fi" },
    { icon: ShieldCheck, label: isZh ? "实名认证" : "Verified" },
  ];

  return (
    <div className="abb-canvas min-h-full w-full px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Intro Editorial Header */}
        <section className="abb-hairline-card p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <AbbRoofMark className="h-8 w-8 shrink-0" />
                <span
                  style={{
                    backgroundColor: "var(--abb-rausch-soft)",
                    color: "var(--abb-rausch-ink)",
                    fontFamily: "var(--abb-font-mono)",
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
                >
                  <AbbIcon icon={Layers} size="xs" />
                  TN-BRAND-013 · AIRBNB
                </span>
              </div>
              <h1
                style={{ fontFamily: "var(--abb-font-display)" }}
                className="text-2xl font-bold tracking-[-0.02em] text-[var(--abb-ink)] sm:text-3xl"
              >
                {isZh
                  ? "Airbnb 旅居克制原语与微交互实验室"
                  : "Airbnb Hospitality Primitives & Motion Lab"}
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-[var(--abb-ink-muted)]">
                {isZh
                  ? "以摄影与空间呼吸感为先：画廊级纯白底 (#FFFFFF) 配暖炭黑 (#222222) 与 1px 发丝线 (#DDDDDD)，克制地将 Rausch 珊瑚粉 (#FF385C) 聚焦在搜索胶囊、预订渐变按钮与红心收藏瞬间。"
                  : "Photography-first gallery restraint: pure white (#FFFFFF) paired with warm charcoal (#222222), hairline #DDDDDD borders, and surgical Rausch Coral (#FF385C) voltage on search, reserve CTAs, and saved hearts."}
              </p>
            </div>

            <AbbButton
              variant="primary"
              size="md"
              loading={ctaLoading}
              onClick={() => {
                setCtaLoading(true);
                window.setTimeout(() => setCtaLoading(false), 850);
              }}
            >
              {!ctaLoading ? <AbbIcon icon={Sparkles} size="sm" /> : null}
              {ctaLoading
                ? isZh
                  ? "锁定档期中…"
                  : "Checking..."
                : isZh
                  ? "官方渐变主按钮"
                  : "Rausch CTA"}
            </AbbButton>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
            {swatches.map((sw) => (
              <div
                key={sw.hex}
                className="min-w-0 rounded-[12px] border border-[var(--abb-border)] bg-[var(--abb-surface-soft)] p-2.5"
              >
                <div
                  style={{ backgroundColor: sw.hex }}
                  className="h-8 w-full rounded-[8px] border border-black/10"
                />
                <div className="mt-2 truncate text-xs font-semibold text-[var(--abb-ink)]">
                  {sw.name}
                </div>
                <div
                  style={{ fontFamily: "var(--abb-font-mono)" }}
                  className="text-[10px] text-[var(--abb-ink-muted)]"
                >
                  {sw.hex}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 1: 3-Segment Search Pill Anatomy & Heart-Pop Lab */}
        <section className="abb-hairline-card space-y-5 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[var(--abb-rausch-ink)] uppercase">
                <AbbIcon icon={Sliders} size="xs" />
                {isZh
                  ? "01 · 三段式搜索胶囊解剖 & 红心弹跳实验"
                  : "01 · SEARCH PILL ANATOMY & HEART-POP LAB"}
              </div>
              <h2
                style={{ fontFamily: "var(--abb-font-display)" }}
                className="mt-1 text-xl font-bold text-[var(--abb-ink)]"
              >
                {isZh
                  ? "点击切换搜索段与实时红心收藏动效"
                  : "Inspect Search Segments & Wishlist Heart-Pop"}
              </h2>
            </div>

            <AbbBadge variant="subtle">
              <span style={{ fontFamily: "var(--abb-font-mono)" }} className="tabular-nums">
                {isZh ? `收藏触发 ${heartClicks} 次` : `SAVES ${heartClicks}`}
              </span>
            </AbbBadge>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            {/* Search Pill Anatomy */}
            <div className="min-w-0 space-y-4 rounded-[12px] bg-[var(--abb-surface-soft)] p-4 sm:p-5 lg:col-span-7">
              <div className="abb-search-pill flex flex-wrap items-center justify-between gap-1 p-1.5">
                {(
                  [
                    {
                      id: "where",
                      label: isZh ? "目的地" : "Where",
                      val: isZh ? "京都 · 岚山" : "Kyoto, Japan",
                    },
                    {
                      id: "dates",
                      label: isZh ? "入住日期" : "Dates",
                      val: isZh ? "11月14–18日" : "Nov 14 – 18",
                    },
                    {
                      id: "guests",
                      label: isZh ? "房客" : "Guests",
                      val: `${guestCount} ${isZh ? "位" : "guests"}`,
                    },
                  ] as const
                ).map((seg, i) => {
                  const active = pillFocus === seg.id;
                  return (
                    <button
                      key={seg.id}
                      type="button"
                      onClick={() => setPillFocus(seg.id)}
                      style={{
                        backgroundColor: active ? "var(--abb-surface-hover)" : "transparent",
                      }}
                      className={`min-w-0 flex-1 cursor-pointer rounded-full px-3.5 py-2 text-left transition-colors ${
                        i > 0 ? "border-l border-[var(--abb-border)]" : ""
                      }`}
                    >
                      <div className="text-[10px] font-bold text-[var(--abb-ink)]">{seg.label}</div>
                      <div className="truncate text-xs text-[var(--abb-ink-muted)]">{seg.val}</div>
                    </button>
                  );
                })}

                <button
                  type="button"
                  aria-label="Search"
                  onClick={() =>
                    setPillFocus((f) =>
                      f === "where" ? "dates" : f === "dates" ? "guests" : "where"
                    )
                  }
                  style={{ backgroundColor: "var(--abb-rausch)" }}
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-white transition-transform hover:scale-105 active:scale-95"
                >
                  <AbbIcon icon={Search} size="sm" strokeWidth={2.4} />
                </button>
              </div>

              {/* Guest Stepper Demo */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[var(--abb-border)] bg-[var(--abb-surface)] px-4 py-3">
                <div className="flex items-center gap-2 text-xs font-medium text-[var(--abb-ink)]">
                  <AbbIcon icon={Users} size="sm" className="text-[var(--abb-ink-muted)]" />
                  <span>
                    {isZh ? "当前聚焦段：" : "Focused segment:"}{" "}
                    <strong className="uppercase">{pillFocus}</strong>
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Decrease lab guests"
                    onClick={() => setGuestCount((g) => Math.max(1, g - 1))}
                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[var(--abb-border)] text-[var(--abb-ink)] hover:border-[var(--abb-ink)]"
                  >
                    <Minus size={13} />
                  </button>
                  <span
                    style={{ fontFamily: "var(--abb-font-mono)" }}
                    className="w-5 text-center text-xs font-bold tabular-nums"
                  >
                    {guestCount}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase lab guests"
                    onClick={() => setGuestCount((g) => Math.min(8, g + 1))}
                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[var(--abb-border)] text-[var(--abb-ink)] hover:border-[var(--abb-ink)]"
                  >
                    <Plus size={13} />
                  </button>
                </div>
              </div>
            </div>

            {/* Heart-Pop Specimen Card */}
            <div className="min-w-0 lg:col-span-5">
              <div className="group space-y-2.5">
                <div className="abb-media-frame relative aspect-[16/10] w-full">
                  <AbbStayArtwork kind="kyoto" className="abb-media-zoom h-full w-full" />
                  <div className="absolute top-3 left-3">
                    <AbbBadge variant="overlay">{isZh ? "房客口碑" : "Guest favorite"}</AbbBadge>
                  </div>
                  <div className="absolute top-2.5 right-2.5">
                    <AbbHeartButton
                      saved={heartSaved}
                      onToggle={() => {
                        setHeartSaved((v) => !v);
                        setHeartClicks((c) => c + 1);
                      }}
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[var(--abb-ink)]">
                    {isZh ? "点击右上角红心体验 340ms 弹跳" : "Tap top-right heart for 340ms pop"}
                  </span>
                  <span
                    style={{ color: heartSaved ? "var(--abb-rausch)" : "var(--abb-ink-muted)" }}
                    className="font-semibold"
                  >
                    {heartSaved ? (isZh ? "已加入心愿单" : "Saved") : isZh ? "未收藏" : "Unsaved"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Card Elevation vs Hairline Restraint + 1.75px Hospitality Icons */}
        <section className="abb-hairline-card space-y-5 p-5 sm:p-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[var(--abb-ink-muted)] uppercase">
              <AbbIcon icon={Compass} size="xs" />
              {isZh
                ? "02 · 阴影克制对比与 1.75px 旅居线性图标"
                : "02 · ELEVATION VS HAIRLINE & 1.75PX ICONS"}
            </div>
            <h2
              style={{ fontFamily: "var(--abb-font-display)" }}
              className="mt-1 text-xl font-bold text-[var(--abb-ink)]"
            >
              {isZh
                ? "无框房源网格 vs 悬浮计价卡片"
                : "Frameless Listing Grids vs Floating Booking Surfaces"}
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {/* Elevation Comparison + Validated Input & Skeleton States */}
            <div className="min-w-0 space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="min-w-0 rounded-[14px] bg-[var(--abb-surface-soft)] p-4">
                  <div className="abb-hairline-card p-3.5">
                    <div className="text-xs font-semibold text-[var(--abb-ink)]">
                      {isZh ? "1px 发丝线静置态" : "1px Hairline Resting"}
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-[var(--abb-ink-muted)]">
                      {isZh
                        ? "用于房源信息分段、行程清单与设置表单，零投影干扰画面。"
                        : "Used for calendars, fee rows, and verification lists — zero visual noise."}
                    </p>
                  </div>
                </div>

                <div className="min-w-0 rounded-[14px] bg-[var(--abb-surface-soft)] p-4">
                  <div className="abb-floating-card p-3.5">
                    <div className="text-xs font-semibold text-[var(--abb-ink)]">
                      {isZh ? "悬浮预订层 (6px 16px)" : "Floating Layer (0 6px 16px)"}
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-[var(--abb-ink-muted)]">
                      {isZh
                        ? "严格保留给三段式搜索胶囊、吸顶价格明细卡与居中登录弹窗。"
                        : "Reserved exclusively for Search Pill, sticky Booking Card, and modals."}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3 rounded-[14px] border border-[var(--abb-border)] bg-[var(--abb-surface-soft)] p-4">
                <AbbInput
                  label={
                    isZh
                      ? "行程回执邮箱校验（补全域名消除报错）"
                      : "Receipt email validation (complete domain to clear)"
                  }
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  error={emailError}
                />
                <div className="flex items-center gap-2">
                  <AbbSkeleton className="h-3 w-24" />
                  <AbbSkeleton className="h-3 flex-1" />
                </div>
              </div>
            </div>

            {/* 1.75px Icon Grid */}
            <div className="min-w-0 rounded-[12px] bg-[var(--abb-surface-soft)] p-4">
              <div className="mb-3 text-[11px] font-semibold tracking-wider text-[var(--abb-ink-muted)] uppercase">
                {isZh ? "LUCIDE 1.75PX 旅居语义图标" : "LUCIDE 1.75PX HOSPITALITY ICONS"}
              </div>
              <div className="grid grid-cols-4 gap-2.5">
                {icons.map((it) => (
                  <div
                    key={it.label}
                    className="flex flex-col items-center gap-1.5 rounded-[10px] border border-[var(--abb-border)] bg-[var(--abb-surface)] py-2.5 text-[var(--abb-ink)]"
                  >
                    <AbbIcon icon={it.icon} size="md" />
                    <span className="text-[11px] font-medium text-[var(--abb-ink-muted)]">
                      {it.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Warm Ease-Out Motion Lab */}
        <section className="abb-hairline-card space-y-4 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[var(--abb-ink-muted)] uppercase">
                <AbbIcon icon={Flame} size="xs" />
                {isZh ? "03 · 官方标准减速动效赛道" : "03 · WARM EASE-OUT MOTION LAB"}
              </div>
              <h2
                style={{ fontFamily: "var(--abb-font-display)" }}
                className="mt-1 text-xl font-bold text-[var(--abb-ink)]"
              >
                {isZh
                  ? "实测 airbnb.com cubic-bezier(0.2, 0, 0, 1) vs 僵硬线性"
                  : "Live airbnb.com cubic-bezier(0.2, 0, 0, 1) vs Stiff Linear"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <AbbButton
                size="sm"
                variant={slowMo ? "dark" : "outline"}
                onClick={() => setSlowMo((v) => !v)}
              >
                {isZh ? "慢动作 2.4x" : "Slow-Mo 2.4x"}
              </AbbButton>
              <AbbButton
                size="sm"
                variant="primary"
                onClick={() => {
                  setRaceEnd((v) => !v);
                  setRaceRun((n) => n + 1);
                }}
              >
                <AbbIcon icon={Play} size="xs" />
                {isZh ? "运行对比" : "Run Track"}
              </AbbButton>
            </div>
          </div>

          <div className="space-y-4 rounded-[12px] bg-[var(--abb-surface-soft)] p-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-[var(--abb-ink)]">
                  {isZh
                    ? "✓ Airbnb 官方标准曲线 · 250ms cubic-bezier(0.2, 0, 0, 1)"
                    : "✓ Airbnb Standard Curve · 250ms cubic-bezier(0.2, 0, 0, 1)"}
                </span>
                <span
                  style={{ fontFamily: "var(--abb-font-mono)" }}
                  className="text-[11px] text-[var(--abb-ink-muted)]"
                >
                  #{raceRun}
                </span>
              </div>
              <div className="relative h-11 rounded-full border border-[var(--abb-border)] bg-[var(--abb-surface)] p-1.5">
                <div
                  style={{
                    transform: raceEnd ? "translateX(calc(100% + 14px))" : "translateX(0)",
                    transitionDuration: `${slowMo ? 600 : 250}ms`,
                    transitionTimingFunction: "cubic-bezier(0.2, 0, 0, 1)",
                    backgroundImage: "var(--abb-rausch-gradient)",
                  }}
                  className="flex h-full w-[44%] items-center justify-center gap-1.5 rounded-full text-xs font-semibold text-white transition-transform"
                >
                  <AbbIcon icon={MapPin} size="xs" />
                  EASE-OUT
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-[var(--abb-ink-muted)]">
                {isZh ? "✕ 僵硬匀速位移 · 250ms linear" : "✕ Mechanical Linear · 250ms linear"}
              </div>
              <div className="relative h-11 rounded-full border border-[var(--abb-border)] bg-[var(--abb-surface)] p-1.5 opacity-75">
                <div
                  style={{
                    transform: raceEnd ? "translateX(calc(100% + 14px))" : "translateX(0)",
                    transitionDuration: `${slowMo ? 600 : 250}ms`,
                    transitionTimingFunction: "linear",
                    backgroundColor: "var(--abb-surface-hover)",
                    color: "var(--abb-ink-muted)",
                  }}
                  className="flex h-full w-[44%] items-center justify-center rounded-full text-xs font-medium transition-transform"
                >
                  LINEAR
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-3 text-xs sm:grid-cols-2">
            <div className="min-w-0 rounded-[12px] border border-[var(--abb-border)] bg-[var(--abb-surface-soft)] p-4">
              <div className="font-semibold text-[var(--abb-ink)]">
                {isZh ? "✓ 旅居克制原则 (DO)" : "✓ HOSPITALITY CRAFT (DO)"}
              </div>
              <p className="mt-1 leading-relaxed text-[var(--abb-ink-muted)]">
                {isZh
                  ? "房源卡片保持无框 16px 柔润圆角与纯白呼吸感，分类栏采用 2px 底部黑线高亮，价格明细始终透明对齐。"
                  : "Keep discovery cards frameless with soft 16px corners, highlight category rails via 2px bottom underlines, and display fees transparently."}
              </p>
            </div>
            <div
              style={{ backgroundColor: "var(--abb-rausch-soft)" }}
              className="min-w-0 rounded-[12px] p-4"
            >
              <div className="font-semibold text-[var(--abb-rausch-ink)]">
                {isZh ? "✕ 禁止过度装饰 (DON'T)" : "✕ ANTI-SLOP REDLINES (DON'T)"}
              </div>
              <p className="mt-1 leading-relaxed text-[var(--abb-ink-secondary)]">
                {isZh
                  ? "禁止给普通房源卡片套灰底框或厚重投影，禁止大面积把导航栏和标签刷成珊瑚粉，禁止使用未授权 Bélo 商标。"
                  : "Never wrap resting listing cards in heavy drop-shadow boxes, never flood headers with Rausch Coral, and never copy the Bélo trademark."}
              </p>
            </div>
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[var(--abb-ink-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <AbbIcon icon={Calendar} size="xs" />
            {isZh ? "Airbnb 旅居克制设计体系" : "Airbnb Hospitality Design Language"}
          </span>
          <span style={{ fontFamily: "var(--abb-font-mono)" }}>TN-BRAND-013</span>
        </footer>
      </div>
    </div>
  );
}

export default AirbnbPrimitivesDemo;
