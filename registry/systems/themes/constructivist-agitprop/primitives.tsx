import {
  ArrowRight,
  BookOpen,
  Compass,
  Film,
  Layers,
  Megaphone,
  Play,
  Printer,
  RotateCcw,
  SlidersHorizontal,
  Triangle,
} from "lucide-react";
import * as React from "react";

type ConstructivistLocale = "zh" | "en";

export type CnvPlateId =
  | "red-wedge"
  | "megaphone-beam"
  | "diagonal-press"
  | "photomontage-frame"
  | "kiosk-tower"
  | "gear-axis";
export type CnvIconSize = "xs" | "sm" | "md" | "lg";

const CNV_ICON_SPEC: Record<CnvIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 2.3 },
  sm: { px: 16, stroke: 2.2 },
  md: { px: 18, stroke: 2.2 },
  lg: { px: 22, stroke: 2.1 },
};

/**
 * Clean-room Red Wedge Press 24 geometric emblem.
 * Zero historical political emblems or trademarks.
 */
export function CnvWedgeMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect
        x="1.5"
        y="1.5"
        width="37"
        height="37"
        fill="var(--cnv-bg-elevated)"
        stroke="var(--cnv-rule)"
        strokeWidth="3"
      />
      <circle cx="26" cy="24" r="9.5" fill="var(--cnv-ink)" />
      <circle cx="26" cy="24" r="4" fill="var(--cnv-bg-elevated)" />
      <polygon points="4,35 24,8 30,17" fill="var(--cnv-red)" />
      <line x1="6" y1="8" x2="18" y2="20" stroke="var(--cnv-rule)" strokeWidth="2.5" />
    </svg>
  );
}

/**
 * Calibrated 2.2px stencil-poster icon wrapper over lucide-react.
 */
export function CnvIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: CnvIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = CNV_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Six clean-room Constructivist SVG poster plates built strictly from wedges, beams, circles, and bars.
 */
export function CnvAgitPlate({
  plate = "red-wedge",
  angle = -28,
  className = "h-40 w-full",
}: {
  plate?: CnvPlateId;
  angle?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 260 150"
      fill="none"
      className={className}
      role="img"
      aria-label={`Constructivist broadsheet plate ${plate}`}
    >
      <rect
        x="2"
        y="2"
        width="256"
        height="146"
        fill="var(--cnv-bg-elevated)"
        stroke="var(--cnv-rule)"
        strokeWidth="3"
      />
      {plate === "red-wedge" && (
        <g transform={`rotate(${angle + 28} 130 75)`}>
          <circle cx="178" cy="78" r="46" fill="var(--cnv-ink)" />
          <circle cx="178" cy="78" r="22" fill="var(--cnv-bg-elevated)" />
          <polygon points="18,128 164,34 190,74" fill="var(--cnv-red)" />
          <rect x="24" y="22" width="76" height="10" fill="var(--cnv-ink)" />
          <rect x="24" y="38" width="48" height="6" fill="var(--cnv-ochre)" />
          <line x1="28" y1="136" x2="238" y2="18" stroke="var(--cnv-rule)" strokeWidth="2.5" />
        </g>
      )}
      {plate === "megaphone-beam" && (
        <>
          <polygon points="22,82 112,30 112,126" fill="var(--cnv-ink)" />
          <polygon points="116,26 244,12 244,138 116,124" fill="var(--cnv-red)" />
          <polygon points="124,52 236,36 236,70 124,78" fill="var(--cnv-bg-elevated)" />
          <polygon points="124,90 236,84 236,112 124,108" fill="var(--cnv-ochre)" />
          <circle
            cx="38"
            cy="82"
            r="14"
            fill="var(--cnv-ochre)"
            stroke="var(--cnv-rule)"
            strokeWidth="3"
          />
        </>
      )}
      {plate === "diagonal-press" && (
        <>
          <polygon points="4,4 146,4 88,146 4,146" fill="var(--cnv-ink)" />
          <polygon points="104,146 164,4 216,4 156,146" fill="var(--cnv-red)" />
          <rect x="24" y="24" width="66" height="14" fill="var(--cnv-bg-elevated)" />
          <rect x="24" y="46" width="44" height="10" fill="var(--cnv-ochre)" />
          <circle cx="218" cy="108" r="24" fill="var(--cnv-ink)" />
          <circle cx="218" cy="108" r="10" fill="var(--cnv-ochre)" />
        </>
      )}
      {plate === "photomontage-frame" && (
        <>
          <rect x="18" y="18" width="112" height="114" fill="var(--cnv-ink)" />
          <rect x="30" y="30" width="88" height="58" fill="var(--cnv-bg-surface)" />
          <polygon points="30,88 74,42 118,88" fill="var(--cnv-red)" />
          <circle cx="94" cy="48" r="12" fill="var(--cnv-ochre)" />
          <polygon points="140,22 242,46 226,132 132,112" fill="var(--cnv-red)" />
          <rect x="150" y="54" width="66" height="12" fill="var(--cnv-bg-elevated)" />
          <rect x="150" y="74" width="48" height="10" fill="var(--cnv-ink)" />
        </>
      )}
      {plate === "kiosk-tower" && (
        <>
          <line x1="78" y1="138" x2="128" y2="14" stroke="var(--cnv-rule)" strokeWidth="6" />
          <line x1="178" y1="138" x2="128" y2="14" stroke="var(--cnv-rule)" strokeWidth="6" />
          <rect
            x="64"
            y="64"
            width="132"
            height="24"
            fill="var(--cnv-red)"
            stroke="var(--cnv-rule)"
            strokeWidth="3"
          />
          <polygon
            points="128,14 218,34 128,50"
            fill="var(--cnv-ochre)"
            stroke="var(--cnv-rule)"
            strokeWidth="2.5"
          />
          <rect x="40" y="114" width="180" height="22" fill="var(--cnv-ink)" />
          <rect x="52" y="121" width="64" height="8" fill="var(--cnv-bg-elevated)" />
        </>
      )}
      {plate === "gear-axis" && (
        <>
          <circle
            cx="94"
            cy="76"
            r="46"
            stroke="var(--cnv-rule)"
            strokeWidth="8"
            strokeDasharray="14 8"
          />
          <circle cx="94" cy="76" r="22" fill="var(--cnv-red)" />
          <polygon points="94,76 238,24 238,54" fill="var(--cnv-ink)" />
          <polygon points="94,76 238,94 238,124" fill="var(--cnv-ochre)" />
          <circle cx="94" cy="76" r="8" fill="var(--cnv-bg-elevated)" />
        </>
      )}
    </svg>
  );
}

/**
 * Framed letterpress broadsheet container with optional diagonal band header & offset shadow.
 */
export function CnvBroadsheetPanel({
  code,
  title,
  ribbon,
  shadow = "press",
  striped = false,
  className = "",
  children,
}: {
  code?: string;
  title?: string;
  ribbon?: string;
  shadow?: "press" | "red" | "none";
  striped?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const shadowVal =
    shadow === "press"
      ? "var(--cnv-shadow-press)"
      : shadow === "red"
        ? "var(--cnv-shadow-red)"
        : undefined;

  return (
    <div
      style={{
        backgroundColor: "var(--cnv-bg-elevated)",
        borderColor: "var(--cnv-rule)",
        borderWidth: "var(--cnv-rule-width)",
        borderRadius: "var(--cnv-radius-cut)",
        boxShadow: shadowVal,
      }}
      className={`min-w-0 border-solid ${className}`}
    >
      {striped && (
        <div
          style={{ borderBottomColor: "var(--cnv-rule)" }}
          className="cnv-diagonal-band h-3 w-full border-b-2"
          aria-hidden="true"
        />
      )}
      {(title || code || ribbon) && (
        <div
          style={{
            borderBottomColor: "var(--cnv-rule)",
            borderBottomWidth: "var(--cnv-rule-width)",
            backgroundColor: "var(--cnv-bg-surface)",
          }}
          className="flex flex-wrap items-center justify-between gap-2 border-b-solid px-4 py-2.5"
        >
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            {title && (
              <h3 className="cnv-condensed text-base font-extrabold tracking-[0.05em] uppercase text-[var(--cnv-ink)]">
                {title}
              </h3>
            )}
            {ribbon && (
              <span
                style={{
                  backgroundColor: "var(--cnv-red-fill)",
                  color: "var(--cnv-on-red)",
                }}
                className="cnv-mono px-2 py-0.5 text-[10px] font-bold tracking-[0.12em] uppercase"
              >
                {ribbon}
              </span>
            )}
          </div>
          {code && (
            <span className="cnv-mono text-[11px] font-bold tracking-[0.12em] uppercase text-[var(--cnv-ink-muted)]">
              {code}
            </span>
          )}
        </div>
      )}
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}

export type CnvButtonVariant = "red" | "ink" | "ochre" | "surface" | "wedge";
export type CnvButtonSize = "sm" | "md" | "lg";

const CNV_BUTTON_MAP: Record<CnvButtonVariant, { bg: string; fg: string; wedge?: boolean }> = {
  red: { bg: "var(--cnv-red-fill)", fg: "var(--cnv-on-red)" },
  ink: { bg: "var(--cnv-ink)", fg: "var(--cnv-on-ink)" },
  ochre: { bg: "var(--cnv-ochre-fill)", fg: "var(--cnv-on-ochre)" },
  surface: { bg: "var(--cnv-bg-surface)", fg: "var(--cnv-ink)" },
  wedge: { bg: "var(--cnv-red-fill)", fg: "var(--cnv-on-red)", wedge: true },
};

const CNV_BUTTON_SIZE: Record<CnvButtonSize, string> = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-4 py-2.5 text-xs sm:text-sm",
  lg: "px-5 py-3 text-sm",
};

/**
 * Constructivist press-strike button with optional directional wedge clip-path.
 */
export function CnvButton({
  variant = "red",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  children,
  style,
  type = "button",
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: CnvButtonVariant;
  size?: CnvButtonSize;
  loading?: boolean;
}) {
  const cfg = CNV_BUTTON_MAP[variant];
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        backgroundColor: cfg.bg,
        color: cfg.fg,
        borderColor: "var(--cnv-rule)",
        borderWidth: cfg.wedge ? "0px" : "var(--cnv-rule-width)",
        borderRadius: "var(--cnv-radius-cut)",
        boxShadow: !cfg.wedge && !isDisabled ? "var(--cnv-shadow-press)" : undefined,
        ...style,
      }}
      className={`cnv-condensed cnv-transition inline-flex cursor-pointer items-center justify-center gap-2 border-solid font-extrabold tracking-[0.08em] uppercase active:translate-x-[3px] active:translate-y-[3px] active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cnv-red)] disabled:cursor-not-allowed disabled:opacity-45 ${cfg.wedge ? "cnv-wedge-right pr-7" : ""} ${CNV_BUTTON_SIZE[size]} ${className}`}
      {...rest}
    >
      {loading && <CnvLoader size="xs" inline />}
      <span>{children}</span>
    </button>
  );
}

/**
 * Heavy-ruled letterpress input field with accessible vermilion error alert.
 */
export function CnvInput({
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
          className="cnv-mono block text-[11px] font-bold tracking-[0.12em] uppercase text-[var(--cnv-ink)]"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? errId : undefined}
        style={{
          backgroundColor: "var(--cnv-bg-elevated)",
          color: "var(--cnv-ink)",
          borderColor: error ? "var(--cnv-red)" : "var(--cnv-rule)",
          borderWidth: "var(--cnv-rule-width)",
          borderRadius: "var(--cnv-radius-cut)",
        }}
        className="cnv-transition block w-full border-solid px-3.5 py-2.5 text-sm placeholder:text-[var(--cnv-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cnv-red)] disabled:cursor-not-allowed disabled:opacity-45"
        {...rest}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          className="cnv-mono flex items-center gap-1.5 text-xs font-bold text-[var(--cnv-red-text)]"
        >
          <span
            style={{ backgroundColor: "var(--cnv-red-fill)", color: "var(--cnv-on-red)" }}
            className="inline-block px-1 text-[10px]"
            aria-hidden="true"
          >
            !
          </span>
          <span>{error}</span>
        </p>
      ) : (
        hint && <p className="text-xs text-[var(--cnv-ink-muted)]">{hint}</p>
      )}
    </div>
  );
}

/**
 * Duotone letterpress stamp badge with optional directional wedge pointer.
 */
export function CnvBadge({
  tone = "ink",
  wedge = false,
  children,
  className = "",
}: {
  tone?: "ink" | "red" | "ochre" | "paper";
  wedge?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const styles = {
    ink: { bg: "var(--cnv-ink)", fg: "var(--cnv-on-ink)" },
    red: { bg: "var(--cnv-red-fill)", fg: "var(--cnv-on-red)" },
    ochre: { bg: "var(--cnv-ochre-fill)", fg: "var(--cnv-on-ochre)" },
    paper: { bg: "var(--cnv-bg-surface)", fg: "var(--cnv-ink)" },
  }[tone];

  return (
    <span
      style={{
        backgroundColor: styles.bg,
        color: styles.fg,
        borderColor: "var(--cnv-rule)",
        borderRadius: "var(--cnv-radius-cut)",
      }}
      className={`cnv-mono inline-flex items-center gap-1.5 border-2 px-2.5 py-0.5 text-[10px] font-bold tracking-[0.12em] uppercase ${wedge ? "cnv-wedge-right border-0 pr-5" : ""} ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Angled -18deg vermilion press-roller sweep loader.
 */
export function CnvLoader({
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
        className="relative inline-block h-3 w-7 overflow-hidden border-2 align-middle"
        aria-hidden="true"
      >
        <span
          style={{ backgroundColor: "currentColor" }}
          className="cnv-press-sweep absolute inset-y-0 left-0 w-3"
        />
      </span>
    );
  }

  return (
    <div className="min-w-0 space-y-2" role="status" aria-live="polite">
      <div
        style={{
          borderColor: "var(--cnv-rule)",
          borderWidth: "var(--cnv-rule-width)",
          backgroundColor: "var(--cnv-bg-surface)",
        }}
        className={`relative w-full overflow-hidden border-solid ${size === "xs" ? "h-3" : "h-4"}`}
      >
        <div
          style={{ backgroundColor: "var(--cnv-red-fill)" }}
          className="cnv-press-sweep absolute inset-y-0 left-0 w-1/3"
        />
      </div>
      {label && (
        <div className="cnv-mono text-[11px] font-bold tracking-[0.12em] uppercase text-[var(--cnv-ink-muted)]">
          {label}
        </div>
      )}
    </div>
  );
}

/**
 * Heavy-ruled Constructivist tab selector.
 */
export function CnvTabs<T extends string>({
  items,
  value,
  onChange,
  accent = "red",
}: {
  items: { value: T; label: string; code?: string }[];
  value: T;
  onChange: (next: T) => void;
  accent?: "red" | "ink";
}) {
  return (
    <div
      role="tablist"
      style={{
        borderColor: "var(--cnv-rule)",
        borderWidth: "var(--cnv-rule-width)",
        backgroundColor: "var(--cnv-rule)",
      }}
      className="inline-flex max-w-full flex-wrap gap-[3px] border-solid"
    >
      {items.map((item) => {
        const active = item.value === value;
        const activeBg = accent === "red" ? "var(--cnv-red-fill)" : "var(--cnv-ink)";
        const activeFg = accent === "red" ? "var(--cnv-on-red)" : "var(--cnv-on-ink)";
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.value)}
            style={{
              backgroundColor: active ? activeBg : "var(--cnv-bg-elevated)",
              color: active ? activeFg : "var(--cnv-ink)",
            }}
            className="cnv-condensed cnv-transition cursor-pointer px-3.5 py-2 text-xs font-extrabold tracking-[0.08em] uppercase focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--cnv-red)] sm:text-sm"
          >
            {item.code ? `${item.code} // ${item.label}` : item.label}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Industrial mechanical toggle latch.
 */
export function CnvSwitch({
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
        <div className="text-sm font-bold text-[var(--cnv-ink)]">{label}</div>
        {description && (
          <div className="mt-0.5 text-xs text-[var(--cnv-ink-muted)]">{description}</div>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--cnv-red-fill)" : "var(--cnv-bg-press)",
          borderColor: "var(--cnv-rule)",
          borderWidth: "var(--cnv-rule-width)",
        }}
        className="cnv-transition relative h-7 w-13 shrink-0 cursor-pointer border-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cnv-red)] disabled:cursor-not-allowed disabled:opacity-45"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--cnv-ochre-fill)" : "var(--cnv-ink)",
            borderColor: "var(--cnv-rule)",
            transform: checked ? "translateX(22px)" : "translateX(2px)",
          }}
          className="cnv-transition absolute top-[2px] left-0 block h-[18px] w-[18px] border-2"
          aria-hidden="true"
        />
      </button>
    </div>
  );
}

export function ConstructivistPrimitivesDemo({ locale = "zh" }: { locale?: ConstructivistLocale }) {
  const isZh = locale === "zh";
  const [tab, setTab] = React.useState<"palette" | "controls" | "motion">("palette");
  const [plate, setPlate] = React.useState<CnvPlateId>("red-wedge");
  const [showError, setShowError] = React.useState(true);
  const [isLoading, setIsLoading] = React.useState(false);
  const [overprint, setOverprint] = React.useState(true);
  const [thrust, setThrust] = React.useState(false);

  const plateList: { id: CnvPlateId; label: string }[] = [
    { id: "red-wedge", label: isZh ? "红楔穿刺" : "RED WEDGE" },
    { id: "megaphone-beam", label: isZh ? "扩音声束" : "MEGAPHONE" },
    { id: "diagonal-press", label: isZh ? "斜轴凸版" : "PRESS AXIS" },
    { id: "photomontage-frame", label: isZh ? "蒙太奇框" : "MONTAGE" },
    { id: "kiosk-tower", label: isZh ? "街头展亭" : "KIOSK" },
    { id: "gear-axis", label: isZh ? "齿轮斜轴" : "GEAR AXIS" },
  ];

  return (
    <div className="cnv-root cnv-halftone min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-7 px-4 py-7 sm:px-6 lg:px-8">
        <header
          style={{
            borderColor: "var(--cnv-rule)",
            borderWidth: "var(--cnv-rule-width)",
            backgroundColor: "var(--cnv-bg-elevated)",
            boxShadow: "var(--cnv-shadow-press)",
          }}
          className="border-solid p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <CnvWedgeMark className="h-10 w-10 shrink-0" />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <CnvBadge tone="red" wedge>
                    TN-THEME-064
                  </CnvBadge>
                  <CnvBadge tone="ochre">1919–1934 · 2-INK</CnvBadge>
                </div>
                <h1 className="cnv-display mt-1.5 text-2xl tracking-[0.03em] uppercase sm:text-3xl">
                  {isZh
                    ? "俄国构成主义海报 · 印务原语实验室"
                    : "CONSTRUCTIVIST AGITPROP · PRIMITIVES LAB"}
                </h1>
              </div>
            </div>
            <div
              style={{
                backgroundColor: "var(--cnv-ink)",
                color: "var(--cnv-on-ink)",
              }}
              className="cnv-mono -rotate-1 px-3 py-1.5 text-[11px] font-bold tracking-[0.12em] uppercase"
            >
              {isZh ? "牛皮新闻纸 × 朱红 × 碳黑" : "KRAFT × VERMILION × SOOT"}
            </div>
          </div>
        </header>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <CnvTabs
            value={tab}
            onChange={setTab}
            accent="red"
            items={[
              { value: "palette", code: "I", label: isZh ? "双色叠印与图版" : "Duotone & Plates" },
              { value: "controls", code: "II", label: isZh ? "七态印务控件" : "7-State Controls" },
              { value: "motion", code: "III", label: isZh ? "压印动效与图标" : "Strike Motion" },
            ]}
          />
          <span className="cnv-mono text-xs font-bold uppercase text-[var(--cnv-red-text)]">
            {isZh ? "锐角 0PX · 偏移影 5PX" : "CUT 0PX · OFFSET 5PX"}
          </span>
        </div>

        {tab === "palette" && (
          <section className="cnv-wedge-thrust grid grid-cols-1 gap-6 lg:grid-cols-12">
            <CnvBroadsheetPanel
              code="INK · AA+"
              title={isZh ? "双色凸版与新闻纸语义色板" : "DUOTONE LETTERPRESS PALETTE"}
              ribbon="WCAG AA+"
              striped
              className="lg:col-span-7"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  {
                    title: isZh ? "构成主义朱红按钮" : "Vermilion CTA Fill",
                    token: "--cnv-red-fill / --cnv-on-red",
                    bg: "var(--cnv-red-fill)",
                    fg: "var(--cnv-on-red)",
                    cr: "5.92:1 / 5.41:1",
                  },
                  {
                    title: isZh ? "碳黑通栏印版" : "Soot Carbon Band",
                    token: "--cnv-ink / --cnv-on-ink",
                    bg: "var(--cnv-ink)",
                    fg: "var(--cnv-on-ink)",
                    cr: "14.98:1 AAA",
                  },
                  {
                    title: isZh ? "信号赭黄戳记" : "Signal Ochre Stamp",
                    token: "--cnv-ochre-fill / --cnv-on-ochre",
                    bg: "var(--cnv-ochre-fill)",
                    fg: "var(--cnv-on-ochre)",
                    cr: "8.47:1 AAA",
                  },
                  {
                    title: isZh ? "陈化新闻纸托盘" : "Aged Broadsheet",
                    token: "--cnv-bg-surface / --cnv-ink",
                    bg: "var(--cnv-bg-surface)",
                    fg: "var(--cnv-ink)",
                    cr: "13.0+:1 AAA",
                  },
                ].map((sw) => (
                  <div
                    key={sw.token}
                    style={{
                      backgroundColor: sw.bg,
                      color: sw.fg,
                      borderColor: "var(--cnv-rule)",
                    }}
                    className="min-w-0 border-[3px] p-3.5"
                  >
                    <div className="cnv-condensed text-base font-extrabold uppercase">
                      {sw.title}
                    </div>
                    <div className="cnv-mono mt-1 text-[10px] opacity-90">{sw.token}</div>
                    <div className="cnv-mono mt-2 inline-block border border-current px-1.5 py-0.5 text-[10px] font-bold">
                      {sw.cr}
                    </div>
                  </div>
                ))}
              </div>
              <div
                style={{
                  borderColor: "var(--cnv-rule)",
                  backgroundColor: "var(--cnv-bg-surface)",
                }}
                className="mt-4 flex flex-wrap gap-4 border-2 p-3"
              >
                <span className="cnv-mono text-xs font-bold text-[var(--cnv-red-text)]">
                  --cnv-red-text
                </span>
                <span className="cnv-mono text-xs font-bold text-[var(--cnv-ochre-text)]">
                  --cnv-ochre-text
                </span>
                <span className="cnv-mono text-xs font-bold text-[var(--cnv-ink-muted)]">
                  --cnv-ink-muted
                </span>
              </div>
            </CnvBroadsheetPanel>

            <CnvBroadsheetPanel
              code="SVG · 6 PLATES"
              title={isZh ? "构成主义矢量图版库" : "CONSTRUCTIVIST SVG PLATES"}
              shadow="red"
              className="lg:col-span-5"
            >
              <CnvAgitPlate plate={plate} className="h-44 w-full" />
              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {plateList.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPlate(item.id)}
                    style={{
                      borderColor: "var(--cnv-rule)",
                      backgroundColor:
                        plate === item.id ? "var(--cnv-red-fill)" : "var(--cnv-bg-surface)",
                      color: plate === item.id ? "var(--cnv-on-red)" : "var(--cnv-ink)",
                    }}
                    className="cnv-mono cnv-transition cursor-pointer border-2 px-2 py-1.5 text-[10px] font-bold uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cnv-red)]"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </CnvBroadsheetPanel>
          </section>
        )}

        {tab === "controls" && (
          <section className="cnv-wedge-thrust grid grid-cols-1 gap-6 lg:grid-cols-12">
            <CnvBroadsheetPanel
              code="PRESS · CTA"
              title={isZh ? "按钮、楔形箭头与压印加载" : "BUTTONS, WEDGES & ROLLER LOADER"}
              className="lg:col-span-6"
            >
              <div className="flex flex-wrap gap-3">
                <CnvButton variant="red">{isZh ? "朱红压印" : "Vermilion"}</CnvButton>
                <CnvButton variant="ink">{isZh ? "碳黑印版" : "Soot Carbon"}</CnvButton>
                <CnvButton variant="ochre">{isZh ? "赭黄标戳" : "Ochre Stamp"}</CnvButton>
                <CnvButton variant="wedge">
                  <span>{isZh ? "红楔方向" : "Red Wedge"}</span>
                  <CnvIcon icon={ArrowRight} size="xs" />
                </CnvButton>
                <CnvButton
                  variant="ink"
                  loading={isLoading}
                  onClick={() => setIsLoading((v) => !v)}
                >
                  {isLoading
                    ? isZh
                      ? "停止印机"
                      : "Stop Press"
                    : isZh
                      ? "模拟加载态"
                      : "Toggle Loading"}
                </CnvButton>
                <CnvButton variant="surface" disabled>
                  {isZh ? "禁用版次" : "Disabled"}
                </CnvButton>
              </div>
              <div className="mt-5 space-y-4">
                <CnvLoader
                  label={isZh ? "斜切 -18° 滚筒印墨扫描器" : "ANGLED -18° INK ROLLER SWEEP"}
                />
                <div className="flex flex-wrap items-center gap-2">
                  <CnvBadge tone="red" wedge>
                    {isZh ? "楔形标签" : "WEDGE TAG"}
                  </CnvBadge>
                  <CnvBadge tone="ink">{isZh ? "碳黑主版" : "KEY PLATE"}</CnvBadge>
                  <CnvBadge tone="ochre">{isZh ? "套准校准" : "REGISTERED"}</CnvBadge>
                  <CnvBadge tone="paper">{isZh ? "新闻纸 180G" : "KRAFT 180G"}</CnvBadge>
                </div>
              </div>
            </CnvBroadsheetPanel>

            <CnvBroadsheetPanel
              code="FORM · LATCH"
              title={isZh ? "制版表单校验与机械开关" : "FORM VALIDATION & LATCH SWITCH"}
              className="lg:col-span-6"
            >
              <div className="space-y-4">
                <CnvInput
                  label={isZh ? "海报版次代码" : "BROADSHEET EDITION CODE"}
                  defaultValue="PR24-KINO-08"
                  hint={isZh ? "标准双色凸版制版编号" : "Standard duotone letterpress plate ID"}
                />
                <CnvInput
                  label={isZh ? "套印误差检测字段" : "REGISTRATION GUARD FIELD"}
                  defaultValue="OFFSET-4.5MM"
                  error={
                    showError
                      ? isZh
                        ? "套印偏移超出 1.2mm 容差，请重新锁紧朱红印版。"
                        : "Overprint offset exceeds 1.2mm tolerance; re-lock vermilion plate."
                      : undefined
                  }
                />
                <div
                  style={{
                    borderColor: "var(--cnv-rule)",
                    backgroundColor: "var(--cnv-bg-surface)",
                  }}
                  className="space-y-3 border-2 p-3.5"
                >
                  <CnvSwitch
                    checked={showError}
                    onChange={setShowError}
                    label={isZh ? "展示套印报错警报" : "Display Registration Alert"}
                    description={
                      isZh
                        ? "触发 role='alert' 与朱红框线"
                        : "Triggers role='alert' and vermilion outline"
                    }
                  />
                  <CnvSwitch
                    checked={overprint}
                    onChange={setOverprint}
                    label={isZh ? "启用网点与斜纹叠印" : "Enable Halftone & Diagonal Hatch"}
                    description={
                      isZh
                        ? "模拟 1924 粗面新闻纸印刷肌理"
                        : "Simulates 1924 uncoated newsprint grain"
                    }
                  />
                </div>
              </div>
            </CnvBroadsheetPanel>
          </section>
        )}

        {tab === "motion" && (
          <section className="cnv-wedge-thrust">
            <CnvBroadsheetPanel
              code="STRIKE · 90MS"
              title={isZh ? "凸版压印节奏与 2.2px 印务图标" : "PRESS STRIKE TIMING & 2.2PX ICONS"}
              striped
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-[var(--cnv-ink-secondary)]">
                  {isZh
                    ? "像机械活字压印纸面一样干脆落位：90ms 压印顿挫、210ms 开关切位、360ms 斜楔显影。"
                    : "Decisive letterpress strike mechanics: 90ms press snap, 210ms latch shift, 360ms diagonal wedge reveal."}
                </p>
                <CnvButton variant="ink" size="sm" onClick={() => setThrust((v) => !v)}>
                  <CnvIcon icon={thrust ? RotateCcw : Play} size="xs" />
                  <span>{thrust ? (isZh ? "复位" : "Reset") : isZh ? "触发压印" : "Strike"}</span>
                </CnvButton>
              </div>
              <div className="space-y-3">
                {[
                  {
                    token: "--cnv-dur-strike",
                    ms: 90,
                    label: isZh ? "凸版压印 · 90ms" : "Press Strike · 90ms",
                    bg: "var(--cnv-red-fill)",
                  },
                  {
                    token: "--cnv-dur-shift",
                    ms: 210,
                    label: isZh ? "标带切位 · 210ms" : "Ribbon Shift · 210ms",
                    bg: "var(--cnv-ink)",
                  },
                  {
                    token: "--cnv-dur-plate",
                    ms: 360,
                    label: isZh ? "楔形入版 · 360ms" : "Wedge Entry · 360ms",
                    bg: "var(--cnv-ochre-fill)",
                  },
                ].map((row) => (
                  <div key={row.token}>
                    <div className="cnv-mono mb-1 flex justify-between text-xs font-bold">
                      <span>{row.label}</span>
                      <span className="text-[var(--cnv-ink-muted)]">{row.token}</span>
                    </div>
                    <div
                      style={{
                        borderColor: "var(--cnv-rule)",
                        backgroundColor: "var(--cnv-bg-surface)",
                      }}
                      className="h-5 w-full overflow-hidden border-2"
                    >
                      <div
                        style={{
                          backgroundColor: row.bg,
                          width: thrust ? "88%" : "16%",
                          transitionProperty: "width",
                          transitionDuration: `${row.ms}ms`,
                          transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                        }}
                        className="h-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-6">
                {[
                  { icon: Megaphone, label: "CALLOUT" },
                  { icon: Printer, label: "PRESS" },
                  { icon: Film, label: "KINO" },
                  { icon: BookOpen, label: "FOLIO" },
                  { icon: Triangle, label: "WEDGE" },
                  { icon: SlidersHorizontal, label: "AXIS" },
                ].map((it) => (
                  <div
                    key={it.label}
                    style={{
                      borderColor: "var(--cnv-rule)",
                      backgroundColor: "var(--cnv-bg-surface)",
                    }}
                    className="flex items-center gap-2 border-2 p-2.5"
                  >
                    <CnvIcon icon={it.icon} size="md" />
                    <span className="cnv-mono text-[10px] font-bold">{it.label}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div
                  style={{
                    borderColor: "var(--cnv-rule)",
                    backgroundColor: "var(--cnv-bg-surface)",
                  }}
                  className="border-2 p-4"
                >
                  <div className="cnv-mono mb-1 flex items-center gap-1.5 text-xs font-bold text-[var(--cnv-red-text)]">
                    <CnvIcon icon={Compass} size="xs" />
                    <span>{isZh ? "构成主义准绳 · DO" : "CONSTRUCTIVIST LAW · DO"}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--cnv-ink-secondary)]">
                    {isZh
                      ? "坚持牛皮新闻纸 + 朱红 + 碳黑双色叠印体系，用斜楔箭头、紧凑全大写标题与 5px 硬阴影建立视觉冲击。"
                      : "Hold strict kraft + vermilion + soot carbon duotone ink discipline with angled wedges, condensed uppercase type, and hard 5px offsets."}
                  </p>
                </div>
                <div
                  style={{
                    borderColor: "var(--cnv-rule)",
                    backgroundColor: "var(--cnv-bg-surface)",
                  }}
                  className="border-2 p-4"
                >
                  <div className="cnv-mono mb-1 flex items-center gap-1.5 text-xs font-bold text-[var(--cnv-ochre-text)]">
                    <CnvIcon icon={Layers} size="xs" />
                    <span>{isZh ? "严格禁令 · DON'T" : "BANNED SLOP · DON'T"}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--cnv-ink-secondary)]">
                    {isZh
                      ? "严禁柔和蓝紫渐变、大圆角卡片、毛玻璃模糊投影，或让倾斜条幅撑破 390px 移动端视口。"
                      : "Never inject pastel gradients, rounded SaaS cards, frosted glass blurs, or uncontained rotated banners overflowing 390px screens."}
                  </p>
                </div>
              </div>
            </CnvBroadsheetPanel>
          </section>
        )}
      </div>
    </div>
  );
}

export default ConstructivistPrimitivesDemo;
