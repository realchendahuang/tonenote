import {
  AlertCircle,
  BookHeart,
  Cake,
  CalendarHeart,
  Candy,
  CloudSun,
  Coffee,
  Flower2,
  Gift,
  Heart,
  Mail,
  MoonStar,
  Palette,
  RotateCcw,
  Smile,
  Sparkles,
  Star,
  Sticker,
  Wand2,
} from "lucide-react";
import * as React from "react";

export type KwpLocale = "zh" | "en";
export type KwpFlavor = "cream" | "strawberry" | "lavender" | "mint" | "lemon";
export type KwpStickerId =
  | "strawberry"
  | "mochi"
  | "star"
  | "cloud"
  | "ribbon"
  | "boba"
  | "melon"
  | "moon";

export const KWP_STICKERS: Array<{
  id: KwpStickerId;
  flavor: KwpFlavor;
  label: { zh: string; en: string };
}> = [
  { id: "strawberry", flavor: "strawberry", label: { zh: "草莓奶糖", en: "Strawberry" } },
  { id: "mochi", flavor: "cream", label: { zh: "软萌麻薯", en: "Mochi Pal" } },
  { id: "star", flavor: "lemon", label: { zh: "奶油星星", en: "Butter Star" } },
  { id: "cloud", flavor: "lavender", label: { zh: "棉花云朵", en: "Fluffy Cloud" } },
  { id: "ribbon", flavor: "strawberry", label: { zh: "甜心丝带", en: "Candy Bow" } },
  { id: "boba", flavor: "lemon", label: { zh: "珍珠奶茶", en: "Boba Cup" } },
  { id: "melon", flavor: "mint", label: { zh: "薄荷甜瓜", en: "Mint Melon" } },
  { id: "moon", flavor: "lavender", label: { zh: "晚安弯月", en: "Sleepy Moon" } },
];

const FLAVOR_BG: Record<KwpFlavor, string> = {
  cream: "var(--kwp-bg-surface)",
  strawberry: "var(--kwp-strawberry)",
  lavender: "var(--kwp-lavender)",
  mint: "var(--kwp-mint)",
  lemon: "var(--kwp-lemon)",
};

/**
 * Clean-room MochiPop Studio smiling mochi mascot emblem (zero trademarked IP).
 */
export function KwpMochiMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M8 31C8 19.5 14.5 13 24 13C33.5 13 40 19.5 40 31C40 37 35 40 24 40C13 40 8 37 8 31Z"
        fill="var(--kwp-bg-surface)"
        stroke="var(--kwp-border)"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="26.5" r="2.2" fill="var(--kwp-border)" />
      <circle cx="30" cy="26.5" r="2.2" fill="var(--kwp-border)" />
      <ellipse cx="14" cy="30" rx="2.7" ry="1.6" fill="var(--kwp-pink)" />
      <ellipse cx="34" cy="30" rx="2.7" ry="1.6" fill="var(--kwp-pink)" />
      <path
        d="M21 29.5C22.2 31.6 25.8 31.6 27 29.5"
        stroke="var(--kwp-border)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M24 4.5L25.6 9L30 10.6L25.6 12.2L24 16.7L22.4 12.2L18 10.6L22.4 9L24 4.5Z"
        fill="var(--kwp-lemon)"
        stroke="var(--kwp-border)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * 4-Point Pastel Sparkle Star SVG.
 */
export function KwpSparkleSvg({
  className = "h-5 w-5",
  twinkle = false,
  fill = "var(--kwp-lemon)",
}: {
  className?: string;
  twinkle?: boolean;
  fill?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={`${twinkle ? "kwp-sparkle-twinkle" : ""} ${className}`}
      aria-hidden="true"
    >
      <path
        d="M16 2.5L19.4 12.6L29.5 16L19.4 19.4L16 29.5L12.6 19.4L2.5 16L12.6 12.6L16 2.5Z"
        fill={fill}
        stroke="var(--kwp-border)"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * 8 Clean-Room Chunky-Outlined Pastel SVG Stickers.
 */
export function KwpStickerArt({
  kind,
  className = "h-10 w-10",
}: {
  kind: KwpStickerId;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      {kind === "strawberry" ? (
        <>
          <path
            d="M24 12C15 12 10 18.5 12 27.5C13.6 34.8 19.2 41 24 41C28.8 41 34.4 34.8 36 27.5C38 18.5 33 12 24 12Z"
            fill="var(--kwp-pink)"
            stroke="var(--kwp-border)"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path
            d="M17 13C19.5 8 28.5 8 31 13L27.5 16.5L24 13.5L20.5 16.5L17 13Z"
            fill="var(--kwp-mint-accent)"
            stroke="var(--kwp-border)"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <circle cx="19" cy="24" r="1.4" fill="var(--kwp-lemon)" />
          <circle cx="29" cy="24" r="1.4" fill="var(--kwp-lemon)" />
          <circle cx="24" cy="31" r="1.4" fill="var(--kwp-lemon)" />
          <circle cx="21" cy="35" r="1.2" fill="var(--kwp-lemon)" />
          <circle cx="27" cy="35" r="1.2" fill="var(--kwp-lemon)" />
        </>
      ) : kind === "mochi" ? (
        <>
          <path
            d="M9 31C9 20 15 14 24 14C33 14 39 20 39 31C39 36.5 34.5 39 24 39C13.5 39 9 36.5 9 31Z"
            fill="var(--kwp-strawberry)"
            stroke="var(--kwp-border)"
            strokeWidth="2.6"
          />
          <circle cx="18.5" cy="26.5" r="2" fill="var(--kwp-border)" />
          <circle cx="29.5" cy="26.5" r="2" fill="var(--kwp-border)" />
          <path
            d="M21 29.5C22.2 31.4 25.8 31.4 27 29.5"
            stroke="var(--kwp-border)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </>
      ) : kind === "star" ? (
        <>
          <path
            d="M24 6L29.2 17.5L41.5 19L32.2 27.6L34.8 40L24 33.8L13.2 40L15.8 27.6L6.5 19L18.8 17.5L24 6Z"
            fill="var(--kwp-lemon)"
            stroke="var(--kwp-border)"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <circle cx="20.5" cy="23.5" r="1.6" fill="var(--kwp-border)" />
          <circle cx="27.5" cy="23.5" r="1.6" fill="var(--kwp-border)" />
          <path
            d="M22.2 27C23.1 28.2 24.9 28.2 25.8 27"
            stroke="var(--kwp-border)"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </>
      ) : kind === "cloud" ? (
        <>
          <path
            d="M14 35H34C38.5 35 41.5 32 41.5 28C41.5 24.4 39 21.6 35.5 21.1C34.4 15.8 29.8 12 24.2 12C18.5 12 13.8 16 13 21.4C9.5 22 6.5 24.8 6.5 28.3C6.5 32.2 9.8 35 14 35Z"
            fill="var(--kwp-lavender)"
            stroke="var(--kwp-border)"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <circle cx="19.5" cy="25.5" r="1.8" fill="var(--kwp-border)" />
          <circle cx="28.5" cy="25.5" r="1.8" fill="var(--kwp-border)" />
          <path
            d="M22 28.5C23 29.8 25 29.8 26 28.5"
            stroke="var(--kwp-border)"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </>
      ) : kind === "ribbon" ? (
        <>
          <path
            d="M24 24L10 14C7.5 18 7.5 28 10 32L24 24Z"
            fill="var(--kwp-pink)"
            stroke="var(--kwp-border)"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path
            d="M24 24L38 14C40.5 18 40.5 28 38 32L24 24Z"
            fill="var(--kwp-pink)"
            stroke="var(--kwp-border)"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path
            d="M21 27L15 39L22 36L24 28"
            fill="var(--kwp-strawberry)"
            stroke="var(--kwp-border)"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M27 27L33 39L26 36L24 28"
            fill="var(--kwp-strawberry)"
            stroke="var(--kwp-border)"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <circle
            cx="24"
            cy="24"
            r="5"
            fill="var(--kwp-lemon)"
            stroke="var(--kwp-border)"
            strokeWidth="2.5"
          />
        </>
      ) : kind === "boba" ? (
        <>
          <path d="M24 7V15" stroke="var(--kwp-border)" strokeWidth="3.2" strokeLinecap="round" />
          <path
            d="M14 17H34L31.5 39H16.5L14 17Z"
            fill="var(--kwp-lemon)"
            stroke="var(--kwp-border)"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path d="M12 17H36" stroke="var(--kwp-border)" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="20" cy="34" r="2.2" fill="var(--kwp-border)" />
          <circle cx="26" cy="35" r="2.2" fill="var(--kwp-border)" />
          <circle cx="28" cy="30" r="2.1" fill="var(--kwp-border)" />
        </>
      ) : kind === "melon" ? (
        <>
          <path
            d="M9 28C9 18 16 11 24 11C32 11 39 18 39 28H9Z"
            fill="var(--kwp-mint)"
            stroke="var(--kwp-border)"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path
            d="M9 28C9 34 15.5 38 24 38C32.5 38 39 34 39 28H9Z"
            fill="var(--kwp-mint-accent)"
            stroke="var(--kwp-border)"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <circle cx="19.5" cy="21.5" r="1.7" fill="var(--kwp-border)" />
          <circle cx="28.5" cy="21.5" r="1.7" fill="var(--kwp-border)" />
        </>
      ) : (
        <>
          <path
            d="M30 10C20.5 11.5 14 19.5 15.5 29C17 37.5 25.5 41.5 34 38.5C27.5 37.5 23 32 23 25C23 18.5 25.5 13.5 30 10Z"
            fill="var(--kwp-lemon)"
            stroke="var(--kwp-border)"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path
            d="M35 13L36.3 16.5L39.8 17.8L36.3 19.1L35 22.6L33.7 19.1L30.2 17.8L33.7 16.5L35 13Z"
            fill="var(--kwp-pink)"
            stroke="var(--kwp-border)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </>
      )}
    </svg>
  );
}

/**
 * Calibrated 2.2px Rounded Gel-Pen Icon wrapper over lucide-react.
 */
export type KwpIconSize = "xs" | "sm" | "md" | "lg";

const KWP_ICON_SPEC: Record<KwpIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 2.3 },
  sm: { px: 16, stroke: 2.2 },
  md: { px: 18, stroke: 2.1 },
  lg: { px: 22, stroke: 2.0 },
};

export function KwpIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: KwpIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = KWP_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * 3-Dot Bouncing Candy Mochi Loader (honors prefers-reduced-motion).
 */
export function KwpLoader({
  size = "sm",
  label,
  className = "",
}: {
  size?: "xs" | "sm" | "md";
  label?: string;
  className?: string;
}) {
  const dotDim = size === "xs" ? "h-2 w-2" : size === "md" ? "h-3 w-3" : "h-2.5 w-2.5";
  const fills = ["var(--kwp-pink)", "var(--kwp-violet)", "var(--kwp-mint-accent)"];
  return (
    <span
      role="status"
      aria-live="polite"
      className={`inline-flex items-center gap-2 text-xs font-bold text-[var(--kwp-ink)] ${className}`}
    >
      <span className="inline-flex items-center gap-1" aria-hidden="true">
        {fills.map((bg, i) => (
          <span
            key={bg}
            style={{
              backgroundColor: bg,
              borderColor: "var(--kwp-border)",
              animationDelay: `${i * 120}ms`,
            }}
            className={`kwp-loader-dot rounded-full border-[1.5px] ${dotDim}`}
          />
        ))}
      </span>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

/**
 * Chunky 2.5px Warm-Cocoa Bordered Pastel Card with 0 4px 0 Jelly Shadow.
 */
export function KwpCard({
  flavor = "cream",
  dotted = false,
  className = "",
  children,
}: {
  flavor?: KwpFlavor;
  dotted?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{ backgroundColor: FLAVOR_BG[flavor] }}
      className={`kwp-jelly min-w-0 overflow-hidden p-4 sm:p-5 ${dotted ? "kwp-grid-paper" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Bouncy Candy Pill Badge.
 */
export function KwpBadge({
  flavor = "strawberry",
  sparkle = false,
  className = "",
  children,
}: {
  flavor?: KwpFlavor;
  sparkle?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      style={{
        backgroundColor: FLAVOR_BG[flavor],
        borderColor: "var(--kwp-border)",
        color: "var(--kwp-ink)",
        boxShadow: "0 2px 0 var(--kwp-shadow-color)",
      }}
      className={`kwp-mono inline-flex items-center gap-1.5 rounded-full border-[2px] px-2.5 py-0.5 text-[10px] font-bold tracking-[0.06em] uppercase ${className}`}
    >
      {sparkle ? <KwpSparkleSvg className="h-3 w-3 shrink-0" /> : null}
      {children}
    </span>
  );
}

/**
 * Bouncy Jelly Pill Button with full 7-state boundaries (loading, disabled, active, focus-visible).
 */
export interface KwpButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "pink" | "violet" | "strawberry" | "lavender" | "mint" | "lemon" | "cream";
  size?: "xs" | "sm" | "md";
  loading?: boolean;
  active?: boolean;
}

export function KwpButton({
  variant = "pink",
  size = "md",
  loading = false,
  active = false,
  disabled,
  className = "",
  children,
  ...props
}: KwpButtonProps) {
  const isDisabled = Boolean(disabled || loading);

  const sizeClass =
    size === "xs"
      ? "h-7 px-3 text-[11px] gap-1.5"
      : size === "sm"
        ? "h-9 px-4 text-xs gap-1.5"
        : "h-10 px-5 text-sm gap-2";

  const palette: Record<string, React.CSSProperties> = {
    pink: {
      backgroundColor: "var(--kwp-pink-fill)",
      color: "var(--kwp-on-pink)",
    },
    violet: {
      backgroundColor: "var(--kwp-violet-fill)",
      color: "var(--kwp-on-violet)",
    },
    strawberry: {
      backgroundColor: "var(--kwp-strawberry)",
      color: "var(--kwp-ink)",
    },
    lavender: {
      backgroundColor: "var(--kwp-lavender)",
      color: "var(--kwp-ink)",
    },
    mint: {
      backgroundColor: "var(--kwp-mint)",
      color: "var(--kwp-ink)",
    },
    lemon: {
      backgroundColor: "var(--kwp-lemon)",
      color: "var(--kwp-ink)",
    },
    cream: {
      backgroundColor: "var(--kwp-bg-surface)",
      color: "var(--kwp-ink)",
    },
  };

  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-busy={loading || undefined}
      aria-pressed={active || undefined}
      style={{
        ...palette[variant],
        ...(active
          ? {
              transform: "translateY(2px)",
              boxShadow: "var(--kwp-shadow-jelly-press)",
            }
          : {}),
      }}
      className={[
        "kwp-btn kwp-display inline-flex cursor-pointer items-center justify-center font-bold select-none",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kwp-pink)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <KwpLoader size="xs" /> : null}
      {children}
    </button>
  );
}

/**
 * Chunky Stationery Input with accessible error state (aria-invalid & role="alert").
 */
export interface KwpInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export function KwpInput({ id, label, error, hint, className = "", ...props }: KwpInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0">
      {label ? (
        <label
          htmlFor={inputId}
          className="kwp-display mb-1.5 block text-xs font-bold tracking-[0.02em] text-[var(--kwp-ink)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        style={{
          backgroundColor: error ? "var(--kwp-error-bg)" : "var(--kwp-bg-surface)",
          borderColor: error ? "var(--kwp-error)" : "var(--kwp-border)",
          color: "var(--kwp-ink)",
          borderWidth: "var(--kwp-border-w)",
          borderRadius: "var(--kwp-radius-input)",
          boxShadow: "0 3px 0 var(--kwp-shadow-color)",
        }}
        className={[
          "kwp-transition h-10 w-full px-3.5 text-sm font-semibold placeholder:text-[var(--kwp-ink-muted)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kwp-pink)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 inline-flex items-start gap-1.5 text-xs font-bold text-[var(--kwp-error-text)]"
        >
          <KwpIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-1 text-[11px] font-semibold text-[var(--kwp-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Candy Capsule Switch Toggle.
 */
export function KwpToggle({
  checked,
  onChange,
  label,
  description,
  flavor = "strawberry",
  disabled = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
  flavor?: "strawberry" | "lavender" | "mint" | "lemon";
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      style={{
        backgroundColor: checked ? FLAVOR_BG[flavor] : "var(--kwp-bg-surface)",
        borderColor: "var(--kwp-border)",
        borderWidth: "var(--kwp-border-w)",
        boxShadow: "var(--kwp-shadow-jelly-sm)",
      }}
      className={[
        "kwp-transition flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 text-left",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kwp-pink)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
      ].join(" ")}
    >
      <div className="min-w-0">
        <div className="kwp-display text-sm font-bold text-[var(--kwp-ink)]">{label}</div>
        {description ? (
          <div className="mt-0.5 text-xs text-[var(--kwp-ink-muted)]">{description}</div>
        ) : null}
      </div>
      <div
        style={{
          backgroundColor: checked ? "var(--kwp-pink)" : "var(--kwp-bg-elevated)",
          borderColor: "var(--kwp-border)",
          borderWidth: "2px",
        }}
        className="relative flex h-7 w-13 shrink-0 items-center rounded-full p-0.5 transition-colors"
      >
        <span
          style={{
            backgroundColor: "var(--kwp-bg-surface)",
            borderColor: "var(--kwp-border)",
            borderWidth: "2px",
            transform: checked ? "translateX(24px)" : "translateX(0px)",
          }}
          className="flex h-5 w-5 items-center justify-center rounded-full transition-transform duration-200"
        >
          <span
            style={{
              backgroundColor: checked ? "var(--kwp-lemon-accent)" : "var(--kwp-border-soft)",
            }}
            className="h-2 w-2 rounded-full"
          />
        </span>
      </div>
    </button>
  );
}

/**
 * Bouncy Pastel Pill Tab Bar.
 */
export function KwpTabs<T extends string>({
  items,
  value,
  onChange,
}: {
  items: Array<{ id: T; label: string; flavor?: KwpFlavor; count?: number }>;
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div role="tablist" className="flex flex-wrap items-center gap-2">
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
              backgroundColor: active
                ? FLAVOR_BG[item.flavor ?? "strawberry"]
                : "var(--kwp-bg-surface)",
              borderColor: "var(--kwp-border)",
              borderWidth: "2px",
              color: "var(--kwp-ink)",
              boxShadow: active
                ? "var(--kwp-shadow-jelly-press)"
                : "0 2.5px 0 var(--kwp-shadow-color)",
              transform: active ? "translateY(1.5px)" : "translateY(0)",
            }}
            className={[
              "kwp-display inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kwp-pink)]",
            ].join(" ")}
          >
            <span>{item.label}</span>
            {item.count !== undefined ? (
              <span className="kwp-mono text-[10px] opacity-80">({item.count})</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

/* ==========================================================================
 * Bilingual Primitives Showcase Lab (Default Export)
 * ========================================================================== */
export default function KawaiiPastelPrimitivesDemo({ locale = "zh" }: { locale?: KwpLocale }) {
  const isZh = locale === "zh";
  const [selectedSticker, setSelectedSticker] = React.useState<KwpStickerId>("strawberry");
  const [stamping, setStamping] = React.useState(false);
  const [sparkleMode, setSparkleMode] = React.useState(true);
  const [soundPop, setSoundPop] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState<"stickers" | "cards" | "pills">("stickers");
  const [clubHandle, setClubHandle] = React.useState("mochi");
  const [bounceOpen, setBounceOpen] = React.useState(false);
  const [bounceRun, setBounceRun] = React.useState(0);

  const handleError = !clubHandle.startsWith("@mochi_");

  const ICON_ITEMS = [
    { icon: Sparkles, label: "Sparkle" },
    { icon: Heart, label: "Love" },
    { icon: Star, label: "Star" },
    { icon: Sticker, label: "Sticker" },
    { icon: Candy, label: "Candy" },
    { icon: Cake, label: "Cake" },
    { icon: Coffee, label: "Boba" },
    { icon: BookHeart, label: "Diary" },
    { icon: CalendarHeart, label: "Mood" },
    { icon: CloudSun, label: "Sunny" },
    { icon: MoonStar, label: "Cozy" },
    { icon: Flower2, label: "Bloom" },
    { icon: Gift, label: "Pack" },
    { icon: Mail, label: "Letter" },
    { icon: Smile, label: "Happy" },
    { icon: Palette, label: "Pastel" },
  ];

  const MOTION_TRACKS = [
    {
      id: "press",
      code: "--kwp-dur-press",
      label: isZh ? "果冻按钮 Q 弹按压" : "Jelly Button Press Squish",
      spec: "140ms · cubic-bezier(0.34, 1.56, 0.64, 1)",
      ms: 140,
      bg: "var(--kwp-pink)",
    },
    {
      id: "pop",
      code: "--kwp-dur-pop",
      label: isZh ? "糖果贴纸弹跳盖章" : "Candy Sticker Pop Stamp",
      spec: "240ms · cubic-bezier(0.34, 1.56, 0.64, 1)",
      ms: 240,
      bg: "var(--kwp-violet)",
    },
    {
      id: "settle",
      code: "--kwp-dur-settle",
      label: isZh ? "手账卡片回弹落位" : "Journal Card Spring Settle",
      spec: "360ms · cubic-bezier(0.34, 1.56, 0.64, 1)",
      ms: 360,
      bg: "var(--kwp-mint-accent)",
    },
  ];

  return (
    <div className="kwp-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1160px] space-y-10 px-4 py-8 sm:px-8 sm:py-12">
        {/* Header */}
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <div className="mb-2.5 flex flex-wrap items-center gap-2">
              <KwpBadge flavor="strawberry" sparkle>
                MOCHIPOP STUDIO · LAB
              </KwpBadge>
              <KwpBadge flavor="lemon">2.5PX COCOA · 0 4PX 0 JELLY</KwpBadge>
            </div>
            <h1 className="kwp-display text-3xl font-bold sm:text-4xl">
              {isZh ? "原宿糖果波普原语实验室" : "Kawaii Pastel Primitives Lab"}
            </h1>
            <p className="mt-2 max-w-2xl text-sm font-semibold text-[var(--kwp-ink-secondary)]">
              {isZh
                ? "草莓奶霜、薰衣草奶油、薄荷苏打与奶油柠檬四味粉彩系统，搭配 2.5px 暖可可描边、软弹果冻投影与原创 SVG 贴纸库。"
                : "Strawberry milk, lavender cream, mint soda, and butter lemon cards framed in chunky 2.5px cocoa borders, 0 4px 0 jelly shadows, and custom SVG stickers."}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <KwpSparkleSvg className="h-6 w-6" twinkle />
            <KwpMochiMark className="h-12 w-12" />
          </div>
        </header>

        {/* SECTION 01: 4-Flavor Pastel Cards & Sticker Sheet */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="kwp-display text-xl font-bold">
              {isZh
                ? "01 · 四味粉彩卡面与 8 枚原创贴纸盒"
                : "01 · FOUR PASTEL FLAVORS & SVG STICKER SHEET"}
            </h2>
            <KwpBadge flavor="mint" sparkle>
              {isZh ? "点击任意贴纸预览盖章" : "CLICK ANY STICKER TO PREVIEW"}
            </KwpBadge>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {(
              [
                {
                  flavor: "strawberry" as const,
                  name: isZh ? "草莓奶霜" : "Strawberry Milk",
                  hex: "#FFE0EC",
                },
                {
                  flavor: "lavender" as const,
                  name: isZh ? "薰衣草奶油" : "Lavender Cream",
                  hex: "#F3E8FF",
                },
                { flavor: "mint" as const, name: isZh ? "薄荷苏打" : "Mint Soda", hex: "#DBFAE9" },
                {
                  flavor: "lemon" as const,
                  name: isZh ? "奶油柠檬" : "Butter Lemon",
                  hex: "#FEF3C7",
                },
              ] as const
            ).map((swatch) => (
              <KwpCard key={swatch.flavor} flavor={swatch.flavor} className="p-3.5">
                <div className="kwp-display text-sm font-bold">{swatch.name}</div>
                <div className="kwp-mono mt-1 text-[11px] font-bold text-[var(--kwp-ink-muted)]">
                  {swatch.hex}
                </div>
              </KwpCard>
            ))}
          </div>

          <KwpCard flavor="cream" dotted>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
              {KWP_STICKERS.map((sticker) => {
                const active = sticker.id === selectedSticker;
                return (
                  <button
                    key={sticker.id}
                    type="button"
                    onClick={() => setSelectedSticker(sticker.id)}
                    style={{
                      backgroundColor: FLAVOR_BG[sticker.flavor],
                      borderColor: "var(--kwp-border)",
                      borderWidth: "2.5px",
                      boxShadow: active
                        ? "var(--kwp-shadow-jelly-press)"
                        : "var(--kwp-shadow-jelly-sm)",
                      transform: active ? "translateY(2px)" : "translateY(0)",
                    }}
                    className="kwp-transition flex cursor-pointer flex-col items-center gap-1.5 rounded-2xl p-3 text-center focus-visible:outline-2 focus-visible:outline-[var(--kwp-pink)]"
                  >
                    <KwpStickerArt kind={sticker.id} className="h-10 w-10" />
                    <span className="kwp-display text-[11px] font-bold">
                      {isZh ? sticker.label.zh : sticker.label.en}
                    </span>
                  </button>
                );
              })}
            </div>
          </KwpCard>
        </section>

        {/* SECTION 02: 7-State Jelly Control Boundaries */}
        <KwpCard flavor="lavender">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="kwp-display text-xl font-bold">
              {isZh
                ? "02 · 7 态果冻按钮与表单校验边界"
                : "02 · 7-STATE JELLY CONTROLS & VALIDATION"}
            </h2>
            <KwpTabs
              value={activeTab}
              onChange={setActiveTab}
              items={[
                {
                  id: "stickers",
                  label: isZh ? "贴纸控" : "Stickers",
                  flavor: "strawberry",
                  count: 8,
                },
                { id: "cards", label: isZh ? "手账卡" : "Cards", flavor: "mint", count: 4 },
                { id: "pills", label: isZh ? "糖果胶囊" : "Pills", flavor: "lemon", count: 6 },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="min-w-0 space-y-4 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <KwpButton variant="pink">{isZh ? "草莓主按钮" : "Berry Primary"}</KwpButton>
                <KwpButton variant="violet">{isZh ? "薰衣草甜心" : "Lavender CTA"}</KwpButton>
                <KwpButton variant="mint">{isZh ? "薄荷苏打" : "Mint Soda"}</KwpButton>
                <KwpButton variant="lemon">{isZh ? "奶油柠檬" : "Butter Lemon"}</KwpButton>
                <KwpButton
                  variant="strawberry"
                  loading={stamping}
                  onClick={() => setStamping((v) => !v)}
                >
                  {stamping
                    ? isZh
                      ? "贴纸印刷中..."
                      : "Stamping..."
                    : isZh
                      ? "切换加载态"
                      : "Toggle Loading"}
                </KwpButton>
                <KwpButton variant="cream" disabled>
                  {isZh ? "锁定禁用" : "Disabled"}
                </KwpButton>
              </div>

              <KwpLoader label={isZh ? "正在打发草莓奶霜..." : "Whipping strawberry milk..."} />

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <KwpToggle
                  checked={sparkleMode}
                  onChange={setSparkleMode}
                  flavor="lemon"
                  label={isZh ? "星光闪烁装饰" : "Sparkle Twinkle"}
                  description={isZh ? "在贴纸卡片四角显示闪星" : "Show twinkling corner stars"}
                />
                <KwpToggle
                  checked={soundPop}
                  onChange={setSoundPop}
                  flavor="mint"
                  label={isZh ? "果冻盖章音效" : "Jelly Pop Sound"}
                  description={isZh ? "贴纸落纸时播放软弹气泡音" : "Soft bubble sound on stamp"}
                />
              </div>
            </div>

            <div className="min-w-0 space-y-3 lg:col-span-6">
              <KwpInput
                label={
                  isZh
                    ? "麻薯波普会员昵称（含实时报错边界）"
                    : "MOCHIPOP HANDLE (LIVE ERROR BOUNDARY)"
                }
                value={clubHandle}
                onChange={(e) => setClubHandle(e.target.value)}
                error={
                  handleError
                    ? isZh
                      ? "会员昵称请以 @mochi_ 开头（例如 @mochi_berry）。"
                      : "Club handle must start with @mochi_ (e.g. @mochi_berry)."
                    : undefined
                }
                hint={
                  isZh
                    ? "输入 @mochi_yumi 即可消除校验提示"
                    : "Enter @mochi_yumi to clear validation"
                }
              />
              <KwpInput
                label={isZh ? "贴纸包批次号（禁用态）" : "PACK SERIAL (DISABLED STATE)"}
                value="MOCHI-2026-PACK-080"
                disabled
                onChange={() => {}}
              />
            </div>
          </div>
        </KwpCard>

        {/* SECTION 03: 2.2px Rounded Gel-Pen Icons & Jelly Bounce Motion Lab */}
        <KwpCard flavor="mint">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="kwp-display text-xl font-bold">
              {isZh
                ? "03 · 2.2px 圆润彩笔图标与果冻回弹动效"
                : "03 · 2.2PX GEL-PEN ICONS & JELLY MOTION"}
            </h2>
            <KwpButton
              size="sm"
              variant="pink"
              onClick={() => {
                setBounceOpen((v) => !v);
                setBounceRun((r) => r + 1);
              }}
            >
              <KwpIcon icon={bounceOpen ? RotateCcw : Wand2} size="xs" />
              <span>{isZh ? "触发果冻回弹" : "Trigger Jelly Bounce"}</span>
            </KwpButton>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="grid min-w-0 grid-cols-4 gap-2 sm:grid-cols-8 lg:col-span-7">
              {ICON_ITEMS.map((item) => (
                <div
                  key={item.label}
                  style={{
                    backgroundColor: "var(--kwp-bg-surface)",
                    borderColor: "var(--kwp-border)",
                    borderWidth: "2px",
                    boxShadow: "0 2.5px 0 var(--kwp-shadow-color)",
                  }}
                  className="flex flex-col items-center justify-center gap-1 rounded-2xl p-2.5 text-center"
                >
                  <KwpIcon icon={item.icon} size="md" className="text-[var(--kwp-ink)]" />
                  <span className="kwp-mono text-[9px] font-bold text-[var(--kwp-ink-muted)]">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="min-w-0 space-y-3 lg:col-span-5">
              {MOTION_TRACKS.map((track) => (
                <div
                  key={`${track.id}-${bounceRun}`}
                  style={{
                    backgroundColor: "var(--kwp-bg-surface)",
                    borderColor: "var(--kwp-border)",
                    borderWidth: "2px",
                  }}
                  className="rounded-2xl p-3"
                >
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span className="kwp-mono text-[11px] font-bold text-[var(--kwp-pink-text)]">
                      {track.code}
                    </span>
                    <span className="kwp-display text-xs font-bold">{track.label}</span>
                  </div>
                  <div className="kwp-mono mb-2 text-[10px] text-[var(--kwp-ink-muted)]">
                    {track.spec}
                  </div>
                  <div
                    style={{
                      backgroundColor: "var(--kwp-bg-elevated)",
                      borderColor: "var(--kwp-border)",
                      borderWidth: "2px",
                    }}
                    className="h-4 w-full overflow-hidden rounded-full"
                  >
                    <div
                      style={{
                        backgroundColor: track.bg,
                        width: bounceOpen ? "86%" : "18%",
                        transitionProperty: "width",
                        transitionDuration: `${track.ms}ms`,
                        transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
                      }}
                      className="h-full rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </KwpCard>
      </div>
    </div>
  );
}
