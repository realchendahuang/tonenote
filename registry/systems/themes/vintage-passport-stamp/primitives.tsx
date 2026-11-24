import {
  BookOpen,
  FileCheck2,
  Globe,
  Plane,
  ScanLine,
  ShieldCheck,
  Ship,
  Stamp,
} from "lucide-react";
import * as React from "react";

type PassportLocale = "zh" | "en";

export type PspStampShape =
  | "oval-entry"
  | "octagon-transit"
  | "rect-diplomatic"
  | "round-airmail"
  | "diamond-maritime"
  | "hex-customs";

export type PspStampTone = "teal" | "burgundy" | "cobalt" | "ochre";
export type PspIconSize = "xs" | "sm" | "md" | "lg";

const PSP_ICON_SPEC: Record<PspIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.65 },
  sm: { px: 16, stroke: 1.55 },
  md: { px: 18, stroke: 1.55 },
  lg: { px: 22, stroke: 1.45 },
};

/**
 * Clean-room Republic of Aurea (UTO-1962) diplomatic meridian & laurel crest.
 */
export function PspConsularSeal({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="4"
        fill="var(--psp-bg-elevated)"
        stroke="var(--psp-border-strong)"
        strokeWidth="1.3"
      />
      <circle
        cx="20"
        cy="20"
        r="13.5"
        fill="var(--psp-teal-soft)"
        stroke="var(--psp-teal)"
        strokeWidth="1.3"
      />
      <ellipse cx="20" cy="20" rx="6.5" ry="13.5" stroke="var(--psp-teal)" strokeWidth="1" />
      <line x1="6.5" y1="20" x2="33.5" y2="20" stroke="var(--psp-teal)" strokeWidth="1" />
      <line x1="9" y1="14" x2="31" y2="14" stroke="var(--psp-teal)" strokeWidth="0.8" />
      <line x1="9" y1="26" x2="31" y2="26" stroke="var(--psp-teal)" strokeWidth="0.8" />
      <circle cx="20" cy="20" r="2.4" fill="var(--psp-burgundy)" />
    </svg>
  );
}

/**
 * Crisp 1.55px security-engraving icon wrapper over lucide-react.
 */
export function PspIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: PspIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = PSP_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Pure-SVG interwoven guilloché security line ribbon.
 */
export function PspGuillocheBand({ className = "h-5 w-full" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 20"
      preserveAspectRatio="none"
      fill="none"
      className={`${className} block`}
      aria-hidden="true"
    >
      <path
        d="M0 10 Q15 2 30 10 T60 10 T90 10 T120 10 T150 10 T180 10 T210 10 T240 10 T270 10 T300 10 T330 10 T360 10"
        stroke="var(--psp-teal)"
        strokeWidth="1"
        opacity="0.45"
      />
      <path
        d="M0 10 Q15 18 30 10 T60 10 T90 10 T120 10 T150 10 T180 10 T210 10 T240 10 T270 10 T300 10 T330 10 T360 10"
        stroke="var(--psp-burgundy)"
        strokeWidth="0.9"
        opacity="0.38"
      />
      <line
        x1="0"
        y1="10"
        x2="360"
        y2="10"
        stroke="var(--psp-border-strong)"
        strokeWidth="0.6"
        strokeDasharray="3 3"
        opacity="0.5"
      />
    </svg>
  );
}

/**
 * Six clean-room pure-SVG mid-century rubber ink-pad passport stamps.
 */
export function PspVisaStamp({
  shape = "oval-entry",
  tone = "teal",
  port = "AUREA INTL",
  date = "18 APR 1962",
  code = "UTO · AIR",
  tilt = -4,
  className = "h-28 w-44",
}: {
  shape?: PspStampShape;
  tone?: PspStampTone;
  port?: string;
  date?: string;
  code?: string;
  tilt?: number;
  className?: string;
}) {
  const palette: Record<PspStampTone, { stroke: string; text: string; wash: string }> = {
    teal: {
      stroke: "var(--psp-teal)",
      text: "var(--psp-teal-text)",
      wash: "var(--psp-teal-soft)",
    },
    burgundy: {
      stroke: "var(--psp-burgundy)",
      text: "var(--psp-burgundy-text)",
      wash: "var(--psp-burgundy-soft)",
    },
    cobalt: {
      stroke: "var(--psp-cobalt)",
      text: "var(--psp-cobalt-text)",
      wash: "var(--psp-cobalt-soft)",
    },
    ochre: {
      stroke: "var(--psp-ochre)",
      text: "var(--psp-ochre-text)",
      wash: "var(--psp-ochre-soft)",
    },
  };
  const p = palette[tone];

  return (
    <svg
      viewBox="0 0 180 110"
      fill="none"
      className={`${className} shrink-0`}
      style={{ transform: `rotate(${tilt}deg)` }}
      role="img"
      aria-label={`Passport stamp ${port} ${date}`}
    >
      {shape === "oval-entry" && (
        <g>
          <ellipse
            cx="90"
            cy="55"
            rx="80"
            ry="44"
            fill={p.wash}
            stroke={p.stroke}
            strokeWidth="2.4"
          />
          <ellipse
            cx="90"
            cy="55"
            rx="72"
            ry="36"
            stroke={p.stroke}
            strokeWidth="1"
            strokeDasharray="3 2"
          />
        </g>
      )}

      {shape === "octagon-transit" && (
        <g>
          <polygon
            points="32,12 148,12 172,34 172,76 148,98 32,98 8,76 8,34"
            fill={p.wash}
            stroke={p.stroke}
            strokeWidth="2.4"
          />
          <polygon
            points="37,19 143,19 164,38 164,72 143,91 37,91 16,72 16,38"
            stroke={p.stroke}
            strokeWidth="1"
          />
        </g>
      )}

      {shape === "rect-diplomatic" && (
        <g>
          <rect
            x="10"
            y="14"
            width="160"
            height="82"
            rx="4"
            fill={p.wash}
            stroke={p.stroke}
            strokeWidth="2.4"
          />
          <rect
            x="17"
            y="21"
            width="146"
            height="68"
            rx="2"
            stroke={p.stroke}
            strokeWidth="1"
            strokeDasharray="4 2"
          />
        </g>
      )}

      {shape === "round-airmail" && (
        <g>
          <circle cx="90" cy="55" r="46" fill={p.wash} stroke={p.stroke} strokeWidth="2.4" />
          <circle cx="90" cy="55" r="39" stroke={p.stroke} strokeWidth="1" strokeDasharray="2 2" />
        </g>
      )}

      {shape === "diamond-maritime" && (
        <g>
          <polygon
            points="90,8 172,55 90,102 8,55"
            fill={p.wash}
            stroke={p.stroke}
            strokeWidth="2.4"
          />
          <polygon points="90,17 158,55 90,93 22,55" stroke={p.stroke} strokeWidth="1" />
        </g>
      )}

      {shape === "hex-customs" && (
        <g>
          <polygon
            points="44,12 136,12 170,55 136,98 44,98 10,55"
            fill={p.wash}
            stroke={p.stroke}
            strokeWidth="2.4"
          />
          <polygon
            points="49,19 131,19 160,55 131,91 49,91 20,55"
            stroke={p.stroke}
            strokeWidth="1"
          />
        </g>
      )}

      <text
        x="90"
        y="38"
        textAnchor="middle"
        fill={p.text}
        fontSize="9.5"
        fontWeight="700"
        letterSpacing="1.6"
        fontFamily="var(--psp-font-mono)"
      >
        {code}
      </text>
      <line x1="42" y1="45" x2="138" y2="45" stroke={p.stroke} strokeWidth="0.9" opacity="0.7" />
      <text
        x="90"
        y="61"
        textAnchor="middle"
        fill={p.text}
        fontSize="12.5"
        fontWeight="800"
        letterSpacing="1.2"
        fontFamily="var(--psp-font-mono)"
      >
        {date}
      </text>
      <line x1="42" y1="68" x2="138" y2="68" stroke={p.stroke} strokeWidth="0.9" opacity="0.7" />
      <text
        x="90"
        y="81"
        textAnchor="middle"
        fill={p.text}
        fontSize="8.5"
        fontWeight="700"
        letterSpacing="1.2"
        fontFamily="var(--psp-font-mono)"
      >
        {port}
      </text>
    </svg>
  );
}

function cleanMrzText(raw: string): string {
  return raw
    .toUpperCase()
    .replace(/[^A-Z0-9 ]/g, "")
    .trim()
    .replace(/\s+/g, "<");
}

/**
 * Authentic 2-line ICAO-style optical Machine-Readable Zone monospace band (P<UTOTONENOTE<<...).
 */
export function PspMrzBand({
  surname = "TONENOTE",
  givenName = "AUREA DESIGN",
  passportNo = "TN1891962",
  country = "UTO",
  className = "",
}: {
  surname?: string;
  givenName?: string;
  passportNo?: string;
  country?: string;
  className?: string;
}) {
  const line1Raw = `P<${country.slice(0, 3).toUpperCase()}${cleanMrzText(surname) || "TONENOTE"}<<${cleanMrzText(givenName) || "PASSPORT"}`;
  const line1 = line1Raw.slice(0, 44).padEnd(44, "<");
  const docClean = cleanMrzText(passportNo).replace(/</g, "").slice(0, 9).padEnd(9, "<");
  const line2 = `${docClean}8${country.slice(0, 3).toUpperCase()}6204185M3112317<<<<<<<<<<<<<<04`;

  return (
    <div
      className={`psp-mrz-strip overflow-x-auto px-4 py-3 text-[11px] leading-relaxed font-semibold text-[var(--psp-ink)] sm:text-xs ${className}`}
    >
      <div className="whitespace-nowrap">{line1}</div>
      <div className="whitespace-nowrap text-[var(--psp-ink-secondary)]">{line2}</div>
    </div>
  );
}

/**
 * Signature mid-century diplomatic visa booklet page frame.
 */
export function PspBookletFrame({
  pageNo,
  code,
  title,
  perforated = false,
  guilloche = true,
  children,
  className = "",
}: {
  pageNo: string;
  code?: string;
  title?: string;
  perforated?: boolean;
  guilloche?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`psp-booklet min-w-0 overflow-hidden ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--psp-border)] bg-[var(--psp-bg-surface)] px-4 py-2.5 sm:px-5">
        <span className="psp-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--psp-teal-text)] uppercase">
          {pageNo}
        </span>
        {code && (
          <span className="psp-mono text-[10px] font-semibold tracking-[0.12em] text-[var(--psp-burgundy-text)] uppercase">
            {code}
          </span>
        )}
      </div>
      {guilloche && <PspGuillocheBand className="h-4 w-full border-b border-[var(--psp-border)]" />}
      <div className="p-4 sm:p-6">
        <div className={perforated ? "psp-perforated p-4 sm:p-5" : ""}>
          {title && (
            <h2 className="psp-serif mb-3 text-xl leading-[1.2] font-bold text-[var(--psp-ink)] sm:text-2xl">
              {title}
            </h2>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}

export type PspButtonVariant = "teal" | "burgundy" | "cobalt" | "ochre" | "ink" | "paper";

export interface PspButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: PspButtonVariant;
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export function PspButton({
  variant = "teal",
  size = "md",
  loading = false,
  disabled = false,
  type = "button",
  className = "",
  children,
  ...rest
}: PspButtonProps) {
  const [hovered, setHovered] = React.useState(false);

  const sizeClass =
    size === "sm"
      ? "min-h-[34px] px-3 py-1.5 text-xs gap-1.5"
      : size === "lg"
        ? "min-h-[44px] px-5 py-2.5 text-sm gap-2"
        : "min-h-[38px] px-4 py-2 text-xs sm:text-sm gap-2";

  const palette: Record<
    PspButtonVariant,
    { bg: string; hoverBg: string; fg: string; border: string }
  > = {
    teal: {
      bg: "var(--psp-teal)",
      hoverBg: "var(--psp-teal-hover)",
      fg: "var(--psp-on-teal)",
      border: "var(--psp-teal)",
    },
    burgundy: {
      bg: "var(--psp-burgundy)",
      hoverBg: "var(--psp-burgundy-hover)",
      fg: "var(--psp-on-burgundy)",
      border: "var(--psp-burgundy)",
    },
    cobalt: {
      bg: "var(--psp-cobalt)",
      hoverBg: "var(--psp-cobalt-hover)",
      fg: "var(--psp-on-cobalt)",
      border: "var(--psp-cobalt)",
    },
    ochre: {
      bg: "var(--psp-ochre)",
      hoverBg: "var(--psp-ochre-hover)",
      fg: "var(--psp-on-ochre)",
      border: "var(--psp-ochre)",
    },
    ink: {
      bg: "var(--psp-ink)",
      hoverBg: "var(--psp-ink-secondary)",
      fg: "var(--psp-on-ink)",
      border: "var(--psp-ink)",
    },
    paper: {
      bg: "var(--psp-bg-elevated)",
      hoverBg: "var(--psp-bg-surface)",
      fg: "var(--psp-ink)",
      border: "var(--psp-border-strong)",
    },
  };

  const p = palette[variant];
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        backgroundColor: hovered && !isDisabled ? p.hoverBg : p.bg,
        color: p.fg,
        borderColor: p.border,
        borderRadius: "var(--psp-radius-control)",
      }}
      className={`psp-transition inline-flex cursor-pointer items-center justify-center border font-semibold tracking-[0.02em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--psp-teal)] active:translate-y-[1px] disabled:cursor-not-allowed disabled:opacity-45 ${sizeClass} ${className}`}
      {...rest}
    >
      {loading && (
        <span
          className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"
          aria-hidden="true"
        />
      )}
      {children}
    </button>
  );
}

export interface PspInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  prefix?: string;
  error?: string;
  hint?: string;
}

export function PspInput({
  label,
  prefix,
  error,
  hint,
  id,
  className = "",
  ...rest
}: PspInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errId = `${inputId}-err`;

  return (
    <div className={`min-w-0 space-y-1.5 ${className}`}>
      <label
        htmlFor={inputId}
        className="psp-mono block text-[11px] font-semibold tracking-[0.1em] text-[var(--psp-ink-secondary)] uppercase"
      >
        {label}
      </label>
      <div
        className="psp-transition flex items-center border bg-[var(--psp-bg-elevated)]"
        style={{
          borderColor: error ? "var(--psp-burgundy)" : "var(--psp-border-strong)",
          borderRadius: "var(--psp-radius-control)",
          boxShadow: "var(--psp-shadow-recess)",
        }}
      >
        {prefix && (
          <span className="psp-mono shrink-0 border-r border-[var(--psp-border)] bg-[var(--psp-bg-surface)] px-2.5 py-2 text-xs font-semibold text-[var(--psp-ink-muted)]">
            {prefix}
          </span>
        )}
        <input
          id={inputId}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error ? errId : undefined}
          className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-[var(--psp-ink)] placeholder:text-[var(--psp-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--psp-teal)] disabled:cursor-not-allowed disabled:opacity-45"
          {...rest}
        />
      </div>
      {error ? (
        <p id={errId} role="alert" className="text-xs font-medium text-[var(--psp-burgundy-text)]">
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-[var(--psp-ink-muted)]">{hint}</p>
      ) : null}
    </div>
  );
}

export type PspBadgeTone = "teal" | "burgundy" | "cobalt" | "ochre" | "ink" | "paper";

export function PspBadge({
  tone = "teal",
  children,
  className = "",
}: {
  tone?: PspBadgeTone;
  children: React.ReactNode;
  className?: string;
}) {
  const styles: Record<PspBadgeTone, { bg: string; fg: string; border: string }> = {
    teal: {
      bg: "var(--psp-teal-soft)",
      fg: "var(--psp-teal-text)",
      border: "var(--psp-teal)",
    },
    burgundy: {
      bg: "var(--psp-burgundy-soft)",
      fg: "var(--psp-burgundy-text)",
      border: "var(--psp-burgundy)",
    },
    cobalt: {
      bg: "var(--psp-cobalt-soft)",
      fg: "var(--psp-cobalt-text)",
      border: "var(--psp-cobalt)",
    },
    ochre: {
      bg: "var(--psp-ochre-soft)",
      fg: "var(--psp-ochre-text)",
      border: "var(--psp-ochre)",
    },
    ink: {
      bg: "var(--psp-ink)",
      fg: "var(--psp-on-ink)",
      border: "var(--psp-ink)",
    },
    paper: {
      bg: "var(--psp-bg-surface)",
      fg: "var(--psp-ink-secondary)",
      border: "var(--psp-border-strong)",
    },
  };

  const s = styles[tone];
  return (
    <span
      style={{
        backgroundColor: s.bg,
        color: s.fg,
        borderColor: s.border,
        borderRadius: "var(--psp-radius-control)",
      }}
      className={`psp-mono inline-flex items-center border px-2 py-0.5 text-[10px] font-semibold tracking-[0.1em] uppercase ${className}`}
    >
      {children}
    </span>
  );
}

export function PspTabs({
  tabs,
  value,
  onChange,
  className = "",
}: {
  tabs: Array<{ id: string; label: string }>;
  value: string;
  onChange: (id: string) => void;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      className={`flex flex-wrap gap-1 border border-[var(--psp-border)] bg-[var(--psp-bg-surface)] p-1 ${className}`}
      style={{ borderRadius: "var(--psp-radius-control)" }}
    >
      {tabs.map((tab) => {
        const active = tab.id === value;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            style={{
              backgroundColor: active ? "var(--psp-bg-elevated)" : "transparent",
              color: active ? "var(--psp-ink)" : "var(--psp-ink-muted)",
              borderBottomColor: active ? "var(--psp-teal)" : "transparent",
              borderRadius: "var(--psp-radius-control)",
            }}
            className="psp-transition psp-mono min-h-[34px] cursor-pointer border-b-2 px-3 py-1.5 text-xs font-semibold tracking-[0.06em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--psp-teal)]"
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

export function PspSwitch({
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
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <div className="text-sm font-semibold text-[var(--psp-ink)]">{label}</div>
        {description && <p className="mt-0.5 text-xs text-[var(--psp-ink-muted)]">{description}</p>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--psp-teal)" : "var(--psp-bg-recess)",
          borderColor: checked ? "var(--psp-teal)" : "var(--psp-border-strong)",
          borderRadius: "var(--psp-radius-control)",
        }}
        className="psp-transition relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--psp-teal)] disabled:cursor-not-allowed disabled:opacity-45"
      >
        <span
          className="psp-transition block h-4 w-4 border"
          style={{
            backgroundColor: checked ? "var(--psp-on-teal)" : "var(--psp-bg-elevated)",
            borderColor: "var(--psp-border-strong)",
            borderRadius: "var(--psp-radius-control)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
          }}
        />
      </button>
    </div>
  );
}

export function PspLoader({ label }: { label: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="psp-recess space-y-2 border border-[var(--psp-border-strong)] p-3"
      style={{ borderRadius: "var(--psp-radius-control)" }}
    >
      <div className="psp-mono flex items-center justify-between text-[11px] font-semibold tracking-[0.1em] text-[var(--psp-ink-secondary)] uppercase">
        <span>{label}</span>
        <span className="text-[var(--psp-teal-text)]">MRZ OPTICAL</span>
      </div>
      <div className="h-2 w-full overflow-hidden border border-[var(--psp-border-strong)] bg-[var(--psp-bg-surface)]">
        <div className="psp-mrz-scan h-full w-2/5 bg-[var(--psp-teal)]" />
      </div>
    </div>
  );
}

export default function VintagePassportPrimitivesLab({
  locale = "zh",
}: {
  locale?: PassportLocale;
}) {
  const isZh = locale === "zh";
  const [stampTone, setStampTone] = React.useState<PspStampTone>("teal");
  const [perforated, setPerforated] = React.useState(true);
  const [guilloche, setGuilloche] = React.useState(true);
  const [passportNo, setPassportNo] = React.useState("UTO-1962-884");
  const [scanning, setScanning] = React.useState(false);

  const surfaceTiers = [
    { token: "--psp-bg", zh: "防伪棉纸签证页", en: "Security Visa Paper" },
    { token: "--psp-bg-surface", zh: "扭索环衬栏带", en: "Guilloché Endsheet" },
    { token: "--psp-bg-elevated", zh: "活页签证卡面", en: "Elevated Visa Sheet" },
    { token: "--psp-bg-mrz", zh: "MRZ 光学机读带", en: "MRZ Optical Reading Strip" },
    { token: "--psp-bg-recess", zh: "印泥与齿孔凹槽", en: "Recessed Stamp Well" },
  ];

  const triggerScan = () => {
    setScanning(true);
    window.setTimeout(() => setScanning(false), 1200);
  };

  return (
    <div className="psp-root psp-guilloche-bg min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header className="psp-booklet flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <PspConsularSeal className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="psp-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--psp-teal-text)] uppercase">
                REPUBLIC OF AUREA · TN-THEME-089
              </div>
              <h1 className="psp-serif text-xl font-bold text-[var(--psp-ink)] sm:text-2xl">
                {isZh ? "护照签证原语实验室" : "Vintage Passport Stamp Primitives Lab"}
              </h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <PspBadge tone="teal">VISA TEAL</PspBadge>
            <PspBadge tone="burgundy">DIPLOMATIC</PspBadge>
            <PspBadge tone="cobalt">ICAO MRZ</PspBadge>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <PspBookletFrame
            pageNo="PAGE 01 · SECURITY PAPER"
            code="5 SURFACE TIERS"
            guilloche={guilloche}
            title={isZh ? "防伪棉纸与紫光查验台阶梯" : "Security Paper & UV Desk Ladder"}
            className="lg:col-span-5"
          >
            <div className="space-y-2.5">
              {surfaceTiers.map((tier) => (
                <div
                  key={tier.token}
                  className="flex items-center justify-between gap-3 border border-[var(--psp-border-strong)] p-3"
                  style={{
                    backgroundColor: `var(${tier.token})`,
                    borderRadius: "var(--psp-radius-control)",
                  }}
                >
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[var(--psp-ink)]">
                      {isZh ? tier.zh : tier.en}
                    </div>
                    <div className="psp-mono text-[11px] text-[var(--psp-ink-muted)]">
                      {tier.token}
                    </div>
                  </div>
                  <PspBadge tone="paper">AA+</PspBadge>
                </div>
              ))}
            </div>
          </PspBookletFrame>

          <PspBookletFrame
            pageNo="PAGE 02 · INK-PAD STAMPS & MRZ"
            code="UTO · 1962"
            perforated={perforated}
            guilloche={guilloche}
            title={isZh ? "几何口岸签证戳与机读码带" : "Geometric Visa Stamps & MRZ Strip"}
            className="lg:col-span-7"
          >
            <div className="mb-4">
              <PspTabs
                value={stampTone}
                onChange={(v) => setStampTone(v as PspStampTone)}
                tabs={[
                  { id: "teal", label: isZh ? "印泥青" : "TEAL" },
                  { id: "burgundy", label: isZh ? "外交酒红" : "BURGUNDY" },
                  { id: "cobalt", label: isZh ? "口岸靛蓝" : "COBALT" },
                  { id: "ochre", label: isZh ? "烫金赭石" : "OCHRE" },
                ]}
              />
            </div>

            <div className="flex flex-wrap items-center justify-around gap-4 py-2">
              <PspVisaStamp
                shape="oval-entry"
                tone={stampTone}
                port="AUREA INTL"
                date="18 APR 1962"
                code="ADMITTED · AIR"
                tilt={-6}
                className="psp-stamp-press h-28 w-44"
              />
              <PspVisaStamp
                shape="octagon-transit"
                tone={stampTone === "teal" ? "burgundy" : "teal"}
                port="ZURICH RAIL"
                date="24 MAY 1962"
                code="TRANSIT · UTO"
                tilt={5}
                className="psp-stamp-press h-28 w-44"
              />
            </div>

            <div className="mt-4 overflow-hidden border border-[var(--psp-border-strong)]">
              <PspMrzBand surname="TONENOTE" givenName="DESIGN SYSTEM" passportNo="TN1891962" />
            </div>
          </PspBookletFrame>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <PspBookletFrame
            pageNo="PAGE 03 · CONSULAR CONTROLS"
            code="7 STATES"
            guilloche={guilloche}
            title={isZh ? "护照控件七态与校验矩阵" : "Seven-State Controls & Validation"}
            className="lg:col-span-7"
          >
            <div className="flex flex-wrap gap-2">
              <PspButton variant="teal" loading={scanning} onClick={triggerScan}>
                <PspIcon icon={ScanLine} size="xs" />
                <span>{isZh ? "扫描 MRZ 机读带" : "Scan MRZ Band"}</span>
              </PspButton>
              <PspButton variant="burgundy">
                <PspIcon icon={Stamp} size="xs" />
                <span>{isZh ? "加盖外交签注" : "Strike Diplomatic Seal"}</span>
              </PspButton>
              <PspButton variant="cobalt">{isZh ? "海港通关" : "Maritime Port"}</PspButton>
              <PspButton variant="ochre">{isZh ? "领事金印" : "Foil Seal"}</PspButton>
              <PspButton variant="ink">{isZh ? "铅印登记" : "Register Folio"}</PspButton>
              <PspButton variant="paper" disabled>
                {isZh ? "已注销页" : "Voided Page"}
              </PspButton>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <PspInput
                label={isZh ? "护照编号实时校验" : "Passport Folio Number"}
                prefix="P<"
                value={passportNo}
                onChange={(e) => setPassportNo(e.target.value)}
                error={
                  passportNo.trim().length < 6
                    ? isZh
                      ? "请输入至少 6 位有效护照号（如 UTO-1962-884）。"
                      : "Enter at least 6 characters (e.g. UTO-1962-884)."
                    : undefined
                }
                hint={
                  isZh ? "删减编号以测试酒红实时告警。" : "Shorten code to test burgundy alert."
                }
              />
              <div className="space-y-3 border border-[var(--psp-border)] bg-[var(--psp-bg-surface)] p-3.5">
                <PspSwitch
                  checked={perforated}
                  onChange={setPerforated}
                  label={isZh ? "齿孔签证边框" : "Perforated Stamp Border"}
                  description={isZh ? "在签证内页显示虚线邮票齿孔" : "Show dashed perforation ring"}
                />
                <PspSwitch
                  checked={guilloche}
                  onChange={setGuilloche}
                  label={isZh ? "扭索防伪波纹带" : "Guilloché Security Ribbon"}
                  description={isZh ? "开启页眉双色安全防伪曲线" : "Show dual-tone guilloché wave"}
                />
              </div>
            </div>

            <div className="mt-4">
              <PspLoader
                label={isZh ? "正在光学核验 MRZ 校验位…" : "Optically verifying MRZ check digits…"}
              />
            </div>
          </PspBookletFrame>

          <PspBookletFrame
            pageNo="PAGE 04 · BORDER SYMBOLS"
            code="1.55PX STROKE"
            guilloche={guilloche}
            title={isZh ? "1.55px 领事雕版图标与印泥徽章" : "1.55px Consular Icons & Ink Stamps"}
            className="lg:col-span-5"
          >
            <div className="grid grid-cols-4 gap-2">
              {[
                { icon: Stamp, name: "STAMP" },
                { icon: Globe, name: "CONSUL" },
                { icon: Plane, name: "AIRMAIL" },
                { icon: Ship, name: "PORT" },
                { icon: ScanLine, name: "MRZ" },
                { icon: ShieldCheck, name: "VERIFY" },
                { icon: BookOpen, name: "FOLIO" },
                { icon: FileCheck2, name: "VISA" },
              ].map((entry) => (
                <div
                  key={entry.name}
                  className="psp-recess flex flex-col items-center gap-1.5 border border-[var(--psp-border)] p-2.5 text-center"
                >
                  <PspIcon icon={entry.icon} size="md" className="text-[var(--psp-teal-text)]" />
                  <span className="psp-mono text-[9px] font-semibold text-[var(--psp-ink-muted)]">
                    {entry.name}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <PspBadge tone="teal">VISA TEAL</PspBadge>
              <PspBadge tone="burgundy">BURGUNDY</PspBadge>
              <PspBadge tone="cobalt">CUSTOMS</PspBadge>
              <PspBadge tone="ochre">FOIL SEAL</PspBadge>
              <PspBadge tone="ink">MRZ BAND</PspBadge>
              <PspBadge tone="paper">SECURITY RAG</PspBadge>
            </div>
          </PspBookletFrame>
        </div>
      </div>
    </div>
  );
}
