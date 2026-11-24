import { Compass, Flame, Home, Leaf, Palette, Sparkles, Sun, Waves } from "lucide-react";
import * as React from "react";

type TerracottaLocale = "zh" | "en";

export type TrcPlateId =
  | "aegean-archway"
  | "terracotta-amphora"
  | "olive-courtyard"
  | "limewash-loggia"
  | "kiln-glaze-vessels"
  | "twilight-lantern-niche";

export type TrcTrimTone = "terracotta" | "cobalt" | "olive" | "ochre" | "none";
export type TrcIconSize = "xs" | "sm" | "md" | "lg";

const TRC_ICON_SPEC: Record<TrcIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.65 },
  sm: { px: 16, stroke: 1.6 },
  md: { px: 18, stroke: 1.55 },
  lg: { px: 22, stroke: 1.5 },
};

/**
 * Clean-room Casa Solis · Atelier Calce & Argilla (CS-08) archway & amphora emblem.
 */
export function TrcArchMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="10"
        fill="var(--trc-bg-surface)"
        stroke="var(--trc-border-strong)"
        strokeWidth="1.3"
      />
      <path
        d="M9 34 L9 18 C9 11.5, 14 7, 20 7 C26 7, 31 11.5, 31 18 L31 34 Z"
        fill="var(--trc-bg-elevated)"
        stroke="var(--trc-border-strong)"
        strokeWidth="1.2"
      />
      <path d="M9 26 L31 26 L31 34 L9 34 Z" fill="var(--trc-cobalt)" opacity="0.28" />
      <circle cx="24" cy="14" r="3" fill="var(--trc-ochre)" opacity="0.7" />
      <path
        d="M17.5 19.5 L22.5 19.5 L21.5 22.5 C24.5 24.5, 25 29.5, 22.5 33 L17.5 33 C15 29.5, 15.5 24.5, 18.5 22.5 Z"
        fill="var(--trc-accent)"
      />
    </svg>
  );
}

/**
 * Tactile 1.6px Mediterranean artisan stroke icon wrapper over lucide-react.
 */
export function TrcIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: TrcIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = TRC_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Six clean-room Mediterranean architectural arch & hand-thrown ceramic SVG plates.
 */
export function TrcVillaPlate({
  plate = "aegean-archway",
  sunHour = 15,
  glaze = "terracotta",
  className = "h-48 w-full",
}: {
  plate?: TrcPlateId;
  sunHour?: number;
  glaze?: "terracotta" | "cobalt" | "olive";
  className?: string;
}) {
  const clampedHour = Math.max(7, Math.min(19, sunHour));
  const sunX = Math.round(52 + ((clampedHour - 7) / 12) * 188);
  const sunY = Math.round(78 - Math.sin(((clampedHour - 7) / 12) * Math.PI) * 44);
  const primaryGlaze =
    glaze === "cobalt"
      ? "var(--trc-cobalt)"
      : glaze === "olive"
        ? "var(--trc-olive)"
        : "var(--trc-accent)";

  return (
    <svg
      viewBox="0 0 300 180"
      fill="none"
      className={className}
      role="img"
      aria-label={`Mediterranean architectural study ${plate} at ${clampedHour}:00`}
    >
      <rect
        x="1"
        y="1"
        width="298"
        height="178"
        rx="10"
        fill="var(--trc-bg-surface)"
        stroke="var(--trc-border)"
        strokeWidth="1.3"
      />

      {plate === "aegean-archway" && (
        <>
          {/* Thick whitewashed outer facade */}
          <rect x="1" y="1" width="298" height="178" rx="10" fill="var(--trc-bg)" />
          {/* Deep shadowed archway reveal */}
          <path
            d="M78 179 L78 68 C78 34, 110 14, 150 14 C190 14, 222 34, 222 68 L222 179 Z"
            fill="var(--trc-bg-recess)"
          />
          {/* Inner open Mediterranean vista */}
          <path
            d="M92 162 L92 72 C92 44, 118 26, 150 26 C182 26, 208 44, 208 72 L208 162 Z"
            fill="var(--trc-bg-elevated)"
          />
          {/* Sun traversing the vaulted arch */}
          <circle
            cx={Math.max(112, Math.min(188, sunX))}
            cy={Math.max(46, Math.min(96, sunY))}
            r="13"
            fill="var(--trc-ochre)"
            opacity="0.52"
          />
          {/* Aegean sea horizon */}
          <rect x="92" y="112" width="116" height="50" fill="var(--trc-cobalt)" opacity="0.82" />
          <path
            d="M104 128 Q128 124 150 128 T196 128"
            stroke="var(--trc-on-cobalt)"
            strokeWidth="1.2"
            opacity="0.55"
          />
          {/* Hand-thrown terracotta vessel on stone sill */}
          <path
            d="M142 122 L158 122 L155 131 C166 138, 168 154, 159 164 L141 164 C132 154, 134 138, 145 131 Z"
            fill={primaryGlaze}
          />
          <rect x="78" y="160" width="144" height="8" fill="var(--trc-border)" />
        </>
      )}

      {plate === "terracotta-amphora" && (
        <>
          <rect x="1" y="1" width="298" height="178" rx="10" fill="var(--trc-bg-recess)" />
          {/* Sunlit plaster niche behind vessels */}
          <path
            d="M92 164 L92 56 C92 28, 118 14, 150 14 C182 14, 208 28, 208 56 L208 164 Z"
            fill="var(--trc-bg-elevated)"
          />
          {/* Warm diagonal sun wash */}
          <polygon
            points={`${sunX - 40},14 ${sunX + 20},14 235,164 150,164`}
            fill="var(--trc-ochre-soft)"
          />
          {/* Tall terracotta amphora */}
          <path
            d="M136 58 L164 58 L159 74 C178 88, 182 124, 166 154 L134 154 C118 124, 122 88, 141 74 Z"
            fill={primaryGlaze}
          />
          <path
            d="M138 68 C120 68, 118 92, 131 98"
            stroke={primaryGlaze}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M162 68 C180 68, 182 92, 169 98"
            stroke={primaryGlaze}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Small olive ceramic bowl beside amphora */}
          <path
            d="M182 134 L224 134 C222 148, 214 154, 203 154 C192 154, 184 148, 182 134 Z"
            fill="var(--trc-olive)"
          />
          <line
            x1="28"
            y1="154"
            x2="272"
            y2="154"
            stroke="var(--trc-border-strong)"
            strokeWidth="1.4"
          />
        </>
      )}

      {plate === "olive-courtyard" && (
        <>
          <rect x="1" y="1" width="298" height="178" rx="10" fill="var(--trc-bg)" />
          {/* Travertine courtyard tiles */}
          <path d="M1 126 L299 126 L299 179 L1 179 Z" fill="var(--trc-bg-recess)" />
          {[60, 120, 180, 240].map((x) => (
            <line
              key={x}
              x1={x}
              y1="126"
              x2={x - 16}
              y2="179"
              stroke="var(--trc-border)"
              strokeWidth="1"
            />
          ))}
          {/* Sun orb */}
          <circle cx={sunX} cy={sunY} r="15" fill="var(--trc-ochre)" opacity="0.46" />
          {/* Arched limestone garden wall */}
          <path
            d="M28 126 L28 54 L148 54 L148 126 Z"
            fill="var(--trc-bg-surface)"
            stroke="var(--trc-border)"
          />
          <path
            d="M52 126 L52 84 C52 68, 68 58, 88 58 C108 58, 124 68, 124 84 L124 126 Z"
            fill="var(--trc-cobalt)"
            opacity="0.72"
          />
          {/* Olive tree canopy + planter */}
          <path
            d="M214 114 C214 96, 216 86, 218 76"
            stroke="var(--trc-ink-secondary)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <ellipse cx="204" cy="68" rx="26" ry="15" fill="var(--trc-olive)" opacity="0.88" />
          <ellipse cx="232" cy="74" rx="22" ry="13" fill="var(--trc-olive)" opacity="0.74" />
          <ellipse cx="218" cy="56" rx="20" ry="12" fill="var(--trc-olive)" opacity="0.94" />
          <path d="M196 112 L236 112 L231 142 L201 142 Z" fill={primaryGlaze} />
        </>
      )}

      {plate === "limewash-loggia" && (
        <>
          <rect x="1" y="1" width="298" height="178" rx="10" fill="var(--trc-bg-elevated)" />
          {/* Triple arched Mediterranean colonnade */}
          {[32, 114, 196].map((x) => (
            <g key={x}>
              <path
                d={`M${x} 162 L${x} 66 C${x} 44, ${x + 16} 30, ${x + 36} 30 C${x + 56} 30, ${x + 72} 44, ${x + 72} 66 L${x + 72} 162 Z`}
                fill="var(--trc-bg-recess)"
              />
              <path
                d={`M${x + 8} 150 L${x + 8} 68 C${x + 8} 50, ${x + 20} 38, ${x + 36} 38 C${x + 52} 38, ${x + 64} 50, ${x + 64} 68 L${x + 64} 150 Z`}
                fill="var(--trc-cobalt)"
                opacity="0.22"
              />
              <rect x={x + 8} y="122" width="56" height="28" fill={primaryGlaze} opacity="0.32" />
            </g>
          ))}
          <rect
            x="16"
            y="150"
            width="268"
            height="14"
            rx="2"
            fill="var(--trc-bg-surface)"
            stroke="var(--trc-border)"
          />
        </>
      )}

      {plate === "kiln-glaze-vessels" && (
        <>
          <rect x="1" y="1" width="298" height="178" rx="10" fill="var(--trc-bg)" />
          {/* Shelf of 3 Mediterranean glazed ceramics */}
          <path
            d="M52 146 C44 126, 48 98, 66 90 L78 90 C96 98, 100 126, 92 146 Z"
            fill="var(--trc-accent)"
          />
          <path
            d="M128 146 C122 118, 128 74, 144 64 L156 64 C172 74, 178 118, 172 146 Z"
            fill="var(--trc-cobalt)"
          />
          <path
            d="M204 146 C198 130, 202 104, 218 98 L236 98 C252 104, 256 130, 250 146 Z"
            fill="var(--trc-olive)"
          />
          <rect
            x="30"
            y="146"
            width="240"
            height="8"
            rx="3"
            fill="var(--trc-border-strong)"
            opacity="0.55"
          />
        </>
      )}

      {plate === "twilight-lantern-niche" && (
        <>
          <rect x="1" y="1" width="298" height="178" rx="10" fill="var(--trc-bg-recess)" />
          <path
            d="M104 166 L104 66 C104 38, 124 20, 150 20 C176 20, 196 38, 196 66 L196 166 Z"
            fill="var(--trc-bg-surface)"
            stroke="var(--trc-border-strong)"
            strokeWidth="1.2"
          />
          {/* Warm candle/lantern halo inside arched niche */}
          <circle cx="150" cy="112" r="34" fill="var(--trc-ochre-soft)" />
          <rect x="139" y="100" width="22" height="36" rx="6" fill={primaryGlaze} />
          <circle cx="150" cy="96" r="5" fill="var(--trc-ochre)" />
        </>
      )}
    </svg>
  );
}

/**
 * Tactile travertine limestone card with optional ceramic top trim and arched media support.
 */
export function TrcArchCard({
  eyebrow,
  title,
  trim = "none",
  className = "",
  children,
}: {
  eyebrow?: string;
  title?: string;
  trim?: TrcTrimTone;
  className?: string;
  children: React.ReactNode;
}) {
  const trimColor =
    trim === "terracotta"
      ? "var(--trc-accent)"
      : trim === "cobalt"
        ? "var(--trc-cobalt)"
        : trim === "olive"
          ? "var(--trc-olive)"
          : trim === "ochre"
            ? "var(--trc-ochre)"
            : undefined;

  return (
    <section
      style={trimColor ? { borderTopWidth: "3px", borderTopColor: trimColor } : undefined}
      className={`trc-courtyard-card min-w-0 overflow-hidden p-5 sm:p-6 ${className}`}
    >
      {(eyebrow || title) && (
        <div className="mb-4 space-y-1">
          {eyebrow && (
            <div className="trc-mono text-[10.5px] font-semibold tracking-[0.13em] text-[var(--trc-ink-muted)] uppercase">
              {eyebrow}
            </div>
          )}
          {title && (
            <h3 className="trc-display text-xl font-semibold tracking-[-0.015em] text-[var(--trc-ink)]">
              {title}
            </h3>
          )}
        </div>
      )}
      {children}
    </section>
  );
}

export type TrcButtonVariant = "terracotta" | "cobalt" | "olive" | "espresso" | "limewash";

export function TrcButton({
  variant = "terracotta",
  size = "md",
  loading = false,
  disabled = false,
  type = "button",
  className = "",
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: TrcButtonVariant;
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}) {
  const isDisabled = disabled || loading;

  const sizeClass =
    size === "sm"
      ? "min-h-[36px] px-3.5 py-1.5 text-xs gap-1.5"
      : size === "lg"
        ? "min-h-[44px] px-5 py-2.5 text-sm gap-2"
        : "min-h-[40px] px-4 py-2 text-xs sm:text-sm gap-2";

  const variantClasses: Record<TrcButtonVariant, string> = {
    terracotta:
      "border-[var(--trc-accent)] bg-[var(--trc-accent)] text-[var(--trc-on-accent)] hover:bg-[var(--trc-accent-hover)] hover:border-[var(--trc-accent-hover)]",
    cobalt:
      "border-[var(--trc-cobalt)] bg-[var(--trc-cobalt)] text-[var(--trc-on-cobalt)] hover:bg-[var(--trc-cobalt-hover)] hover:border-[var(--trc-cobalt-hover)]",
    olive:
      "border-[var(--trc-olive)] bg-[var(--trc-olive)] text-[var(--trc-on-olive)] hover:bg-[var(--trc-olive-hover)] hover:border-[var(--trc-olive-hover)]",
    espresso:
      "border-[var(--trc-ink)] bg-[var(--trc-ink)] text-[var(--trc-on-ink)] hover:opacity-90",
    limewash:
      "border-[var(--trc-border-strong)] bg-[var(--trc-bg-surface)] text-[var(--trc-ink)] hover:bg-[var(--trc-bg-recess)]",
  };

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{ borderRadius: "var(--trc-radius-control)" }}
      className={`trc-transition inline-flex cursor-pointer items-center justify-center border font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--trc-cobalt)] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-45 ${sizeClass} ${variantClasses[variant]} ${className}`}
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

export function TrcInput({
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
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errId = `${inputId}-err`;

  return (
    <div className="min-w-0 space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-semibold tracking-[0.03em] text-[var(--trc-ink-secondary)]"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : undefined}
        style={{
          borderRadius: "var(--trc-radius-control)",
          borderColor: error ? "var(--trc-accent)" : "var(--trc-border-strong)",
          backgroundColor: "var(--trc-bg-elevated)",
        }}
        className={`trc-transition w-full min-w-0 border px-3.5 py-2.5 text-sm text-[var(--trc-ink)] placeholder:text-[var(--trc-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--trc-cobalt)] disabled:cursor-not-allowed disabled:opacity-45 ${className}`}
        {...rest}
      />
      {error ? (
        <p id={errId} role="alert" className="text-xs font-semibold text-[var(--trc-accent-text)]">
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-[var(--trc-ink-muted)]">{hint}</p>
      ) : null}
    </div>
  );
}

export type TrcBadgeTone = "terracotta" | "cobalt" | "olive" | "ochre" | "limewash";

export function TrcBadge({
  tone = "limewash",
  className = "",
  children,
}: {
  tone?: TrcBadgeTone;
  className?: string;
  children: React.ReactNode;
}) {
  const styles: Record<TrcBadgeTone, React.CSSProperties> = {
    terracotta: {
      backgroundColor: "var(--trc-accent-soft)",
      color: "var(--trc-accent-text)",
      borderColor: "var(--trc-accent)",
    },
    cobalt: {
      backgroundColor: "var(--trc-cobalt-soft)",
      color: "var(--trc-cobalt-text)",
      borderColor: "var(--trc-cobalt)",
    },
    olive: {
      backgroundColor: "var(--trc-olive-soft)",
      color: "var(--trc-olive-text)",
      borderColor: "var(--trc-olive)",
    },
    ochre: {
      backgroundColor: "var(--trc-ochre-soft)",
      color: "var(--trc-ochre-text)",
      borderColor: "var(--trc-ochre)",
    },
    limewash: {
      backgroundColor: "var(--trc-bg-surface)",
      color: "var(--trc-ink-secondary)",
      borderColor: "var(--trc-border-strong)",
    },
  };

  return (
    <span
      style={styles[tone]}
      className={`trc-mono inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10.5px] font-semibold tracking-[0.06em] uppercase ${className}`}
    >
      {children}
    </span>
  );
}

export function TrcLoader({ label, className = "" }: { label?: string; className?: string }) {
  return (
    <div className={`min-w-0 space-y-2 ${className}`} role="status" aria-live="polite">
      {label && (
        <div className="trc-mono text-[10.5px] font-semibold tracking-[0.1em] text-[var(--trc-ink-muted)] uppercase">
          {label}
        </div>
      )}
      <div
        style={{ borderColor: "var(--trc-border-strong)" }}
        className="trc-alcove relative h-2.5 w-full overflow-hidden rounded-full border"
      >
        <div
          style={{ backgroundColor: "var(--trc-accent)" }}
          className="trc-sun-drift absolute inset-y-0 left-0 w-1/3 rounded-full"
        />
      </div>
    </div>
  );
}

export function TrcTabs<T extends string>({
  tabs,
  value,
  onChange,
  className = "",
}: {
  tabs: { id: T; label: string }[];
  value: T;
  onChange: (id: T) => void;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      style={{
        borderColor: "var(--trc-border)",
        backgroundColor: "var(--trc-bg-surface)",
        borderRadius: "var(--trc-radius-card)",
      }}
      className={`flex flex-wrap gap-1 border p-1.5 ${className}`}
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
              borderRadius: "var(--trc-radius-control)",
              backgroundColor: active ? "var(--trc-bg-elevated)" : "transparent",
              borderColor: active ? "var(--trc-border-strong)" : "transparent",
              color: active ? "var(--trc-accent-text)" : "var(--trc-ink-secondary)",
            }}
            className="trc-transition inline-flex min-h-[36px] cursor-pointer items-center border px-3.5 py-1.5 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--trc-cobalt)]"
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

export function TrcSwitch({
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
        <div className="text-sm font-semibold text-[var(--trc-ink)]">{label}</div>
        {description && (
          <p className="mt-0.5 text-xs leading-relaxed text-[var(--trc-ink-muted)]">
            {description}
          </p>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          borderColor: checked ? "var(--trc-olive)" : "var(--trc-border-strong)",
          backgroundColor: checked ? "var(--trc-olive)" : "var(--trc-bg-recess)",
        }}
        className="trc-transition relative mt-0.5 inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--trc-cobalt)] disabled:cursor-not-allowed disabled:opacity-45"
      >
        <span
          style={{ backgroundColor: checked ? "var(--trc-on-olive)" : "var(--trc-ink)" }}
          className={`trc-transition block h-4 w-4 rounded-full ${checked ? "translate-x-5" : "translate-x-0"}`}
        />
      </button>
    </div>
  );
}

export function TerracottaMediterraneanPrimitivesDemo({
  locale = "zh",
}: {
  locale?: TerracottaLocale;
}) {
  const isZh = locale === "zh";
  const [tab, setTab] = React.useState<"palette" | "controls" | "arches">("palette");
  const [vesselNote, setVesselNote] = React.useState("CS08-14 · Unglazed Red Clay");
  const [showError, setShowError] = React.useState(false);
  const [limewashGrain, setLimewashGrain] = React.useState(true);
  const [kilnLoading, setKilnLoading] = React.useState(false);

  const surfaceTiers = [
    {
      token: "--trc-bg-elevated",
      zh: "日光洞石台座",
      en: "Sunlit Limestone Plinth",
      bg: "var(--trc-bg-elevated)",
    },
    {
      token: "--trc-bg",
      zh: "洞石石灰抹面主底",
      en: "Travertine Limewash",
      bg: "var(--trc-bg)",
    },
    {
      token: "--trc-bg-surface",
      zh: "手工刮抹石灰墙面",
      en: "Hand-Troweled Plaster",
      bg: "var(--trc-bg-surface)",
    },
    {
      token: "--trc-bg-recess",
      zh: "拱廊阴凉壁龛",
      en: "Shaded Archway Alcove",
      bg: "var(--trc-bg-recess)",
    },
  ];

  const triadColors = [
    {
      name: isZh ? "窑烧赤陶" : "Kiln Terracotta",
      token: "--trc-accent",
      bg: "var(--trc-accent)",
      fg: "var(--trc-on-accent)",
    },
    {
      name: isZh ? "爱琴海钴蓝" : "Aegean Cobalt",
      token: "--trc-cobalt",
      bg: "var(--trc-cobalt)",
      fg: "var(--trc-on-cobalt)",
    },
    {
      name: isZh ? "日晒橄榄林" : "Sun-Cured Olive",
      token: "--trc-olive",
      bg: "var(--trc-olive)",
      fg: "var(--trc-on-olive)",
    },
    {
      name: isZh ? "暖阳砂岩赭" : "Sandstone Ochre",
      token: "--trc-ochre",
      bg: "var(--trc-ochre)",
      fg: "var(--trc-on-ochre)",
    },
  ];

  return (
    <div
      className={`trc-root min-h-full w-full overflow-x-hidden ${limewashGrain ? "trc-limewash-bg" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header className="trc-courtyard-card flex flex-wrap items-center justify-between gap-4 p-5">
          <div className="flex min-w-0 items-center gap-3.5">
            <TrcArchMark className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="trc-mono text-[10.5px] font-semibold tracking-[0.14em] text-[var(--trc-olive-text)] uppercase">
                {isZh
                  ? "TN-THEME-070 · 陶土石灰原语实验室"
                  : "TN-THEME-070 · CERAMIC & LIMEWASH LAB"}
              </div>
              <h1 className="trc-display text-2xl font-semibold sm:text-3xl">
                {isZh ? "地中海陶土石灰美学" : "Terracotta Mediterranean"}
              </h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <TrcBadge tone="terracotta">1,020°C KILN</TrcBadge>
            <TrcBadge tone="olive">WCAG 2.1 AA</TrcBadge>
          </div>
        </header>

        <TrcTabs
          value={tab}
          onChange={setTab}
          tabs={[
            { id: "palette", label: isZh ? "石灰层次与窑变色阶" : "Limewash & Ceramic Triad" },
            { id: "controls", label: isZh ? "七态手作控件矩阵" : "7-State Tactile Controls" },
            { id: "arches", label: isZh ? "圆拱版画与工艺图标" : "Arched Plates & Craft Icons" },
          ]}
        />

        {tab === "palette" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <TrcArchCard
              eyebrow="TRAVERTINE & KILN PALETTE"
              title={
                isZh ? "洞石石灰四层表面与地中海三原色" : "Travertine Strata & Mediterranean Triad"
              }
              trim="terracotta"
              className="lg:col-span-7"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {surfaceTiers.map((tier) => (
                  <div
                    key={tier.token}
                    style={{
                      backgroundColor: tier.bg,
                      borderColor: "var(--trc-border-strong)",
                      borderRadius: "var(--trc-radius-control)",
                    }}
                    className="border p-3.5"
                  >
                    <div className="text-sm font-semibold text-[var(--trc-ink)]">
                      {isZh ? tier.zh : tier.en}
                    </div>
                    <div className="trc-mono mt-1 text-[10.5px] text-[var(--trc-ink-muted)]">
                      {tier.token}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {triadColors.map((c) => (
                  <div
                    key={c.token}
                    style={{
                      backgroundColor: c.bg,
                      color: c.fg,
                      borderRadius: "var(--trc-radius-control)",
                    }}
                    className="p-3.5"
                  >
                    <div className="text-xs font-semibold">{c.name}</div>
                    <div className="trc-mono mt-1 text-[10px] opacity-90">{c.token}</div>
                  </div>
                ))}
              </div>
            </TrcArchCard>

            <TrcArchCard
              eyebrow="EDITORIAL SERIF & HUMANIST SANS"
              title={isZh ? "温润陶轮衬线与慢生活排印" : "Sculpted Ceramic Serif & Calm Sans"}
              trim="olive"
              className="lg:col-span-5"
            >
              <div className="space-y-4">
                <div className="border-b border-[var(--trc-border)] pb-3.5">
                  <div className="trc-mono text-[10px] font-semibold text-[var(--trc-accent-text)]">
                    FRAUNCES OPTICAL SERIF · SLOW LIVING
                  </div>
                  <div className="trc-display mt-1 text-2xl font-semibold text-[var(--trc-ink)]">
                    {isZh ? "阳光炙暖的洞石拱廊" : "Sun-Warmed Calce & Argilla"}
                  </div>
                  <div className="trc-display text-base italic text-[var(--trc-cobalt-text)]">
                    {isZh ? "手拉坯赤陶 · 爱琴海钴蓝釉" : "Hand-Thrown Earthenware · Aegean Glaze"}
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-[var(--trc-ink-secondary)]">
                  {isZh
                    ? "呼吸感矿物石灰表面吸收了正午酷热与数字眩光，令长篇杂志叙事与手工艺档案在浅色洞石与暮色橄榄褐间皆保持从容质感。"
                    : "Breathable mineral limewash absorbs harsh glare, holding long-form slow-living journalism and ceramic specs in serene balance across daylight and twilight."}
                </p>
                <div className="trc-alcove flex items-center justify-between rounded-lg border border-[var(--trc-border)] px-3.5 py-2.5">
                  <span className="trc-mono text-[11px] font-semibold text-[var(--trc-ink-muted)]">
                    KILN CONE 04
                  </span>
                  <span className="trc-mono text-xs font-semibold text-[var(--trc-accent-text)]">
                    1,020°C · 14h COOL
                  </span>
                </div>
              </div>
            </TrcArchCard>
          </div>
        )}

        {tab === "controls" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <TrcArchCard
              eyebrow="TACTILE INTERACTIONS · 7 STATES"
              title={isZh ? "窑变色按钮与釉彩徽章" : "Kiln Buttons & Ceramic Stamps"}
              trim="cobalt"
              className="lg:col-span-7"
            >
              <div className="flex flex-wrap gap-2.5">
                <TrcButton variant="terracotta">
                  <TrcIcon icon={Flame} size="sm" />
                  <span>{isZh ? "窑烧赤陶主钮" : "Kiln Terracotta"}</span>
                </TrcButton>
                <TrcButton variant="cobalt">
                  <TrcIcon icon={Waves} size="sm" />
                  <span>{isZh ? "爱琴海钴蓝" : "Aegean Cobalt"}</span>
                </TrcButton>
                <TrcButton variant="olive">
                  <TrcIcon icon={Leaf} size="sm" />
                  <span>{isZh ? "日晒橄榄绿" : "Olive Grove"}</span>
                </TrcButton>
                <TrcButton variant="espresso">{isZh ? "炭木深褐" : "Charred Wood"}</TrcButton>
                <TrcButton variant="limewash">{isZh ? "石灰次级" : "Limewash"}</TrcButton>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-[var(--trc-border)] pt-4">
                <TrcButton
                  variant="terracotta"
                  size="sm"
                  loading={kilnLoading}
                  onClick={() => setKilnLoading((v) => !v)}
                >
                  <span>
                    {kilnLoading
                      ? isZh
                        ? "窑炉升温中..."
                        : "Firing Kiln..."
                      : isZh
                        ? "切换加载态"
                        : "Toggle Loading"}
                  </span>
                </TrcButton>
                <TrcButton variant="limewash" size="sm" disabled>
                  {isZh ? "冷却封窑 (Disabled)" : "Cooling Kiln (Disabled)"}
                </TrcButton>
                <TrcBadge tone="terracotta">{isZh ? "赤陶坯" : "CLAY"}</TrcBadge>
                <TrcBadge tone="cobalt">{isZh ? "钴蓝釉" : "AEGEAN"}</TrcBadge>
                <TrcBadge tone="olive">{isZh ? "已阴干" : "CURED"}</TrcBadge>
                <TrcBadge tone="ochre">{isZh ? "砂岩" : "OCHRE"}</TrcBadge>
              </div>

              <div className="mt-5">
                <TrcLoader
                  label={
                    isZh
                      ? "正在同步午后庭院石灰反射光度..."
                      : "CALIBRATING COURTYARD LIMEWASH WARMTH..."
                  }
                />
              </div>
            </TrcArchCard>

            <TrcArchCard
              eyebrow="INPUT VALIDATION & TEXTURE"
              title={isZh ? "手作录入框与壁面肌理开关" : "Ceramic Form Field & Limewash Switches"}
              trim="terracotta"
              className="lg:col-span-5"
            >
              <div className="space-y-4">
                <TrcInput
                  label={isZh ? "窑烧批次与胎土注记" : "Kiln Batch & Clay Note"}
                  value={vesselNote}
                  onChange={(e) => setVesselNote(e.target.value)}
                  error={
                    showError
                      ? isZh
                        ? "含水率高于 6% 不可入窑，请继续阴干 48 小时。"
                        : "Clay moisture exceeds 6%; air-cure 48 hours before firing."
                      : undefined
                  }
                  hint={
                    isZh
                      ? "焦点框自动切换至爱琴海钴蓝（--trc-cobalt）。"
                      : "Focus outline resolves cleanly in Aegean cobalt."
                  }
                />
                <TrcSwitch
                  checked={showError}
                  onChange={setShowError}
                  label={isZh ? "演示赤陶错误警示态" : "Simulate Kiln Error State"}
                  description={
                    isZh
                      ? "开启 aria-invalid 与 role=alert 窑烧赤陶提示。"
                      : "Displays aria-invalid and terracotta role=alert text."
                  }
                />
                <TrcSwitch
                  checked={limewashGrain}
                  onChange={setLimewashGrain}
                  label={isZh ? "启用手工石灰抹面底纹" : "Enable Hand-Troweled Limewash"}
                  description={
                    isZh
                      ? "叠加柔和日光晕与斜向刮抹矿物肌理。"
                      : "Adds gentle sun-wash and mineral plaster striations."
                  }
                />
              </div>
            </TrcArchCard>
          </div>
        )}

        {tab === "arches" && (
          <TrcArchCard
            eyebrow="ARCHITECTURAL ARCHES · 1.6PX CRAFT STROKE"
            title={
              isZh ? "地中海拱门版画、器物与工艺图标" : "Arched Architectural Plates & Craft Icons"
            }
            trim="ochre"
          >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {(
                [
                  {
                    id: "aegean-archway",
                    zh: "爱琴海石灰圆拱",
                    en: "Aegean Archway",
                    glaze: "terracotta",
                  },
                  {
                    id: "terracotta-amphora",
                    zh: "窑烧双耳赤陶罐",
                    en: "Kiln Amphora",
                    glaze: "terracotta",
                  },
                  {
                    id: "olive-courtyard",
                    zh: "日晒橄榄庭院",
                    en: "Olive Courtyard",
                    glaze: "olive",
                  },
                ] as const
              ).map((item) => (
                <div
                  key={item.id}
                  style={{
                    borderColor: "var(--trc-border)",
                    backgroundColor: "var(--trc-bg-surface)",
                  }}
                  className="trc-arch-top overflow-hidden border p-3.5"
                >
                  <TrcVillaPlate plate={item.id} glaze={item.glaze} className="h-40 w-full" />
                  <div className="mt-3 flex items-center justify-between gap-2 px-1">
                    <span className="trc-display text-sm font-semibold text-[var(--trc-ink)]">
                      {isZh ? item.zh : item.en}
                    </span>
                    <TrcBadge tone={item.glaze === "olive" ? "olive" : "terracotta"}>ARCH</TrcBadge>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2.5 border-t border-[var(--trc-border)] pt-5 sm:grid-cols-4">
              {[
                { icon: Sun, name: "SOLAR" },
                { icon: Flame, name: "KILN" },
                { icon: Waves, name: "AEGEAN" },
                { icon: Leaf, name: "OLIVE" },
                { icon: Home, name: "LOGGIA" },
                { icon: Palette, name: "GLAZE" },
                { icon: Sparkles, name: "CALCE" },
                { icon: Compass, name: "COAST" },
              ].map((it) => (
                <div
                  key={it.name}
                  style={{
                    borderColor: "var(--trc-border)",
                    backgroundColor: "var(--trc-bg-surface)",
                    borderRadius: "var(--trc-radius-control)",
                  }}
                  className="flex items-center gap-2 border p-2.5"
                >
                  <TrcIcon icon={it.icon} size="md" className="text-[var(--trc-accent-text)]" />
                  <span className="trc-mono text-[10.5px] font-semibold text-[var(--trc-ink-secondary)]">
                    {it.name}
                  </span>
                </div>
              ))}
            </div>
          </TrcArchCard>
        )}
      </div>
    </div>
  );
}

export default TerracottaMediterraneanPrimitivesDemo;
