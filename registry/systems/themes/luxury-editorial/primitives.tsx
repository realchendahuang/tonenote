import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bookmark,
  Columns,
  Compass,
  Feather,
  Frame,
  Layers,
  Minus,
  Play,
  RotateCcw,
  Scissors,
  Sparkles,
  Type,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room Maison Broadsheet Crest: razor hairline geometry with Champagne Gold pivot.
 */
export function LuxuryCrestMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <rect x="1" y="1" width="26" height="26" stroke="currentColor" strokeWidth="1" />
      <rect x="4" y="4" width="20" height="20" stroke="var(--lux-gold)" strokeWidth="0.75" />
      <path d="M14 5L22 14L14 23L6 14L14 5Z" stroke="currentColor" strokeWidth="1" />
      <line x1="14" y1="5" x2="14" y2="23" stroke="var(--lux-gold)" strokeWidth="0.85" />
      <circle cx="14" cy="14" r="2" fill="var(--lux-bordeaux)" />
    </svg>
  );
}

/**
 * Signature Double-Rule Broadsheet Masthead divider:
 * 3px solid heavy bar over 1px solid hairline separated by a crisp 3px channel.
 */
export function LuxuryDoubleRule({
  variant = "classic",
  className = "",
}: {
  variant?: "classic" | "gold" | "inverted";
  className?: string;
}) {
  const heavyColor = variant === "gold" ? "var(--lux-gold)" : "var(--lux-rule)";
  const thinColor =
    variant === "gold"
      ? "var(--lux-rule)"
      : variant === "inverted"
        ? "var(--lux-gold)"
        : "var(--lux-rule)";

  if (variant === "classic") {
    return (
      <div className={`lux-double-rule-top lux-rule-draw w-full ${className}`} aria-hidden="true" />
    );
  }

  return (
    <div className={`w-full ${className}`} aria-hidden="true">
      {variant === "inverted" ? (
        <div className="lux-double-rule-bottom w-full" />
      ) : (
        <>
          <div style={{ height: "3px", backgroundColor: heavyColor }} className="w-full" />
          <div className="h-[3px]" />
          <div style={{ height: "1px", backgroundColor: thinColor }} className="w-full" />
        </>
      )}
    </div>
  );
}

/**
 * Calibrated 1.25px Ultra-Fine Editorial Hairline Icon wrapper over lucide-react.
 */
export type LuxuryIconSize = "xs" | "sm" | "md" | "lg";

const LUX_ICON_SPEC: Record<LuxuryIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.35 },
  sm: { px: 16, stroke: 1.25 },
  md: { px: 18, stroke: 1.25 },
  lg: { px: 22, stroke: 1.15 },
};

export function LuxuryIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: LuxuryIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = LUX_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Clean-room Museum Engraving SVG Plates for Editorial Spreads & Lookbooks.
 */
export type LuxuryPlateKind =
  | "colonnade"
  | "drapery"
  | "plinth"
  | "staircase"
  | "botanical"
  | "atelier";

export function LuxuryEditorialPlate({
  kind,
  aspect = "portrait",
  plateCode,
  className = "",
}: {
  kind: LuxuryPlateKind;
  aspect?: "portrait" | "landscape" | "square";
  plateCode?: string;
  className?: string;
}) {
  const aspectClass =
    aspect === "landscape"
      ? "aspect-[16/10]"
      : aspect === "square"
        ? "aspect-square"
        : "aspect-[4/5]";

  const renderArtwork = () => {
    switch (kind) {
      case "colonnade":
        return (
          <svg viewBox="0 0 320 400" fill="none" className="h-full w-full" aria-hidden="true">
            <rect width="320" height="400" fill="var(--lux-bg-surface)" />
            <rect
              x="20"
              y="20"
              width="280"
              height="360"
              stroke="var(--lux-rule-subtle)"
              strokeWidth="1"
            />
            <line x1="20" y1="312" x2="300" y2="312" stroke="var(--lux-ink)" strokeWidth="1" />
            <line x1="20" y1="92" x2="300" y2="92" stroke="var(--lux-ink)" strokeWidth="1" />
            <path
              d="M72 312V168C72 132 100 108 134 108C168 108 196 132 196 168V312"
              stroke="var(--lux-ink)"
              strokeWidth="1.25"
            />
            <path
              d="M134 312V188C134 160 156 140 184 140C212 140 234 160 234 188V312"
              stroke="var(--lux-gold)"
              strokeWidth="1"
            />
            <rect x="52" y="92" width="20" height="220" stroke="var(--lux-ink)" strokeWidth="1" />
            <rect x="196" y="92" width="20" height="220" stroke="var(--lux-ink)" strokeWidth="1" />
            <rect x="248" y="92" width="20" height="220" stroke="var(--lux-ink)" strokeWidth="1" />
            <circle cx="134" cy="170" r="26" stroke="var(--lux-bordeaux)" strokeWidth="1" />
            <line
              x1="134"
              y1="92"
              x2="134"
              y2="352"
              stroke="var(--lux-rule-subtle)"
              strokeWidth="0.75"
              strokeDasharray="3 4"
            />
            <path d="M72 312L300 360" stroke="var(--lux-rule-subtle)" strokeWidth="0.85" />
          </svg>
        );
      case "drapery":
        return (
          <svg viewBox="0 0 320 400" fill="none" className="h-full w-full" aria-hidden="true">
            <rect width="320" height="400" fill="var(--lux-bg-surface)" />
            <rect
              x="20"
              y="20"
              width="280"
              height="360"
              stroke="var(--lux-rule-subtle)"
              strokeWidth="1"
            />
            <path d="M112 58C144 96 176 96 208 58" stroke="var(--lux-ink)" strokeWidth="1.25" />
            <path d="M112 58C104 142 96 226 78 344" stroke="var(--lux-ink)" strokeWidth="1.25" />
            <path d="M208 58C214 142 222 226 242 344" stroke="var(--lux-ink)" strokeWidth="1.25" />
            <path d="M138 78C136 168 122 254 114 344" stroke="var(--lux-gold)" strokeWidth="1" />
            <path d="M160 84C160 174 160 258 160 344" stroke="var(--lux-ink)" strokeWidth="1" />
            <path d="M182 78C186 168 198 254 206 344" stroke="var(--lux-gold)" strokeWidth="1" />
            <path
              d="M78 344C116 332 142 356 160 344C178 332 204 356 242 344"
              stroke="var(--lux-ink)"
              strokeWidth="1.25"
            />
            <line
              x1="60"
              y1="158"
              x2="260"
              y2="158"
              stroke="var(--lux-bordeaux)"
              strokeWidth="0.9"
            />
            <circle cx="160" cy="158" r="4" fill="var(--lux-bordeaux)" />
          </svg>
        );
      case "plinth":
        return (
          <svg viewBox="0 0 320 400" fill="none" className="h-full w-full" aria-hidden="true">
            <rect width="320" height="400" fill="var(--lux-bg-surface)" />
            <rect
              x="20"
              y="20"
              width="280"
              height="360"
              stroke="var(--lux-rule-subtle)"
              strokeWidth="1"
            />
            <rect
              x="96"
              y="218"
              width="128"
              height="132"
              stroke="var(--lux-ink)"
              strokeWidth="1.25"
            />
            <line x1="96" y1="234" x2="224" y2="234" stroke="var(--lux-ink)" strokeWidth="1" />
            <ellipse cx="160" cy="148" rx="46" ry="62" stroke="var(--lux-ink)" strokeWidth="1.25" />
            <ellipse cx="160" cy="148" rx="22" ry="62" stroke="var(--lux-gold)" strokeWidth="0.9" />
            <line
              x1="114"
              y1="148"
              x2="206"
              y2="148"
              stroke="var(--lux-rule-subtle)"
              strokeWidth="0.85"
            />
            <line
              x1="160"
              y1="54"
              x2="160"
              y2="350"
              stroke="var(--lux-rule-subtle)"
              strokeWidth="0.75"
              strokeDasharray="2 4"
            />
            <rect
              x="132"
              y="264"
              width="56"
              height="44"
              stroke="var(--lux-gold)"
              strokeWidth="0.9"
            />
          </svg>
        );
      case "staircase":
        return (
          <svg viewBox="0 0 320 400" fill="none" className="h-full w-full" aria-hidden="true">
            <rect width="320" height="400" fill="var(--lux-bg-surface)" />
            <rect
              x="20"
              y="20"
              width="280"
              height="360"
              stroke="var(--lux-rule-subtle)"
              strokeWidth="1"
            />
            <path
              d="M64 336H256V300H218V264H180V228H142V192H104V156H64V336Z"
              stroke="var(--lux-ink)"
              strokeWidth="1.25"
            />
            <path d="M64 156L256 300" stroke="var(--lux-gold)" strokeWidth="1" />
            <circle cx="216" cy="116" r="44" stroke="var(--lux-ink)" strokeWidth="1.1" />
            <circle cx="216" cy="116" r="24" stroke="var(--lux-bordeaux)" strokeWidth="0.9" />
            <line
              x1="64"
              y1="116"
              x2="276"
              y2="116"
              stroke="var(--lux-rule-subtle)"
              strokeWidth="0.75"
            />
          </svg>
        );
      case "botanical":
        return (
          <svg viewBox="0 0 320 400" fill="none" className="h-full w-full" aria-hidden="true">
            <rect width="320" height="400" fill="var(--lux-bg-surface)" />
            <rect
              x="20"
              y="20"
              width="280"
              height="360"
              stroke="var(--lux-rule-subtle)"
              strokeWidth="1"
            />
            <path d="M160 338C158 242 156 172 178 72" stroke="var(--lux-ink)" strokeWidth="1.25" />
            <path
              d="M162 252C120 236 96 196 92 152C128 168 154 206 162 252Z"
              stroke="var(--lux-ink)"
              strokeWidth="1.1"
            />
            <path
              d="M166 206C206 194 234 154 242 110C202 126 174 162 166 206Z"
              stroke="var(--lux-gold)"
              strokeWidth="1.1"
            />
            <path
              d="M170 144C144 128 128 96 128 66C154 80 168 110 170 144Z"
              stroke="var(--lux-bordeaux)"
              strokeWidth="1"
            />
            <line x1="74" y1="338" x2="246" y2="338" stroke="var(--lux-ink)" strokeWidth="1" />
          </svg>
        );
      case "atelier":
        return (
          <svg viewBox="0 0 320 400" fill="none" className="h-full w-full" aria-hidden="true">
            <rect width="320" height="400" fill="var(--lux-bg-surface)" />
            <rect
              x="20"
              y="20"
              width="280"
              height="360"
              stroke="var(--lux-rule-subtle)"
              strokeWidth="1"
            />
            <rect
              x="52"
              y="56"
              width="216"
              height="288"
              stroke="var(--lux-ink)"
              strokeWidth="1.25"
            />
            <line
              x1="160"
              y1="56"
              x2="160"
              y2="344"
              stroke="var(--lux-rule-subtle)"
              strokeWidth="1"
            />
            <line
              x1="52"
              y1="200"
              x2="268"
              y2="200"
              stroke="var(--lux-rule-subtle)"
              strokeWidth="1"
            />
            <path d="M160 200A72 72 0 0 1 232 128" stroke="var(--lux-gold)" strokeWidth="1.1" />
            <path d="M160 200A72 72 0 0 0 88 272" stroke="var(--lux-bordeaux)" strokeWidth="1.1" />
            <rect x="116" y="128" width="88" height="144" stroke="var(--lux-ink)" strokeWidth="1" />
            <circle cx="160" cy="200" r="3.5" fill="var(--lux-ink)" />
          </svg>
        );
    }
  };

  return (
    <div
      style={{
        borderColor: "var(--lux-rule-subtle)",
        borderRadius: "var(--lux-radius-none)",
      }}
      className={`relative w-full overflow-hidden border ${aspectClass} ${className}`}
    >
      {renderArtwork()}
      {plateCode ? (
        <span
          style={{
            backgroundColor: "var(--lux-bg)",
            borderColor: "var(--lux-rule-subtle)",
            color: "var(--lux-ink-muted)",
          }}
          className="lux-smallcaps absolute right-3 bottom-3 border px-2 py-0.5 text-[10px]"
        >
          {plateCode}
        </span>
      ) : null}
    </div>
  );
}

/**
 * Razor-Corner Editorial Button (0px–2px radius, zero shadow, velvet hover).
 */
export interface LuxuryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "obsidian" | "bordeaux" | "outline" | "hairline";
  size?: "sm" | "md";
  loading?: boolean;
}

export function LuxuryButton({
  variant = "obsidian",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: LuxuryButtonProps) {
  const sizeClass =
    size === "sm"
      ? "h-9 px-3.5 text-[11px] tracking-[0.14em] gap-2"
      : "h-11 px-5 text-[11px] tracking-[0.16em] gap-2.5";

  const variantClass: Record<NonNullable<LuxuryButtonProps["variant"]>, string> = {
    obsidian:
      "border border-[var(--lux-ink)] bg-[var(--lux-ink)] text-[var(--lux-bg)] hover:bg-transparent hover:text-[var(--lux-ink)]",
    bordeaux:
      "border border-[var(--lux-bordeaux)] bg-[var(--lux-bordeaux)] text-[var(--lux-bordeaux-ink)] hover:opacity-90",
    outline:
      "border border-[var(--lux-rule-subtle)] bg-transparent text-[var(--lux-ink)] hover:border-[var(--lux-ink)]",
    hairline:
      "border-b border-[var(--lux-ink)] bg-transparent px-0 text-[var(--lux-ink)] hover:border-[var(--lux-gold)] hover:text-[var(--lux-gold-text)]",
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{
        borderRadius: variant === "hairline" ? "0px" : "var(--lux-radius-razor)",
        boxShadow: "none",
      }}
      className={[
        "lux-velvet-transition inline-flex cursor-pointer select-none items-center justify-center font-medium uppercase whitespace-nowrap",
        variantClass[variant],
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lux-gold)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? (
        <span aria-hidden="true" className="inline-flex items-center gap-1">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current opacity-55" />
        </span>
      ) : null}
      {children}
    </button>
  );
}

/**
 * Hairline Editorial Field with Bordeaux validation alert & accessible error binding.
 */
export interface LuxuryFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helper?: string;
  error?: string;
}

export function LuxuryField({
  label,
  helper,
  error,
  className = "",
  id,
  ...props
}: LuxuryFieldProps) {
  const autoId = React.useId();
  const fieldId = id ?? autoId;
  const feedbackId = `${fieldId}-feedback`;
  const hasError = Boolean(error);

  return (
    <div className="min-w-0 w-full space-y-1.5">
      {label ? (
        <label
          htmlFor={fieldId}
          className="lux-smallcaps block text-[10px] text-[var(--lux-ink-muted)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={fieldId}
        aria-invalid={hasError || undefined}
        aria-describedby={error || helper ? feedbackId : undefined}
        style={{
          borderColor: hasError ? "var(--lux-bordeaux)" : "var(--lux-rule)",
          backgroundColor: hasError ? "var(--lux-bordeaux-soft)" : "transparent",
          borderRadius: "0px",
        }}
        className={[
          "lux-velvet-transition w-full min-w-0 border-b px-1.5 py-2 text-sm text-[var(--lux-ink)] placeholder:text-[var(--lux-ink-muted)]",
          "focus:border-[var(--lux-gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lux-gold)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={feedbackId}
          role="alert"
          className="text-[11px] font-medium text-[var(--lux-bordeaux-text)]"
        >
          {error}
        </p>
      ) : helper ? (
        <p id={feedbackId} className="lux-serif-italic text-xs text-[var(--lux-ink-muted)]">
          {helper}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Minimalist Silk Loading Rule for archival subscription & dispatch sync.
 */
export function LuxuryLoadingRule({
  label,
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div role="status" aria-live="polite" className={`min-w-0 space-y-1.5 ${className}`}>
      {label ? (
        <div className="flex items-center justify-between gap-2">
          <span className="lux-smallcaps truncate text-[10px] text-[var(--lux-gold-text)]">
            {label}
          </span>
          <span className="lux-mono shrink-0 text-[10px] text-[var(--lux-ink-muted)]">SYNCING</span>
        </div>
      ) : null}
      <div
        style={{ backgroundColor: "var(--lux-rule-faint)" }}
        className="relative h-[2px] w-full overflow-hidden"
      >
        <span
          aria-hidden="true"
          style={{ backgroundColor: "var(--lux-gold)" }}
          className="lux-loading-bar absolute inset-y-0 left-0 block w-1/3"
        />
      </div>
    </div>
  );
}

/**
 * Tracked Small-Caps Editorial Tag (razor corners, minimal ink or foil tone).
 */
export function LuxurySmallCapsTag({
  children,
  tone = "muted",
}: {
  children: React.ReactNode;
  tone?: "muted" | "gold" | "bordeaux" | "obsidian";
}) {
  const styles: Record<typeof tone, React.CSSProperties> = {
    muted: {
      borderColor: "var(--lux-rule-subtle)",
      color: "var(--lux-ink-muted)",
      backgroundColor: "transparent",
    },
    gold: {
      borderColor: "var(--lux-gold)",
      color: "var(--lux-gold-text)",
      backgroundColor: "var(--lux-gold-soft)",
    },
    bordeaux: {
      borderColor: "var(--lux-bordeaux)",
      color: "var(--lux-bordeaux-ink)",
      backgroundColor: "var(--lux-bordeaux)",
    },
    obsidian: {
      borderColor: "var(--lux-ink)",
      color: "var(--lux-bg)",
      backgroundColor: "var(--lux-ink)",
    },
  };

  return (
    <span
      style={{ borderRadius: "0px", ...styles[tone] }}
      className="lux-smallcaps inline-flex items-center border px-2 py-0.5 text-[10px] whitespace-nowrap"
    >
      {children}
    </span>
  );
}

/**
 * Editorial Hairline Tab Rail (strictly underlined broadsheet sections — never pill bubbles).
 */
export function LuxurySegmentedRail<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string; numeral?: string }[];
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div
      role="tablist"
      style={{ borderColor: "var(--lux-rule-subtle)" }}
      className="inline-flex max-w-full flex-wrap items-center gap-x-5 gap-y-2 border-b pb-1"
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
              borderBottomColor: active ? "var(--lux-ink)" : "transparent",
              color: active ? "var(--lux-ink)" : "var(--lux-ink-muted)",
            }}
            className="lux-velvet-transition lux-smallcaps -mb-[5px] inline-flex cursor-pointer items-center gap-1.5 border-b-2 pb-2 text-[11px] whitespace-nowrap hover:text-[var(--lux-ink)]"
          >
            {opt.numeral ? (
              <span style={{ color: active ? "var(--lux-gold-text)" : "var(--lux-ink-muted)" }}>
                {opt.numeral}
              </span>
            ) : null}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/**
 * Minimalist Silk Rule Toggle (0px razor frame, Champagne Gold indicator, velvet slide).
 */
export function LuxuryRuleToggle({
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
        borderColor: checked ? "var(--lux-gold)" : "var(--lux-rule-subtle)",
        backgroundColor: checked ? "var(--lux-ink)" : "var(--lux-bg-surface)",
        borderRadius: "var(--lux-radius-razor)",
      }}
      className="lux-velvet-transition relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5 focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[var(--lux-gold)]"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--lux-gold)" : "var(--lux-ink-muted)",
          transform: checked ? "translateX(20px)" : "translateX(0px)",
          borderRadius: "0px",
          transition:
            "transform var(--lux-dur-velvet) var(--lux-ease-velvet), background-color var(--lux-dur-hairline) var(--lux-ease-velvet)",
        }}
        className="block h-4 w-4"
      />
    </button>
  );
}

/**
 * Classic Typographic Drop Cap wrapper supporting both Latin letters and CJK characters cleanly.
 */
export function LuxuryDropCap({
  leadChar,
  variant = "classical",
  children,
  className = "",
}: {
  leadChar: string;
  variant?: "classical" | "framed" | "gold-rule";
  children: React.ReactNode;
  className?: string;
}) {
  const capStyle: React.CSSProperties =
    variant === "framed"
      ? {
          border: "1px solid var(--lux-rule)",
          backgroundColor: "var(--lux-bg-surface)",
          padding: "0.35rem 0.6rem",
          marginRight: "0.75rem",
          marginTop: "0.2rem",
          lineHeight: 0.9,
        }
      : variant === "gold-rule"
        ? {
            borderBottom: "2px solid var(--lux-gold)",
            color: "var(--lux-bordeaux-text)",
            paddingRight: "0.65rem",
            paddingBottom: "0.18rem",
            marginRight: "0.35rem",
            lineHeight: 0.85,
          }
        : {
            paddingRight: "0.65rem",
            paddingTop: "0.15rem",
            lineHeight: 0.82,
          };

  return (
    <p className={`text-[15px] leading-[1.9] text-[var(--lux-ink-secondary)] ${className}`}>
      <span
        style={variant === "classical" ? undefined : capStyle}
        className={
          variant === "classical"
            ? "lux-dropcap-letter"
            : "lux-serif float-left text-[3.4rem] font-normal text-[var(--lux-ink)]"
        }
      >
        {leadChar}
      </span>
      {children}
    </p>
  );
}

/**
 * Double-Hairline Editorial Pull-Quote with Champagne Gold accent rule.
 */
export function LuxuryPullQuote({ quote, attribution }: { quote: string; attribution?: string }) {
  return (
    <blockquote
      style={{
        borderTopColor: "var(--lux-rule)",
        borderBottomColor: "var(--lux-rule-subtle)",
      }}
      className="my-8 border-t border-b py-6"
    >
      <div
        style={{ backgroundColor: "var(--lux-gold)" }}
        className="mb-4 h-[1px] w-12"
        aria-hidden="true"
      />
      <p className="lux-serif-italic text-xl leading-[1.55] font-normal text-[var(--lux-ink)] sm:text-2xl">
        “{quote}”
      </p>
      {attribution ? (
        <footer className="lux-smallcaps mt-4 text-[10px] text-[var(--lux-ink-muted)]">
          — {attribution}
        </footer>
      ) : null}
    </blockquote>
  );
}

type DemoLocale = "zh" | "en";

export function LuxuryEditorialPrimitivesDemo({ locale = "zh" }: { locale?: DemoLocale } = {}) {
  const isZh = locale === "zh";

  // Section I: Masthead Double-Rule & Column Rule Lab
  const [ruleVariant, setRuleVariant] = React.useState<"classic" | "gold" | "inverted">("classic");
  const [columnRuleOn, setColumnRuleOn] = React.useState(true);

  // Section II: Drop Cap & Typographic Contrast Lab
  const [dropCapStyle, setDropCapStyle] = React.useState<"classical" | "framed" | "gold-rule">(
    "classical"
  );

  // Section III: Archival Plates Selector
  const [activePlate, setActivePlate] = React.useState<LuxuryPlateKind>("colonnade");

  // Section IV: Hairline Icons & Controls
  const [iconCompare, setIconCompare] = React.useState<"atelier" | "standard">("atelier");
  const [linenBinding, setLinenBinding] = React.useState(true);
  const [goldFoil, setGoldFoil] = React.useState(true);

  // Section V: Slow Velvet Motion Lab
  const [slowFactor, setSlowFactor] = React.useState<1 | 2>(1);
  const [velvetOpen, setVelvetOpen] = React.useState(true);
  const [velvetRun, setVelvetRun] = React.useState(0);

  const PLATES: {
    kind: LuxuryPlateKind;
    code: string;
    zh: string;
    en: string;
    noteZh: string;
    noteEn: string;
  }[] = [
    {
      kind: "colonnade",
      code: "PL. I",
      zh: "洞石柱廊",
      en: "Travertine Colonnade",
      noteZh: "米兰古典拱廊比例研究",
      noteEn: "Milanese arcade proportion study",
    },
    {
      kind: "drapery",
      code: "PL. II",
      zh: "垂坠真丝",
      en: "Couture Drapery",
      noteZh: "巴黎高定工坊立体剪裁折纹",
      noteEn: "Atelier bias-cut silk fold lines",
    },
    {
      kind: "plinth",
      code: "PL. III",
      zh: "大理石基座",
      en: "Marble Plinth",
      noteZh: "静物雕塑与垂直重心标线",
      noteEn: "Sculptural vessel & plumb axis",
    },
    {
      kind: "staircase",
      code: "PL. IV",
      zh: "建筑阶梯",
      en: "Modernist Stair",
      noteZh: "光影转角与圆窗构图",
      noteEn: "Step elevation & oculus study",
    },
    {
      kind: "botanical",
      code: "PL. V",
      zh: "植物铜版",
      en: "Botanical Folio",
      noteZh: "静物标本单线蚀刻图版",
      noteEn: "Single-weight specimen engraving",
    },
    {
      kind: "atelier",
      code: "PL. VI",
      zh: "沙龙平面",
      en: "Atelier Plan",
      noteZh: "黄金分割展厅轴线图",
      noteEn: "Salon architectural floorplan",
    },
  ];

  const SWATCHES = [
    {
      token: "--lux-bg",
      label: isZh ? "暖象牙 / 丝绒黑" : "Archival Ivory / Noir",
      hex: "#FAF8F4 / #0D0D0C",
      ratio: "74%",
    },
    {
      token: "--lux-ink",
      label: isZh ? "纯黑墨 / 馆藏骨白" : "Obsidian Ink / Bone",
      hex: "#111111 / #F4F1EA",
      ratio: "18%",
    },
    {
      token: "--lux-ink-muted",
      label: isZh ? "静谧灰 / 暖页岩" : "Muted Ash / Slate",
      hex: "#6C6860 / #9A9488",
      ratio: "5%",
    },
    {
      token: "--lux-gold",
      label: isZh ? "香槟烫金" : "Champagne Gold",
      hex: "#A88950 / #C9AB70",
      ratio: "2%",
    },
    {
      token: "--lux-bordeaux",
      label: isZh ? "波尔多酒红" : "Velvet Bordeaux",
      hex: "#7A1F2B / #9E2A3A",
      ratio: "1%",
    },
  ];

  const MOTION_TRACKS = [
    {
      id: "hairline",
      numeral: "I",
      label: isZh ? "发丝悬停 (240ms)" : "Hairline Hover (240ms)",
      spec: "240ms · cubic-bezier(0.22, 1, 0.36, 1)",
      durationMs: 240 * slowFactor,
      accent: "var(--lux-ink)",
    },
    {
      id: "velvet",
      numeral: "II",
      label: isZh ? "慢丝绒淡入 (520ms)" : "Slow Velvet Fade (520ms)",
      spec: "520ms · --lux-dur-velvet · zero bounce",
      durationMs: 520 * slowFactor,
      accent: "var(--lux-gold)",
    },
    {
      id: "curtain",
      numeral: "III",
      label: isZh ? "画册幕帘展开 (680ms)" : "Curtain Plate Lift (680ms)",
      spec: "680ms · clip-path quiet settle",
      durationMs: 680 * slowFactor,
      accent: "var(--lux-bordeaux)",
    },
    {
      id: "folio",
      numeral: "IV",
      label: isZh ? "双线刊头铺展 (820ms)" : "Folio Rule Draw (820ms)",
      spec: "820ms · scaleX(0 → 1) letterpress rule",
      durationMs: 820 * slowFactor,
      accent: "var(--lux-ink-muted)",
    },
  ];

  const currentPlate = PLATES.find((p) => p.kind === activePlate) ?? PLATES[0];

  return (
    <div className="lux-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8 sm:py-16">
        {/* Broadsheet Header */}
        <header className="mb-16">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <LuxurySmallCapsTag tone="bordeaux">TN-THEME-009</LuxurySmallCapsTag>
              <LuxurySmallCapsTag tone="gold">
                {isZh ? "大开本印刷原语" : "BROADSHEET PRIMITIVES"}
              </LuxurySmallCapsTag>
            </div>
            <span className="lux-mono text-[11px] text-[var(--lux-ink-muted)]">
              RADIUS 0–2PX · SHADOW NONE · STROKE 1.25PX
            </span>
          </div>

          <LuxuryDoubleRule variant={ruleVariant} className="my-4" />

          <div className="grid grid-cols-1 gap-6 py-6 md:grid-cols-12 md:items-end">
            <div className="min-w-0 md:col-span-8">
              <p className="lux-smallcaps mb-2 text-[var(--lux-gold-text)]">
                {isZh ? "馆藏视觉规范 · 第四十二辑" : "ARCHIVAL SPECIFICATION · VOL. XLII"}
              </p>
              <h1 className="lux-serif text-[clamp(2.25rem,5.5vw,4.25rem)] leading-[1.04] font-normal tracking-[-0.02em] text-[var(--lux-ink)]">
                {isZh ? "高定杂志编辑 · 原语实验室" : "Luxury Print Editorial — Primitives"}
              </h1>
            </div>
            <div className="min-w-0 md:col-span-4 md:text-right">
              <p className="lux-serif-italic text-base text-[var(--lux-ink-muted)]">
                {isZh
                  ? "以双线刊头、高反差衬线与静谧留白，重现博物馆典藏纸媒的从容秩序。"
                  : "Double-rule mastheads, luminous serif contrast, and quiet archival silence."}
              </p>
            </div>
          </div>

          <div style={{ borderColor: "var(--lux-rule-subtle)" }} className="border-t" />
        </header>

        {/* SECTION I: Masthead Double-Rule Anatomy */}
        <section className="mb-16">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="lux-smallcaps text-[var(--lux-gold-text)]">
                {isZh ? "章一 · 刊头建筑" : "SECTION I · MASTHEAD ANATOMY"}
              </span>
              <h2 className="lux-serif mt-1 text-2xl font-normal sm:text-3xl">
                {isZh
                  ? "双线大开本刊头与多栏垂直发丝线"
                  : "Double-Rule Broadsheet & Column Dividers"}
              </h2>
            </div>
            <LuxurySegmentedRail
              value={ruleVariant}
              onChange={(v) => setRuleVariant(v)}
              options={[
                {
                  value: "classic",
                  numeral: "I.",
                  label: isZh ? "经典 3px/1px" : "Classic 3px/1px",
                },
                { value: "gold", numeral: "II.", label: isZh ? "香槟金线" : "Champagne Gold" },
                { value: "inverted", numeral: "III.", label: isZh ? "反转细粗" : "Inverted Folio" },
              ]}
            />
          </div>

          <div
            style={{
              borderColor: "var(--lux-rule-subtle)",
              backgroundColor: "var(--lux-bg-elevated)",
            }}
            className="border p-6 sm:p-8"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="lux-smallcaps text-[var(--lux-ink-muted)]">
                {isZh ? "巴黎 · 米兰 · 上海" : "PARIS · MILAN · SHANGHAI"}
              </span>
              <div className="flex items-center gap-2">
                <LuxuryCrestMark className="h-5 w-5" />
                <span className="lux-serif text-lg tracking-[0.22em] uppercase">ATELIER FOLIO</span>
              </div>
              <span className="lux-mono text-[11px] text-[var(--lux-ink-muted)]">
                ISSN 2904-0042
              </span>
            </div>

            <LuxuryDoubleRule variant={ruleVariant} className="my-4" />

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <span className="lux-smallcaps text-[var(--lux-ink-muted)]">
                {isZh
                  ? "多栏垂直发丝分割线预览 (column-rule)"
                  : "MULTI-COLUMN HAIRLINE PREVIEW (column-rule)"}
              </span>
              <div className="flex items-center gap-2.5">
                <span className="lux-smallcaps text-[10px] text-[var(--lux-ink-muted)]">
                  {columnRuleOn ? (isZh ? "显示栏线" : "RULE ON") : isZh ? "隐藏栏线" : "RULE OFF"}
                </span>
                <LuxuryRuleToggle
                  checked={columnRuleOn}
                  onChange={setColumnRuleOn}
                  ariaLabel={isZh ? "切换多栏发丝分割线" : "Toggle column hairline dividers"}
                />
              </div>
            </div>

            <div
              style={{
                borderColor: "var(--lux-rule-subtle)",
                columnRule: columnRuleOn ? "1px solid var(--lux-rule-subtle)" : "none",
              }}
              className="lux-multicolumn mt-5 border-t pt-5 text-sm leading-[1.85] text-[var(--lux-ink-secondary)]"
            >
              <p className="mb-4">
                {isZh
                  ? "大开本纸媒的核心韵律并非来自厚重的阴影卡片，而是通过 3px 铅字主线与 1px 发丝辅线的克制落差，为版面确立无可置疑的建筑边界。"
                  : "The quiet authority of a fine-press broadsheet never relies on floating shadows. A 3px primary bar paired with a 1px companion hairline establishes architectural permanence on archival cotton stock."}
              </p>
              <p>
                {isZh
                  ? "正文之间仅以一道纤细垂直栏线相隔，使双栏乃至三栏评论共享同一张完整纸面，让读者的视线在留白中自然流转。"
                  : "Between columns, a single 1px vertical hairline lets multi-column essays breathe across one uninterrupted page rather than breaking prose into boxed SaaS cards."}
              </p>
            </div>
          </div>
        </section>

        {/* SECTION II: Typographic Contrast Scale & Drop Cap Lab */}
        <section style={{ borderColor: "var(--lux-rule-subtle)" }} className="mb-16 border-t pt-14">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="lux-smallcaps text-[var(--lux-gold-text)]">
                {isZh ? "章二 · 字体与首字下沉" : "SECTION II · TYPOGRAPHIC SCALE"}
              </span>
              <h2 className="lux-serif mt-1 text-2xl font-normal sm:text-3xl">
                {isZh
                  ? "高反差拉丁衬线 × 现代无衬线中文"
                  : "High-Contrast Latin Serifs × Crisp Modern CJK"}
              </h2>
            </div>
            <LuxurySegmentedRail
              value={dropCapStyle}
              onChange={(v) => setDropCapStyle(v)}
              options={[
                { value: "classical", label: isZh ? "经典开放" : "Classical Open" },
                { value: "framed", label: isZh ? "方框藏书" : "Framed Folio" },
                { value: "gold-rule", label: isZh ? "金线酒红" : "Gilt Bordeaux" },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Typographic Hierarchy Rows */}
            <div
              style={{ borderColor: "var(--lux-rule-subtle)" }}
              className="min-w-0 divide-y border-t border-b lg:col-span-7"
            >
              {[
                {
                  kicker: "01 · DISPLAY SERIF",
                  spec: "Cormorant Garamond · 56px / 400 / -0.02em",
                  sample: isZh ? "静默之石 · 冬季特刊" : "Architecture of Silence",
                  cls: "lux-serif text-[clamp(1.85rem,4vw,3.15rem)] leading-[1.08] font-normal text-[var(--lux-ink)]",
                },
                {
                  kicker: "02 · ITALIC CAPTION",
                  spec: "Cormorant Italic · 22px / 400",
                  sample: isZh
                    ? "图版 IV — 晨光掠过洞石拱廊的第三道立柱"
                    : "Plate IV — Morning light grazing the third travertine pier",
                  cls: "lux-serif-italic text-xl leading-[1.4] text-[var(--lux-ink-muted)]",
                },
                {
                  kicker: "03 · MODERN CJK & UI SANS",
                  spec: "Inter + PingFang SC / Noto Sans SC · 15px / 1.85",
                  sample: isZh
                    ? "中文正文坚决摒弃僵硬的旧式印刷衬线，改以纤细匀称的现代无衬线呈现，与拉丁高反差衬线形成精致对话。"
                    : "Body prose pairs calm modern sans-serif legibility with generous 1.85 leading so both Latin and CJK reading rooms stay serene.",
                  cls: "text-[15px] leading-[1.85] text-[var(--lux-ink-secondary)]",
                },
                {
                  kicker: "04 · TRACKED SMALL-CAPS",
                  spec: "11px / 500 / tracking +0.18em",
                  sample: "MAISON EDITION · VOL. XLII · PRINTED IN MILAN · 220GSM COTTON",
                  cls: "lux-smallcaps text-[var(--lux-gold-text)]",
                },
              ].map((item) => (
                <div
                  key={item.kicker}
                  style={{ borderColor: "var(--lux-rule-faint)" }}
                  className="py-5"
                >
                  <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="lux-smallcaps text-[10px] text-[var(--lux-bordeaux-text)]">
                      {item.kicker}
                    </span>
                    <span className="lux-mono text-[11px] text-[var(--lux-ink-muted)]">
                      {item.spec}
                    </span>
                  </div>
                  <div className={`break-words ${item.cls}`}>{item.sample}</div>
                </div>
              ))}
            </div>

            {/* Interactive Drop Cap & Pull-Quote Specimen */}
            <div
              style={{
                borderColor: "var(--lux-rule-subtle)",
                backgroundColor: "var(--lux-bg-surface)",
              }}
              className="min-w-0 border p-6 lg:col-span-5"
            >
              <div className="lux-smallcaps mb-4 text-[10px] text-[var(--lux-gold-text)]">
                {isZh ? "首字下沉实时样本" : "LIVE DROP CAP SPECIMEN"}
              </div>
              <LuxuryDropCap leadChar={isZh ? "纸" : "P"} variant={dropCapStyle}>
                {isZh
                  ? "张的触感往往先于文字抵达读者。在限量印制的画册中，开篇首字以三行高度沉稳落位，如建筑门廊般引导视线步入长篇叙事，令数字屏幕同样拥有翻阅棉纸季刊的仪式感。"
                  : "aper speaks before a single sentence is read. Setting the opening character across three lines anchors the reader's gaze like a carved lintel, lending digital essays the quiet permanence of sewn signatures."}
              </LuxuryDropCap>

              <LuxuryPullQuote
                quote={
                  isZh
                    ? "真正的奢华不在于装饰的多寡，而在于敢于保留整片空白的克制。"
                    : "True luxury is never measured by ornament, but by the courage to leave silence intact."
                }
                attribution={isZh ? "第四十二辑编者按 · 2026" : "EDITORIAL NOTE · ISSUE XLII"}
              />
            </div>
          </div>
        </section>

        {/* SECTION III: Editorial Grid, Archival Plates & Swatch Ledger */}
        <section style={{ borderColor: "var(--lux-rule-subtle)" }} className="mb-16 border-t pt-14">
          <div className="mb-8">
            <span className="lux-smallcaps text-[var(--lux-gold-text)]">
              {isZh ? "章三 · 色板与铜版图鉴" : "SECTION III · ARCHIVAL PALETTE & PLATES"}
            </span>
            <h2 className="lux-serif mt-1 text-2xl font-normal sm:text-3xl">
              {isZh
                ? "象牙黑墨色板纪律与单线建筑图版"
                : "Ivory & Obsidian Restraint + Engraved Plates"}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Archival Swatch Ledger */}
            <div className="min-w-0 lg:col-span-5">
              <div style={{ borderColor: "var(--lux-rule-subtle)" }} className="divide-y border">
                {SWATCHES.map((sw) => (
                  <div
                    key={sw.token}
                    style={{
                      borderColor: "var(--lux-rule-faint)",
                      backgroundColor: "var(--lux-bg-elevated)",
                    }}
                    className="flex items-center justify-between gap-3 p-3.5"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        style={{
                          backgroundColor: `var(${sw.token})`,
                          borderColor: "var(--lux-rule-subtle)",
                        }}
                        className="h-8 w-8 shrink-0 border"
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-[var(--lux-ink)]">{sw.label}</div>
                        <div className="lux-mono text-[11px] text-[var(--lux-ink-muted)]">
                          {sw.hex}
                        </div>
                      </div>
                    </div>
                    <span className="lux-mono text-xs text-[var(--lux-gold-text)]">{sw.ratio}</span>
                  </div>
                ))}
              </div>
              <p className="lux-serif-italic mt-4 text-sm text-[var(--lux-ink-muted)]">
                {isZh
                  ? "注：香槟金与波尔多酒红合计占比严格控制在 3% 以内，仅作徽章、细线与典藏操作之点睛。"
                  : "Note: Champagne Gold and Bordeaux remain strictly under 3% viewport area — reserved for gilt hairlines and edition seals."}
              </p>
            </div>

            {/* Interactive 6-Plate Specimen Selector */}
            <div className="min-w-0 lg:col-span-7">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-12">
                <div key={currentPlate.kind} className="lux-curtain-lift min-w-0 sm:col-span-6">
                  <LuxuryEditorialPlate
                    kind={currentPlate.kind}
                    aspect="portrait"
                    plateCode={currentPlate.code}
                  />
                  <div
                    style={{ borderColor: "var(--lux-rule-subtle)" }}
                    className="mt-3 border-t pt-2.5"
                  >
                    <div className="lux-serif-italic text-sm text-[var(--lux-ink)]">
                      {currentPlate.code} — {isZh ? currentPlate.zh : currentPlate.en}
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--lux-ink-muted)]">
                      {isZh ? currentPlate.noteZh : currentPlate.noteEn}
                    </div>
                  </div>
                </div>
                <div className="min-w-0 sm:col-span-6">
                  <div className="lux-smallcaps mb-3 text-[10px] text-[var(--lux-ink-muted)]">
                    {isZh ? "切换馆藏线稿图版" : "SELECT ARCHIVAL PLATE"}
                  </div>
                  <div
                    style={{ borderColor: "var(--lux-rule-subtle)" }}
                    className="divide-y border-t border-b"
                  >
                    {PLATES.map((plate) => {
                      const active = plate.kind === activePlate;
                      return (
                        <button
                          key={plate.kind}
                          type="button"
                          onClick={() => setActivePlate(plate.kind)}
                          style={{
                            borderColor: "var(--lux-rule-faint)",
                            backgroundColor: active ? "var(--lux-bg-surface)" : "transparent",
                          }}
                          className="lux-velvet-transition flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-3 text-left hover:bg-[var(--lux-bg-surface)]"
                        >
                          <div className="min-w-0">
                            <span
                              style={{
                                color: active ? "var(--lux-bordeaux-text)" : "var(--lux-ink-muted)",
                              }}
                              className="lux-mono mr-2 text-[11px]"
                            >
                              {plate.code}
                            </span>
                            <span className="lux-serif text-base text-[var(--lux-ink)]">
                              {isZh ? plate.zh : plate.en}
                            </span>
                          </div>
                          <LuxuryIcon
                            icon={ArrowUpRight}
                            size="xs"
                            className={
                              active ? "text-[var(--lux-gold-text)]" : "text-[var(--lux-ink-muted)]"
                            }
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION IV: Razor Controls & 1.25px Ultra-Fine Hairline Icons */}
        <section style={{ borderColor: "var(--lux-rule-subtle)" }} className="mb-16 border-t pt-14">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="lux-smallcaps text-[var(--lux-gold-text)]">
                {isZh ? "章四 · 极细图标与控件" : "SECTION IV · CONTROLS & 1.25PX ICONS"}
              </span>
              <h2 className="lux-serif mt-1 text-2xl font-normal sm:text-3xl">
                {isZh
                  ? "剃刀锐角按钮与 1.25px 发丝图标矩阵"
                  : "Razor-Edge Controls & 1.25px Hairline Icons"}
              </h2>
            </div>
            <LuxurySegmentedRail
              value={iconCompare}
              onChange={(v) => setIconCompare(v)}
              options={[
                { value: "atelier", label: isZh ? "1.25px 典藏细线" : "1.25px Atelier" },
                { value: "standard", label: isZh ? "2.0px 常规对比" : "2.0px Standard" },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            {/* Button & Toggle Kit */}
            <div
              style={{
                borderColor: "var(--lux-rule-subtle)",
                backgroundColor: "var(--lux-bg-elevated)",
              }}
              className="min-w-0 space-y-6 border p-6 md:col-span-6"
            >
              <div className="lux-smallcaps text-[10px] text-[var(--lux-ink-muted)]">
                {isZh ? "零阴影剃刀按钮 (0PX–2PX)" : "ZERO-SHADOW RAZOR ACTIONS (0PX–2PX)"}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <LuxuryButton variant="obsidian">
                  <span>{isZh ? "阅览特刊" : "Read Issue"}</span>
                  <LuxuryIcon icon={ArrowRight} size="xs" />
                </LuxuryButton>
                <LuxuryButton variant="bordeaux" loading>
                  <span>{isZh ? "同步订阅" : "Syncing"}</span>
                </LuxuryButton>
                <LuxuryButton variant="outline" disabled>
                  <span>{isZh ? "已绝版" : "Out of Print"}</span>
                </LuxuryButton>
                <LuxuryButton variant="hairline" size="sm">
                  <span>{isZh ? "脚注索引" : "Footnotes"}</span>
                  <LuxuryIcon icon={ArrowUpRight} size="xs" />
                </LuxuryButton>
              </div>

              <LuxuryLoadingRule
                label={isZh ? "典藏印刷清单实时同步中" : "Syncing Archival Print Dispatch"}
              />

              <LuxuryField
                label={isZh ? "订户档案校验（边界态演示）" : "Subscriber Code (Validation Demo)"}
                defaultValue="MF"
                error={
                  isZh
                    ? "订户编号需以 MF- 开头并含 4 位数字（如 MF-2042）"
                    : "Subscriber code must follow MF-XXXX format (e.g. MF-2042)"
                }
              />

              <div
                style={{ borderColor: "var(--lux-rule-faint)" }}
                className="space-y-4 border-t pt-5"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-[var(--lux-ink)]">
                      {isZh ? "亚麻布面精装书盒" : "Archival Linen Slipcase"}
                    </div>
                    <div className="lux-serif-italic text-xs text-[var(--lux-ink-muted)]">
                      {linenBinding
                        ? isZh
                          ? "已启用 · 手工编号 220gsm 棉纸"
                          : "Enabled · Hand-numbered 220gsm cotton rag"
                        : isZh
                          ? "已关闭 · 标准平装大开本"
                          : "Disabled · Standard sewn broadsheet"}
                    </div>
                  </div>
                  <LuxuryRuleToggle
                    checked={linenBinding}
                    onChange={setLinenBinding}
                    ariaLabel={isZh ? "切换亚麻书盒" : "Toggle linen slipcase"}
                  />
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-[var(--lux-ink)]">
                      {isZh ? "香槟金压凹藏书票" : "Champagne Gold Ex-Libris"}
                    </div>
                    <div className="lux-serif-italic text-xs text-[var(--lux-ink-muted)]">
                      {goldFoil
                        ? isZh
                          ? "已启用 · 扉页干印压纹"
                          : "Enabled · Blind-debossed gilt frontispiece"
                        : isZh
                          ? "已关闭 · 素面扉页"
                          : "Disabled · Unmarked frontispiece"}
                    </div>
                  </div>
                  <LuxuryRuleToggle
                    checked={goldFoil}
                    onChange={setGoldFoil}
                    ariaLabel={isZh ? "切换烫金藏书票" : "Toggle gold ex-libris"}
                  />
                </div>
              </div>
            </div>

            {/* 1.25px Hairline Icon Grid */}
            <div
              style={{
                borderColor: "var(--lux-rule-subtle)",
                backgroundColor: "var(--lux-bg-elevated)",
              }}
              className="min-w-0 border p-6 md:col-span-6"
            >
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="lux-smallcaps text-[10px] text-[var(--lux-ink-muted)]">
                  {isZh ? "极细发丝图标样本" : "HAIRLINE ICON SPECIMEN"}
                </span>
                <span className="lux-mono text-[11px] text-[var(--lux-gold-text)]">
                  STROKE: {iconCompare === "atelier" ? "1.25px" : "2.00px"}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                {[
                  { icon: BookOpen, label: "FOLIO" },
                  { icon: Bookmark, label: "RIBBON" },
                  { icon: Feather, label: "ESSAY" },
                  { icon: Frame, label: "PLATE" },
                  { icon: Columns, label: "SPREAD" },
                  { icon: Compass, label: "PROPORTION" },
                  { icon: Scissors, label: "ATELIER" },
                  { icon: Type, label: "SERIF" },
                  { icon: Layers, label: "PAPER" },
                  { icon: Sparkles, label: "GILT" },
                  { icon: Minus, label: "RULE" },
                  { icon: ArrowUpRight, label: "INDEX" },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{ borderColor: "var(--lux-rule-faint)" }}
                    className="flex flex-col items-center justify-center gap-2 border py-3.5"
                  >
                    <LuxuryIcon
                      icon={item.icon}
                      size="lg"
                      strokeWidth={iconCompare === "atelier" ? 1.25 : 2}
                    />
                    <span className="lux-smallcaps text-[9px] text-[var(--lux-ink-muted)]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION V: Slow Velvet Editorial Motion Lab */}
        <section style={{ borderColor: "var(--lux-rule-subtle)" }} className="border-t pt-14">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="lux-smallcaps text-[var(--lux-gold-text)]">
                {isZh ? "章五 · 慢丝绒编辑动效" : "SECTION V · SLOW VELVET MOTION LAB"}
              </span>
              <h2 className="lux-serif mt-1 text-2xl font-normal sm:text-3xl">
                {isZh ? "520ms 纸页沉静显影节律" : "520ms Unhurried Editorial Settle"}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <LuxuryButton
                size="sm"
                variant={slowFactor === 2 ? "bordeaux" : "outline"}
                onClick={() => setSlowFactor((f) => (f === 1 ? 2 : 1))}
              >
                <span>{slowFactor === 2 ? "2× SLOW" : "1× EDITORIAL"}</span>
              </LuxuryButton>
              <LuxuryButton
                size="sm"
                variant="obsidian"
                onClick={() => {
                  setVelvetOpen((v) => !v);
                  setVelvetRun((r) => r + 1);
                }}
              >
                <LuxuryIcon icon={velvetOpen ? RotateCcw : Play} size="xs" />
                <span>{isZh ? "重演慢丝绒" : "Replay Velvet"}</span>
              </LuxuryButton>
            </div>
          </div>

          <div
            style={{
              borderColor: "var(--lux-rule-subtle)",
              backgroundColor: "var(--lux-bg-elevated)",
            }}
            className="mb-8 divide-y border"
          >
            {MOTION_TRACKS.map((track) => (
              <div
                key={`${track.id}-${velvetRun}`}
                style={{ borderColor: "var(--lux-rule-faint)" }}
                className="grid grid-cols-1 gap-3 p-4 sm:p-5 md:grid-cols-12 md:items-center"
              >
                <div className="min-w-0 md:col-span-5">
                  <div className="flex items-center gap-2">
                    <span className="lux-serif-italic text-sm text-[var(--lux-gold-text)]">
                      {track.numeral}.
                    </span>
                    <span className="text-xs font-medium text-[var(--lux-ink)]">{track.label}</span>
                  </div>
                  <div className="lux-mono mt-0.5 text-[11px] text-[var(--lux-ink-muted)]">
                    {track.spec}
                  </div>
                </div>
                <div className="min-w-0 md:col-span-7">
                  <div
                    style={{
                      borderColor: "var(--lux-rule-subtle)",
                      backgroundColor: "var(--lux-bg-surface)",
                    }}
                    className="relative h-7 w-full overflow-hidden border"
                  >
                    <div
                      style={{
                        backgroundColor: track.accent,
                        width: velvetOpen ? "82%" : "8%",
                        opacity: velvetOpen ? 1 : 0.35,
                        transitionProperty: "width, opacity",
                        transitionDuration: `${track.durationMs}ms`,
                        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                      className="h-full"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div
              style={{
                borderColor: "var(--lux-rule-subtle)",
                borderTopColor: "var(--lux-gold)",
                backgroundColor: "var(--lux-bg-surface)",
              }}
              className="min-w-0 border border-t-2 p-5"
            >
              <div className="lux-smallcaps mb-2 text-[var(--lux-gold-text)]">
                {isZh ? "编辑准绳 · DO" : "EDITORIAL DISCIPLINE · DO"}
              </div>
              <p className="text-sm leading-relaxed text-[var(--lux-ink-secondary)]">
                {isZh
                  ? "使用 520ms cubic-bezier(0.22, 1, 0.36, 1) 的轻柔位移动画、发丝线条舒展与缓慢透明度显影，并严格尊重 prefers-reduced-motion。"
                  : "Use calm 520ms cubic-bezier(0.22, 1, 0.36, 1) opacity drifts, hairline draws, and curtain settles that honor prefers-reduced-motion."}
              </p>
            </div>
            <div
              style={{
                borderColor: "var(--lux-rule-subtle)",
                borderTopColor: "var(--lux-bordeaux)",
                backgroundColor: "var(--lux-bg-surface)",
              }}
              className="min-w-0 border border-t-2 p-5"
            >
              <div className="lux-smallcaps mb-2 text-[var(--lux-bordeaux-text)]">
                {isZh ? "严禁失格 · DON'T" : "BANNED SLOP · DON'T"}
              </div>
              <p className="text-sm leading-relaxed text-[var(--lux-ink-secondary)]">
                {isZh
                  ? "禁止弹簧过冲、卡片悬停上浮阴影、彩色霓虹光晕与大圆角气泡。一切喧嚣动效都将摧毁典藏纸媒的沉静气质。"
                  : "Never introduce elastic overshoot, hover elevation shadows, glowing neon fills, or rounded pill bubbles that shatter archival serenity."}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default LuxuryEditorialPrimitivesDemo;
