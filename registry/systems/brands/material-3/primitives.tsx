import {
  AlertCircle,
  Archive,
  Bell,
  Bookmark,
  Calendar,
  Check,
  ChevronDown,
  Compass,
  Edit3,
  Heart,
  Image as ImageIcon,
  Inbox,
  Layers,
  Mic,
  Palette,
  Play,
  Plus,
  Search,
  Send,
  Settings,
  Share2,
  SlidersHorizontal,
  Sparkles,
  Star,
  Wand2,
} from "lucide-react";
import * as React from "react";

export type M3Locale = "zh" | "en";
export type M3SeedId = "indigo" | "sage" | "terracotta" | "rose";
export type M3ContrastLevel = "standard" | "medium" | "high";
export type M3ShapeKind = "pill" | "squircle" | "clover-4" | "cookie-8" | "flower-12" | "circle";

export const M3_SEEDS: {
  id: M3SeedId;
  zh: string;
  en: string;
  swatch: string;
  accent: string;
  hex: string;
}[] = [
  {
    id: "indigo",
    zh: "基线薰衣草",
    en: "Baseline Violet",
    swatch: "#6750a4",
    accent: "#eaddff",
    hex: "#6750A4",
  },
  {
    id: "sage",
    zh: "鼠尾草青",
    en: "Sage Teal",
    swatch: "#006a60",
    accent: "#9ef2e4",
    hex: "#006A60",
  },
  {
    id: "terracotta",
    zh: "陶土赤褐",
    en: "Terracotta",
    swatch: "#9a4522",
    accent: "#ffdbce",
    hex: "#9A4522",
  },
  {
    id: "rose",
    zh: "落日玫瑰",
    en: "Sunset Rose",
    swatch: "#984061",
    accent: "#ffd9e2",
    hex: "#984061",
  },
];

/**
 * Clean-room geometric layered Material token mark (zero Google logos).
 */
export function M3PrismMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="3" width="22" height="22" rx="7" fill="var(--m3-primary-container)" />
      <circle cx="14" cy="14" r="7.5" fill="var(--m3-primary)" />
      <path d="M14 7.8L19.6 18.2H8.4L14 7.8Z" fill="var(--m3-on-primary)" fillOpacity="0.92" />
    </svg>
  );
}

/**
 * Calibrated Material Symbols Rounded functional icon wrapper over lucide-react.
 */
export type M3IconSize = "xs" | "sm" | "md" | "lg";

const M3_ICON_SPECS: Record<M3IconSize, { px: number; stroke: number }> = {
  xs: { px: 16, stroke: 1.85 },
  sm: { px: 18, stroke: 1.8 },
  md: { px: 20, stroke: 1.75 },
  lg: { px: 24, stroke: 1.65 },
};

export function M3Icon({
  icon: Icon,
  size = "md",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: M3IconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = M3_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Dynamic HCT Seed Color Switcher.
 * Sets `data-m3-seed` on parent scope so all 5 tonal surface tiers & role tokens shift live.
 */
export function M3SeedSwitcher({
  value,
  onChange,
  locale = "zh",
  compact = false,
}: {
  value: M3SeedId;
  onChange: (seed: M3SeedId) => void;
  locale?: M3Locale;
  compact?: boolean;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={locale === "zh" ? "动态种子色切换" : "Dynamic Seed Color"}
      style={{
        backgroundColor: "var(--m3-surface-container-high)",
        borderColor: "var(--m3-outline-variant)",
      }}
      className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-full border p-1"
    >
      {M3_SEEDS.map((s) => {
        const active = s.id === value;
        return (
          <button
            key={s.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(s.id)}
            style={{
              backgroundColor: active ? "var(--m3-secondary-container)" : "transparent",
              color: active ? "var(--m3-on-secondary-container)" : "var(--m3-on-surface-variant)",
            }}
            className={`m3-state-layer m3-focus inline-flex items-center gap-1.5 rounded-full text-xs font-medium ${
              compact ? "px-2 py-1" : "px-2.5 py-1.5"
            }`}
            title={locale === "zh" ? s.zh : s.en}
          >
            <span
              style={{
                backgroundColor: s.swatch,
                boxShadow: active ? `0 0 0 2px var(--m3-surface-container-lowest)` : "none",
              }}
              className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full"
            >
              {active ? (
                <Check size={9} strokeWidth={3} style={{ color: "var(--m3-on-swatch)" }} />
              ) : null}
            </span>
            {!compact ? (
              <span className="whitespace-nowrap">{locale === "zh" ? s.zh : s.en}</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Smooth polar-coordinate SVG path generator for authentic M3 Expressive organic shapes
 * (4-leaf clover, 8-scallop cookie, 12-petal flower, soft squircle, pill, circle).
 */
function buildScallopPath(lobes: number, baseR: number, amp: number, samples = 120): string {
  const pts: string[] = [];
  for (let i = 0; i < samples; i++) {
    const theta = (i / samples) * Math.PI * 2;
    const r = baseR + amp * Math.cos(lobes * theta);
    const x = 50 + r * Math.cos(theta);
    const y = 50 + r * Math.sin(theta);
    pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return `${pts.join(" ")} Z`;
}

const EXPRESSIVE_SHAPE_PATHS: Record<M3ShapeKind, string> = {
  circle: buildScallopPath(4, 46, 0, 96),
  pill: "M 28 14 H 72 A 36 36 0 0 1 72 86 H 28 A 36 36 0 0 1 28 14 Z",
  squircle: "M 50 4 C 84 4 96 16 96 50 C 96 84 84 96 50 96 C 16 96 4 84 4 50 C 4 16 16 4 50 4 Z",
  "clover-4": buildScallopPath(4, 39.5, 8.2, 128),
  "cookie-8": buildScallopPath(8, 42.5, 4.8, 128),
  "flower-12": buildScallopPath(12, 43.2, 3.8, 144),
};

export function M3ExpressiveShape({
  shape = "cookie-8",
  fill = "var(--m3-primary-container)",
  color = "var(--m3-on-primary-container)",
  size = 84,
  spin = false,
  className = "",
  children,
}: {
  shape?: M3ShapeKind;
  fill?: string;
  color?: string;
  size?: number;
  spin?: boolean;
  className?: string;
  children?: React.ReactNode;
}) {
  const pathD = EXPRESSIVE_SHAPE_PATHS[shape];
  return (
    <div
      style={{ width: size, height: size, color }}
      className={`m3-shape-morph relative inline-flex shrink-0 items-center justify-center ${className}`}
    >
      <svg
        viewBox="0 0 100 100"
        className={`absolute inset-0 h-full w-full ${spin ? "m3-shape-spin" : ""}`}
        aria-hidden="true"
      >
        <path
          d={pathD}
          fill={fill}
          style={{
            transition: "fill var(--m3-dur-effects-default) var(--m3-spring-effects-fast)",
          }}
        />
      </svg>
      <div className="relative z-10 flex items-center justify-center">{children}</div>
    </div>
  );
}

export function M3Spinner({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      className={`m3-spinner shrink-0 ${className}`}
      aria-hidden="true"
    >
      <circle
        cx="10"
        cy="10"
        r="7.5"
        stroke="currentColor"
        strokeOpacity="0.24"
        strokeWidth="2.4"
      />
      <path
        d="M10 2.5a7.5 7.5 0 0 1 7.5 7.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function M3Skeleton({ className = "h-4 w-full" }: { className?: string }) {
  return <div aria-hidden="true" className={`m3-skeleton ${className}`} />;
}

export interface M3TextFieldProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "size"
> {
  label: string;
  error?: string;
  helperText?: string;
}

export function M3TextField({
  label,
  error,
  helperText,
  id,
  className = "",
  style,
  ...props
}: M3TextFieldProps) {
  const autoId = React.useId();
  const fieldId = id ?? autoId;
  const feedbackId = `${fieldId}-feedback`;
  const hasError = Boolean(error);

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={fieldId}
        style={{
          color: hasError ? "var(--m3-error)" : "var(--m3-on-surface-variant)",
        }}
        className="block pl-1 text-xs font-medium"
      >
        {label}
      </label>
      <input
        id={fieldId}
        aria-invalid={hasError || undefined}
        aria-describedby={hasError || helperText ? feedbackId : undefined}
        style={{
          backgroundColor: "var(--m3-surface-container-low)",
          borderColor: hasError ? "var(--m3-error)" : "var(--m3-outline)",
          color: "var(--m3-on-surface)",
          fontFamily: "var(--m3-font-body)",
          ...style,
        }}
        className={[
          "m3-focus h-12 w-full rounded-[14px] px-4 text-sm transition-colors",
          hasError ? "border-2" : "border focus:border-2 focus:border-[var(--m3-primary)]",
          "placeholder:text-[var(--m3-on-surface-variant)] disabled:cursor-not-allowed disabled:opacity-50",
          className,
        ].join(" ")}
        {...props}
      />
      {hasError ? (
        <div
          id={feedbackId}
          role="alert"
          style={{ color: "var(--m3-error)" }}
          className="flex items-center gap-1.5 pl-1 text-xs font-medium"
        >
          <AlertCircle size={13} strokeWidth={2.2} className="shrink-0" />
          <span>{error}</span>
        </div>
      ) : helperText ? (
        <p id={feedbackId} className="pl-1 text-xs text-[var(--m3-on-surface-variant)]">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}

export interface M3ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "filled" | "tonal" | "elevated" | "outlined" | "text";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export function M3Button({
  variant = "filled",
  size = "md",
  loading = false,
  disabled,
  className = "",
  style,
  children,
  ...props
}: M3ButtonProps) {
  const hasHiddenClass = /\bhidden\b/.test(className);
  const isDisabled = Boolean(disabled || loading);
  const sizeClass =
    size === "sm"
      ? "h-8.5 px-3.5 text-xs gap-1.5"
      : size === "lg"
        ? "h-12 px-6 text-[15px] gap-2.5"
        : "h-10 px-5 text-sm gap-2";

  const styleMap: Record<NonNullable<M3ButtonProps["variant"]>, React.CSSProperties> = {
    filled: {
      backgroundColor: "var(--m3-primary)",
      color: "var(--m3-on-primary)",
    },
    tonal: {
      backgroundColor: "var(--m3-secondary-container)",
      color: "var(--m3-on-secondary-container)",
    },
    elevated: {
      backgroundColor: "var(--m3-surface-container-low)",
      color: "var(--m3-primary)",
      boxShadow: "var(--m3-elev-1)",
    },
    outlined: {
      backgroundColor: "transparent",
      color: "var(--m3-primary)",
      border: "1px solid var(--m3-outline)",
    },
    text: {
      backgroundColor: "transparent",
      color: "var(--m3-primary)",
    },
  };

  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        fontFamily: "var(--m3-font-body)",
        ...styleMap[variant],
        ...style,
      }}
      className={[
        hasHiddenClass
          ? "m3-state-layer m3-expressive-press m3-focus select-none items-center justify-center rounded-full font-medium whitespace-nowrap"
          : "m3-state-layer m3-expressive-press m3-focus inline-flex select-none items-center justify-center rounded-full font-medium whitespace-nowrap",
        "hover:brightness-[0.96]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <M3Spinner size={size === "sm" ? 14 : 16} /> : null}
      {children}
    </button>
  );
}

/**
 * M3 Expressive Split Button:
 * Leading primary pill + 2px seam + morphing trailing menu cap with 180° spring chevron.
 */
export function M3SplitButton({
  label,
  icon,
  variant = "filled",
  menuItems,
  onPrimaryClick,
  onSelectMenu,
}: {
  label: string;
  icon?: React.ReactNode;
  variant?: "filled" | "tonal";
  menuItems: { id: string; label: string; hint?: string }[];
  onPrimaryClick?: () => void;
  onSelectMenu?: (id: string) => void;
}) {
  const [open, setOpen] = React.useState(false);

  const bg = variant === "filled" ? "var(--m3-primary)" : "var(--m3-secondary-container)";
  const fg = variant === "filled" ? "var(--m3-on-primary)" : "var(--m3-on-secondary-container)";

  return (
    <div className="relative inline-flex items-center gap-[2px]">
      <button
        type="button"
        onClick={onPrimaryClick}
        style={{ backgroundColor: bg, color: fg, fontFamily: "var(--m3-font-body)" }}
        className="m3-state-layer m3-focus inline-flex h-10 items-center gap-2 rounded-l-full rounded-r-[6px] pl-4 pr-3.5 text-sm font-medium whitespace-nowrap hover:brightness-95 active:scale-[0.97]"
      >
        {icon}
        <span>{label}</span>
      </button>

      <button
        type="button"
        aria-expanded={open}
        aria-label="More options"
        onClick={() => setOpen((v) => !v)}
        style={{
          backgroundColor: bg,
          color: fg,
          borderRadius: open ? "9999px" : "6px 9999px 9999px 6px",
        }}
        className="m3-state-layer m3-focus inline-flex h-10 w-10 items-center justify-center hover:brightness-95 active:scale-95"
      >
        <ChevronDown
          size={17}
          strokeWidth={2}
          style={{
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform var(--m3-dur-expressive-fast) var(--m3-spring-expressive-fast)",
          }}
        />
      </button>

      {open ? (
        <div
          role="menu"
          style={{
            backgroundColor: "var(--m3-surface-container-high)",
            boxShadow: "var(--m3-elev-3)",
            borderColor: "var(--m3-outline-variant)",
          }}
          className="m3-menu-bloom absolute top-full right-0 z-30 mt-2 min-w-[192px] rounded-[16px] border p-1.5"
        >
          {menuItems.map((item) => (
            <button
              key={item.id}
              type="button"
              role="menuitem"
              onClick={() => {
                onSelectMenu?.(item.id);
                setOpen(false);
              }}
              className="m3-state-layer flex w-full items-center justify-between gap-3 rounded-[10px] px-3 py-2 text-left text-[13px] font-medium text-[var(--m3-on-surface)] hover:bg-[var(--m3-state-hover)]"
            >
              <span>{item.label}</span>
              {item.hint ? (
                <span
                  style={{ fontFamily: "var(--m3-font-mono)" }}
                  className="text-[11px] text-[var(--m3-on-surface-variant)]"
                >
                  {item.hint}
                </span>
              ) : null}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/**
 * M3 Expressive Connected Segmented Buttons (with active checkmark & outer-pill geometry).
 */
export function M3SegmentedButtons<T extends string>({
  options,
  value,
  onChange,
  size = "md",
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (val: T) => void;
  size?: "sm" | "md";
}) {
  return (
    <div role="tablist" className="inline-flex max-w-full flex-wrap items-center gap-[2px]">
      {options.map((opt, idx) => {
        const active = opt.value === value;
        const isFirst = idx === 0;
        const isLast = idx === options.length - 1;
        const radius = active
          ? "9999px"
          : isFirst
            ? "9999px 6px 6px 9999px"
            : isLast
              ? "6px 9999px 9999px 6px"
              : "6px";
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            style={{
              backgroundColor: active
                ? "var(--m3-secondary-container)"
                : "var(--m3-surface-container-high)",
              color: active ? "var(--m3-on-secondary-container)" : "var(--m3-on-surface-variant)",
              borderRadius: radius,
              fontFamily: "var(--m3-font-body)",
            }}
            className={`m3-state-layer m3-focus inline-flex items-center gap-1.5 font-medium whitespace-nowrap ${
              size === "sm" ? "h-8 px-3 text-xs" : "h-9.5 px-4 text-[13px]"
            }`}
          >
            {active ? <Check size={14} strokeWidth={2.4} className="shrink-0" /> : null}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/**
 * Authentic Material 3 Switch (52×32px track, growing thumb: 16px off -> 24px on with check).
 */
export function M3Switch({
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
        backgroundColor: checked ? "var(--m3-primary)" : "var(--m3-surface-container-highest)",
        borderColor: checked ? "var(--m3-primary)" : "var(--m3-outline)",
      }}
      className="m3-focus relative inline-flex h-8 w-[52px] shrink-0 items-center rounded-full border-2 p-0.5 transition-colors duration-200"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--m3-on-primary)" : "var(--m3-outline)",
          color: "var(--m3-primary)",
          width: checked ? 24 : 16,
          height: checked ? 24 : 16,
          transform: checked ? "translateX(20px)" : "translateX(4px)",
        }}
        className="m3-switch-thumb flex items-center justify-center rounded-full"
      >
        {checked ? <Check size={14} strokeWidth={2.75} /> : null}
      </span>
    </button>
  );
}

/**
 * M3 Expressive Floating Pill Toolbar + Optional Paired Morphing FAB.
 */
export function M3FloatingToolbar({
  items,
  activeId,
  onSelect,
  vibrant = false,
  fabLabel,
  onFabClick,
}: {
  items: {
    id: string;
    label: string;
    icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  }[];
  activeId: string;
  onSelect: (id: string) => void;
  vibrant?: boolean;
  fabLabel?: string;
  onFabClick?: () => void;
}) {
  return (
    <div className="inline-flex max-w-full flex-wrap items-center gap-2.5">
      <div
        data-vibrant={vibrant ? "true" : "false"}
        className="m3-floating-toolbar inline-flex items-center gap-1 p-1.5"
      >
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              title={item.label}
              style={{
                backgroundColor: active
                  ? vibrant
                    ? "var(--m3-primary)"
                    : "var(--m3-secondary-container)"
                  : "transparent",
                color: active
                  ? vibrant
                    ? "var(--m3-on-primary)"
                    : "var(--m3-on-secondary-container)"
                  : vibrant
                    ? "var(--m3-on-primary-container)"
                    : "var(--m3-on-surface-variant)",
              }}
              className="m3-state-layer m3-focus inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-xs font-medium hover:bg-[var(--m3-state-hover)]"
            >
              <M3Icon icon={item.icon} size="sm" />
              {active ? <span className="hidden sm:inline">{item.label}</span> : null}
            </button>
          );
        })}
      </div>

      {onFabClick ? (
        <button
          type="button"
          onClick={onFabClick}
          aria-label={fabLabel ?? "Create"}
          style={{
            backgroundColor: "var(--m3-primary)",
            color: "var(--m3-on-primary)",
            boxShadow: "var(--m3-elev-3)",
          }}
          className="m3-state-layer m3-expressive-press m3-focus inline-flex h-13 w-13 items-center justify-center rounded-[18px] hover:brightness-95"
        >
          <M3Icon icon={Plus} size="lg" />
        </button>
      ) : null}
    </div>
  );
}

/* ==========================================================================
 * Interactive Material 3 + M3 Expressive Primitives Laboratory
 * ========================================================================== */
export function Material3PrimitivesDemo({ locale = "zh" }: { locale?: M3Locale } = {}) {
  const isZh = locale === "zh";

  // 01. Dynamic Seed Color & Contrast Level
  const [seed, setSeed] = React.useState<M3SeedId>("indigo");
  const [contrast, setContrast] = React.useState<M3ContrastLevel>("standard");

  // 02. Controls state
  const [density, setDensity] = React.useState<"comfortable" | "compact" | "expressive">(
    "expressive"
  );
  const [dynamicColorOn, setDynamicColorOn] = React.useState(true);
  const [expressiveSpringsOn, setExpressiveSpringsOn] = React.useState(true);
  const [splitFeedback, setSplitFeedback] = React.useState<string>("");

  // 03. Shape Morphing Lab
  const shapeOrder: M3ShapeKind[] = [
    "pill",
    "squircle",
    "clover-4",
    "cookie-8",
    "flower-12",
    "circle",
  ];
  const [activeShape, setActiveShape] = React.useState<M3ShapeKind>("cookie-8");
  const [autoSpin, setAutoSpin] = React.useState(false);

  // 04. Iconography & Floating Toolbar
  const [selectedIconId, setSelectedIconId] = React.useState("palette");
  const [toolbarTab, setToolbarTab] = React.useState("edit");
  const [vibrantBar, setVibrantBar] = React.useState(true);

  // 05. Spring Physics Lab
  const [slowMo, setSlowMo] = React.useState(false);
  const [raceActive, setRaceActive] = React.useState(true);
  const [raceRunId, setRaceRunId] = React.useState(0);
  const [morphPressed, setMorphPressed] = React.useState(false);

  // 06. Boundary States Lab
  const [demoLoading, setDemoLoading] = React.useState(true);
  const [demoEmail, setDemoEmail] = React.useState("invalid-email");

  const replaySprings = React.useCallback(() => {
    setRaceActive(false);
    setRaceRunId((n) => n + 1);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setRaceActive(true);
      });
    });
  }, []);

  const surfaceTiers = [
    {
      token: "--m3-surface-container-lowest",
      name: isZh ? "L0 最低容器" : "Lowest",
      role: isZh ? "底层画布 / 输入底" : "Base / Recessed",
      bg: "var(--m3-surface-container-lowest)",
    },
    {
      token: "--m3-surface-container-low",
      name: isZh ? "L1 低阶容器" : "Low",
      role: isZh ? "卡片 / 导航轨" : "Cards / Nav Rail",
      bg: "var(--m3-surface-container-low)",
    },
    {
      token: "--m3-surface-container",
      name: isZh ? "L2 默认容器" : "Default",
      role: isZh ? "分组面板 / 导航栏" : "Panels / Bars",
      bg: "var(--m3-surface-container)",
    },
    {
      token: "--m3-surface-container-high",
      name: isZh ? "L3 高阶容器" : "High",
      role: isZh ? "搜索胶囊 / 浮栏" : "Search / Toolbar",
      bg: "var(--m3-surface-container-high)",
    },
    {
      token: "--m3-surface-container-highest",
      name: isZh ? "L4 最高容器" : "Highest",
      role: isZh ? "填充框 / 开关轨道" : "Inputs / Chips",
      bg: "var(--m3-surface-container-highest)",
    },
  ];

  const shapeLabels: Record<M3ShapeKind, { zh: string; en: string; spec: string }> = {
    pill: { zh: "胶囊 Pill", en: "Pill", spec: "radius: 9999px" },
    squircle: { zh: "超椭圆 Squircle", en: "Squircle", spec: "continuous C2" },
    "clover-4": { zh: "四叶草 Clover", en: "4-Clover", spec: "4-lobe organic" },
    "cookie-8": { zh: "八瓣饼干 Cookie", en: "8-Cookie", spec: "8-scallop M3E" },
    "flower-12": { zh: "十二瓣花 Flower", en: "12-Flower", spec: "12-petal badge" },
    circle: { zh: "正圆 Circle", en: "Circle", spec: "50% symmetry" },
  };

  const iconItems = [
    {
      id: "palette",
      icon: Palette,
      label: isZh ? "动态色彩" : "Dynamic Color",
      role: "md · Theme Seed",
    },
    {
      id: "sparkles",
      icon: Sparkles,
      label: isZh ? "形变动画" : "Expressive",
      role: "md · Shape Morph",
    },
    { id: "inbox", icon: Inbox, label: isZh ? "收件箱" : "Inbox", role: "md · Nav Rail" },
    { id: "compass", icon: Compass, label: isZh ? "探索" : "Explore", role: "md · Nav Bar" },
    { id: "search", icon: Search, label: isZh ? "搜索" : "Search", role: "sm · Search Pill" },
    { id: "calendar", icon: Calendar, label: isZh ? "日程" : "Schedule", role: "sm · Picker" },
    { id: "bell", icon: Bell, label: isZh ? "通知" : "Alerts", role: "md · Badge" },
    { id: "layers", icon: Layers, label: isZh ? "色调层级" : "Elevation", role: "md · Surface" },
    { id: "bookmark", icon: Bookmark, label: isZh ? "收藏" : "Saved", role: "sm · Toggle" },
    { id: "share", icon: Share2, label: isZh ? "分享" : "Share", role: "sm · Split Action" },
    { id: "sliders", icon: SlidersHorizontal, label: isZh ? "筛选" : "Filters", role: "xs · Chip" },
    { id: "settings", icon: Settings, label: isZh ? "设置" : "Settings", role: "md · Preferences" },
  ];

  const activeIconMeta = iconItems.find((i) => i.id === selectedIconId) ?? iconItems[0];

  const springTracks = [
    {
      id: "exp-fast",
      name: isZh ? "Expressive Fast Spatial（活泼回弹）" : "Expressive Fast Spatial (Bouncy)",
      spec: "ζ=0.6 · k=800 · ~9.5% overshoot",
      durationMs: 350,
      easing: "var(--m3-spring-expressive-fast)",
      color: "var(--m3-primary)",
    },
    {
      id: "exp-default",
      name: isZh ? "Expressive Default Spatial（柔弹落位）" : "Expressive Default Spatial",
      spec: "ζ=0.8 · k=380 · ~1.5% settle",
      durationMs: 500,
      easing: "var(--m3-spring-expressive-default)",
      color: "var(--m3-tertiary)",
    },
    {
      id: "std-fast",
      name: isZh ? "Standard Fast Spatial（稳健阻尼）" : "Standard Fast Spatial (Calm)",
      spec: "ζ=0.9 · k=1400 · minimal bounce",
      durationMs: 350,
      easing: "var(--m3-spring-standard-fast)",
      color: "var(--m3-secondary)",
    },
    {
      id: "fx-fast",
      name: isZh
        ? "Effects Fast（色彩/透明度 · 零过冲）"
        : "Effects Fast (Color/Alpha · 0% Bounce)",
      spec: "ζ=1.0 · k=3800 · critically damped",
      durationMs: 150,
      easing: "var(--m3-spring-effects-fast)",
      color: "var(--m3-on-surface)",
    },
  ];

  const speedMult = slowMo ? 3 : 1;
  const demoEmailError =
    demoEmail.trim().length === 0
      ? isZh
        ? "请输入有效的邮箱地址"
        : "Please enter a valid email address"
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(demoEmail.trim())
        ? isZh
          ? "邮箱格式不正确，需包含 @ 与域名"
          : "Enter an email with @ and a valid domain"
        : undefined;

  return (
    <div
      data-m3-seed={seed}
      data-m3-contrast={contrast}
      style={{
        backgroundColor: "var(--m3-surface)",
        color: "var(--m3-on-surface)",
        fontFamily: "var(--m3-font-body)",
      }}
      className="min-h-full p-5 sm:p-10 transition-colors duration-200"
    >
      <div className="mx-auto max-w-4xl space-y-12">
        {/* ================================================================
         * 01. HCT Dynamic Seed Color Switcher, Contrast Levels & 5-Tier Ladder
         * ================================================================ */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span
                style={{ fontFamily: "var(--m3-font-mono)", color: "var(--m3-primary)" }}
                className="text-[11px] font-medium uppercase tracking-wider"
              >
                {isZh
                  ? "01 · HCT 动态种子色、三级对比度与五级色调表面阶梯"
                  : "01 · HCT Dynamic Seeds, Contrast Levels & 5-Tier Surface Ladder"}
              </span>
              <h2
                style={{ fontFamily: "var(--m3-font-display)" }}
                className="mt-1 text-2xl font-semibold tracking-[-0.02em] sm:text-3xl"
              >
                {isZh
                  ? "色调即层级：切换种子色与官方对比度档位"
                  : "Tone Creates Depth: Switch Seeds & Contrast Levels"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <M3SeedSwitcher value={seed} onChange={setSeed} locale={locale} />
              <M3SegmentedButtons
                size="sm"
                value={contrast}
                onChange={setContrast}
                options={[
                  { value: "standard", label: isZh ? "标准" : "Standard" },
                  { value: "medium", label: isZh ? "中对比" : "Medium" },
                  { value: "high", label: isZh ? "高对比" : "High" },
                ]}
              />
            </div>
          </div>

          {/* 5-Tier Tonal Elevation Ladder */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            {surfaceTiers.map((tier, index) => (
              <div
                key={tier.token}
                style={{
                  backgroundColor: tier.bg,
                  borderColor: "var(--m3-outline-variant)",
                }}
                className="flex min-w-0 flex-col justify-between gap-4 rounded-[20px] border p-3.5 transition-colors duration-200"
              >
                <div className="flex items-center justify-between">
                  <span
                    style={{
                      backgroundColor: "var(--m3-secondary-container)",
                      color: "var(--m3-on-secondary-container)",
                      fontFamily: "var(--m3-font-mono)",
                    }}
                    className="rounded-full px-2 py-0.5 text-[10px] font-medium"
                  >
                    T{index}
                  </span>
                </div>
                <div className="space-y-0.5">
                  <div className="text-xs font-semibold text-[var(--m3-on-surface)]">
                    {tier.name}
                  </div>
                  <div className="text-[11px] text-[var(--m3-on-surface-variant)]">{tier.role}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Primary / Secondary / Tertiary Role Containers */}
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              {
                label: isZh ? "Primary Container · Tone 30" : "Primary Container · Tone 30",
                sub: isZh
                  ? "鲜活容器文字 (--m3-on-primary-container-vibrant)"
                  : "Vibrant container ink (--m3-on-primary-container-vibrant)",
                bg: "var(--m3-primary-container)",
                fg: "var(--m3-on-primary-container-vibrant)",
                dot: "var(--m3-primary)",
              },
              {
                label: isZh ? "Secondary Container" : "Secondary Container",
                sub: isZh ? "导航轨选中胶囊 / 色调按钮" : "Nav Rail Pill / Tonal Buttons",
                bg: "var(--m3-secondary-container)",
                fg: "var(--m3-on-secondary-container)",
                dot: "var(--m3-secondary)",
              },
              {
                label: isZh ? "Tertiary Container" : "Tertiary Container",
                sub: isZh ? "互补强调徽章 / 有机形变装饰" : "Playful Accents / Organic Badges",
                bg: "var(--m3-tertiary-container)",
                fg: "var(--m3-on-tertiary-container)",
                dot: "var(--m3-tertiary)",
              },
            ].map((role) => (
              <div
                key={role.label}
                style={{ backgroundColor: role.bg, color: role.fg }}
                className="flex items-center justify-between gap-3 rounded-[20px] px-4 py-3.5 transition-colors duration-200"
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold">{role.label}</div>
                  <div className="mt-0.5 text-[11px] opacity-80">{role.sub}</div>
                </div>
                <span
                  style={{ backgroundColor: role.dot }}
                  className="h-7 w-7 shrink-0 rounded-full"
                />
              </div>
            ))}
          </div>
        </section>

        {/* ================================================================
         * 02. Expressive Controls: Buttons, Split Button, Segmented, Switch
         * ================================================================ */}
        <section className="grid gap-5 md:grid-cols-2">
          <div
            style={{ backgroundColor: "var(--m3-surface-container-low)" }}
            className="min-w-0 space-y-5 rounded-[28px] p-5 sm:p-6"
          >
            <div className="flex items-center justify-between gap-2">
              <span
                style={{ fontFamily: "var(--m3-font-mono)", color: "var(--m3-primary)" }}
                className="text-[11px] font-medium uppercase tracking-wider"
              >
                {isZh ? "02 · 按压形变按钮与分裂按钮" : "02 · Press-Morph & Split Buttons"}
              </span>
              <span className="text-[11px] text-[var(--m3-on-surface-variant)]">
                {isZh ? "按住体验圆角形变" : "Hold to morph"}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <M3Button variant="filled">
                <M3Icon icon={Sparkles} size="sm" />
                {isZh ? "填充 Filled" : "Filled"}
              </M3Button>
              <M3Button variant="tonal">{isZh ? "色调 Tonal" : "Tonal"}</M3Button>
              <M3Button variant="elevated">{isZh ? "浮起 Elevated" : "Elevated"}</M3Button>
              <M3Button variant="outlined">{isZh ? "描边 Outlined" : "Outlined"}</M3Button>
              <M3Button variant="text">{isZh ? "文本 Text" : "Text"}</M3Button>
            </div>

            <div
              style={{ borderColor: "var(--m3-outline-variant)" }}
              className="space-y-3 border-t pt-4"
            >
              <div className="text-xs font-medium text-[var(--m3-on-surface-variant)]">
                {isZh ? "M3 Expressive 分裂按钮（Split Button）" : "M3 Expressive Split Button"}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <M3SplitButton
                  label={isZh ? "发布主题包" : "Publish theme"}
                  icon={<M3Icon icon={Send} size="sm" />}
                  variant="filled"
                  onPrimaryClick={() =>
                    setSplitFeedback(isZh ? "已触发主操作：发布主题包" : "Primary: Publish theme")
                  }
                  onSelectMenu={(id) =>
                    setSplitFeedback(
                      isZh ? `已选择分裂菜单项：${id}` : `Selected split action: ${id}`
                    )
                  }
                  menuItems={[
                    {
                      id: "css",
                      label: isZh ? "导出 tokens.css" : "Export tokens.css",
                      hint: ".css",
                    },
                    {
                      id: "compose",
                      label: isZh ? "导出 Jetpack Compose" : "Export Compose",
                      hint: ".kt",
                    },
                    {
                      id: "figma",
                      label: isZh ? "同步 Figma 变量" : "Sync Figma vars",
                      hint: "JSON",
                    },
                  ]}
                />
                <M3SplitButton
                  label={isZh ? "色调模式" : "Tonal split"}
                  variant="tonal"
                  onPrimaryClick={() =>
                    setSplitFeedback(isZh ? "已触发色调分裂按钮" : "Primary: Tonal split")
                  }
                  onSelectMenu={(id) => setSplitFeedback(id)}
                  menuItems={[
                    { id: "schedule", label: isZh ? "定时发送" : "Schedule send" },
                    { id: "draft", label: isZh ? "保存草稿" : "Save as draft" },
                  ]}
                />
              </div>
              {splitFeedback ? (
                <div
                  style={{
                    backgroundColor: "var(--m3-tertiary-container)",
                    color: "var(--m3-on-tertiary-container)",
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium"
                >
                  <Check size={13} />
                  <span>{splitFeedback}</span>
                </div>
              ) : null}
            </div>
          </div>

          <div
            style={{ backgroundColor: "var(--m3-surface-container-low)" }}
            className="min-w-0 space-y-5 rounded-[28px] p-5 sm:p-6"
          >
            <div className="flex items-center justify-between gap-2">
              <span
                style={{ fontFamily: "var(--m3-font-mono)", color: "var(--m3-primary)" }}
                className="text-[11px] font-medium uppercase tracking-wider"
              >
                {isZh ? "分段按钮与 52×32 变径开关" : "Segmented & 52×32 M3 Switches"}
              </span>
              <span className="text-[11px] text-[var(--m3-on-surface-variant)]">16px → 24px</span>
            </div>

            <div className="space-y-2.5">
              <div className="text-xs font-medium text-[var(--m3-on-surface-variant)]">
                {isZh ? "连接式分段按钮组" : "Connected Button Group"}
              </div>
              <M3SegmentedButtons
                value={density}
                onChange={setDensity}
                options={[
                  { value: "comfortable", label: isZh ? "舒适" : "Cozy" },
                  { value: "compact", label: isZh ? "紧凑" : "Compact" },
                  { value: "expressive", label: isZh ? "表现力" : "Expressive" },
                ]}
              />
            </div>

            <div className="space-y-3 pt-1">
              <div
                style={{ backgroundColor: "var(--m3-surface-container-high)" }}
                className="flex items-center justify-between gap-3 rounded-[20px] px-4 py-3"
              >
                <div className="min-w-0">
                  <div className="text-sm font-medium">
                    {isZh ? "动态壁纸取色（HCT）" : "Dynamic HCT Color"}
                  </div>
                  <div className="text-xs text-[var(--m3-on-surface-variant)]">
                    {isZh ? "从主种子自动派生 5 级容器色调" : "Derive 5 tonal surfaces from seed"}
                  </div>
                </div>
                <M3Switch
                  checked={dynamicColorOn}
                  onChange={setDynamicColorOn}
                  ariaLabel="Dynamic Color"
                />
              </div>

              <div
                style={{ backgroundColor: "var(--m3-surface-container-high)" }}
                className="flex items-center justify-between gap-3 rounded-[20px] px-4 py-3"
              >
                <div className="min-w-0">
                  <div className="text-sm font-medium">
                    {isZh ? "Expressive 弹性物理" : "Expressive Spring Physics"}
                  </div>
                  <div className="text-xs text-[var(--m3-on-surface-variant)]">
                    {isZh ? "启用 ζ=0.6 活泼过冲空间弹簧" : "Enable ζ=0.6 playful spatial springs"}
                  </div>
                </div>
                <M3Switch
                  checked={expressiveSpringsOn}
                  onChange={setExpressiveSpringsOn}
                  ariaLabel="Expressive Springs"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
         * 03. M3 Expressive Organic Shape Morphing Lab
         * ================================================================ */}
        <section
          style={{ backgroundColor: "var(--m3-surface-container-low)" }}
          className="space-y-6 rounded-[28px] p-5 sm:p-7"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span
                style={{ fontFamily: "var(--m3-font-mono)", color: "var(--m3-primary)" }}
                className="text-[11px] font-medium uppercase tracking-wider"
              >
                {isZh
                  ? "03 · M3 Expressive 有机几何与实时形变台"
                  : "03 · M3 Expressive Organic Shape Morphing Lab"}
              </span>
              <h3
                style={{ fontFamily: "var(--m3-font-display)" }}
                className="mt-1 text-xl font-semibold tracking-[-0.015em]"
              >
                {isZh
                  ? "超越矩形：胶囊、超椭圆、四叶草、八瓣饼干与花朵容器"
                  : "Beyond Rectangles: Pill, Squircle, Clover, Cookie & Flower"}
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <M3Button
                variant={autoSpin ? "filled" : "tonal"}
                size="sm"
                onClick={() => setAutoSpin((v) => !v)}
              >
                {autoSpin ? (isZh ? "旋转中" : "Spinning") : isZh ? "缓慢自转" : "Ambient Spin"}
              </M3Button>
            </div>
          </div>

          <div className="grid items-center gap-6 md:grid-cols-[220px_1fr]">
            {/* Live Morphing Hero Container */}
            <div
              style={{ backgroundColor: "var(--m3-surface-container-highest)" }}
              className="flex flex-col items-center justify-center gap-3 rounded-[24px] p-6"
            >
              <button
                type="button"
                onClick={() => {
                  const idx = shapeOrder.indexOf(activeShape);
                  setActiveShape(shapeOrder[(idx + 1) % shapeOrder.length]);
                }}
                className="group transition-transform active:scale-90"
                title={isZh ? "点击切换下一个有机形状" : "Click to morph next shape"}
              >
                <M3ExpressiveShape
                  shape={activeShape}
                  size={124}
                  spin={autoSpin}
                  fill="var(--m3-primary-container)"
                  color="var(--m3-on-primary-container)"
                >
                  <div className="flex flex-col items-center">
                    <M3Icon icon={Wand2} size="lg" />
                    <span
                      style={{ fontFamily: "var(--m3-font-mono)" }}
                      className="mt-1 text-[10px] font-semibold uppercase"
                    >
                      {activeShape}
                    </span>
                  </div>
                </M3ExpressiveShape>
              </button>
              <div className="text-center">
                <div className="text-xs font-semibold text-[var(--m3-on-surface)]">
                  {isZh ? shapeLabels[activeShape].zh : shapeLabels[activeShape].en}
                </div>
                <div
                  style={{ fontFamily: "var(--m3-font-mono)" }}
                  className="text-[11px] text-[var(--m3-on-surface-variant)]"
                >
                  {shapeLabels[activeShape].spec}
                </div>
              </div>
            </div>

            {/* 6 Shape Selector Grid */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {shapeOrder.map((kind, i) => {
                const selected = kind === activeShape;
                const fillVar =
                  i % 3 === 0
                    ? "var(--m3-primary-container)"
                    : i % 3 === 1
                      ? "var(--m3-secondary-container)"
                      : "var(--m3-tertiary-container)";
                const fgVar =
                  i % 3 === 0
                    ? "var(--m3-on-primary-container)"
                    : i % 3 === 1
                      ? "var(--m3-on-secondary-container)"
                      : "var(--m3-on-tertiary-container)";
                return (
                  <button
                    key={kind}
                    type="button"
                    onClick={() => setActiveShape(kind)}
                    style={{
                      backgroundColor: selected
                        ? "var(--m3-surface-container-lowest)"
                        : "var(--m3-surface-container)",
                      borderColor: selected ? "var(--m3-primary)" : "transparent",
                    }}
                    className="m3-state-layer flex flex-col items-center gap-2 rounded-[20px] border-2 p-3 text-center"
                  >
                    <M3ExpressiveShape shape={kind} size={46} fill={fillVar} color={fgVar}>
                      <span className="h-2 w-2 rounded-full bg-current opacity-65" />
                    </M3ExpressiveShape>
                    <div className="text-xs font-medium text-[var(--m3-on-surface)]">
                      {isZh ? shapeLabels[kind].zh : shapeLabels[kind].en}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================
         * 04. Material Symbols Rounded Iconography & Floating Toolbar
         * ================================================================ */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span
                style={{ fontFamily: "var(--m3-font-mono)", color: "var(--m3-primary)" }}
                className="text-[11px] font-medium uppercase tracking-wider"
              >
                {isZh
                  ? "04 · Material Symbols Rounded 1.75px 图标与悬浮胶囊工具栏"
                  : "04 · Material Symbols Rounded (1.75px) & Floating Toolbar"}
              </span>
              <h3
                style={{ fontFamily: "var(--m3-font-display)" }}
                className="mt-1 text-xl font-semibold tracking-[-0.015em]"
              >
                {isZh ? "圆润友好线宽 + 56×32 胶囊激活态" : "Rounded Optical Weight + Active Pill"}
              </h3>
            </div>
            <M3Button variant="tonal" size="sm" onClick={() => setVibrantBar((v) => !v)}>
              {vibrantBar
                ? isZh
                  ? "工具栏：鲜明 Primary 容器"
                  : "Toolbar: Vibrant"
                : isZh
                  ? "工具栏：标准 High 容器"
                  : "Toolbar: Standard"}
            </M3Button>
          </div>

          <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
            <div
              style={{ backgroundColor: "var(--m3-surface-container-low)" }}
              className="grid grid-cols-3 gap-2 rounded-[24px] p-4 sm:grid-cols-4"
            >
              {iconItems.map((item) => {
                const active = item.id === selectedIconId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedIconId(item.id)}
                    className="flex flex-col items-center gap-1.5 rounded-[16px] p-2 text-center transition-colors hover:bg-[var(--m3-state-hover)]"
                  >
                    <span
                      style={{
                        backgroundColor: active ? "var(--m3-secondary-container)" : "transparent",
                        color: active
                          ? "var(--m3-on-secondary-container)"
                          : "var(--m3-on-surface-variant)",
                      }}
                      className="m3-rail-pill flex h-8 w-14 items-center justify-center rounded-full"
                    >
                      <M3Icon icon={item.icon} size="md" strokeWidth={active ? 2.1 : 1.75} />
                    </span>
                    <span className="truncate text-[11px] font-medium text-[var(--m3-on-surface)]">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              style={{ backgroundColor: "var(--m3-surface-container-low)" }}
              className="flex flex-col justify-between gap-4 rounded-[24px] p-5"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <M3ExpressiveShape
                    shape="clover-4"
                    size={52}
                    fill="var(--m3-primary-container)"
                    color="var(--m3-on-primary-container)"
                  >
                    <M3Icon icon={activeIconMeta.icon} size="lg" />
                  </M3ExpressiveShape>
                  <div>
                    <div className="text-sm font-semibold">{activeIconMeta.label}</div>
                    <div
                      style={{ fontFamily: "var(--m3-font-mono)" }}
                      className="text-[11px] text-[var(--m3-on-surface-variant)]"
                    >
                      {activeIconMeta.role}
                    </div>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-[var(--m3-on-surface-variant)]">
                  {isZh
                    ? "M3 导航轨与工具栏用 56×32px 胶囊底色标示选中项，并将描边微调加粗至 2.1px 以模拟 Material Symbols FILL=1 权重。"
                    : "M3 Navigation Rails and toolbars mark active icons with a 56×32px secondary-container pill and slightly bolder stroke weight."}
                </p>
              </div>

              {/* Live Floating Toolbar Preview */}
              <div className="pt-1">
                <M3FloatingToolbar
                  vibrant={vibrantBar}
                  activeId={toolbarTab}
                  onSelect={setToolbarTab}
                  fabLabel="Compose"
                  onFabClick={() => setToolbarTab("edit")}
                  items={[
                    { id: "edit", label: isZh ? "编辑" : "Edit", icon: Edit3 },
                    { id: "media", label: isZh ? "图片" : "Media", icon: ImageIcon },
                    { id: "mic", label: isZh ? "语音" : "Voice", icon: Mic },
                    { id: "fav", label: isZh ? "收藏" : "Like", icon: Heart },
                  ]}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
         * 05. Spring Motion Physics Lab (Expressive vs Standard · Spatial vs Effects)
         * ================================================================ */}
        <section
          style={{ backgroundColor: "var(--m3-surface-container-low)" }}
          className="space-y-6 rounded-[28px] p-5 sm:p-7"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span
                style={{ fontFamily: "var(--m3-font-mono)", color: "var(--m3-primary)" }}
                className="text-[11px] font-medium uppercase tracking-wider"
              >
                {isZh
                  ? "05 · M3 Expressive 弹簧物理实验室（Spatial 空间 vs Effects 效果）"
                  : "05 · M3 Expressive Spring Physics Lab (Spatial vs Effects)"}
              </span>
              <h3
                style={{ fontFamily: "var(--m3-font-display)" }}
                className="mt-1 text-xl font-semibold tracking-[-0.015em]"
              >
                {isZh
                  ? "阻尼比决定性格：ζ=0.6 活泼回弹 · ζ=1.0 零过冲色彩"
                  : "Damping Defines Feel: ζ=0.6 Playful Bounce vs ζ=1.0 Zero-Bounce"}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <M3SegmentedButtons
                size="sm"
                value={slowMo ? "3x" : "1x"}
                onChange={(v) => setSlowMo(v === "3x")}
                options={[
                  { value: "1x", label: isZh ? "1× 实速" : "1× Real" },
                  { value: "3x", label: isZh ? "3× 慢放观察过冲" : "3× Slow-Mo" },
                ]}
              />
              <M3Button variant="filled" size="sm" onClick={replaySprings}>
                <M3Icon icon={Play} size="xs" />
                {isZh ? "重播弹簧" : "Replay"}
              </M3Button>
            </div>
          </div>

          <div
            style={{ backgroundColor: "var(--m3-surface-container-lowest)" }}
            className="space-y-4 rounded-[22px] p-4 sm:p-5"
          >
            {springTracks.map((track) => {
              const effMs = track.durationMs * speedMult;
              return (
                <div key={`${track.id}-${raceRunId}`} className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[var(--m3-on-surface)]">{track.name}</span>
                    <span
                      style={{ fontFamily: "var(--m3-font-mono)" }}
                      className="text-[11px] text-[var(--m3-on-surface-variant)]"
                    >
                      {effMs}ms · {track.spec}
                    </span>
                  </div>

                  <div
                    style={{ backgroundColor: "var(--m3-surface-container-high)" }}
                    className="h-9 rounded-full px-2 py-1.5"
                  >
                    <div
                      style={{ containerType: "inline-size" }}
                      className="relative flex h-full w-full items-center"
                    >
                      {/* Target settlement line at 82% so overshoot beyond target is clearly visible! */}
                      <span
                        aria-hidden="true"
                        style={{
                          left: "82%",
                          backgroundColor: "var(--m3-outline)",
                        }}
                        className="pointer-events-none absolute top-0 bottom-0 w-px opacity-50"
                      />
                      <span
                        style={{
                          backgroundColor: track.color,
                          transform: raceActive
                            ? "translateX(calc(82cqi - 20px))"
                            : "translateX(0px)",
                          transition: raceActive ? `transform ${effMs}ms ${track.easing}` : "none",
                        }}
                        className="block h-5 w-5 rounded-full"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Corner-Morph Sandbox */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[22px] bg-[var(--m3-surface-container-high)] p-4">
            <div className="min-w-0 space-y-0.5">
              <div className="text-xs font-semibold text-[var(--m3-on-surface)]">
                {isZh
                  ? "交互验证：Expressive 胶囊 ↔ 圆角矩形瞬态形变"
                  : "Interactive Check: Pill ↔ Squircle Morph"}
              </div>
              <div className="text-[11px] text-[var(--m3-on-surface-variant)]">
                {isZh
                  ? "点击切换选中态，观察圆角从 9999px 弹性收缩至 14px 并带轻微回弹。"
                  : "Toggle selection to feel corner radius spring-morph from 9999px to 14px."}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMorphPressed((v) => !v)}
              style={{
                backgroundColor: morphPressed
                  ? "var(--m3-primary)"
                  : "var(--m3-secondary-container)",
                color: morphPressed ? "var(--m3-on-primary)" : "var(--m3-on-secondary-container)",
                borderRadius: morphPressed ? "14px" : "9999px",
                transition: `border-radius ${350 * speedMult}ms var(--m3-spring-expressive-fast), transform ${350 * speedMult}ms var(--m3-spring-expressive-fast), background-color 150ms var(--m3-spring-effects-fast)`,
              }}
              className="m3-focus inline-flex h-11 items-center gap-2 px-5 text-sm font-medium active:scale-95"
            >
              <M3Icon icon={morphPressed ? Star : Archive} size="sm" />
              <span>
                {morphPressed
                  ? isZh
                    ? "已选中 · 14px 圆角"
                    : "Selected · 14px"
                  : isZh
                    ? "默认态 · 9999px 胶囊"
                    : "Resting · Pill"}
              </span>
            </button>
          </div>
        </section>

        {/* ================================================================
         * 06. Boundary States: Loading, Form Validation & Focus Ring
         * ================================================================ */}
        <section
          style={{ backgroundColor: "var(--m3-surface-container-low)" }}
          className="space-y-5 rounded-[28px] p-5 sm:p-7"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span
                style={{ fontFamily: "var(--m3-font-mono)", color: "var(--m3-primary)" }}
                className="text-[11px] font-medium uppercase tracking-wider"
              >
                {isZh
                  ? "06 · 核心边界态（加载态 / 表单错误校验 / 焦点环）"
                  : "06 · Boundary States (Loading, Error Validation & Focus Ring)"}
              </span>
              <h3
                style={{ fontFamily: "var(--m3-font-display)" }}
                className="mt-1 text-xl font-semibold tracking-[-0.015em]"
              >
                {isZh ? "可访问反馈与加载骨架" : "Accessible Validation & Loading Surfaces"}
              </h3>
            </div>
            <M3Button variant="tonal" size="sm" onClick={() => setDemoLoading((v) => !v)}>
              {demoLoading
                ? isZh
                  ? "切换为就绪态"
                  : "Switch to Idle"
                : isZh
                  ? "模拟加载中"
                  : "Simulate Loading"}
            </M3Button>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div
              style={{ backgroundColor: "var(--m3-surface-container-lowest)" }}
              className="space-y-4 rounded-[22px] p-5"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <M3Button variant="filled" loading={demoLoading}>
                  {demoLoading
                    ? isZh
                      ? "正在同步…"
                      : "Syncing..."
                    : isZh
                      ? "同步主题"
                      : "Sync Theme"}
                </M3Button>
                <M3Button variant="outlined" disabled>
                  {isZh ? "已禁用" : "Disabled"}
                </M3Button>
                <span
                  style={{ color: "var(--m3-primary)" }}
                  className="inline-flex items-center gap-1.5 text-xs font-medium"
                >
                  <M3Spinner size={15} />
                  <span>{isZh ? "M3Spinner" : "M3Spinner"}</span>
                </span>
              </div>

              <div className="space-y-2.5 pt-1">
                <M3Skeleton className="h-4 w-2/3" />
                <M3Skeleton className="h-3 w-full" />
                <M3Skeleton className="h-3 w-5/6" />
              </div>
            </div>

            <div
              style={{ backgroundColor: "var(--m3-surface-container-lowest)" }}
              className="space-y-3 rounded-[22px] p-5"
            >
              <M3TextField
                label={isZh ? "账户邮箱（实时错误校验）" : "Account email (live validation)"}
                value={demoEmail}
                onChange={(e) => setDemoEmail(e.target.value)}
                error={demoEmailError}
                helperText={
                  !demoEmailError ? (isZh ? "邮箱格式通过校验" : "Valid email format") : undefined
                }
              />
              <div className="flex flex-wrap gap-2">
                <M3Button
                  variant="outlined"
                  size="sm"
                  onClick={() => setDemoEmail("invalid-email")}
                >
                  {isZh ? "填入错误示例" : "Trigger error"}
                </M3Button>
                <M3Button
                  variant="tonal"
                  size="sm"
                  onClick={() => setDemoEmail("alex@prism.studio")}
                >
                  {isZh ? "填入有效邮箱" : "Fill valid"}
                </M3Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Material3PrimitivesDemo;
