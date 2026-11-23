import * as React from "react";
import {
  AlertTriangle,
  Disc3,
  Gamepad2,
  Heart,
  Play,
  RotateCcw,
  Save,
  Shield,
  Sparkles,
  Swords,
  Trophy,
  Volume2,
  Zap,
} from "lucide-react";

export type PxlCartridge = "auto" | "nes" | "dmg" | "manual";
export type PxlLocale = "zh" | "en";
export type PxlTone = "red" | "gold" | "green" | "blue" | "neutral";
export type PxlSpriteKind =
  | "heart-full"
  | "heart-half"
  | "heart-empty"
  | "coin"
  | "sword"
  | "shield"
  | "potion"
  | "key"
  | "gem"
  | "trophy"
  | "cartridge"
  | "hero"
  | "sage"
  | "forge";

const CARTRIDGE_CLASS: Record<PxlCartridge, string> = {
  auto: "",
  nes: "pxl-cart-nes",
  dmg: "pxl-cart-dmg",
  manual: "pxl-cart-manual",
};

/**
 * Root 8-Bit Pixel Arcade Shell.
 * When cartridge="auto", Light Mode renders Light Pixel Manual (#f8f5e4)
 * and Dark Mode renders NES Arcade (#14121d). Explicit cartridges override live.
 */
export function PxlShell({
  cartridge = "auto",
  dotGrid = true,
  children,
  className = "",
}: {
  cartridge?: PxlCartridge;
  dotGrid?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const cartClass = CARTRIDGE_CLASS[cartridge];

  return (
    <div
      className={`pxl-root ${cartClass} ${
        dotGrid ? "pxl-dot-backdrop" : ""
      } relative min-h-full w-full overflow-x-hidden ${className}`}
    >
      <div className="relative z-10 min-w-0">{children}</div>
    </div>
  );
}

/**
 * Discrete 4-pip 8-bit cartridge loading indicator (strict steps(1, end)).
 */
export function PxlLoader({
  label,
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <span
      role="status"
      aria-live="polite"
      className={`pxl-ui inline-flex items-center gap-2 text-[11px] font-bold uppercase text-[var(--pxl-gold-text)] ${className}`}
    >
      <span className="inline-flex items-center gap-1" aria-hidden="true">
        {[0, 160, 320, 480].map((delay) => (
          <span
            key={delay}
            style={{ animationDelay: `${delay}ms` }}
            className="pxl-load-pip inline-block h-2 w-2 bg-current"
          />
        ))}
      </span>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

/**
 * 0px Pixel Border Form Input with accessible error feedback (aria-invalid & role="alert").
 */
export interface PxlInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export function PxlInput({
  id,
  label,
  error,
  hint,
  className = "",
  ...props
}: PxlInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0 space-y-1.5">
      {label ? (
        <label
          htmlFor={inputId}
          className="pxl-ui block text-[11px] font-bold uppercase text-[var(--pxl-ink-secondary)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        style={{
          backgroundColor: "var(--pxl-surface)",
          borderColor: error ? "var(--pxl-red)" : "var(--pxl-border)",
          color: "var(--pxl-ink)",
        }}
        className={`pxl-display w-full border-2 px-2.5 py-2 text-xs font-bold uppercase placeholder:text-[var(--pxl-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pxl-gold)] disabled:cursor-not-allowed disabled:opacity-45 ${className}`}
        {...props}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="pxl-ui inline-flex items-start gap-1.5 text-[11px] font-bold uppercase text-[var(--pxl-red-text)]"
        >
          <AlertTriangle size={13} strokeWidth={2} className="pxl-icon-crisp mt-0.5 shrink-0" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="text-[11px] text-[var(--pxl-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Crisp-Edge Integer-Grid 8-Bit SVG Pixel Sprites (Palette-Aware across NES / DMG / Manual).
 */
export function PxlSprite({
  kind,
  size = 24,
  className = "",
}: {
  kind: PxlSpriteKind;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {kind === "heart-full" ? (
        <g>
          <path
            d="M2 2h3v1h2V2h3v1h1v4h-1v1H9v1H8v1H7v1H5v-1H4V9H3V8H2V7H1V3h1z"
            fill="var(--pxl-border)"
          />
          <path
            d="M2 3h3v1h2V3h3v3H9v1H8v1H7v1H5V8H4V7H3V6H2z"
            fill="var(--pxl-red)"
          />
          <rect x="3" y="4" width="1" height="1" fill="var(--pxl-red-ink)" />
        </g>
      ) : null}

      {kind === "heart-half" ? (
        <g>
          <path
            d="M2 2h3v1h2V2h3v1h1v4h-1v1H9v1H8v1H7v1H5v-1H4V9H3V8H2V7H1V3h1z"
            fill="var(--pxl-border)"
          />
          <path
            d="M2 3h3v1h1v5H5V8H4V7H3V6H2z"
            fill="var(--pxl-red)"
          />
          <path
            d="M6 4h1V3h3v3H9v1H8v1H7v1H6z"
            fill="var(--pxl-surface)"
          />
          <rect x="3" y="4" width="1" height="1" fill="var(--pxl-red-ink)" />
        </g>
      ) : null}

      {kind === "heart-empty" ? (
        <g>
          <path
            d="M2 2h3v1h2V2h3v1h1v4h-1v1H9v1H8v1H7v1H5v-1H4V9H3V8H2V7H1V3h1z"
            fill="var(--pxl-border-muted)"
          />
          <path
            d="M2 3h3v1h2V3h3v3H9v1H8v1H7v1H5V8H4V7H3V6H2z"
            fill="var(--pxl-bg)"
          />
        </g>
      ) : null}

      {kind === "coin" ? (
        <g>
          <path
            d="M4 1h4v1h1v1h1v6H9v1H8v1H4v-1H3V9H2V3h1V2h1z"
            fill="var(--pxl-border)"
          />
          <path
            d="M4 2h4v1h1v6H8v1H4V9H3V3h1z"
            fill="var(--pxl-gold)"
          />
          <rect x="5" y="3" width="2" height="6" fill="var(--pxl-gold-ink)" />
          <rect x="4" y="3" width="1" height="2" fill="var(--pxl-bevel-light)" />
        </g>
      ) : null}

      {kind === "sword" ? (
        <g>
          <rect x="8" y="1" width="3" height="3" fill="var(--pxl-blue)" />
          <rect x="7" y="3" width="2" height="2" fill="var(--pxl-blue)" />
          <rect x="5" y="5" width="3" height="2" fill="var(--pxl-blue)" />
          <rect x="4" y="6" width="2" height="2" fill="var(--pxl-gold)" />
          <rect x="2" y="5" width="2" height="1" fill="var(--pxl-gold)" />
          <rect x="6" y="9" width="1" height="2" fill="var(--pxl-gold)" />
          <rect x="2" y="8" width="2" height="2" fill="var(--pxl-red)" />
          <rect x="1" y="9" width="2" height="2" fill="var(--pxl-border)" />
        </g>
      ) : null}

      {kind === "shield" ? (
        <g>
          <path
            d="M2 1h8v6H9v2H8v1H7v1H5v-1H4V9H3V7H2z"
            fill="var(--pxl-border)"
          />
          <path
            d="M3 2h6v5H8v2H7v1H5V9H4V7H3z"
            fill="var(--pxl-blue)"
          />
          <rect x="5" y="3" width="2" height="6" fill="var(--pxl-gold)" />
          <rect x="3" y="4" width="6" height="2" fill="var(--pxl-gold)" />
        </g>
      ) : null}

      {kind === "potion" ? (
        <g>
          <rect x="4" y="1" width="4" height="2" fill="var(--pxl-gold)" />
          <rect x="5" y="3" width="2" height="2" fill="var(--pxl-border)" />
          <path
            d="M3 5h6v1h1v4H9v1H3v-1H2V6h1z"
            fill="var(--pxl-border)"
          />
          <rect x="3" y="6" width="6" height="4" fill="var(--pxl-green)" />
          <rect x="4" y="6" width="1" height="2" fill="var(--pxl-bevel-light)" />
        </g>
      ) : null}

      {kind === "key" ? (
        <g>
          <rect x="2" y="3" width="4" height="4" fill="var(--pxl-gold)" />
          <rect x="3" y="4" width="2" height="2" fill="var(--pxl-bg)" />
          <rect x="6" y="4" width="5" height="2" fill="var(--pxl-gold)" />
          <rect x="8" y="6" width="1" height="2" fill="var(--pxl-gold)" />
          <rect x="10" y="6" width="1" height="3" fill="var(--pxl-gold)" />
        </g>
      ) : null}

      {kind === "gem" ? (
        <g>
          <path
            d="M4 1h4v1h1v1h1v3H9v2H8v1H7v2H5V9H4V8H3V6H2V3h1V2h1z"
            fill="var(--pxl-border)"
          />
          <path
            d="M4 2h4v1h1v3H8v2H7v2H5V8H4V6H3V3h1z"
            fill="var(--pxl-blue)"
          />
          <rect x="4" y="3" width="2" height="2" fill="var(--pxl-bevel-light)" />
        </g>
      ) : null}

      {kind === "trophy" ? (
        <g>
          <rect x="3" y="1" width="6" height="5" fill="var(--pxl-gold)" />
          <rect x="1" y="2" width="2" height="3" fill="var(--pxl-gold)" />
          <rect x="9" y="2" width="2" height="3" fill="var(--pxl-gold)" />
          <rect x="4" y="6" width="4" height="2" fill="var(--pxl-gold)" />
          <rect x="5" y="8" width="2" height="2" fill="var(--pxl-border)" />
          <rect x="3" y="10" width="6" height="1" fill="var(--pxl-border)" />
        </g>
      ) : null}

      {kind === "cartridge" ? (
        <g>
          <rect x="1" y="1" width="10" height="10" fill="var(--pxl-border)" />
          <rect x="2" y="2" width="8" height="8" fill="var(--pxl-surface-alt)" />
          <rect x="3" y="3" width="6" height="4" fill="var(--pxl-red)" />
          <rect x="4" y="4" width="4" height="2" fill="var(--pxl-gold)" />
          <rect x="3" y="8" width="6" height="1" fill="var(--pxl-border)" />
        </g>
      ) : null}

      {kind === "hero" ? (
        <g>
          <rect x="3" y="1" width="6" height="2" fill="var(--pxl-red)" />
          <rect x="2" y="3" width="8" height="2" fill="var(--pxl-gold)" />
          <rect x="3" y="5" width="6" height="3" fill="var(--pxl-bevel-light)" />
          <rect x="4" y="5" width="1" height="2" fill="var(--pxl-border)" />
          <rect x="7" y="5" width="1" height="2" fill="var(--pxl-border)" />
          <rect x="2" y="8" width="8" height="3" fill="var(--pxl-blue)" />
          <rect x="4" y="9" width="4" height="2" fill="var(--pxl-gold)" />
        </g>
      ) : null}

      {kind === "sage" ? (
        <g>
          <rect x="4" y="1" width="4" height="2" fill="var(--pxl-green)" />
          <rect x="2" y="3" width="8" height="2" fill="var(--pxl-green)" />
          <rect x="3" y="5" width="6" height="3" fill="var(--pxl-bevel-light)" />
          <rect x="4" y="5" width="1" height="1" fill="var(--pxl-border)" />
          <rect x="7" y="5" width="1" height="1" fill="var(--pxl-border)" />
          <rect x="3" y="7" width="6" height="2" fill="var(--pxl-gold)" />
          <rect x="2" y="9" width="8" height="2" fill="var(--pxl-green)" />
        </g>
      ) : null}

      {kind === "forge" ? (
        <g>
          <rect x="2" y="2" width="8" height="7" fill="var(--pxl-border)" />
          <rect x="3" y="3" width="6" height="5" fill="var(--pxl-blue)" />
          <rect x="4" y="4" width="1" height="2" fill="var(--pxl-gold)" />
          <rect x="7" y="4" width="1" height="2" fill="var(--pxl-gold)" />
          <rect x="4" y="7" width="4" height="1" fill="var(--pxl-red)" />
          <rect x="3" y="9" width="6" height="2" fill="var(--pxl-red)" />
        </g>
      ) : null}
    </svg>
  );
}

/**
 * Live Cartridge Palette Switcher Toolbar (AUTO / NES / DMG-01 / MANUAL).
 */
export function PxlCartridgeBar({
  cartridge,
  onCartridgeChange,
  dotGrid,
  onDotGridToggle,
  locale = "zh",
  romTitle,
}: {
  cartridge: PxlCartridge;
  onCartridgeChange: (next: PxlCartridge) => void;
  dotGrid?: boolean;
  onDotGridToggle?: () => void;
  locale?: PxlLocale;
  romTitle?: string;
}) {
  const isZh = locale === "zh";
  const modes: { id: PxlCartridge; label: string; dot: string }[] = [
    { id: "auto", label: isZh ? "自动" : "AUTO", dot: "var(--pxl-gold)" },
    { id: "nes", label: "NES", dot: "#e52521" },
    { id: "dmg", label: "DMG-01", dot: "#8bac0f" },
    { id: "manual", label: isZh ? "说明书" : "MANUAL", dot: "#f8f5e4" },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--pxl-hud-bg)",
        color: "var(--pxl-hud-ink)",
        borderColor: "var(--pxl-border)",
      }}
      className="border-b-4 px-3 py-2.5 sm:px-5"
    >
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <PxlSprite kind="cartridge" size={18} />
          <span className="pxl-ui truncate text-xs font-bold uppercase tracking-[0.04em]">
            {romTitle ?? (isZh ? "8-BIT 卡带系统 // ROM v1.8" : "8-BIT CARTRIDGE // ROM v1.8")}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="pxl-ui hidden text-[10px] uppercase opacity-85 sm:inline">
            {isZh ? "卡带:" : "PALETTE:"}
          </span>
          {modes.map((m) => {
            const active = cartridge === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onCartridgeChange(m.id)}
                style={{
                  backgroundColor: active ? "var(--pxl-gold)" : "transparent",
                  color: active ? "var(--pxl-gold-ink)" : "var(--pxl-hud-ink)",
                  borderColor: active
                    ? "var(--pxl-gold)"
                    : "var(--pxl-hud-ink)",
                }}
                className="pxl-ui inline-flex cursor-pointer items-center gap-1.5 border-2 px-2 py-0.5 text-[10px] font-bold uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pxl-gold)]"
              >
                <span
                  style={{
                    backgroundColor: active ? "var(--pxl-gold-ink)" : m.dot,
                  }}
                  className="inline-block h-2 w-2"
                />
                <span>{m.label}</span>
              </button>
            );
          })}

          {onDotGridToggle ? (
            <button
              type="button"
              onClick={onDotGridToggle}
              style={{
                backgroundColor: dotGrid ? "var(--pxl-green)" : "transparent",
                color: dotGrid ? "var(--pxl-green-ink)" : "var(--pxl-hud-ink)",
                borderColor: dotGrid ? "var(--pxl-green)" : "var(--pxl-hud-ink)",
              }}
              className="pxl-ui cursor-pointer border-2 px-2 py-0.5 text-[10px] font-bold uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pxl-gold)]"
            >
              {isZh ? `点阵:${dotGrid ? "开" : "关"}` : `GRID:${dotGrid ? "ON" : "OFF"}`}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/**
 * Pure CSS Stepped Pixel Corner Window Frame (`NES.css` Homage).
 * Always stays strictly within its `min-w-0` parent with 0px mobile overflow.
 */
export function PxlFrame({
  title,
  rightSlot,
  variant = "frame",
  children,
  className = "",
}: {
  title?: string;
  rightSlot?: React.ReactNode;
  variant?: "frame" | "dialog";
  children: React.ReactNode;
  className?: string;
}) {
  const frameClass = variant === "dialog" ? "pxl-dialog" : "pxl-frame";

  return (
    <div className={`min-w-0 ${className}`}>
      <div className={`${frameClass} min-w-0 p-4 sm:p-5`}>
        {title || rightSlot ? (
          <div
            style={{ borderColor: "var(--pxl-border-muted)" }}
            className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed pb-2.5"
          >
            {title ? (
              <h2 className="pxl-display min-w-0 break-words text-xs font-bold uppercase text-[var(--pxl-ink)] sm:text-sm">
                {title}
              </h2>
            ) : null}
            {rightSlot ? <div className="shrink-0">{rightSlot}</div> : null}
          </div>
        ) : null}
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}

/**
 * Blinking `▶` 8-Bit Menu Cursor.
 */
export function PxlCursor({ active = true }: { active?: boolean }) {
  return (
    <span
      aria-hidden="true"
      style={{
        color: active ? "var(--pxl-gold-text)" : "transparent",
      }}
      className={`pxl-ui inline-block shrink-0 font-bold ${
        active ? "pxl-blink" : ""
      }`}
    >
      ▶
    </span>
  );
}

/**
 * Chunky Stepped Pixel Button with 0ms Tactile Bevel Press.
 */
export interface PxlButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "red" | "gold" | "green" | "blue" | "outline";
  size?: "sm" | "md";
  loading?: boolean;
}

export function PxlButton({
  variant = "gold",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  style,
  ...props
}: PxlButtonProps) {
  const pad = size === "sm" ? "px-2.5 py-1.5 text-[11px]" : "px-3.5 py-2 text-xs";

  const colorStyles: Record<
    NonNullable<PxlButtonProps["variant"]>,
    React.CSSProperties
  > = {
    red: {
      backgroundColor: "var(--pxl-red)",
      color: "var(--pxl-red-ink)",
    },
    gold: {
      backgroundColor: "var(--pxl-gold)",
      color: "var(--pxl-gold-ink)",
    },
    green: {
      backgroundColor: "var(--pxl-green)",
      color: "var(--pxl-green-ink)",
    },
    blue: {
      backgroundColor: "var(--pxl-blue)",
      color: "var(--pxl-blue-ink)",
    },
    outline: {
      backgroundColor: "var(--pxl-surface)",
      color: "var(--pxl-ink)",
    },
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{ ...colorStyles[variant], ...style }}
      className={`pxl-btn pxl-ui pxl-icon-crisp inline-flex min-w-0 cursor-pointer select-none items-center justify-center gap-1.5 font-bold uppercase tracking-[0.04em] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--pxl-gold)] disabled:cursor-not-allowed disabled:opacity-45 ${pad} ${className}`}
      {...props}
    >
      {loading ? <PxlLoader className="text-current" /> : null}
      {children}
    </button>
  );
}

/**
 * Crisp 0px Pixel Tag Badge.
 */
export function PxlBadge({
  tone = "gold",
  children,
  className = "",
}: {
  tone?: PxlTone;
  children: React.ReactNode;
  className?: string;
}) {
  const styles: Record<PxlTone, React.CSSProperties> = {
    red: {
      backgroundColor: "var(--pxl-red)",
      color: "var(--pxl-red-ink)",
      borderColor: "var(--pxl-border)",
    },
    gold: {
      backgroundColor: "var(--pxl-gold)",
      color: "var(--pxl-gold-ink)",
      borderColor: "var(--pxl-border)",
    },
    green: {
      backgroundColor: "var(--pxl-green)",
      color: "var(--pxl-green-ink)",
      borderColor: "var(--pxl-border)",
    },
    blue: {
      backgroundColor: "var(--pxl-blue)",
      color: "var(--pxl-blue-ink)",
      borderColor: "var(--pxl-border)",
    },
    neutral: {
      backgroundColor: "var(--pxl-surface-alt)",
      color: "var(--pxl-ink)",
      borderColor: "var(--pxl-border)",
    },
  };

  return (
    <span
      style={styles[tone]}
      className={`pxl-ui inline-flex items-center gap-1.5 border-2 px-2 py-0.5 text-[10px] font-bold uppercase whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Chunky 8-Bit Pixel HP Heart Row (supports half-hearts!).
 */
export function PxlHeartRow({
  current,
  max = 10,
  size = 18,
}: {
  current: number;
  max?: number;
  size?: number;
}) {
  const heartCount = Math.ceil(max / 2);
  return (
    <div
      className="inline-flex flex-wrap items-center gap-1"
      aria-label={`HP ${current} / ${max}`}
    >
      {Array.from({ length: heartCount }).map((_, idx) => {
        const val = current - idx * 2;
        const kind: PxlSpriteKind =
          val >= 2 ? "heart-full" : val === 1 ? "heart-half" : "heart-empty";
        return <PxlSprite key={idx} kind={kind} size={size} />;
      })}
    </div>
  );
}

/**
 * Chunky Segmented Pixel MP / XP / Audio Meter.
 */
export function PxlSegmentBar({
  label,
  value,
  max = 100,
  segments = 10,
  tone = "blue",
}: {
  label: string;
  value: number;
  max?: number;
  segments?: number;
  tone?: "red" | "gold" | "green" | "blue";
}) {
  const clamped = Math.max(0, Math.min(max, value));
  const filled = Math.round((clamped / max) * segments);
  const fillVar =
    tone === "red"
      ? "var(--pxl-red)"
      : tone === "gold"
        ? "var(--pxl-gold)"
        : tone === "green"
          ? "var(--pxl-green)"
          : "var(--pxl-blue)";

  return (
    <div className="min-w-0 space-y-1">
      <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
        <span className="pxl-ui uppercase text-[var(--pxl-ink)]">{label}</span>
        <span className="pxl-ui text-[var(--pxl-ink-secondary)]">
          {clamped}/{max}
        </span>
      </div>
      <div
        style={{
          borderColor: "var(--pxl-border)",
          backgroundColor: "var(--pxl-bg)",
        }}
        className="grid gap-1 border-2 p-1"
      >
        <div
          style={{
            gridTemplateColumns: `repeat(${segments}, minmax(0, 1fr))`,
          }}
          className="grid gap-1"
        >
          {Array.from({ length: segments }).map((_, i) => (
            <div
              key={i}
              style={{
                backgroundColor:
                  i < filled ? fillVar : "var(--pxl-surface-alt)",
              }}
              className="h-3 min-w-0"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Full 8-Bit Pixel Arcade Primitives Showcase Scene (`primitives.tsx`).
 */
export default function PxlPrimitivesDemo({
  locale = "zh",
}: { locale?: PxlLocale } = {}) {
  const isZh = locale === "zh";
  const [cartridge, setCartridge] = React.useState<PxlCartridge>("auto");
  const [dotGrid, setDotGrid] = React.useState(true);

  const [menuIdx, setMenuIdx] = React.useState(0);
  const [hp, setHp] = React.useState(7);
  const [mp, setMp] = React.useState(60);
  const [xp, setXp] = React.useState(80);
  const [motionRun, setMotionRun] = React.useState(0);

  const menuCommands = isZh
    ? ["挥剑攻击", "星辰药水", "像素护盾", "查看背包"]
    : ["ATTACK", "STAR POTION", "PIXEL GUARD", "INVENTORY"];

  const sprites: { kind: PxlSpriteKind; label: string }[] = [
    { kind: "heart-full", label: "HP+" },
    { kind: "coin", label: "COIN" },
    { kind: "sword", label: "BLADE" },
    { kind: "shield", label: "GUARD" },
    { kind: "potion", label: "ELIXIR" },
    { kind: "key", label: "KEY" },
    { kind: "gem", label: "WARP" },
    { kind: "trophy", label: "SCORE" },
    { kind: "cartridge", label: "ROM" },
    { kind: "hero", label: "HERO" },
    { kind: "sage", label: "SAGE" },
    { kind: "forge", label: "BOT" },
  ];

  return (
    <PxlShell cartridge={cartridge} dotGrid={dotGrid}>
      <PxlCartridgeBar
        cartridge={cartridge}
        onCartridgeChange={setCartridge}
        dotGrid={dotGrid}
        onDotGridToggle={() => setDotGrid((v) => !v)}
        locale={locale}
        romTitle={
          isZh
            ? "TN-BRAND-040 // 8-BIT 像素原语实验室"
            : "TN-BRAND-040 // 8-BIT PIXEL PRIMITIVES LAB"
        }
      />

      <div className="mx-auto max-w-[1280px] space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        {/* Hero Double-Border RPG Masthead */}
        <PxlFrame
          variant="dialog"
          title={
            isZh
              ? "▶ 8-BIT 像素街机与 JRPG 设计原语"
              : "▶ 8-BIT PIXEL ARCADE & JRPG SPEC"
          }
          rightSlot={
            <PxlBadge tone="gold">
              <Gamepad2 size={12} strokeWidth={2} />
              <span>RADIUS: 0PX</span>
            </PxlBadge>
          }
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="min-w-0 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <PxlBadge tone="red">NES.CSS HOMAGE</PxlBadge>
                <PxlBadge tone="green">DMG 4-SHADE</PxlBadge>
                <PxlBadge tone="blue">STEPS() MOTION</PxlBadge>
              </div>
              <h1 className="pxl-display break-words text-base font-bold uppercase text-[var(--pxl-ink)] sm:text-xl">
                {isZh
                  ? "纯 CSS 阶梯像素框 · 三卡带实时色板"
                  : "STEPPED PIXEL BORDERS · LIVE CARTRIDGE PALETTES"}
              </h1>
              <p className="max-w-[74ch] text-xs leading-relaxed text-[var(--pxl-ink-secondary)]">
                {isZh
                  ? "暗色模式默认进入 NES 街机机柜（#14121d），亮色模式切换为纸质卡带说明书（#f8f5e4），并可随时一键插入 DMG-01 掌机四阶橄榄绿卡带（#0f380f / #306230 / #8bac0f / #9bbc0f）。"
                  : "Dark mode boots into NES Arcade (#14121d), Light mode flips to Pixel Instruction Manual (#f8f5e4), and clicking DMG-01 loads an authentic 4-shade olive Game Boy LCD cartridge live."}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <PxlSprite kind="hero" size={44} className="pxl-bob" />
              <PxlSprite kind="coin" size={32} className="pxl-bob" />
            </div>
          </div>
        </PxlFrame>

        {/* 01 Live Cartridge Switcher & 02 Chunky Buttons / Menu Cursor */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <PxlFrame
            title={
              isZh
                ? "01 卡带色板切换与阶梯像素框"
                : "01 CARTRIDGE PALETTES & STEPPED CORNERS"
            }
            className="lg:col-span-6"
          >
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {(
                  [
                    {
                      id: "nes",
                      title: "NES ARCADE",
                      bg: "#14121d",
                      fg: "#f8f5e4",
                      dots: ["#e52521", "#fbd000", "#43b047", "#049cd8"],
                    },
                    {
                      id: "dmg",
                      title: "DMG-01 OLIVE",
                      bg: "#9bbc0f",
                      fg: "#0f380f",
                      dots: ["#0f380f", "#306230", "#8bac0f", "#9bbc0f"],
                    },
                    {
                      id: "manual",
                      title: isZh ? "亮色说明书" : "PIXEL MANUAL",
                      bg: "#f8f5e4",
                      fg: "#181622",
                      dots: ["#181622", "#e52521", "#fbd000", "#049cd8"],
                    },
                  ] as const
                ).map((c) => {
                  const active = cartridge === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setCartridge(c.id)}
                      style={{
                        backgroundColor: c.bg,
                        color: c.fg,
                        borderColor: active
                          ? "var(--pxl-gold)"
                          : "var(--pxl-border)",
                      }}
                      className="min-w-0 cursor-pointer border-4 p-3 text-left"
                    >
                      <div className="pxl-ui text-[11px] font-bold uppercase">
                        {active ? "▶ " : ""}
                        {c.title}
                      </div>
                      <div className="mt-2.5 flex items-center gap-1.5">
                        {c.dots.map((hex) => (
                          <span
                            key={hex}
                            style={{
                              backgroundColor: hex,
                              borderColor: c.fg,
                            }}
                            className="inline-block h-3.5 w-3.5 border"
                          />
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--pxl-ink-secondary)]">
                <span>
                  {isZh
                    ? "当前卡带模式："
                    : "ACTIVE CARTRIDGE:"}{" "}
                  <strong className="pxl-ui uppercase text-[var(--pxl-ink)]">
                    {cartridge.toUpperCase()}
                  </strong>
                </span>
                <PxlButton
                  size="sm"
                  variant="outline"
                  onClick={() => setCartridge("auto")}
                >
                  <span>{isZh ? "恢复跟随明暗" : "RESET TO AUTO"}</span>
                </PxlButton>
              </div>
            </div>
          </PxlFrame>

          <PxlFrame
            title={
              isZh
                ? "02 倒角像素按钮与闪烁光标菜单"
                : "02 BEVEL BUTTONS & CURSOR MENU"
            }
            className="lg:col-span-6"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <PxlButton variant="red">
                  <Swords size={13} strokeWidth={2} />
                  <span>{isZh ? "开始战斗" : "START"}</span>
                </PxlButton>
                <PxlButton variant="gold">
                  <Sparkles size={13} strokeWidth={2} />
                  <span>{isZh ? "投币" : "COIN"}</span>
                </PxlButton>
                <PxlButton variant="green">
                  <Save size={13} strokeWidth={2} />
                  <span>{isZh ? "存档" : "SAVE"}</span>
                </PxlButton>
                <PxlButton variant="blue">
                  <Shield size={13} strokeWidth={2} />
                  <span>{isZh ? "防御" : "GUARD"}</span>
                </PxlButton>
                <PxlButton variant="outline">
                  <span>{isZh ? "取消" : "BACK"}</span>
                </PxlButton>
                <PxlButton variant="gold" loading>
                  <span>{isZh ? "读取中" : "LOADING"}</span>
                </PxlButton>
                <PxlButton variant="outline" disabled>
                  <span>{isZh ? "已锁定" : "LOCKED"}</span>
                </PxlButton>
              </div>

              <div className="space-y-2.5">
                <PxlLoader label={isZh ? "正在读取卡带 SRAM..." : "READING SRAM CARTRIDGE..."} />
                <PxlInput
                  label={isZh ? "勇者代号校验（Error 态示例）" : "HERO NAME CHECK (ERROR STATE)"}
                  value="!"
                  readOnly
                  error={
                    isZh
                      ? "代号不合法：请输入 2-6 位英文字母或数字。"
                      : "INVALID TAG: USE 2-6 LETTERS OR DIGITS."
                  }
                />
              </div>

              {/* Interactive Blinking ▶ Cursor Menu */}
              <div
                style={{
                  backgroundColor: "var(--pxl-bg)",
                  borderColor: "var(--pxl-border)",
                }}
                className="grid grid-cols-2 gap-1.5 border-2 p-2.5"
              >
                {menuCommands.map((cmd, idx) => {
                  const active = menuIdx === idx;
                  return (
                    <button
                      key={cmd}
                      type="button"
                      onClick={() => setMenuIdx(idx)}
                      style={{
                        backgroundColor: active
                          ? "var(--pxl-surface-alt)"
                          : "transparent",
                        color: "var(--pxl-ink)",
                      }}
                      className="pxl-ui inline-flex min-w-0 cursor-pointer items-center gap-1.5 px-2 py-1.5 text-left text-xs font-bold uppercase"
                    >
                      <PxlCursor active={active} />
                      <span className="truncate">{cmd}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </PxlFrame>
        </div>

        {/* 03 Interactive HP Hearts / MP / XP Simulator & 04 Sprite Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <PxlFrame
            title={
              isZh
                ? "03 像素红心血条与分段状态槽"
                : "03 PIXEL HEARTS & SEGMENTED BARS"
            }
            className="lg:col-span-6"
          >
            <div className="space-y-4">
              <div
                style={{
                  backgroundColor: "var(--pxl-bg)",
                  borderColor: "var(--pxl-border)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 border-2 p-3"
              >
                <div className="flex items-center gap-2">
                  <span className="pxl-ui text-xs font-bold uppercase text-[var(--pxl-red-text)]">
                    HP
                  </span>
                  <PxlHeartRow current={hp} max={10} size={20} />
                </div>
                <span className="pxl-ui text-xs font-bold text-[var(--pxl-ink)]">
                  {hp}/10
                </span>
              </div>

              <PxlSegmentBar label="MP" value={mp} max={100} tone="blue" />
              <PxlSegmentBar label="XP" value={xp} max={100} tone="green" />

              <div className="flex flex-wrap gap-2 pt-1">
                <PxlButton
                  size="sm"
                  variant="red"
                  onClick={() => setHp((v) => Math.max(0, v - 1))}
                >
                  <Zap size={12} strokeWidth={2} />
                  <span>{isZh ? "受击 -1 HP" : "HIT -1 HP"}</span>
                </PxlButton>
                <PxlButton
                  size="sm"
                  variant="green"
                  onClick={() => {
                    setHp((v) => Math.min(10, v + 2));
                    setMp((v) => Math.min(100, v + 20));
                  }}
                >
                  <Heart size={12} strokeWidth={2} />
                  <span>{isZh ? "喝药水 +2" : "POTION +2"}</span>
                </PxlButton>
                <PxlButton
                  size="sm"
                  variant="gold"
                  onClick={() => setXp((v) => (v >= 100 ? 20 : Math.min(100, v + 20)))}
                >
                  <Trophy size={12} strokeWidth={2} />
                  <span>{isZh ? "经验 +20" : "XP +20"}</span>
                </PxlButton>
              </div>
            </div>
          </PxlFrame>

          <PxlFrame
            title={
              isZh
                ? "04 锐边像素精灵与方角图标"
                : "04 CRISP-EDGE SPRITES & PIXEL ICONS"
            }
            className="lg:col-span-6"
          >
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {sprites.map((sp) => (
                <div
                  key={sp.label}
                  style={{
                    backgroundColor: "var(--pxl-bg)",
                    borderColor: "var(--pxl-border-muted)",
                  }}
                  className="flex min-w-0 flex-col items-center gap-1.5 border-2 p-2.5"
                >
                  <PxlSprite kind={sp.kind} size={24} />
                  <span className="pxl-ui text-[10px] font-bold uppercase text-[var(--pxl-ink-secondary)]">
                    {sp.label}
                  </span>
                </div>
              ))}
            </div>
          </PxlFrame>
        </div>

        {/* 05 Discrete steps() 8-Bit Motion Lab */}
        <PxlFrame
          title={
            isZh
              ? "05 离散 steps() 像素时钟动效实验室"
              : "05 DISCRETE STEPS() PIXEL MOTION LAB"
          }
          rightSlot={
            <PxlButton
              size="sm"
              variant="gold"
              onClick={() => setMotionRun((r) => r + 1)}
            >
              {motionRun > 0 ? (
                <RotateCcw size={12} strokeWidth={2} />
              ) : (
                <Play size={12} strokeWidth={2} />
              )}
              <span>{isZh ? "重播步进条" : "REPLAY STEP"}</span>
            </PxlButton>
          }
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            <div
              style={{
                backgroundColor: "var(--pxl-bg)",
                borderColor: "var(--pxl-border)",
              }}
              className="min-w-0 space-y-3 border-2 p-4 md:col-span-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="pxl-ui font-bold uppercase text-[var(--pxl-ink-muted)]">
                  CURSOR // 1000ms steps(1, end)
                </span>
                <span className="pxl-ui inline-flex items-center gap-1.5 font-bold uppercase">
                  <PxlCursor active />
                  <span>{isZh ? "按下 START 键" : "PRESS START"}</span>
                </span>
              </div>

              <div
                style={{ borderColor: "var(--pxl-border-muted)" }}
                className="flex flex-wrap items-center justify-between gap-2 border-t-2 border-dashed pt-3 text-xs"
              >
                <span className="pxl-ui font-bold uppercase text-[var(--pxl-ink-muted)]">
                  SPRITE BOB // 880ms steps(2, end)
                </span>
                <div className="flex items-center gap-3">
                  <PxlSprite kind="coin" size={22} className="pxl-bob" />
                  <PxlSprite kind="gem" size={22} className="pxl-bob" />
                </div>
              </div>

              <div
                style={{ borderColor: "var(--pxl-border-muted)" }}
                className="border-t-2 border-dashed pt-3"
              >
                <div className="pxl-ui mb-1.5 text-[10px] font-bold uppercase text-[var(--pxl-ink-muted)]">
                  STEPPED REVEAL // 900ms steps(12, end)
                </div>
                <div
                  key={motionRun}
                  style={{
                    backgroundColor: "var(--pxl-green)",
                    color: "var(--pxl-green-ink)",
                  }}
                  className="pxl-step-reveal pxl-ui px-2.5 py-1.5 text-xs font-bold uppercase"
                >
                  {isZh
                    ? "LEVEL UP! 攻击力 +4 · 习得星辰斩击"
                    : "LEVEL UP! ATK +4 · LEARNED STAR SLASH"}
                </div>
              </div>
            </div>

            <div className="min-w-0 space-y-3 md:col-span-5">
              <div
                style={{
                  borderColor: "var(--pxl-green)",
                  backgroundColor: "var(--pxl-bg)",
                }}
                className="border-2 border-l-4 p-3"
              >
                <div className="pxl-ui flex items-center gap-1.5 text-xs font-bold uppercase text-[var(--pxl-green-text)]">
                  <Disc3 size={13} strokeWidth={2} />
                  <span>{isZh ? "[DO] 整数像素阶梯" : "[DO] INTEGER PIXEL STEPS"}</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[var(--pxl-ink-secondary)]">
                  {isZh
                    ? "严格保持 0px 圆角、crispEdges 矢量像素与 steps() 离散动画，按键按下瞬间翻转 3px 内倒角。"
                    : "Keep 0px radius, crispEdges pixel sprites, steps() animations, and instant 3px bevel press swaps."}
                </p>
              </div>
              <div
                style={{
                  borderColor: "var(--pxl-red)",
                  backgroundColor: "var(--pxl-bg)",
                }}
                className="border-2 border-l-4 p-3"
              >
                <div className="pxl-ui flex items-center gap-1.5 text-xs font-bold uppercase text-[var(--pxl-red-text)]">
                  <Volume2 size={13} strokeWidth={2} />
                  <span>
                    {isZh ? "[DON'T] 禁止圆角模糊与白底亮黄字" : "[DON'T] NO BLUR OR LOW-CONTRAST INK"}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[var(--pxl-ink-secondary)]">
                  {isZh
                    ? "严禁把柔和阴影、毛玻璃或低对比黄字直接放在暖白说明书背景上，DMG 模式确保全员 >= 5:1。"
                    : "Never drop soft shadows, glass blur, or raw yellow text on cream paper; keep DMG ink >= 5:1 AA."}
                </p>
              </div>
            </div>
          </div>
        </PxlFrame>
      </div>
    </PxlShell>
  );
}

export { PxlPrimitivesDemo };
