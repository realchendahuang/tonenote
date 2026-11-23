import {
  Building2,
  Compass,
  Grid3x3,
  Landmark,
  Layers,
  Play,
  RotateCcw,
  Ruler,
  Sun,
} from "lucide-react";
import * as React from "react";

type BetonLocale = "zh" | "en";

export type BtnLintelTone = "monolith" | "ochre" | "umber" | "steel" | "none";
export type BtnPlateId =
  | "light-cross-wall"
  | "board-form-facade"
  | "cantilever-tower"
  | "coffer-vault"
  | "sun-shaft-atrium"
  | "modulor-section";
export type BtnIconSize = "xs" | "sm" | "md" | "lg";

const BTN_ICON_SPEC: Record<BtnIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.65 },
  sm: { px: 16, stroke: 1.55 },
  md: { px: 18, stroke: 1.55 },
  lg: { px: 22, stroke: 1.45 },
};

/**
 * Clean-room Fondation Brut architectural monolith & daylight slit mark.
 */
export function BtnMonolithMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        fill="var(--btn-bg-surface)"
        stroke="var(--btn-seam-strong)"
        strokeWidth="1.5"
      />
      <rect x="1" y="1" width="38" height="5" fill="var(--btn-lintel)" />
      <rect x="19" y="6" width="20" height="33" fill="var(--btn-ink)" />
      <polygon points="8,6 19,6 35,39 22,39" fill="var(--btn-ochre)" opacity="0.45" />
      <rect x="27" y="12" width="3" height="19" fill="var(--btn-bg-elevated)" />
      <rect x="21" y="18" width="15" height="3" fill="var(--btn-bg-elevated)" />
      <circle cx="8" cy="18" r="1.4" fill="var(--btn-seam-strong)" />
      <circle cx="8" cy="30" r="1.4" fill="var(--btn-seam-strong)" />
    </svg>
  );
}

/**
 * Precise 1.55px architectural drafting icon wrapper over lucide-react.
 */
export function BtnIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: BtnIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = BTN_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Six clean-room architectural concrete elevation & daylight section SVG studies.
 */
export function BtnConcretePlate({
  plate = "light-cross-wall",
  solarAngle = 42,
  showTieRods = true,
  className = "h-44 w-full",
}: {
  plate?: BtnPlateId;
  solarAngle?: number;
  showTieRods?: boolean;
  className?: string;
}) {
  const beamShift = Math.round(((solarAngle - 15) / 60) * 90);

  return (
    <svg
      viewBox="0 0 280 160"
      fill="none"
      className={className}
      role="img"
      aria-label={`Béton Brut architectural section ${plate}`}
    >
      <rect
        x="1"
        y="1"
        width="278"
        height="158"
        fill="var(--btn-bg-recess)"
        stroke="var(--btn-seam-strong)"
        strokeWidth="1.5"
      />
      {plate === "light-cross-wall" && (
        <>
          <rect x="1" y="1" width="278" height="158" fill="var(--btn-bg-surface)" />
          <rect x="112" y="14" width="148" height="132" fill="var(--btn-ink)" />
          {/* Architectural light cross aperture */}
          <rect x="180" y="28" width="10" height="104" fill="var(--btn-bg-elevated)" />
          <rect x="140" y="64" width="90" height="10" fill="var(--btn-bg-elevated)" />
          {/* Cast diagonal sun shaft on floor/left wall */}
          <polygon
            points={`140,74 190,74 ${68 + Math.round(beamShift * 0.45)},159 ${16 + Math.round(beamShift * 0.35)},159`}
            fill="var(--btn-ochre)"
            opacity="0.32"
          />
          {showTieRods && (
            <>
              {[36, 74, 112].map((y) => (
                <g key={y}>
                  <line x1="1" y1={y} x2="112" y2={y} stroke="var(--btn-seam)" strokeWidth="1" />
                  <circle cx="28" cy={y - 18} r="2" fill="var(--btn-seam-strong)" />
                  <circle cx="82" cy={y - 18} r="2" fill="var(--btn-seam-strong)" />
                </g>
              ))}
            </>
          )}
        </>
      )}
      {plate === "board-form-facade" && (
        <>
          <rect x="1" y="1" width="278" height="158" fill="var(--btn-bg-surface)" />
          {[24, 48, 72, 96, 120, 144].map((y) => (
            <line key={y} x1="1" y1={y} x2="279" y2={y} stroke="var(--btn-seam)" strokeWidth="1" />
          ))}
          {/* Deep recessed loggia windows */}
          <rect x="28" y="34" width="64" height="44" fill="var(--btn-ink)" />
          <rect x="34" y="40" width="22" height="38" fill="var(--btn-umber)" opacity="0.88" />
          <rect x="108" y="34" width="64" height="44" fill="var(--btn-ink)" />
          <rect x="114" y="40" width="22" height="38" fill="var(--btn-steel)" opacity="0.88" />
          <rect x="188" y="34" width="64" height="44" fill="var(--btn-ink)" />
          <rect x="194" y="40" width="22" height="38" fill="var(--btn-ochre)" opacity="0.88" />
          {/* Pilotis columns */}
          <rect x="44" y="106" width="18" height="53" fill="var(--btn-seam-strong)" />
          <rect x="131" y="106" width="18" height="53" fill="var(--btn-seam-strong)" />
          <rect x="218" y="106" width="18" height="53" fill="var(--btn-seam-strong)" />
          <rect x="18" y="96" width="244" height="12" fill="var(--btn-ink)" />
        </>
      )}
      {plate === "cantilever-tower" && (
        <>
          <rect x="1" y="1" width="278" height="158" fill="var(--btn-bg-elevated)" />
          <polygon
            points={`${30 + beamShift},1 ${110 + beamShift},1 279,159 170,159`}
            fill="var(--btn-ochre)"
            opacity="0.24"
          />
          <rect x="76" y="16" width="136" height="32" fill="var(--btn-ink)" />
          <rect x="104" y="48" width="84" height="30" fill="var(--btn-seam-strong)" />
          <rect x="64" y="78" width="154" height="28" fill="var(--btn-ink)" />
          <rect x="118" y="106" width="54" height="53" fill="var(--btn-seam-strong)" />
          <rect x="82" y="24" width="44" height="6" fill="var(--btn-bg-elevated)" />
          <rect x="158" y="86" width="48" height="6" fill="var(--btn-ochre)" />
        </>
      )}
      {plate === "coffer-vault" && (
        <>
          <rect x="1" y="1" width="278" height="158" fill="var(--btn-bg-surface)" />
          {[0, 1, 2, 3].map((c) =>
            [0, 1].map((r) => (
              <g key={`${c}-${r}`} transform={`translate(${18 + c * 62}, ${16 + r * 66})`}>
                <rect
                  x="0"
                  y="0"
                  width="54"
                  height="56"
                  fill="var(--btn-bg-recess)"
                  stroke="var(--btn-seam-strong)"
                  strokeWidth="1.5"
                />
                <rect x="8" y="8" width="38" height="40" fill="var(--btn-ink)" opacity="0.82" />
                <polygon points="8,8 46,8 38,16 16,16" fill="var(--btn-ochre)" opacity="0.35" />
              </g>
            ))
          )}
        </>
      )}
      {plate === "sun-shaft-atrium" && (
        <>
          <rect x="1" y="1" width="278" height="158" fill="var(--btn-ink)" />
          {/* Left concrete pier */}
          <rect x="1" y="1" width="66" height="158" fill="var(--btn-bg-surface)" />
          {/* Right concrete pier */}
          <rect x="218" y="1" width="61" height="158" fill="var(--btn-bg-surface)" />
          {/* Skylight aperture & diagonal daylight beam */}
          <rect x="96" y="1" width="58" height="8" fill="var(--btn-bg-elevated)" />
          <polygon
            points={`96,9 154,9 ${172 + Math.round(beamShift * 0.5)},159 ${86 + Math.round(beamShift * 0.45)},159`}
            fill="var(--btn-ochre)"
            opacity="0.48"
          />
          <polygon
            points={`106,9 144,9 ${154 + Math.round(beamShift * 0.45)},159 ${104 + Math.round(beamShift * 0.4)},159`}
            fill="var(--btn-bg-elevated)"
            opacity="0.38"
          />
          {showTieRods && (
            <>
              {[34, 78, 122].map((y) => (
                <g key={y}>
                  <circle cx="34" cy={y} r="2.2" fill="var(--btn-seam-strong)" />
                  <circle cx="248" cy={y} r="2.2" fill="var(--btn-seam-strong)" />
                </g>
              ))}
            </>
          )}
        </>
      )}
      {plate === "modulor-section" && (
        <>
          <rect x="1" y="1" width="278" height="158" fill="var(--btn-bg-elevated)" />
          <rect
            x="18"
            y="18"
            width="244"
            height="124"
            stroke="var(--btn-seam-strong)"
            strokeWidth="1.5"
          />
          <line
            x1="118"
            y1="18"
            x2="118"
            y2="142"
            stroke="var(--btn-seam-strong)"
            strokeWidth="1.5"
          />
          <line
            x1="118"
            y1="84"
            x2="262"
            y2="84"
            stroke="var(--btn-seam-strong)"
            strokeWidth="1.5"
          />
          <line
            x1="194"
            y1="84"
            x2="194"
            y2="142"
            stroke="var(--btn-seam-strong)"
            strokeWidth="1.5"
          />
          <rect x="18" y="18" width="100" height="124" fill="var(--btn-bg-surface)" />
          <rect x="118" y="18" width="144" height="66" fill="var(--btn-ink)" />
          <rect x="194" y="84" width="68" height="58" fill="var(--btn-umber)" opacity="0.86" />
          <line
            x1="18"
            y1="142"
            x2="262"
            y2="18"
            stroke="var(--btn-ochre)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
        </>
      )}
    </svg>
  );
}

const LINTEL_COLOR: Record<BtnLintelTone, string> = {
  monolith: "var(--btn-lintel)",
  ochre: "var(--btn-ochre)",
  umber: "var(--btn-umber)",
  steel: "var(--btn-steel)",
  none: "var(--btn-seam)",
};

/**
 * Monolithic architectural slab container with 1px cast seam and 4px top cornice lintel.
 */
export function BtnMonolithSlab({
  lintel = "monolith",
  elevation,
  title,
  sunShaft = false,
  className = "",
  children,
}: {
  lintel?: BtnLintelTone;
  elevation?: string;
  title?: string;
  sunShaft?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--btn-bg-elevated)",
        borderColor: "var(--btn-seam)",
        borderTopColor: LINTEL_COLOR[lintel],
        borderTopWidth: lintel === "none" ? "1px" : "var(--btn-lintel-width)",
        borderRadius: "var(--btn-radius-cast)",
        boxShadow: "var(--btn-shadow-soffit)",
      }}
      className={`min-w-0 border border-solid ${sunShaft ? "btn-sun-shaft" : ""} ${className}`}
    >
      {(title || elevation) && (
        <div
          style={{
            borderBottomColor: "var(--btn-seam)",
            backgroundColor: "var(--btn-bg-surface)",
          }}
          className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3"
        >
          {title && (
            <h3 className="btn-display text-base font-bold tracking-[0.05em] uppercase text-[var(--btn-ink)]">
              {title}
            </h3>
          )}
          {elevation && (
            <span className="btn-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--btn-ink-muted)]">
              {elevation}
            </span>
          )}
        </div>
      )}
      <div className="p-4 sm:p-6">{children}</div>
    </div>
  );
}

export type BtnButtonVariant = "monolith" | "umber" | "steel" | "ochre" | "concrete";
export type BtnButtonSize = "sm" | "md" | "lg";

const BTN_PALETTE: Record<BtnButtonVariant, { bg: string; fg: string; border: string }> = {
  monolith: { bg: "var(--btn-ink)", fg: "var(--btn-on-ink)", border: "var(--btn-ink)" },
  umber: {
    bg: "var(--btn-umber-fill)",
    fg: "var(--btn-on-umber)",
    border: "var(--btn-umber-fill)",
  },
  steel: {
    bg: "var(--btn-steel-fill)",
    fg: "var(--btn-on-steel)",
    border: "var(--btn-steel-fill)",
  },
  ochre: {
    bg: "var(--btn-ochre-fill)",
    fg: "var(--btn-on-ochre)",
    border: "var(--btn-seam-strong)",
  },
  concrete: {
    bg: "var(--btn-bg-surface)",
    fg: "var(--btn-ink)",
    border: "var(--btn-seam-strong)",
  },
};

const BTN_SIZE_MAP: Record<BtnButtonSize, string> = {
  sm: "px-3.5 py-1.5 text-xs",
  md: "px-4 py-2.5 text-xs sm:text-sm",
  lg: "px-5 py-3 text-sm",
};

/**
 * Quiet museum-grade cast-edge button (zero pop comic drop shadows).
 */
export function BtnButton({
  variant = "monolith",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  children,
  style,
  type = "button",
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: BtnButtonVariant;
  size?: BtnButtonSize;
  loading?: boolean;
}) {
  const palette = BTN_PALETTE[variant];
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        backgroundColor: palette.bg,
        color: palette.fg,
        borderColor: palette.border,
        borderRadius: "var(--btn-radius-cast)",
        ...style,
      }}
      className={`btn-mono btn-transition inline-flex cursor-pointer items-center justify-center gap-2 border font-semibold tracking-[0.1em] uppercase hover:opacity-92 active:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--btn-steel)] disabled:cursor-not-allowed disabled:opacity-45 ${BTN_SIZE_MAP[size]} ${className}`}
      {...rest}
    >
      {loading && <BtnLoader size="xs" inline />}
      <span>{children}</span>
    </button>
  );
}

/**
 * Recessed architectural concrete input field with burnt-umber error alert.
 */
export function BtnInput({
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
          className="btn-mono block text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--btn-ink)]"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? errId : undefined}
        style={{
          backgroundColor: "var(--btn-bg-elevated)",
          color: "var(--btn-ink)",
          borderColor: error ? "var(--btn-umber)" : "var(--btn-seam-strong)",
          borderRadius: "var(--btn-radius-cast)",
          boxShadow: "var(--btn-shadow-recess)",
        }}
        className="btn-transition block w-full border px-3.5 py-2.5 text-sm placeholder:text-[var(--btn-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--btn-steel)] disabled:cursor-not-allowed disabled:opacity-45"
        {...rest}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          className="btn-mono flex items-center gap-2 text-xs font-semibold text-[var(--btn-umber-text)]"
        >
          <span
            style={{ backgroundColor: "var(--btn-umber)" }}
            className="inline-block h-2 w-2 shrink-0"
            aria-hidden="true"
          />
          <span>{error}</span>
        </p>
      ) : (
        hint && <p className="text-xs text-[var(--btn-ink-muted)]">{hint}</p>
      )}
    </div>
  );
}

/**
 * Museum wayfinding badge with cast 0px edge.
 */
export function BtnBadge({
  tone = "concrete",
  children,
  className = "",
}: {
  tone?: "concrete" | "ochre" | "umber" | "steel" | "monolith";
  children: React.ReactNode;
  className?: string;
}) {
  const styles = {
    concrete: { bg: "var(--btn-bg-surface)", fg: "var(--btn-ink)", border: "var(--btn-seam)" },
    ochre: { bg: "var(--btn-ochre-soft)", fg: "var(--btn-ochre-text)", border: "var(--btn-ochre)" },
    umber: { bg: "var(--btn-umber-soft)", fg: "var(--btn-umber-text)", border: "var(--btn-umber)" },
    steel: { bg: "var(--btn-steel-soft)", fg: "var(--btn-steel-text)", border: "var(--btn-steel)" },
    monolith: { bg: "var(--btn-ink)", fg: "var(--btn-on-ink)", border: "var(--btn-ink)" },
  }[tone];

  return (
    <span
      style={{
        backgroundColor: styles.bg,
        color: styles.fg,
        borderColor: styles.border,
        borderRadius: "var(--btn-radius-cast)",
      }}
      className={`btn-mono inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.12em] uppercase ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Calm daylight sweep loader inside a recessed concrete slot.
 */
export function BtnLoader({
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
        style={{ borderColor: "currentColor" }}
        className="relative inline-block h-2.5 w-6 overflow-hidden border align-middle"
        aria-hidden="true"
      >
        <span
          style={{ backgroundColor: "currentColor" }}
          className="btn-light-sweep absolute inset-y-0 left-0 w-2.5"
        />
      </span>
    );
  }

  return (
    <div className="min-w-0 space-y-2" role="status" aria-live="polite">
      <div
        style={{ borderColor: "var(--btn-seam-strong)" }}
        className={`btn-recess relative w-full overflow-hidden border ${size === "xs" ? "h-2.5" : "h-3.5"}`}
      >
        <div
          style={{ backgroundColor: "var(--btn-ochre-fill)" }}
          className="btn-light-sweep absolute inset-y-0 left-0 w-1/3"
        />
      </div>
      {label && (
        <div className="btn-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--btn-ink-muted)]">
          {label}
        </div>
      )}
    </div>
  );
}

/**
 * Cast architectural tab beam with 3px active cornice underline/lintel.
 */
export function BtnTabs<T extends string>({
  items,
  value,
  onChange,
}: {
  items: { value: T; label: string; datum?: string }[];
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div
      role="tablist"
      style={{
        borderColor: "var(--btn-seam)",
        backgroundColor: "var(--btn-bg-surface)",
      }}
      className="inline-flex max-w-full flex-wrap border"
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
              backgroundColor: active ? "var(--btn-bg-elevated)" : "transparent",
              color: active ? "var(--btn-ink)" : "var(--btn-ink-muted)",
              borderTopColor: active ? "var(--btn-lintel)" : "transparent",
              borderRightColor: "var(--btn-seam)",
            }}
            className="btn-mono btn-transition cursor-pointer border-r border-t-[3px] px-4 py-2 text-xs font-semibold tracking-[0.1em] uppercase last:border-r-0 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--btn-steel)]"
          >
            {item.datum ? `${item.datum} · ${item.label}` : item.label}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Recessed coffer architectural switch control.
 */
export function BtnSwitch({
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
        <div className="text-sm font-semibold text-[var(--btn-ink)]">{label}</div>
        {description && (
          <div className="mt-0.5 text-xs text-[var(--btn-ink-muted)]">{description}</div>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--btn-steel-fill)" : "var(--btn-bg-recess)",
          borderColor: "var(--btn-seam-strong)",
          boxShadow: checked ? undefined : "var(--btn-shadow-recess)",
        }}
        className="btn-transition relative h-7 w-13 shrink-0 cursor-pointer border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--btn-steel)] disabled:cursor-not-allowed disabled:opacity-45"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--btn-bg-elevated)" : "var(--btn-ink)",
            transform: checked ? "translateX(24px)" : "translateX(3px)",
          }}
          className="btn-transition absolute top-[3px] left-0 block h-5 w-5"
          aria-hidden="true"
        />
      </button>
    </div>
  );
}

export function BetonBrutPrimitivesDemo({ locale = "zh" }: { locale?: BetonLocale }) {
  const isZh = locale === "zh";
  const [tab, setTab] = React.useState<"strata" | "controls" | "motion">("strata");
  const [plate, setPlate] = React.useState<BtnPlateId>("light-cross-wall");
  const [showError, setShowError] = React.useState(true);
  const [loading, setLoading] = React.useState(false);
  const [boardForm, setBoardForm] = React.useState(true);
  const [sunShift, setSunShift] = React.useState(false);

  const plates: { id: BtnPlateId; zh: string; en: string }[] = [
    { id: "light-cross-wall", zh: "光之十字墙", en: "Light Cross" },
    { id: "board-form-facade", zh: "模板挑廊立面", en: "Loggia Facade" },
    { id: "cantilever-tower", zh: "悬挑巨构塔", en: "Cantilever" },
    { id: "coffer-vault", zh: "井字密肋顶", en: "Coffer Vault" },
    { id: "sun-shaft-atrium", zh: "中庭日光井", en: "Sun Atrium" },
    { id: "modulor-section", zh: "模度剖面图", en: "Modulor Sec." },
  ];

  return (
    <div
      className={`btn-root min-h-full w-full overflow-x-hidden ${boardForm ? "btn-board-formed" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-7 sm:px-6 lg:px-8">
        <header
          style={{
            borderColor: "var(--btn-seam)",
            borderTopColor: "var(--btn-lintel)",
            backgroundColor: "var(--btn-bg-elevated)",
            boxShadow: "var(--btn-shadow-soffit)",
          }}
          className="btn-sun-shaft flex flex-wrap items-center justify-between gap-4 border border-t-[4px] p-5"
        >
          <div className="flex min-w-0 items-center gap-3.5">
            <BtnMonolithMark className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <BtnBadge tone="monolith">TN-BRAND-132</BtnBadge>
                <BtnBadge tone="ochre">EL. +12.40M · 1954</BtnBadge>
              </div>
              <h1 className="btn-display mt-1 text-2xl font-bold uppercase sm:text-3xl">
                {isZh
                  ? "清水混凝土粗野主义 · 原语实验室"
                  : "BÉTON BRUT ARCHITECTURE · PRIMITIVES LAB"}
              </h1>
            </div>
          </div>
          <BtnBadge tone="steel">{isZh ? "美术馆级建筑克制" : "MUSEUM RESTRAINT"}</BtnBadge>
        </header>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <BtnTabs
            value={tab}
            onChange={setTab}
            items={[
              {
                value: "strata",
                datum: "01",
                label: isZh ? "混凝土色阶与剖面" : "Concrete Strata",
              },
              { value: "controls", datum: "02", label: isZh ? "七态建筑控件" : "7-State Controls" },
              { value: "motion", datum: "03", label: isZh ? "石材光影动效" : "Monolith Motion" },
            ]}
          />
          <span className="btn-mono text-xs font-semibold text-[var(--btn-ink-muted)]">
            {isZh ? "接缝 1PX · 檐口 4PX · 零圆角" : "SEAM 1PX · LINTEL 4PX · 0PX CAST"}
          </span>
        </div>

        {tab === "strata" && (
          <section className="btn-slab-emerge grid grid-cols-1 gap-6 lg:grid-cols-12">
            <BtnMonolithSlab
              lintel="monolith"
              elevation="STRATA · AA+"
              title={
                isZh ? "清水混凝土阶梯与建筑彩度" : "CONCRETE STRATA & ARCHITECTURAL POLYCHROMY"
              }
              className="lg:col-span-7"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  {
                    name: isZh ? "巨构石墨主钮" : "Monolith Ink Slab",
                    tok: "--btn-ink / --btn-on-ink",
                    bg: "var(--btn-ink)",
                    fg: "var(--btn-on-ink)",
                    cr: "14.9:1 AAA",
                  },
                  {
                    name: isZh ? "柯布西耶陶土赭红" : "Corbusier Burnt Umber",
                    tok: "--btn-umber-fill / --btn-on-umber",
                    bg: "var(--btn-umber-fill)",
                    fg: "var(--btn-on-umber)",
                    cr: "7.33:1 / 6.03:1",
                  },
                  {
                    name: isZh ? "耐候钢板蓝" : "Weathering Steel",
                    tok: "--btn-steel-fill / --btn-on-steel",
                    bg: "var(--btn-steel-fill)",
                    fg: "var(--btn-on-steel)",
                    cr: "8.37:1 / 7.38:1",
                  },
                  {
                    name: isZh ? "建筑斜射日光赭" : "Daylight Shaft Ochre",
                    tok: "--btn-ochre-fill / --btn-on-ochre",
                    bg: "var(--btn-ochre-fill)",
                    fg: "var(--btn-on-ochre)",
                    cr: "6.92:1 / 8.16:1",
                  },
                ].map((s) => (
                  <div
                    key={s.tok}
                    style={{
                      backgroundColor: s.bg,
                      color: s.fg,
                      borderColor: "var(--btn-seam-strong)",
                    }}
                    className="min-w-0 border p-4"
                  >
                    <div className="btn-display text-base font-bold uppercase">{s.name}</div>
                    <div className="btn-mono mt-1 text-[10px] opacity-85">{s.tok}</div>
                    <div className="btn-mono mt-2 inline-block border border-current px-1.5 py-0.5 text-[10px]">
                      {s.cr}
                    </div>
                  </div>
                ))}
              </div>
              <div
                style={{ borderColor: "var(--btn-seam)" }}
                className="btn-recess mt-4 flex flex-wrap gap-4 border p-3"
              >
                <span className="btn-mono text-xs font-semibold text-[var(--btn-ochre-text)]">
                  --btn-ochre-text
                </span>
                <span className="btn-mono text-xs font-semibold text-[var(--btn-umber-text)]">
                  --btn-umber-text
                </span>
                <span className="btn-mono text-xs font-semibold text-[var(--btn-steel-text)]">
                  --btn-steel-text
                </span>
              </div>
            </BtnMonolithSlab>

            <BtnMonolithSlab
              lintel="ochre"
              elevation="SECTIONS · 6"
              title={isZh ? "建筑剖面与日光图版库" : "CONCRETE SECTION SVG PLATES"}
              className="lg:col-span-5"
            >
              <BtnConcretePlate plate={plate} className="h-44 w-full" />
              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {plates.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPlate(p.id)}
                    style={{
                      borderColor: "var(--btn-seam-strong)",
                      backgroundColor: plate === p.id ? "var(--btn-ink)" : "var(--btn-bg-surface)",
                      color: plate === p.id ? "var(--btn-on-ink)" : "var(--btn-ink)",
                    }}
                    className="btn-mono btn-transition cursor-pointer border px-2 py-1.5 text-[10px] font-semibold uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--btn-steel)]"
                  >
                    {isZh ? p.zh : p.en}
                  </button>
                ))}
              </div>
            </BtnMonolithSlab>
          </section>
        )}

        {tab === "controls" && (
          <section className="btn-slab-emerge grid grid-cols-1 gap-6 lg:grid-cols-12">
            <BtnMonolithSlab
              lintel="steel"
              elevation="STATES · 1-7"
              title={isZh ? "建筑按钮、标识与日光加载条" : "SLAB BUTTONS & DAYLIGHT LOADER"}
              className="lg:col-span-6"
            >
              <div className="flex flex-wrap gap-2.5">
                <BtnButton variant="monolith">{isZh ? "巨构主控" : "Monolith"}</BtnButton>
                <BtnButton variant="umber">{isZh ? "陶土赭红" : "Burnt Umber"}</BtnButton>
                <BtnButton variant="steel">{isZh ? "耐候钢蓝" : "Steel Slate"}</BtnButton>
                <BtnButton variant="ochre">{isZh ? "建筑日光" : "Daylight"}</BtnButton>
                <BtnButton
                  variant="monolith"
                  loading={loading}
                  onClick={() => setLoading((v) => !v)}
                >
                  {loading
                    ? isZh
                      ? "停止采样"
                      : "Stop Sweep"
                    : isZh
                      ? "模拟加载态"
                      : "Toggle Loading"}
                </BtnButton>
                <BtnButton variant="concrete" disabled>
                  {isZh ? "禁用构件" : "Disabled"}
                </BtnButton>
              </div>
              <div className="mt-5 space-y-4">
                <BtnLoader
                  label={
                    isZh
                      ? "深凹混凝土槽 · 日光缓慢扫掠加载器"
                      : "RECESSED COFFER · DAYLIGHT SWEEP LOADER"
                  }
                />
                <div className="flex flex-wrap gap-2">
                  <BtnBadge tone="monolith">MODULOR 2260</BtnBadge>
                  <BtnBadge tone="ochre">SOLAR 42°</BtnBadge>
                  <BtnBadge tone="umber">UNITÉ 1952</BtnBadge>
                  <BtnBadge tone="steel">BARBICAN</BtnBadge>
                  <BtnBadge tone="concrete">C40 RAW</BtnBadge>
                </div>
              </div>
            </BtnMonolithSlab>

            <BtnMonolithSlab
              lintel="umber"
              elevation="FORM · RECESS"
              title={isZh ? "阴角凹槽输入与模板开关" : "RECESSED INPUT & COFFER SWITCH"}
              className="lg:col-span-6"
            >
              <div className="space-y-4">
                <BtnInput
                  label={isZh ? "建筑标高与网格模数" : "DATUM ELEVATION & MODULE"}
                  defaultValue="EL. +12.40M · 2260MM"
                  hint={
                    isZh ? "标准清水混凝土对拉螺栓间距" : "Standard pine formwork tie-rod pitch"
                  }
                />
                <BtnInput
                  label={isZh ? "饰面审查校验（演示报错）" : "SURFACE FINISH AUDIT (ERROR DEMO)"}
                  defaultValue="GLOSS-NEON-STICKER"
                  error={
                    showError
                      ? isZh
                        ? "严禁波普糖果色与高光贴纸：请保持未经粉饰的清水混凝土质感。"
                        : "Pop neon gloss rejected: surface must remain raw, unpainted béton brut."
                      : undefined
                  }
                />
                <div
                  style={{ borderColor: "var(--btn-seam)" }}
                  className="btn-recess space-y-3 border p-4"
                >
                  <BtnSwitch
                    checked={showError}
                    onChange={setShowError}
                    label={isZh ? "显示饰面审查报错" : "Show Finish Audit Alert"}
                    description={
                      isZh ? "陶土赭红边框 + 无障碍警报提示" : "Burnt umber stroke + role='alert'"
                    }
                  />
                  <BtnSwitch
                    checked={boardForm}
                    onChange={setBoardForm}
                    label={isZh ? "显示松木模板水平肌理与螺栓孔" : "Show Pine Board-Formwork Grain"}
                    description={
                      isZh
                        ? "纯 CSS 浇筑木纹与对拉螺栓孔阵"
                        : "Pure-CSS shuttering seams & tie cones"
                    }
                  />
                </div>
              </div>
            </BtnMonolithSlab>
          </section>
        )}

        {tab === "motion" && (
          <section className="btn-slab-emerge">
            <BtnMonolithSlab
              lintel="monolith"
              elevation="MOTION · STONE"
              title={isZh ? "沉稳石材阻尼与 1.55px 制图图标" : "MONOLITHIC DAMPING & 1.55PX ICONS"}
              sunShaft
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-[var(--btn-ink-secondary)]">
                  {isZh
                    ? "零弹跳、零轻浮位移：180ms 接缝响应、320ms 构件沉落、540ms 日光移动，忠实呈现巨构静谧感。"
                    : "Zero bounce, zero hover-float gimmicks: 180ms seam focus, 320ms slab shift, and 540ms daylight travel."}
                </p>
                <BtnButton variant="steel" size="sm" onClick={() => setSunShift((v) => !v)}>
                  <BtnIcon icon={sunShift ? RotateCcw : Play} size="xs" />
                  <span>
                    {sunShift ? (isZh ? "复位日光" : "Reset") : isZh ? "移动日光" : "Shift Light"}
                  </span>
                </BtnButton>
              </div>
              <div className="space-y-3">
                {[
                  {
                    token: "--btn-dur-seam",
                    ms: 180,
                    label: isZh ? "接缝聚焦 · 180ms" : "Seam Focus · 180ms",
                    bg: "var(--btn-steel-fill)",
                  },
                  {
                    token: "--btn-dur-slab",
                    ms: 320,
                    label: isZh ? "体块沉稳切换 · 320ms" : "Slab Settle · 320ms",
                    bg: "var(--btn-umber-fill)",
                  },
                  {
                    token: "--btn-dur-sun",
                    ms: 540,
                    label: isZh ? "日光井斜射扫掠 · 540ms" : "Daylight Sweep · 540ms",
                    bg: "var(--btn-ochre-fill)",
                  },
                ].map((tr) => (
                  <div key={tr.token}>
                    <div className="btn-mono mb-1 flex justify-between text-xs font-semibold">
                      <span>{tr.label}</span>
                      <span className="text-[var(--btn-ink-muted)]">{tr.token}</span>
                    </div>
                    <div
                      style={{ borderColor: "var(--btn-seam-strong)" }}
                      className="btn-recess h-4 w-full overflow-hidden border"
                    >
                      <div
                        style={{
                          backgroundColor: tr.bg,
                          width: sunShift ? "84%" : "16%",
                          transitionProperty: "width",
                          transitionDuration: `${tr.ms}ms`,
                          transitionTimingFunction: "cubic-bezier(0.25, 0.1, 0.25, 1)",
                        }}
                        className="h-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-6">
                {[
                  { icon: Building2, name: "MONOLITH" },
                  { icon: Sun, name: "DAYLIGHT" },
                  { icon: Grid3x3, name: "FORMWORK" },
                  { icon: Ruler, name: "MODULOR" },
                  { icon: Landmark, name: "GALLERY" },
                  { icon: Compass, name: "AZIMUTH" },
                ].map((it) => (
                  <div
                    key={it.name}
                    style={{
                      borderColor: "var(--btn-seam)",
                      backgroundColor: "var(--btn-bg-surface)",
                    }}
                    className="flex items-center gap-2 border p-2.5"
                  >
                    <BtnIcon icon={it.icon} size="md" />
                    <span className="btn-mono text-[10px] font-semibold">{it.name}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div
                  style={{
                    borderColor: "var(--btn-seam)",
                    backgroundColor: "var(--btn-bg-surface)",
                  }}
                  className="border p-4"
                >
                  <div className="btn-mono mb-1 flex items-center gap-1.5 text-xs font-semibold text-[var(--btn-steel-text)]">
                    <BtnIcon icon={Landmark} size="xs" />
                    <span>{isZh ? "建筑克制准则 · DO" : "ARCHITECTURAL RESTRAINT · DO"}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--btn-ink-secondary)]">
                    {isZh
                      ? "依靠混凝土明暗体块、松木模板接缝、内陷阴影井与斜射日光构筑空间感，仅在关键节点使用赭黄与陶土色。"
                      : "Sculpt hierarchy with concrete tonal strata, board-form seams, inset coffers, and diagonal daylight shafts."}
                  </p>
                </div>
                <div
                  style={{
                    borderColor: "var(--btn-seam)",
                    backgroundColor: "var(--btn-bg-surface)",
                  }}
                  className="border p-4"
                >
                  <div className="btn-mono mb-1 flex items-center gap-1.5 text-xs font-semibold text-[var(--btn-umber-text)]">
                    <BtnIcon icon={Layers} size="xs" />
                    <span>{isZh ? "严禁波普化 · DON'T" : "NO NEO-BRUTALIST POP · DON'T"}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--btn-ink-secondary)]">
                    {isZh
                      ? "严禁荧光黄/粉波普配色、4px 粗黑漫画框线、硬块偏移贴纸阴影或浮夸弹性动画。"
                      : "Never inject neon yellow/pink pop cards, thick comic black strokes, flat offset sticker shadows, or bouncy springs."}
                  </p>
                </div>
              </div>
            </BtnMonolithSlab>
          </section>
        )}
      </div>
    </div>
  );
}

export default BetonBrutPrimitivesDemo;
