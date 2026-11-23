import {
  AlertTriangle,
  Disc,
  Flame,
  Megaphone,
  Paperclip,
  Play,
  Printer,
  Radio,
  RotateCcw,
  Scissors,
  Sparkles,
  Ticket,
  Volume2,
  Zap,
} from "lucide-react";
import * as React from "react";

export type ZneLocale = "zh" | "en";
export type ZneIconSize = "xs" | "sm" | "md" | "lg";
export type ZneFlyerVariant = "amp" | "safety-pin" | "cassette" | "toner-jam";

/**
 * Clean-room safety-pin & cut-line collective emblem for STATIC // ZINE #09.
 */
export function ZneSafetyPinMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect
        x="2"
        y="2"
        width="32"
        height="32"
        fill="var(--zne-acid)"
        stroke="var(--zne-rule)"
        strokeWidth="2.4"
      />
      <path
        d="M9 22.5C6.8 22.5 5.5 20.8 5.5 18.5C5.5 16.2 6.8 14.5 9 14.5H26.5C28.8 14.5 30.5 16.2 30.5 18.5C30.5 20.8 28.8 22.5 26.5 22.5H13.5"
        stroke="#0e0e0e"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle
        cx="9.5"
        cy="18.5"
        r="2.5"
        fill="var(--zne-magenta)"
        stroke="#0e0e0e"
        strokeWidth="1.8"
      />
      <path d="M24 11L30 18.5L24 26" stroke="var(--zne-magenta)" strokeWidth="2.2" />
    </svg>
  );
}

const ZNE_ICON_SPEC: Record<ZneIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 2.3 },
  sm: { px: 16, stroke: 2.2 },
  md: { px: 18, stroke: 2.2 },
  lg: { px: 22, stroke: 2.1 },
};

/**
 * Chunky 2.2px marker & stencil icon wrapper over lucide-react.
 */
export function ZneIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: ZneIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = ZNE_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Stepped photocopier-drum loading indicator (honors prefers-reduced-motion).
 */
export function ZneLoader({
  size = "sm",
  label,
  className = "",
}: {
  size?: "xs" | "sm" | "md";
  label?: string;
  className?: string;
}) {
  const dim = size === "xs" ? "h-3.5 w-3.5" : size === "md" ? "h-5 w-5" : "h-4 w-4";
  return (
    <span
      role="status"
      aria-live="polite"
      className={`zne-mono inline-flex items-center gap-2 text-xs font-bold uppercase ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`${dim} zne-jitter-spin shrink-0`}
        aria-hidden="true"
      >
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeDasharray="6 4"
        />
        <rect x="9" y="9" width="6" height="6" fill="currentColor" />
      </svg>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

/**
 * Stark offset-shadow cut-out button with complete 7-state boundaries.
 */
export function ZneButton({
  variant = "magenta",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  children,
  type = "button",
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "magenta" | "acid" | "cutout" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}) {
  const isDisabled = disabled || loading;
  const sizeCls =
    size === "sm"
      ? "px-3 py-1.5 text-xs gap-1.5"
      : size === "lg"
        ? "px-5 py-3 text-sm gap-2"
        : "px-4 py-2 text-xs gap-2";

  const styleMap: Record<"magenta" | "acid" | "cutout" | "outline" | "ghost", React.CSSProperties> =
    {
      magenta: {
        backgroundColor: "var(--zne-magenta)",
        color: "var(--zne-on-magenta)",
        borderColor: "var(--zne-rule)",
        boxShadow: "var(--zne-shadow-hard-sm)",
      },
      acid: {
        backgroundColor: "var(--zne-acid)",
        color: "var(--zne-on-acid)",
        borderColor: "var(--zne-rule)",
        boxShadow: "var(--zne-shadow-hard-sm)",
      },
      cutout: {
        backgroundColor: "var(--zne-bg-cutout)",
        color: "var(--zne-on-cutout)",
        borderColor: "var(--zne-rule)",
        boxShadow: "var(--zne-shadow-hard-sm)",
      },
      outline: {
        backgroundColor: "var(--zne-bg-elevated)",
        color: "var(--zne-ink)",
        borderColor: "var(--zne-rule)",
        boxShadow: "var(--zne-shadow-hard-sm)",
      },
      ghost: {
        backgroundColor: "transparent",
        color: "var(--zne-ink)",
        borderColor: "transparent",
        boxShadow: "none",
      },
    };

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        borderRadius: "var(--zne-radius-none)",
        ...styleMap[variant],
      }}
      className={`zne-transition zne-mono inline-flex items-center justify-center border-2 font-bold tracking-[0.06em] uppercase hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--zne-focus)] disabled:translate-x-0 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-45 ${sizeCls} ${className}`}
      {...rest}
    >
      {loading ? <ZneLoader size="xs" className="text-current" /> : null}
      {children}
    </button>
  );
}

/**
 * Typewriter form input with aria-invalid and role="alert" xerox stamp errors.
 */
export function ZneInput({
  label,
  hint,
  error,
  id,
  className = "",
  disabled = false,
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  hint?: string;
  error?: string;
}) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errId = `${inputId}-err`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0 space-y-1.5">
      {label ? (
        <label
          htmlFor={inputId}
          className="zne-mono block text-xs font-bold tracking-[0.1em] text-[var(--zne-ink)] uppercase"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : hint ? hintId : undefined}
        style={{
          backgroundColor: error ? "var(--zne-error-soft)" : "var(--zne-bg-elevated)",
          borderColor: error ? "var(--zne-error)" : "var(--zne-rule)",
          borderRadius: "var(--zne-radius-none)",
          color: "var(--zne-ink)",
        }}
        className={`zne-transition zne-mono w-full border-2 px-3 py-2 text-sm placeholder:text-[var(--zne-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--zne-focus)] disabled:cursor-not-allowed disabled:opacity-45 ${className}`}
        {...rest}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          className="zne-mono flex items-start gap-1.5 text-xs font-bold text-[var(--zne-error-text)]"
        >
          <ZneIcon icon={AlertTriangle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="zne-mono text-[11px] text-[var(--zne-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Stamped DIY cut-out tag badge.
 */
export function ZneBadge({
  tone = "paper",
  children,
  className = "",
}: {
  tone?: "cutout" | "magenta" | "acid" | "paper";
  children: React.ReactNode;
  className?: string;
}) {
  const styles: Record<"cutout" | "magenta" | "acid" | "paper", React.CSSProperties> = {
    cutout: {
      backgroundColor: "var(--zne-bg-cutout)",
      color: "var(--zne-on-cutout)",
      borderColor: "var(--zne-rule)",
    },
    magenta: {
      backgroundColor: "var(--zne-magenta)",
      color: "var(--zne-on-magenta)",
      borderColor: "var(--zne-rule)",
    },
    acid: {
      backgroundColor: "var(--zne-acid)",
      color: "var(--zne-on-acid)",
      borderColor: "var(--zne-rule)",
    },
    paper: {
      backgroundColor: "var(--zne-bg-elevated)",
      color: "var(--zne-ink)",
      borderColor: "var(--zne-rule)",
    },
  };

  return (
    <span
      style={styles[tone]}
      className={`zne-mono inline-flex items-center gap-1.5 border-2 px-2 py-0.5 text-[11px] font-bold tracking-[0.08em] uppercase ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Rotated cut-out headline strip (-1.5deg / +1deg) evoking hand-pasted ransom notes.
 */
export function ZneRansomStrip({
  tone = "cutout",
  tilt = "left",
  children,
  className = "",
}: {
  tone?: "cutout" | "magenta" | "acid";
  tilt?: "left" | "right" | "none";
  children: React.ReactNode;
  className?: string;
}) {
  const toneStyle: Record<"cutout" | "magenta" | "acid", React.CSSProperties> = {
    cutout: {
      backgroundColor: "var(--zne-bg-cutout)",
      color: "var(--zne-on-cutout)",
      borderColor: "var(--zne-rule)",
    },
    magenta: {
      backgroundColor: "var(--zne-magenta)",
      color: "var(--zne-on-magenta)",
      borderColor: "var(--zne-rule)",
    },
    acid: {
      backgroundColor: "var(--zne-acid)",
      color: "var(--zne-on-acid)",
      borderColor: "var(--zne-rule)",
    },
  };
  const tiltCls = tilt === "left" ? "zne-tilt-left" : tilt === "right" ? "zne-tilt-right" : "";

  return (
    <span
      style={toneStyle[tone]}
      className={`zne-display inline-block border-2 px-3 py-1 tracking-[-0.01em] uppercase ${tiltCls} ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Flyer / collage panel pinned with pure-CSS translucent masking-tape corner strips.
 */
export function ZneTapedCard({
  tapePosition = "corners",
  tilt = "none",
  children,
  className = "",
}: {
  tapePosition?: "corners" | "top";
  tilt?: "left" | "right" | "none";
  children: React.ReactNode;
  className?: string;
}) {
  const tiltCls = tilt === "left" ? "zne-tilt-left" : tilt === "right" ? "zne-tilt-right" : "";

  return (
    <div
      style={{
        backgroundColor: "var(--zne-bg-elevated)",
      }}
      className={`zne-hard-box relative min-w-0 p-5 ${tiltCls} ${className}`}
    >
      {tapePosition === "corners" ? (
        <>
          <span
            aria-hidden="true"
            style={{ transform: "rotate(-16deg)" }}
            className="zne-tape-strip pointer-events-none absolute -top-2.5 -left-3 z-10 h-4 w-12"
          />
          <span
            aria-hidden="true"
            style={{ transform: "rotate(14deg)" }}
            className="zne-tape-strip pointer-events-none absolute -right-3 -bottom-2.5 z-10 h-4 w-12"
          />
        </>
      ) : (
        <span
          aria-hidden="true"
          style={{ transform: "translateX(-50%) rotate(-2deg)" }}
          className="zne-tape-strip pointer-events-none absolute -top-2.5 left-1/2 z-10 h-4 w-16"
        />
      )}
      {children}
    </div>
  );
}

/**
 * Jagged dashed scissor-cut coupon stub with interactive clip toggle.
 */
export function ZneCoupon({
  code,
  label,
  clipped = false,
  onToggleClip,
  children,
  className = "",
}: {
  code: string;
  label: string;
  clipped?: boolean;
  onToggleClip?: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      style={{
        backgroundColor: clipped ? "var(--zne-magenta-soft)" : "var(--zne-bg-elevated)",
      }}
      className={`zne-coupon relative min-w-0 p-4 ${className}`}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-[var(--zne-rule)] pb-2">
        <span className="zne-mono inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.12em] text-[var(--zne-magenta-text)] uppercase">
          <ZneIcon icon={Scissors} size="xs" />
          <span>{label}</span>
        </span>
        <span className="zne-mono bg-[var(--zne-acid)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--zne-on-acid)]">
          {code}
        </span>
      </div>
      <div className="space-y-3">{children}</div>
      {onToggleClip ? (
        <div className="mt-4">
          <ZneButton
            variant={clipped ? "acid" : "cutout"}
            size="sm"
            onClick={onToggleClip}
            className="w-full"
          >
            <ZneIcon icon={Scissors} size="xs" />
            <span>{clipped ? "CLIPPED ✓" : "CLIP COUPON"}</span>
          </ZneButton>
        </div>
      ) : null}
    </div>
  );
}

/**
 * Chunky mechanical copier switch.
 */
export function ZneToggle({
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
    <div className="flex min-w-0 items-start justify-between gap-4 py-3">
      <div className="min-w-0">
        <div className="text-sm font-bold text-[var(--zne-ink)] uppercase">{label}</div>
        {description ? (
          <p className="mt-0.5 text-xs leading-relaxed text-[var(--zne-ink-muted)]">
            {description}
          </p>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--zne-magenta)" : "var(--zne-bg-surface)",
          borderColor: "var(--zne-rule)",
        }}
        className="zne-transition relative mt-0.5 inline-flex h-6 w-12 shrink-0 items-center border-2 p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--zne-focus)] disabled:cursor-not-allowed disabled:opacity-45"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--zne-acid)" : "var(--zne-ink)",
            transform: checked ? "translateX(22px)" : "translateX(0px)",
          }}
          className="zne-transition block h-4 w-4 border border-[var(--zne-rule)]"
        />
      </button>
    </div>
  );
}

/**
 * Cut-out folder index tabs with stark ink inversion.
 */
export function ZneTabs({
  items,
  value,
  onChange,
  className = "",
}: {
  items: Array<{ id: string; label: string; count?: number }>;
  value: string;
  onChange: (id: string) => void;
  className?: string;
}) {
  return (
    <div role="tablist" className={`flex flex-wrap gap-2 ${className}`}>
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
              backgroundColor: active ? "var(--zne-acid)" : "var(--zne-bg-elevated)",
              color: active ? "var(--zne-on-acid)" : "var(--zne-ink)",
              borderColor: "var(--zne-rule)",
              boxShadow: active ? "var(--zne-shadow-hard-sm)" : "none",
            }}
            className="zne-transition zne-mono inline-flex items-center gap-1.5 border-2 px-3 py-1.5 text-xs font-bold tracking-[0.06em] uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--zne-focus)]"
          >
            <span>{item.label}</span>
            {item.count !== undefined ? <span className="opacity-80">[{item.count}]</span> : null}
          </button>
        );
      })}
    </div>
  );
}

/**
 * High-contrast Xerox collage SVG flyer plates.
 */
export function ZneFlyerPlate({
  variant,
  stamp,
  edition,
  className = "",
}: {
  variant: ZneFlyerVariant;
  stamp?: string;
  edition?: string;
  className?: string;
}) {
  return (
    <figure
      style={{
        backgroundColor: "var(--zne-bg-surface)",
        borderColor: "var(--zne-rule)",
      }}
      className={`min-w-0 overflow-hidden border-2 ${className}`}
    >
      <div className="zne-xerox-grain relative aspect-[4/3] w-full overflow-hidden p-4">
        {variant === "amp" ? (
          <svg viewBox="0 0 300 220" fill="none" className="h-full w-full" aria-hidden="true">
            <rect
              x="26"
              y="24"
              width="248"
              height="172"
              fill="var(--zne-bg-elevated)"
              stroke="var(--zne-rule)"
              strokeWidth="4"
            />
            <rect x="44" y="42" width="212" height="44" fill="var(--zne-bg-cutout)" />
            <circle cx="72" cy="64" r="8" fill="var(--zne-acid)" />
            <circle cx="102" cy="64" r="8" fill="var(--zne-magenta)" />
            <circle cx="132" cy="64" r="8" fill="var(--zne-on-cutout)" />
            <rect x="172" y="54" width="66" height="20" fill="var(--zne-acid)" />
            <circle
              cx="102"
              cy="140"
              r="36"
              stroke="var(--zne-rule)"
              strokeWidth="4"
              strokeDasharray="6 4"
            />
            <circle cx="102" cy="140" r="14" fill="var(--zne-magenta)" />
            <circle
              cx="198"
              cy="140"
              r="36"
              stroke="var(--zne-rule)"
              strokeWidth="4"
              strokeDasharray="6 4"
            />
            <circle cx="198" cy="140" r="14" fill="var(--zne-rule)" />
            <path d="M10 18L44 48M290 18L256 48" stroke="var(--zne-magenta)" strokeWidth="4" />
          </svg>
        ) : null}

        {variant === "safety-pin" ? (
          <svg viewBox="0 0 300 220" fill="none" className="h-full w-full" aria-hidden="true">
            <polygon
              points="150,14 176,72 240,62 198,110 250,152 184,154 172,208 134,160 72,184 96,124 44,90 108,82"
              fill="var(--zne-acid)"
              stroke="var(--zne-rule)"
              strokeWidth="4"
            />
            <path
              d="M72 130C56 130 46 118 46 104C46 90 56 78 72 78H222C238 78 250 90 250 104C250 118 238 130 222 130H108"
              stroke="var(--zne-rule)"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <circle
              cx="72"
              cy="104"
              r="11"
              fill="var(--zne-magenta)"
              stroke="var(--zne-rule)"
              strokeWidth="4"
            />
            <path d="M206 62L248 104L206 146" stroke="var(--zne-magenta)" strokeWidth="6" />
          </svg>
        ) : null}

        {variant === "cassette" ? (
          <svg viewBox="0 0 300 220" fill="none" className="h-full w-full" aria-hidden="true">
            <rect
              x="24"
              y="34"
              width="252"
              height="152"
              fill="var(--zne-bg-cutout)"
              stroke="var(--zne-rule)"
              strokeWidth="4"
            />
            <rect
              x="40"
              y="50"
              width="220"
              height="58"
              fill="var(--zne-acid)"
              stroke="var(--zne-rule)"
              strokeWidth="3"
            />
            <line x1="54" y1="70" x2="188" y2="70" stroke="#0e0e0e" strokeWidth="4" />
            <line x1="54" y1="88" x2="142" y2="88" stroke="#0e0e0e" strokeWidth="3" />
            <rect x="204" y="60" width="44" height="36" fill="var(--zne-magenta)" />
            <circle
              cx="106"
              cy="142"
              r="20"
              fill="var(--zne-bg-elevated)"
              stroke="var(--zne-rule)"
              strokeWidth="4"
            />
            <circle
              cx="194"
              cy="142"
              r="20"
              fill="var(--zne-bg-elevated)"
              stroke="var(--zne-rule)"
              strokeWidth="4"
            />
            <rect x="130" y="130" width="40" height="24" fill="var(--zne-magenta)" />
          </svg>
        ) : null}

        {variant === "toner-jam" ? (
          <svg viewBox="0 0 300 220" fill="none" className="h-full w-full" aria-hidden="true">
            <rect
              x="22"
              y="24"
              width="256"
              height="172"
              fill="var(--zne-bg-elevated)"
              stroke="var(--zne-rule)"
              strokeWidth="4"
            />
            <path
              d="M22 68H278M22 110H278M22 152H278"
              stroke="var(--zne-rule)"
              strokeWidth="3"
              strokeDasharray="10 6"
            />
            <rect
              x="48"
              y="42"
              width="128"
              height="44"
              transform="rotate(-3 48 42)"
              fill="var(--zne-magenta)"
              stroke="var(--zne-rule)"
              strokeWidth="3"
            />
            <rect
              x="112"
              y="96"
              width="142"
              height="48"
              transform="rotate(2 112 96)"
              fill="var(--zne-acid)"
              stroke="var(--zne-rule)"
              strokeWidth="3"
            />
            <rect
              x="64"
              y="148"
              width="136"
              height="30"
              transform="rotate(-1.5 64 148)"
              fill="var(--zne-bg-cutout)"
            />
          </svg>
        ) : null}
      </div>

      {stamp || edition ? (
        <figcaption
          style={{ borderColor: "var(--zne-rule)", backgroundColor: "var(--zne-bg-elevated)" }}
          className="flex items-center justify-between gap-2 border-t-2 px-3 py-2 text-xs"
        >
          <span className="zne-mono truncate font-bold text-[var(--zne-ink)] uppercase">
            {stamp}
          </span>
          {edition ? (
            <span className="zne-mono shrink-0 text-[10px] font-bold text-[var(--zne-magenta-text)]">
              {edition}
            </span>
          ) : null}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function PunkZinePrimitivesDemo({ locale = "zh" }: { locale?: ZneLocale }) {
  const isZh = locale === "zh";
  const [tab, setTab] = React.useState("flyers");
  const [loadingRun, setLoadingRun] = React.useState(false);
  const [clipped, setClipped] = React.useState(false);
  const [heavyToner, setHeavyToner] = React.useState(true);
  const [zinesNote, setZinesNote] = React.useState("");
  const [passError, setPassError] = React.useState<string | undefined>(
    isZh
      ? "通行证编号须以 ZNE- 开头（如 ZNE-009）！"
      : "Pass code must start with ZNE- (e.g. ZNE-009)!"
  );
  const [stepRun, setStepRun] = React.useState(false);

  const SWATCHES = [
    { name: isZh ? "再生新闻纸" : "Newsprint", token: "--zne-bg", color: "var(--zne-bg)" },
    { name: isZh ? "复印机碳粉黑" : "Xerox Black", token: "--zne-ink", color: "var(--zne-ink)" },
    {
      name: isZh ? "别针热洋红" : "Hot Magenta",
      token: "--zne-magenta",
      color: "var(--zne-magenta)",
    },
    { name: isZh ? "荧光酸黄" : "Acid Yellow", token: "--zne-acid", color: "var(--zne-acid)" },
    { name: isZh ? "牛皮胶带" : "Masking Tape", token: "--zne-tape", color: "var(--zne-tape)" },
  ];

  const ICONS = [
    { icon: Scissors, label: isZh ? "剪裁" : "Cut" },
    { icon: Printer, label: isZh ? "影印" : "Xerox" },
    { icon: Megaphone, label: isZh ? "喊话" : "Gig" },
    { icon: Disc, label: isZh ? "黑胶" : "7-Inch" },
    { icon: Radio, label: isZh ? "噪点" : "Static" },
    { icon: Ticket, label: isZh ? "门券" : "Stub" },
    { icon: Paperclip, label: isZh ? "别针" : "Pin" },
    { icon: Volume2, label: isZh ? "失真" : "Amp" },
  ];

  return (
    <div className="zne-root zne-xerox-grain min-h-full w-full overflow-x-hidden px-4 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-5xl space-y-12">
        {/* Masthead */}
        <header
          style={{ borderColor: "var(--zne-rule)" }}
          className="flex flex-col gap-5 border-b-4 pb-7 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="min-w-0 space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <ZneSafetyPinMark className="h-8 w-8" />
              <ZneRansomStrip tone="acid" tilt="right" className="text-xs">
                {isZh ? "噪点影印社 · 原语台" : "STATIC // ZINE #09 · PRIMITIVES"}
              </ZneRansomStrip>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <ZneRansomStrip tone="cutout" tilt="left" className="text-2xl sm:text-4xl">
                {isZh ? "复印拼贴原语" : "XEROX COLLAGE"}
              </ZneRansomStrip>
              <ZneRansomStrip tone="magenta" tilt="right" className="text-xl sm:text-3xl">
                DIY LAB
              </ZneRansomStrip>
            </div>
            <p className="max-w-2xl text-sm font-medium text-[var(--zne-ink-secondary)]">
              {isZh
                ? "专为 70–90 年代地下志书与演出传单打造的拼贴组件：旋转剪贴条、牛皮胶带卡片、虚线剪刀优惠券、2.2px 粗线图标与七态硬核交互。"
                : "Raw 1970s–90s photocopy zine primitives: rotated cut-out strips, masking-taped cards, dashed scissor coupons, 2.2px marker icons, and accessible 7-state controls."}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <ZneBadge tone="magenta">HOT MAGENTA</ZneBadge>
            <ZneBadge tone="acid">ACID YELLOW</ZneBadge>
            <ZneBadge tone="cutout">XEROX INK</ZneBadge>
          </div>
        </header>

        {/* 1. Swatches */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="zne-display text-xl uppercase">
              {isZh ? "01 // 碳粉与荧光撞色板" : "01 // TONER & FLUORO SWATCHES"}
            </h2>
            <span className="zne-mono text-xs font-bold text-[var(--zne-magenta-text)]">
              HIGH CONTRAST AA+
            </span>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
            {SWATCHES.map((sw) => (
              <div
                key={sw.token}
                style={{ backgroundColor: "var(--zne-bg-elevated)" }}
                className="zne-hard-box min-w-0 p-3"
              >
                <div
                  style={{ backgroundColor: sw.color, borderColor: "var(--zne-rule)" }}
                  className="mb-2.5 h-12 w-full border-2"
                />
                <div className="text-xs font-bold text-[var(--zne-ink)] uppercase">{sw.name}</div>
                <div className="zne-mono mt-0.5 truncate text-[10px] text-[var(--zne-ink-muted)]">
                  {sw.token}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Controls & 7-State Boundaries */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <ZneTapedCard tapePosition="corners" className="space-y-5 lg:col-span-6">
            <h2 className="zne-display text-xl uppercase">
              {isZh ? "02 // 硬边按钮与加载步进" : "02 // STAMP BUTTONS & STEPPED LOADER"}
            </h2>
            <div className="flex flex-wrap gap-3">
              <ZneButton variant="magenta">
                <ZneIcon icon={Zap} size="xs" />
                <span>{isZh ? "立刻印制" : "PRINT RUN"}</span>
              </ZneButton>
              <ZneButton variant="acid">{isZh ? "荧光标亮" : "HIGHLIGHT"}</ZneButton>
              <ZneButton variant="cutout">{isZh ? "剪贴封存" : "CUT & PASTE"}</ZneButton>
              <ZneButton variant="outline">{isZh ? "预览底稿" : "PROOF SHEET"}</ZneButton>
              <ZneButton variant="ghost">{isZh ? "跳过" : "SKIP"}</ZneButton>
            </div>
            <div className="flex flex-wrap items-center gap-3 border-t-2 border-dashed border-[var(--zne-rule)] pt-4">
              <ZneButton
                variant="outline"
                loading={loadingRun}
                onClick={() => {
                  setLoadingRun(true);
                  window.setTimeout(() => setLoadingRun(false), 1100);
                }}
              >
                <span>{isZh ? "测试复印机加载" : "TEST XEROX LOADER"}</span>
              </ZneButton>
              <ZneButton variant="cutout" disabled>
                {isZh ? "墨粉耗尽（禁用）" : "OUT OF TONER"}
              </ZneButton>
              <ZneLoader size="sm" label={isZh ? "正在进纸..." : "FEEDING..."} />
            </div>

            <div className="border-t-2 border-[var(--zne-rule)] pt-4">
              <ZneTabs
                value={tab}
                onChange={setTab}
                items={[
                  { id: "flyers", label: isZh ? "传单" : "FLYERS", count: 6 },
                  { id: "tapes", label: isZh ? "磁带" : "TAPES", count: 4 },
                  { id: "coupons", label: isZh ? "剪券" : "COUPONS", count: 2 },
                ]}
              />
              <p className="zne-typewriter mt-3 text-xs leading-relaxed text-[var(--zne-ink-secondary)]">
                {tab === "flyers"
                  ? isZh
                    ? "所有演出传单均使用 80g 再生新闻纸单黑复印，手动补涂洋红印章。"
                    : "All basement gig flyers are Xeroxed on 80gsm recycled newsprint and hand-stamped in magenta."
                  : tab === "tapes"
                    ? isZh
                      ? "C-60 铬带手工复录，每盒附带折页剪贴歌词本与手写编号。"
                      : "Dubbed live onto C-60 cassettes with scissor-cut folded J-cards and numbered spine stamps."
                    : isZh
                      ? "沿虚线剪下任意一角带到现场即可减免 $2 门票，禁止影印伪造（其实也无所谓）。"
                      : "Clip along the dashed scissor line for $2 off at the door. Xerox copies somehow encouraged."}
              </p>
            </div>
          </ZneTapedCard>

          <ZneTapedCard tapePosition="top" className="space-y-5 lg:col-span-6">
            <h2 className="zne-display text-xl uppercase">
              {isZh ? "03 // 校验输入、开关与剪刀券" : "03 // VALIDATION, SWITCH & COUPON"}
            </h2>
            <ZneInput
              label={isZh ? "发行备注" : "DISTRO SCRIBBLE"}
              value={zinesNote}
              onChange={(e) => setZinesNote(e.target.value)}
              placeholder={
                isZh ? "写上你想要的贴纸或别针..." : "Ask for extra safety pins or stickers..."
              }
              hint={isZh ? "会随包裹塞进牛皮纸袋" : "Tossed straight into the kraft mailer"}
            />
            <ZneInput
              label={isZh ? "记者通行证（错误边界演示）" : "PRESS PASS (ERROR BOUNDARY)"}
              defaultValue="BAD-000"
              error={passError}
              onChange={(e) => {
                if (/^ZNE-\d{3}$/i.test(e.target.value.trim())) {
                  setPassError(undefined);
                } else {
                  setPassError(
                    isZh
                      ? "通行证编号须以 ZNE- 开头（如 ZNE-009）！"
                      : "Pass code must start with ZNE- (e.g. ZNE-009)!"
                  );
                }
              }}
            />
            <ZneToggle
              checked={heavyToner}
              onChange={setHeavyToner}
              label={isZh ? "双倍重碳粉曝光" : "DOUBLE TONER EXPOSURE"}
              description={
                isZh
                  ? "增强阴影颗粒噪点，保留粗糙的影印边缘断痕。"
                  : "Crank contrast so every photo turns into gritty two-tone copy-shop ink."
              }
            />
            <ZneCoupon
              code="CUT-09"
              label={isZh ? "沿虚线剪下 · 入场立减" : "CUT ALONG LINE · DOOR DISCOUNT"}
              clipped={clipped}
              onToggleClip={() => setClipped((c) => !c)}
            >
              <p className="zne-mono text-xs text-[var(--zne-ink-secondary)]">
                {isZh
                  ? "凭此剪贴券兑换《STATIC #09》手工订书机版一本 + 两枚别针。"
                  : "Redeem this jagged stub for one saddle-stitched STATIC #09 + two safety pins."}
              </p>
            </ZneCoupon>
          </ZneTapedCard>
        </section>

        {/* 3. Chunky Icons & Xerox Flyer Plates */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="zne-display text-xl uppercase">
              {isZh
                ? "04 // 2.2px 粗线图标与影印拼贴板"
                : "04 // 2.2PX MARKER ICONS & FLYER PLATES"}
            </h2>
            <ZneBadge tone="acid">2.2PX MARKER STROKE</ZneBadge>
          </div>
          <div className="grid grid-cols-4 gap-3 sm:grid-cols-8">
            {ICONS.map(({ icon, label }) => (
              <div
                key={label}
                style={{ backgroundColor: "var(--zne-bg-elevated)" }}
                className="zne-hard-box flex min-w-0 flex-col items-center justify-center gap-1.5 py-3.5"
              >
                <ZneIcon icon={icon} size="md" className="text-[var(--zne-ink)]" />
                <span className="zne-mono text-[10px] font-bold uppercase">{label}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <ZneFlyerPlate
              variant="amp"
              stamp={isZh ? "地下室音箱" : "BASEMENT AMP"}
              edition="01/50"
            />
            <ZneFlyerPlate
              variant="safety-pin"
              stamp={isZh ? "安全别针星" : "PIN STAR"}
              edition="02/50"
            />
            <ZneFlyerPlate
              variant="cassette"
              stamp={isZh ? "C-60 现场带" : "C-60 BOOTLEG"}
              edition="03/50"
            />
            <ZneFlyerPlate
              variant="toner-jam"
              stamp={isZh ? "卡纸噪点" : "TONER JAM"}
              edition="04/50"
            />
          </div>
        </section>

        {/* 4. Stepped Motion & Do/Don't */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="zne-display text-xl uppercase">
              {isZh ? "05 // 复印机步进动效与红线" : "05 // COPIER STEP MOTION & REDLINES"}
            </h2>
            <ZneButton variant="acid" size="sm" onClick={() => setStepRun((s) => !s)}>
              <ZneIcon icon={stepRun ? RotateCcw : Play} size="xs" />
              <span>{isZh ? "触发步进扫描" : "SLAM COPIER BAR"}</span>
            </ZneButton>
          </div>

          <div
            style={{ backgroundColor: "var(--zne-bg-elevated)" }}
            className="zne-hard-box space-y-3 p-4"
          >
            {[
              {
                code: "90ms",
                label: isZh ? "按钮硬边压印" : "INK OFFSET SNAP",
                ms: 90,
                color: "var(--zne-magenta)",
              },
              {
                code: "160ms",
                label: isZh ? "印章重击落定" : "RUBBER STAMP SLAM",
                ms: 160,
                color: "var(--zne-acid)",
              },
              {
                code: "240ms",
                label: isZh ? "传单微倾拉正" : "FLYER TILT SHIFT",
                ms: 240,
                color: "var(--zne-bg-cutout)",
              },
            ].map((row) => (
              <div
                key={row.code}
                className="grid grid-cols-1 gap-2 sm:grid-cols-12 sm:items-center"
              >
                <div className="zne-mono flex items-center gap-2 text-xs font-bold sm:col-span-4">
                  <span className="bg-[var(--zne-bg-cutout)] px-1.5 py-0.5 text-[var(--zne-on-cutout)]">
                    {row.code}
                  </span>
                  <span>{row.label}</span>
                </div>
                <div className="h-5 w-full border-2 border-[var(--zne-rule)] bg-[var(--zne-bg-surface)] sm:col-span-8">
                  <div
                    style={{
                      backgroundColor: row.color,
                      width: stepRun ? "88%" : "14%",
                      transitionProperty: "width",
                      transitionDuration: `${row.ms}ms`,
                      transitionTimingFunction: "steps(5)",
                    }}
                    className="h-full border-r-2 border-[var(--zne-rule)]"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div style={{ backgroundColor: "var(--zne-bg-elevated)" }} className="zne-hard-box p-5">
              <div className="zne-mono mb-2 inline-flex items-center gap-1.5 bg-[var(--zne-acid)] px-2 py-0.5 text-xs font-bold text-[var(--zne-on-acid)] uppercase">
                <ZneIcon icon={Sparkles} size="xs" />
                <span>{isZh ? "影印纪律 · DO" : "COPY-SHOP CRAFT · DO"}</span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--zne-ink-secondary)]">
                {isZh
                  ? "使用硬边偏移阴影、纯 CSS 胶带角标、-1.5deg / +1deg 旋转标题条与酸黄配纯黑高对比墨色。"
                  : "Pair hard ink shadows, masking-tape corners, -1.5deg / +1deg headline strips, and acid yellow strictly backed by stark black ink."}
              </p>
            </div>
            <div style={{ backgroundColor: "var(--zne-bg-elevated)" }} className="zne-hard-box p-5">
              <div className="zne-mono mb-2 inline-flex items-center gap-1.5 bg-[var(--zne-magenta)] px-2 py-0.5 text-xs font-bold text-[var(--zne-on-magenta)] uppercase">
                <ZneIcon icon={Flame} size="xs" />
                <span>{isZh ? "严禁失格 · DON'T" : "BANNED POLISH · DON'T"}</span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--zne-ink-secondary)]">
                {isZh
                  ? "禁止大圆角毛玻璃卡片、柔和漫射阴影，也禁止在浅色新闻纸上直接输出无底色的亮黄小字。"
                  : "Never ship rounded glassmorphism cards, soft SaaS drop shadows, or bare acid-yellow copy over light newsprint."}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default PunkZinePrimitivesDemo;
