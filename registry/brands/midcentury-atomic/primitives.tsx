import {
  Compass,
  Disc3,
  Film,
  Home,
  Layers,
  Palette,
  Play,
  RotateCcw,
  Sparkles,
  Sun,
} from "lucide-react";
import * as React from "react";

type AtomicLocale = "zh" | "en";

export type McaAccent = "tangerine" | "avocado" | "turquoise" | "mustard" | "walnut" | "none";
export type McaMotifId =
  | "starburst-clock"
  | "boomerang-lounge"
  | "breeze-block"
  | "atomic-orbit"
  | "bass-cutout"
  | "desert-pavilion";
export type McaIconSize = "xs" | "sm" | "md" | "lg";

const MCA_ICON_SPEC: Record<McaIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.95 },
  sm: { px: 16, stroke: 1.85 },
  md: { px: 18, stroke: 1.85 },
  lg: { px: 22, stroke: 1.75 },
};

/**
 * Clean-room 8-point Palm Springs starburst studio emblem.
 */
export function McaStarburstMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect
        x="1.5"
        y="1.5"
        width="37"
        height="37"
        rx="8"
        fill="var(--mca-bg-elevated)"
        stroke="var(--mca-border)"
        strokeWidth="2"
      />
      <line x1="20" y1="6" x2="20" y2="34" stroke="var(--mca-mustard)" strokeWidth="2.2" />
      <line x1="6" y1="20" x2="34" y2="20" stroke="var(--mca-mustard)" strokeWidth="2.2" />
      <line x1="10" y1="10" x2="30" y2="30" stroke="var(--mca-turquoise)" strokeWidth="1.8" />
      <line x1="30" y1="10" x2="10" y2="30" stroke="var(--mca-turquoise)" strokeWidth="1.8" />
      <circle cx="20" cy="6" r="2.2" fill="var(--mca-tangerine)" />
      <circle cx="20" cy="34" r="2.2" fill="var(--mca-tangerine)" />
      <circle cx="6" cy="20" r="2.2" fill="var(--mca-avocado)" />
      <circle cx="34" cy="20" r="2.2" fill="var(--mca-avocado)" />
      <circle
        cx="20"
        cy="20"
        r="5.2"
        fill="var(--mca-tangerine)"
        stroke="var(--mca-border)"
        strokeWidth="1.8"
      />
    </svg>
  );
}

/**
 * Calibrated 1.85px warm midcentury icon wrapper over lucide-react.
 */
export function McaIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: McaIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = MCA_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Six clean-room Midcentury Atomic SVG illustrations built from starbursts, boomerangs, and breeze blocks.
 */
export function McaAtomicMotif({
  motif = "starburst-clock",
  className = "h-40 w-full",
}: {
  motif?: McaMotifId;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 260 150"
      fill="none"
      className={className}
      role="img"
      aria-label={`Midcentury Atomic illustration ${motif}`}
    >
      <rect
        x="2"
        y="2"
        width="256"
        height="146"
        rx="8"
        fill="var(--mca-bg-surface)"
        stroke="var(--mca-border)"
        strokeWidth="2"
      />
      {motif === "starburst-clock" && (
        <>
          <path
            d="M20,126 C52,72 128,60 238,88 C172,96 114,112 78,136 Z"
            fill="var(--mca-turquoise)"
            opacity="0.28"
          />
          <g transform="translate(130, 74)">
            <line x1="-54" y1="0" x2="54" y2="0" stroke="var(--mca-border)" strokeWidth="2.5" />
            <line x1="0" y1="-54" x2="0" y2="54" stroke="var(--mca-border)" strokeWidth="2.5" />
            <line x1="-38" y1="-38" x2="38" y2="38" stroke="var(--mca-mustard)" strokeWidth="2.5" />
            <line x1="38" y1="-38" x2="-38" y2="38" stroke="var(--mca-mustard)" strokeWidth="2.5" />
            <circle cx="54" cy="0" r="6" fill="var(--mca-tangerine)" />
            <circle cx="-54" cy="0" r="6" fill="var(--mca-tangerine)" />
            <circle cx="0" cy="-54" r="6" fill="var(--mca-turquoise)" />
            <circle cx="0" cy="54" r="6" fill="var(--mca-turquoise)" />
            <circle cx="38" cy="38" r="5" fill="var(--mca-avocado)" />
            <circle cx="-38" cy="-38" r="5" fill="var(--mca-avocado)" />
            <circle cx="38" cy="-38" r="5" fill="var(--mca-mustard)" />
            <circle cx="-38" cy="38" r="5" fill="var(--mca-mustard)" />
            <circle
              cx="0"
              cy="0"
              r="18"
              fill="var(--mca-bg-elevated)"
              stroke="var(--mca-border)"
              strokeWidth="2.5"
            />
            <line x1="0" y1="0" x2="0" y2="-10" stroke="var(--mca-border)" strokeWidth="2.5" />
            <line x1="0" y1="0" x2="9" y2="4" stroke="var(--mca-tangerine)" strokeWidth="2.5" />
          </g>
        </>
      )}
      {motif === "boomerang-lounge" && (
        <>
          <path
            d="M32,116 C42,46 116,22 224,52 C158,64 114,88 86,128 Z"
            fill="var(--mca-tangerine)"
          />
          <path
            d="M52,126 C78,84 140,70 232,96 C174,104 134,118 106,136 Z"
            fill="var(--mca-turquoise)"
          />
          <ellipse cx="198" cy="40" rx="22" ry="14" fill="var(--mca-mustard)" />
          <circle cx="62" cy="42" r="10" fill="var(--mca-avocado)" />
          <line x1="48" y1="120" x2="40" y2="140" stroke="var(--mca-border)" strokeWidth="3" />
          <line x1="196" y1="108" x2="206" y2="140" stroke="var(--mca-border)" strokeWidth="3" />
        </>
      )}
      {motif === "breeze-block" && (
        <>
          {[0, 1, 2, 3].map((col) =>
            [0, 1].map((row) => {
              const x = 24 + col * 54;
              const y = 20 + row * 56;
              return (
                <g key={`${col}-${row}`} transform={`translate(${x}, ${y})`}>
                  <rect
                    x="0"
                    y="0"
                    width="48"
                    height="48"
                    rx="4"
                    fill="var(--mca-bg-elevated)"
                    stroke="var(--mca-border)"
                    strokeWidth="2"
                  />
                  <polygon
                    points="24,6 42,24 24,42 6,24"
                    fill={
                      (col + row) % 3 === 0
                        ? "var(--mca-turquoise)"
                        : (col + row) % 3 === 1
                          ? "var(--mca-avocado)"
                          : "var(--mca-mustard)"
                    }
                    opacity="0.85"
                  />
                  <circle cx="24" cy="24" r="6" fill="var(--mca-bg-elevated)" />
                </g>
              );
            })
          )}
        </>
      )}
      {motif === "atomic-orbit" && (
        <g transform="translate(130, 75)">
          <ellipse
            cx="0"
            cy="0"
            rx="84"
            ry="28"
            transform="rotate(-24)"
            stroke="var(--mca-turquoise)"
            strokeWidth="2.5"
          />
          <ellipse
            cx="0"
            cy="0"
            rx="84"
            ry="28"
            transform="rotate(24)"
            stroke="var(--mca-avocado)"
            strokeWidth="2.5"
          />
          <ellipse
            cx="0"
            cy="0"
            rx="84"
            ry="28"
            transform="rotate(82)"
            stroke="var(--mca-tangerine)"
            strokeWidth="2.5"
          />
          <circle
            cx="0"
            cy="0"
            r="14"
            fill="var(--mca-mustard)"
            stroke="var(--mca-border)"
            strokeWidth="2.5"
          />
          <circle cx="72" cy="-32" r="6" fill="var(--mca-tangerine)" />
          <circle cx="-68" cy="-30" r="6" fill="var(--mca-turquoise)" />
          <circle cx="14" cy="54" r="6" fill="var(--mca-avocado)" />
        </g>
      )}
      {motif === "bass-cutout" && (
        <>
          <polygon points="22,22 118,16 106,128 16,122" fill="var(--mca-tangerine)" />
          <polygon points="128,28 242,18 232,76 122,84" fill="var(--mca-avocado)" />
          <polygon points="130,92 238,88 228,134 118,130" fill="var(--mca-turquoise)" />
          <polygon points="44,44 96,40 88,104 38,98" fill="var(--mca-bg-elevated)" />
          <circle cx="68" cy="70" r="14" fill="var(--mca-mustard)" />
        </>
      )}
      {motif === "desert-pavilion" && (
        <>
          {/* Butterfly roof Palm Springs silhouette */}
          <polygon points="20,44 134,68 240,34 240,48 134,82 20,58" fill="var(--mca-border)" />
          <rect x="44" y="62" width="6" height="68" fill="var(--mca-border)" />
          <rect x="130" y="76" width="6" height="54" fill="var(--mca-border)" />
          <rect x="212" y="48" width="6" height="82" fill="var(--mca-border)" />
          <rect x="50" y="88" width="80" height="42" fill="var(--mca-tangerine)" opacity="0.88" />
          <rect x="136" y="78" width="76" height="52" fill="var(--mca-turquoise)" opacity="0.85" />
          <circle cx="206" cy="24" r="10" fill="var(--mca-mustard)" />
          <rect x="18" y="128" width="224" height="6" fill="var(--mca-avocado)" />
        </>
      )}
    </svg>
  );
}

const MCA_ACCENT_BAR: Record<McaAccent, string> = {
  tangerine: "var(--mca-tangerine)",
  avocado: "var(--mca-avocado)",
  turquoise: "var(--mca-turquoise)",
  mustard: "var(--mca-mustard)",
  walnut: "var(--mca-walnut-fill)",
  none: "transparent",
};

/**
 * Framed cut-paper midcentury card with warm walnut offset shadow.
 */
export function McaCutoutCard({
  accent = "none",
  code,
  title,
  shadow = true,
  className = "",
  children,
}: {
  accent?: McaAccent;
  code?: string;
  title?: string;
  shadow?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--mca-bg-elevated)",
        borderColor: "var(--mca-border)",
        borderWidth: "var(--mca-border-width)",
        borderRadius: "var(--mca-radius-cut)",
        boxShadow: shadow ? "var(--mca-shadow-cut)" : undefined,
      }}
      className={`min-w-0 overflow-hidden border-solid ${className}`}
    >
      {accent !== "none" && (
        <div
          style={{
            backgroundColor: MCA_ACCENT_BAR[accent],
            borderBottomColor: "var(--mca-border)",
          }}
          className="h-2.5 w-full border-b-2"
          aria-hidden="true"
        />
      )}
      {(title || code) && (
        <div
          style={{
            borderBottomColor: "var(--mca-border-subtle)",
            backgroundColor: "var(--mca-bg-surface)",
          }}
          className="flex flex-wrap items-center justify-between gap-2 border-b-2 px-4 py-2.5"
        >
          {title && (
            <h3 className="mca-display text-sm font-extrabold tracking-[0.02em] uppercase text-[var(--mca-ink)]">
              {title}
            </h3>
          )}
          {code && (
            <span className="mca-mono text-[11px] font-semibold tracking-[0.1em] uppercase text-[var(--mca-ink-muted)]">
              {code}
            </span>
          )}
        </div>
      )}
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}

export type McaButtonVariant =
  | "tangerine"
  | "turquoise"
  | "avocado"
  | "mustard"
  | "walnut"
  | "surface";
export type McaButtonSize = "sm" | "md" | "lg";

const MCA_BTN_PALETTE: Record<McaButtonVariant, { bg: string; fg: string }> = {
  tangerine: { bg: "var(--mca-tangerine-fill)", fg: "var(--mca-on-tangerine)" },
  turquoise: { bg: "var(--mca-turquoise-fill)", fg: "var(--mca-on-turquoise)" },
  avocado: { bg: "var(--mca-avocado-fill)", fg: "var(--mca-on-avocado)" },
  mustard: { bg: "var(--mca-mustard-fill)", fg: "var(--mca-on-mustard)" },
  walnut: { bg: "var(--mca-walnut-fill)", fg: "var(--mca-on-walnut)" },
  surface: { bg: "var(--mca-bg-surface)", fg: "var(--mca-ink)" },
};

const MCA_BTN_SIZE: Record<McaButtonSize, string> = {
  sm: "px-3.5 py-1.5 text-xs",
  md: "px-4 py-2.5 text-xs sm:text-sm",
  lg: "px-5 py-3 text-sm",
};

/**
 * Tactile cut-paper or kidney-pill midcentury button.
 */
export function McaButton({
  variant = "tangerine",
  size = "md",
  pill = false,
  loading = false,
  disabled = false,
  className = "",
  children,
  style,
  type = "button",
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: McaButtonVariant;
  size?: McaButtonSize;
  pill?: boolean;
  loading?: boolean;
}) {
  const palette = MCA_BTN_PALETTE[variant];
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        backgroundColor: palette.bg,
        color: palette.fg,
        borderColor: "var(--mca-border)",
        borderWidth: "var(--mca-border-width)",
        borderRadius: pill ? "var(--mca-radius-pill)" : "var(--mca-radius-cut)",
        boxShadow: !isDisabled ? "var(--mca-shadow-pop)" : undefined,
        ...style,
      }}
      className={`mca-display mca-transition inline-flex cursor-pointer items-center justify-center gap-2 border-solid font-bold tracking-[0.03em] hover:-translate-y-[1px] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mca-turquoise)] disabled:cursor-not-allowed disabled:opacity-45 ${MCA_BTN_SIZE[size]} ${className}`}
      {...rest}
    >
      {loading && <McaLoader size="xs" inline />}
      <span>{children}</span>
    </button>
  );
}

/**
 * Warm cut-paper input field with tangerine validation error state.
 */
export function McaInput({
  label,
  hint,
  error,
  id,
  className = "",
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  hint?: string;
  error?: string;
}) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const errId = `${inputId}-err`;

  return (
    <div className={`min-w-0 space-y-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="mca-mono block text-[11px] font-semibold tracking-[0.1em] uppercase text-[var(--mca-ink)]"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? errId : undefined}
        style={{
          backgroundColor: "var(--mca-bg-elevated)",
          color: "var(--mca-ink)",
          borderColor: error ? "var(--mca-tangerine)" : "var(--mca-border)",
          borderWidth: "var(--mca-border-width)",
          borderRadius: "var(--mca-radius-cut)",
        }}
        className="mca-transition block w-full border-solid px-3.5 py-2.5 text-sm placeholder:text-[var(--mca-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mca-turquoise)] disabled:cursor-not-allowed disabled:opacity-45"
        {...rest}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          className="mca-mono flex items-center gap-1.5 text-xs font-semibold text-[var(--mca-tangerine-text)]"
        >
          <span
            style={{ backgroundColor: "var(--mca-tangerine)" }}
            className="inline-block h-2 w-2 shrink-0 rounded-full"
            aria-hidden="true"
          />
          <span>{error}</span>
        </p>
      ) : (
        hint && <p className="text-xs text-[var(--mca-ink-muted)]">{hint}</p>
      )}
    </div>
  );
}

/**
 * Kidney-pill midcentury badge.
 */
export function McaBadge({
  tone = "turquoise",
  children,
  className = "",
}: {
  tone?: "tangerine" | "avocado" | "turquoise" | "mustard" | "walnut";
  children: React.ReactNode;
  className?: string;
}) {
  const styles = {
    tangerine: {
      bg: "var(--mca-tangerine-soft)",
      fg: "var(--mca-tangerine-text)",
      dot: "var(--mca-tangerine)",
    },
    avocado: {
      bg: "var(--mca-avocado-soft)",
      fg: "var(--mca-avocado-text)",
      dot: "var(--mca-avocado)",
    },
    turquoise: {
      bg: "var(--mca-turquoise-soft)",
      fg: "var(--mca-turquoise-text)",
      dot: "var(--mca-turquoise)",
    },
    mustard: {
      bg: "var(--mca-mustard-soft)",
      fg: "var(--mca-mustard-text)",
      dot: "var(--mca-mustard)",
    },
    walnut: {
      bg: "var(--mca-walnut-fill)",
      fg: "var(--mca-on-walnut)",
      dot: "var(--mca-mustard)",
    },
  }[tone];

  return (
    <span
      style={{
        backgroundColor: styles.bg,
        color: styles.fg,
        borderColor: "var(--mca-border)",
        borderRadius: "var(--mca-radius-pill)",
      }}
      className={`mca-mono inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.1em] uppercase ${className}`}
    >
      <span
        style={{ backgroundColor: styles.dot }}
        className="inline-block h-1.5 w-1.5 shrink-0 rounded-full"
        aria-hidden="true"
      />
      <span>{children}</span>
    </span>
  );
}

/**
 * Atomic pill orbit loader honoring prefers-reduced-motion.
 */
export function McaLoader({
  label,
  size = "md",
  inline = false,
}: {
  label?: string;
  size?: "xs" | "md";
  inline?: boolean;
}) {
  if (inline) {
    return (
      <span
        style={{ borderColor: "currentColor", borderRadius: "var(--mca-radius-pill)" }}
        className="relative inline-block h-3 w-7 overflow-hidden border align-middle"
        aria-hidden="true"
      >
        <span
          style={{ backgroundColor: "currentColor" }}
          className="mca-orbit-pulse absolute top-[1.5px] left-0.5 h-2 w-2 rounded-full"
        />
      </span>
    );
  }

  return (
    <div className="min-w-0 space-y-2" role="status" aria-live="polite">
      <div
        style={{
          borderColor: "var(--mca-border)",
          backgroundColor: "var(--mca-bg-well)",
          borderRadius: "var(--mca-radius-pill)",
        }}
        className={`relative w-full overflow-hidden border-2 ${size === "xs" ? "h-3.5" : "h-4.5"}`}
      >
        <div
          style={{
            backgroundColor: "var(--mca-turquoise-fill)",
            borderRadius: "var(--mca-radius-pill)",
          }}
          className="mca-orbit-pulse absolute inset-y-0.5 left-1 w-1/3"
        />
      </div>
      {label && (
        <div className="mca-mono text-[11px] font-semibold tracking-[0.08em] uppercase text-[var(--mca-ink-muted)]">
          {label}
        </div>
      )}
    </div>
  );
}

/**
 * Organic kidney-pill midcentury tab selector.
 */
export function McaTabs<T extends string>({
  items,
  value,
  onChange,
  accent = "walnut",
}: {
  items: { value: T; label: string }[];
  value: T;
  onChange: (next: T) => void;
  accent?: "walnut" | "turquoise" | "tangerine";
}) {
  const activeBg =
    accent === "turquoise"
      ? "var(--mca-turquoise-fill)"
      : accent === "tangerine"
        ? "var(--mca-tangerine-fill)"
        : "var(--mca-walnut-fill)";
  const activeFg =
    accent === "turquoise"
      ? "var(--mca-on-turquoise)"
      : accent === "tangerine"
        ? "var(--mca-on-tangerine)"
        : "var(--mca-on-walnut)";

  return (
    <div
      role="tablist"
      style={{
        borderColor: "var(--mca-border)",
        backgroundColor: "var(--mca-bg-surface)",
        borderRadius: "var(--mca-radius-kidney)",
      }}
      className="inline-flex max-w-full flex-wrap gap-1.5 border-2 p-1.5"
    >
      {items.map((item) => {
        const active = item.value === value;
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.value)}
            style={{
              backgroundColor: active ? activeBg : "transparent",
              color: active ? activeFg : "var(--mca-ink)",
              borderRadius: "var(--mca-radius-pill)",
            }}
            className="mca-display mca-transition cursor-pointer px-3.5 py-1.5 text-xs font-bold tracking-[0.03em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mca-turquoise)]"
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Kidney-pill atomic switch control.
 */
export function McaSwitch({
  checked,
  onChange,
  label,
  description,
  disabled = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
}) {
  return (
    <div className="flex min-w-0 items-start justify-between gap-4">
      <div className="min-w-0">
        <div className="text-sm font-bold text-[var(--mca-ink)]">{label}</div>
        {description && (
          <div className="mt-0.5 text-xs text-[var(--mca-ink-muted)]">{description}</div>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--mca-turquoise-fill)" : "var(--mca-bg-well)",
          borderColor: "var(--mca-border)",
          borderRadius: "var(--mca-radius-pill)",
        }}
        className="mca-transition relative h-7 w-13 shrink-0 cursor-pointer border-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mca-turquoise)] disabled:cursor-not-allowed disabled:opacity-45"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--mca-mustard-fill)" : "var(--mca-walnut-fill)",
            borderColor: "var(--mca-border)",
            transform: checked ? "translateX(24px)" : "translateX(2px)",
          }}
          className="mca-transition absolute top-[2px] left-0 block h-5 w-5 rounded-full border-2"
          aria-hidden="true"
        />
      </button>
    </div>
  );
}

export function MidcenturyAtomicPrimitivesDemo({ locale = "zh" }: { locale?: AtomicLocale }) {
  const isZh = locale === "zh";
  const [tab, setTab] = React.useState<"palette" | "controls" | "motion">("palette");
  const [motif, setMotif] = React.useState<McaMotifId>("starburst-clock");
  const [showError, setShowError] = React.useState(true);
  const [isLoading, setIsLoading] = React.useState(false);
  const [breezeOn, setBreezeOn] = React.useState(true);
  const [popMotion, setPopMotion] = React.useState(false);

  const motifs: { id: McaMotifId; zh: string; en: string }[] = [
    { id: "starburst-clock", zh: "星芒挂钟", en: "Starburst" },
    { id: "boomerang-lounge", zh: "回旋镖椅", en: "Boomerang" },
    { id: "breeze-block", zh: "通风花砖", en: "Breeze Block" },
    { id: "atomic-orbit", zh: "原子轨道", en: "Atomic Orbit" },
    { id: "bass-cutout", zh: "剪纸片头", en: "Bass Cutout" },
    { id: "desert-pavilion", zh: "蝴蝶屋顶", en: "Pavilion" },
  ];

  return (
    <div
      className={`mca-root min-h-full w-full overflow-x-hidden ${breezeOn ? "mca-breeze-grid" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-7 px-4 py-7 sm:px-6 lg:px-8">
        <header
          style={{
            borderColor: "var(--mca-border)",
            backgroundColor: "var(--mca-bg-elevated)",
            borderRadius: "var(--mca-radius-cut)",
            boxShadow: "var(--mca-shadow-cut)",
          }}
          className="flex flex-wrap items-center justify-between gap-4 border-2 p-5"
        >
          <div className="flex min-w-0 items-center gap-3.5">
            <McaStarburstMark className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <McaBadge tone="tangerine">TN-BRAND-131</McaBadge>
                <McaBadge tone="turquoise">PALM SPRINGS · 1959</McaBadge>
              </div>
              <h1 className="mca-display mt-1 text-2xl font-extrabold sm:text-3xl">
                {isZh ? "中世纪原子摩登 · 原语实验室" : "MIDCENTURY ATOMIC · PRIMITIVES LAB"}
              </h1>
            </div>
          </div>
          <McaBadge tone="walnut">{isZh ? "衔接 Deco 与 Memphis" : "1950–60S MODERN"}</McaBadge>
        </header>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <McaTabs
            value={tab}
            onChange={setTab}
            accent="walnut"
            items={[
              { value: "palette", label: isZh ? "五色中世纪色盘" : "5-Hue Palette & SVGs" },
              { value: "controls", label: isZh ? "七态剪纸控件" : "7-State Controls" },
              { value: "motion", label: isZh ? "原子弹跳动效" : "Atomic Motion" },
            ]}
          />
          <span className="mca-mono text-xs font-semibold text-[var(--mca-turquoise-text)]">
            {isZh ? "切角 6PX · 肾形圆角 18PX" : "CUT 6PX · KIDNEY 18PX"}
          </span>
        </div>

        {tab === "palette" && (
          <section className="mca-cutout-pop grid grid-cols-1 gap-6 lg:grid-cols-12">
            <McaCutoutCard
              accent="tangerine"
              code="PALETTE · 5 HUES"
              title={
                isZh ? "中世纪原子双极性色盘（AA+ 验证）" : "FIVE-HUE ATOMIC PALETTE (WCAG AA+)"
              }
              className="lg:col-span-7"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  {
                    name: isZh ? "焦橘主操作" : "Burnt Tangerine",
                    tok: "--mca-tangerine-fill / --mca-on-tangerine",
                    bg: "var(--mca-tangerine-fill)",
                    fg: "var(--mca-on-tangerine)",
                    cr: "5.18:1 / 5.63:1",
                  },
                  {
                    name: isZh ? "松石绿星芒" : "Atomic Turquoise",
                    tok: "--mca-turquoise-fill / --mca-on-turquoise",
                    bg: "var(--mca-turquoise-fill)",
                    fg: "var(--mca-on-turquoise)",
                    cr: "5.95:1 / 7.28:1",
                  },
                  {
                    name: isZh ? "牛油果橄榄绿" : "Avocado Olive",
                    tok: "--mca-avocado-fill / --mca-on-avocado",
                    bg: "var(--mca-avocado-fill)",
                    fg: "var(--mca-on-avocado)",
                    cr: "7.07:1 / 7.74:1",
                  },
                  {
                    name: isZh ? "日芒芥末黄" : "Sunburst Mustard",
                    tok: "--mca-mustard-fill / --mca-on-mustard",
                    bg: "var(--mca-mustard-fill)",
                    fg: "var(--mca-on-mustard)",
                    cr: "8.16:1 / 8.60:1",
                  },
                ].map((s) => (
                  <div
                    key={s.tok}
                    style={{
                      backgroundColor: s.bg,
                      color: s.fg,
                      borderColor: "var(--mca-border)",
                      borderRadius: "var(--mca-radius-cut)",
                    }}
                    className="min-w-0 border-2 p-3.5"
                  >
                    <div className="mca-display text-sm font-extrabold">{s.name}</div>
                    <div className="mca-mono mt-1 text-[10px] opacity-90">{s.tok}</div>
                    <div className="mca-mono mt-2 inline-block rounded-full border border-current px-2 py-0.5 text-[10px] font-semibold">
                      {s.cr}
                    </div>
                  </div>
                ))}
              </div>
              <div
                style={{
                  borderColor: "var(--mca-border-subtle)",
                  backgroundColor: "var(--mca-bg-surface)",
                  borderRadius: "var(--mca-radius-cut)",
                }}
                className="mt-4 flex flex-wrap gap-3 border-2 p-3"
              >
                <span className="mca-mono text-xs font-semibold text-[var(--mca-tangerine-text)]">
                  --mca-tangerine-text
                </span>
                <span className="mca-mono text-xs font-semibold text-[var(--mca-avocado-text)]">
                  --mca-avocado-text
                </span>
                <span className="mca-mono text-xs font-semibold text-[var(--mca-turquoise-text)]">
                  --mca-turquoise-text
                </span>
                <span className="mca-mono text-xs font-semibold text-[var(--mca-mustard-text)]">
                  --mca-mustard-text
                </span>
              </div>
            </McaCutoutCard>

            <McaCutoutCard
              accent="turquoise"
              code="SVG · ATOMIC"
              title={isZh ? "原子剪纸与建筑图版库" : "ATOMIC CUTOUT SVG PLATES"}
              className="lg:col-span-5"
            >
              <McaAtomicMotif motif={motif} className="h-44 w-full" />
              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {motifs.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMotif(m.id)}
                    style={{
                      borderColor: "var(--mca-border)",
                      backgroundColor:
                        motif === m.id ? "var(--mca-walnut-fill)" : "var(--mca-bg-surface)",
                      color: motif === m.id ? "var(--mca-on-walnut)" : "var(--mca-ink)",
                      borderRadius: "var(--mca-radius-cut)",
                    }}
                    className="mca-mono mca-transition cursor-pointer border-2 px-2 py-1.5 text-[10px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mca-turquoise)]"
                  >
                    {isZh ? m.zh : m.en}
                  </button>
                ))}
              </div>
            </McaCutoutCard>
          </section>
        )}

        {tab === "controls" && (
          <section className="mca-cutout-pop grid grid-cols-1 gap-6 lg:grid-cols-12">
            <McaCutoutCard
              accent="avocado"
              code="STATES · 1-7"
              title={isZh ? "按钮、胶囊徽章与轨道加载" : "BUTTONS, PILLS & ORBIT LOADER"}
              className="lg:col-span-6"
            >
              <div className="flex flex-wrap gap-2.5">
                <McaButton variant="tangerine">{isZh ? "焦橘主钮" : "Tangerine"}</McaButton>
                <McaButton variant="turquoise" pill>
                  {isZh ? "松石胶囊" : "Turquoise Pill"}
                </McaButton>
                <McaButton variant="avocado">{isZh ? "牛油果绿" : "Avocado"}</McaButton>
                <McaButton variant="mustard">{isZh ? "芥末星芒" : "Mustard"}</McaButton>
                <McaButton
                  variant="walnut"
                  loading={isLoading}
                  onClick={() => setIsLoading((v) => !v)}
                >
                  {isLoading
                    ? isZh
                      ? "停止旋转"
                      : "Stop Orbit"
                    : isZh
                      ? "触发加载态"
                      : "Toggle Loading"}
                </McaButton>
                <McaButton variant="surface" disabled>
                  {isZh ? "禁用状态" : "Disabled"}
                </McaButton>
              </div>
              <div className="mt-5 space-y-4">
                <McaLoader label={isZh ? "原子轨道脉冲加载条" : "ATOMIC ORBIT PULSE LOADER"} />
                <div className="flex flex-wrap gap-2">
                  <McaBadge tone="tangerine">SAUL BASS</McaBadge>
                  <McaBadge tone="turquoise">STARBURST</McaBadge>
                  <McaBadge tone="avocado">TEAK LOUNGE</McaBadge>
                  <McaBadge tone="mustard">HI-FI 59</McaBadge>
                  <McaBadge tone="walnut">PALM SPRINGS</McaBadge>
                </div>
              </div>
            </McaCutoutCard>

            <McaCutoutCard
              accent="mustard"
              code="FORM · SWITCH"
              title={isZh ? "剪纸输入框与肾形开关" : "CUTOUT FORM & KIDNEY SWITCH"}
              className="lg:col-span-6"
            >
              <div className="space-y-4">
                <McaInput
                  label={isZh ? "黑胶唱片压制号" : "VINYL PRESSING CATALOG"}
                  defaultValue="SP59-LP-108"
                  hint={isZh ? "立体声 33⅓ 转棕榈泉沙龙版" : "33⅓ RPM Palm Springs Hi-Fi edition"}
                />
                <McaInput
                  label={isZh ? "色板合规校验（演示报错）" : "PALETTE GUARD (DEMO ERROR)"}
                  defaultValue="NEON-MAGENTA-88"
                  error={
                    showError
                      ? isZh
                        ? "检测到 80 年代荧光紫红，请切回 1959 暖柚木与焦橘色系。"
                        : "1980s neon magenta detected; stay within warm 1959 teak & tangerine tones."
                      : undefined
                  }
                />
                <div
                  style={{
                    borderColor: "var(--mca-border-subtle)",
                    backgroundColor: "var(--mca-bg-surface)",
                    borderRadius: "var(--mca-radius-cut)",
                  }}
                  className="space-y-3 border-2 p-3.5"
                >
                  <McaSwitch
                    checked={showError}
                    onChange={setShowError}
                    label={isZh ? "展示表单报错状态" : "Show Validation Alert"}
                    description={
                      isZh ? "焦橘色边框 + 无障碍警报提示" : "Tangerine border + role='alert'"
                    }
                  />
                  <McaSwitch
                    checked={breezeOn}
                    onChange={setBreezeOn}
                    label={isZh ? "显示棕榈泉通风花砖底纹" : "Show Breeze-Block Diamond Grid"}
                    description={
                      isZh ? "32px 纯 CSS 45° 菱形背景网" : "32px pure-CSS 45° diamond lattice"
                    }
                  />
                </div>
              </div>
            </McaCutoutCard>
          </section>
        )}

        {tab === "motion" && (
          <section className="mca-cutout-pop">
            <McaCutoutCard
              accent="turquoise"
              code="MOTION · JAZZ SWING"
              title={
                isZh ? "轻快原子微弹节奏与 1.85px 图标" : "BUOYANT ATOMIC MOTION & 1.85PX ICONS"
              }
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-[var(--mca-ink-secondary)]">
                  {isZh
                    ? "带 1.15 轻盈过冲的 --mca-ease-atomic 曲线，恰如 1959 爵士鼓刷与星芒钟摆般乐观爽利。"
                    : "Optimistic 1.15 overshoot curve (--mca-ease-atomic) evoking 1959 jazz hi-fi charm without sluggish wobble."}
                </p>
                <McaButton
                  variant="turquoise"
                  size="sm"
                  pill
                  onClick={() => setPopMotion((v) => !v)}
                >
                  <McaIcon icon={popMotion ? RotateCcw : Play} size="xs" />
                  <span>
                    {popMotion ? (isZh ? "复位" : "Reset") : isZh ? "播放动效" : "Play Swing"}
                  </span>
                </McaButton>
              </div>
              <div className="space-y-3">
                {[
                  {
                    token: "--mca-dur-pop",
                    ms: 150,
                    label: isZh ? "剪纸轻弹 · 150ms" : "Cutout Pop · 150ms",
                    bg: "var(--mca-tangerine-fill)",
                  },
                  {
                    token: "--mca-dur-glide",
                    ms: 260,
                    label: isZh ? "回旋滑移 · 260ms" : "Boomerang Glide · 260ms",
                    bg: "var(--mca-turquoise-fill)",
                  },
                  {
                    token: "--mca-dur-reveal",
                    ms: 420,
                    label: isZh ? "封套显影 · 420ms" : "Sleeve Reveal · 420ms",
                    bg: "var(--mca-avocado-fill)",
                  },
                ].map((tr) => (
                  <div key={tr.token}>
                    <div className="mca-mono mb-1 flex justify-between text-xs font-semibold">
                      <span>{tr.label}</span>
                      <span className="text-[var(--mca-ink-muted)]">{tr.token}</span>
                    </div>
                    <div
                      style={{
                        borderColor: "var(--mca-border)",
                        backgroundColor: "var(--mca-bg-well)",
                        borderRadius: "var(--mca-radius-pill)",
                      }}
                      className="h-5 w-full overflow-hidden border-2 p-0.5"
                    >
                      <div
                        style={{
                          backgroundColor: tr.bg,
                          width: popMotion ? "86%" : "16%",
                          borderRadius: "var(--mca-radius-pill)",
                          transitionProperty: "width",
                          transitionDuration: `${tr.ms}ms`,
                          transitionTimingFunction: "cubic-bezier(0.22, 1.15, 0.36, 1)",
                        }}
                        className="h-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-6">
                {[
                  { icon: Sparkles, name: "STARBURST" },
                  { icon: Disc3, name: "HI-FI LP" },
                  { icon: Film, name: "TITLE" },
                  { icon: Home, name: "PAVILION" },
                  { icon: Sun, name: "DESERT" },
                  { icon: Palette, name: "CUTOUT" },
                ].map((item) => (
                  <div
                    key={item.name}
                    style={{
                      borderColor: "var(--mca-border-subtle)",
                      backgroundColor: "var(--mca-bg-surface)",
                      borderRadius: "var(--mca-radius-cut)",
                    }}
                    className="flex items-center gap-2 border-2 p-2.5"
                  >
                    <McaIcon icon={item.icon} size="md" />
                    <span className="mca-mono text-[10px] font-semibold">{item.name}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div
                  style={{
                    borderColor: "var(--mca-border-subtle)",
                    backgroundColor: "var(--mca-bg-surface)",
                    borderRadius: "var(--mca-radius-cut)",
                  }}
                  className="border-2 p-4"
                >
                  <div className="mca-mono mb-1 flex items-center gap-1.5 text-xs font-semibold text-[var(--mca-avocado-text)]">
                    <McaIcon icon={Compass} size="xs" />
                    <span>{isZh ? "原子现代准绳 · DO" : "MIDCENTURY CRAFT · DO"}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--mca-ink-secondary)]">
                    {isZh
                      ? "保持暖灰泥/胡桃木基底，用焦橘、牛油果绿、松石绿与芥末黄搭配星芒回旋镖剪纸和 6px/胶囊圆角层次。"
                      : "Ground screens in warm stucco or teak walnut, accenting with tangerine, avocado, turquoise, and mustard cutouts."}
                  </p>
                </div>
                <div
                  style={{
                    borderColor: "var(--mca-border-subtle)",
                    backgroundColor: "var(--mca-bg-surface)",
                    borderRadius: "var(--mca-radius-cut)",
                  }}
                  className="border-2 p-4"
                >
                  <div className="mca-mono mb-1 flex items-center gap-1.5 text-xs font-semibold text-[var(--mca-tangerine-text)]">
                    <McaIcon icon={Layers} size="xs" />
                    <span>{isZh ? "年代串味禁令 · DON'T" : "ERA REDLINE · DON'T"}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--mca-ink-secondary)]">
                    {isZh
                      ? "切忌混入 20 年代黑金 Art Deco 金属光泽或 80 年代荧光粉青孟菲斯波浪线。"
                      : "Never mix 1920s black-gold Art Deco chrome or 1980s neon pink Memphis squiggles into 1950s atomic warmth."}
                  </p>
                </div>
              </div>
            </McaCutoutCard>
          </section>
        )}
      </div>
    </div>
  );
}

export default MidcenturyAtomicPrimitivesDemo;
