import {
  AlertCircle,
  Brush,
  Check,
  Code2,
  Compass,
  Eye,
  Layers,
  Palette,
  RotateCcw,
  ScrollText,
  Sparkles,
  Waves,
} from "lucide-react";
import * as React from "react";

export type KnwLocale = "zh" | "en";
export type KnwEdition = "wave" | "dragon" | "lotus";
export type KnwIconSize = "xs" | "sm" | "md" | "lg";
export type KnwBadgeTone =
  | "wave"
  | "spring"
  | "carp"
  | "red"
  | "green"
  | "violet"
  | "sakura"
  | "surimi"
  | "neutral";
export type KnwLuaTone =
  | "plain"
  | "wave"
  | "spring"
  | "carp"
  | "red"
  | "green"
  | "violet"
  | "sakura"
  | "surimi"
  | "muted";

export interface KnwLuaToken {
  text: string;
  tone?: KnwLuaTone;
}

export interface KnwLuaLine {
  tokens: KnwLuaToken[];
}

export interface KnwPlateLayers {
  sumi: boolean;
  wave: boolean;
  carp: boolean;
  hanko: boolean;
}

/**
 * Clean-room Fugaku Wave Studio indigo crest & vermilion hanko emblem.
 */
export function KnwWaveMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect
        x="2"
        y="2"
        width="32"
        height="32"
        rx="4"
        fill="var(--knw-bg-deep)"
        stroke="var(--knw-rule-strong)"
        strokeWidth="1.4"
      />
      <circle cx="25.5" cy="11" r="3" fill="var(--knw-carp)" />
      <path
        d="M5 27C10 17 16 13 22 14.5C24.5 15 25.5 17 24 18.5C22 16.8 19.2 17.5 17.6 19.6C16.2 21.5 18.4 24 22.8 24.5C26 24.9 28.8 24 31 24.8V29H5V27Z"
        fill="var(--knw-wave-soft)"
        stroke="var(--knw-wave)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <rect x="6.5" y="6.5" width="6" height="6" rx="1" fill="var(--knw-red-fill)" />
    </svg>
  );
}

/**
 * Carved vermilion Edo Hanko stamp (落款朱印).
 */
export function KnwHankoSeal({
  label = "浪墨",
  size = "md",
  className = "",
}: {
  label?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizeClass =
    size === "sm"
      ? "px-1.5 py-1 text-[10px]"
      : size === "lg"
        ? "px-2.5 py-2 text-sm"
        : "px-2 py-1.5 text-xs";
  return (
    <span className={`knw-hanko-seal select-none ${sizeClass} ${className}`} aria-label={label}>
      {label}
    </span>
  );
}

/**
 * Woodblock Kento registration frame with subtle Japanese corner guide ticks.
 */
export function KnwKentoCard({
  title,
  meta,
  hanko,
  children,
  className = "",
}: {
  title?: string;
  meta?: string;
  hanko?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`knw-kento-frame min-w-0 ${className}`}>
      {/* Corner Kento registration hairlines */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1 left-1.5 font-mono text-[9px] leading-none text-[var(--knw-kento-mark)] select-none"
      >
        ┌
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-1.5 bottom-1 font-mono text-[9px] leading-none text-[var(--knw-kento-mark)] select-none"
      >
        ┘
      </span>

      {title || meta || hanko ? (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--knw-rule)] bg-[var(--knw-bg-elevated)]/65 px-4 py-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            {hanko ? <KnwHankoSeal label={hanko} size="sm" /> : null}
            {title ? (
              <h3 className="knw-display truncate text-sm font-semibold text-[var(--knw-ink)]">
                {title}
              </h3>
            ) : null}
          </div>
          {meta ? (
            <span className="knw-mono shrink-0 text-[10.5px] tracking-[0.08em] text-[var(--knw-ink-muted)] uppercase">
              {meta}
            </span>
          ) : null}
        </div>
      ) : null}

      <div className="min-w-0 p-4 sm:p-5">{children}</div>
    </div>
  );
}

/**
 * Interactive 4-Plate Hokusai Woodblock Print SVG supporting live color-plate isolation,
 * Wave/Dragon/Lotus paper polarity preview, and Kento misregistration offset (0px..4px).
 */
export function KnwWoodblockPlate({
  edition = "wave",
  plates = { sumi: true, wave: true, carp: true, hanko: true },
  misregisterPx = 0,
  caption,
  className = "",
}: {
  edition?: KnwEdition;
  plates?: KnwPlateLayers;
  misregisterPx?: number;
  caption?: string;
  className?: string;
}) {
  const palette =
    edition === "lotus"
      ? {
          skyTop: "#e5dca4",
          skyBottom: "#f2ecbc",
          fujiBody: "#545464",
          fujiSnow: "#fbf7df",
          waveFill: "#355387",
          waveLine: "#4d699b",
          foam: "#fbf7df",
          spray: "#275469",
          moon: "#b98d7b",
          moonStroke: "#73560d",
          hankoBg: "#a82d3e",
          hankoInk: "#fbf7df",
          border: "#b8ae7a",
          metaInk: "#363646",
        }
      : edition === "dragon"
        ? {
            skyTop: "#12120f",
            skyBottom: "#181616",
            fujiBody: "#282727",
            fujiSnow: "#c5c9c5",
            waveFill: "#223249",
            waveLine: "#8ba4b0",
            foam: "#c5c9c5",
            spray: "#8ea4a2",
            moon: "#c4b28a",
            moonStroke: "#c4b28a",
            hankoBg: "#c4746e",
            hankoInk: "#181616",
            border: "#393836",
            metaInk: "#a6a69c",
          }
        : {
            skyTop: "#223249",
            skyBottom: "#1f1f28",
            fujiBody: "#2a2a37",
            fujiSnow: "#dcd7ba",
            waveFill: "#223249",
            waveLine: "#7e9cd8",
            foam: "#dcd7ba",
            spray: "#7fb4ca",
            moon: "#e6c384",
            moonStroke: "#e6c384",
            hankoBg: "#b3383b",
            hankoInk: "#faf7eb",
            border: "#54546d",
            metaInk: "#c8c093",
          };

  const dx = Math.max(0, Math.min(4, misregisterPx));

  return (
    <div
      style={{
        backgroundColor: palette.skyBottom,
        borderColor: palette.border,
        borderRadius: "var(--knw-radius-card)",
      }}
      className={`overflow-hidden border ${className}`}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <svg viewBox="0 0 420 260" fill="none" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id={`knw-sky-${edition}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={palette.skyTop} />
              <stop offset="100%" stopColor={palette.skyBottom} />
            </linearGradient>
          </defs>

          {/* Base Washi / Sumi paper sheet */}
          <rect width="420" height="260" fill={`url(#knw-sky-${edition})`} />

          {/* Horizon mist band */}
          <rect x="0" y="34" width="420" height="26" fill={palette.moon} fillOpacity="0.08" />

          {/* Plate 03: Carp Yellow Harvest Moon & Cloud Gold Wash */}
          {plates.carp ? (
            <g transform={`translate(${dx}, ${-dx * 0.5})`}>
              <circle cx="336" cy="58" r="26" fill={palette.moon} fillOpacity="0.92" />
              <circle
                cx="336"
                cy="58"
                r="36"
                stroke={palette.moonStroke}
                strokeOpacity="0.28"
                strokeWidth="1.2"
              />
              <path
                d="M190 96C236 86 286 84 352 98"
                stroke={palette.moon}
                strokeOpacity="0.42"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
          ) : null}

          {/* Plate 01: Sumi Key Block — Mount Fuji & Horizon Hull */}
          {plates.sumi ? (
            <g>
              <path
                d="M214 260L282 118L306 118L376 260H214Z"
                fill={palette.fujiBody}
                stroke={palette.border}
                strokeWidth="1.5"
              />
              <path
                d="M282 118L306 118L323 152L302 141L292 156L280 143L266 151L282 118Z"
                fill={palette.fujiSnow}
              />
              {/* Timber boat prow cresting trough */}
              <path
                d="M156 206C188 190 226 186 264 198L254 210C220 202 188 205 162 216L156 206Z"
                fill={palette.moon}
                fillOpacity="0.72"
                stroke={palette.border}
                strokeWidth="1.1"
              />
            </g>
          ) : null}

          {/* Plate 02: Prussian Crystal Blue Great Wave */}
          {plates.wave ? (
            <g transform={`translate(${-dx * 1.1}, ${dx * 0.7})`}>
              {/* Background indigo trough */}
              <path
                d="M126 260C178 184 246 172 312 196C354 210 388 198 428 190V260H126Z"
                fill={palette.waveFill}
                fillOpacity="0.58"
                stroke={palette.spray}
                strokeOpacity="0.65"
                strokeWidth="1.5"
              />
              {/* Primary Great Wave swell */}
              <path
                d="M-12 260C28 112 96 36 178 44C218 48 238 80 218 108C194 78 154 82 128 116C106 146 134 186 196 198C268 212 342 174 432 198V260H-12Z"
                fill={palette.waveFill}
                stroke={palette.waveLine}
                strokeWidth="2.4"
              />
              {/* Carved wave rib lines */}
              <path
                d="M18 248C50 144 98 84 166 78"
                stroke={palette.spray}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeOpacity="0.85"
              />
              <path
                d="M46 250C78 172 122 146 186 168"
                stroke={palette.waveLine}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeOpacity="0.8"
              />
              <path
                d="M84 252C122 204 168 200 242 222"
                stroke={palette.spray}
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeOpacity="0.65"
              />
              {/* Foam claws & sea spray droplets */}
              <path
                d="M72 86C112 52 160 44 206 60"
                stroke={palette.foam}
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <path
                d="M174 52C194 56 212 68 220 84"
                stroke={palette.foam}
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <circle cx="228" cy="70" r="3.4" fill={palette.foam} />
              <circle cx="242" cy="84" r="2.6" fill={palette.foam} />
              <circle cx="212" cy="90" r="2.5" fill={palette.foam} />
              <circle cx="196" cy="40" r="2.2" fill={palette.foam} />
              <circle cx="156" cy="42" r="2" fill={palette.foam} />
            </g>
          ) : null}

          {/* Plate 04: Autumn Red Hanko & Edo Cartouche */}
          {plates.hanko ? (
            <g transform={`translate(${dx * 0.7}, ${dx})`}>
              <rect
                x="18"
                y="18"
                width="34"
                height="62"
                rx="2"
                fill="#f2ecbc"
                stroke="#1f1f28"
                strokeWidth="1.5"
              />
              <rect
                x="21"
                y="21"
                width="28"
                height="56"
                rx="1"
                fill="none"
                stroke="#b8ae7a"
                strokeWidth="1"
              />
              <text
                x="35"
                y="43"
                textAnchor="middle"
                fill="#1f1f28"
                fontSize="12"
                fontWeight="700"
                fontFamily="serif"
              >
                富岳
              </text>
              <text
                x="35"
                y="64"
                textAnchor="middle"
                fill="#1f1f28"
                fontSize="12"
                fontWeight="700"
                fontFamily="serif"
              >
                浪墨
              </text>

              {/* Vermilion Square Hanko */}
              <rect x="20" y="90" width="30" height="30" rx="2" fill={palette.hankoBg} />
              <rect
                x="23"
                y="93"
                width="24"
                height="24"
                rx="1"
                fill="none"
                stroke={palette.hankoInk}
                strokeWidth="1.2"
              />
              <text
                x="35"
                y="109"
                textAnchor="middle"
                fill={palette.hankoInk}
                fontSize="10"
                fontWeight="700"
                fontFamily="serif"
              >
                朱印
              </text>
            </g>
          ) : null}

          {/* Kento corner registration crosshair */}
          <path
            d="M398 242H408V232"
            stroke={palette.metaInk}
            strokeOpacity="0.6"
            strokeWidth="1.2"
          />
          <path
            d="M12 242H22M17 237V247"
            stroke={palette.metaInk}
            strokeOpacity="0.6"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      {caption ? (
        <div
          style={{
            borderColor: palette.border,
            color: palette.metaInk,
          }}
          className="knw-mono flex flex-wrap items-center justify-between gap-2 border-t px-3.5 py-2 text-[10.5px]"
        >
          <span>{caption}</span>
          <span>
            {edition.toUpperCase()} · {dx === 0 ? "KENTO LOCKED" : `OFFSET +${dx}PX`}
          </span>
        </div>
      ) : null}
    </div>
  );
}

const KNW_ICON_SPEC: Record<KnwIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.6 },
  sm: { px: 16, stroke: 1.5 },
  md: { px: 18, stroke: 1.5 },
  lg: { px: 22, stroke: 1.4 },
};

export function KnwIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: KnwIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = KNW_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function KnwLoader({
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
      className={`knw-mono inline-flex items-center gap-2 text-xs text-[var(--knw-wave-text)] ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`knw-seal-spin shrink-0 ${dim}`}
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeOpacity="0.24"
          strokeWidth="2.2"
        />
        <path
          d="M12 3a9 9 0 0 1 8.5 6"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

export interface KnwButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "wave" | "carp" | "hanko" | "green" | "surface" | "outline";
  size?: "sm" | "md";
  loading?: boolean;
}

export function KnwButton({
  variant = "wave",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: KnwButtonProps) {
  const sizeClass = size === "sm" ? "h-9 px-3.5 text-xs" : "h-10 px-4 text-xs";
  const variantClass: Record<NonNullable<KnwButtonProps["variant"]>, string> = {
    wave: "border border-[var(--knw-wave-fill)] bg-[var(--knw-wave-fill)] text-[var(--knw-on-wave)] hover:opacity-90 active:scale-[0.99]",
    carp: "border border-[var(--knw-carp-fill)] bg-[var(--knw-carp-fill)] text-[var(--knw-on-carp)] hover:opacity-90 active:scale-[0.99]",
    hanko:
      "border border-[var(--knw-red-fill)] bg-[var(--knw-red-fill)] text-[var(--knw-on-red)] hover:opacity-90 active:scale-[0.99]",
    green:
      "border border-[var(--knw-green-fill)] bg-[var(--knw-green-fill)] text-[var(--knw-on-green)] hover:opacity-90 active:scale-[0.99]",
    surface:
      "border border-[var(--knw-rule-strong)] bg-[var(--knw-bg-elevated)] text-[var(--knw-ink)] hover:border-[var(--knw-wave)] hover:text-[var(--knw-wave-text)]",
    outline:
      "border border-[var(--knw-rule-strong)] bg-transparent text-[var(--knw-ink)] hover:border-[var(--knw-wave)] hover:text-[var(--knw-wave-text)]",
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{ borderRadius: "var(--knw-radius-ctrl)" }}
      className={[
        "knw-transition inline-flex cursor-pointer items-center justify-center gap-1.5 font-semibold whitespace-nowrap select-none",
        variantClass[variant],
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--knw-wave)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <KnwLoader size="xs" className="text-current" /> : null}
      {children}
    </button>
  );
}

export function KnwBadge({
  tone = "wave",
  children,
  className = "",
}: {
  tone?: KnwBadgeTone;
  children: React.ReactNode;
  className?: string;
}) {
  const toneClass: Record<KnwBadgeTone, string> = {
    wave: "border-[var(--knw-wave)]/45 bg-[var(--knw-wave-soft)] text-[var(--knw-wave-text)]",
    spring:
      "border-[var(--knw-spring-blue)]/45 bg-[var(--knw-spring-blue-soft)] text-[var(--knw-spring-blue-text)]",
    carp: "border-[var(--knw-carp)]/45 bg-[var(--knw-carp-soft)] text-[var(--knw-carp-text)]",
    red: "border-[var(--knw-red)]/45 bg-[var(--knw-red-soft)] text-[var(--knw-red-text)]",
    green: "border-[var(--knw-green)]/45 bg-[var(--knw-green-soft)] text-[var(--knw-green-text)]",
    violet:
      "border-[var(--knw-violet)]/45 bg-[var(--knw-violet-soft)] text-[var(--knw-violet-text)]",
    sakura:
      "border-[var(--knw-sakura)]/45 bg-[var(--knw-sakura-soft)] text-[var(--knw-sakura-text)]",
    surimi:
      "border-[var(--knw-surimi)]/45 bg-[var(--knw-surimi-soft)] text-[var(--knw-surimi-text)]",
    neutral:
      "border-[var(--knw-rule-strong)] bg-[var(--knw-bg-elevated)] text-[var(--knw-ink-sub)]",
  };

  return (
    <span
      style={{ borderRadius: "var(--knw-radius-pill)" }}
      className={`knw-mono inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap ${toneClass[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export interface KnwInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export function KnwInput({ label, hint, error, id, className = "", ...props }: KnwInputProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const errId = `${inputId}-err`;

  return (
    <div className="min-w-0 space-y-1.5">
      {label ? (
        <label htmlFor={inputId} className="block text-xs font-medium text-[var(--knw-ink-sub)]">
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : undefined}
        style={{ borderRadius: "var(--knw-radius-ctrl)" }}
        className={[
          "knw-transition h-10 w-full border px-3 text-sm text-[var(--knw-ink)] placeholder:text-[var(--knw-ink-muted)]",
          error
            ? "border-[var(--knw-red)] bg-[var(--knw-red-soft)]"
            : "border-[var(--knw-rule-strong)] bg-[var(--knw-bg-deep)] hover:border-[var(--knw-wave)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--knw-wave)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          className="flex items-center gap-1.5 text-xs font-medium text-[var(--knw-red-text)]"
        >
          <KnwIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p className="text-xs text-[var(--knw-ink-muted)]">{hint}</p>
      ) : null}
    </div>
  );
}

export function KnwToggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <div className="flex min-w-0 items-center justify-between gap-4 py-1.5">
      <div className="min-w-0">
        <div className="text-sm font-medium text-[var(--knw-ink)]">{label}</div>
        {description ? (
          <p className="text-xs leading-relaxed text-[var(--knw-ink-muted)]">{description}</p>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        style={{ borderRadius: "var(--knw-radius-pill)" }}
        className={[
          "knw-transition relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5",
          checked
            ? "border-[var(--knw-wave-fill)] bg-[var(--knw-wave-fill)]"
            : "border-[var(--knw-rule-strong)] bg-[var(--knw-bg-elevated)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--knw-wave)]",
        ].join(" ")}
      >
        <span
          style={{ borderRadius: "var(--knw-radius-pill)" }}
          className={[
            "knw-transition block h-4 w-4",
            checked
              ? "translate-x-5 bg-[var(--knw-on-wave)]"
              : "translate-x-0.5 bg-[var(--knw-ink-muted)]",
          ].join(" ")}
        />
      </button>
    </div>
  );
}

export function KnwTabs<T extends string>({
  items,
  value,
  onChange,
}: {
  items: Array<{ id: T; label: string; count?: number }>;
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div
      role="tablist"
      style={{ borderRadius: "var(--knw-radius-ctrl)" }}
      className="inline-flex max-w-full flex-wrap items-center gap-1 border border-[var(--knw-rule)] bg-[var(--knw-bg-deep)] p-1"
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
            style={{ borderRadius: "var(--knw-radius-ctrl)" }}
            className={[
              "knw-transition inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-xs font-medium whitespace-nowrap",
              active
                ? "bg-[var(--knw-bg-surface)] text-[var(--knw-wave-text)] ring-1 ring-[var(--knw-wave)]/45"
                : "text-[var(--knw-ink-sub)] hover:text-[var(--knw-ink)]",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--knw-wave)]",
            ].join(" ")}
          >
            <span>{item.label}</span>
            {typeof item.count === "number" ? (
              <span className="knw-mono text-[11px] text-[var(--knw-ink-muted)]">{item.count}</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

const KNW_LUA_TONE: Record<KnwLuaTone, string> = {
  plain: "text-[var(--knw-ink)]",
  wave: "text-[var(--knw-wave-text)]",
  spring: "text-[var(--knw-spring-blue-text)]",
  carp: "text-[var(--knw-carp-text)]",
  red: "text-[var(--knw-red-text)]",
  green: "text-[var(--knw-green-text)]",
  violet: "text-[var(--knw-violet-text)]",
  sakura: "text-[var(--knw-sakura-text)]",
  surimi: "text-[var(--knw-surimi-text)]",
  muted: "text-[var(--knw-ink-muted)]",
};

export function KnwLuaWindow({
  filename,
  tag,
  lines,
}: {
  filename: string;
  tag?: string;
  lines: KnwLuaLine[];
}) {
  return (
    <div className="knw-panel-deep min-w-0 overflow-hidden">
      <div className="flex items-center justify-between gap-2 border-b border-[var(--knw-rule)] bg-[var(--knw-bg-elevated)] px-3.5 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <KnwIcon icon={Code2} size="xs" className="text-[var(--knw-wave-text)]" />
          <span className="knw-mono truncate text-xs font-medium text-[var(--knw-ink)]">
            {filename}
          </span>
        </div>
        {tag ? (
          <span className="knw-mono shrink-0 text-[10px] tracking-[0.12em] text-[var(--knw-carp-text)] uppercase">
            {tag}
          </span>
        ) : null}
      </div>
      <div className="knw-mono overflow-x-auto p-3.5 text-xs leading-relaxed">
        <div className="min-w-max space-y-1">
          {lines.map((line, i) => (
            <div key={i} className="flex gap-3">
              <span className="w-5 shrink-0 text-right text-[var(--knw-ink-muted)] select-none">
                {i + 1}
              </span>
              <span className="whitespace-pre">
                {line.tokens.map((tok, j) => (
                  <span key={j} className={KNW_LUA_TONE[tok.tone ?? "plain"]}>
                    {tok.text}
                  </span>
                ))}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive Tri-Edition Comparator displaying Kanagawa Wave, Dragon, and Lotus
 * in their genuine canonical hex surfaces.
 */
export function KnwEditionStrip({
  value,
  onChange,
  locale = "zh",
}: {
  value: KnwEdition;
  onChange: (next: KnwEdition) => void;
  locale?: KnwLocale;
}) {
  const isZh = locale === "zh";
  const editions: Array<{
    id: KnwEdition;
    title: string;
    subtitle: { zh: string; en: string };
    bgVar: string;
    surfaceVar: string;
    fg: string;
    accent: string;
    hex: string;
    kanji: string;
  }> = [
    {
      id: "wave",
      title: "Wave",
      subtitle: { zh: "默认松烟浪蓝暗调", en: "Default Sumi Ink Dark" },
      bgVar: "var(--knw-wave-canvas)",
      surfaceVar: "var(--knw-wave-surface)",
      fg: "#dcd7ba",
      accent: "#7e9cd8",
      hex: "#1f1f28",
      kanji: "浪",
    },
    {
      id: "dragon",
      title: "Dragon",
      subtitle: { zh: "玄龙深夜炭墨暗调", en: "Deep Dragon Late-Night" },
      bgVar: "var(--knw-dragon-canvas)",
      surfaceVar: "var(--knw-dragon-surface)",
      fg: "#c5c9c5",
      accent: "#c4b28a",
      hex: "#181616",
      kanji: "龍",
    },
    {
      id: "lotus",
      title: "Lotus",
      subtitle: { zh: "莲纸暖光和纸浅调", en: "Warm Lotus Washi Light" },
      bgVar: "var(--knw-lotus-canvas)",
      surfaceVar: "var(--knw-lotus-surface)",
      fg: "#1f1f28",
      accent: "#355387",
      hex: "#f2ecbc",
      kanji: "蓮",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {editions.map((ed) => {
        const active = value === ed.id;
        return (
          <button
            key={ed.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(ed.id)}
            style={{
              backgroundColor: ed.bgVar,
              color: ed.fg,
              borderColor: active ? ed.accent : "var(--knw-rule-strong)",
              borderRadius: "var(--knw-radius-card)",
              boxShadow: active ? `0 0 0 2px ${ed.accent}` : "none",
            }}
            className="knw-transition flex cursor-pointer flex-col justify-between gap-3 border p-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--knw-wave)]"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  style={{
                    backgroundColor: ed.surfaceVar,
                    color: ed.accent,
                    borderColor: ed.accent,
                  }}
                  className="knw-display inline-flex h-7 w-7 items-center justify-center rounded-[3px] border text-sm font-bold"
                >
                  {ed.kanji}
                </span>
                <div>
                  <div className="knw-display text-sm font-semibold">{ed.title}</div>
                  <div className="text-[11px] opacity-80">
                    {isZh ? ed.subtitle.zh : ed.subtitle.en}
                  </div>
                </div>
              </div>
              <span
                style={{ color: ed.accent }}
                className="knw-mono text-[10.5px] font-semibold uppercase"
              >
                {ed.hex}
              </span>
            </div>

            <div
              style={{ backgroundColor: ed.surfaceVar }}
              className="knw-mono flex items-center justify-between rounded-[3px] px-2.5 py-1.5 text-[10.5px]"
            >
              <span>theme = &quot;{ed.id}&quot;</span>
              <span style={{ color: ed.accent }}>{active ? "● ACTIVE" : "○ PREVIEW"}</span>
            </div>
          </button>
        );
      })}
    </div>
  );
}

export default function KanagawaWavePrimitives({ locale = "zh" }: { locale?: KnwLocale }) {
  const isZh = locale === "zh";
  const [tab, setTab] = React.useState<"palette" | "plates" | "controls" | "motion">("palette");
  const [edition, setEdition] = React.useState<KnwEdition>("wave");
  const [plates, setPlates] = React.useState<KnwPlateLayers>({
    sumi: true,
    wave: true,
    carp: true,
    hanko: true,
  });
  const [offsetPx, setOffsetPx] = React.useState(0);
  const [selectedSwatch, setSelectedSwatch] = React.useState("--knw-wave");
  const [loading, setLoading] = React.useState(false);
  const [dimInactive, setDimInactive] = React.useState(true);
  const [undercurl, setUndercurl] = React.useState(true);
  const [plateId, setPlateId] = React.useState("KNW-036");
  const [plateError, setPlateError] = React.useState("");
  const [replayKey, setReplayKey] = React.useState(0);

  const checkPlate = (val: string) => {
    setPlateId(val);
    if (!/^KNW-[0-9]{3,}$/i.test(val.trim())) {
      setPlateError(
        isZh
          ? "版画编号须以 KNW- 开头并接三位数字（如 KNW-036）。"
          : "Plate number must begin with KNW- followed by 3+ digits (e.g. KNW-036)."
      );
    } else {
      setPlateError("");
    }
  };

  const handlePress = () => {
    setLoading(true);
    window.setTimeout(() => setLoading(false), 650);
  };

  const togglePlate = (key: keyof KnwPlateLayers) => {
    setPlates((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const SWATCHES = [
    {
      token: "--knw-bg",
      label: "Sumi / Washi",
      darkHex: "#1f1f28",
      lightHex: "#f2ecbc",
      role: { zh: "主画布底色", en: "Primary canvas" },
    },
    {
      token: "--knw-bg-deep",
      label: "Sumi Ink 0",
      darkHex: "#16161d",
      lightHex: "#e5dca4",
      role: { zh: "沉降代码槽", en: "Recessed code well" },
    },
    {
      token: "--knw-bg-surface",
      label: "Sumi Ink 4",
      darkHex: "#2a2a37",
      lightHex: "#fbf7df",
      role: { zh: "木刻卡片层", en: "Card sheet layer" },
    },
    {
      token: "--knw-bg-elevated",
      label: "Sumi Ink 5",
      darkHex: "#363646",
      lightHex: "#ebe3b2",
      role: { zh: "表头与控件槽", en: "Headers & tracks" },
    },
    {
      token: "--knw-wave",
      label: "Crystal Blue",
      darkHex: "#7e9cd8",
      lightHex: "#4d699b",
      role: { zh: "主浪蓝与函数名", en: "Wave blue & functions" },
    },
    {
      token: "--knw-spring-blue",
      label: "Spring Blue",
      darkHex: "#7fb4ca",
      lightHex: "#597b75",
      role: { zh: "春泉青与属性字段", en: "Sea spray & fields" },
    },
    {
      token: "--knw-carp",
      label: "Carp Yellow",
      darkHex: "#e6c384",
      lightHex: "#b98d7b",
      role: { zh: "锦鲤金与月色常量", en: "Edo moon & constants" },
    },
    {
      token: "--knw-red",
      label: "Autumn Red",
      darkHex: "#c34043",
      lightHex: "#c84053",
      role: { zh: "秋朱印章与报错", en: "Hanko stamp & errors" },
    },
    {
      token: "--knw-green",
      label: "Spring Green",
      darkHex: "#98bb6c",
      lightHex: "#6f894e",
      role: { zh: "新绿与字符串字面量", en: "Moss green & strings" },
    },
    {
      token: "--knw-violet",
      label: "Oni Violet",
      darkHex: "#957fb8",
      lightHex: "#624c83",
      role: { zh: "鬼堇紫与控制关键字", en: "Oni violet & keywords" },
    },
    {
      token: "--knw-sakura",
      label: "Sakura Pink",
      darkHex: "#d27e99",
      lightHex: "#b35b79",
      role: { zh: "樱花数值与数字常量", en: "Sakura numeric tokens" },
    },
    {
      token: "--knw-surimi",
      label: "Surimi Orange",
      darkHex: "#ffa066",
      lightHex: "#cc6d00",
      role: { zh: "暖橙布尔与提示标签", en: "Surimi booleans & tags" },
    },
  ];

  const activeSwatch = SWATCHES.find((s) => s.token === selectedSwatch) ?? SWATCHES[4];

  const LUA_SAMPLE: KnwLuaLine[] = [
    { tokens: [{ text: "-- kanagawa.nvim mineral pigment setup", tone: "muted" }] },
    {
      tokens: [
        { text: "require", tone: "wave" },
        { text: "(", tone: "plain" },
        { text: '"kanagawa"', tone: "green" },
        { text: ").", tone: "plain" },
        { text: "setup", tone: "wave" },
        { text: "({", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: "  theme", tone: "spring" },
        { text: " = ", tone: "muted" },
        { text: `"${edition}"`, tone: "carp" },
        { text: ",", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  dimInactive", tone: "spring" },
        { text: " = ", tone: "muted" },
        { text: String(dimInactive), tone: "surimi" },
        { text: ", ", tone: "muted" },
        { text: "undercurl", tone: "spring" },
        { text: " = ", tone: "muted" },
        { text: String(undercurl), tone: "sakura" },
        { text: ",", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  background", tone: "spring" },
        { text: " = { ", tone: "plain" },
        { text: "dark", tone: "violet" },
        { text: " = ", tone: "muted" },
        { text: '"wave"', tone: "green" },
        { text: ", ", tone: "muted" },
        { text: "light", tone: "violet" },
        { text: " = ", tone: "muted" },
        { text: '"lotus"', tone: "carp" },
        { text: " },", tone: "plain" },
      ],
    },
    { tokens: [{ text: "})", tone: "plain" }] },
  ];

  return (
    <div className="knw-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        <header className="knw-kento-frame flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3.5">
            <KnwWaveMark className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="knw-display text-xl font-semibold text-[var(--knw-ink)]">
                  {isZh ? "神奈川浪墨原语实验室" : "Kanagawa Wave Primitives Lab"}
                </h1>
                <KnwHankoSeal label="浪墨" size="sm" />
                <KnwBadge tone="carp">TN-THEME-054</KnwBadge>
              </div>
              <p className="mt-1 text-xs text-[var(--knw-ink-sub)]">
                {isZh
                  ? "Sumi Ink 松烟墨、Dragon 玄龙与 Lotus 莲纸三版矿物色板、四色套版工坊与七态边界控件。"
                  : "Sumi Ink Wave, Dragon & Lotus Washi mineral tokens, 4-plate registration lab, and 7-state controls."}
              </p>
            </div>
          </div>
          <KnwTabs
            value={tab}
            onChange={setTab}
            items={[
              { id: "palette", label: isZh ? "矿物色板" : "Palette", count: 12 },
              { id: "plates", label: isZh ? "木刻套版" : "Plates", count: 4 },
              { id: "controls", label: isZh ? "七态控件" : "Controls" },
              { id: "motion", label: isZh ? "图标与动效" : "Motion" },
            ]}
          />
        </header>

        {tab === "palette" ? (
          <div className="space-y-5">
            <KnwEditionStrip value={edition} onChange={setEdition} locale={locale} />

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <KnwKentoCard
                title={isZh ? "浮世绘十二色矿物与和纸色阶" : "Twelve Edo Mineral & Washi Tokens"}
                meta="CLICK TO INSPECT"
                className="lg:col-span-7"
              >
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {SWATCHES.map((sw) => {
                    const isSel = selectedSwatch === sw.token;
                    return (
                      <button
                        key={sw.token}
                        type="button"
                        onClick={() => setSelectedSwatch(sw.token)}
                        style={{ borderRadius: "var(--knw-radius-ctrl)" }}
                        className={[
                          "knw-transition min-w-0 cursor-pointer border bg-[var(--knw-bg-deep)] p-2.5 text-left",
                          isSel
                            ? "border-[var(--knw-wave)] ring-1 ring-[var(--knw-wave)]/50"
                            : "border-[var(--knw-rule)] hover:border-[var(--knw-wave)]/60",
                        ].join(" ")}
                      >
                        <div
                          style={{
                            backgroundColor: `var(${sw.token})`,
                            borderRadius: "var(--knw-radius-ctrl)",
                          }}
                          className="h-9 w-full border border-[var(--knw-rule-strong)]"
                        />
                        <div className="mt-2 truncate text-xs font-medium text-[var(--knw-ink)]">
                          {sw.label}
                        </div>
                        <div className="knw-mono truncate text-[10px] text-[var(--knw-ink-muted)]">
                          {sw.darkHex} / {sw.lightHex}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </KnwKentoCard>

              <div className="min-w-0 space-y-4 lg:col-span-5">
                <KnwKentoCard title={activeSwatch.label} meta={activeSwatch.token} hanko="色票">
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-2.5 text-xs">
                      <div className="knw-panel-deep p-2.5">
                        <div className="knw-mono text-[10px] text-[var(--knw-ink-muted)]">
                          WAVE DARK (.dark)
                        </div>
                        <div className="mt-1 flex items-center gap-2">
                          <span
                            style={{ backgroundColor: activeSwatch.darkHex }}
                            className="h-4 w-4 rounded-[2px] border border-[var(--knw-rule-strong)]"
                          />
                          <span className="knw-mono font-semibold text-[var(--knw-ink)]">
                            {activeSwatch.darkHex}
                          </span>
                        </div>
                      </div>
                      <div className="knw-panel-deep p-2.5">
                        <div className="knw-mono text-[10px] text-[var(--knw-ink-muted)]">
                          LOTUS LIGHT (:root)
                        </div>
                        <div className="mt-1 flex items-center gap-2">
                          <span
                            style={{ backgroundColor: activeSwatch.lightHex }}
                            className="h-4 w-4 rounded-[2px] border border-[var(--knw-rule-strong)]"
                          />
                          <span className="knw-mono font-semibold text-[var(--knw-ink)]">
                            {activeSwatch.lightHex}
                          </span>
                        </div>
                      </div>
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--knw-ink-sub)]">
                      {isZh ? activeSwatch.role.zh : activeSwatch.role.en}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      <KnwBadge tone="wave">{isZh ? "波蓝" : "Crystal Blue"}</KnwBadge>
                      <KnwBadge tone="spring">{isZh ? "春泉青" : "Spring Blue"}</KnwBadge>
                      <KnwBadge tone="carp">{isZh ? "锦鲤金" : "Carp Yellow"}</KnwBadge>
                      <KnwBadge tone="red">{isZh ? "秋朱印" : "Autumn Red"}</KnwBadge>
                      <KnwBadge tone="green">{isZh ? "新绿" : "Spring Green"}</KnwBadge>
                      <KnwBadge tone="violet">{isZh ? "鬼堇紫" : "Oni Violet"}</KnwBadge>
                      <KnwBadge tone="sakura">{isZh ? "樱粉" : "Sakura"}</KnwBadge>
                      <KnwBadge tone="surimi">{isZh ? "暖橙" : "Surimi"}</KnwBadge>
                    </div>
                  </div>
                </KnwKentoCard>

                <KnwLuaWindow filename="kanagawa.lua" tag="NEOVIM" lines={LUA_SAMPLE} />
              </div>
            </div>
          </div>
        ) : null}

        {tab === "plates" ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <KnwWoodblockPlate
                edition={edition}
                plates={plates}
                misregisterPx={offsetPx}
                caption={
                  isZh
                    ? "富岳浪墨 · 实时四道樱木套色对位试印"
                    : "Fugaku Wave · Live 4-Block Registration Proof"
                }
              />
            </div>

            <KnwKentoCard
              title={isZh ? "四道套色木刻版开关" : "Four-Plate Ink Separation"}
              meta="KENTO LAB"
              hanko="校版"
              className="lg:col-span-5"
            >
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { key: "sumi", zh: "01 松烟主线版", en: "01 Sumi Key Block" },
                      { key: "wave", zh: "02 普鲁士浪蓝版", en: "02 Prussian Wave" },
                      { key: "carp", zh: "03 锦鲤月色版", en: "03 Carp Moon Wash" },
                      { key: "hanko", zh: "04 秋朱落款印", en: "04 Autumn Hanko" },
                    ] as const
                  ).map((item) => (
                    <KnwButton
                      key={item.key}
                      size="sm"
                      variant={plates[item.key] ? "wave" : "outline"}
                      aria-pressed={plates[item.key]}
                      onClick={() => togglePlate(item.key)}
                      className="justify-start"
                    >
                      <KnwIcon icon={Eye} size="xs" />
                      <span>{isZh ? item.zh : item.en}</span>
                    </KnwButton>
                  ))}
                </div>

                <div className="knw-panel-deep space-y-2 p-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[var(--knw-ink)]">
                      {isZh ? "套印偏移模拟 (Kento Misregistration)" : "Kento Registration Offset"}
                    </span>
                    <span className="knw-mono font-semibold text-[var(--knw-carp-text)]">
                      +{offsetPx}px
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {[0, 1, 2, 3, 4].map((px) => (
                      <KnwButton
                        key={px}
                        size="sm"
                        variant={offsetPx === px ? "carp" : "outline"}
                        onClick={() => setOffsetPx(px)}
                      >
                        {px === 0 ? (isZh ? "精确套准" : "Locked 0px") : `+${px}px`}
                      </KnwButton>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {(["wave", "dragon", "lotus"] as const).map((ed) => (
                    <KnwButton
                      key={ed}
                      size="sm"
                      variant={edition === ed ? "hanko" : "surface"}
                      onClick={() => setEdition(ed)}
                    >
                      {ed.toUpperCase()}
                    </KnwButton>
                  ))}
                </div>
              </div>
            </KnwKentoCard>
          </div>
        ) : null}

        {tab === "controls" ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <KnwKentoCard
              title={isZh ? "浪蓝与朱印动作按钮" : "Wave & Hanko Action Controls"}
              meta="7 STATES"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2.5">
                  <KnwButton variant="wave" loading={loading} onClick={handlePress}>
                    <KnwIcon icon={Waves} size="xs" />
                    {isZh ? "套印校版" : "Proof Plate"}
                  </KnwButton>
                  <KnwButton variant="carp">{isZh ? "锦鲤金" : "Carp Gold"}</KnwButton>
                  <KnwButton variant="hanko">{isZh ? "钤朱印" : "Hanko Seal"}</KnwButton>
                  <KnwButton variant="green">{isZh ? "定版" : "Approve"}</KnwButton>
                  <KnwButton variant="surface">{isZh ? "次级" : "Surface"}</KnwButton>
                  <KnwButton variant="outline" disabled>
                    {isZh ? "禁用" : "Disabled"}
                  </KnwButton>
                </div>
                <div className="divide-y divide-[var(--knw-rule-faint)] border-t border-[var(--knw-rule)] pt-3">
                  <KnwToggle
                    checked={dimInactive}
                    onChange={setDimInactive}
                    label={isZh ? "柔暗非活动分屏窗口" : "Dim Inactive Editor Splits"}
                    description={
                      isZh
                        ? "将非聚焦窗口降阶至 sumiInk0 深松烟墨，突出主阅读缓冲区。"
                        : "Recesses unfocused buffers to sumiInk0 so active prose stays unmistakable."
                    }
                  />
                  <KnwToggle
                    checked={undercurl}
                    onChange={setUndercurl}
                    label={isZh ? "波浪线 LSP 诊断提示" : "Wave Undercurl Diagnostics"}
                    description={
                      isZh
                        ? "以秋朱红与锦鲤金细波浪线标记语义诊断，保持行间清朗。"
                        : "Marks LSP errors & warnings with delicate Autumn Red and Carp Yellow curls."
                    }
                  />
                </div>
              </div>
            </KnwKentoCard>

            <KnwKentoCard
              title={isZh ? "木刻版号校验与报错态" : "Plate Registration Validation"}
              meta="ARIA-INVALID"
            >
              <div className="space-y-4">
                <KnwInput
                  label={
                    isZh
                      ? "套色木刻版号（编辑触发朱红校验）"
                      : "Woodblock Plate ID (Edit to Test Error)"
                  }
                  value={plateId}
                  onChange={(e) => checkPlate(e.target.value)}
                  error={plateError}
                  hint={
                    isZh
                      ? "输入非 KNW- 三位数字格式即可预览 aria-invalid 与秋朱红报错。"
                      : "Remove the KNW- prefix to preview accessible Autumn Red error state."
                  }
                />
                <div className="flex flex-wrap gap-2">
                  <KnwButton size="sm" variant="surface" onClick={() => checkPlate("ERR")}>
                    {isZh ? "触发校验错误" : "Trigger Error"}
                  </KnwButton>
                  <KnwButton size="sm" variant="outline" onClick={() => checkPlate("KNW-036")}>
                    <KnwIcon icon={RotateCcw} size="xs" />
                    {isZh ? "恢复有效版号" : "Restore Valid"}
                  </KnwButton>
                </div>
              </div>
            </KnwKentoCard>
          </div>
        ) : null}

        {tab === "motion" ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <KnwKentoCard
              title={isZh ? "1.5px 木刻工艺图标组" : "1.5px Printmaking Icon Suite"}
              meta="CHISEL STROKE"
            >
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
                {[
                  { icon: Waves, label: "Wave" },
                  { icon: Brush, label: "Sumi" },
                  { icon: Layers, label: "Plates" },
                  { icon: Palette, label: "Mineral" },
                  { icon: ScrollText, label: "Washi" },
                  { icon: Compass, label: "Kento" },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{ borderRadius: "var(--knw-radius-ctrl)" }}
                    className="flex flex-col items-center gap-2 border border-[var(--knw-rule)] bg-[var(--knw-bg-deep)] p-3"
                  >
                    <KnwIcon icon={item.icon} size="md" className="text-[var(--knw-wave-text)]" />
                    <span className="knw-mono text-[10.5px] text-[var(--knw-ink-muted)]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </KnwKentoCard>

            <KnwKentoCard
              title={isZh ? "墨韵落纸缓停演示" : "Sumi Ink Settle Motion Lab"}
              meta="380MS EASE-WAVE"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <KnwBadge tone="spring">
                    <KnwIcon icon={Sparkles} size="xs" />
                    cubic-bezier(0.22, 1, 0.36, 1)
                  </KnwBadge>
                  <KnwButton size="sm" variant="surface" onClick={() => setReplayKey((k) => k + 1)}>
                    <KnwIcon icon={Check} size="xs" />
                    {isZh ? "重播" : "Replay"}
                  </KnwButton>
                </div>
                <div
                  key={replayKey}
                  className="knw-ink-settle knw-panel-deep flex items-center justify-between gap-3 p-4"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-[var(--knw-ink)]">
                      {isZh ? "380ms 浪峰落墨曲线" : "380ms Grounded Ink Settle"}
                    </div>
                    <p className="knw-mono mt-1 text-xs text-[var(--knw-ink-muted)]">
                      140ms tap · 230ms glide · 380ms settle
                    </p>
                  </div>
                  <KnwLoader size="sm" label={isZh ? "套色中" : "Inking"} />
                </div>
              </div>
            </KnwKentoCard>
          </div>
        ) : null}
      </div>
    </div>
  );
}
