import {
  AlertCircle,
  Bookmark,
  Check,
  Compass,
  FolderPlus,
  Heart,
  Layers,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Tag,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room PinBoard Loom woven-grid bookmark mark (zero Pinterest trademarks or P-logos).
 */
export function PinBoardLoomMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="16" fill="var(--pnt-red)" />
      <rect x="8" y="8" width="6.5" height="9.5" rx="2.5" fill="var(--pnt-ink-on-red)" />
      <rect
        x="17.5"
        y="8"
        width="6.5"
        height="6"
        rx="2.5"
        fill="var(--pnt-ink-on-red)"
        fillOpacity="0.82"
      />
      <rect
        x="8"
        y="19.5"
        width="6.5"
        height="4.5"
        rx="2.2"
        fill="var(--pnt-ink-on-red)"
        fillOpacity="0.82"
      />
      <rect x="17.5" y="16" width="6.5" height="8" rx="2.5" fill="var(--pnt-ink-on-red)" />
    </svg>
  );
}

export type PntIconSize = "xs" | "sm" | "md" | "lg";

const PNT_ICON_SPECS: Record<PntIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 2 },
  sm: { px: 16, stroke: 2 },
  md: { px: 18, stroke: 2 },
  lg: { px: 22, stroke: 1.85 },
};

export function PntIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: PntIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = PNT_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function PntSpinner({ size = 15 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className="pnt-spinner shrink-0"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2.2" />
      <path d="M14 8a6 6 0 0 0-6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function PntSkeleton({
  className = "h-4 w-full",
  rounded = "var(--pnt-radius-md)",
}: {
  className?: string;
  rounded?: string;
}) {
  return (
    <div
      style={{ borderRadius: rounded }}
      className={`pnt-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type PntButtonVariant = "red" | "dark" | "gray" | "outline" | "ghost" | "danger";
export type PntButtonSize = "sm" | "md" | "lg";

export interface PntButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: PntButtonVariant;
  size?: PntButtonSize;
  loading?: boolean;
}

export function PntButton({
  variant = "red",
  size = "md",
  loading = false,
  disabled,
  className = "",
  style,
  children,
  type = "button",
  ...rest
}: PntButtonProps) {
  const isDisabled = Boolean(disabled || loading);
  const sizeClass =
    size === "sm"
      ? "h-8 px-3.5 text-xs gap-1.5"
      : size === "lg"
        ? "h-12 px-6 text-[15px] gap-2"
        : "h-10 px-4 text-sm gap-1.5";

  const variantStyle: React.CSSProperties =
    variant === "red"
      ? {
          backgroundColor: "var(--pnt-red)",
          color: "var(--pnt-ink-on-red)",
          border: "1px solid transparent",
        }
      : variant === "dark"
        ? {
            backgroundColor: "var(--pnt-dark-pill)",
            color: "var(--pnt-ink-on-dark-pill)",
            border: "1px solid transparent",
          }
        : variant === "gray"
          ? {
              backgroundColor: "var(--pnt-bg-pill)",
              color: "var(--pnt-ink)",
              border: "1px solid transparent",
            }
          : variant === "outline"
            ? {
                backgroundColor: "transparent",
                color: "var(--pnt-ink)",
                border: "1.5px solid var(--pnt-border-strong)",
              }
            : variant === "danger"
              ? {
                  backgroundColor: "var(--pnt-danger-soft)",
                  color: "var(--pnt-danger-ink)",
                  border: "1px solid var(--pnt-border-danger)",
                }
              : {
                  backgroundColor: "transparent",
                  color: "var(--pnt-ink-secondary)",
                  border: "1px solid transparent",
                };

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        borderRadius: "var(--pnt-radius-pill)",
        fontFamily: "var(--pnt-font-sans)",
        ...variantStyle,
        ...style,
      }}
      className={`pnt-pill-motion pnt-focus-ring inline-flex items-center justify-center font-semibold whitespace-nowrap select-none ${sizeClass} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer hover:brightness-95"
      } ${className}`}
      {...rest}
    >
      {loading ? <PntSpinner size={14} /> : null}
      {children}
    </button>
  );
}

export function PntPillTab({
  active = false,
  children,
  onClick,
  className = "",
}: {
  active?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      style={{
        borderRadius: "var(--pnt-radius-pill)",
        backgroundColor: active ? "var(--pnt-dark-pill)" : "var(--pnt-bg-pill)",
        color: active ? "var(--pnt-ink-on-dark-pill)" : "var(--pnt-ink)",
        fontFamily: "var(--pnt-font-sans)",
      }}
      className={`pnt-pill-motion pnt-focus-ring inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 px-4 text-xs font-semibold whitespace-nowrap select-none hover:brightness-95 ${className}`}
    >
      {children}
    </button>
  );
}

export type PntBadgeTone = "neutral" | "red" | "positive" | "warning" | "info";

export function PntBadge({
  tone = "neutral",
  children,
  className = "",
}: {
  tone?: PntBadgeTone;
  children: React.ReactNode;
  className?: string;
}) {
  const toneStyle: React.CSSProperties =
    tone === "red"
      ? { backgroundColor: "var(--pnt-red-soft)", color: "var(--pnt-red-text)" }
      : tone === "positive"
        ? { backgroundColor: "var(--pnt-positive-soft)", color: "var(--pnt-positive-ink)" }
        : tone === "warning"
          ? { backgroundColor: "var(--pnt-warning-soft)", color: "var(--pnt-warning-ink)" }
          : tone === "info"
            ? { backgroundColor: "var(--pnt-info-soft)", color: "var(--pnt-info-ink)" }
            : { backgroundColor: "var(--pnt-bg-pill)", color: "var(--pnt-ink-secondary)" };

  return (
    <span
      style={{ borderRadius: "var(--pnt-radius-pill)", ...toneStyle }}
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-[11px] font-semibold ${className}`}
    >
      {children}
    </span>
  );
}

export function PntCard({
  elevated = false,
  className = "",
  style,
  children,
}: {
  elevated?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: elevated ? "var(--pnt-bg-elevated)" : "var(--pnt-bg-card)",
        border: "1px solid var(--pnt-border)",
        borderRadius: elevated ? "var(--pnt-radius-xl)" : "var(--pnt-radius-lg)",
        boxShadow: elevated ? "var(--pnt-shadow-popover)" : "var(--pnt-shadow-card)",
        ...style,
      }}
      className={`min-w-0 ${className}`}
    >
      {children}
    </div>
  );
}

export interface PntTextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  helper?: string;
  error?: string | null;
  leadingIcon?: React.ReactNode;
}

export function PntTextField({
  label,
  helper,
  error,
  leadingIcon,
  id,
  disabled,
  className = "",
  ...rest
}: PntTextFieldProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errId = `${inputId}-err`;

  return (
    <div className={`min-w-0 space-y-1.5 ${className}`}>
      <label
        htmlFor={inputId}
        style={{ color: "var(--pnt-ink)" }}
        className="block text-xs font-semibold"
      >
        {label}
      </label>
      <div
        style={{
          backgroundColor: disabled ? "var(--pnt-bg-subtle)" : "var(--pnt-bg-card)",
          border: "1.5px solid var(--pnt-border-strong)",
          borderRadius: "var(--pnt-radius-md)",
        }}
        className={`pnt-input-ring flex items-center gap-2 px-3.5 py-2.5 ${
          error ? "pnt-input-error" : ""
        } ${disabled ? "opacity-55" : ""}`}
      >
        {leadingIcon ? (
          <span style={{ color: "var(--pnt-ink-muted)" }} className="shrink-0">
            {leadingIcon}
          </span>
        ) : null}
        <input
          id={inputId}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errId : undefined}
          style={{
            color: "var(--pnt-ink)",
            fontFamily: "var(--pnt-font-sans)",
          }}
          className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:opacity-60 disabled:cursor-not-allowed"
          {...rest}
        />
      </div>
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--pnt-danger-ink)" }}
          className="flex items-center gap-1.5 text-xs font-medium"
        >
          <PntIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : helper ? (
        <p style={{ color: "var(--pnt-ink-muted)" }} className="text-xs">
          {helper}
        </p>
      ) : null}
    </div>
  );
}

export function PntSwitch({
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
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0 space-y-0.5">
        <div style={{ color: "var(--pnt-ink)" }} className="text-sm font-semibold">
          {label}
        </div>
        {description ? (
          <p style={{ color: "var(--pnt-ink-secondary)" }} className="text-xs leading-relaxed">
            {description}
          </p>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--pnt-dark-pill)" : "var(--pnt-bg-pill-hover)",
          borderRadius: "var(--pnt-radius-pill)",
        }}
        className={`pnt-pill-motion pnt-focus-ring relative inline-flex h-7 w-12 shrink-0 items-center p-0.5 ${
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        }`}
      >
        <span
          style={{
            backgroundColor: checked ? "var(--pnt-ink-on-dark-pill)" : "var(--pnt-bg-card)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
            transition: "transform var(--pnt-dur-tap) var(--pnt-ease-tap)",
          }}
          className="block h-6 w-6 rounded-full shadow-sm"
        />
      </button>
    </div>
  );
}

/* ==========================================================================
 * Pure-SVG Clean-Room Visual Art Plates for Masonry Pins & Board Collages
 * ========================================================================== */

export type PntArtTheme =
  | "terracotta-vessel"
  | "concrete-arch"
  | "botanical-press"
  | "amber-lamp"
  | "indigo-loom"
  | "courtyard-sun"
  | "poster-grid"
  | "matcha-ritual";

export interface PntPinRecord {
  id: string;
  theme: PntArtTheme;
  category: "ceramics" | "interior" | "botanical" | "editorial" | "textiles";
  aspect: "tall" | "portrait" | "square" | "wide";
  title: { zh: string; en: string };
  creator: string;
  board: string;
  saves: number;
  swatches: string[];
  tags: { zh: string[]; en: string[] };
}

export const PNT_SAMPLE_PINS: PntPinRecord[] = [
  {
    id: "pin-terracotta",
    theme: "terracotta-vessel",
    category: "ceramics",
    aspect: "tall",
    title: { zh: "赤陶双耳花器与午后暖光", en: "Terracotta Amphora in Afternoon Light" },
    creator: "@kiln_harbor",
    board: "Warm Ceramics",
    saves: 1420,
    swatches: ["#C85A32", "#F4EBE1", "#E5D3C0", "#9C3F1F"],
    tags: {
      zh: ["手工陶艺", "赤陶釉色", "侘寂桌面"],
      en: ["Wheel-thrown", "Terracotta", "Wabi-sabi"],
    },
  },
  {
    id: "pin-arch",
    theme: "concrete-arch",
    category: "interior",
    aspect: "portrait",
    title: { zh: "极简清水混凝土拱门光影走廊", en: "Brutalist Concrete Arch Corridor" },
    creator: "@atelier_kuro",
    board: "Quiet Architecture",
    saves: 985,
    swatches: ["#D9D6CE", "#475569", "#1E293B", "#F8FAFC"],
    tags: { zh: ["拱形建筑", "自然采光", "极简空间"], en: ["Archway", "Daylight", "Minimalist"] },
  },
  {
    id: "pin-botanical",
    theme: "botanical-press",
    category: "botanical",
    aspect: "square",
    title: { zh: "复古植物标本版画：尤加利与蕨叶", en: "Pressed Herbarium Study: Fern & Moss" },
    creator: "@flora_folio",
    board: "Botanical Print",
    saves: 2140,
    swatches: ["#DDECE4", "#235347", "#40916C", "#95D5B2"],
    tags: {
      zh: ["植物标本", "丝网版画", "森系配色"],
      en: ["Herbarium", "Screenprint", "Botanical"],
    },
  },
  {
    id: "pin-lamp",
    theme: "amber-lamp",
    category: "interior",
    aspect: "tall",
    title: { zh: "中古琥珀玻璃蘑菇台灯", en: "Mid-Century Amber Glass Dome Lamp" },
    creator: "@nordic_glow",
    board: "Warm Lighting",
    saves: 1760,
    swatches: ["#1F2421", "#E07A22", "#F4B942", "#F9E7C4"],
    tags: {
      zh: ["中古灯具", "氛围暖光", "书房一角"],
      en: ["Mid-century", "Warm Glow", "Glass Lamp"],
    },
  },
  {
    id: "pin-indigo",
    theme: "indigo-loom",
    category: "textiles",
    aspect: "portrait",
    title: { zh: "蓝染经纬织布几何纹样", en: "Indigo Warp & Weft Textile Study" },
    creator: "@loom_craft",
    board: "Tactile Fabrics",
    saves: 830,
    swatches: ["#1D3557", "#457B9D", "#A8DADC", "#F1FAEE"],
    tags: { zh: ["植物蓝染", "几何织物", "手作肌理"], en: ["Indigo Dye", "Woven Grid", "Tactile"] },
  },
  {
    id: "pin-courtyard",
    theme: "courtyard-sun",
    category: "interior",
    aspect: "wide",
    title: { zh: "地中海石灰墙与阶梯斜阳", en: "Sunlit Plaster Courtyard Steps" },
    creator: "@sol_arch",
    board: "Quiet Architecture",
    saves: 1310,
    swatches: ["#FAF0E6", "#E09F7D", "#3B6E8C", "#2A4054"],
    tags: { zh: ["庭院阶梯", "暖调墙面", "地中海"], en: ["Courtyard", "Plaster", "Sun Shadow"] },
  },
  {
    id: "pin-poster",
    theme: "poster-grid",
    category: "editorial",
    aspect: "tall",
    title: { zh: "瑞士网格展览海报：声波与圆", en: "Swiss Grid Exhibition Poster Study" },
    creator: "@type_bau",
    board: "Editorial Print",
    saves: 2680,
    swatches: ["#F5F2EB", "#E60023", "#111111", "#D4CEC3"],
    tags: {
      zh: ["网格排版", "平面海报", "朱红点缀"],
      en: ["Swiss Grid", "Poster Art", "Vermilion"],
    },
  },
  {
    id: "pin-matcha",
    theme: "matcha-ritual",
    category: "ceramics",
    aspect: "square",
    title: { zh: "粗陶抹茶碗与竹制茶筅", en: "Stoneware Matcha Bowl & Bamboo Whisk" },
    creator: "@tea_stillness",
    board: "Warm Ceramics",
    saves: 1590,
    swatches: ["#EAE5DA", "#4A6B46", "#8BA888", "#3A322C"],
    tags: { zh: ["茶器美学", "粗陶质感", "抹茶绿"], en: ["Stoneware", "Tea Ritual", "Matcha"] },
  },
];

export function PntArtPlate({
  theme,
  aspect = "portrait",
  className = "",
}: {
  theme: PntArtTheme;
  aspect?: "tall" | "portrait" | "square" | "wide";
  className?: string;
}) {
  const heightClass =
    aspect === "tall"
      ? "aspect-[3/4.3]"
      : aspect === "portrait"
        ? "aspect-[3/3.6]"
        : aspect === "wide"
          ? "aspect-[4/3]"
          : "aspect-square";

  return (
    <div className={`relative w-full overflow-hidden ${heightClass} ${className}`}>
      {theme === "terracotta-vessel" ? (
        <svg
          viewBox="0 0 300 420"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <rect width="300" height="420" fill="#F4EBE1" />
          <circle cx="222" cy="96" r="58" fill="#F3C6A5" />
          <path d="M0 305 H300 V420 H0 Z" fill="#E5D3C0" />
          <ellipse cx="150" cy="348" rx="76" ry="14" fill="#CFAF94" />
          <path
            d="M106 168 C82 178 78 214 102 228"
            stroke="#B44D27"
            strokeWidth="12"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M194 168 C218 178 222 214 198 228"
            stroke="#B44D27"
            strokeWidth="12"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M114 134 C114 118 186 118 186 134 L178 170 C212 206 218 294 184 342 H116 C82 294 88 206 122 170 Z"
            fill="#C85A32"
          />
          <ellipse cx="150" cy="134" rx="36" ry="9" fill="#8E3516" />
          <path
            d="M112 248 Q150 226 188 248"
            stroke="#F4EBE1"
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M120 272 Q150 256 180 272"
            stroke="#F3C6A5"
            strokeWidth="3.5"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      ) : theme === "concrete-arch" ? (
        <svg
          viewBox="0 0 300 360"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <rect width="300" height="360" fill="#DFDCD4" />
          <rect x="0" y="290" width="300" height="70" fill="#C7C2B8" />
          <path d="M46 360 V142 A104 104 0 0 1 254 142 V360 Z" fill="#475569" />
          <path d="M84 360 V156 A66 66 0 0 1 216 156 V360 Z" fill="#1E293B" />
          <path d="M120 360 V172 A30 30 0 0 1 180 172 V360 Z" fill="#F8FAFC" />
          <polygon points="120,290 180,290 245,360 88,360" fill="#E8E4DA" fillOpacity="0.85" />
          <circle cx="150" cy="148" r="14" fill="#F4B942" />
        </svg>
      ) : theme === "botanical-press" ? (
        <svg
          viewBox="0 0 300 300"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <rect width="300" height="300" fill="#DDECE4" />
          <rect
            x="20"
            y="20"
            width="260"
            height="260"
            rx="12"
            fill="none"
            stroke="#235347"
            strokeWidth="2"
            strokeOpacity="0.25"
          />
          <circle cx="96" cy="112" r="56" fill="#B7E4C7" />
          <path
            d="M82 260 C112 192 150 132 216 58"
            stroke="#1B4332"
            strokeWidth="4.5"
            fill="none"
            strokeLinecap="round"
          />
          <path d="M126 186 C86 172 68 134 86 112 C116 122 132 152 126 186 Z" fill="#2D6A4F" />
          <path d="M154 146 C188 156 226 144 236 116 C202 104 170 116 154 146 Z" fill="#40916C" />
          <path d="M180 104 C150 86 146 54 166 40 C190 54 196 80 180 104 Z" fill="#235347" />
          <path d="M108 218 C148 228 186 218 198 194 C162 180 126 190 108 218 Z" fill="#52B788" />
          <circle cx="218" cy="218" r="18" fill="#1B4332" />
        </svg>
      ) : theme === "amber-lamp" ? (
        <svg
          viewBox="0 0 300 420"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <rect width="300" height="420" fill="#1F2421" />
          <circle cx="150" cy="190" r="118" fill="#E07A22" fillOpacity="0.22" />
          <circle cx="150" cy="184" r="78" fill="#F4B942" fillOpacity="0.26" />
          <rect x="0" y="330" width="300" height="90" fill="#2E332E" />
          <path d="M62 214 C62 128 238 128 238 214 Z" fill="#E07A22" />
          <ellipse cx="150" cy="214" rx="88" ry="14" fill="#F9E7C4" />
          <path d="M126 218 H174 L184 338 H116 Z" fill="#D99B4E" />
          <ellipse cx="150" cy="338" rx="44" ry="8" fill="#B57932" />
          <circle cx="118" cy="176" r="18" fill="#F9E7C4" fillOpacity="0.45" />
        </svg>
      ) : theme === "indigo-loom" ? (
        <svg
          viewBox="0 0 300 360"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <rect width="300" height="360" fill="#1D3557" />
          <rect x="28" y="32" width="244" height="296" rx="14" fill="#24426B" />
          <g stroke="#A8DADC" strokeWidth="3" strokeOpacity="0.5">
            <line x1="68" y1="32" x2="68" y2="328" />
            <line x1="122" y1="32" x2="122" y2="328" />
            <line x1="176" y1="32" x2="176" y2="328" />
            <line x1="230" y1="32" x2="230" y2="328" />
          </g>
          <rect x="44" y="64" width="212" height="34" rx="6" fill="#F1FAEE" fillOpacity="0.9" />
          <rect x="44" y="128" width="212" height="22" rx="6" fill="#457B9D" />
          <rect x="44" y="178" width="212" height="44" rx="8" fill="#A8DADC" />
          <circle cx="150" cy="200" r="14" fill="#1D3557" />
          <rect x="44" y="252" width="212" height="34" rx="6" fill="#F1FAEE" fillOpacity="0.78" />
        </svg>
      ) : theme === "courtyard-sun" ? (
        <svg
          viewBox="0 0 360 270"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <rect width="360" height="270" fill="#3B6E8C" />
          <circle cx="290" cy="64" r="28" fill="#F9E7C4" />
          <polygon points="0,78 214,78 214,270 0,270" fill="#FAF0E6" />
          <polygon points="214,78 360,126 360,270 214,270" fill="#E09F7D" />
          <rect x="44" y="136" width="54" height="72" rx="27" fill="#2A4054" />
          <polygon points="0,206 144,206 144,238 0,238" fill="#E9D8C8" />
          <polygon points="0,238 188,238 188,270 0,270" fill="#D4B89E" />
          <polygon points="188,206 276,270 188,270" fill="#2A4054" fillOpacity="0.35" />
        </svg>
      ) : theme === "poster-grid" ? (
        <svg
          viewBox="0 0 300 420"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <rect width="300" height="420" fill="#F5F2EB" />
          <line x1="30" y1="74" x2="270" y2="74" stroke="#111111" strokeWidth="2.5" />
          <line x1="30" y1="348" x2="270" y2="348" stroke="#111111" strokeWidth="2" />
          <circle cx="150" cy="212" r="92" fill="#E60023" />
          <circle cx="150" cy="212" r="56" fill="#F5F2EB" />
          <circle cx="150" cy="212" r="28" fill="#111111" />
          <rect x="30" y="34" width="84" height="22" rx="11" fill="#111111" />
          <rect x="196" y="34" width="74" height="22" rx="11" fill="#D4CEC3" />
          <rect x="30" y="366" width="144" height="16" rx="4" fill="#111111" />
          <rect x="220" y="366" width="50" height="16" rx="4" fill="#E60023" />
        </svg>
      ) : (
        <svg
          viewBox="0 0 300 300"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <rect width="300" height="300" fill="#EAE5DA" />
          <rect x="28" y="198" width="244" height="72" rx="14" fill="#D7CFC0" />
          <circle cx="150" cy="144" r="78" fill="#3A322C" />
          <circle cx="150" cy="144" r="64" fill="#4A6B46" />
          <circle cx="144" cy="138" r="46" fill="#6F9469" fillOpacity="0.65" />
          <circle cx="128" cy="124" r="10" fill="#B5D1AF" fillOpacity="0.7" />
          <circle cx="164" cy="158" r="6" fill="#B5D1AF" fillOpacity="0.6" />
          <rect
            x="218"
            y="54"
            width="16"
            height="132"
            rx="8"
            fill="#C9A875"
            transform="rotate(14 226 120)"
          />
        </svg>
      )}
    </div>
  );
}

/* ==========================================================================
 * Default Export: Bilingual Primitives Lab (7-State Boundaries + Motion Lab)
 * ========================================================================== */

export default function PinterestGestaltPrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeTab, setActiveTab] = React.useState<"all" | "saved" | "boards">("all");
  const [savingDemo, setSavingDemo] = React.useState(false);
  const [savedDemo, setSavedDemo] = React.useState(false);
  const [secretBoard, setSecretBoard] = React.useState(true);
  const [boardTitle, setBoardTitle] = React.useState("Kyoto Kilns");
  const [boardError, setBoardError] = React.useState<string | null>(null);
  const [popKey, setPopKey] = React.useState(0);

  const handleToggleSave = () => {
    if (savedDemo) {
      setSavedDemo(false);
      return;
    }
    setSavingDemo(true);
    window.setTimeout(() => {
      setSavingDemo(false);
      setSavedDemo(true);
      setPopKey((k) => k + 1);
    }, 450);
  };

  const handleValidateTitle = (val: string) => {
    setBoardTitle(val);
    if (val.trim().length < 3) {
      setBoardError(
        isZh
          ? "画板名称至少需要 3 个字符，便于检索与整理。"
          : "Board name must be at least 3 characters for clean search."
      );
    } else {
      setBoardError(null);
    }
  };

  const swatches = [
    { token: "--pnt-red", name: "Gestalt Red", hex: "#E60023" },
    { token: "--pnt-bg-pill", name: isZh ? "胶囊浅灰" : "Pill Gray", hex: "#F1F1F1 / #2B2B2B" },
    { token: "--pnt-dark-pill", name: isZh ? "选中炭黑" : "Active Pill", hex: "#111111 / #F5F5F5" },
    {
      token: "--pnt-border-focus",
      name: isZh ? "焦点蓝环" : "Focus Ring",
      hex: "#0074E8 / #68B0FF",
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--pnt-bg-canvas)",
        color: "var(--pnt-ink)",
        fontFamily: "var(--pnt-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden px-4 py-8 sm:px-8"
    >
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <PinBoardLoomMark className="h-9 w-9" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1
                  style={{ fontFamily: "var(--pnt-font-display)" }}
                  className="text-xl font-extrabold tracking-tight sm:text-2xl"
                >
                  {isZh ? "Pinterest Gestalt 原语实验室" : "Pinterest Gestalt Primitives Lab"}
                </h1>
                <PntBadge tone="red">TN-BRAND-095</PntBadge>
              </div>
              <p style={{ color: "var(--pnt-ink-secondary)" }} className="text-xs sm:text-sm">
                {isZh
                  ? "纯白退让式画布 · #E60023 全胶囊收藏 · 16px–24px 大圆角瀑布流卡片"
                  : "Quiet gallery canvas · #E60023 full-pill Save · 16px–24px rounded masonry cards"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <PntPillTab active={activeTab === "all"} onClick={() => setActiveTab("all")}>
              <PntIcon icon={Compass} size="xs" />
              {isZh ? "发现" : "Explore"}
            </PntPillTab>
            <PntPillTab active={activeTab === "saved"} onClick={() => setActiveTab("saved")}>
              <PntIcon icon={Bookmark} size="xs" />
              {isZh ? "已收藏" : "Saved"}
            </PntPillTab>
            <PntPillTab active={activeTab === "boards"} onClick={() => setActiveTab("boards")}>
              <PntIcon icon={Layers} size="xs" />
              {isZh ? "画板" : "Boards"}
            </PntPillTab>
          </div>
        </div>

        {/* Swatch Row */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {swatches.map((s) => (
            <PntCard key={s.token} className="p-3.5">
              <div
                style={{
                  backgroundColor: `var(${s.token})`,
                  borderRadius: "var(--pnt-radius-sm)",
                  border: "1px solid var(--pnt-border)",
                }}
                className="mb-2.5 h-12 w-full"
              />
              <div className="text-xs font-bold">{s.name}</div>
              <div
                style={{ color: "var(--pnt-ink-muted)", fontFamily: "var(--pnt-font-mono)" }}
                className="mt-0.5 text-[11px]"
              >
                {s.hex}
              </div>
            </PntCard>
          ))}
        </div>

        {/* Interactive 7-State Buttons & Save Choreography */}
        <div className="grid gap-5 md:grid-cols-2">
          <PntCard className="space-y-4 p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 style={{ fontFamily: "var(--pnt-font-display)" }} className="text-base font-bold">
                {isZh ? "全胶囊动作与七态边界" : "Full-Pill Actions & 7-State Matrix"}
              </h2>
              <PntBadge tone="positive">9999px</PntBadge>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <PntButton
                key={popKey}
                variant={savedDemo ? "dark" : "red"}
                loading={savingDemo}
                onClick={handleToggleSave}
                className={savedDemo ? "pnt-save-pop" : ""}
              >
                {savedDemo ? <PntIcon icon={Check} size="xs" /> : null}
                {savingDemo
                  ? isZh
                    ? "保存中…"
                    : "Saving…"
                  : savedDemo
                    ? isZh
                      ? "已保存到陶艺"
                      : "Saved"
                    : isZh
                      ? "保存灵感"
                      : "Save"}
              </PntButton>
              <PntButton variant="gray">
                <PntIcon icon={FolderPlus} size="xs" />
                {isZh ? "新建画板" : "New Board"}
              </PntButton>
              <PntButton variant="outline">{isZh ? "分享链接" : "Share"}</PntButton>
              <PntButton variant="danger" size="sm">
                {isZh ? "移出画板" : "Remove"}
              </PntButton>
              <PntButton variant="red" disabled>
                {isZh ? "已禁用态" : "Disabled"}
              </PntButton>
              <PntButton variant="gray" loading>
                {isZh ? "加载中" : "Loading"}
              </PntButton>
            </div>

            <div
              style={{
                backgroundColor: "var(--pnt-bg-subtle)",
                borderRadius: "var(--pnt-radius-md)",
              }}
              className="space-y-2.5 p-3.5"
            >
              <div className="flex items-center justify-between text-xs font-semibold">
                <span>{isZh ? "骨架屏加载态 (PntSkeleton)" : "Loading Skeletons"}</span>
                <PntButton
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setSavedDemo(false);
                    setPopKey((k) => k + 1);
                  }}
                >
                  <PntIcon icon={RotateCcw} size="xs" />
                  {isZh ? "重置动效" : "Replay"}
                </PntButton>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                <PntSkeleton className="h-16 w-full" />
                <PntSkeleton className="h-16 w-full" />
                <PntSkeleton className="h-16 w-full" />
              </div>
            </div>
          </PntCard>

          {/* Form Validation + Switch */}
          <PntCard className="space-y-4 p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 style={{ fontFamily: "var(--pnt-font-display)" }} className="text-base font-bold">
                {isZh ? "表单校验与私密开关" : "Field Validation & Switches"}
              </h2>
              <PntBadge tone="info">aria-invalid</PntBadge>
            </div>

            <PntTextField
              label={isZh ? "画板名称（尝试清空触发校验）" : "Board Title (clear to trigger alert)"}
              value={boardTitle}
              onChange={(e) => handleValidateTitle(e.target.value)}
              error={boardError}
              helper={
                isZh
                  ? "建议使用 3–24 个字的主题命名。"
                  : "Use 3–24 characters for crisp collage labels."
              }
              leadingIcon={<PntIcon icon={Search} size="sm" />}
            />

            <PntTextField
              label={
                isZh ? "受保护的协作者链接（禁用态）" : "Protected Collaborator Link (disabled)"
              }
              value="pinboardloom.studio/b/kyoto-kilns"
              disabled
              readOnly
            />

            <PntSwitch
              checked={secretBoard}
              onChange={setSecretBoard}
              label={isZh ? "设为私密灵感板" : "Keep this board secret"}
              description={
                isZh
                  ? "仅你与受邀协作者可见，不会出现在首页推荐瀑布流中。"
                  : "Visible only to you and invited collaborators."
              }
            />
          </PntCard>
        </div>

        {/* Pure-SVG Art Plates Preview */}
        <PntCard className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 style={{ fontFamily: "var(--pnt-font-display)" }} className="text-base font-bold">
                {isZh
                  ? "纯 SVG 艺术画板标本（16px–24px 圆角）"
                  : "Clean-Room SVG Art Plates (16px–24px Radii)"}
              </h2>
              <p style={{ color: "var(--pnt-ink-secondary)" }} className="text-xs">
                {isZh
                  ? "零外部图片依赖，保留不同纵横比以呈现真实的瀑布流节奏。"
                  : "Zero external image dependencies, rendered across organic heights for authentic masonry cadence."}
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <PntBadge tone="neutral">
                <PntIcon icon={Tag} size="xs" />8 {isZh ? "套画板" : "Plates"}
              </PntBadge>
              <PntBadge tone="red">
                <PntIcon icon={Sparkles} size="xs" />
                {isZh ? "零 P 标" : "Clean-Room"}
              </PntBadge>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {PNT_SAMPLE_PINS.slice(0, 4).map((pin) => (
              <div key={pin.id} className="group space-y-1.5">
                <div
                  style={{ borderRadius: "var(--pnt-radius-md)" }}
                  className="relative overflow-hidden"
                >
                  <PntArtPlate theme={pin.theme} aspect="square" />
                  <div
                    style={{ backgroundColor: "var(--pnt-scrim)" }}
                    className="pnt-pin-overlay absolute inset-0 flex items-start justify-end p-2.5 opacity-0 group-hover:opacity-100"
                  >
                    <span
                      style={{
                        backgroundColor: "var(--pnt-red)",
                        color: "var(--pnt-ink-on-red)",
                        borderRadius: "var(--pnt-radius-pill)",
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold"
                    >
                      <PntIcon icon={Heart} size="xs" />
                      {isZh ? "保存" : "Save"}
                    </span>
                  </div>
                </div>
                <div className="truncate text-xs font-semibold">
                  {isZh ? pin.title.zh : pin.title.en}
                </div>
                <div className="flex items-center gap-1">
                  {pin.swatches.map((hex) => (
                    <span
                      key={hex}
                      style={{ backgroundColor: hex, border: "1px solid var(--pnt-border)" }}
                      className="h-3.5 w-3.5 rounded-full"
                      title={hex}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
            <span style={{ color: "var(--pnt-ink-muted)" }} className="flex items-center gap-1.5">
              <PntIcon icon={Play} size="xs" />
              {isZh
                ? "动效曲线：--pnt-ease-pop (cubic-bezier(0.22, 1, 0.36, 1)) · 120ms 轻弹按压"
                : "Motion curve: --pnt-ease-pop (cubic-bezier(0.22, 1, 0.36, 1)) · 120ms pill press"}
            </span>
            <span
              style={{ color: "var(--pnt-red-text)", fontFamily: "var(--pnt-font-mono)" }}
              className="pnt-tabular font-semibold"
            >
              {activeTab.toUpperCase()} · 16PX / 24PX / 9999PX
            </span>
          </div>
        </PntCard>
      </div>
    </div>
  );
}
