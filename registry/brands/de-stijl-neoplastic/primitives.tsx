import {
  Columns3,
  Grid2x2,
  Layers,
  LayoutGrid,
  Play,
  RotateCcw,
  Ruler,
  SlidersHorizontal,
  Square,
  Table2,
} from "lucide-react";
import * as React from "react";

type DeStijlLocale = "zh" | "en";

export type DstAccent = "ink" | "red" | "blue" | "yellow" | "none";
export type DstPlateId =
  | "tableau-01"
  | "rietveld-chair"
  | "schroder-facade"
  | "counter-plane"
  | "red-corner"
  | "yellow-beam";
export type DstIconSize = "xs" | "sm" | "md" | "lg";

const DST_ICON_SPEC: Record<DstIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 2.1 },
  sm: { px: 16, stroke: 2 },
  md: { px: 18, stroke: 2 },
  lg: { px: 22, stroke: 1.9 },
};

/**
 * Clean-room Neoplastic orthogonal monogram built strictly from 90-degree planes and 3px beams.
 * Zero curves, zero circles, zero diagonals.
 */
export function DstNeoplasticMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="36" height="36" fill="var(--dst-bg-elevated)" />
      <rect x="2" y="2" width="16" height="22" fill="var(--dst-red)" />
      <rect x="21" y="2" width="17" height="12" fill="var(--dst-bg-surface)" />
      <rect x="21" y="17" width="17" height="7" fill="var(--dst-yellow)" />
      <rect x="2" y="27" width="16" height="11" fill="var(--dst-bg-elevated)" />
      <rect x="21" y="27" width="10" height="11" fill="var(--dst-blue)" />
      <rect x="34" y="27" width="4" height="11" fill="var(--dst-ink)" />
      {/* 3px orthogonal beams */}
      <rect x="18" y="2" width="3" height="36" fill="var(--dst-grid)" />
      <rect x="2" y="24" width="36" height="3" fill="var(--dst-grid)" />
      <rect x="21" y="14" width="17" height="3" fill="var(--dst-grid)" />
      <rect x="31" y="27" width="3" height="11" fill="var(--dst-grid)" />
      <rect x="1.5" y="1.5" width="37" height="37" stroke="var(--dst-grid)" strokeWidth="3" />
    </svg>
  );
}

/**
 * Calibrated 2px rectilinear drafting icon wrapper over lucide-react.
 */
export function DstIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: DstIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = DST_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Six clean-room Neoplastic SVG plates constructed exclusively from 0deg and 90deg planes.
 */
export function DstOrthoPlate({
  plate = "tableau-01",
  className = "h-36 w-full",
}: {
  plate?: DstPlateId;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 240 132"
      fill="none"
      className={className}
      role="img"
      aria-label={`De Stijl orthogonal plate ${plate}`}
    >
      <rect x="2" y="2" width="236" height="128" fill="var(--dst-bg-elevated)" />
      {plate === "tableau-01" && (
        <>
          <rect x="2" y="2" width="82" height="84" fill="var(--dst-red)" />
          <rect x="88" y="2" width="150" height="44" fill="var(--dst-bg-surface)" />
          <rect x="184" y="50" width="54" height="36" fill="var(--dst-yellow)" />
          <rect x="88" y="90" width="92" height="40" fill="var(--dst-blue)" />
          <rect x="184" y="90" width="54" height="40" fill="var(--dst-ink)" />
          <rect x="84" y="2" width="4" height="128" fill="var(--dst-grid)" />
          <rect x="180" y="46" width="4" height="84" fill="var(--dst-grid)" />
          <rect x="2" y="86" width="236" height="4" fill="var(--dst-grid)" />
          <rect x="84" y="46" width="154" height="4" fill="var(--dst-grid)" />
        </>
      )}
      {plate === "rietveld-chair" && (
        <>
          <rect x="2" y="2" width="236" height="128" fill="var(--dst-bg-surface)" />
          {/* Orthogonal planar elevation of primary-plane chair */}
          <rect x="44" y="20" width="20" height="72" fill="var(--dst-red)" />
          <rect x="68" y="64" width="112" height="16" fill="var(--dst-blue)" />
          <rect x="40" y="18" width="12" height="94" fill="var(--dst-ink)" />
          <rect x="172" y="44" width="12" height="68" fill="var(--dst-ink)" />
          <rect x="34" y="46" width="156" height="10" fill="var(--dst-ink)" />
          <rect x="40" y="18" width="12" height="6" fill="var(--dst-yellow)" />
          <rect x="172" y="44" width="12" height="6" fill="var(--dst-yellow)" />
          <rect x="34" y="46" width="8" height="10" fill="var(--dst-yellow)" />
          <rect x="182" y="46" width="8" height="10" fill="var(--dst-yellow)" />
          <rect x="64" y="96" width="108" height="8" fill="var(--dst-grid)" />
        </>
      )}
      {plate === "schroder-facade" && (
        <>
          <rect x="2" y="2" width="126" height="60" fill="var(--dst-bg-elevated)" />
          <rect x="132" y="2" width="106" height="60" fill="var(--dst-bg-neutral)" />
          <rect x="2" y="66" width="58" height="64" fill="var(--dst-blue)" />
          <rect x="64" y="66" width="116" height="64" fill="var(--dst-bg-elevated)" />
          <rect x="184" y="66" width="54" height="28" fill="var(--dst-red)" />
          <rect x="184" y="98" width="54" height="32" fill="var(--dst-yellow)" />
          <rect x="24" y="22" width="84" height="10" fill="var(--dst-ink)" />
          <rect x="150" y="18" width="10" height="34" fill="var(--dst-red)" />
          <rect x="128" y="2" width="4" height="64" fill="var(--dst-grid)" />
          <rect x="60" y="66" width="4" height="64" fill="var(--dst-grid)" />
          <rect x="180" y="66" width="4" height="64" fill="var(--dst-grid)" />
          <rect x="2" y="62" width="236" height="4" fill="var(--dst-grid)" />
          <rect x="180" y="94" width="58" height="4" fill="var(--dst-grid)" />
        </>
      )}
      {plate === "counter-plane" && (
        <>
          <rect x="2" y="2" width="46" height="128" fill="var(--dst-yellow)" />
          <rect x="52" y="2" width="116" height="42" fill="var(--dst-bg-elevated)" />
          <rect x="172" y="2" width="66" height="84" fill="var(--dst-blue)" />
          <rect x="52" y="48" width="62" height="82" fill="var(--dst-bg-surface)" />
          <rect x="118" y="48" width="50" height="38" fill="var(--dst-red)" />
          <rect x="118" y="90" width="120" height="40" fill="var(--dst-bg-elevated)" />
          <rect x="48" y="2" width="4" height="128" fill="var(--dst-grid)" />
          <rect x="114" y="44" width="4" height="86" fill="var(--dst-grid)" />
          <rect x="168" y="2" width="4" height="88" fill="var(--dst-grid)" />
          <rect x="48" y="44" width="124" height="4" fill="var(--dst-grid)" />
          <rect x="114" y="86" width="124" height="4" fill="var(--dst-grid)" />
        </>
      )}
      {plate === "red-corner" && (
        <>
          <rect x="2" y="2" width="144" height="36" fill="var(--dst-bg-surface)" />
          <rect x="150" y="2" width="88" height="86" fill="var(--dst-red)" />
          <rect x="2" y="42" width="68" height="88" fill="var(--dst-bg-elevated)" />
          <rect x="74" y="42" width="72" height="46" fill="var(--dst-bg-neutral)" />
          <rect x="74" y="92" width="72" height="38" fill="var(--dst-yellow)" />
          <rect x="150" y="92" width="88" height="38" fill="var(--dst-blue)" />
          <rect x="70" y="38" width="4" height="92" fill="var(--dst-grid)" />
          <rect x="146" y="2" width="4" height="128" fill="var(--dst-grid)" />
          <rect x="2" y="38" width="148" height="4" fill="var(--dst-grid)" />
          <rect x="70" y="88" width="168" height="4" fill="var(--dst-grid)" />
        </>
      )}
      {plate === "yellow-beam" && (
        <>
          <rect x="2" y="2" width="236" height="28" fill="var(--dst-yellow)" />
          <rect x="2" y="34" width="96" height="96" fill="var(--dst-blue)" />
          <rect x="102" y="34" width="76" height="54" fill="var(--dst-bg-elevated)" />
          <rect x="182" y="34" width="56" height="54" fill="var(--dst-red)" />
          <rect x="102" y="92" width="136" height="38" fill="var(--dst-bg-surface)" />
          <rect x="2" y="30" width="236" height="4" fill="var(--dst-grid)" />
          <rect x="98" y="30" width="4" height="100" fill="var(--dst-grid)" />
          <rect x="178" y="30" width="4" height="62" fill="var(--dst-grid)" />
          <rect x="98" y="88" width="140" height="4" fill="var(--dst-grid)" />
        </>
      )}
      <rect x="2" y="2" width="236" height="128" stroke="var(--dst-grid)" strokeWidth="4" />
    </svg>
  );
}

const ACCENT_STRIPE: Record<DstAccent, string> = {
  ink: "var(--dst-ink)",
  red: "var(--dst-red)",
  blue: "var(--dst-blue)",
  yellow: "var(--dst-yellow)",
  none: "transparent",
};

/**
 * Framed orthogonal Neoplastic plane container with optional top primary bar.
 */
export function DstGridFrame({
  accent = "none",
  code,
  title,
  thick = false,
  shadow = false,
  className = "",
  children,
}: {
  accent?: DstAccent;
  code?: string;
  title?: string;
  thick?: boolean;
  shadow?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--dst-bg-elevated)",
        borderColor: "var(--dst-grid)",
        borderWidth: thick ? "var(--dst-grid-thick)" : "var(--dst-grid-line)",
        borderRadius: "var(--dst-radius-none)",
        boxShadow: shadow ? "var(--dst-shadow-plane)" : undefined,
      }}
      className={`min-w-0 border-solid ${className}`}
    >
      {accent !== "none" && (
        <div
          style={{
            backgroundColor: ACCENT_STRIPE[accent],
            borderBottomColor: "var(--dst-grid)",
            borderBottomWidth: "var(--dst-grid-line)",
          }}
          className="h-2.5 w-full border-b-solid"
          aria-hidden="true"
        />
      )}
      {(code || title) && (
        <div
          style={{
            borderBottomColor: "var(--dst-grid)",
            borderBottomWidth: "var(--dst-grid-line)",
            backgroundColor: "var(--dst-bg-surface)",
          }}
          className="flex flex-wrap items-center justify-between gap-2 border-b-solid px-4 py-2.5"
        >
          {title && (
            <h3 className="dst-display text-sm font-extrabold tracking-[0.04em] uppercase text-[var(--dst-ink)]">
              {title}
            </h3>
          )}
          {code && (
            <span className="dst-mono text-[11px] font-bold tracking-[0.14em] uppercase text-[var(--dst-ink-muted)]">
              {code}
            </span>
          )}
        </div>
      )}
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}

export type DstButtonVariant = "ink" | "red" | "blue" | "yellow" | "surface" | "ghost";
export type DstButtonSize = "sm" | "md" | "lg";

const BUTTON_COLORS: Record<
  DstButtonVariant,
  { bg: string; fg: string; border: string; hasShadow: boolean }
> = {
  ink: {
    bg: "var(--dst-ink)",
    fg: "var(--dst-on-ink)",
    border: "var(--dst-grid)",
    hasShadow: true,
  },
  red: {
    bg: "var(--dst-red-fill)",
    fg: "var(--dst-on-red)",
    border: "var(--dst-grid)",
    hasShadow: true,
  },
  blue: {
    bg: "var(--dst-blue-fill)",
    fg: "var(--dst-on-blue)",
    border: "var(--dst-grid)",
    hasShadow: true,
  },
  yellow: {
    bg: "var(--dst-yellow-fill)",
    fg: "var(--dst-on-yellow)",
    border: "var(--dst-grid)",
    hasShadow: true,
  },
  surface: {
    bg: "var(--dst-bg-surface)",
    fg: "var(--dst-ink)",
    border: "var(--dst-grid)",
    hasShadow: true,
  },
  ghost: {
    bg: "transparent",
    fg: "var(--dst-ink)",
    border: "var(--dst-grid-subtle)",
    hasShadow: false,
  },
};

const BUTTON_SIZE: Record<DstButtonSize, string> = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-4 py-2.5 text-xs sm:text-sm",
  lg: "px-5 py-3 text-sm",
};

/**
 * Zero-radius orthogonal action button with hard planar shadow snap.
 */
export function DstPlaneButton({
  variant = "ink",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  children,
  style,
  type = "button",
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: DstButtonVariant;
  size?: DstButtonSize;
  loading?: boolean;
}) {
  const palette = BUTTON_COLORS[variant];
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
        borderWidth: "var(--dst-grid-line)",
        borderRadius: "var(--dst-radius-none)",
        boxShadow: palette.hasShadow && !isDisabled ? "var(--dst-shadow-plane)" : undefined,
        ...style,
      }}
      className={`dst-display dst-transition inline-flex cursor-pointer items-center justify-center gap-2 border-solid font-bold tracking-[0.06em] uppercase active:translate-x-[3px] active:translate-y-[3px] active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dst-blue)] disabled:cursor-not-allowed disabled:opacity-45 ${BUTTON_SIZE[size]} ${className}`}
      {...rest}
    >
      {loading && <DstOrthoLoader size="xs" inline />}
      <span>{children}</span>
    </button>
  );
}

/**
 * Sharp 0px orthogonal text input with accessible error alert state.
 */
export function DstOrthoInput({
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
          className="dst-mono block text-[11px] font-bold tracking-[0.14em] uppercase text-[var(--dst-ink)]"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? errId : undefined}
        style={{
          backgroundColor: "var(--dst-bg-elevated)",
          color: "var(--dst-ink)",
          borderColor: error ? "var(--dst-red)" : "var(--dst-grid)",
          borderWidth: "var(--dst-grid-line)",
          borderRadius: "var(--dst-radius-none)",
        }}
        className="dst-transition block w-full border-solid px-3.5 py-2.5 text-sm placeholder:text-[var(--dst-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dst-blue)] disabled:cursor-not-allowed disabled:opacity-45"
        {...rest}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          className="dst-mono flex items-center gap-1.5 text-xs font-semibold text-[var(--dst-red-text)]"
        >
          <span
            style={{ backgroundColor: "var(--dst-red)" }}
            className="inline-block h-2 w-2 shrink-0"
            aria-hidden="true"
          />
          <span>{error}</span>
        </p>
      ) : (
        hint && <p className="text-xs text-[var(--dst-ink-muted)]">{hint}</p>
      )}
    </div>
  );
}

/**
 * Rectilinear Neoplastic badge (strict 0px square lead indicator — zero circular dots).
 */
export function DstPlaneBadge({
  tone = "neutral",
  children,
  className = "",
}: {
  tone?: "neutral" | "red" | "blue" | "yellow" | "ink";
  children: React.ReactNode;
  className?: string;
}) {
  const styles: Record<
    "neutral" | "red" | "blue" | "yellow" | "ink",
    { bg: string; fg: string; chip: string }
  > = {
    neutral: {
      bg: "var(--dst-bg-surface)",
      fg: "var(--dst-ink)",
      chip: "var(--dst-ink)",
    },
    red: {
      bg: "var(--dst-red-soft)",
      fg: "var(--dst-red-text)",
      chip: "var(--dst-red)",
    },
    blue: {
      bg: "var(--dst-blue-soft)",
      fg: "var(--dst-blue-text)",
      chip: "var(--dst-blue)",
    },
    yellow: {
      bg: "var(--dst-yellow-soft)",
      fg: "var(--dst-yellow-text)",
      chip: "var(--dst-yellow)",
    },
    ink: {
      bg: "var(--dst-ink)",
      fg: "var(--dst-on-ink)",
      chip: "var(--dst-yellow)",
    },
  };
  const s = styles[tone];

  return (
    <span
      style={{
        backgroundColor: s.bg,
        color: s.fg,
        borderColor: "var(--dst-grid)",
        borderRadius: "var(--dst-radius-none)",
      }}
      className={`dst-mono inline-flex items-center gap-1.5 border-2 px-2.5 py-1 text-[10px] font-bold tracking-[0.12em] uppercase ${className}`}
    >
      <span
        style={{ backgroundColor: s.chip }}
        className="inline-block h-2 w-2 shrink-0"
        aria-hidden="true"
      />
      <span>{children}</span>
    </span>
  );
}

/**
 * Pure axial orthogonal loader — horizontal beam scanner, zero circular spinners.
 */
export function DstOrthoLoader({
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
        style={{
          borderColor: "currentColor",
          borderRadius: "var(--dst-radius-none)",
        }}
        className="relative inline-block h-3 w-7 overflow-hidden border-2 align-middle"
        aria-hidden="true"
      >
        <span
          style={{ backgroundColor: "currentColor" }}
          className="dst-beam-scan absolute inset-y-0 left-0 w-3"
        />
      </span>
    );
  }

  return (
    <div className="min-w-0 space-y-2" role="status" aria-live="polite">
      <div
        style={{
          borderColor: "var(--dst-grid)",
          borderWidth: "var(--dst-grid-line)",
          backgroundColor: "var(--dst-bg-surface)",
          borderRadius: "var(--dst-radius-none)",
        }}
        className={`relative w-full overflow-hidden border-solid ${size === "xs" ? "h-3" : "h-4"}`}
      >
        <div
          style={{ backgroundColor: "var(--dst-blue-fill)" }}
          className="dst-beam-scan absolute inset-y-0 left-0 w-1/3"
        />
      </div>
      {label && (
        <div className="dst-mono text-[11px] font-bold tracking-[0.12em] uppercase text-[var(--dst-ink-muted)]">
          {label}
        </div>
      )}
    </div>
  );
}

/**
 * Rectilinear connected tab bar separated by 3px structural beams.
 */
export function DstOrthoTabs<T extends string>({
  items,
  value,
  onChange,
  accent = "ink",
}: {
  items: { value: T; label: string; code?: string }[];
  value: T;
  onChange: (next: T) => void;
  accent?: "ink" | "blue" | "red";
}) {
  const activeBg =
    accent === "blue"
      ? "var(--dst-blue-fill)"
      : accent === "red"
        ? "var(--dst-red-fill)"
        : "var(--dst-ink)";
  const activeFg =
    accent === "blue"
      ? "var(--dst-on-blue)"
      : accent === "red"
        ? "var(--dst-on-red)"
        : "var(--dst-on-ink)";

  return (
    <div
      role="tablist"
      style={{
        borderColor: "var(--dst-grid)",
        borderWidth: "var(--dst-grid-line)",
        backgroundColor: "var(--dst-grid)",
        borderRadius: "var(--dst-radius-none)",
      }}
      className="inline-flex max-w-full flex-wrap gap-[3px] border-solid"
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
              backgroundColor: active ? activeBg : "var(--dst-bg-elevated)",
              color: active ? activeFg : "var(--dst-ink)",
              borderRadius: "var(--dst-radius-none)",
            }}
            className="dst-mono dst-transition cursor-pointer px-3.5 py-2 text-xs font-bold tracking-[0.1em] uppercase focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--dst-blue)]"
          >
            {item.code ? `${item.code} · ${item.label}` : item.label}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Strictly square-thumb orthogonal toggle switch (zero border-radius).
 */
export function DstOrthoSwitch({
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
        <div className="text-sm font-bold text-[var(--dst-ink)]">{label}</div>
        {description && (
          <div className="mt-0.5 text-xs text-[var(--dst-ink-muted)]">{description}</div>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--dst-blue-fill)" : "var(--dst-bg-neutral)",
          borderColor: "var(--dst-grid)",
          borderWidth: "var(--dst-grid-line)",
          borderRadius: "var(--dst-radius-none)",
        }}
        className="dst-transition relative h-7 w-13 shrink-0 cursor-pointer border-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dst-blue)] disabled:cursor-not-allowed disabled:opacity-45"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--dst-yellow-fill)" : "var(--dst-ink)",
            borderColor: "var(--dst-grid)",
            transform: checked ? "translateX(22px)" : "translateX(2px)",
            borderRadius: "var(--dst-radius-none)",
          }}
          className="dst-transition absolute top-[2px] left-0 block h-[18px] w-[18px] border-2"
          aria-hidden="true"
        />
      </button>
    </div>
  );
}

export function DeStijlPrimitivesDemo({ locale = "zh" }: { locale?: DeStijlLocale }) {
  const isZh = locale === "zh";
  const [activeTab, setActiveTab] = React.useState<"planes" | "controls" | "motion">("planes");
  const [simulateError, setSimulateError] = React.useState(true);
  const [simulateLoading, setSimulateLoading] = React.useState(false);
  const [beamLock, setBeamLock] = React.useState(true);
  const [motionStep, setMotionStep] = React.useState(false);
  const [plateId, setPlateId] = React.useState<DstPlateId>("tableau-01");

  const plates: { id: DstPlateId; label: string }[] = [
    { id: "tableau-01", label: isZh ? "构图 I 号" : "TABLEAU I" },
    { id: "rietveld-chair", label: isZh ? "红蓝椅立面" : "CHAIR ELEV." },
    { id: "schroder-facade", label: isZh ? "施罗德立面" : "FACADE 24" },
    { id: "counter-plane", label: isZh ? "反构图平面" : "COUNTER" },
    { id: "red-corner", label: isZh ? "镉红角隅" : "RED CORNER" },
    { id: "yellow-beam", label: isZh ? "铬黄横梁" : "YELLOW BEAM" },
  ];

  const motionTracks = [
    {
      token: "--dst-dur-lock",
      ms: 100,
      label: isZh ? "正交落锁 · 100ms" : "Beam Lock · 100ms",
      color: "var(--dst-red-fill)",
    },
    {
      token: "--dst-dur-shift",
      ms: 200,
      label: isZh ? "平面平移 · 200ms" : "Plane Shift · 200ms",
      color: "var(--dst-blue-fill)",
    },
    {
      token: "--dst-dur-reveal",
      ms: 340,
      label: isZh ? "栅格显影 · 340ms" : "Grid Reveal · 340ms",
      color: "var(--dst-yellow-fill)",
    },
  ];

  return (
    <div className="dst-root dst-ortho-mesh min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-7 sm:px-6 lg:px-8">
        {/* Masthead */}
        <header
          style={{
            borderColor: "var(--dst-grid)",
            borderWidth: "var(--dst-grid-thick)",
            backgroundColor: "var(--dst-bg-elevated)",
            boxShadow: "var(--dst-shadow-plane)",
          }}
          className="grid grid-cols-1 border-solid md:grid-cols-12"
        >
          <div className="min-w-0 p-5 md:col-span-8 md:border-r-[4px] md:border-[var(--dst-grid)]">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <DstNeoplasticMark className="h-9 w-9" />
              <DstPlaneBadge tone="red">TN-BRAND-129</DstPlaneBadge>
              <DstPlaneBadge tone="blue">
                {isZh ? "0° · 90° 纯正交" : "0° · 90° ORTHO"}
              </DstPlaneBadge>
            </div>
            <h1 className="dst-display text-2xl font-extrabold uppercase sm:text-3xl">
              {isZh ? "风格派新造型主义 · 正交原语实验室" : "DE STIJL NEOPLASTIC · PRIMITIVES LAB"}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--dst-ink-secondary)]">
              {isZh
                ? "彻底摒弃圆角、正圆与斜线：以 3px/4px 漆黑结构梁线、红黄蓝原色矩形平面与纯轴向步进动效建立绝对数学平衡。"
                : "Zero curves, zero circles, zero diagonals: 3px/4px structural grid beams, primary rectilinear planes, and pure axial step motion."}
            </p>
          </div>
          <div className="grid min-w-0 grid-cols-3 border-t-[4px] border-[var(--dst-grid)] md:col-span-4 md:border-t-0">
            <div
              style={{ backgroundColor: "var(--dst-red-fill)", color: "var(--dst-on-red)" }}
              className="flex flex-col justify-between border-r-[3px] border-[var(--dst-grid)] p-3"
            >
              <span className="dst-mono text-[10px] font-bold">RED</span>
              <span className="dst-mono text-[11px] font-bold">6.2:1</span>
            </div>
            <div
              style={{ backgroundColor: "var(--dst-blue-fill)", color: "var(--dst-on-blue)" }}
              className="flex flex-col justify-between border-r-[3px] border-[var(--dst-grid)] p-3"
            >
              <span className="dst-mono text-[10px] font-bold">BLUE</span>
              <span className="dst-mono text-[11px] font-bold">8.6:1</span>
            </div>
            <div
              style={{ backgroundColor: "var(--dst-yellow-fill)", color: "var(--dst-on-yellow)" }}
              className="flex flex-col justify-between p-3"
            >
              <span className="dst-mono text-[10px] font-bold">YELLOW</span>
              <span className="dst-mono text-[11px] font-bold">11.6:1</span>
            </div>
          </div>
        </header>

        {/* Section switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <DstOrthoTabs
            value={activeTab}
            onChange={setActiveTab}
            accent="ink"
            items={[
              { value: "planes", code: "01", label: isZh ? "原色平面与图版" : "Planes & Plates" },
              { value: "controls", code: "02", label: isZh ? "七态交互矩阵" : "7-State Controls" },
              { value: "motion", code: "03", label: isZh ? "轴向步进动效" : "Axial Motion" },
            ]}
          />
          <div className="dst-mono text-xs font-bold text-[var(--dst-ink-muted)]">
            {isZh ? "半径锁定：0PX · 梁宽：3PX / 4PX" : "RADIUS LOCKED: 0PX · BEAMS: 3PX / 4PX"}
          </div>
        </div>

        {/* Tab 1: Planes & SVG Plates */}
        {activeTab === "planes" && (
          <section className="dst-plane-settle grid grid-cols-1 gap-6 lg:grid-cols-12">
            <DstGridFrame
              accent="red"
              code="PALETTE · AA+"
              title={isZh ? "三原色与非色双极性矩阵" : "PRIMARY & NON-COLOR POLARITY"}
              shadow
              className="lg:col-span-7"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  {
                    name: isZh ? "镉红按钮平面" : "Cadmium Red CTA",
                    varName: "--dst-red-fill / --dst-on-red",
                    bg: "var(--dst-red-fill)",
                    fg: "var(--dst-on-red)",
                    ratio: "6.20:1 AA+",
                  },
                  {
                    name: isZh ? "群青主控平面" : "Ultramarine CTA",
                    varName: "--dst-blue-fill / --dst-on-blue",
                    bg: "var(--dst-blue-fill)",
                    fg: "var(--dst-on-blue)",
                    ratio: "8.60:1 / 6.99:1",
                  },
                  {
                    name: isZh ? "铬黄行动平面" : "Chrome Yellow Block",
                    varName: "--dst-yellow-fill / --dst-on-yellow",
                    bg: "var(--dst-yellow-fill)",
                    fg: "var(--dst-on-yellow)",
                    ratio: "11.65:1 AAA",
                  },
                  {
                    name: isZh ? "碳黑锚点平面" : "Carbon Ink Anchor",
                    varName: "--dst-ink / --dst-on-ink",
                    bg: "var(--dst-ink)",
                    fg: "var(--dst-on-ink)",
                    ratio: "18.0:1 AAA",
                  },
                ].map((sw) => (
                  <div
                    key={sw.varName}
                    style={{
                      backgroundColor: sw.bg,
                      color: sw.fg,
                      borderColor: "var(--dst-grid)",
                      borderWidth: "var(--dst-grid-line)",
                    }}
                    className="min-w-0 border-solid p-3.5"
                  >
                    <div className="dst-display text-sm font-extrabold uppercase">{sw.name}</div>
                    <div className="dst-mono mt-1 text-[10px] opacity-90">{sw.varName}</div>
                    <div className="dst-mono mt-2 inline-block border border-current px-1.5 py-0.5 text-[10px] font-bold">
                      {sw.ratio}
                    </div>
                  </div>
                ))}
              </div>
              <div
                style={{
                  borderColor: "var(--dst-grid)",
                  backgroundColor: "var(--dst-bg-surface)",
                }}
                className="mt-4 grid grid-cols-1 gap-2 border-2 p-3 sm:grid-cols-3"
              >
                <div className="dst-mono text-xs font-bold text-[var(--dst-red-text)]">
                  --dst-red-text
                </div>
                <div className="dst-mono text-xs font-bold text-[var(--dst-blue-text)]">
                  --dst-blue-text
                </div>
                <div className="dst-mono text-xs font-bold text-[var(--dst-yellow-text)]">
                  --dst-yellow-text
                </div>
              </div>
            </DstGridFrame>

            <DstGridFrame
              accent="blue"
              code="SVG · 0°/90°"
              title={isZh ? "正交几何图版库" : "ORTHOGONAL SVG PLATES"}
              shadow
              className="lg:col-span-5"
            >
              <DstOrthoPlate plate={plateId} className="h-40 w-full" />
              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {plates.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPlateId(item.id)}
                    style={{
                      borderColor: "var(--dst-grid)",
                      backgroundColor:
                        plateId === item.id ? "var(--dst-ink)" : "var(--dst-bg-surface)",
                      color: plateId === item.id ? "var(--dst-on-ink)" : "var(--dst-ink)",
                    }}
                    className="dst-mono dst-transition cursor-pointer border-2 px-2 py-1.5 text-[10px] font-bold uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dst-blue)]"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </DstGridFrame>
          </section>
        )}

        {/* Tab 2: 7-State Controls */}
        {activeTab === "controls" && (
          <section className="dst-plane-settle grid grid-cols-1 gap-6 lg:grid-cols-12">
            <DstGridFrame
              accent="yellow"
              code="STATES · 1-7"
              title={isZh ? "按钮、状态与加载反馈" : "BUTTONS, LOADING & DISABLED"}
              shadow
              className="lg:col-span-6"
            >
              <div className="flex flex-wrap gap-3">
                <DstPlaneButton variant="ink">{isZh ? "主操作" : "Primary Ink"}</DstPlaneButton>
                <DstPlaneButton variant="red">{isZh ? "镉红指令" : "Cadmium Red"}</DstPlaneButton>
                <DstPlaneButton variant="blue">{isZh ? "群青检视" : "Ultramarine"}</DstPlaneButton>
                <DstPlaneButton variant="yellow">
                  {isZh ? "铬黄高亮" : "Chrome Block"}
                </DstPlaneButton>
                <DstPlaneButton variant="surface">{isZh ? "石膏次级" : "Surface"}</DstPlaneButton>
                <DstPlaneButton
                  variant="ink"
                  loading={simulateLoading}
                  onClick={() => setSimulateLoading((v) => !v)}
                >
                  {simulateLoading
                    ? isZh
                      ? "点击停止加载"
                      : "Stop Loading"
                    : isZh
                      ? "触发加载态"
                      : "Trigger Loading"}
                </DstPlaneButton>
                <DstPlaneButton variant="blue" disabled>
                  {isZh ? "禁用状态" : "Disabled"}
                </DstPlaneButton>
              </div>
              <div className="mt-5 space-y-4">
                <DstOrthoLoader
                  label={
                    isZh
                      ? "纯水平轴向扫描加载条（零旋转圆环）"
                      : "PURE AXIAL SCAN LOADER (ZERO SPINNER)"
                  }
                />
                <div className="flex flex-wrap items-center gap-2">
                  <DstPlaneBadge tone="neutral">{isZh ? "中性平面" : "NEUTRAL"}</DstPlaneBadge>
                  <DstPlaneBadge tone="red">{isZh ? "镉红校验" : "CADMIUM"}</DstPlaneBadge>
                  <DstPlaneBadge tone="blue">{isZh ? "群青索引" : "ULTRAMARINE"}</DstPlaneBadge>
                  <DstPlaneBadge tone="yellow">{isZh ? "铬黄配重" : "CHROME"}</DstPlaneBadge>
                  <DstPlaneBadge tone="ink">{isZh ? "碳黑锚点" : "ANCHOR"}</DstPlaneBadge>
                </div>
              </div>
            </DstGridFrame>

            <DstGridFrame
              accent="red"
              code="INPUT · SWITCH"
              title={isZh ? "正交表单校验与方格开关" : "ORTHOGONAL FORM & SQUARE SWITCH"}
              shadow
              className="lg:col-span-6"
            >
              <div className="space-y-4">
                <DstOrthoInput
                  label={isZh ? "构图比例代码" : "PROPORTION RATIO CODE"}
                  defaultValue="LN17-3:5:8"
                  hint={
                    isZh ? "仅接受 0° / 90° 模数编号" : "Accepts strict 0°/90° grid module codes"
                  }
                />
                <DstOrthoInput
                  label={isZh ? "斜线检测字段（实时报错态）" : "DIAGONAL GUARD (LIVE ERROR STATE)"}
                  defaultValue="ANGLE-45-DEG"
                  error={
                    simulateError
                      ? isZh
                        ? "违反风格派正交铁律：禁止输入 45° 斜轴参数。"
                        : "De Stijl violation: 45-degree diagonal parameters are forbidden."
                      : undefined
                  }
                />
                <div
                  style={{
                    borderColor: "var(--dst-grid)",
                    backgroundColor: "var(--dst-bg-surface)",
                  }}
                  className="space-y-3 border-2 p-3.5"
                >
                  <DstOrthoSwitch
                    checked={simulateError}
                    onChange={setSimulateError}
                    label={isZh ? "启用字段报错演示" : "Show Validation Alert State"}
                    description={
                      isZh
                        ? "方格滑块严格 0px 直角位移"
                        : "Square thumb translates with 0px corners"
                    }
                  />
                  <DstOrthoSwitch
                    checked={beamLock}
                    onChange={setBeamLock}
                    label={isZh ? "锁定 4px 外部结构梁" : "Lock 4px Outer Structural Beams"}
                    description={
                      isZh ? "对齐乌得勒支建筑模数" : "Aligns with Utrecht architectural module"
                    }
                  />
                </div>
              </div>
            </DstGridFrame>
          </section>
        )}

        {/* Tab 3: Motion & Icons */}
        {activeTab === "motion" && (
          <section className="dst-plane-settle space-y-6">
            <DstGridFrame
              accent="blue"
              code="MOTION · AXIAL"
              title={
                isZh
                  ? "零回弹轴向步进轨道与 2px 图标规范"
                  : "ZERO-OVERSHOOT AXIAL MOTION & 2PX ICONS"
              }
              shadow
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-[var(--dst-ink-secondary)]">
                  {isZh
                    ? "所有位移仅沿 X/Y 直线轨道执行，杜绝弹性过冲、旋转与斜切。"
                    : "Every transition travels strictly along X/Y axes with zero overshoot, zero rotation, and zero skew."}
                </p>
                <DstPlaneButton variant="blue" size="sm" onClick={() => setMotionStep((v) => !v)}>
                  <DstIcon icon={motionStep ? RotateCcw : Play} size="xs" />
                  <span>
                    {motionStep ? (isZh ? "复位轨道" : "Reset") : isZh ? "触发步进" : "Play Step"}
                  </span>
                </DstPlaneButton>
              </div>
              <div className="space-y-3">
                {motionTracks.map((tr) => (
                  <div key={tr.token} className="min-w-0">
                    <div className="dst-mono mb-1 flex items-center justify-between text-xs font-bold">
                      <span>{tr.label}</span>
                      <span className="text-[var(--dst-ink-muted)]">{tr.token}</span>
                    </div>
                    <div
                      style={{
                        borderColor: "var(--dst-grid)",
                        backgroundColor: "var(--dst-bg-surface)",
                      }}
                      className="h-5 w-full overflow-hidden border-2"
                    >
                      <div
                        style={{
                          backgroundColor: tr.color,
                          width: motionStep ? "86%" : "14%",
                          transitionProperty: "width",
                          transitionDuration: `${tr.ms}ms`,
                          transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
                        }}
                        className="h-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-6">
                {[
                  { icon: Grid2x2, name: "Grid" },
                  { icon: Columns3, name: "Beams" },
                  { icon: LayoutGrid, name: "Planes" },
                  { icon: Ruler, name: "Ratio" },
                  { icon: Table2, name: "Ledger" },
                  { icon: SlidersHorizontal, name: "Axis" },
                ].map((item) => (
                  <div
                    key={item.name}
                    style={{
                      borderColor: "var(--dst-grid)",
                      backgroundColor: "var(--dst-bg-surface)",
                    }}
                    className="flex items-center gap-2 border-2 p-2.5"
                  >
                    <DstIcon icon={item.icon} size="md" />
                    <span className="dst-mono text-[11px] font-bold uppercase">{item.name}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div
                  style={{
                    borderColor: "var(--dst-grid)",
                    backgroundColor: "var(--dst-bg-surface)",
                  }}
                  className="min-w-0 border-2 p-4"
                >
                  <div className="dst-mono mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[var(--dst-blue-text)]">
                    <DstIcon icon={Square} size="xs" />
                    <span>{isZh ? "正交法则 · DO" : "ORTHOGONAL LAW · DO"}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--dst-ink-secondary)]">
                    {isZh
                      ? "全站保持 0px 锐角，以 3px/4px 漆黑网格梁切分 70% 非色留白与 30% 红蓝黄原色平面。"
                      : "Enforce 0px corners everywhere and partition 70% non-color planes against 30% primary planes with 3px/4px beams."}
                  </p>
                </div>
                <div
                  style={{
                    borderColor: "var(--dst-grid)",
                    backgroundColor: "var(--dst-bg-surface)",
                  }}
                  className="min-w-0 border-2 p-4"
                >
                  <div className="dst-mono mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[var(--dst-red-text)]">
                    <DstIcon icon={Layers} size="xs" />
                    <span>{isZh ? "严格禁令 · DON'T" : "STRICTLY BANNED · DON'T"}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--dst-ink-secondary)]">
                    {isZh
                      ? "严禁圆角、正圆按钮、45° 斜纹、模糊阴影或白字叠加铬黄底色。"
                      : "Never introduce rounded corners, circular pills, 45° diagonal hatches, blur shadows, or white ink on chrome yellow."}
                  </p>
                </div>
              </div>
            </DstGridFrame>
          </section>
        )}
      </div>
    </div>
  );
}

export default DeStijlPrimitivesDemo;
