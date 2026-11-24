import {
  BookOpen,
  Check,
  Copy,
  Crop,
  Droplets,
  Eye,
  Grid2x2,
  Layers,
  Printer,
  RotateCcw,
  Scissors,
  SlidersHorizontal,
  Sparkles,
  Stamp,
} from "lucide-react";
import * as React from "react";

export type RsoLocale = "zh" | "en";

export type RsoDrumId = "pink" | "blue" | "yellow" | "green" | "red";
export type RsoLayerMode = "both" | "plateA" | "plateB";

export interface RsoDrumSpec {
  id: RsoDrumId;
  code: string;
  hex: string;
  cssVar: string;
  inkTextVar: string;
  onFillVar: string;
  name: { zh: string; en: string };
  role: { zh: string; en: string };
}

export const RSO_DRUMS: Record<RsoDrumId, RsoDrumSpec> = {
  pink: {
    id: "pink",
    code: "DRUM-01",
    hex: "#ff48b0",
    cssVar: "var(--rso-pink)",
    inkTextVar: "var(--rso-pink-ink)",
    onFillVar: "var(--rso-on-light-drum)",
    name: { zh: "荧光粉", en: "Fluorescent Pink" },
    role: { zh: "主视觉叠印 / 艺术书展焦色", en: "Hero overprint / Zine spotlight" },
  },
  blue: {
    id: "blue",
    code: "DRUM-02",
    hex: "#0078bf",
    cssVar: "var(--rso-blue)",
    inkTextVar: "var(--rso-blue-ink)",
    onFillVar: "var(--rso-on-blue)",
    name: { zh: "孔版钴蓝", en: "Risograph Cobalt" },
    role: { zh: "结构主版 / 技术校样蓝", en: "Structural plate / Proof cobalt" },
  },
  yellow: {
    id: "yellow",
    code: "DRUM-03",
    hex: "#ffd800",
    cssVar: "var(--rso-yellow)",
    inkTextVar: "var(--rso-yellow-ink)",
    onFillVar: "var(--rso-on-light-drum)",
    name: { zh: "向日葵黄", en: "Sunflower Yellow" },
    role: { zh: "高亮底版 / 橘绿叠色源", en: "Highlight base / Warm overprint" },
  },
  green: {
    id: "green",
    code: "DRUM-04",
    hex: "#00a95c",
    cssVar: "var(--rso-green)",
    inkTextVar: "var(--rso-green-ink)",
    onFillVar: "var(--rso-on-light-drum)",
    name: { zh: "凯莉绿", en: "Kelly Green" },
    role: { zh: "印完质检 / 环保大豆墨标", en: "Approved proof / Soy-ink eco badge" },
  },
  red: {
    id: "red",
    code: "DRUM-05",
    hex: "#f15060",
    cssVar: "var(--rso-red)",
    inkTextVar: "var(--rso-red-ink)",
    onFillVar: "var(--rso-on-light-drum)",
    name: { zh: "明朱红", en: "Bright Red" },
    role: { zh: "限量刊号 / 急件印章", en: "Limited edition / Press alert" },
  },
};

export const RSO_DRUM_LIST: RsoDrumSpec[] = [
  RSO_DRUMS.pink,
  RSO_DRUMS.blue,
  RSO_DRUMS.yellow,
  RSO_DRUMS.green,
  RSO_DRUMS.red,
];

export function describeRsoOverprint(a: RsoDrumId, b: RsoDrumId, locale: RsoLocale): string {
  const pair = [a, b].sort().join("+");
  const isZh = locale === "zh";
  switch (pair) {
    case "blue+pink":
      return isZh ? "孔版深蓝紫（经典双色叠印）" : "Riso Deep Violet (Classic 2-Drum)";
    case "pink+yellow":
      return isZh ? "荧光珊瑚橘（暖调海报叠印）" : "Fluorescent Tangerine Overprint";
    case "blue+yellow":
      return isZh ? "松针森林绿（自然网点叠印）" : "Botanical Forest Green Overprint";
    case "green+pink":
      return isZh ? "暗酒棕红（高对比艺术志）" : "Deep Mulberry Umber Overprint";
    case "blue+red":
      return isZh ? "深莓果紫（双版画册暗部）" : "Imperial Berry Plum Overprint";
    case "red+yellow":
      return isZh ? "暖柿子橙（高饱展览标语）" : "Vermilion Persimmon Overprint";
    case "blue+green":
      return isZh ? "孔雀深青（冷调建筑版画）" : "Deep Peacock Teal Overprint";
    case "green+yellow":
      return isZh ? "柠檬苔藓绿（明亮网点渐层）" : "Chartreuse Moss Overprint";
    case "green+red":
      return isZh ? "焙焦褐墨（复古木刻质感）" : "Roasted Espresso Overprint";
    case "pink+red":
      return isZh ? "霓虹洋红（双倍浓墨压印）" : "Double-Hit Magenta Punch";
    default:
      return isZh ? "同色双遍加浓叠印" : "Double-Pass Rich Spot Impression";
  }
}

/**
 * Clean-room Risograph dual-plate registration emblem (zero proprietary marks).
 */
export function RsoMark({
  className = "h-8 w-8",
  offset = 2,
}: {
  className?: string;
  offset?: number;
}) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={`rso-isolate shrink-0 ${className}`}
      aria-hidden="true"
    >
      <circle cx="16" cy="17" r="10" fill="var(--rso-pink)" className="rso-overprint-layer" />
      <circle
        cx={16 + offset * 1.15}
        cy={17 + offset * 0.85}
        r="10"
        fill="var(--rso-blue)"
        className="rso-overprint-layer"
      />
      <circle cx="18" cy="18" r="14" stroke="var(--rso-rule)" strokeWidth="1.5" />
      <path
        d="M18 2V7M18 29V34M2 18H7M29 18H34"
        stroke="var(--rso-rule)"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
      <circle
        cx="18"
        cy="18"
        r="2.2"
        fill="var(--rso-paper)"
        stroke="var(--rso-rule)"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export type RsoIconSize = "xs" | "sm" | "md" | "lg";

const RSO_ICON_SPECS: Record<RsoIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 2.1 },
  sm: { px: 16, stroke: 2 },
  md: { px: 18, stroke: 2 },
  lg: { px: 22, stroke: 2 },
};

/**
 * Calibrated 2px chunky stencil-print icon wrapper over lucide-react.
 */
export function RsoIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: RsoIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = RSO_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * 6 Clean-Room Dual-Plate Risograph Spot Stamps with genuine multiply/screen overlap.
 */
export type RsoStampKind =
  | "drum"
  | "registration"
  | "halftone-sun"
  | "scissors-crop"
  | "zine-fold"
  | "ink-drop";

export function RsoStamp({
  kind,
  className = "h-12 w-12",
}: {
  kind: RsoStampKind;
  className?: string;
}) {
  switch (kind) {
    case "drum":
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={`rso-isolate ${className}`}
          aria-hidden="true"
        >
          <rect
            x="7"
            y="13"
            width="30"
            height="20"
            rx="8"
            fill="var(--rso-blue)"
            className="rso-overprint-layer"
          />
          <rect
            x="11"
            y="16"
            width="30"
            height="20"
            rx="8"
            fill="var(--rso-pink)"
            className="rso-overprint-layer"
          />
          <ellipse
            cx="14"
            cy="24"
            rx="5"
            ry="9"
            fill="var(--rso-yellow)"
            className="rso-overprint-layer"
          />
          <rect
            x="9"
            y="14"
            width="30"
            height="20"
            rx="8"
            stroke="var(--rso-rule)"
            strokeWidth="2"
          />
          <circle cx="14" cy="24" r="2.2" fill="var(--rso-rule)" />
          <path
            d="M23 20H33M23 25H31"
            stroke="var(--rso-rule)"
            strokeWidth="2"
            strokeLinecap="square"
          />
        </svg>
      );
    case "registration":
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={`rso-isolate ${className}`}
          aria-hidden="true"
        >
          <circle cx="22" cy="22" r="12" fill="var(--rso-yellow)" className="rso-overprint-layer" />
          <circle cx="27" cy="26" r="11" fill="var(--rso-pink)" className="rso-overprint-layer" />
          <circle cx="24" cy="24" r="13" stroke="var(--rso-rule)" strokeWidth="2" />
          <path d="M24 5V43M5 24H43" stroke="var(--rso-rule)" strokeWidth="1.8" />
          <circle
            cx="24"
            cy="24"
            r="3"
            fill="var(--rso-paper)"
            stroke="var(--rso-rule)"
            strokeWidth="2"
          />
        </svg>
      );
    case "halftone-sun":
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={`rso-isolate ${className}`}
          aria-hidden="true"
        >
          <circle cx="21" cy="22" r="13" fill="var(--rso-yellow)" className="rso-overprint-layer" />
          <circle cx="28" cy="26" r="11" fill="var(--rso-red)" className="rso-overprint-layer" />
          <circle cx="16" cy="18" r="2" fill="var(--rso-rule)" />
          <circle cx="23" cy="18" r="2" fill="var(--rso-rule)" />
          <circle cx="30" cy="18" r="2" fill="var(--rso-rule)" />
          <circle cx="19" cy="24" r="2" fill="var(--rso-rule)" />
          <circle cx="26" cy="24" r="2" fill="var(--rso-rule)" />
          <circle cx="23" cy="30" r="2" fill="var(--rso-rule)" />
          <circle
            cx="24"
            cy="24"
            r="16"
            stroke="var(--rso-rule)"
            strokeWidth="1.8"
            strokeDasharray="3 3"
          />
        </svg>
      );
    case "scissors-crop":
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={`rso-isolate ${className}`}
          aria-hidden="true"
        >
          <rect
            x="11"
            y="11"
            width="24"
            height="24"
            fill="var(--rso-green)"
            className="rso-overprint-layer"
          />
          <rect
            x="15"
            y="15"
            width="22"
            height="22"
            fill="var(--rso-yellow)"
            className="rso-overprint-layer"
          />
          <path
            d="M12 6V12H6M36 6V12H42M12 42V36H6M36 42V36H42"
            stroke="var(--rso-rule)"
            strokeWidth="2"
            strokeLinecap="square"
          />
          <rect
            x="12"
            y="12"
            width="24"
            height="24"
            stroke="var(--rso-rule)"
            strokeWidth="1.8"
            strokeDasharray="4 3"
          />
        </svg>
      );
    case "zine-fold":
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={`rso-isolate ${className}`}
          aria-hidden="true"
        >
          <path
            d="M9 12L23 16V37L9 33V12Z"
            fill="var(--rso-blue)"
            className="rso-overprint-layer"
          />
          <path
            d="M25 14L39 10V31L25 35V14Z"
            fill="var(--rso-pink)"
            className="rso-overprint-layer"
          />
          <path
            d="M10 11L24 15L38 11V33L24 37L10 33V11Z"
            stroke="var(--rso-rule)"
            strokeWidth="2"
            strokeLinejoin="miter"
          />
          <path d="M24 15V37" stroke="var(--rso-rule)" strokeWidth="2" />
        </svg>
      );
    case "ink-drop":
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={`rso-isolate ${className}`}
          aria-hidden="true"
        >
          <path
            d="M22 8C22 8 11 21 11 29C11 35 16 39 22 39C28 39 33 35 33 29C33 21 22 8 22 8Z"
            fill="var(--rso-pink)"
            className="rso-overprint-layer"
          />
          <path
            d="M27 11C27 11 17 22 17 30C17 36 21 40 27 40C33 40 37 36 37 30C37 22 27 11 27 11Z"
            fill="var(--rso-blue)"
            className="rso-overprint-layer"
          />
          <path
            d="M24 9C24 9 13 22 13 29.5C13 35.3 17.9 40 24 40C30.1 40 35 35.3 35 29.5C35 22 24 9 24 9Z"
            stroke="var(--rso-rule)"
            strokeWidth="2"
          />
        </svg>
      );
  }
}

/**
 * Registration Crop-Mark Card Frame with technical L-corners & optional crosshair badge.
 */
export interface RsoCropFrameProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string;
  cornerTag?: string;
  showCrosshair?: boolean;
  tone?: "surface" | "alt" | "paper";
}

export function RsoCropFrame({
  label,
  cornerTag,
  showCrosshair = true,
  tone = "surface",
  className = "",
  children,
  ...props
}: RsoCropFrameProps) {
  const bg =
    tone === "alt"
      ? "var(--rso-surface-alt)"
      : tone === "paper"
        ? "var(--rso-paper)"
        : "var(--rso-surface)";

  return (
    <div
      style={tone === "paper" ? { backgroundColor: bg } : undefined}
      className={`${tone === "alt" ? "rso-sheet-alt" : "rso-sheet"} relative min-w-0 rounded-[2px] p-4 sm:p-6 ${className}`}
      {...props}
    >
      {/* Four Inset Technical Crop Brackets (never overflow container) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1.5 left-1.5 h-2.5 w-2.5 border-t-[1.5px] border-l-[1.5px] border-[var(--rso-crop-color)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1.5 right-1.5 h-2.5 w-2.5 border-t-[1.5px] border-r-[1.5px] border-[var(--rso-crop-color)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 left-1.5 h-2.5 w-2.5 border-b-[1.5px] border-l-[1.5px] border-[var(--rso-crop-color)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-1.5 bottom-1.5 h-2.5 w-2.5 border-r-[1.5px] border-b-[1.5px] border-[var(--rso-crop-color)]"
      />

      {label || cornerTag ? (
        <div
          style={{ fontFamily: "var(--rso-font-mono)" }}
          className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-[var(--rso-rule-subtle)] pb-2.5 text-[11px] font-bold uppercase tracking-wider text-[var(--rso-ink-muted)]"
        >
          <span className="inline-flex items-center gap-1.5">
            {showCrosshair ? (
              <span aria-hidden="true" className="text-xs font-extrabold text-[var(--rso-ink)]">
                ⊕
              </span>
            ) : null}
            <span>{label}</span>
          </span>
          {cornerTag ? (
            <span className="rounded-[2px] border border-[var(--rso-rule-subtle)] bg-[var(--rso-surface-alt)] px-1.5 py-0.5 text-[10px] font-extrabold text-[var(--rso-ink)]">
              {cornerTag}
            </span>
          ) : null}
        </div>
      ) : null}

      {children}
    </div>
  );
}

/**
 * Dual-Plate Overprint Display Text with real-time misregistration shift (0px-6px).
 * Always stays clipped inside an isolated wrapper to guarantee 0px mobile overflow.
 */
export function RsoOverprintText({
  text,
  plateA = "pink",
  plateB = "blue",
  offset = 2,
  layerMode = "both",
  className = "",
}: {
  text: string;
  plateA?: RsoDrumId;
  plateB?: RsoDrumId;
  offset?: number;
  layerMode?: RsoLayerMode;
  className?: string;
}) {
  const showA = layerMode === "both" || layerMode === "plateA";
  const showB = layerMode === "both" || layerMode === "plateB";
  const safeOffset = Math.max(0, Math.min(6, offset));

  return (
    <span
      style={{ fontFamily: "var(--rso-font-display)" }}
      className={`rso-isolate relative inline-block max-w-full select-none leading-[1.08] font-extrabold tracking-tight ${className}`}
    >
      {/* Hidden sizing anchor keeps layout geometry stable at every offset */}
      <span className="invisible block" aria-hidden="true">
        {text}
      </span>

      {showA ? (
        <span
          style={{
            color: RSO_DRUMS[plateA].cssVar,
          }}
          className="rso-overprint-layer absolute inset-0 block"
        >
          {text}
        </span>
      ) : null}

      {showB ? (
        <span
          aria-hidden={showA ? "true" : undefined}
          style={{
            color: RSO_DRUMS[plateB].cssVar,
            transform: `translate(${safeOffset}px, ${Math.round(safeOffset * 0.75)}px)`,
            transition: "transform 110ms var(--rso-ease-feed)",
          }}
          className="rso-overprint-layer absolute inset-0 block"
        >
          {text}
        </span>
      ) : null}
    </span>
  );
}

/**
 * Interactive Misregistration Slider (0px-6px) with tabular readout & snap presets.
 */
export function RsoMisregSlider({
  value,
  onChange,
  locale = "zh",
  compact = false,
}: {
  value: number;
  onChange: (next: number) => void;
  locale?: RsoLocale;
  compact?: boolean;
}) {
  const isZh = locale === "zh";
  const id = React.useId();
  return (
    <div className="min-w-0 space-y-2">
      <div
        style={{ fontFamily: "var(--rso-font-mono)" }}
        className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-extrabold uppercase tracking-wider"
      >
        <label htmlFor={id} className="inline-flex items-center gap-1.5 text-[var(--rso-ink)]">
          <RsoIcon icon={SlidersHorizontal} size="xs" />
          {isZh ? "套印错位偏移 (Misregistration)" : "Plate Misregistration"}
        </label>
        <span className="rounded-[2px] border border-[var(--rso-rule)] bg-[var(--rso-yellow)] px-1.5 py-0.5 tabular-nums text-[var(--rso-on-light-drum)]">
          +{value}px / +{Math.round(value * 0.75)}px
        </span>
      </div>

      <div className="flex items-center gap-2.5">
        <input
          id={id}
          type="range"
          min={0}
          max={6}
          step={1}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-label={isZh ? "套印错位像素偏移" : "Plate misregistration offset in pixels"}
          className="rso-focusable h-2 w-full min-w-0 cursor-pointer accent-[var(--rso-pink)]"
        />
        {!compact ? (
          <div className="flex shrink-0 items-center gap-1">
            {[0, 2, 4, 6].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => onChange(n)}
                style={{
                  fontFamily: "var(--rso-font-mono)",
                  backgroundColor: value === n ? "var(--rso-ink)" : "var(--rso-surface-alt)",
                  color: value === n ? "var(--rso-on-ink)" : "var(--rso-ink)",
                }}
                className="rso-focusable cursor-pointer rounded-[2px] border border-[var(--rso-rule)] px-1.5 py-0.5 text-[10px] font-extrabold tabular-nums"
              >
                {n}px
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

/**
 * Tactile Press Button using authentic WCAG-calibrated Soy-Ink Drum tones.
 */
export type RsoButtonTone = RsoDrumId | "paper" | "ink";

export interface RsoButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: RsoButtonTone;
  size?: "sm" | "md" | "lg";
  active?: boolean;
  loading?: boolean;
}

export function RsoButton({
  tone = "pink",
  size = "md",
  active = false,
  loading = false,
  disabled,
  className = "",
  style,
  children,
  ...props
}: RsoButtonProps) {
  const palette =
    tone === "paper"
      ? { bg: "var(--rso-surface)", fg: "var(--rso-ink)" }
      : tone === "ink"
        ? { bg: "var(--rso-ink)", fg: "var(--rso-on-ink)" }
        : { bg: RSO_DRUMS[tone].cssVar, fg: RSO_DRUMS[tone].onFillVar };

  const sizeClass =
    size === "sm"
      ? "h-8 px-3 text-xs gap-1.5"
      : size === "lg"
        ? "h-11 px-5 text-sm gap-2"
        : "h-9 px-4 text-xs sm:text-sm gap-1.5";

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      data-active={active ? "true" : undefined}
      style={{
        backgroundColor: palette.bg,
        color: palette.fg,
        fontFamily: "var(--rso-font-sans)",
        ...style,
      }}
      className={[
        "rso-btn rso-focusable inline-flex cursor-pointer select-none items-center justify-center rounded-[2px] font-bold tracking-tight whitespace-nowrap",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--rso-blue)] dark:focus-visible:outline-[var(--rso-yellow)]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? (
        <span aria-hidden="true" className="inline-flex items-center gap-0.5">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current opacity-70" />
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current opacity-40" />
        </span>
      ) : null}
      {children}
    </button>
  );
}

/**
 * Mechanical Drum-Feed Loading Bar for stencil master-cutting & proof sync.
 */
export function RsoLoadingBar({
  label,
  drum = "pink",
  className = "",
}: {
  label?: string;
  drum?: RsoDrumId;
  className?: string;
}) {
  return (
    <div role="status" aria-live="polite" className={`min-w-0 space-y-1.5 ${className}`}>
      {label ? (
        <div
          style={{ fontFamily: "var(--rso-font-mono)" }}
          className="flex items-center justify-between gap-2 text-[10px] font-extrabold uppercase tracking-wider text-[var(--rso-ink-muted)]"
        >
          <span className="truncate">⊕ {label}</span>
          <span style={{ color: RSO_DRUMS[drum].inkTextVar }}>FEEDING</span>
        </div>
      ) : null}
      <div className="relative h-2 w-full overflow-hidden rounded-[2px] border border-[var(--rso-rule)] bg-[var(--rso-surface-alt)]">
        <span
          aria-hidden="true"
          style={{ backgroundColor: RSO_DRUMS[drum].cssVar }}
          className="rso-loading-bar absolute inset-y-0 left-0 block w-1/3 border-r border-[var(--rso-rule)]"
        />
      </div>
    </div>
  );
}

/**
 * Soy-Ink Drum Selector Pill showing authentic pigment dot + crisp WCAG text.
 */
export function RsoDrumPill({
  drum,
  selected = false,
  onClick,
  locale = "zh",
  compact = false,
}: {
  drum: RsoDrumId;
  selected?: boolean;
  onClick?: () => void;
  locale?: RsoLocale;
  compact?: boolean;
}) {
  const spec = RSO_DRUMS[drum];
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      style={{
        backgroundColor: selected ? spec.cssVar : "var(--rso-surface)",
        color: selected ? spec.onFillVar : "var(--rso-ink)",
        fontFamily: "var(--rso-font-mono)",
      }}
      className="rso-focusable inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border-[1.5px] border-[var(--rso-rule)] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide whitespace-nowrap transition-transform duration-100 active:translate-y-px"
    >
      <span
        aria-hidden="true"
        style={{
          backgroundColor: spec.cssVar,
          borderColor: selected ? spec.onFillVar : "var(--rso-rule)",
        }}
        className="h-2.5 w-2.5 shrink-0 rounded-full border"
      />
      <span>{compact ? spec.name[locale] : `${spec.name[locale]}`}</span>
    </button>
  );
}

/**
 * Registration Badge / Colophon Stamp Tag.
 */
export function RsoBadge({
  tone = "paper",
  className = "",
  children,
}: {
  tone?: RsoButtonTone;
  className?: string;
  children: React.ReactNode;
}) {
  const palette =
    tone === "paper"
      ? { bg: "var(--rso-surface-alt)", fg: "var(--rso-ink)" }
      : tone === "ink"
        ? { bg: "var(--rso-ink)", fg: "var(--rso-on-ink)" }
        : { bg: RSO_DRUMS[tone].cssVar, fg: RSO_DRUMS[tone].onFillVar };

  return (
    <span
      style={{
        backgroundColor: palette.bg,
        color: palette.fg,
        fontFamily: "var(--rso-font-mono)",
      }}
      className={`inline-flex items-center gap-1 rounded-[2px] border border-[var(--rso-rule)] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Uncoated Paper Press Form Input.
 */
export interface RsoInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helper?: string;
  error?: string;
}

export function RsoInput({ label, helper, error, className = "", id, ...props }: RsoInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const feedbackId = `${inputId}-feedback`;
  const hasError = Boolean(error);

  return (
    <div className="min-w-0 w-full space-y-1.5">
      {label ? (
        <label
          htmlFor={inputId}
          style={{ fontFamily: "var(--rso-font-mono)" }}
          className="block text-[11px] font-extrabold uppercase tracking-wider text-[var(--rso-ink)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={hasError || undefined}
        aria-describedby={error || helper ? feedbackId : undefined}
        style={{
          fontFamily: "var(--rso-font-sans)",
          backgroundColor: "var(--rso-paper)",
          color: "var(--rso-ink)",
        }}
        className={[
          "rso-focusable w-full min-w-0 rounded-[2px] border-[1.5px] px-3 py-2 text-sm font-medium placeholder:text-[var(--rso-ink-muted)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--rso-blue)] dark:focus-visible:outline-[var(--rso-yellow)]",
          "disabled:cursor-not-allowed disabled:opacity-55",
          hasError
            ? "border-[var(--rso-red)] shadow-[2px_2px_0_var(--rso-red)]"
            : "border-[var(--rso-rule)]",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={feedbackId}
          role="alert"
          style={{ color: "var(--rso-red-ink)", fontFamily: "var(--rso-font-mono)" }}
          className="rso-jolt text-[11px] font-extrabold"
        >
          ✕ {error}
        </p>
      ) : helper ? (
        <p id={feedbackId} className="text-[11px] font-medium text-[var(--rso-ink-muted)]">
          {helper}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Mechanical Drum-Lever Toggle Switch.
 */
export function RsoSwitch({
  checked,
  onChange,
  ariaLabel,
  drum = "green",
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  ariaLabel: string;
  drum?: RsoDrumId;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={() => onChange(!checked)}
      style={{
        backgroundColor: checked ? RSO_DRUMS[drum].cssVar : "var(--rso-surface-alt)",
      }}
      className="rso-focusable relative inline-flex h-6 w-12 shrink-0 cursor-pointer items-center rounded-[2px] border-[1.5px] border-[var(--rso-rule)] p-0.5 transition-colors duration-100"
    >
      <span
        style={{
          backgroundColor: checked ? RSO_DRUMS[drum].onFillVar : "var(--rso-ink)",
        }}
        className={`block h-4 w-4 rounded-[1px] transition-transform duration-100 ${
          checked ? "translate-x-6" : "translate-x-0"
        }`}
      />
    </button>
  );
}

/* ==========================================================================
 * Interactive Primitives Lab (Default Scene Export)
 * ========================================================================== */

export default function RisographPrimitivesDemo({
  locale = "zh",
}: {
  locale?: RsoLocale;
} = {}) {
  const isZh = locale === "zh";

  // 1. Overprint & Misregistration Lab State
  const [plateA, setPlateA] = React.useState<RsoDrumId>("pink");
  const [plateB, setPlateB] = React.useState<RsoDrumId>("blue");
  const [offsetPx, setOffsetPx] = React.useState<number>(3);
  const [layerMode, setLayerMode] = React.useState<RsoLayerMode>("both");
  const [copiedCss, setCopiedCss] = React.useState(false);

  // 2. Halftone Density Swatches State
  const [swatchDrum, setSwatchDrum] = React.useState<RsoDrumId>("pink");

  // 3. Controls & Iconography State
  const [autoTrap, setAutoTrap] = React.useState(true);
  const [showMarks, setShowMarks] = React.useState(true);
  const [editionInput, setEditionInput] = React.useState("ED. 042 / 150");
  const [strokeCompare, setStrokeCompare] = React.useState<"stencil" | "thin">("stencil");
  const [selectedIcon, setSelectedIcon] = React.useState("printer");

  // 4. Drum-Feed Motion Lab State
  const [slowMo, setSlowMo] = React.useState(false);
  const [raceRun, setRaceRun] = React.useState(0);
  const [raceOn, setRaceOn] = React.useState(true);
  const [proofStampIdx, setProofStampIdx] = React.useState(0);
  const [proofStampKey, setProofStampKey] = React.useState(0);

  const overlapLabel = describeRsoOverprint(plateA, plateB, locale);

  const cssSnippet = `.rso-plate-b { color: ${RSO_DRUMS[plateB].hex}; mix-blend-mode: var(--rso-blend-mode); transform: translate(${offsetPx}px, ${Math.round(offsetPx * 0.75)}px); }`;

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(cssSnippet).catch(() => {});
    }
    setCopiedCss(true);
    window.setTimeout(() => setCopiedCss(false), 1500);
  };

  const replayRace = () => {
    setRaceOn(false);
    setRaceRun((n) => n + 1);
    window.setTimeout(() => setRaceOn(true), 60);
  };

  const proofStamps: { label: string; tone: RsoDrumId }[] = isZh
    ? [
        { label: "⊕ 校样通过 · 70 LPI", tone: "green" },
        { label: "DRUM A+B · 大豆油墨叠印", tone: "pink" },
        { label: "限印 150 册 · 未涂布再生纸", tone: "yellow" },
        { label: "加急制版 · 钴蓝主滚筒", tone: "blue" },
      ]
    : [
        { label: "⊕ PROOF OK · 70 LPI", tone: "green" },
        { label: "DRUM A+B · SOY OVERPRINT", tone: "pink" },
        { label: "ED. 150 · UNCOATED PAPER", tone: "yellow" },
        { label: "MASTER CUT · COBALT DRUM", tone: "blue" },
      ];

  const activeProofStamp = proofStamps[proofStampIdx % proofStamps.length];

  const specIcons = [
    { id: "printer", label: isZh ? "印机" : "Press", icon: Printer, drum: "blue" as RsoDrumId },
    { id: "layers", label: isZh ? "叠印" : "Overprint", icon: Layers, drum: "pink" as RsoDrumId },
    { id: "crop", label: isZh ? "裁切" : "Crop", icon: Crop, drum: "yellow" as RsoDrumId },
    {
      id: "droplets",
      label: isZh ? "豆墨" : "Soy Ink",
      icon: Droplets,
      drum: "green" as RsoDrumId,
    },
    { id: "grid", label: isZh ? "网点" : "Halftone", icon: Grid2x2, drum: "red" as RsoDrumId },
    { id: "book", label: isZh ? "画册" : "Zine", icon: BookOpen, drum: "pink" as RsoDrumId },
    { id: "scissors", label: isZh ? "骑马钉" : "Trim", icon: Scissors, drum: "blue" as RsoDrumId },
    { id: "stamp", label: isZh ? "版号" : "Edition", icon: Stamp, drum: "yellow" as RsoDrumId },
  ];

  const stampGallery: { kind: RsoStampKind; label: string }[] = [
    { kind: "drum", label: isZh ? "油墨滚筒" : "Ink Drum" },
    { kind: "registration", label: isZh ? "套准十字" : "Reg Target" },
    { kind: "halftone-sun", label: isZh ? "半色调日轮" : "Halftone Sun" },
    { kind: "scissors-crop", label: isZh ? "裁切角标" : "Crop Box" },
    { kind: "zine-fold", label: isZh ? "折页画册" : "Zine Fold" },
    { kind: "ink-drop", label: isZh ? "大豆墨滴" : "Soy Drop" },
  ];

  const showPlateA = layerMode === "both" || layerMode === "plateA";
  const showPlateB = layerMode === "both" || layerMode === "plateB";

  return (
    <div className="rso-canvas min-h-screen w-full min-w-0 overflow-x-hidden px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Header */}
        <header className="flex flex-col gap-4 border-b-[1.5px] border-[var(--rso-rule)] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0 space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <RsoBadge tone="pink">TN-THEME-013 · RISOGRAPH</RsoBadge>
              <RsoBadge tone="blue">SOY-INK OVERPRINT</RsoBadge>
              <RsoBadge tone="yellow">⊕ 70 LPI HALFTONE</RsoBadge>
            </div>
            <h1 className="text-3xl sm:text-5xl">
              <RsoOverprintText
                text={isZh ? "孔版印刷原语与叠印实验室" : "Risograph Overprint & Press Lab"}
                plateA={plateA}
                plateB={plateB}
                offset={Math.min(3, offsetPx)}
              />
            </h1>
            <p className="max-w-2xl text-sm font-medium leading-relaxed text-[var(--rso-ink-secondary)]">
              {isZh
                ? "在暖再生未涂布纸与暗房打样台之间自由切换：实时操控大豆油墨双版叠印（Light multiply / Dark screen）、0–6px 错版套准滑块、纯 CSS 半色调网点与滚筒进纸机械动效。"
                : "Real 2-plate soy-ink overprinting (multiply on warm recycled paper, calibrated screen in Darkroom mode), live 0–6px misregistration control, pure CSS radial-gradient halftone screens, and mechanical drum-feed motion."}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2.5">
            <RsoMark className="h-11 w-11" offset={Math.min(4, offsetPx)} />
          </div>
        </header>

        {/* SECTION 1: Interactive Overprint & Misregistration Lab */}
        <RsoCropFrame
          label={
            isZh
              ? "01 / 实时双版叠印与错位实验室"
              : "01 / INTERACTIVE OVERPRINT & MISREGISTRATION LAB"
          }
          cornerTag={`OFFSET +${offsetPx}PX`}
        >
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Controls Column */}
            <div className="min-w-0 space-y-5 lg:col-span-6">
              {/* Plate A Picker */}
              <div className="space-y-2">
                <div
                  style={{ fontFamily: "var(--rso-font-mono)" }}
                  className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--rso-ink-muted)]"
                >
                  {isZh ? "A 滚筒主版油墨 (Plate A)" : "Drum A — Base Plate Ink"}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {RSO_DRUM_LIST.map((d) => (
                    <RsoDrumPill
                      key={d.id}
                      drum={d.id}
                      locale={locale}
                      selected={plateA === d.id}
                      onClick={() => setPlateA(d.id)}
                    />
                  ))}
                </div>
              </div>

              {/* Plate B Picker */}
              <div className="space-y-2">
                <div
                  style={{ fontFamily: "var(--rso-font-mono)" }}
                  className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--rso-ink-muted)]"
                >
                  {isZh
                    ? "B 滚筒叠印油墨 (Plate B · 随滑块错位)"
                    : "Drum B — Overprint Plate (Shifts Live)"}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {RSO_DRUM_LIST.map((d) => (
                    <RsoDrumPill
                      key={d.id}
                      drum={d.id}
                      locale={locale}
                      selected={plateB === d.id}
                      onClick={() => setPlateB(d.id)}
                    />
                  ))}
                </div>
              </div>

              {/* Live Misregistration Slider */}
              <div className="rounded-[2px] border border-[var(--rso-rule)] bg-[var(--rso-paper)] p-3.5">
                <RsoMisregSlider value={offsetPx} onChange={setOffsetPx} locale={locale} />
              </div>

              {/* Plate Isolation Controls */}
              <div className="space-y-2">
                <div
                  style={{ fontFamily: "var(--rso-font-mono)" }}
                  className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[var(--rso-ink-muted)]"
                >
                  <RsoIcon icon={Eye} size="xs" />
                  {isZh ? "分色校样隔离 (Plate Separation)" : "Plate Separation View"}
                </div>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { id: "both", zh: "完整叠印", en: "Overprint" },
                      { id: "plateA", zh: "仅 A 版", en: "Plate A" },
                      { id: "plateB", zh: "仅 B 版", en: "Plate B" },
                    ] as const
                  ).map((mode) => (
                    <RsoButton
                      key={mode.id}
                      size="sm"
                      tone={layerMode === mode.id ? "ink" : "paper"}
                      active={layerMode === mode.id}
                      onClick={() => setLayerMode(mode.id)}
                    >
                      {isZh ? mode.zh : mode.en}
                    </RsoButton>
                  ))}
                </div>
              </div>

              {/* Live Overlap Chemistry Callout */}
              <div className="rounded-[2px] border border-dashed border-[var(--rso-rule)] bg-[var(--rso-surface-alt)] px-3.5 py-2.5 text-xs">
                <span
                  style={{ fontFamily: "var(--rso-font-mono)" }}
                  className="font-extrabold uppercase text-[var(--rso-ink-muted)]"
                >
                  {isZh ? "交叠混色：" : "OVERLAP CHEMISTRY: "}
                </span>
                <span className="font-bold text-[var(--rso-ink)]">{overlapLabel}</span>
              </div>
            </div>

            {/* Live Proof Stage */}
            <div className="min-w-0 flex flex-col justify-between gap-4 rounded-[2px] border-[1.5px] border-[var(--rso-rule)] bg-[var(--rso-paper)] p-4 sm:p-5 lg:col-span-6">
              <div className="rso-isolate relative flex min-h-[230px] flex-col items-center justify-center overflow-hidden rounded-[2px] border border-dashed border-[var(--rso-rule-subtle)] bg-[var(--rso-surface)] p-6">
                {/* Corner Registration Crosshairs */}
                <span
                  aria-hidden="true"
                  style={{ fontFamily: "var(--rso-font-mono)" }}
                  className="pointer-events-none absolute top-2 left-2.5 text-[11px] font-bold text-[var(--rso-crop-color)]"
                >
                  ⊕ {RSO_DRUMS[plateA].code}
                </span>
                <span
                  aria-hidden="true"
                  style={{ fontFamily: "var(--rso-font-mono)" }}
                  className="pointer-events-none absolute top-2 right-2.5 text-[11px] font-bold text-[var(--rso-crop-color)]"
                >
                  {RSO_DRUMS[plateB].code} ⊕
                </span>

                {/* Halftone Background Band */}
                {showPlateA ? (
                  <div
                    aria-hidden="true"
                    style={{ color: RSO_DRUMS[plateA].cssVar }}
                    className="rso-overprint-layer rso-halftone-45 pointer-events-none absolute inset-y-4 left-4 w-28 opacity-75"
                  />
                ) : null}

                {/* Overlapping Geometry Stage */}
                <div className="rso-isolate relative flex h-36 w-56 max-w-full items-center justify-center">
                  {/* Plate A Geometric Disc + Bar */}
                  {showPlateA ? (
                    <div
                      style={{ backgroundColor: RSO_DRUMS[plateA].cssVar }}
                      className="rso-overprint-layer absolute top-2 left-4 h-24 w-24 rounded-full"
                    />
                  ) : null}
                  {showPlateA ? (
                    <div
                      style={{ color: RSO_DRUMS[plateA].cssVar }}
                      className="rso-overprint-layer rso-halftone-70 absolute right-5 bottom-2 h-14 w-28"
                    />
                  ) : null}

                  {/* Plate B Shifted Geometry */}
                  {showPlateB ? (
                    <div
                      style={{
                        backgroundColor: RSO_DRUMS[plateB].cssVar,
                        transform: `translate(${offsetPx * 2}px, ${offsetPx * 1.5}px)`,
                        transition: "transform 120ms var(--rso-ease-feed)",
                      }}
                      className="rso-overprint-layer absolute top-5 left-16 h-24 w-24 rounded-[3px]"
                    />
                  ) : null}
                  {showPlateB ? (
                    <div
                      style={{
                        color: RSO_DRUMS[plateB].cssVar,
                        transform: `translate(${offsetPx}px, ${-offsetPx}px)`,
                        transition: "transform 120ms var(--rso-ease-feed)",
                      }}
                      className="rso-overprint-layer rso-halftone-angled absolute top-2 right-3 h-16 w-16 rounded-full"
                    />
                  ) : null}
                </div>

                {/* Live Misregistered Specimen Word */}
                <div className="mt-2 text-center">
                  <RsoOverprintText
                    text={isZh ? "孔版叠印 · RISO" : "OVERPRINT · RISO"}
                    plateA={plateA}
                    plateB={plateB}
                    offset={offsetPx}
                    layerMode={layerMode}
                    className="text-2xl sm:text-3xl"
                  />
                </div>
              </div>

              {/* Copyable CSS Readout */}
              <div className="flex min-w-0 items-center justify-between gap-2 rounded-[2px] border border-[var(--rso-rule)] bg-[var(--rso-surface)] px-3 py-2">
                <code
                  style={{ fontFamily: "var(--rso-font-mono)" }}
                  className="min-w-0 flex-1 truncate text-[11px] font-bold text-[var(--rso-ink)]"
                >
                  {cssSnippet}
                </code>
                <RsoButton size="sm" tone="yellow" onClick={handleCopy}>
                  <RsoIcon icon={copiedCss ? Check : Copy} size="xs" />
                  {copiedCss ? (isZh ? "已复制" : "COPIED") : isZh ? "复制" : "COPY"}
                </RsoButton>
              </div>
            </div>
          </div>
        </RsoCropFrame>

        {/* SECTION 2: Halftone Density Swatches & Soy-Ink Drum Matrix */}
        <section className="grid gap-6 lg:grid-cols-12">
          {/* Halftone Density Ramp */}
          <RsoCropFrame
            label={isZh ? "02 / 半色调网点密度色阶" : "02 / CSS HALFTONE DENSITY SWATCHES"}
            cornerTag={RSO_DRUMS[swatchDrum].hex.toUpperCase()}
            className="space-y-4 lg:col-span-6"
          >
            <div className="flex flex-wrap gap-1.5">
              {RSO_DRUM_LIST.map((d) => (
                <RsoDrumPill
                  key={d.id}
                  drum={d.id}
                  locale={locale}
                  compact
                  selected={swatchDrum === d.id}
                  onClick={() => setSwatchDrum(d.id)}
                />
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { pct: "20%", cls: "rso-halftone-20", note: isZh ? "轻网点" : "Light Tint" },
                { pct: "45%", cls: "rso-halftone-45", note: isZh ? "标准网" : "Mid Screen" },
                { pct: "70%", cls: "rso-halftone-70", note: isZh ? "浓密网" : "Heavy Dot" },
                { pct: "100%", cls: "", note: isZh ? "满版专色" : "Solid Spot" },
              ].map((step) => (
                <div
                  key={step.pct}
                  className="min-w-0 overflow-hidden rounded-[2px] border border-[var(--rso-rule)] bg-[var(--rso-paper)]"
                >
                  <div
                    style={
                      step.pct === "100%"
                        ? { backgroundColor: RSO_DRUMS[swatchDrum].cssVar }
                        : { color: RSO_DRUMS[swatchDrum].cssVar }
                    }
                    className={`h-20 w-full border-b border-[var(--rso-rule)] ${step.cls}`}
                  />
                  <div className="p-2">
                    <div
                      style={{ fontFamily: "var(--rso-font-mono)" }}
                      className="text-xs font-extrabold tabular-nums"
                    >
                      {step.pct}
                    </div>
                    <div className="text-[11px] font-medium text-[var(--rso-ink-muted)]">
                      {step.note}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Full 5-Drum Soy Ink Table */}
            <div className="space-y-2 pt-1">
              {RSO_DRUM_LIST.map((d) => (
                <div
                  key={d.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-[2px] border border-[var(--rso-rule-subtle)] bg-[var(--rso-paper)] px-3 py-2"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      style={{
                        backgroundColor: d.cssVar,
                        color: d.onFillVar,
                        fontFamily: "var(--rso-font-mono)",
                      }}
                      className="rounded-[2px] border border-[var(--rso-rule)] px-1.5 py-0.5 text-[10px] font-extrabold"
                    >
                      {d.hex}
                    </span>
                    <span className="text-xs font-bold">{d.name[locale]}</span>
                  </div>
                  <span
                    style={{ color: d.inkTextVar, fontFamily: "var(--rso-font-mono)" }}
                    className="text-[11px] font-extrabold"
                  >
                    {d.role[locale]}
                  </span>
                </div>
              ))}
            </div>
          </RsoCropFrame>

          {/* Controls & Crop-Mark UI Kit */}
          <RsoCropFrame
            label={isZh ? "03 / 孔版控件与套准交互套件" : "03 / PRESS CONTROLS & CROP-MARK KIT"}
            cornerTag="WCAG AA+"
            className="flex flex-col justify-between space-y-5 lg:col-span-6"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <RsoButton tone="pink">
                  <RsoIcon icon={Printer} size="xs" />
                  {isZh ? "荧光粉主印" : "Print Pink"}
                </RsoButton>
                <RsoButton tone="blue">
                  <RsoIcon icon={Layers} size="xs" />
                  {isZh ? "钴蓝分色" : "Cobalt Plate"}
                </RsoButton>
                <RsoButton tone="yellow" loading>
                  {isZh ? "制版中" : "Cutting"}
                </RsoButton>
                <RsoButton tone="green" disabled>
                  {isZh ? "滚筒锁定" : "Locked"}
                </RsoButton>
                <RsoButton tone="ink">{isZh ? "大豆黑墨" : "Soy Black"}</RsoButton>
              </div>

              <RsoLoadingBar
                drum={plateA}
                label={isZh ? "蜡纸热敏制版走纸中 · 70 LPI" : "Thermal master-cutting · 70 LPI"}
              />

              <div className="space-y-3 rounded-[2px] border border-[var(--rso-rule)] bg-[var(--rso-paper)] p-3.5">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-xs font-bold">
                      {isZh ? "自动陷印补漏白 (Auto-Trap Overprint)" : "Auto-Trap Soy Overprint"}
                    </div>
                    <div className="text-[11px] text-[var(--rso-ink-muted)]">
                      {isZh
                        ? "允许相邻滚筒重叠 0.3mm 避免露白"
                        : "Overlap adjacent plates 0.3mm to prevent white gaps"}
                    </div>
                  </div>
                  <RsoSwitch
                    checked={autoTrap}
                    onChange={setAutoTrap}
                    ariaLabel="Auto trap"
                    drum="green"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-dashed border-[var(--rso-rule-subtle)] pt-3">
                  <div className="min-w-0">
                    <div className="text-xs font-bold">
                      {isZh
                        ? "打印四向裁切十字线 (⊕ Crop Marks)"
                        : "Print 4-Corner Crop Crosshairs"}
                    </div>
                    <div className="text-[11px] text-[var(--rso-ink-muted)]">
                      {isZh
                        ? "保留 3mm 出血与套准标尺"
                        : "Preserve 3mm bleed & registration targets"}
                    </div>
                  </div>
                  <RsoSwitch
                    checked={showMarks}
                    onChange={setShowMarks}
                    ariaLabel="Crop marks"
                    drum="pink"
                  />
                </div>
              </div>

              <RsoInput
                label={isZh ? "版次印记编号 (Colophon Edition Stamp)" : "Colophon Edition Stamp"}
                value={editionInput}
                onChange={(e) => setEditionInput(e.target.value)}
                error={
                  editionInput.trim().length < 4
                    ? isZh
                      ? "版次编号至少 4 位字符（例如 ED. 042 / 150）"
                      : "Edition code must be at least 4 characters (e.g. ED. 042 / 150)"
                    : undefined
                }
                helper={
                  isZh
                    ? "清空即可触发错误态；正文与表单严格保持 0px 错位，仅主标题使用叠印偏移。"
                    : "Clear field to preview error state; forms stay at 0px alignment."
                }
              />
            </div>

            {/* Live Colophon Footer Strip */}
            <div
              style={{ fontFamily: "var(--rso-font-mono)" }}
              className="rso-feed-enter flex flex-wrap items-center justify-between gap-2 rounded-[2px] border border-[var(--rso-rule)] bg-[var(--rso-surface-alt)] px-3 py-2 text-[11px] font-bold"
            >
              <span>⊕ {editionInput || "ED. 001 / 150"}</span>
              <span className="text-[var(--rso-blue-ink)]">
                {autoTrap ? "TRAP: ON" : "TRAP: OFF"} · {showMarks ? "MARKS: ⊕" : "MARKS: NONE"}
              </span>
            </div>
          </RsoCropFrame>
        </section>

        {/* SECTION 3: 2px Chunky Print Icons & 6 Dual-Plate Stamps */}
        <RsoCropFrame
          label={
            isZh
              ? "04 / 2px 孔版图标规范与 6 枚双色叠印印章"
              : "04 / 2PX STENCIL ICONS & 6 DUAL-PLATE STAMPS"
          }
          cornerTag="STROKE 2.0PX"
          className="space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="max-w-xl text-xs font-medium text-[var(--rso-ink-secondary)]">
              {isZh
                ? "孔版油墨在未涂布纸上会轻微渗墨，2px 粗拙线条既能与 1.5px 裁切框咬合，又不会在半色调网点上显得纤弱。"
                : "Uncoated paper slightly softens thin ink lines — locking icons at 2px keeps crisp print clarity across dotted halftone grounds."}
            </p>
            <div className="flex flex-wrap gap-2">
              <RsoButton
                size="sm"
                tone={strokeCompare === "stencil" ? "yellow" : "paper"}
                active={strokeCompare === "stencil"}
                onClick={() => setStrokeCompare("stencil")}
              >
                2.0px {isZh ? "孔版标准" : "Stencil Spec"}
              </RsoButton>
              <RsoButton
                size="sm"
                tone={strokeCompare === "thin" ? "red" : "paper"}
                active={strokeCompare === "thin"}
                onClick={() => setStrokeCompare("thin")}
              >
                1.0px {isZh ? "过细渗墨" : "Too Thin"}
              </RsoButton>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            <div className="grid min-w-0 grid-cols-2 gap-2.5 sm:grid-cols-4 lg:col-span-7">
              {specIcons.map((item) => {
                const isActive = selectedIcon === item.id;
                const d = RSO_DRUMS[item.drum];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedIcon(item.id)}
                    style={{
                      backgroundColor: isActive ? d.cssVar : "var(--rso-paper)",
                      color: isActive ? d.onFillVar : "var(--rso-ink)",
                    }}
                    className="rso-btn rso-focusable flex min-w-0 cursor-pointer flex-col items-center gap-2 rounded-[2px] p-3"
                  >
                    <RsoIcon
                      icon={item.icon}
                      size="lg"
                      strokeWidth={strokeCompare === "stencil" ? 2 : 1}
                    />
                    <span
                      style={{ fontFamily: "var(--rso-font-mono)" }}
                      className="text-[11px] font-extrabold uppercase"
                    >
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="min-w-0 rounded-[2px] border border-[var(--rso-rule)] bg-[var(--rso-paper)] p-3.5 lg:col-span-5">
              <div
                style={{ fontFamily: "var(--rso-font-mono)" }}
                className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-[var(--rso-ink-muted)]"
              >
                ⊕ {isZh ? "6 枚 Clean-Room 双版叠印章" : "6 Clean-Room Overprint Stamps"}
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {stampGallery.map((st) => (
                  <div
                    key={st.kind}
                    className="flex min-w-0 flex-col items-center gap-1.5 rounded-[2px] border border-[var(--rso-rule-subtle)] bg-[var(--rso-surface)] p-2 text-center"
                  >
                    <RsoStamp kind={st.kind} className="h-11 w-11" />
                    <span className="truncate text-[10px] font-bold">{st.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </RsoCropFrame>

        {/* SECTION 4: Drum-Feed Mechanical Motion Lab */}
        <RsoCropFrame
          label={isZh ? "05 / 滚筒进纸与机械套准动效赛道" : "05 / DRUM-FEED MECHANICAL MOTION LAB"}
          cornerTag="ZERO ELASTIC"
          className="space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="max-w-xl text-xs font-medium text-[var(--rso-ink-secondary)]">
              {isZh
                ? "拒绝弹性果冻与模糊淡出——纸张滑入托盘用利落减速，换版与盖章用三阶机械步进。"
                : "Zero rubbery bounce or foggy blurs — sheets glide cleanly off the drum while plate switches snap in stepped mechanical detents."}
            </p>
            <div className="flex flex-wrap gap-2">
              <RsoButton
                size="sm"
                tone={slowMo ? "blue" : "paper"}
                active={slowMo}
                onClick={() => setSlowMo((s) => !s)}
              >
                {slowMo ? "0.3× SLOW-MO ON" : "0.3× SLOW-MO"}
              </RsoButton>
              <RsoButton size="sm" tone="yellow" onClick={replayRace}>
                <RsoIcon icon={RotateCcw} size="xs" />
                {isZh ? "重新进纸" : "FEED SHEET"}
              </RsoButton>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            <div key={raceRun} className="min-w-0 space-y-3 lg:col-span-7">
              {[
                {
                  name: isZh
                    ? "纸盘进纸滑送 (--rso-ease-feed)"
                    : "Paper Drum Feed (--rso-ease-feed)",
                  meta: "260ms · cubic-bezier(0.22, 1, 0.36, 1)",
                  dur: 260,
                  ease: "cubic-bezier(0.22, 1, 0.36, 1)",
                  bg: "var(--rso-blue)",
                },
                {
                  name: isZh
                    ? "换版阶跃微震 (--rso-ease-step)"
                    : "Master-Cut Registration (--rso-ease-step)",
                  meta: "140ms · steps(3, end)",
                  dur: 140,
                  ease: "steps(3, end)",
                  bg: "var(--rso-pink)",
                },
                {
                  name: isZh ? "机械按键落版 (Press Impression)" : "Press Impression Snap",
                  meta: "90ms · cubic-bezier(0.22, 1, 0.36, 1)",
                  dur: 90,
                  ease: "cubic-bezier(0.22, 1, 0.36, 1)",
                  bg: "var(--rso-yellow)",
                },
              ].map((tr) => (
                <div
                  key={tr.name}
                  className="min-w-0 space-y-1.5 rounded-[2px] border border-[var(--rso-rule)] bg-[var(--rso-paper)] p-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-bold">{tr.name}</span>
                    <span
                      style={{ fontFamily: "var(--rso-font-mono)" }}
                      className="text-[10px] font-bold text-[var(--rso-ink-muted)]"
                    >
                      {tr.meta}
                    </span>
                  </div>
                  <div className="relative h-7 w-full overflow-hidden rounded-[2px] border border-[var(--rso-rule)] bg-[var(--rso-surface)] p-0.5">
                    <div
                      style={{
                        transitionProperty: "transform",
                        transitionDuration: `${tr.dur * (slowMo ? 3.3 : 1)}ms`,
                        transitionTimingFunction: tr.ease,
                        transform: raceOn ? "translateX(calc(100% - 32px))" : "translateX(0%)",
                      }}
                      className="h-full w-full"
                    >
                      <span
                        style={{ backgroundColor: tr.bg }}
                        className="block h-full w-7 rounded-[1px] border border-[var(--rso-rule)]"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex min-w-0 flex-col items-center justify-center gap-4 rounded-[2px] border border-[var(--rso-rule)] bg-[var(--rso-paper)] p-5 text-center lg:col-span-5">
              <div
                key={proofStampKey}
                style={{
                  backgroundColor: RSO_DRUMS[activeProofStamp.tone].cssVar,
                  color: RSO_DRUMS[activeProofStamp.tone].onFillVar,
                  fontFamily: "var(--rso-font-mono)",
                }}
                className="rso-stamp-in rounded-[2px] border-[1.5px] border-[var(--rso-rule)] px-4 py-2 text-xs font-extrabold uppercase tracking-wider shadow-[3px_3px_0_var(--rso-rule)]"
              >
                {activeProofStamp.label}
              </div>
              <RsoButton
                tone="pink"
                onClick={() => {
                  setProofStampIdx((i) => i + 1);
                  setProofStampKey((k) => k + 1);
                }}
              >
                <RsoIcon icon={Sparkles} size="sm" />
                {isZh ? "压印下一枚校样章" : "STAMP NEXT PROOF"}
              </RsoButton>
              <span
                style={{ fontFamily: "var(--rso-font-mono)" }}
                className="text-[11px] font-bold text-[var(--rso-ink-muted)]"
              >
                {isZh ? "140ms 三阶落印 · 零弹性回弹" : "140ms stepped stamp · zero bounce"}
              </span>
            </div>
          </div>

          {/* Do / Don't Guardrails */}
          <div className="grid gap-4 text-xs sm:grid-cols-2">
            <div className="min-w-0 space-y-1 rounded-[2px] border-[1.5px] border-[var(--rso-rule)] bg-[var(--rso-surface-alt)] p-4">
              <div
                style={{ color: "var(--rso-green-ink)", fontFamily: "var(--rso-font-mono)" }}
                className="font-extrabold uppercase"
              >
                {isZh ? "✓ 孔版印刷铁律 (DO)" : "✓ RISOGRAPH CRAFT (DO)"}
              </div>
              <p className="font-medium leading-relaxed text-[var(--rso-ink-secondary)]">
                {isZh
                  ? "使用暖再生纸与 2 色大豆油墨（Light multiply / Dark screen）自然叠色；用径向半色调网点与裁切角标建立层次；正文与输入严格保持 0px 对齐与 AA+ 对比度。"
                  : "Pair uncoated warm stock with 2-drum overprint (multiply Light / screen Dark), build shading with CSS halftone dots and crop marks, and keep body text aligned at 0px with AA+ ink tokens."}
              </p>
            </div>
            <div className="min-w-0 space-y-1 rounded-[2px] border-[1.5px] border-[var(--rso-rule)] bg-[var(--rso-surface-alt)] p-4">
              <div
                style={{ color: "var(--rso-red-ink)", fontFamily: "var(--rso-font-mono)" }}
                className="font-extrabold uppercase"
              >
                {isZh ? "✕ 严禁视觉违和 (DON'T)" : "✕ ANTI-SLOP REDLINES (DON'T)"}
              </div>
              <p className="font-medium leading-relaxed text-[var(--rso-ink-secondary)]">
                {isZh
                  ? "严禁在浅纸上用纯黄 #ffd800 写小字，严禁暗色模式仍用 multiply 导致墨色吞没，严禁给大段正文加错位重影，严禁使用光滑玻璃拟态或中文字体退化为宋体。"
                  : "Never set raw #ffd800 small text on light paper, never keep multiply on dark canvases, never misregister body paragraphs, and never use frosted glass blurs or Songti CJK fallbacks."}
              </p>
            </div>
          </div>
        </RsoCropFrame>
      </div>
    </div>
  );
}

export { RisographPrimitivesDemo };
