import {
  BookOpen,
  Compass,
  Feather,
  Flame,
  Flower2,
  Layers,
  Leaf,
  Moon,
  RotateCcw,
  ScrollText,
  Sparkles,
  Stamp,
  Sun,
  Wind,
} from "lucide-react";
import * as React from "react";

type Locale = "zh" | "en";

/**
 * Clean-room Song Ru-ware celadon vessel & window-lattice geometric emblem.
 */
export function ZenVesselMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <rect
        x="2.5"
        y="2.5"
        width="23"
        height="23"
        stroke="currentColor"
        strokeWidth="1.15"
        opacity="0.72"
      />
      <rect
        x="5"
        y="5"
        width="18"
        height="18"
        stroke="currentColor"
        strokeWidth="0.75"
        opacity="0.32"
      />
      <path
        d="M11 8.5H17L16.2 11.2C18.3 12.6 19.2 15.1 18.4 17.6C17.8 19.4 16.2 20.5 14 20.5C11.8 20.5 10.2 19.4 9.6 17.6C8.8 15.1 9.7 12.6 11.8 11.2L11 8.5Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <circle cx="19.5" cy="8.5" r="1.4" fill="var(--zen-seal)" />
    </svg>
  );
}

/**
 * Calibrated 1.25px brush-thin iconography wrapper over lucide-react.
 */
export type ZenIconSize = "xs" | "sm" | "md" | "lg";

const ZEN_ICON_SPECS: Record<ZenIconSize, { px: number; stroke: number }> = {
  xs: { px: 13, stroke: 1.35 },
  sm: { px: 15, stroke: 1.25 },
  md: { px: 18, stroke: 1.25 },
  lg: { px: 22, stroke: 1.15 },
};

export function ZenIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: ZenIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = ZEN_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Authentic Square Cinnabar Chop Seal (朱红方印) supporting Yang (阳文/朱文) and Yin (阴文/白文) relief.
 */
export type ZenSealRelief = "yang" | "yin";
export type ZenSealSize = "sm" | "md" | "lg";

export function ZenCinnabarSeal({
  text = "茶禅",
  relief = "yin",
  size = "md",
  imprintKey,
  className = "",
  title,
}: {
  text?: string;
  relief?: ZenSealRelief;
  size?: ZenSealSize;
  imprintKey?: number;
  className?: string;
  title?: string;
}) {
  const chars = Array.from(text.trim() || "禅").slice(0, 4);
  const isFour = chars.length >= 3;
  const isTwo = chars.length === 2;

  const sizeClass =
    size === "sm"
      ? isFour
        ? "h-8 w-8 text-[9px] p-[2px]"
        : "h-7 w-7 text-[10px] p-[2px]"
      : size === "lg"
        ? isFour
          ? "h-14 w-14 text-[14px] p-1"
          : "h-12 w-12 text-[15px] p-1"
        : isFour
          ? "h-11 w-11 text-[11px] p-[3px]"
          : "h-9 w-9 text-[12px] p-[3px]";

  // Traditional seal reading order for 4 chars: top-right, bottom-right, top-left, bottom-left
  const gridChars =
    chars.length === 4
      ? [chars[2], chars[0], chars[3], chars[1]]
      : chars.length === 3
        ? [chars[2], chars[0], "印", chars[1]]
        : chars;

  return (
    <span
      key={imprintKey}
      title={title ?? text}
      aria-label={title ?? text}
      className={[
        "zen-seal-stamp shrink-0",
        relief === "yang" ? "zen-seal-yang" : "zen-seal-yin",
        imprintKey !== undefined ? "zen-seal-imprint" : "",
        sizeClass,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Subtle inner carved seal hairline */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[2px] border"
        style={{
          borderColor: relief === "yang" ? "var(--zen-seal-rule)" : "rgba(255, 250, 242, 0.28)",
        }}
      />
      {isFour ? (
        <span className="relative z-10 grid h-full w-full grid-cols-2 grid-rows-2 place-items-center leading-none">
          {gridChars.map((ch, idx) => (
            <span key={idx} className="block tracking-normal">
              {ch}
            </span>
          ))}
        </span>
      ) : isTwo ? (
        <span className="relative z-10 flex flex-col items-center justify-center leading-[1.05]">
          <span>{chars[0]}</span>
          <span>{chars[1]}</span>
        </span>
      ) : (
        <span className="relative z-10">{chars[0]}</span>
      )}
    </span>
  );
}

/**
 * Song Window-Lattice Architectural Frame (1px outer rule + optional inset hairline or corner ticks).
 */
export function ZenLatticeFrame({
  variant = "double",
  className = "",
  children,
}: {
  variant?: "double" | "single" | "corner";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={[
        variant === "double" ? "zen-lattice-frame" : "zen-lattice-subtle",
        "relative min-w-0",
        className,
      ].join(" ")}
    >
      {variant === "corner" ? (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1.5 left-1.5 h-2.5 w-2.5 border-t border-l border-[var(--zen-gold)]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1.5 right-1.5 h-2.5 w-2.5 border-t border-r border-[var(--zen-gold)]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1.5 left-1.5 h-2.5 w-2.5 border-b border-l border-[var(--zen-gold)]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-1.5 bottom-1.5 h-2.5 w-2.5 border-r border-b border-[var(--zen-gold)]"
          />
        </>
      ) : null}
      {children}
    </div>
  );
}

/**
 * Safe responsive vertical index rail (vertical-rl on md+ desktop, horizontal ruled bar on mobile).
 */
export interface ZenRailItem {
  id: string;
  numeral: string;
  label: string;
}

export function ZenVerticalIndexRail({
  items,
  activeId,
  onSelect,
  className = "",
}: {
  items: ZenRailItem[];
  activeId: string;
  onSelect: (id: string) => void;
  className?: string;
}) {
  return (
    <nav
      aria-label="Chapter Index"
      className={[
        "flex flex-row flex-wrap items-center gap-2 border-b border-[var(--zen-rule)] pb-3",
        "md:flex-col md:flex-nowrap md:items-center md:gap-4 md:border-r md:border-b-0 md:pr-4 md:pb-0",
        className,
      ].join(" ")}
    >
      {items.map((item) => {
        const active = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            aria-current={active ? "page" : undefined}
            className={[
              "zen-btn zen-vertical-rail group relative flex items-center gap-1.5 px-2 py-1.5 text-xs tracking-[0.18em]",
              "focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[var(--zen-seal)]",
              active
                ? "text-[var(--zen-ink)]"
                : "text-[var(--zen-ink-wash)] hover:text-[var(--zen-ink)]",
            ].join(" ")}
          >
            <span
              className="font-mono text-[10px] tracking-[0.08em]"
              style={{ color: active ? "var(--zen-seal-ink)" : "var(--zen-ink-wash)" }}
            >
              {item.numeral}
            </span>
            <span className={active ? "font-medium" : "font-normal"}>{item.label}</span>
            {active ? (
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[var(--zen-seal)]" />
            ) : null}
          </button>
        );
      })}
    </nav>
  );
}

/**
 * Hairline ink divider with subtle centered ornament or caption.
 */
export function ZenInkDivider({ label, className = "" }: { label?: string; className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`} role="separator">
      <span className="h-px flex-1 bg-[var(--zen-rule)]" />
      <span className="text-[10px] tracking-[0.2em] text-[var(--zen-ink-wash)] uppercase">
        {label ?? "◇"}
      </span>
      <span className="h-px flex-1 bg-[var(--zen-rule)]" />
    </div>
  );
}

/**
 * Contemplative architectural action button with slow 560ms ink-breath transition.
 */
export interface ZenActionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "ink" | "paper" | "seal" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export function ZenActionButton({
  variant = "paper",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: ZenActionButtonProps) {
  const variantStyles: Record<NonNullable<ZenActionButtonProps["variant"]>, string> = {
    ink: "bg-[var(--zen-ink)] text-[var(--zen-on-ink)] border border-[var(--zen-ink)] hover:opacity-88",
    paper:
      "bg-[var(--zen-bg-card)] text-[var(--zen-ink)] border border-[var(--zen-rule-strong)] hover:bg-[var(--zen-bg-silk)]",
    seal: "bg-[var(--zen-seal-fill)] text-[var(--zen-on-seal)] border border-[var(--zen-seal)] hover:bg-[var(--zen-seal-fill-hover)]",
    ghost:
      "bg-transparent text-[var(--zen-ink-secondary)] border border-transparent hover:border-[var(--zen-rule)] hover:text-[var(--zen-ink)]",
  };

  const sizeStyles: Record<NonNullable<ZenActionButtonProps["size"]>, string> = {
    sm: "min-h-[32px] px-3 py-1.5 text-xs gap-1.5",
    md: "min-h-[38px] px-4 py-2 text-xs tracking-[0.06em] gap-2",
    lg: "min-h-[44px] px-5 py-2.5 text-sm tracking-[0.06em] gap-2.5",
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={[
        "zen-btn inline-flex min-w-0 cursor-pointer items-center justify-center rounded-[2px] font-medium",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--zen-seal)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        variantStyles[variant],
        sizeStyles[size],
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? (
        <span aria-hidden="true" className="inline-flex items-center gap-1">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current opacity-55" />
        </span>
      ) : null}
      {children}
    </button>
  );
}

/**
 * Hairline Xuan-paper input field with built-in cinnabar validation alert state.
 */
export interface ZenFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helper?: string;
  error?: string;
}

export function ZenField({ label, helper, error, className = "", id, ...props }: ZenFieldProps) {
  const autoId = React.useId();
  const fieldId = id ?? autoId;
  const feedbackId = `${fieldId}-feedback`;
  const hasError = Boolean(error);

  return (
    <div className="min-w-0 w-full space-y-1.5">
      {label ? (
        <label htmlFor={fieldId} className="block text-xs text-[var(--zen-ink-secondary)]">
          {label}
        </label>
      ) : null}
      <input
        id={fieldId}
        aria-invalid={hasError || undefined}
        aria-describedby={error || helper ? feedbackId : undefined}
        className={[
          "w-full min-w-0 rounded-[2px] border bg-[var(--zen-bg)] px-3 py-2 text-sm text-[var(--zen-ink)] placeholder:text-[var(--zen-ink-faint)]",
          "transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--zen-seal)]",
          "disabled:cursor-not-allowed disabled:opacity-50",
          hasError
            ? "border-[var(--zen-seal)] bg-[var(--zen-seal-tint)]"
            : "border-[var(--zen-rule-strong)] focus:border-[var(--zen-celadon)]",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={feedbackId}
          role="alert"
          className="text-[11px] font-medium text-[var(--zen-seal-ink)]"
        >
          {error}
        </p>
      ) : helper ? (
        <p id={feedbackId} className="text-[11px] text-[var(--zen-ink-wash)]">
          {helper}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Unhurried Ink-Breath loading strip for contemplative async feedback.
 */
export function ZenBreathLoader({ label, className = "" }: { label?: string; className?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`zen-card min-w-0 space-y-2 px-3.5 py-2.5 ${className}`}
    >
      {label ? (
        <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--zen-ink-secondary)]">
          <span className="truncate">{label}</span>
          <span className="font-mono text-[10px] tracking-[0.14em] text-[var(--zen-celadon-ink)] uppercase">
            SYNCING
          </span>
        </div>
      ) : null}
      <div className="relative h-1 w-full overflow-hidden bg-[var(--zen-bg-inset)]">
        <span
          aria-hidden="true"
          className="zen-breath-bar absolute inset-y-0 left-0 block w-1/3 bg-[var(--zen-celadon)]"
        />
      </div>
    </div>
  );
}

/**
 * Six clean-room minimalist Song Dynasty vessel & architectural SVG specimens (1.25px strokes).
 */
export type ZenSpecimenKind =
  | "celadon-vase"
  | "tea-bowl"
  | "incense-coil"
  | "window-lattice"
  | "bamboo-leaf"
  | "inkstone-moon";

export function ZenSpecimenGlyph({
  kind,
  className = "h-11 w-11",
}: {
  kind: ZenSpecimenKind;
  className?: string;
}) {
  switch (kind) {
    case "celadon-vase":
      return (
        <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
          <path
            d="M18 9H26L24.8 14.5C28.8 17.2 30.2 22.8 28.4 28.2C27.2 31.8 25.1 34 22 34C18.9 34 16.8 31.8 15.6 28.2C13.8 22.8 15.2 17.2 19.2 14.5L18 9Z"
            fill="var(--zen-celadon-tint)"
            stroke="var(--zen-ink)"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <line
            x1="15"
            y1="36.5"
            x2="29"
            y2="36.5"
            stroke="var(--zen-rule-strong)"
            strokeWidth="1"
          />
          <path d="M19.5 14.5H24.5" stroke="var(--zen-celadon)" strokeWidth="1.2" />
        </svg>
      );
    case "tea-bowl":
      return (
        <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
          <path
            d="M9 18H35C34.2 26.5 29.5 31.5 22 31.5C14.5 31.5 9.8 26.5 9 18Z"
            fill="var(--zen-celadon-tint)"
            stroke="var(--zen-ink)"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <path d="M17.5 31.5L18.5 34.5H25.5L26.5 31.5" stroke="var(--zen-ink)" strokeWidth="1.2" />
          <path
            d="M17 13.5C17 11.8 18.8 11.4 18.8 9.8M22 14C22 12.1 23.8 11.6 23.8 9.5M27 13.5C27 11.8 28.8 11.4 28.8 9.8"
            stroke="var(--zen-celadon)"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </svg>
      );
    case "incense-coil":
      return (
        <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
          <path
            d="M22 22C22 20.2 23.8 19.2 25.2 20.2C27.2 21.6 26.8 24.8 24.4 26C21 27.6 17.2 25.3 16.8 21.6C16.3 16.8 20.4 13 25.2 13.5C30.8 14.1 34 19.4 33 25C31.8 31.2 25.6 35 19.2 33.8"
            stroke="var(--zen-ink)"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <circle cx="22" cy="22" r="1.8" fill="var(--zen-seal)" />
        </svg>
      );
    case "window-lattice":
      return (
        <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
          <rect x="7" y="7" width="30" height="30" stroke="var(--zen-ink)" strokeWidth="1.25" />
          <rect x="11.5" y="11.5" width="21" height="21" stroke="var(--zen-gold)" strokeWidth="1" />
          <line
            x1="22"
            y1="7"
            x2="22"
            y2="37"
            stroke="var(--zen-ink)"
            strokeWidth="1"
            opacity="0.65"
          />
          <line
            x1="7"
            y1="22"
            x2="37"
            y2="22"
            stroke="var(--zen-ink)"
            strokeWidth="1"
            opacity="0.65"
          />
          <rect
            x="18"
            y="18"
            width="8"
            height="8"
            fill="var(--zen-bg-silk)"
            stroke="var(--zen-ink)"
            strokeWidth="1.1"
          />
        </svg>
      );
    case "bamboo-leaf":
      return (
        <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
          <path d="M14 36L24 9" stroke="var(--zen-ink)" strokeWidth="1.25" strokeLinecap="round" />
          <path d="M18.2 24.5L21 25.5" stroke="var(--zen-ink)" strokeWidth="1.2" />
          <path
            d="M21 17.5C25.5 14 30.8 13.5 34 15.2C30.6 18.6 25.8 19.8 21 17.5Z"
            fill="var(--zen-celadon-tint)"
            stroke="var(--zen-celadon)"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path
            d="M17.5 26C13.2 23.2 9.8 23.2 8 24.8C10.8 27.6 14.2 28.2 17.5 26Z"
            fill="var(--zen-celadon-tint)"
            stroke="var(--zen-celadon)"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "inkstone-moon":
      return (
        <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
          <circle cx="22" cy="22" r="14" stroke="var(--zen-ink)" strokeWidth="1.25" />
          <path
            d="M11 26.5C15.5 23.8 19 25 22.8 23.2C26.5 21.4 29.8 22.2 34 25.4"
            stroke="var(--zen-celadon)"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle cx="27" cy="15.5" r="2.2" fill="var(--zen-seal)" />
        </svg>
      );
  }
}

export default function NeoOrientalPrimitivesDemo({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";

  // 1. Cinnabar Seal Maker state
  const [sealText, setSealText] = React.useState(isZh ? "茶禅" : "禅茶");
  const [sealRelief, setSealRelief] = React.useState<ZenSealRelief>("yin");
  const [sealSize, setSealSize] = React.useState<ZenSealSize>("lg");
  const [imprintCount, setImprintCount] = React.useState(1);

  // 2. Lattice Frame & Vertical Rail state
  const [frameVariant, setFrameVariant] = React.useState<"double" | "single" | "corner">("double");
  const [activeChapter, setActiveChapter] = React.useState("ch1");

  // 3. Motion Lab state
  const [slowMo, setSlowMo] = React.useState(false);
  const [motionPos, setMotionPos] = React.useState<"start" | "end">("end");
  const [motionRun, setMotionRun] = React.useState(0);

  // 4. Active Mineral Swatch inspector
  const [selectedSwatch, setSelectedSwatch] = React.useState(4);

  const sealPresets = isZh
    ? ["茶禅", "清欢", "宋韵", "无为", "云水居", "器物清赏"]
    : ["茶禅", "清欢", "ZEN", "宋韵", "器物清赏", "云水"];

  const mineralPalette = [
    {
      name: isZh ? "月白宣纸" : "Xuan Paper",
      code: "#F4F1EA",
      darkCode: "#131412",
      swatch: "var(--zen-bg)",
      role: isZh ? "主纸面画布 · 留白基调" : "Primary paper canvas · Negative space",
    },
    {
      name: isZh ? "素绢" : "Raw Silk",
      code: "#ECE7DC",
      darkCode: "#1D1F1C",
      swatch: "var(--zen-bg-silk)",
      role: isZh ? "墨韵引文底 · 副栏托底" : "Secondary silk panels & quote wash",
    },
    {
      name: isZh ? "松烟墨" : "Pine Ink",
      code: "#1E1E1C",
      darkCode: "#EBE6DB",
      swatch: "var(--zen-ink)",
      role: isZh ? "正文主墨 · 标题字骨" : "Primary typography & vessel linework",
    },
    {
      name: isZh ? "烟灰" : "Ink Wash",
      code: "#67655E",
      darkCode: "#9E998C",
      swatch: "var(--zen-ink-wash)",
      role: isZh ? "题跋注释 · 纪年与索引" : "Provenance notes & calm captions",
    },
    {
      name: isZh ? "天青釉" : "Celadon",
      code: "#63827A",
      darkCode: "#7EA399",
      swatch: "var(--zen-celadon)",
      role: isZh ? "汝窑雅韵 · 季节切换与引文竖线" : "Ru-ware glaze accent & quote hairline",
    },
    {
      name: isZh ? "朱砂印" : "Cinnabar Seal",
      code: "#B5382A",
      darkCode: "#D45042",
      swatch: "var(--zen-seal)",
      role: isZh ? "朱红方印 · 鉴藏验印与稀缺主落款" : "Chop seals & scarce primary stamps",
    },
    {
      name: isZh ? "泥金" : "Muted Gold",
      code: "#B29152",
      darkCode: "#C9A767",
      swatch: "var(--zen-gold)",
      role: isZh ? "金缮细线 · 窗棂角饰与版次号" : "Kintsugi hairlines & corner miters",
    },
  ];

  const railChapters: ZenRailItem[] = isZh
    ? [
        { id: "ch1", numeral: "壹", label: "宣纸留白" },
        { id: "ch2", numeral: "贰", label: "窗棂格律" },
        { id: "ch3", numeral: "叁", label: "器物清赏" },
      ]
    : [
        { id: "ch1", numeral: "I", label: "LIUBAI" },
        { id: "ch2", numeral: "II", label: "LATTICE" },
        { id: "ch3", numeral: "III", label: "VESSELS" },
      ];

  const chapterNotes: Record<string, { title: string; body: string; stamp: string }> = {
    ch1: {
      title: isZh ? "疏可走马，密不透风" : "Generous Space, Deliberate Ink",
      body: isZh
        ? "宋式版面不以堆砌取胜，而在 1px 细线与宽裕天头地脚之间，让目光如落纸淡墨般缓缓停驻。"
        : "Song editorial architecture breathes through quiet margins and 1px hairlines, allowing typography and vessels to rest without visual clamor.",
      stamp: "留白",
    },
    ch2: {
      title: isZh ? "冰裂窗棂与内缩细线" : "Window-Lattice & Inset Rules",
      body: isZh
        ? "外框 1px 承重，内缩 5px 细线定界，复刻古建木棂与卷轴装裱的克制仪式感。"
        : "A 1px architectural frame encloses a 5px inset hairline, echoing Song timber mullions and silk-mounted handscrolls.",
      stamp: "窗棂",
    },
    ch3: {
      title: isZh ? "天青为器，朱砂定神" : "Celadon Quietude, Cinnabar Focus",
      body: isZh
        ? "全屏维持纸墨素雅，仅在落款处钤盖一枚朱红方印，瞬间聚拢视线重心。"
        : "The entire folio remains calm paper and pine ink; a single square cinnabar chop anchors the eye with immediate focal poise.",
      stamp: "清赏",
    },
  };

  const iconDeck = [
    { id: "feather", icon: Feather, label: isZh ? "执笔" : "BRUSH" },
    { id: "stamp", icon: Stamp, label: isZh ? "钤印" : "SEAL" },
    { id: "leaf", icon: Leaf, label: isZh ? "春茗" : "TEA" },
    { id: "flame", icon: Flame, label: isZh ? "焚香" : "INCENSE" },
    { id: "scroll", icon: ScrollText, label: isZh ? "卷轴" : "SCROLL" },
    { id: "book", icon: BookOpen, label: isZh ? "专著" : "MONOGRAPH" },
    { id: "flower", icon: Flower2, label: isZh ? "瓶花" : "FLORAL" },
    { id: "wind", icon: Wind, label: isZh ? "清风" : "BREEZE" },
    { id: "moon", icon: Moon, label: isZh ? "墨夜" : "MOON" },
    { id: "sun", icon: Sun, label: isZh ? "晨光" : "DAWN" },
    { id: "layers", icon: Layers, label: isZh ? "宣纸" : "PAPER" },
    { id: "compass", icon: Compass, label: isZh ? "规矩" : "MEASURE" },
  ];

  const specimens: { kind: ZenSpecimenKind; label: string }[] = [
    { kind: "celadon-vase", label: isZh ? "天青净瓶" : "CELADON VASE" },
    { kind: "tea-bowl", label: isZh ? "建盏茶碗" : "TEA BOWL" },
    { kind: "incense-coil", label: isZh ? "盘香幽烟" : "COIL INCENSE" },
    { kind: "window-lattice", label: isZh ? "宋式窗棂" : "LATTICE" },
    { kind: "bamboo-leaf", label: isZh ? "墨竹清影" : "BAMBOO" },
    { kind: "inkstone-moon", label: isZh ? "砚台明月" : "INKSTONE" },
  ];

  const triggerBreathRace = () => {
    setMotionPos((prev) => (prev === "end" ? "start" : "end"));
    setMotionRun((n) => n + 1);
  };

  const mult = slowMo ? 2.5 : 1;

  return (
    <div className="zen-paper min-h-full w-full px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-5xl space-y-10">
        {/* Top Archival Colophon Header */}
        <header className="zen-lattice-frame p-5 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--zen-rule)] pb-5">
            <div className="min-w-0 space-y-2">
              <div className="flex flex-wrap items-center gap-2.5 text-[11px] tracking-[0.16em] text-[var(--zen-ink-wash)] uppercase">
                <ZenVesselMark className="h-6 w-6 text-[var(--zen-ink)]" />
                <span className="font-mono">TN-THEME-011 · NEO-ORIENTAL ZEN</span>
              </div>
              <h1
                style={{ fontFamily: "var(--zen-font-display)" }}
                className="text-2xl font-normal tracking-[0.04em] text-[var(--zen-ink)] sm:text-4xl"
              >
                {isZh ? "东方宋式 / 侘寂 · 器物原语图谱" : "Neo-Oriental Zen · Primitives Folio"}
              </h1>
              <p className="max-w-2xl text-sm leading-[1.8] text-[var(--zen-ink-secondary)]">
                {isZh
                  ? "以宣纸月白、松烟墨、天青釉与朱砂方印构筑静谧东方设计语法。杜绝生硬老宋体与浮夸民俗红金，一切组件皆循 1px 窗棂格律与 560ms 墨韵缓动。"
                  : "Quiet East-Asian editorial craft uniting Xuan paper warmth, pine ink, celadon glaze, 1px window-lattice frames, custom square cinnabar chop seals, and 560ms ink-breath motion."}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <ZenCinnabarSeal text={isZh ? "宋韵" : "宋韵"} relief="yin" size="md" />
              <ZenCinnabarSeal text={isZh ? "器物" : "清赏"} relief="yang" size="md" />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--zen-ink-wash)]">
            <span className="font-mono tabular-nums">
              {isZh
                ? "宣纸 #F4F1EA · 玄墨 #131412 · 细笔 1.25PX · 墨韵 560MS"
                : "XUAN #F4F1EA · INKSTONE #131412 · STROKE 1.25PX · BREATH 560MS"}
            </span>
            <span style={{ color: "var(--zen-celadon-ink)" }}>
              {isZh ? "现代无衬线中文 · 零老宋体" : "Crisp CJK Sans · Zero Legacy Songti"}
            </span>
          </div>
        </header>

        {/* Section 1: Traditional Mineral Palette Matrix */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div className="min-w-0">
              <div className="font-mono text-[10px] tracking-[0.2em] text-[var(--zen-ink-wash)] uppercase">
                01 / MINERAL PIGMENT MATRIX
              </div>
              <h2
                style={{ fontFamily: "var(--zen-font-display)" }}
                className="mt-1 text-xl font-normal tracking-[0.03em] text-[var(--zen-ink)] sm:text-2xl"
              >
                {isZh ? "传统矿物雅色矩阵" : "Traditional Mineral Palette Matrix"}
              </h2>
            </div>
            <span className="text-xs text-[var(--zen-ink-wash)]">
              {isZh ? "点选色块查看纸墨用途" : "Select a pigment to inspect usage"}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {mineralPalette.map((item, idx) => {
              const active = selectedSwatch === idx;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setSelectedSwatch(idx)}
                  className={[
                    "zen-btn min-w-0 border p-2.5 text-left",
                    active
                      ? "border-[var(--zen-ink)] bg-[var(--zen-bg-card)]"
                      : "border-[var(--zen-rule)] bg-[var(--zen-bg-card)]/70 hover:border-[var(--zen-rule-strong)]",
                  ].join(" ")}
                >
                  <div
                    className="h-12 w-full border border-[var(--zen-rule)]"
                    style={{ backgroundColor: item.swatch }}
                  />
                  <div className="mt-2.5 truncate text-xs font-medium text-[var(--zen-ink)]">
                    {item.name}
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] text-[var(--zen-ink-wash)] tabular-nums">
                    {item.code}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="zen-silk flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs">
            <div className="flex min-w-0 items-center gap-3">
              <span
                className="h-4 w-4 shrink-0 border border-[var(--zen-rule-strong)]"
                style={{ backgroundColor: mineralPalette[selectedSwatch].swatch }}
              />
              <span className="font-medium text-[var(--zen-ink)]">
                {mineralPalette[selectedSwatch].name}
              </span>
              <span className="text-[var(--zen-ink-secondary)]">
                {mineralPalette[selectedSwatch].role}
              </span>
            </div>
            <span className="font-mono text-[11px] text-[var(--zen-ink-wash)] tabular-nums">
              LIGHT {mineralPalette[selectedSwatch].code} · DARK{" "}
              {mineralPalette[selectedSwatch].darkCode}
            </span>
          </div>
        </section>

        {/* Section 2: Interactive Cinnabar Seal Maker (朱砂印篆刻台) */}
        <section className="space-y-4">
          <div className="min-w-0">
            <div className="font-mono text-[10px] tracking-[0.2em] text-[var(--zen-ink-wash)] uppercase">
              02 / CINNABAR CHOP SEAL MAKER
            </div>
            <h2
              style={{ fontFamily: "var(--zen-font-display)" }}
              className="mt-1 text-xl font-normal tracking-[0.03em] text-[var(--zen-ink)] sm:text-2xl"
            >
              {isZh ? "朱砂方印工坊（阳文 / 阴文篆刻）" : "Cinnabar Seal Maker (Yang & Yin Relief)"}
            </h2>
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            {/* Seal Controls */}
            <ZenLatticeFrame variant="single" className="space-y-4 p-5 lg:col-span-7">
              <div className="space-y-2">
                <label
                  htmlFor="zen-seal-input"
                  className="block text-xs font-medium text-[var(--zen-ink-secondary)]"
                >
                  {isZh ? "印文内容（建议 2 字或 4 字）" : "Seal Inscription (2 or 4 characters)"}
                </label>
                <div className="flex flex-wrap gap-2">
                  <input
                    id="zen-seal-input"
                    type="text"
                    maxLength={4}
                    value={sealText}
                    onChange={(e) => setSealText(e.target.value)}
                    className="min-w-0 flex-1 border border-[var(--zen-rule-strong)] bg-[var(--zen-bg)] px-3 py-2 text-sm text-[var(--zen-ink)] focus:border-[var(--zen-seal)] focus:outline-none"
                    placeholder={isZh ? "输入 2-4 字" : "2-4 chars"}
                  />
                  <ZenActionButton variant="seal" onClick={() => setImprintCount((c) => c + 1)}>
                    <ZenIcon icon={Stamp} size="sm" />
                    {isZh ? "落印盖章" : "Stamp Seal"}
                  </ZenActionButton>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {sealPresets.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        setSealText(preset);
                        setImprintCount((c) => c + 1);
                      }}
                      className={[
                        "zen-btn border px-2.5 py-1 text-xs",
                        sealText === preset
                          ? "border-[var(--zen-seal)] bg-[var(--zen-seal-tint)] text-[var(--zen-seal-ink)]"
                          : "border-[var(--zen-rule)] text-[var(--zen-ink-wash)] hover:border-[var(--zen-rule-strong)] hover:text-[var(--zen-ink)]",
                      ].join(" ")}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 border-t border-[var(--zen-rule)] pt-4 sm:grid-cols-2">
                <div className="min-w-0 space-y-2">
                  <div className="text-xs text-[var(--zen-ink-wash)]">
                    {isZh ? "刻法样式" : "Carving Relief"}
                  </div>
                  <div className="flex gap-2">
                    {(["yin", "yang"] as ZenSealRelief[]).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => {
                          setSealRelief(mode);
                          setImprintCount((c) => c + 1);
                        }}
                        className={[
                          "zen-btn flex-1 border px-3 py-2 text-xs",
                          sealRelief === mode
                            ? "border-[var(--zen-ink)] bg-[var(--zen-ink)] text-[var(--zen-on-ink)]"
                            : "border-[var(--zen-rule)] bg-[var(--zen-bg)] text-[var(--zen-ink-secondary)] hover:border-[var(--zen-rule-strong)]",
                        ].join(" ")}
                      >
                        {mode === "yin"
                          ? isZh
                            ? "阴文 · 白文"
                            : "Yin (Intaglio)"
                          : isZh
                            ? "阳文 · 朱文"
                            : "Yang (Relief)"}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="min-w-0 space-y-2">
                  <div className="text-xs text-[var(--zen-ink-wash)]">
                    {isZh ? "印章尺寸" : "Seal Scale"}
                  </div>
                  <div className="flex gap-2">
                    {(["sm", "md", "lg"] as ZenSealSize[]).map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setSealSize(sz)}
                        className={[
                          "zen-btn flex-1 border px-2 py-2 font-mono text-xs uppercase",
                          sealSize === sz
                            ? "border-[var(--zen-ink)] bg-[var(--zen-bg-silk)] text-[var(--zen-ink)]"
                            : "border-[var(--zen-rule)] text-[var(--zen-ink-wash)] hover:text-[var(--zen-ink)]",
                        ].join(" ")}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </ZenLatticeFrame>

            {/* Live Colophon Stamp Preview */}
            <ZenLatticeFrame
              variant="double"
              className="flex flex-col justify-between p-6 lg:col-span-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="font-mono text-[10px] tracking-[0.16em] text-[var(--zen-ink-wash)] uppercase">
                    {isZh ? "宣纸钤印实景" : "XUAN PAPER IMPRESSION"}
                  </div>
                  <div
                    style={{ fontFamily: "var(--zen-font-display)" }}
                    className="mt-1 text-lg text-[var(--zen-ink)]"
                  >
                    {isZh ? "岁次丙午 · 清欢山房" : "Studio Colophon Proof"}
                  </div>
                </div>
                <span className="font-mono text-[10px] text-[var(--zen-ink-wash)] tabular-nums">
                  #{String(imprintCount).padStart(2, "0")}
                </span>
              </div>

              <div className="my-6 flex items-center justify-center gap-6 border-y border-[var(--zen-rule)] py-7">
                <div className="text-right text-xs leading-[1.9] text-[var(--zen-ink-secondary)]">
                  <div>{isZh ? "一器一茶" : "One Vessel,"}</div>
                  <div>{isZh ? "皆归静谧" : "Quiet Poise"}</div>
                </div>
                <ZenCinnabarSeal
                  text={sealText}
                  relief={sealRelief}
                  size={sealSize}
                  imprintKey={imprintCount}
                />
              </div>

              <div className="flex items-center justify-between text-[11px] text-[var(--zen-ink-wash)]">
                <span>
                  {sealRelief === "yin"
                    ? isZh
                      ? "阴文白字 · 朱泥满底"
                      : "Yin Intaglio · Solid Cinnabar"
                    : isZh
                      ? "阳文朱字 · 留白见骨"
                      : "Yang Relief · Hairline Border"}
                </span>
                <span className="font-mono">{sealText || "禅"}</span>
              </div>
            </ZenLatticeFrame>
          </div>
        </section>

        {/* Section 3: Window-Lattice Frames & Vertical Index Rail */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <div className="font-mono text-[10px] tracking-[0.2em] text-[var(--zen-ink-wash)] uppercase">
                03 / WINDOW-LATTICE RULES & VERTICAL RAIL
              </div>
              <h2
                style={{ fontFamily: "var(--zen-font-display)" }}
                className="mt-1 text-xl font-normal tracking-[0.03em] text-[var(--zen-ink)] sm:text-2xl"
              >
                {isZh ? "窗棂画框与响应式竖排目录轨" : "Lattice Frame Rules & Vertical Index Rail"}
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(["double", "single", "corner"] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setFrameVariant(v)}
                  className={[
                    "zen-btn border px-3 py-1.5 text-xs",
                    frameVariant === v
                      ? "border-[var(--zen-ink)] bg-[var(--zen-ink)] text-[var(--zen-on-ink)]"
                      : "border-[var(--zen-rule)] bg-[var(--zen-bg-card)] text-[var(--zen-ink-wash)] hover:text-[var(--zen-ink)]",
                  ].join(" ")}
                >
                  {v === "double"
                    ? isZh
                      ? "双线窗棂"
                      : "Double Lattice"
                    : v === "single"
                      ? isZh
                        ? "素线单框"
                        : "Single Rule"
                      : isZh
                        ? "泥金角饰"
                        : "Gold Corner"}
                </button>
              ))}
            </div>
          </div>

          <ZenLatticeFrame variant={frameVariant} className="p-5 sm:p-7">
            <div className="flex flex-col gap-5 md:flex-row md:items-stretch">
              <ZenVerticalIndexRail
                items={railChapters}
                activeId={activeChapter}
                onSelect={setActiveChapter}
              />

              <div
                key={activeChapter}
                className="zen-ink-breath flex min-w-0 flex-1 flex-col justify-between gap-4 md:pl-2"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[var(--zen-celadon-ink)] uppercase">
                      {isZh
                        ? "桌面端竖排 · 移动端自动横排零溢出"
                        : "DESKTOP VERTICAL-RL · MOBILE HORIZONTAL SAFE"}
                    </span>
                    <ZenCinnabarSeal
                      text={chapterNotes[activeChapter].stamp}
                      relief="yang"
                      size="sm"
                    />
                  </div>
                  <h3
                    style={{ fontFamily: "var(--zen-font-display)" }}
                    className="text-xl text-[var(--zen-ink)] sm:text-2xl"
                  >
                    {chapterNotes[activeChapter].title}
                  </h3>
                  <p className="max-w-2xl text-sm leading-[1.85] text-[var(--zen-ink-secondary)]">
                    {chapterNotes[activeChapter].body}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <ZenActionButton variant="ink" size="sm">
                    {isZh ? "典藏入册" : "Archive Entry"}
                  </ZenActionButton>
                  <ZenActionButton variant="paper" size="sm">
                    {isZh ? "素纸查阅" : "Inspect Folio"}
                  </ZenActionButton>
                  <ZenActionButton variant="seal" size="sm" loading>
                    {isZh ? "钤印落款" : "Sealing"}
                  </ZenActionButton>
                  <ZenActionButton variant="paper" size="sm" disabled>
                    {isZh ? "已封存" : "Sealed"}
                  </ZenActionButton>
                </div>

                <div className="grid gap-3 border-t border-[var(--zen-rule)] pt-4 sm:grid-cols-2">
                  <ZenField
                    label={
                      isZh ? "器物编号校验（示例边界态）" : "Accession Field (Validation Demo)"
                    }
                    value={sealText}
                    onChange={(e) => setSealText(e.target.value)}
                    error={
                      sealText.trim().length < 2
                        ? isZh
                          ? "印文至少保留 2 字方可成印"
                          : "Provide at least 2 characters for seal carving"
                        : undefined
                    }
                    helper={
                      isZh
                        ? "清空至 1 字即呈现朱砂告警边框与 role=alert 提示。"
                        : "Shorten below 2 chars to preview cinnabar validation alert."
                    }
                  />
                  <ZenBreathLoader
                    label={isZh ? "宣纸墨韵静默同步 · 零跳变加载条" : "Ink-Breath calm sync loader"}
                    className="self-end"
                  />
                </div>
              </div>
            </div>
          </ZenLatticeFrame>
        </section>

        {/* Section 4: 1.25px Brush-Thin Icons & 6 Song Specimens */}
        <section className="space-y-4">
          <div className="min-w-0">
            <div className="font-mono text-[10px] tracking-[0.2em] text-[var(--zen-ink-wash)] uppercase">
              04 / 1.25PX BRUSH-THIN ICONOGRAPHY & VESSEL SPECIMENS
            </div>
            <h2
              style={{ fontFamily: "var(--zen-font-display)" }}
              className="mt-1 text-xl font-normal tracking-[0.03em] text-[var(--zen-ink)] sm:text-2xl"
            >
              {isZh ? "1.25px 细笔图标与宋式器物线稿" : "1.25px Brush-Thin Icons & Craft Specimens"}
            </h2>
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            <ZenLatticeFrame variant="single" className="p-4 sm:p-5 lg:col-span-7">
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                {iconDeck.map((entry) => (
                  <div
                    key={entry.id}
                    className="flex min-w-0 flex-col items-center gap-2 border border-[var(--zen-rule-soft)] bg-[var(--zen-bg)]/60 px-2 py-3 text-center"
                  >
                    <ZenIcon icon={entry.icon} size="md" className="text-[var(--zen-ink)]" />
                    <span className="truncate text-[10px] tracking-[0.12em] text-[var(--zen-ink-wash)]">
                      {entry.label}
                    </span>
                  </div>
                ))}
              </div>
            </ZenLatticeFrame>

            <ZenLatticeFrame variant="single" className="p-4 sm:p-5 lg:col-span-5">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {specimens.map((spec) => (
                  <div
                    key={spec.kind}
                    className="flex min-w-0 flex-col items-center gap-2 border border-[var(--zen-rule-soft)] bg-[var(--zen-bg)]/55 p-3 text-center"
                  >
                    <ZenSpecimenGlyph kind={spec.kind} className="h-11 w-11" />
                    <span className="truncate text-[10px] tracking-[0.1em] text-[var(--zen-ink-secondary)]">
                      {spec.label}
                    </span>
                  </div>
                ))}
              </div>
            </ZenLatticeFrame>
          </div>
        </section>

        {/* Section 5: Ink-Breath Motion Lab */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <div className="font-mono text-[10px] tracking-[0.2em] text-[var(--zen-ink-wash)] uppercase">
                05 / INK-BREATH MOTION LAB
              </div>
              <h2
                style={{ fontFamily: "var(--zen-font-display)" }}
                className="mt-1 text-xl font-normal tracking-[0.03em] text-[var(--zen-ink)] sm:text-2xl"
              >
                {isZh
                  ? "墨韵缓动实验台（560ms 零回弹）"
                  : "Ink-Breath Motion Lab (560ms Zero-Bounce)"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <ZenActionButton
                variant={slowMo ? "ink" : "paper"}
                size="sm"
                onClick={() => setSlowMo((s) => !s)}
              >
                <ZenIcon icon={Sparkles} size="xs" />
                {slowMo ? "0.4× SLOW" : "1.0× REAL"}
              </ZenActionButton>
              <ZenActionButton variant="seal" size="sm" onClick={triggerBreathRace}>
                <ZenIcon icon={RotateCcw} size="xs" />
                {isZh ? "触发墨韵演示" : "Trigger Breath"}
              </ZenActionButton>
            </div>
          </div>

          <ZenLatticeFrame variant="single" className="space-y-4 p-5">
            {[
              {
                name: isZh ? "墨韵浮现 · Ink Breath (推荐主曲线)" : "Ink Breath Reveal (Primary)",
                curve: "cubic-bezier(0.22, 1, 0.36, 1)",
                ms: Math.round(560 * mult),
                color: "var(--zen-celadon)",
                tag: "560ms",
              },
              {
                name: isZh ? "落印沉降 · Cinnabar Stamp Settle" : "Cinnabar Seal Settle",
                curve: "cubic-bezier(0.22, 1, 0.36, 1)",
                ms: Math.round(360 * mult),
                color: "var(--zen-seal)",
                tag: "360ms",
              },
              {
                name: isZh ? "三季釉变 · Seasonal Glaze Drift" : "Seasonal Glaze Crossfade",
                curve: "cubic-bezier(0.16, 1, 0.3, 1)",
                ms: Math.round(720 * mult),
                color: "var(--zen-gold)",
                tag: "720ms",
              },
              {
                name: isZh ? "✕ 禁用过冲弹跳（破坏禅意）" : "✕ Banned Elastic Bounce",
                curve: "cubic-bezier(0.34, 1.56, 0.64, 1)",
                ms: Math.round(420 * mult),
                color: "var(--zen-ink-wash)",
                tag: "BANNED",
              },
            ].map((track) => (
              <div key={track.name} className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-[var(--zen-ink)]">{track.name}</span>
                  <span className="font-mono text-[10px] text-[var(--zen-ink-wash)] tabular-nums">
                    {track.tag} · {track.curve}
                  </span>
                </div>
                <div className="relative h-7 w-full overflow-hidden border border-[var(--zen-rule)] bg-[var(--zen-bg)] px-2">
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-1/2 w-px bg-[var(--zen-rule-soft)]"
                  />
                  <span
                    key={`${track.name}-${motionRun}`}
                    style={{
                      backgroundColor: track.color,
                      transform:
                        motionPos === "end" ? "translateX(calc(100% * 4))" : "translateX(0)",
                      transition: `transform ${track.ms}ms ${track.curve}`,
                    }}
                    className="mt-1.5 block h-3.5 w-[20%] rounded-[1px]"
                  />
                </div>
              </div>
            ))}
          </ZenLatticeFrame>
        </section>

        {/* Section 6: Anti-Slop Redlines */}
        <section className="grid gap-4 md:grid-cols-2">
          <div className="min-w-0 border border-[var(--zen-celadon-rule)] bg-[var(--zen-celadon-tint)] p-4 text-xs">
            <div className="font-mono font-semibold text-[var(--zen-celadon-ink)]">
              {isZh ? "✓ 宋式克制法则 (DO)" : "✓ SONG RESTRAINT (DO)"}
            </div>
            <p className="mt-2 leading-[1.8] text-[var(--zen-ink)]">
              {isZh
                ? "保持宣纸月白与玄墨的宽裕留白，用 1px 窗棂细线分隔结构，仅在落款、验印或章节焦点处使用一枚朱砂方印，中文坚持现代无衬线字体搭配宽行距。"
                : "Maintain calm Xuan Paper / Inkstone margins, divide zones with 1px window-lattice rules, anchor focal points with a single square cinnabar seal, and keep CJK prose in crisp modern sans."}
            </p>
          </div>
          <div className="min-w-0 border border-[var(--zen-seal-rule)] bg-[var(--zen-seal-tint)] p-4 text-xs">
            <div className="font-mono font-semibold text-[var(--zen-seal-ink)]">
              {isZh ? "✕ 禁止民俗浮夸 (DON'T)" : "✕ BANNED KITSCH SLOP (DON'T)"}
            </div>
            <p className="mt-2 leading-[1.8] text-[var(--zen-ink)]">
              {isZh
                ? "禁止满屏大红喜庆渐变、粗黑毛笔字、龙纹祥云贴图或强阴影圆润胶囊卡片，禁止在 UI 界面使用老旧僵硬的系统宋体。"
                : "Never clutter the page with festive red-gold gradients, pseudo-calligraphy brush fonts, cloud clip-art, bloated shadows, or brittle legacy Songti UI copy."}
            </p>
          </div>
        </section>

        <ZenInkDivider label={isZh ? "东方宋式 · 侘寂" : "NEO-ORIENTAL ZEN"} />
      </div>
    </div>
  );
}

export { NeoOrientalPrimitivesDemo };
