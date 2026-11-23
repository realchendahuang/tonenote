import {
  AlertCircle,
  Backpack,
  BookOpen,
  Compass,
  Crown,
  Dices,
  Feather,
  Flame,
  FlaskConical,
  Gem,
  Heart,
  KeyRound,
  Play,
  RotateCcw,
  ScrollText,
  Shield,
  Sparkles,
  Sword,
  Swords,
  Wand2,
} from "lucide-react";
import * as React from "react";

export type RpgLocale = "zh" | "en";
export type RpgIconSize = "xs" | "sm" | "md" | "lg";
export type RpgMeterKind = "hp" | "mp" | "xp" | "gold";
export type RpgRarity = "common" | "uncommon" | "rare" | "relic";

/**
 * Clean-room octagonal Ashvale guild crest SVG (zero copyrighted RPG trademarks).
 */
export function RpgCrestMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <polygon points="18,2 30,9 30,27 18,34 6,27 6,9" stroke="var(--rpg-gold)" strokeWidth="1.6" />
      <polygon
        points="18,5.5 27,11 27,25 18,30.5 9,25 9,11"
        stroke="currentColor"
        strokeWidth="0.9"
        opacity="0.55"
      />
      <polygon
        points="18,9.5 24,18 18,26.5 12,18"
        stroke="var(--rpg-gold-bright)"
        strokeWidth="1.35"
      />
      <line x1="18" y1="6" x2="18" y2="12" stroke="var(--rpg-gold)" strokeWidth="1.2" />
      <line x1="18" y1="24" x2="18" y2="30" stroke="var(--rpg-gold)" strokeWidth="1.2" />
      <circle cx="18" cy="18" r="2.4" fill="var(--rpg-gold)" />
    </svg>
  );
}

/**
 * Calibrated 1.65px Forged-Brass Icon wrapper over lucide-react.
 */
const RPG_ICON_SPEC: Record<RpgIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.75 },
  sm: { px: 16, stroke: 1.65 },
  md: { px: 18, stroke: 1.6 },
  lg: { px: 22, stroke: 1.55 },
};

export function RpgIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: RpgIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = RPG_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Ornate Double-Bevel Tarnished Gold Panel Container with optional corner filigree.
 */
export function RpgFrame({
  variant = "panel",
  ornate = true,
  className = "",
  style,
  children,
}: {
  variant?: "panel" | "elevated" | "inset";
  ornate?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const bg =
    variant === "elevated"
      ? "var(--rpg-bg-elevated)"
      : variant === "inset"
        ? "var(--rpg-bg-inset)"
        : "var(--rpg-bg-surface)";

  return (
    <div
      style={{ backgroundColor: bg, ...style }}
      className={[
        variant === "inset" ? "rpg-frame-inset" : "rpg-frame",
        "relative min-w-0",
        className,
      ].join(" ")}
    >
      {ornate && variant !== "inset" ? (
        <>
          <span
            aria-hidden="true"
            style={{ backgroundColor: "var(--rpg-gold-bright)" }}
            className="pointer-events-none absolute top-1.5 left-1.5 h-1.5 w-1.5 rotate-45"
          />
          <span
            aria-hidden="true"
            style={{ backgroundColor: "var(--rpg-gold-bright)" }}
            className="pointer-events-none absolute top-1.5 right-1.5 h-1.5 w-1.5 rotate-45"
          />
          <span
            aria-hidden="true"
            style={{ backgroundColor: "var(--rpg-gold-bright)" }}
            className="pointer-events-none absolute bottom-1.5 left-1.5 h-1.5 w-1.5 rotate-45"
          />
          <span
            aria-hidden="true"
            style={{ backgroundColor: "var(--rpg-gold-bright)" }}
            className="pointer-events-none absolute right-1.5 bottom-1.5 h-1.5 w-1.5 rotate-45"
          />
        </>
      ) : null}
      {children}
    </div>
  );
}

/**
 * Jewel-Toned HP / MP / XP Vitality Meter with carved trough & AA numeric readout.
 */
const METER_SPEC: Record<
  RpgMeterKind,
  { fill: string; text: string; plateText: string; tag: string; sheen: string }
> = {
  hp: {
    fill: "var(--rpg-hp)",
    text: "var(--rpg-hp-text)",
    plateText: "var(--rpg-plate-hp-text)",
    tag: "HP",
    sheen:
      "linear-gradient(180deg, rgba(255,255,255,0.22) 0%, transparent 55%, rgba(0,0,0,0.28) 100%)",
  },
  mp: {
    fill: "var(--rpg-mp)",
    text: "var(--rpg-mp-text)",
    plateText: "var(--rpg-plate-mp-text)",
    tag: "MP",
    sheen:
      "linear-gradient(180deg, rgba(255,255,255,0.24) 0%, transparent 55%, rgba(0,0,0,0.3) 100%)",
  },
  xp: {
    fill: "var(--rpg-xp)",
    text: "var(--rpg-xp-text)",
    plateText: "var(--rpg-plate-xp-text)",
    tag: "XP",
    sheen:
      "linear-gradient(180deg, rgba(255,255,255,0.2) 0%, transparent 55%, rgba(0,0,0,0.26) 100%)",
  },
  gold: {
    fill: "var(--rpg-gold)",
    text: "var(--rpg-gold-text)",
    plateText: "var(--rpg-plate-gold-text)",
    tag: "GP",
    sheen:
      "linear-gradient(180deg, rgba(255,255,255,0.26) 0%, transparent 55%, rgba(0,0,0,0.24) 100%)",
  },
};

export function RpgMeter({
  kind,
  current,
  max,
  label,
  showValues = true,
  compact = false,
  onDarkPlate = false,
  className = "",
}: {
  kind: RpgMeterKind;
  current: number;
  max: number;
  label?: string;
  showValues?: boolean;
  compact?: boolean;
  onDarkPlate?: boolean;
  className?: string;
}) {
  const safeMax = Math.max(1, max);
  const clamped = Math.max(0, Math.min(current, safeMax));
  const pct = Math.round((clamped / safeMax) * 100);
  const spec = METER_SPEC[kind];

  return (
    <div className={`min-w-0 ${className}`}>
      <div className="mb-1 flex items-center justify-between gap-2 text-[11px]">
        <span
          style={{ color: onDarkPlate ? spec.plateText : spec.text }}
          className="rpg-mono inline-flex items-center gap-1.5 font-semibold tracking-[0.08em] uppercase"
        >
          <span>{spec.tag}</span>
          {label ? (
            <span
              style={{
                color: onDarkPlate ? "var(--rpg-plate-ink-muted)" : "var(--rpg-ink-secondary)",
              }}
              className="font-normal tracking-normal normal-case"
            >
              {label}
            </span>
          ) : null}
        </span>
        {showValues ? (
          <span
            style={{ color: onDarkPlate ? "var(--rpg-plate-ink)" : "var(--rpg-ink)" }}
            className="rpg-mono text-[11px] font-semibold"
          >
            {clamped} / {safeMax}
          </span>
        ) : null}
      </div>

      <div
        role="progressbar"
        aria-label={label ?? spec.tag}
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={safeMax}
        style={{
          backgroundColor: "var(--rpg-meter-track)",
          borderColor: "var(--rpg-border-strong)",
          borderRadius: "var(--rpg-radius-sharp)",
        }}
        className={`relative w-full overflow-hidden border p-[2px] ${compact ? "h-2.5" : "h-3.5"}`}
      >
        <div
          style={{
            width: `${pct}%`,
            backgroundColor: spec.fill,
            backgroundImage: spec.sheen,
            transition: "width var(--rpg-dur-page) var(--rpg-ease-tome)",
            borderRadius: "1px",
          }}
          className="h-full"
        />
        {/* Engraved quarter calibration ticks */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/4 w-px bg-black/35"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-black/35"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-3/4 w-px bg-black/35"
        />
      </div>
    </div>
  );
}

/**
 * Rotating Golden Astrolabe / Rune Loading Indicator (honors prefers-reduced-motion).
 */
export function RpgLoader({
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
      className={`rpg-mono inline-flex items-center gap-2 text-xs text-[var(--rpg-gold-text)] ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`rpg-rune-spin shrink-0 ${dim}`}
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.28" strokeWidth="2" />
        <path
          d="M12 3a9 9 0 0 1 8.485 6"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <polygon points="12,8.5 15.5,12 12,15.5 8.5,12" fill="currentColor" />
      </svg>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

/**
 * Forged Brass & Wax-Seal Action Button (supports loading & disabled states).
 */
export interface RpgButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "gold" | "ruby" | "sapphire" | "emerald" | "outline" | "ghost";
  size?: "sm" | "md";
  loading?: boolean;
}

export function RpgButton({
  variant = "gold",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: RpgButtonProps) {
  const sizeClass =
    size === "sm" ? "h-9 px-3 text-xs tracking-[0.04em]" : "h-10 px-4 text-xs tracking-[0.06em]";

  const variantClass: Record<NonNullable<RpgButtonProps["variant"]>, string> = {
    gold: "border border-[var(--rpg-gold)] bg-[var(--rpg-gold-fill)] text-[var(--rpg-on-gold)] hover:brightness-105",
    ruby: "border border-[var(--rpg-hp)] bg-[var(--rpg-hp-fill)] text-[var(--rpg-on-hp)] hover:brightness-110",
    sapphire:
      "border border-[var(--rpg-mp)] bg-[var(--rpg-mp-fill)] text-[var(--rpg-on-mp)] hover:brightness-110",
    emerald:
      "border border-[var(--rpg-xp)] bg-[var(--rpg-xp-fill)] text-[var(--rpg-on-xp)] hover:brightness-110",
    outline:
      "border border-[var(--rpg-border-strong)] bg-[var(--rpg-bg-elevated)] text-[var(--rpg-ink)] hover:border-[var(--rpg-gold)] hover:text-[var(--rpg-gold-text)]",
    ghost:
      "border border-transparent bg-transparent text-[var(--rpg-ink-secondary)] hover:border-[var(--rpg-border)] hover:text-[var(--rpg-ink)]",
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{
        borderRadius: "var(--rpg-radius-sharp)",
        boxShadow:
          variant === "ghost"
            ? undefined
            : "inset 0 1px 0 var(--rpg-bevel-light), 0 2px 6px -2px var(--rpg-bevel-dark)",
      }}
      className={[
        "rpg-transition rpg-mono inline-flex cursor-pointer select-none items-center justify-center gap-1.5 font-semibold whitespace-nowrap",
        variantClass[variant],
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--rpg-gold)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <RpgLoader size="xs" className="text-current" /> : null}
      {children}
    </button>
  );
}

/**
 * Heraldic Guild Crest & Realm Metadata Badge.
 */
export function RpgBadge({
  children,
  tone = "gold",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "gold" | "hp" | "mp" | "xp" | "muted" | "plate";
  className?: string;
}) {
  const toneStyles: Record<typeof tone, React.CSSProperties> = {
    gold: {
      borderColor: "var(--rpg-gold)",
      backgroundColor: "var(--rpg-gold-soft)",
      color: "var(--rpg-gold-text)",
    },
    hp: {
      borderColor: "var(--rpg-hp)",
      backgroundColor: "var(--rpg-hp-soft)",
      color: "var(--rpg-hp-text)",
    },
    mp: {
      borderColor: "var(--rpg-mp)",
      backgroundColor: "var(--rpg-mp-soft)",
      color: "var(--rpg-mp-text)",
    },
    xp: {
      borderColor: "var(--rpg-xp)",
      backgroundColor: "var(--rpg-xp-soft)",
      color: "var(--rpg-xp-text)",
    },
    muted: {
      borderColor: "var(--rpg-border-strong)",
      backgroundColor: "var(--rpg-bg-elevated)",
      color: "var(--rpg-ink-secondary)",
    },
    plate: {
      borderColor: "var(--rpg-plate-border)",
      backgroundColor: "var(--rpg-plate-bg)",
      color: "var(--rpg-plate-ink)",
    },
  };

  return (
    <span
      style={{ borderRadius: "var(--rpg-radius-sharp)", ...toneStyles[tone] }}
      className={`rpg-mono inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.09em] uppercase whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Illuminated Ledger Input with accessible error handling (aria-invalid & role="alert").
 */
export interface RpgInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  mono?: boolean;
}

export function RpgInput({
  id,
  label,
  error,
  hint,
  mono = false,
  className = "",
  ...props
}: RpgInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0">
      {label ? (
        <label
          htmlFor={inputId}
          className="rpg-mono mb-1.5 block text-[10px] font-semibold tracking-[0.11em] uppercase text-[var(--rpg-ink-muted)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        style={{
          borderColor: error ? "var(--rpg-hp)" : "var(--rpg-border-strong)",
          backgroundColor: "var(--rpg-bg-inset)",
          color: "var(--rpg-ink)",
          borderRadius: "var(--rpg-radius-sharp)",
        }}
        className={[
          "rpg-transition h-10 w-full border px-3 text-sm placeholder:text-[var(--rpg-ink-muted)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--rpg-gold)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          mono ? "rpg-mono text-xs" : "",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 inline-flex items-start gap-1.5 text-xs font-medium text-[var(--rpg-hp-text)]"
        >
          <RpgIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-1 text-[11px] text-[var(--rpg-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Brass Clasp Toggle Switch (role="switch").
 */
export function RpgToggle({
  checked,
  onChange,
  ariaLabel,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  ariaLabel: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={() => onChange(!checked)}
      style={{
        borderColor: checked ? "var(--rpg-gold)" : "var(--rpg-border-strong)",
        backgroundColor: checked ? "var(--rpg-gold-soft)" : "var(--rpg-bg-inset)",
        borderRadius: "var(--rpg-radius-sharp)",
      }}
      className="rpg-transition relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--rpg-gold)]"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--rpg-gold)" : "var(--rpg-ink-muted)",
          transform: checked ? "translateX(20px)" : "translateX(0px)",
          borderRadius: "1px",
          transition: "transform var(--rpg-dur-latch) var(--rpg-ease-tome)",
        }}
        className="block h-4 w-4"
      />
    </button>
  );
}

/**
 * Chapter & Category Filter Tabs (role="tablist").
 */
export function RpgTabs<T extends string>({
  options,
  value,
  onChange,
  className = "",
}: {
  options: { value: T; count?: string | number; label: string }[];
  value: T;
  onChange: (next: T) => void;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      style={{
        borderColor: "var(--rpg-border-strong)",
        backgroundColor: "var(--rpg-bg-inset)",
        borderRadius: "var(--rpg-radius-sharp)",
      }}
      className={`inline-flex max-w-full flex-wrap items-center gap-1 border p-1 ${className}`}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            style={{
              backgroundColor: active ? "var(--rpg-gold-fill)" : "transparent",
              color: active ? "var(--rpg-on-gold)" : "var(--rpg-ink-secondary)",
              borderRadius: "1px",
            }}
            className="rpg-transition rpg-mono inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold whitespace-nowrap hover:text-[var(--rpg-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--rpg-gold)]"
          >
            <span>{opt.label}</span>
            {opt.count !== undefined ? <span className="opacity-80">({opt.count})</span> : null}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Carved 4x4 RPG Inventory Slot Tile with rarity rim, quantity pill & equipped seal.
 */
export interface RpgSlotTileProps {
  name?: string;
  code?: string;
  rarity?: RpgRarity;
  qty?: number;
  equipped?: boolean;
  selected?: boolean;
  empty?: boolean;
  icon?: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  onClick?: () => void;
  ariaLabel?: string;
  className?: string;
}

const RARITY_COLOR: Record<RpgRarity, { border: string; text: string; dot: string }> = {
  common: {
    border: "var(--rpg-border-strong)",
    text: "var(--rpg-ink-secondary)",
    dot: "var(--rpg-ink-muted)",
  },
  uncommon: {
    border: "var(--rpg-xp)",
    text: "var(--rpg-xp-text)",
    dot: "var(--rpg-xp)",
  },
  rare: {
    border: "var(--rpg-mp)",
    text: "var(--rpg-mp-text)",
    dot: "var(--rpg-mp)",
  },
  relic: {
    border: "var(--rpg-gold)",
    text: "var(--rpg-gold-text)",
    dot: "var(--rpg-gold)",
  },
};

export function RpgSlotTile({
  name,
  code,
  rarity = "common",
  qty,
  equipped = false,
  selected = false,
  empty = false,
  icon,
  onClick,
  ariaLabel,
  className = "",
}: RpgSlotTileProps) {
  const rar = RARITY_COLOR[rarity];
  const borderCol = selected ? "var(--rpg-gold-bright)" : empty ? "var(--rpg-border)" : rar.border;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={empty && !onClick}
      aria-pressed={selected || undefined}
      aria-label={ariaLabel ?? name ?? "Empty inventory slot"}
      style={{
        borderColor: borderCol,
        backgroundColor: selected ? "var(--rpg-bg-elevated)" : "var(--rpg-bg-inset)",
        boxShadow: selected
          ? "0 0 0 1px var(--rpg-gold), inset 0 1px 0 var(--rpg-bevel-light)"
          : "inset 0 2px 6px var(--rpg-bevel-dark)",
      }}
      className={[
        "rpg-transition relative flex aspect-square min-w-0 flex-col items-center justify-center rounded-[3px] border p-2 text-center",
        empty && !onClick
          ? "cursor-default opacity-50"
          : "cursor-pointer hover:border-[var(--rpg-gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--rpg-gold)]",
        className,
      ].join(" ")}
    >
      {empty ? (
        <span
          aria-hidden="true"
          className="h-2 w-2 rotate-45 border border-[var(--rpg-border)] opacity-50"
        />
      ) : (
        <>
          {/* Top-left rarity gem pip */}
          <span
            aria-hidden="true"
            style={{ backgroundColor: rar.dot }}
            className="absolute top-1.5 left-1.5 h-1.5 w-1.5 rotate-45"
          />

          {/* Top-right equipped brass crest */}
          {equipped ? (
            <span
              style={{
                backgroundColor: "var(--rpg-gold-fill)",
                color: "var(--rpg-on-gold)",
              }}
              className="rpg-mono absolute top-1 right-1 rounded-[1px] px-1 py-[1px] text-[8px] font-bold"
            >
              E
            </span>
          ) : null}

          {icon ? (
            <RpgIcon icon={icon} size="md" className="mb-1" />
          ) : (
            <RpgIcon icon={Gem} size="md" className="mb-1" />
          )}

          <span
            style={{ color: selected ? "var(--rpg-ink)" : rar.text }}
            className="rpg-mono line-clamp-1 w-full text-[9px] font-semibold tracking-[0.03em]"
          >
            {code ?? name}
          </span>

          {qty !== undefined && qty > 1 ? (
            <span
              style={{
                backgroundColor: "var(--rpg-bg-surface)",
                borderColor: "var(--rpg-border-strong)",
                color: "var(--rpg-ink)",
              }}
              className="rpg-mono absolute right-1 bottom-1 rounded-[1px] border px-1 text-[9px] leading-tight font-semibold"
            >
              ×{qty}
            </span>
          ) : null}
        </>
      )}
    </button>
  );
}

/**
 * Full Interactive Primitives Lab for Fantasy RPG Scroll (TN-BRAND-053).
 */
export function FantasyRpgPrimitivesDemo({ locale = "zh" }: { locale?: RpgLocale } = {}) {
  const isZh = locale === "zh";

  const [hp, setHp] = React.useState(82);
  const [mp, setMp] = React.useState(44);
  const [xp, setXp] = React.useState(340);
  const [activeSlot, setActiveSlot] = React.useState("blade");
  const [parchmentGrain, setParchmentGrain] = React.useState(true);
  const [activeChapter, setActiveChapter] = React.useState<"armory" | "arcana" | "alchemy">(
    "armory"
  );
  const [slowFactor, setSlowFactor] = React.useState<1 | 2>(1);
  const [tomeOpen, setTomeOpen] = React.useState(true);
  const [motionRun, setMotionRun] = React.useState(0);

  const SWATCHES = [
    {
      token: "--rpg-bg",
      label: isZh ? "黑曜橡木 / 泥金羊皮卷" : "Obsidian Oak / Vellum",
      hex: "#17120E / #F4EAD5",
      note: isZh ? "主桌面与卷轴底色" : "Primary Canvas",
    },
    {
      token: "--rpg-bg-surface",
      label: isZh ? "陈年橡木 / 鞣制羊皮" : "Aged Oak / Parchment",
      hex: "#241C15 / #E8D8B7",
      note: isZh ? "任务卡与背包栏面板" : "Panel & Ledger Surface",
    },
    {
      token: "--rpg-gold-fill",
      label: isZh ? "做旧鎏金 / 琥珀金印" : "Tarnished / Burnished Gold",
      hex: "#C9A24B / #8F6716",
      note: isZh ? "双倒角花纹框与主按钮" : "Bevel Frame & CTA",
    },
    {
      token: "--rpg-hp",
      label: isZh ? "红宝石生命值 (HP)" : "Ruby Vitality (HP)",
      hex: "#C92A2A",
      note: isZh ? "血条与校验错误提示" : "Health Gauge & Alerts",
    },
    {
      token: "--rpg-mp",
      label: isZh ? "蓝宝石法力值 (MP)" : "Sapphire Arcana (MP)",
      hex: "#2B5EA8",
      note: isZh ? "奥术魔力与稀有道具" : "Mana Gauge & Rare Gear",
    },
    {
      token: "--rpg-xp",
      label: isZh ? "祖母绿经验值 (XP)" : "Emerald Chronicle (XP)",
      hex: "#2B8A4E",
      note: isZh ? "任务进度与精良装备" : "XP Gauge & Uncommon",
    },
  ];

  const MOTION_TRACKS = [
    {
      id: "latch",
      code: "CLASP",
      label: isZh ? "铜扣落锁按压 (120ms)" : "Brass Clasp Detent (120ms)",
      spec: "120ms · cubic-bezier(0.22, 1, 0.36, 1)",
      durationMs: 120 * slowFactor,
      accent: "var(--rpg-gold)",
    },
    {
      id: "page",
      code: "FOLIO",
      label: isZh ? "卷页切换与血条增减 (240ms)" : "Folio Tab & Meter Delta (240ms)",
      spec: "240ms · --rpg-dur-page · steady ease",
      durationMs: 240 * slowFactor,
      accent: "var(--rpg-mp)",
    },
    {
      id: "unfurl",
      code: "SCROLL",
      label: isZh ? "羊皮卷轴舒展入场 (380ms)" : "Parchment Scroll Unfurl (380ms)",
      spec: "380ms · translateY(6px → 0) zero bounce",
      durationMs: 380 * slowFactor,
      accent: "var(--rpg-xp)",
    },
    {
      id: "dice",
      code: "D20",
      label: isZh ? "桌面二十面骰落定 (420ms)" : "Tabletop d20 Settle (420ms)",
      spec: "420ms · .rpg-dice-tumble · grounded roll",
      durationMs: 420 * slowFactor,
      accent: "var(--rpg-hp)",
    },
  ];

  const SLOT_SPECIMENS = [
    {
      id: "blade",
      code: "CINDER",
      name: isZh ? "烬铁长剑" : "Cinderblade",
      rarity: "relic" as RpgRarity,
      icon: Sword,
      equipped: true,
    },
    {
      id: "ward",
      code: "AEGIS",
      name: isZh ? "橡木纹章盾" : "Oakcrest Shield",
      rarity: "rare" as RpgRarity,
      icon: Shield,
      equipped: true,
    },
    {
      id: "flask",
      code: "RUBY×4",
      name: isZh ? "红宝石药瓶" : "Ruby Flask",
      rarity: "uncommon" as RpgRarity,
      icon: FlaskConical,
      qty: 4,
    },
    {
      id: "key",
      code: "BELLKEY",
      name: isZh ? "沉钟铜钥" : "Belltower Key",
      rarity: "common" as RpgRarity,
      icon: KeyRound,
    },
  ];

  return (
    <div
      className={`rpg-root min-h-full w-full overflow-x-hidden ${parchmentGrain ? "rpg-parchment" : ""}`}
    >
      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-8 sm:py-14">
        {/* Header */}
        <header className="mb-12">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <RpgBadge tone="gold">
                <RpgIcon icon={ScrollText} size="xs" />
                <span>TN-BRAND-053</span>
              </RpgBadge>
              <RpgBadge tone="plate">
                <RpgIcon icon={Crown} size="xs" />
                <span>ASHVALE · CRPG SCROLL</span>
              </RpgBadge>
            </div>
            <div className="inline-flex items-center gap-2.5">
              <span className="rpg-mono text-[10px] tracking-[0.1em] uppercase text-[var(--rpg-ink-muted)]">
                {isZh ? "羊皮纸纹理" : "PARCHMENT GRAIN"}
              </span>
              <RpgToggle
                checked={parchmentGrain}
                onChange={setParchmentGrain}
                ariaLabel={isZh ? "切换羊皮纸纹理" : "Toggle parchment grain texture"}
              />
            </div>
          </div>

          <RpgFrame className="p-6 sm:p-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
              <div className="min-w-0 md:col-span-8">
                <p className="rpg-mono mb-2 text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--rpg-gold-text)]">
                  {isZh
                    ? "奇幻卷轴设计规范 · 原语实验室"
                    : "CHRONICLE SPECIFICATION · PRIMITIVES LAB"}
                </p>
                <h1 className="rpg-display text-[clamp(1.9rem,4.6vw,3.3rem)] leading-[1.08] font-bold text-[var(--rpg-ink)]">
                  {isZh
                    ? "奇幻卷轴 RPG · 纹章原语体系"
                    : "Fantasy RPG Scroll — Illuminated Primitives"}
                </h1>
              </div>
              <div className="flex min-w-0 items-center gap-3 md:col-span-4 md:justify-end">
                <RpgCrestMark className="h-11 w-11 shrink-0 text-[var(--rpg-ink)]" />
                <p className="rpg-serif text-sm leading-relaxed text-[var(--rpg-ink-secondary)]">
                  {isZh
                    ? "双倒角做旧鎏金边框、红蓝绿宝石状态槽、4×4 道具格与铁胆墨双模式羊皮卷。"
                    : "Double-bevel tarnished gold borders, ruby/sapphire/emerald bars, 4x4 slots, and dual oak/vellum skins."}
                </p>
              </div>
            </div>
          </RpgFrame>
        </header>

        {/* SECTION 01: Ornate Frame & Live HP / MP / XP Vitality Meters */}
        <section className="mb-14">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="rpg-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--rpg-gold-text)]">
                {isZh
                  ? "01 · 双倒角金框与宝石状态槽"
                  : "01 · DOUBLE-BEVEL GOLD FRAME & VITALITY METERS"}
              </span>
              <h2 className="rpg-display mt-1 text-2xl font-bold text-[var(--rpg-ink)] sm:text-3xl">
                {isZh
                  ? "交互式 HP / MP / XP 宝石槽位校准"
                  : "Interactive Ruby HP, Sapphire MP & Emerald XP"}
              </h2>
            </div>

            <RpgTabs
              value={activeChapter}
              onChange={setActiveChapter}
              options={[
                { value: "armory", label: isZh ? "武库" : "Armory", count: 4 },
                { value: "arcana", label: isZh ? "奥术" : "Arcana", count: 3 },
                { value: "alchemy", label: isZh ? "炼金" : "Alchemy", count: 5 },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <RpgFrame className="space-y-4 p-6 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rpg-border)] pb-3">
                <div className="inline-flex items-center gap-2">
                  <RpgIcon icon={Heart} size="sm" className="text-[var(--rpg-hp-text)]" />
                  <span className="rpg-display text-sm font-bold text-[var(--rpg-ink)]">
                    {isZh ? "烬谷守灯人 · 实时状态" : "ASHVALE WARDEN · LIVE VITALS"}
                  </span>
                </div>
                <RpgBadge tone="gold">LVL 07 · {activeChapter.toUpperCase()}</RpgBadge>
              </div>

              <div className="space-y-3.5">
                <RpgMeter kind="hp" label={isZh ? "生命值" : "Vitality"} current={hp} max={100} />
                <RpgMeter kind="mp" label={isZh ? "奥术法力" : "Arcana"} current={mp} max={60} />
                <RpgMeter
                  kind="xp"
                  label={isZh ? "编年历练" : "Chronicle"}
                  current={xp}
                  max={500}
                />
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                <RpgButton
                  size="sm"
                  variant="ruby"
                  onClick={() => setHp((v) => Math.max(8, v - 14))}
                >
                  <RpgIcon icon={Swords} size="xs" />
                  <span>{isZh ? "受击 -14 HP" : "Take -14 HP"}</span>
                </RpgButton>
                <RpgButton
                  size="sm"
                  variant="sapphire"
                  onClick={() => setMp((v) => Math.max(0, v - 10))}
                >
                  <RpgIcon icon={Wand2} size="xs" />
                  <span>{isZh ? "施法 -10 MP" : "Cast -10 MP"}</span>
                </RpgButton>
                <RpgButton
                  size="sm"
                  variant="emerald"
                  onClick={() => setXp((v) => (v + 60 >= 500 ? 60 : v + 60))}
                >
                  <RpgIcon icon={Sparkles} size="xs" />
                  <span>{isZh ? "完成委托 +60 XP" : "Quest +60 XP"}</span>
                </RpgButton>
                <RpgButton
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setHp(100);
                    setMp(60);
                  }}
                >
                  <RpgIcon icon={Flame} size="xs" />
                  <span>{isZh ? "营火休整" : "Campfire Rest"}</span>
                </RpgButton>
              </div>
            </RpgFrame>

            <RpgFrame
              variant="elevated"
              className="flex flex-col justify-between p-6 lg:col-span-5"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="rpg-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--rpg-gold-text)]">
                    {isZh ? "4×4 背包格原语试片" : "INVENTORY SLOT SPECIMENS"}
                  </span>
                  <span className="rpg-mono text-[10px] text-[var(--rpg-ink-muted)]">
                    {activeSlot.toUpperCase()}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2.5">
                  {SLOT_SPECIMENS.map((item) => (
                    <RpgSlotTile
                      key={item.id}
                      code={item.code}
                      name={item.name}
                      rarity={item.rarity}
                      qty={item.qty}
                      equipped={item.equipped}
                      selected={activeSlot === item.id}
                      icon={item.icon}
                      onClick={() => setActiveSlot(item.id)}
                    />
                  ))}
                  <RpgSlotTile empty />
                  <RpgSlotTile empty />
                  <RpgSlotTile empty />
                  <RpgSlotTile empty />
                </div>
              </div>
              <p className="rpg-serif mt-4 border-t border-[var(--rpg-border)] pt-3 text-xs leading-relaxed text-[var(--rpg-ink-secondary)]">
                {isZh
                  ? "每个道具格采用凹刻槽（.rpg-frame-inset），左上角以菱形宝石区分品质，右上角 E 标示已装备。"
                  : "Each slot uses a recessed bevel well (.rpg-frame-inset) with top-left rarity gems and an E seal when equipped."}
              </p>
            </RpgFrame>
          </div>
        </section>

        {/* SECTION 02: Dual-Realm Color Palette Ledger */}
        <section style={{ borderColor: "var(--rpg-border)" }} className="mb-14 border-t pt-12">
          <div className="mb-6">
            <span className="rpg-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--rpg-gold-text)]">
              {isZh
                ? "02 · 双界色板与 AA 对比纪律"
                : "02 · DUAL-REALM PALETTE & WCAG AA CALIBRATION"}
            </span>
            <h2 className="rpg-display mt-1 text-2xl font-bold text-[var(--rpg-ink)] sm:text-3xl">
              {isZh
                ? "黑曜酒馆橡木 × 古旧泥金羊皮卷"
                : "Obsidian Tavern Oak × Aged Illuminated Vellum"}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SWATCHES.map((sw) => (
              <RpgFrame key={sw.token} ornate={false} className="p-4">
                <div className="flex items-center gap-3.5">
                  <span
                    style={{
                      backgroundColor: `var(${sw.token})`,
                      borderColor: "var(--rpg-gold)",
                    }}
                    className="h-11 w-11 shrink-0 rounded-[2px] border"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[var(--rpg-ink)]">{sw.label}</div>
                    <div className="rpg-mono mt-0.5 text-[11px] text-[var(--rpg-gold-text)]">
                      {sw.hex}
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--rpg-ink-muted)]">{sw.note}</div>
                  </div>
                </div>
              </RpgFrame>
            ))}
          </div>
        </section>

        {/* SECTION 03: Controls, 7-State Inputs & 1.65px Forged-Brass Icons */}
        <section style={{ borderColor: "var(--rpg-border)" }} className="mb-14 border-t pt-12">
          <div className="mb-6">
            <span className="rpg-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--rpg-gold-text)]">
              {isZh
                ? "03 · 七态控件与 1.65PX 锻铜图标"
                : "03 · 7-STATE CONTROLS & 1.65PX FORGED-BRASS ICONS"}
            </span>
            <h2 className="rpg-display mt-1 text-2xl font-bold text-[var(--rpg-ink)] sm:text-3xl">
              {isZh
                ? "锻金动作按钮、加载校验态与纹章图标矩阵"
                : "Gilded Actions, Loading/Error States & Heraldic Icons"}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <RpgFrame className="space-y-5 p-5 lg:col-span-5">
              <div className="rpg-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--rpg-ink-muted)]">
                {isZh ? "按钮变体与加载/禁用态" : "BUTTON VARIANTS, LOADING & DISABLED"}
              </div>
              <div className="flex flex-wrap gap-2.5">
                <RpgButton variant="gold">
                  <RpgIcon icon={Dices} size="xs" />
                  <span>{isZh ? "掷 d20 检定" : "Roll d20"}</span>
                </RpgButton>
                <RpgButton variant="ruby">
                  <RpgIcon icon={Swords} size="xs" />
                  <span>{isZh ? "拔剑迎战" : "Strike"}</span>
                </RpgButton>
                <RpgButton variant="sapphire">
                  <RpgIcon icon={Wand2} size="xs" />
                  <span>{isZh ? "咏唱符文" : "Cast Ward"}</span>
                </RpgButton>
                <RpgButton variant="emerald">
                  <RpgIcon icon={ScrollText} size="xs" />
                  <span>{isZh ? "承接委托" : "Accept Quest"}</span>
                </RpgButton>
                <RpgButton variant="gold" loading>
                  <span>{isZh ? "封蜡验印中" : "Sealing..."}</span>
                </RpgButton>
                <RpgButton variant="outline" disabled>
                  <span>{isZh ? "遗物已锁" : "Sealed"}</span>
                </RpgButton>
              </div>

              <div style={{ borderColor: "var(--rpg-border)" }} className="space-y-3 border-t pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <RpgLoader
                    size="sm"
                    label={isZh ? "星盘占卜校准中 · ERA IV" : "Calibrating astrolabe · ERA IV"}
                  />
                  <RpgBadge tone="mp">
                    <span>DC 14 · INT</span>
                  </RpgBadge>
                </div>

                <RpgInput
                  label={isZh ? "公会纹章编号校验（Error 态示例）" : "GUILD CREST ID (ERROR STATE)"}
                  value="ASH-??"
                  readOnly
                  mono
                  error={
                    isZh
                      ? "纹章格式无效：需以 ASH- 开头并接至少 4 位字符。"
                      : "Invalid crest format: start with ASH- followed by at least 4 characters."
                  }
                />
              </div>

              <div
                style={{ borderColor: "var(--rpg-border)" }}
                className="flex flex-wrap items-center gap-2 border-t pt-4"
              >
                <RpgBadge tone="gold">
                  <RpgIcon icon={Crown} size="xs" />
                  <span>RELIC TIER</span>
                </RpgBadge>
                <RpgBadge tone="hp">
                  <span>CURSED SEAL</span>
                </RpgBadge>
                <RpgBadge tone="xp">
                  <span>+120 XP</span>
                </RpgBadge>
              </div>
            </RpgFrame>

            <RpgFrame className="p-5 lg:col-span-7">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="rpg-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--rpg-ink-muted)]">
                  {isZh ? "1.65PX 锻铜铭文图标矩阵" : "1.65PX FORGED-BRASS ICON MATRIX"}
                </span>
                <span className="rpg-mono text-[11px] font-semibold text-[var(--rpg-gold-text)]">
                  STROKE 1.65PX
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                {[
                  { icon: Sword, label: "BLADE" },
                  { icon: Shield, label: "AEGIS" },
                  { icon: Dices, label: "D20" },
                  { icon: ScrollText, label: "SCROLL" },
                  { icon: FlaskConical, label: "FLASK" },
                  { icon: Backpack, label: "PACK" },
                  { icon: Compass, label: "MAP" },
                  { icon: BookOpen, label: "CODEX" },
                  { icon: Flame, label: "HEARTH" },
                  { icon: Gem, label: "RELIC" },
                  { icon: Feather, label: "QUILL" },
                  { icon: KeyRound, label: "VAULT" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rpg-frame-inset flex min-w-0 flex-col items-center justify-center gap-1.5 py-3"
                  >
                    <RpgIcon icon={item.icon} size="md" className="text-[var(--rpg-gold-text)]" />
                    <span className="rpg-mono text-[9px] text-[var(--rpg-ink-muted)]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </RpgFrame>
          </div>
        </section>

        {/* SECTION 04: Tome Clasp Motion Lab & Craft Laws */}
        <section style={{ borderColor: "var(--rpg-border)" }} className="border-t pt-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="rpg-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--rpg-gold-text)]">
                {isZh ? "04 · 铜扣落位与卷轴舒展动效" : "04 · BRASS CLASP & SCROLL MOTION LAB"}
              </span>
              <h2 className="rpg-display mt-1 text-2xl font-bold text-[var(--rpg-ink)] sm:text-3xl">
                {isZh ? "沉稳重木节律 × 零弹簧抖动" : "Weighted Tome Rhythm × Zero Elastic Wobble"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <RpgButton
                size="sm"
                variant={slowFactor === 2 ? "ruby" : "outline"}
                onClick={() => setSlowFactor((f) => (f === 1 ? 2 : 1))}
              >
                <span>{slowFactor === 2 ? "2× SLOW" : "1× TOME"}</span>
              </RpgButton>
              <RpgButton
                size="sm"
                variant="gold"
                onClick={() => {
                  setTomeOpen((v) => !v);
                  setMotionRun((r) => r + 1);
                }}
              >
                <RpgIcon icon={tomeOpen ? RotateCcw : Play} size="xs" />
                <span>{isZh ? "演示卷轴动效" : "Replay Motion"}</span>
              </RpgButton>
            </div>
          </div>

          <RpgFrame ornate={false} className="mb-6 divide-y divide-[var(--rpg-border-faint)]">
            {MOTION_TRACKS.map((track) => (
              <div
                key={`${track.id}-${motionRun}`}
                className="grid grid-cols-1 gap-3 p-4 md:grid-cols-12 md:items-center"
              >
                <div className="min-w-0 md:col-span-5">
                  <div className="flex items-center gap-2">
                    <span className="rpg-mono text-xs font-semibold text-[var(--rpg-gold-text)]">
                      {track.code}
                    </span>
                    <span className="text-xs font-medium text-[var(--rpg-ink)]">{track.label}</span>
                  </div>
                  <div className="rpg-mono mt-0.5 text-[11px] text-[var(--rpg-ink-muted)]">
                    {track.spec}
                  </div>
                </div>
                <div className="min-w-0 md:col-span-7">
                  <div className="rpg-frame-inset relative h-6 w-full overflow-hidden p-0.5">
                    <div
                      style={{
                        backgroundColor: track.accent,
                        width: tomeOpen ? "86%" : "12%",
                        transitionProperty: "width",
                        transitionDuration: `${track.durationMs}ms`,
                        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                      className="h-full rounded-[1px]"
                    />
                  </div>
                </div>
              </div>
            ))}
          </RpgFrame>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <RpgFrame ornate={false} className="p-5">
              <div className="rpg-mono mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase text-[var(--rpg-xp-text)]">
                <RpgIcon icon={Sparkles} size="xs" />
                <span>{isZh ? "卷轴准绳 · DO" : "CHRONICLE CRAFT · DO"}</span>
              </div>
              <p className="rpg-serif text-sm leading-relaxed text-[var(--rpg-ink-secondary)]">
                {isZh
                  ? "以纯 CSS 双倒角鎏金框与凹刻背包格承载结构，状态槽数值统一置于槽外并采用 AA 文本 Token，保证深色橡木与浅色羊皮卷同等清晰。"
                  : "Use pure-CSS double-bevel gold frames and recessed slot wells, placing numeric HP/MP/XP readouts outside the bar in AA text tokens across both modes."}
              </p>
            </RpgFrame>
            <RpgFrame ornate={false} className="p-5">
              <div className="rpg-mono mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase text-[var(--rpg-hp-text)]">
                <RpgIcon icon={Flame} size="xs" />
                <span>{isZh ? "严禁失格 · DON'T" : "BANNED SLOP · DON'T"}</span>
              </div>
              <p className="rpg-serif text-sm leading-relaxed text-[var(--rpg-ink-secondary)]">
                {isZh
                  ? "禁止在浅色羊皮卷上直接写亮金色低对比字、禁止混入版权游戏商标或霓虹毛玻璃胶囊，保持经典桌面羊皮典籍的厚重手感。"
                  : "Never render pale raw gold copy directly on light vellum, ban copyrighted RPG trademarks or neon glass pills, and preserve tactile manuscript discipline."}
              </p>
            </RpgFrame>
          </div>
        </section>
      </div>
    </div>
  );
}

export default FantasyRpgPrimitivesDemo;
