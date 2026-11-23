import {
  AlertCircle,
  Award,
  Check,
  Compass,
  Eye,
  Fingerprint,
  Gem,
  Layers,
  Lock,
  ScanLine,
  ShieldCheck,
  Sliders,
  Sparkles,
} from "lucide-react";
import * as React from "react";

export type HlgLocale = "zh" | "en";
export type HlgAngleId = "prism" | "opal";
export type HlgIconSize = "xs" | "sm" | "md" | "lg";
export type HlgBadgeTone =
  | "angle"
  | "prism"
  | "iris"
  | "opal"
  | "mint"
  | "warn"
  | "danger"
  | "muted";
export type HlgSealState = "verified" | "refracting" | "quarantined";

export function hlgAngleClass(angle: HlgAngleId): string {
  return `hlg-angle-${angle}`;
}

const ICON_SCALE: Record<HlgIconSize, { size: number; strokeWidth: number }> = {
  xs: { size: 14, strokeWidth: 1.55 },
  sm: { size: 16, strokeWidth: 1.5 },
  md: { size: 18, strokeWidth: 1.45 },
  lg: { size: 22, strokeWidth: 1.4 },
};

/**
 * Clean-room SPECTRA-200 dispersive optical prism emblem.
 */
export function HlgPrismMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      role="img"
      aria-label="SPECTRA-200 Dispersive Prism Mark"
    >
      <circle
        cx="18"
        cy="18"
        r="16"
        stroke="var(--hlg-border-strong)"
        strokeWidth="1.1"
        strokeDasharray="3 2"
      />
      <line x1="3" y1="20" x2="12" y2="17" stroke="var(--hlg-ink)" strokeWidth="1.3" />
      <polygon
        points="18,7 27,24 9,24"
        fill="var(--hlg-angle-soft)"
        stroke="var(--hlg-angle)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <line
        x1="23"
        y1="16"
        x2="33"
        y2="12"
        stroke="var(--hlg-prism)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <line
        x1="24"
        y1="18.5"
        x2="33.5"
        y2="18.5"
        stroke="var(--hlg-iris)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <line
        x1="25"
        y1="21"
        x2="33"
        y2="25"
        stroke="var(--hlg-opal)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Signature Spectral Prism Card enforcing isolation: isolate + z-index: -1 shimmer behind opaque ink.
 */
export function HlgPrismCard({
  active = false,
  shimmer = false,
  className = "",
  children,
}: {
  active?: boolean;
  shimmer?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${active ? "hlg-prism-card-active" : "hlg-prism-card"} overflow-hidden p-4 sm:p-5 ${className}`}
    >
      {shimmer ? <div aria-hidden="true" className="hlg-prism-shimmer hlg-foil-pan" /> : null}
      <div className="relative z-10 min-w-0">{children}</div>
    </div>
  );
}

/**
 * Embossed micro-guilloché holographic optical authentication seal.
 */
export function HlgAuthSeal({
  serial = "SPC-200-01",
  peakNm = 485,
  refractiveIndex = 1.54,
  state = "verified",
  orbit = true,
  locale = "zh",
}: {
  serial?: string;
  peakNm?: number;
  refractiveIndex?: number;
  state?: HlgSealState;
  orbit?: boolean;
  locale?: HlgLocale;
}) {
  const isZh = locale === "zh";
  const ringStroke =
    state === "quarantined"
      ? "var(--hlg-danger)"
      : state === "refracting"
        ? "var(--hlg-warn)"
        : "var(--hlg-mint)";

  const stateTone: HlgBadgeTone =
    state === "quarantined" ? "danger" : state === "refracting" ? "warn" : "mint";

  const stateLabel =
    state === "quarantined"
      ? isZh
        ? "光学隔离"
        : "QUARANTINED"
      : state === "refracting"
        ? isZh
          ? "色散标定中"
          : "REFRACTING"
        : isZh
          ? "光学真品认证"
          : "AUTHENTICATED";

  return (
    <div className="hlg-chamber relative isolate flex flex-col items-center p-4">
      <div className="flex w-full items-center justify-between gap-2">
        <span className="hlg-mono text-[10.5px] font-semibold tracking-[0.12em] text-[var(--hlg-ink-muted)] uppercase">
          {isZh ? "光学防伪全息印章" : "OPTICAL AUTH SEAL"}
        </span>
        <HlgBadge tone={stateTone}>{stateLabel}</HlgBadge>
      </div>

      <svg
        viewBox="0 0 180 180"
        fill="none"
        className="mt-2 h-40 w-40"
        role="img"
        aria-label={`Optical seal ${serial} peak ${peakNm} nm`}
      >
        {/* Outer rotating micro-guilloché calibration ring */}
        <g className={orbit ? "hlg-seal-orbit" : ""}>
          <circle
            cx="90"
            cy="90"
            r="76"
            stroke="var(--hlg-prism)"
            strokeWidth="1.2"
            strokeDasharray="6 4"
            strokeOpacity="0.72"
          />
          <circle
            cx="90"
            cy="90"
            r="68"
            stroke="var(--hlg-iris)"
            strokeWidth="1"
            strokeDasharray="2 5"
            strokeOpacity="0.65"
          />
        </g>

        {/* Static inner authentication rings */}
        <circle cx="90" cy="90" r="58" stroke={ringStroke} strokeWidth="1.8" />
        <circle
          cx="90"
          cy="90"
          r="46"
          fill="var(--hlg-bg-card)"
          stroke="var(--hlg-opal)"
          strokeWidth="1.1"
          strokeOpacity="0.6"
        />

        {/* Faceted central prism mark */}
        <polygon
          points="90,54 118,104 62,104"
          fill="var(--hlg-angle-soft)"
          stroke="var(--hlg-angle)"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <line
          x1="90"
          y1="54"
          x2="90"
          y2="104"
          stroke="var(--hlg-iris)"
          strokeWidth="1"
          strokeOpacity="0.7"
        />
        <text
          x="90"
          y="121"
          textAnchor="middle"
          fill="var(--hlg-ink)"
          fontSize="10"
          fontWeight="700"
          fontFamily="var(--hlg-font-mono)"
        >
          {serial}
        </text>
        <text
          x="90"
          y="134"
          textAnchor="middle"
          fill="var(--hlg-ink-muted)"
          fontSize="8"
          fontWeight="600"
          fontFamily="var(--hlg-font-mono)"
        >
          {peakNm} NM · n={refractiveIndex.toFixed(2)}
        </text>
      </svg>

      <div className="mt-1 grid w-full grid-cols-2 gap-2 border-t border-[var(--hlg-border-faint)] pt-2.5 text-center">
        <div>
          <div className="hlg-mono text-[9.5px] text-[var(--hlg-ink-muted)] uppercase">
            {isZh ? "干涉主峰" : "BRAGG PEAK"}
          </div>
          <div className="hlg-mono text-[13px] font-bold text-[var(--hlg-angle-text)]">
            {peakNm} nm
          </div>
        </div>
        <div>
          <div className="hlg-mono text-[9.5px] text-[var(--hlg-ink-muted)] uppercase">
            {isZh ? "护墨隔离" : "INK SHIELD"}
          </div>
          <div className="hlg-mono text-[13px] font-bold text-[var(--hlg-mint-text)]">
            ISOLATE Z-1
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Visible-spectrum (380-700 nm) thin-film interference dispersion bar.
 */
export function HlgDispersionBar({
  peakNm,
  filmThicknessNm,
  incidenceDeg,
  locale = "zh",
}: {
  peakNm: number;
  filmThicknessNm: number;
  incidenceDeg: number;
  locale?: HlgLocale;
}) {
  const isZh = locale === "zh";
  const clampedNm = Math.max(380, Math.min(700, peakNm));
  const markerPct = ((clampedNm - 380) / (700 - 380)) * 100;

  return (
    <div className="hlg-deck space-y-2 p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="hlg-mono text-[10.5px] font-semibold tracking-[0.12em] text-[var(--hlg-ink-muted)] uppercase">
          {isZh ? "可见光谱色散带 (380–700 NM)" : "SPECTRAL DISPERSION BAND (380–700 NM)"}
        </span>
        <span className="hlg-mono text-[11.5px] font-bold text-[var(--hlg-angle-text)]">
          λ={clampedNm} nm · d={filmThicknessNm} nm · θ={incidenceDeg}°
        </span>
      </div>
      <div className="relative py-1">
        <div
          style={{ backgroundImage: "var(--hlg-active-border-grad)" }}
          className="h-2.5 w-full rounded-[var(--hlg-radius-pill)]"
          aria-hidden="true"
        />
        <span
          aria-hidden="true"
          style={{ left: `calc(${markerPct.toFixed(1)}% - 6px)` }}
          className="hlg-transition absolute top-0 h-4.5 w-3 rounded-[4px] border-2 border-[var(--hlg-ink)] bg-[var(--hlg-bg-card)]"
        />
      </div>
      <div className="hlg-mono flex justify-between text-[10px] text-[var(--hlg-ink-muted)]">
        <span>380 nm</span>
        <span>485 nm</span>
        <span>590 nm</span>
        <span>700 nm</span>
      </div>
    </div>
  );
}

/**
 * Live Optical Incidence Angle Switcher (45-deg Prism vs. 135-deg Opal).
 */
export function HlgAngleSwitcher({
  angle,
  onChange,
  locale = "zh",
}: {
  angle: HlgAngleId;
  onChange: (next: HlgAngleId) => void;
  locale?: HlgLocale;
}) {
  const isZh = locale === "zh";
  return (
    <div
      className="hlg-deck inline-flex flex-wrap items-center gap-1 p-1"
      role="group"
      aria-label={isZh ? "光学入射角切换" : "Optical Incidence Angle Switch"}
    >
      <button
        type="button"
        aria-pressed={angle === "prism"}
        onClick={() => onChange("prism")}
        className={`hlg-mono hlg-transition rounded-[var(--hlg-radius-ctrl)] px-2.5 py-1 text-[11px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hlg-angle)] ${
          angle === "prism"
            ? "bg-[var(--hlg-prism-fill)] text-[var(--hlg-on-prism)]"
            : "text-[var(--hlg-ink-sub)] hover:bg-[var(--hlg-bg-card)] hover:text-[var(--hlg-ink)]"
        }`}
      >
        {isZh ? "45° 棱镜青" : "45° PRISM"}
      </button>
      <button
        type="button"
        aria-pressed={angle === "opal"}
        onClick={() => onChange("opal")}
        className={`hlg-mono hlg-transition rounded-[var(--hlg-radius-ctrl)] px-2.5 py-1 text-[11px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hlg-angle)] ${
          angle === "opal"
            ? "bg-[var(--hlg-opal-fill)] text-[var(--hlg-on-opal)]"
            : "text-[var(--hlg-ink-sub)] hover:bg-[var(--hlg-bg-card)] hover:text-[var(--hlg-ink)]"
        }`}
      >
        {isZh ? "135° 蛋白石" : "135° OPAL"}
      </button>
    </div>
  );
}

export function HlgIcon({
  icon: Icon,
  size = "sm",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: HlgIconSize;
  className?: string;
}) {
  const cfg = ICON_SCALE[size];
  return <Icon size={cfg.size} strokeWidth={cfg.strokeWidth} className={className} />;
}

export function HlgSpinner({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className={`hlg-spinner-spin ${className}`}
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.6" strokeOpacity="0.28" />
      <path
        d="M8 2 A6 6 0 0 1 14 8"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HlgBadge({
  tone = "angle",
  className = "",
  children,
}: {
  tone?: HlgBadgeTone;
  className?: string;
  children: React.ReactNode;
}) {
  const styles: Record<HlgBadgeTone, React.CSSProperties> = {
    angle: {
      backgroundColor: "var(--hlg-angle-soft)",
      color: "var(--hlg-angle-text)",
      borderColor: "var(--hlg-angle)",
    },
    prism: {
      backgroundColor: "var(--hlg-prism-soft)",
      color: "var(--hlg-prism-text)",
      borderColor: "var(--hlg-prism)",
    },
    iris: {
      backgroundColor: "var(--hlg-iris-soft)",
      color: "var(--hlg-iris-text)",
      borderColor: "var(--hlg-iris)",
    },
    opal: {
      backgroundColor: "var(--hlg-opal-soft)",
      color: "var(--hlg-opal-text)",
      borderColor: "var(--hlg-opal)",
    },
    mint: {
      backgroundColor: "var(--hlg-mint-soft)",
      color: "var(--hlg-mint-text)",
      borderColor: "var(--hlg-mint)",
    },
    warn: {
      backgroundColor: "var(--hlg-warn-soft)",
      color: "var(--hlg-warn-text)",
      borderColor: "var(--hlg-warn)",
    },
    danger: {
      backgroundColor: "var(--hlg-danger-soft)",
      color: "var(--hlg-danger-text)",
      borderColor: "var(--hlg-danger)",
    },
    muted: {
      backgroundColor: "var(--hlg-bg-surface)",
      color: "var(--hlg-ink-sub)",
      borderColor: "var(--hlg-border)",
    },
  };

  return (
    <span
      style={styles[tone]}
      className={`hlg-mono inline-flex items-center gap-1.5 rounded-[var(--hlg-radius-pill)] border px-2.5 py-0.5 text-[11px] font-semibold ${className}`}
    >
      {children}
    </span>
  );
}

export interface HlgButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost" | "danger";
  loading?: boolean;
}

export function HlgButton({
  variant = "primary",
  loading = false,
  disabled = false,
  className = "",
  type = "button",
  children,
  ...rest
}: HlgButtonProps) {
  const isDisabled = disabled || loading;

  const variantClass =
    variant === "primary"
      ? "border-[var(--hlg-angle)] bg-[var(--hlg-angle-fill)] text-[var(--hlg-on-angle)] hover:bg-[var(--hlg-angle-hover)]"
      : variant === "danger"
        ? "border-[var(--hlg-danger)] bg-[var(--hlg-danger-fill)] text-[var(--hlg-on-danger)] hover:bg-[var(--hlg-danger-hover)]"
        : variant === "ghost"
          ? "border-transparent bg-transparent text-[var(--hlg-ink-sub)] hover:bg-[var(--hlg-angle-soft)] hover:text-[var(--hlg-angle-text)]"
          : "border-[var(--hlg-border-strong)] bg-[var(--hlg-bg-card)] text-[var(--hlg-ink)] hover:border-[var(--hlg-angle)] hover:bg-[var(--hlg-angle-soft)] hover:text-[var(--hlg-angle-text)]";

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={`hlg-transition inline-flex items-center justify-center gap-1.5 rounded-[var(--hlg-radius-ctrl)] border px-3.5 py-2 text-[12.5px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hlg-angle)] active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-45 ${variantClass} ${className}`}
      {...rest}
    >
      {loading ? <HlgSpinner /> : null}
      {children}
    </button>
  );
}

export interface HlgInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  helper?: string;
  error?: string;
}

export function HlgInput({ id, label, helper, error, className = "", ...rest }: HlgInputProps) {
  return (
    <div className="min-w-0 space-y-1.5">
      <label
        htmlFor={id}
        className="hlg-mono block text-[11px] font-semibold tracking-[0.06em] text-[var(--hlg-ink-sub)] uppercase"
      >
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? "true" : undefined}
        className={`hlg-mono hlg-transition w-full rounded-[var(--hlg-radius-ctrl)] border bg-[var(--hlg-bg-deep)] px-3 py-2 text-[13px] text-[var(--hlg-ink)] placeholder:text-[var(--hlg-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hlg-angle)] disabled:cursor-not-allowed disabled:opacity-45 ${
          error ? "border-[var(--hlg-danger)]" : "border-[var(--hlg-border-strong)]"
        } ${className}`}
        {...rest}
      />
      {error ? (
        <div
          role="alert"
          className="flex items-center gap-1.5 text-[12px] font-medium text-[var(--hlg-danger-text)]"
        >
          <HlgIcon icon={AlertCircle} size="xs" className="shrink-0" />
          <span>{error}</span>
        </div>
      ) : helper ? (
        <div className="text-[11.5px] text-[var(--hlg-ink-muted)]">{helper}</div>
      ) : null}
    </div>
  );
}

export function HlgToggle({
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
    <div className="hlg-deck flex items-center justify-between gap-3 px-3.5 py-2.5">
      <div className="min-w-0">
        <div className="text-[13px] font-semibold text-[var(--hlg-ink)]">{label}</div>
        {description ? (
          <div className="mt-0.5 text-[11.5px] text-[var(--hlg-ink-muted)]">{description}</div>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`hlg-transition relative inline-flex h-6 w-11 shrink-0 items-center rounded-[var(--hlg-radius-pill)] border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hlg-angle)] disabled:cursor-not-allowed disabled:opacity-45 ${
          checked
            ? "border-[var(--hlg-angle)] bg-[var(--hlg-angle-fill)]"
            : "border-[var(--hlg-border-strong)] bg-[var(--hlg-bg-deep)]"
        }`}
      >
        <span
          className={`hlg-transition h-4 w-4 rounded-full ${
            checked
              ? "translate-x-5 bg-[var(--hlg-on-angle)]"
              : "translate-x-0 bg-[var(--hlg-ink-muted)]"
          }`}
        />
      </button>
    </div>
  );
}

export function HlgTabs<T extends string>({
  items,
  value,
  onChange,
}: {
  items: Array<{ id: T; label: string }>;
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div role="tablist" className="hlg-deck inline-flex flex-wrap items-center gap-1 p-1">
      {items.map((item) => {
        const selected = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(item.id)}
            className={`hlg-mono hlg-transition rounded-[var(--hlg-radius-ctrl)] border px-3 py-1.5 text-[11.5px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hlg-angle)] ${
              selected
                ? "border-[var(--hlg-angle)] bg-[var(--hlg-angle-fill)] text-[var(--hlg-on-angle)]"
                : "border-transparent bg-transparent text-[var(--hlg-ink-sub)] hover:bg-[var(--hlg-bg-card)] hover:text-[var(--hlg-ink)]"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Interactive Holographic Iridescent Primitives Lab (Default Scene Export).
 */
export default function HolographicIridescentPrimitives({ locale = "zh" }: { locale?: HlgLocale }) {
  const isZh = locale === "zh";
  const [angle, setAngle] = React.useState<HlgAngleId>("prism");
  const [shimmerOn, setShimmerOn] = React.useState(true);
  const [tab, setTab] = React.useState<"prism" | "seal" | "shield">("prism");
  const [loadingDemo, setLoadingDemo] = React.useState(false);
  const [serialCode, setSerialCode] = React.useState("SPC-200-01");

  const swatches = [
    { label: isZh ? "黑曜石镜底" : "Obsidian Glass", varName: "--hlg-bg" },
    { label: isZh ? "护墨镜板" : "Ink Plate", varName: "--hlg-bg-card" },
    { label: isZh ? "棱镜青" : "Prism Cyan", varName: "--hlg-prism-fill" },
    { label: isZh ? "虹彩紫" : "Iris Violet", varName: "--hlg-iris-fill" },
    { label: isZh ? "蛋白石玫" : "Opal Rose", varName: "--hlg-opal-fill" },
    { label: isZh ? "真品翡翠" : "Verified Mint", varName: "--hlg-mint-fill" },
  ];

  const iconItems = [
    { icon: Gem, name: "PRISM" },
    { icon: Sparkles, name: "FOIL" },
    { icon: ShieldCheck, name: "SEAL" },
    { icon: Layers, name: "FILM" },
    { icon: ScanLine, name: "SCAN" },
    { icon: Fingerprint, name: "HASH" },
    { icon: Eye, name: "OPTIC" },
    { icon: Award, name: "CERT" },
    { icon: Lock, name: "VAULT" },
    { icon: Compass, name: "ANGLE" },
    { icon: Sliders, name: "TUNE" },
    { icon: Check, name: "AA+" },
  ];

  const triggerVerify = () => {
    setLoadingDemo(true);
    window.setTimeout(() => setLoadingDemo(false), 1000);
  };

  return (
    <div className={`hlg-root ${hlgAngleClass(angle)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-5 px-4 py-6 sm:px-8 sm:py-8">
        <HlgPrismCard active shimmer={shimmerOn}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <HlgPrismMark className="h-10 w-10 shrink-0" />
              <div className="min-w-0">
                <div className="hlg-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--hlg-angle-text)] uppercase">
                  SPECTRA-200 // PRIMITIVES & INK-SHIELD LAB
                </div>
                <h1 className="hlg-display text-[22px] font-bold text-[var(--hlg-ink)] sm:text-[26px]">
                  {isZh ? "全息棱镜与薄膜虹彩原语实验室" : "Holographic Iridescent Primitives Lab"}
                </h1>
              </div>
            </div>
            <HlgAngleSwitcher angle={angle} onChange={setAngle} locale={locale} />
          </div>
        </HlgPrismCard>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <HlgPrismCard shimmer={shimmerOn}>
              <div className="hlg-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--hlg-ink-muted)] uppercase">
                {isZh
                  ? "01 · 黑曜石与珠光雪花石膏双极色阶"
                  : "01 · OBSIDIAN & PEARL ALABASTER SWATCHES"}
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {swatches.map((sw) => (
                  <div key={sw.varName} className="hlg-deck flex items-center gap-2.5 p-2">
                    <span
                      className="h-7 w-7 shrink-0 rounded-[6px] border border-[var(--hlg-border-strong)]"
                      style={{ backgroundColor: `var(${sw.varName})` }}
                    />
                    <div className="min-w-0">
                      <div className="truncate text-[12px] font-semibold text-[var(--hlg-ink)]">
                        {sw.label}
                      </div>
                      <div className="hlg-mono truncate text-[10px] text-[var(--hlg-ink-muted)]">
                        {sw.varName}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <HlgDispersionBar
                  peakNm={angle === "prism" ? 485 : 612}
                  filmThicknessNm={angle === "prism" ? 360 : 495}
                  incidenceDeg={angle === "prism" ? 45 : 135}
                  locale={locale}
                />
              </div>
            </HlgPrismCard>

            <HlgPrismCard active shimmer={shimmerOn}>
              <div className="hlg-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--hlg-ink-muted)] uppercase">
                {isZh
                  ? "02 · isolation: isolate 护墨层与七态控件"
                  : "02 · ISOLATION INK-SHIELD & 7-STATE CONTROLS"}
              </div>
              <div className="mt-3 space-y-4">
                <HlgTabs
                  value={tab}
                  onChange={setTab}
                  items={[
                    { id: "prism", label: isZh ? "棱镜边框" : "PRISM RIM" },
                    { id: "seal", label: isZh ? "光学印章" : "AUTH SEAL" },
                    { id: "shield", label: isZh ? "护墨隔离" : "INK SHIELD" },
                  ]}
                />

                <div className="flex flex-wrap items-center gap-2">
                  <HlgButton variant="primary" loading={loadingDemo} onClick={triggerVerify}>
                    {loadingDemo
                      ? isZh
                        ? "核验色散中..."
                        : "VERIFYING..."
                      : isZh
                        ? "核验全息印章"
                        : "VERIFY SEAL"}
                  </HlgButton>
                  <HlgButton variant="outline">{isZh ? "导出光谱" : "EXPORT SPECTRUM"}</HlgButton>
                  <HlgButton variant="danger">{isZh ? "隔离批次" : "QUARANTINE"}</HlgButton>
                  <HlgButton variant="outline" disabled>
                    {isZh ? "已封印" : "SEALED"}
                  </HlgButton>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  <HlgBadge tone="prism">485 NM</HlgBadge>
                  <HlgBadge tone="iris">430 NM</HlgBadge>
                  <HlgBadge tone="opal">620 NM</HlgBadge>
                  <HlgBadge tone="mint">{isZh ? "真品通过" : "VERIFIED"}</HlgBadge>
                  <HlgBadge tone="warn">{isZh ? "标定中" : "REFRACTING"}</HlgBadge>
                  <HlgBadge tone="danger">{isZh ? "已隔离" : "QUARANTINED"}</HlgBadge>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <HlgInput
                    id="hlg-prim-serial"
                    label={isZh ? "印章序列编号" : "OPTICAL SEAL SERIAL"}
                    value={serialCode}
                    onChange={(e) => setSerialCode(e.target.value)}
                    helper={
                      isZh
                        ? "清晰固态护墨层确保 WCAG AA >= 5.53:1"
                        : "Opaque ink plane guarantees >= 5.53:1 AA"
                    }
                  />
                  <HlgInput
                    id="hlg-prim-err"
                    label={isZh ? "校验失败示例" : "ERROR STATE SAMPLE"}
                    value="BAD-FOIL"
                    readOnly
                    error={
                      isZh
                        ? "格式不符：须以 SPC200- 开头"
                        : "Invalid format: requires SPC200- prefix"
                    }
                  />
                </div>

                <HlgToggle
                  label={
                    isZh
                      ? "底层薄膜虹彩微光（z-index: -1）"
                      : "Behind-Ink Foil Shimmer (z-index: -1)"
                  }
                  description={
                    isZh
                      ? "严格隔离在 isolation: isolate 底层且 <=5% 透明度，绝不干扰正文对比度。"
                      : "Strictly isolated at z-index: -1 under <=5% alpha so typography stays crystal clear."
                  }
                  checked={shimmerOn}
                  onChange={setShimmerOn}
                />
              </div>
            </HlgPrismCard>
          </div>

          <div className="min-w-0 space-y-5 lg:col-span-5">
            <HlgPrismCard active shimmer={shimmerOn}>
              <HlgAuthSeal
                serial={serialCode || "SPC-200-01"}
                peakNm={angle === "prism" ? 485 : 612}
                refractiveIndex={1.54}
                state="verified"
                locale={locale}
              />
            </HlgPrismCard>

            <HlgPrismCard>
              <div className="hlg-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--hlg-ink-muted)] uppercase">
                {isZh ? "03 · 1.5px 精密光学仪器图标阵" : "03 · 1.5PX OPTICAL METROLOGY ICONS"}
              </div>
              <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6">
                {iconItems.map((item) => (
                  <div
                    key={item.name}
                    className="hlg-deck flex flex-col items-center justify-center gap-1 py-2.5"
                  >
                    <HlgIcon icon={item.icon} size="md" className="text-[var(--hlg-angle-text)]" />
                    <span className="hlg-mono text-[9.5px] font-semibold text-[var(--hlg-ink-muted)]">
                      {item.name}
                    </span>
                  </div>
                ))}
              </div>
            </HlgPrismCard>
          </div>
        </div>
      </div>
    </div>
  );
}
