import {
  AlertCircle,
  BookOpen,
  Check,
  Compass,
  Droplets,
  Eye,
  Flame,
  Layers,
  RotateCcw,
  ShieldCheck,
  Sliders,
  Sparkles,
  Sun,
} from "lucide-react";
import * as React from "react";

export type PrcLocale = "zh" | "en";
export type PrcIconSize = "xs" | "sm" | "md" | "lg";
export type PrcBadgeTone = "cobalt" | "celadon" | "ochre" | "cinnabar" | "neutral";
export type PrcCraquelureStyle = "ice" | "gold" | "mixed";

const ICON_SCALE: Record<PrcIconSize, { size: number; strokeWidth: number }> = {
  xs: { size: 14, strokeWidth: 1.65 },
  sm: { size: 16, strokeWidth: 1.55 },
  md: { size: 18, strokeWidth: 1.5 },
  lg: { size: 22, strokeWidth: 1.45 },
};

/**
 * Clean-room octagonal kiln-seal & lotus-celadon porcelain emblem for Ru-Yao Celadon Vitrine.
 */
export function PrcKilnSealMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      role="img"
      aria-label="Ru-Yao Celadon Vitrine Kiln Seal Mark"
    >
      <polygon
        points="12,3 28,3 37,12 37,28 28,37 12,37 3,28 3,12"
        fill="var(--prc-bg-card)"
        stroke="var(--prc-border-strong)"
        strokeWidth="1.25"
      />
      <circle
        cx="20"
        cy="20"
        r="12.5"
        fill="var(--prc-bg-surface)"
        stroke="var(--prc-cobalt)"
        strokeWidth="1.25"
      />
      <circle
        cx="20"
        cy="20"
        r="9"
        stroke="var(--prc-celadon)"
        strokeWidth="0.95"
        strokeDasharray="2.5 2.5"
      />
      <path
        d="M20 12.5 C22 16, 22 17.8, 20 20 C18 17.8, 18 16, 20 12.5 Z"
        fill="var(--prc-cobalt)"
      />
      <path
        d="M20 27.5 C22 24, 22 22.2, 20 20 C18 22.2, 18 24, 20 27.5 Z"
        fill="var(--prc-cobalt)"
      />
      <path
        d="M12.5 20 C16 18, 17.8 18, 20 20 C17.8 22, 16 22, 12.5 20 Z"
        fill="var(--prc-celadon)"
      />
      <path
        d="M27.5 20 C24 18, 22.2 18, 20 20 C22.2 22, 24 22, 27.5 20 Z"
        fill="var(--prc-celadon)"
      />
      <circle
        cx="20"
        cy="20"
        r="2.2"
        fill="var(--prc-bg-card)"
        stroke="var(--prc-cobalt)"
        strokeWidth="1.15"
      />
      <rect x="29.5" y="29.5" width="4.5" height="4.5" rx="1" fill="var(--prc-cinnabar)" />
    </svg>
  );
}

/**
 * Delicate inline SVG craquelure crackle-glaze hairline backdrop (ice-silver & golden-thread jin-si).
 */
export function PrcCraquelureBackdrop({
  variant = "mixed",
  className = "",
}: {
  variant?: PrcCraquelureStyle;
  className?: string;
}) {
  const primaryStroke = variant === "gold" ? "var(--prc-crackle-gold)" : "var(--prc-crackle-line)";
  const secondaryStroke = variant === "ice" ? "var(--prc-crackle-line)" : "var(--prc-crackle-gold)";

  return (
    <svg
      viewBox="0 0 640 240"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M-12 54 L66 78 L128 38 L214 64 L298 22 L386 58 L478 30 L562 66 L652 38"
        stroke={primaryStroke}
        strokeWidth="1.1"
      />
      <path
        d="M66 78 L92 146 L36 196 L88 248 M214 64 L196 132 L258 176 L232 248"
        stroke={primaryStroke}
        strokeWidth="1"
      />
      <path
        d="M386 58 L364 126 L428 168 L398 248 M562 66 L530 138 L594 188 L568 248"
        stroke={secondaryStroke}
        strokeWidth="1"
      />
      <path
        d="M92 146 L196 132 M258 176 L364 126 M428 168 L530 138 M128 38 L156 104 L196 132"
        stroke={primaryStroke}
        strokeWidth="0.9"
      />
      <path
        d="M298 22 L322 92 L364 126 M478 30 L492 98 L530 138 M196 132 L144 202 L88 248"
        stroke={secondaryStroke}
        strokeWidth="0.9"
      />
    </svg>
  );
}

/**
 * Museum vitrine porcelain container with top-left ceramic specular rim and isolated sheen layer.
 */
export function PrcVitrineCard({
  children,
  active = false,
  craquelure = false,
  craquelureVariant = "mixed",
  className = "",
}: {
  children: React.ReactNode;
  active?: boolean;
  craquelure?: boolean;
  craquelureVariant?: PrcCraquelureStyle;
  className?: string;
}) {
  return (
    <div
      className={`${active ? "prc-vitrine-active" : "prc-vitrine-card"} prc-vitrine-settle min-w-0 ${className}`}
    >
      <div
        aria-hidden="true"
        className="h-[2px] w-full"
        style={{
          backgroundImage: active
            ? "linear-gradient(90deg, var(--prc-cobalt), var(--prc-celadon), transparent)"
            : "linear-gradient(90deg, var(--prc-border-strong), var(--prc-border-faint) 68%, transparent)",
        }}
      />
      {craquelure ? (
        <PrcCraquelureBackdrop
          variant={craquelureVariant}
          className="absolute inset-0 -z-10 h-full w-full"
        />
      ) : null}
      <div className="relative z-10 p-4 sm:p-6">{children}</div>
    </div>
  );
}

export interface PrcGlazeSpec {
  id: string;
  token: string;
  temp: string;
  label: { zh: string; en: string };
  note: { zh: string; en: string };
}

const GLAZE_SWATCH_ITEMS: PrcGlazeSpec[] = [
  {
    id: "sky",
    token: "--prc-bg",
    temp: "1,240 °C",
    label: { zh: "汝窑天青底", en: "Ru-Yao Sky" },
    note: { zh: "含铁微还原天青釉光", en: "Mild reduction celadon canvas" },
  },
  {
    id: "kaolin",
    token: "--prc-bg-card",
    temp: "1,310 °C",
    label: { zh: "景德甜白瓷胎", en: "Kaolin White" },
    note: { zh: "高纯高岭土玻璃质展卡", en: "Vitrified porcelain plinth card" },
  },
  {
    id: "cobalt",
    token: "--prc-cobalt-fill",
    temp: "1,285 °C",
    label: { zh: "青花釉里钴蓝", en: "Kiln Cobalt" },
    note: { zh: "釉下钴料主交互色阶", en: "Underglaze cobalt primary action" },
  },
  {
    id: "celadon",
    token: "--prc-celadon-fill",
    temp: "1,270 °C",
    label: { zh: "龙泉梅子青釉", en: "Longquan Jade" },
    note: { zh: "厚釉叠烧润泽翠青次阶", en: "Layered reduction jade glaze" },
  },
  {
    id: "ochre",
    token: "--prc-ochre-fill",
    temp: "1,220 °C",
    label: { zh: "金丝开片窑变", en: "Jin-Si Ochre" },
    note: { zh: "氧化铁浸染金丝纹与提示", en: "Golden-thread craquelure accent" },
  },
  {
    id: "cinnabar",
    token: "--prc-cinnabar-fill",
    temp: "780 °C",
    label: { zh: "朱砂底款窑印", en: "Cinnabar Seal" },
    note: { zh: "低温红彩款识与校验警示", en: "Kiln stamp & alert verification" },
  },
];

/**
 * Interactive ceramic glaze-firing swatch bar showcasing authentic celadon & kiln-cobalt tokens.
 */
export function PrcGlazeSwatchBar({
  locale = "zh",
  selectedId,
  onSelect,
}: {
  locale?: PrcLocale;
  selectedId?: string;
  onSelect?: (id: string) => void;
}) {
  const isZh = locale === "zh";
  const [internalId, setInternalId] = React.useState("cobalt");
  const activeId = selectedId ?? internalId;
  const activeGlaze =
    GLAZE_SWATCH_ITEMS.find((item) => item.id === activeId) ?? GLAZE_SWATCH_ITEMS[2];

  const handlePick = (id: string) => {
    setInternalId(id);
    onSelect?.(id);
  };

  return (
    <div className="prc-plinth min-w-0 space-y-3 p-3.5 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="prc-mono text-[11px] font-semibold tracking-[0.1em] text-[var(--prc-ink-muted)] uppercase">
          {isZh ? "窑温火候釉色标尺" : "KILN GLAZE SWATCH BAR"}
        </span>
        <span className="prc-mono text-[11px] font-semibold text-[var(--prc-cobalt-text)]">
          {activeGlaze.token} · {activeGlaze.temp}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {GLAZE_SWATCH_ITEMS.map((item) => {
          const isSelected = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handlePick(item.id)}
              className={`prc-transition flex min-w-0 cursor-pointer flex-col rounded-[var(--prc-radius-ctrl)] border p-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--prc-cobalt)] ${
                isSelected
                  ? "border-[var(--prc-cobalt)] bg-[var(--prc-bg-active)]"
                  : "border-[var(--prc-border)] bg-[var(--prc-bg-card)] hover:border-[var(--prc-border-strong)]"
              }`}
            >
              <span
                aria-hidden="true"
                style={{ backgroundColor: `var(${item.token})` }}
                className="h-7 w-full rounded-[6px] border border-[var(--prc-border-strong)]"
              />
              <span className="mt-2 truncate text-[11.5px] font-semibold text-[var(--prc-ink)]">
                {isZh ? item.label.zh : item.label.en}
              </span>
              <span className="prc-mono mt-0.5 truncate text-[10px] text-[var(--prc-ink-muted)]">
                {item.temp}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--prc-border-faint)] pt-2 text-xs">
        <span className="font-medium text-[var(--prc-ink-sub)]">
          {isZh ? activeGlaze.note.zh : activeGlaze.note.en}
        </span>
        <span className="prc-mono text-[11px] text-[var(--prc-celadon-text)]">
          {isZh ? "WCAG 2.1 AA 双极校准" : "AA DUAL-POLARITY"}
        </span>
      </div>
    </div>
  );
}

/**
 * Calibrated lucide-react wrapper locked to 1.55px fine porcelain stroke.
 */
export function PrcIcon({
  icon: Icon,
  size = "sm",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: PrcIconSize;
  className?: string;
}) {
  const cfg = ICON_SCALE[size];
  return (
    <Icon
      size={cfg.size}
      strokeWidth={cfg.strokeWidth}
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    />
  );
}

/**
 * Potter's-wheel ceramic spinner for async conservation & kiln calibration actions.
 */
export function PrcSpinner({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={`prc-kiln-spin ${className}`}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.24" strokeWidth="2" />
      <path
        d="M12 3 A9 9 0 0 1 21 12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export interface PrcButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "cobalt" | "celadon" | "outline" | "ghost";
  size?: "sm" | "md";
  loading?: boolean;
  selected?: boolean;
}

/**
 * 7-state porcelain control button (default, hover, focus-visible, active, loading, disabled, selected).
 */
export function PrcButton({
  children,
  variant = "cobalt",
  size = "md",
  loading = false,
  selected = false,
  disabled = false,
  className = "",
  type = "button",
  ...rest
}: PrcButtonProps) {
  const isDisabled = disabled || loading;
  const sizeCls = size === "sm" ? "h-8 px-3 text-xs gap-1.5" : "h-10 px-4 text-[13px] gap-2";

  let variantCls: string;
  if (variant === "cobalt") {
    variantCls =
      "border-[var(--prc-cobalt-fill)] bg-[var(--prc-cobalt-fill)] text-[var(--prc-on-cobalt)] hover:border-[var(--prc-cobalt-hover)] hover:bg-[var(--prc-cobalt-hover)]";
  } else if (variant === "celadon") {
    variantCls =
      "border-[var(--prc-celadon-fill)] bg-[var(--prc-celadon-fill)] text-[var(--prc-on-celadon)] hover:border-[var(--prc-celadon-hover)] hover:bg-[var(--prc-celadon-hover)]";
  } else if (variant === "outline") {
    variantCls = selected
      ? "border-[var(--prc-cobalt)] bg-[var(--prc-cobalt-soft)] text-[var(--prc-cobalt-text)] hover:bg-[var(--prc-bg-active)]"
      : "border-[var(--prc-border-strong)] bg-[var(--prc-bg-card)] text-[var(--prc-ink)] hover:border-[var(--prc-cobalt)] hover:bg-[var(--prc-bg-surface)]";
  } else {
    variantCls = selected
      ? "border-transparent bg-[var(--prc-cobalt-soft)] text-[var(--prc-cobalt-text)] hover:bg-[var(--prc-bg-active)]"
      : "border-transparent bg-transparent text-[var(--prc-ink-sub)] hover:bg-[var(--prc-bg-surface)] hover:text-[var(--prc-ink)]";
  }

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={`prc-transition inline-flex items-center justify-center rounded-[var(--prc-radius-ctrl)] border font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--prc-cobalt)] active:scale-[0.985] ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
      } ${sizeCls} ${variantCls} ${className}`}
      {...rest}
    >
      {loading ? <PrcSpinner className="h-3.5 w-3.5" /> : null}
      {children}
    </button>
  );
}

/**
 * AA-calibrated museum vitrine badge.
 */
export function PrcBadge({
  children,
  tone = "cobalt",
  className = "",
}: {
  children: React.ReactNode;
  tone?: PrcBadgeTone;
  className?: string;
}) {
  const palette: Record<PrcBadgeTone, { bg: string; fg: string; border: string }> = {
    cobalt: {
      bg: "var(--prc-cobalt-soft)",
      fg: "var(--prc-cobalt-text)",
      border: "var(--prc-cobalt)",
    },
    celadon: {
      bg: "var(--prc-celadon-soft)",
      fg: "var(--prc-celadon-text)",
      border: "var(--prc-celadon)",
    },
    ochre: {
      bg: "var(--prc-ochre-soft)",
      fg: "var(--prc-ochre-text)",
      border: "var(--prc-ochre)",
    },
    cinnabar: {
      bg: "var(--prc-cinnabar-soft)",
      fg: "var(--prc-cinnabar-text)",
      border: "var(--prc-cinnabar)",
    },
    neutral: {
      bg: "var(--prc-bg-surface)",
      fg: "var(--prc-ink-sub)",
      border: "var(--prc-border-strong)",
    },
  };
  const colors = palette[tone];

  return (
    <span
      style={{
        backgroundColor: colors.bg,
        color: colors.fg,
        borderColor: colors.border,
      }}
      className={`prc-mono inline-flex items-center gap-1.5 rounded-[var(--prc-radius-pill)] border px-2.5 py-0.5 text-[11px] leading-tight font-semibold tracking-[0.03em] ${className}`}
    >
      {children}
    </span>
  );
}

export interface PrcInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  helper?: string;
  error?: string;
}

/**
 * Recessed porcelain tray input with accessible cinnabar seal validation alert.
 */
export function PrcInput({ label, helper, error, id, className = "", ...props }: PrcInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const helperId = helper ? `${inputId}-helper` : undefined;
  const errId = error ? `${inputId}-err` : undefined;
  const describedBy = [errId, helperId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="min-w-0 space-y-1.5">
      <label htmlFor={inputId} className="block text-[12.5px] font-semibold text-[var(--prc-ink)]">
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        style={{
          backgroundColor: "var(--prc-bg-deep)",
          color: "var(--prc-ink)",
          borderColor: error ? "var(--prc-cinnabar)" : "var(--prc-border-strong)",
        }}
        className={`prc-transition h-10 w-full rounded-[var(--prc-radius-ctrl)] border px-3.5 text-[13.5px] placeholder:text-[var(--prc-ink-muted)] hover:border-[var(--prc-cobalt)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--prc-cobalt)] disabled:cursor-not-allowed disabled:opacity-45 ${className}`}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          className="flex items-center gap-1.5 text-xs font-medium text-[var(--prc-cinnabar-text)]"
        >
          <PrcIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : helper ? (
        <p id={helperId} className="text-xs text-[var(--prc-ink-muted)]">
          {helper}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Accessible porcelain museum lighting & glaze toggle switch.
 */
export function PrcToggle({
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
    <div className="flex items-start justify-between gap-3 py-2">
      <div className="min-w-0">
        <div className="text-[13.5px] font-semibold text-[var(--prc-ink)]">{label}</div>
        {description ? (
          <p className="mt-0.5 text-xs leading-relaxed text-[var(--prc-ink-muted)]">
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
          backgroundColor: checked ? "var(--prc-cobalt-fill)" : "var(--prc-bg-surface)",
          borderColor: checked ? "var(--prc-cobalt-fill)" : "var(--prc-border-strong)",
        }}
        className={`prc-transition relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--prc-cobalt)] ${
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        }`}
      >
        <span
          aria-hidden="true"
          style={{
            backgroundColor: checked ? "var(--prc-on-cobalt)" : "var(--prc-ink-muted)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
          }}
          className="prc-transition block h-4.5 w-4.5 rounded-full"
        />
      </button>
    </div>
  );
}

/**
 * Responsive ceramic plinth segmented tab bar.
 */
export function PrcTabs<T extends string>({
  items,
  value,
  onChange,
  ariaLabel,
}: {
  items: Array<{ id: T; label: string; count?: number }>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="prc-plinth inline-flex max-w-full flex-wrap items-center gap-1 p-1"
    >
      {items.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            style={
              active
                ? {
                    backgroundColor: "var(--prc-cobalt-fill)",
                    color: "var(--prc-on-cobalt)",
                  }
                : {
                    backgroundColor: "transparent",
                    color: "var(--prc-ink-sub)",
                  }
            }
            className="prc-transition inline-flex cursor-pointer items-center gap-1.5 rounded-[7px] px-3 py-1.5 text-xs font-semibold hover:text-[var(--prc-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--prc-cobalt)]"
          >
            <span>{item.label}</span>
            {item.count !== undefined ? (
              <span
                className={`prc-mono text-[10.5px] ${
                  active ? "text-[var(--prc-on-cobalt)]" : "text-[var(--prc-ink-muted)]"
                }`}
              >
                {item.count}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Interactive Porcelain Celadon Glaze Primitives Atelier showcase.
 */
export default function PorcelainCeladonGlazePrimitives({ locale = "zh" }: { locale?: PrcLocale }) {
  const isZh = locale === "zh";
  const [atelierTab, setAtelierTab] = React.useState<"controls" | "inputs" | "icons">("controls");
  const [crackleMode, setCrackleMode] = React.useState<PrcCraquelureStyle>("mixed");
  const [showCraquelure, setShowCraquelure] = React.useState(true);
  const [firingDemo, setFiringDemo] = React.useState(false);
  const [passkey, setPasskey] = React.useState("KILN-1127-CELADON");
  const [passkeyErr, setPasskeyErr] = React.useState<string | undefined>(undefined);

  const handleValidateKey = (val: string) => {
    setPasskey(val);
    if (!val.trim().startsWith("KILN-")) {
      setPasskeyErr(
        isZh
          ? "策展通行密匙须以 KILN- 开头（例如 KILN-1127-CELADON）"
          : "Curator passkey must start with KILN- (e.g. KILN-1127-CELADON)"
      );
    } else {
      setPasskeyErr(undefined);
    }
  };

  const ceramicIcons = [
    Sparkles,
    Flame,
    Droplets,
    Layers,
    Compass,
    Eye,
    Sun,
    BookOpen,
    Sliders,
    ShieldCheck,
    Check,
    RotateCcw,
  ];

  return (
    <div className="prc-root min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8 sm:py-9">
      <div className="mx-auto max-w-[1160px] space-y-6">
        {/* Atelier Hero Vitrine Card */}
        <PrcVitrineCard active craquelure={showCraquelure} craquelureVariant={crackleMode}>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3.5">
              <PrcKilnSealMark className="h-11 w-11 shrink-0" />
              <div className="min-w-0">
                <div className="prc-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--prc-cobalt-text)] uppercase">
                  TN-BRAND-184 · RU-YAO CELADON VITRINE
                </div>
                <h1 className="prc-display mt-0.5 text-2xl font-bold text-[var(--prc-ink)] sm:text-3xl">
                  {isZh
                    ? "景德青瓷冰裂釉 · 原语工坊"
                    : "Porcelain Celadon Glaze · Primitives Atelier"}
                </h1>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <PrcBadge tone="celadon">{isZh ? "釉面折射 1.53 nD" : "GLAZE 1.53 ND"}</PrcBadge>
              <PrcBadge tone="cobalt">{isZh ? "青花钴蓝 AA+" : "COBALT AA+"}</PrcBadge>
            </div>
          </div>

          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[var(--prc-ink-sub)]">
            {isZh
              ? "融合宋代汝窑天青与龙泉梅子青的玉质釉光、景德镇釉下青花钴蓝以及冰裂金丝开片纯 SVG 肌理。所有展卡采用顶部陶瓷镜面棱边与严格隔离背景层，在白昼展馆与暗室窑展柜双极模式下均达 WCAG 2.1 AA。"
              : "Unites Song Ru-ware sky-blue celadon sheen, Jingdezhen underglaze kiln cobalt, and delicate inline SVG ice-and-gold craquelure hairlines. Every vitrine card isolates its ceramic specular sheen behind typography while holding WCAG 2.1 AA across daylight and dark kiln-vitrine polarities."}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--prc-border-faint)] pt-4">
            <PrcTabs
              ariaLabel={isZh ? "冰裂开片纹理切换" : "Craquelure hairline style"}
              value={crackleMode}
              onChange={setCrackleMode}
              items={[
                { id: "mixed", label: isZh ? "冰裂金丝双纹" : "Ice & Gold" },
                { id: "ice", label: isZh ? "天青冰裂纹" : "Silver Ice" },
                { id: "gold", label: isZh ? "金丝铁线纹" : "Jin-Si Gold" },
              ]}
            />
            <PrcToggle
              checked={showCraquelure}
              onChange={setShowCraquelure}
              label={isZh ? "展卡开片肌理" : "Craquelure Overlay"}
            />
          </div>
        </PrcVitrineCard>

        {/* Interactive Kiln Glaze Swatch Bar */}
        <PrcVitrineCard>
          <PrcGlazeSwatchBar locale={locale} />
        </PrcVitrineCard>

        {/* 7-State Ceramic Controls Workbench */}
        <PrcVitrineCard>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <PrcTabs
              ariaLabel={isZh ? "原语分类标签" : "Primitives workbench tabs"}
              value={atelierTab}
              onChange={setAtelierTab}
              items={[
                { id: "controls", label: isZh ? "七态按钮与徽章" : "7-State Controls", count: 5 },
                { id: "inputs", label: isZh ? "密匙输入与告警" : "Inputs & Alerts", count: 2 },
                { id: "icons", label: isZh ? "1.55px 器物图标" : "1.55px Icons", count: 12 },
              ]}
            />
            <span className="prc-mono text-[11px] font-medium text-[var(--prc-ink-muted)]">
              {isZh ? "全态对比度 >= 5.39:1" : "ALL STATES >= 5.39:1"}
            </span>
          </div>

          {atelierTab === "controls" ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <PrcButton variant="cobalt">
                  <PrcIcon icon={Check} size="sm" />
                  {isZh ? "景德青花主按钮" : "Kiln Cobalt Primary"}
                </PrcButton>
                <PrcButton variant="celadon">
                  <PrcIcon icon={Sparkles} size="sm" />
                  {isZh ? "龙泉青釉次按钮" : "Longquan Celadon"}
                </PrcButton>
                <PrcButton variant="outline" selected>
                  <PrcIcon icon={Layers} size="sm" />
                  {isZh ? "已选展台态" : "Selected Outline"}
                </PrcButton>
                <PrcButton
                  variant="outline"
                  loading={firingDemo}
                  onClick={() => {
                    setFiringDemo(true);
                    window.setTimeout(() => setFiringDemo(false), 950);
                  }}
                >
                  {isZh ? "同步窑炉读数" : "Sync Kiln Telemetry"}
                </PrcButton>
                <PrcButton variant="ghost" disabled>
                  {isZh ? "封存禁用态" : "Sealed Disabled"}
                </PrcButton>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <PrcBadge tone="cobalt">{isZh ? "青花 · 1,285 °C" : "COBALT · 1,285 °C"}</PrcBadge>
                <PrcBadge tone="celadon">{isZh ? "汝窑 · 还原焰" : "RU-YAO · REDUCTION"}</PrcBadge>
                <PrcBadge tone="ochre">{isZh ? "金丝开片 · 养护" : "JIN-SI · MONITOR"}</PrcBadge>
                <PrcBadge tone="cinnabar">{isZh ? "朱砂窑印 · 告警" : "SEAL · ALERT"}</PrcBadge>
                <PrcBadge tone="neutral">{isZh ? "馆藏 · RYV-01" : "ARCHIVE · RYV-01"}</PrcBadge>
              </div>
            </div>
          ) : null}

          {atelierTab === "inputs" ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <PrcInput
                label={
                  isZh
                    ? "策展人密匙（移除 KILN- 前缀触发朱砂告警）"
                    : "Curator Passkey (remove KILN- prefix to inspect alert)"
                }
                value={passkey}
                onChange={(e) => handleValidateKey(e.target.value)}
                error={passkeyErr}
                helper={
                  isZh
                    ? "支持 aria-invalid、aria-describedby 与 role=alert 无障碍播报"
                    : "Binds aria-invalid, aria-describedby, and role=alert semantics"
                }
              />
              <div className="prc-plinth flex flex-col justify-between gap-3 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[var(--prc-ink)]">
                    {isZh ? "窑印校验实验台" : "Passkey Validation Tester"}
                  </span>
                  <PrcBadge tone={passkeyErr ? "cinnabar" : "celadon"}>
                    {passkeyErr ? (isZh ? "密匙异常" : "INVALID") : isZh ? "校验通过" : "VERIFIED"}
                  </PrcBadge>
                </div>
                <div className="flex flex-wrap gap-2">
                  <PrcButton
                    size="sm"
                    variant="outline"
                    onClick={() => handleValidateKey("BAD-KEY-09")}
                  >
                    {isZh ? "模拟朱砂告警" : "Trigger Alert"}
                  </PrcButton>
                  <PrcButton
                    size="sm"
                    variant="cobalt"
                    onClick={() => handleValidateKey("KILN-1127-CELADON")}
                  >
                    <PrcIcon icon={RotateCcw} size="xs" />
                    {isZh ? "恢复示范密匙" : "Restore KILN Key"}
                  </PrcButton>
                </div>
              </div>
            </div>
          ) : null}

          {atelierTab === "icons" ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="prc-plinth space-y-3 p-4">
                <div className="prc-mono text-xs font-semibold text-[var(--prc-cobalt-text)]">
                  {isZh ? "1.55px 青瓷器物线描图标族" : "1.55px Porcelain Ceramic Icon Suite"}
                </div>
                <div className="flex flex-wrap items-center gap-2.5 text-[var(--prc-ink)]">
                  {ceramicIcons.map((Icon, idx) => (
                    <span
                      key={idx}
                      className="prc-tray inline-flex h-9 w-9 items-center justify-center rounded-full"
                    >
                      <PrcIcon icon={Icon} size="md" />
                    </span>
                  ))}
                </div>
              </div>
              <div className="prc-plinth space-y-3 p-4">
                <div className="prc-mono text-xs font-semibold text-[var(--prc-celadon-text)]">
                  {isZh ? "陶瓷展陈动效与几何标尺" : "Vitrine Motion & Geometry Scale"}
                </div>
                <div className="prc-mono space-y-1.5 text-xs text-[var(--prc-ink-sub)]">
                  <div className="flex justify-between gap-2">
                    <span>--prc-dur-fast</span>
                    <span className="text-[var(--prc-ink)]">150ms</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span>--prc-dur-base</span>
                    <span className="text-[var(--prc-ink)]">260ms</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span>--prc-dur-glaze</span>
                    <span className="text-[var(--prc-ink)]">420ms</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span>--prc-radius-card</span>
                    <span className="text-[var(--prc-ink)]">16px</span>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </PrcVitrineCard>
      </div>
    </div>
  );
}
