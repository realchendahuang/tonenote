import {
  AlertCircle,
  BookOpen,
  Check,
  CloudRain,
  Compass,
  Droplets,
  Eye,
  FileCode2,
  Flower2,
  FolderTree,
  Leaf,
  Mountain,
  RotateCcw,
  Sparkles,
  Sprout,
  Sun,
  Trees,
  Wind,
} from "lucide-react";
import * as React from "react";

export type EvfLocale = "zh" | "en";
export type EvfContrastTier = "hard" | "medium" | "soft";
export type EvfIconSize = "xs" | "sm" | "md" | "lg";
export type EvfBadgeTone =
  | "sage"
  | "aqua"
  | "blue"
  | "yellow"
  | "orange"
  | "red"
  | "purple"
  | "neutral";
export type EvfYamlTone =
  | "plain"
  | "sage"
  | "aqua"
  | "blue"
  | "yellow"
  | "orange"
  | "red"
  | "purple"
  | "muted";

export interface EvfYamlToken {
  text: string;
  tone?: EvfYamlTone;
}

export interface EvfYamlLine {
  tokens: EvfYamlToken[];
}

export interface EvfPigmentSpec {
  id: Exclude<EvfBadgeTone, "neutral">;
  name: { zh: string; en: string };
  specimen: { zh: string; en: string };
  role: { zh: string; en: string };
  darkHex: string;
  lightHex: string;
  lightTextHex: string;
  swatchVar: string;
  textVar: string;
  softVar: string;
}

export interface EvfContrastTierSpec {
  id: EvfContrastTier;
  label: { zh: string; en: string };
  shortLabel: { zh: string; en: string };
  darkBg: string;
  darkSurface: string;
  darkElevated: string;
  lightBg: string;
  lightSurface: string;
  lightElevated: string;
  glareScore: number;
  ambient: { zh: string; en: string };
  note: { zh: string; en: string };
}

export const EVF_CONTRAST_TIERS: Record<EvfContrastTier, EvfContrastTierSpec> = {
  hard: {
    id: "hard",
    label: { zh: "深松 Hard", en: "Hard Contrast" },
    shortLabel: { zh: "深松 Hard", en: "Hard" },
    darkBg: "#272e33",
    darkSurface: "#2e383c",
    darkElevated: "#374145",
    lightBg: "#fffbef",
    lightSurface: "#fffdf6",
    lightElevated: "#f5f0dc",
    glareScore: 86,
    ambient: { zh: "高辨识明暗阶 · 明亮书桌", en: "Crisp separation · Bright desk" },
    note: {
      zh: "深邃冷杉暗底与清透植物牛皮纸，适合日光充足或需要高语法区分的精细检校。",
      en: "Deep conifer charcoal and crisp botanical vellum tuned for bright daylight or dense syntax inspection.",
    },
  },
  medium: {
    id: "medium",
    label: { zh: "林荫 Medium", en: "Medium Contrast" },
    shortLabel: { zh: "林荫 Medium", en: "Medium" },
    darkBg: "#2d353b",
    darkSurface: "#343f44",
    darkElevated: "#3d484d",
    lightBg: "#fdf6e3",
    lightSurface: "#fffdf2",
    lightElevated: "#f4f0d9",
    glareScore: 95,
    ambient: { zh: "经典平衡阶 · 全天候主阅览", en: "Canonical balance · All-day sanctuary" },
    note: {
      zh: "Everforest 默认黄金平衡档：暖炭松底与淡羊皮纸在清晰度与零眩光之间取得最佳休止点。",
      en: "The signature Everforest equilibrium between gentle charcoal-pine, warm rag parchment, and effortless legibility.",
    },
  },
  soft: {
    id: "soft",
    label: { zh: "柔雾 Soft", en: "Soft Contrast" },
    shortLabel: { zh: "柔雾 Soft", en: "Soft" },
    darkBg: "#333c43",
    darkSurface: "#3a464c",
    darkElevated: "#3d494f",
    lightBg: "#f3ead3",
    lightSurface: "#f9f2df",
    lightElevated: "#eae4ca",
    glareScore: 99,
    ambient: { zh: "低反差晨雾阶 · 深夜长读", en: "Low-glare mist · Late-night prose" },
    note: {
      zh: "抬升暗底明度并温润浅色旧纸底韵，彻底消除深夜长篇笔记与代码漫读的边界刺感。",
      en: "Lifted mist-pine shadow and aged herbarium paper dampen edge contrast for late-night marathon reading.",
    },
  },
};

export const EVF_BOTANICAL_PIGMENTS: EvfPigmentSpec[] = [
  {
    id: "sage",
    name: { zh: "鼠尾草绿 Sage", en: "Forest Sage" },
    specimen: { zh: "阔叶泥炭藓 Sphagnum palustre", en: "Sphagnum palustre frond" },
    role: {
      zh: "主行动焦点、激活导航、字符串常量与健康生态状态",
      en: "Primary focus, active tabs, syntax strings & thriving status",
    },
    darkHex: "#a7c080",
    lightHex: "#8da101",
    lightTextHex: "#485e16",
    swatchVar: "--evf-sage",
    textVar: "--evf-sage-text",
    softVar: "--evf-sage-soft",
  },
  {
    id: "aqua",
    name: { zh: "林泉青 Aqua", en: "Spring Aqua" },
    specimen: { zh: "垫状白发藓 Leucobryum glaucum", en: "Leucobryum creek cushion" },
    role: {
      zh: "湿度遥测、YAML/Markdown 键名、双向链接与次级按钮",
      en: "Moisture telemetry, YAML keys, wiki backlinks & secondary actions",
    },
    darkHex: "#83c092",
    lightHex: "#35a77c",
    lightTextHex: "#1d654b",
    swatchVar: "--evf-aqua",
    textVar: "--evf-aqua-text",
    softVar: "--evf-aqua-soft",
  },
  {
    id: "blue",
    name: { zh: "松溪蓝 Stream", en: "Stream Blue" },
    specimen: { zh: "冷冽山涧水藓 Fontinalis", en: "Fontinalis mountain brook" },
    role: {
      zh: "溪涧生境标记、结构标识符、函数名与信息提示",
      en: "Riparian habitat tags, identifiers, functions & quiet hints",
    },
    darkHex: "#7fbbb3",
    lightHex: "#3a94c5",
    lightTextHex: "#236070",
    swatchVar: "--evf-blue",
    textVar: "--evf-blue-text",
    softVar: "--evf-blue-soft",
  },
  {
    id: "yellow",
    name: { zh: "枯叶黄 Amber", en: "Amber Leaf" },
    specimen: { zh: "大金发藓孢蒴 Polytrichum", en: "Polytrichum ochre capsule" },
    role: {
      zh: "孢子期标注、页边批注、温和提醒与类目名称",
      en: "Spore stage flags, margin callouts, type names & advisories",
    },
    darkHex: "#dbbc7f",
    lightHex: "#dfa000",
    lightTextHex: "#755100",
    swatchVar: "--evf-yellow",
    textVar: "--evf-yellow-text",
    softVar: "--evf-yellow-soft",
  },
  {
    id: "orange",
    name: { zh: "松果橙 Bark", en: "Bark Orange" },
    specimen: { zh: "杉树腐木层 Cedar Bark", en: "Cedar nurse-log bark" },
    role: {
      zh: "采集坐标、数值字面量、季候标签与结构常量",
      en: "Field coordinates, numeric literals, seasonal flags & constants",
    },
    darkHex: "#e69875",
    lightHex: "#f57d26",
    lightTextHex: "#8e4418",
    swatchVar: "--evf-orange",
    textVar: "--evf-orange-text",
    softVar: "--evf-orange-soft",
  },
  {
    id: "red",
    name: { zh: "赤陶红 Terracotta", en: "Terracotta" },
    specimen: { zh: "湿润砂岩地钱 Marchantia", en: "Marchantia sandstone rim" },
    role: {
      zh: "干旱湿度警戒、校验异常、危险移除操作与关键词",
      en: "Arid moisture watch, validation errors, destructive CTA & keywords",
    },
    darkHex: "#e67e80",
    lightHex: "#f85552",
    lightTextHex: "#a33330",
    swatchVar: "--evf-red",
    textVar: "--evf-red-text",
    softVar: "--evf-red-soft",
  },
  {
    id: "purple",
    name: { zh: "苔莓紫 Berry", en: "Berry Purple" },
    specimen: { zh: "云雾苔原越橘高山种", en: "Alpine cloud-forest berry" },
    role: {
      zh: "珍稀濒危标本印记、布尔值与特殊分类注释",
      en: "Rare taxon vouchers, boolean literals & special taxonomy notes",
    },
    darkHex: "#d699b6",
    lightHex: "#df69ba",
    lightTextHex: "#7f3c5c",
    swatchVar: "--evf-purple",
    textVar: "--evf-purple-text",
    softVar: "--evf-purple-soft",
  },
];

export function evfContrastClass(tier: EvfContrastTier): string {
  if (tier === "soft") return "evf-contrast-soft";
  if (tier === "hard") return "evf-contrast-hard";
  return "evf-contrast-medium";
}

/**
 * Pressed-fern botanical herbarium emblem rendered exclusively via --evf-* tokens.
 */
export function EvfHerbariumMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect
        x="2"
        y="2"
        width="32"
        height="32"
        rx="8"
        fill="var(--evf-bg-deep)"
        stroke="var(--evf-rule-strong)"
        strokeWidth="1.4"
      />
      <rect
        x="4.5"
        y="4.5"
        width="27"
        height="27"
        rx="5.5"
        stroke="var(--evf-rule)"
        strokeWidth="0.7"
      />
      <path d="M18 28.5V9" stroke="var(--evf-ink)" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M18 23.5C13 22.5 10 19.5 8.5 16.5C12.5 17 15.5 19 18 21Z" fill="var(--evf-sage)" />
      <path
        d="M18 17.5C13.8 16.5 11.2 14 10 11.5C13.5 12 16 13.8 18 15.5Z"
        fill="var(--evf-aqua)"
      />
      <path d="M18 22.5C23 21.5 26 18.5 27.5 15.5C23.5 16 20.5 18 18 20Z" fill="var(--evf-aqua)" />
      <path
        d="M18 16.5C22.2 15.5 24.8 13 26 10.5C22.5 11 20 12.8 18 14.5Z"
        fill="var(--evf-sage)"
      />
      <circle cx="18" cy="8.5" r="2" fill="var(--evf-yellow)" />
    </svg>
  );
}

const EVF_ICON_SPEC: Record<EvfIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.7 },
  sm: { px: 16, stroke: 1.6 },
  md: { px: 18, stroke: 1.6 },
  lg: { px: 22, stroke: 1.5 },
};

export function EvfIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: EvfIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = EVF_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function EvfLoader({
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
      className={`evf-mono inline-flex items-center gap-2 text-xs text-[var(--evf-sage-text)] ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`evf-dew-spin shrink-0 ${dim}`}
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

export interface EvfButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "sage" | "aqua" | "yellow" | "danger" | "surface" | "outline";
  size?: "sm" | "md";
  loading?: boolean;
}

export function EvfButton({
  variant = "sage",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: EvfButtonProps) {
  const sizeClass = size === "sm" ? "h-9 px-3.5 text-xs" : "h-10 px-4 text-xs";
  const variantClass: Record<NonNullable<EvfButtonProps["variant"]>, string> = {
    sage: "border border-[var(--evf-sage-fill)] bg-[var(--evf-sage-fill)] text-[var(--evf-on-sage)] hover:opacity-90 active:scale-[0.99]",
    aqua: "border border-[var(--evf-aqua-fill)] bg-[var(--evf-aqua-fill)] text-[var(--evf-on-aqua)] hover:opacity-90 active:scale-[0.99]",
    yellow:
      "border border-[var(--evf-yellow-fill)] bg-[var(--evf-yellow-fill)] text-[var(--evf-on-yellow)] hover:opacity-90 active:scale-[0.99]",
    danger:
      "border border-[var(--evf-red-fill)] bg-[var(--evf-red-fill)] text-[var(--evf-on-red)] hover:opacity-90 active:scale-[0.99]",
    surface:
      "border border-[var(--evf-rule-strong)] bg-[var(--evf-bg-elevated)] text-[var(--evf-ink)] hover:border-[var(--evf-sage)] hover:text-[var(--evf-sage-text)]",
    outline:
      "border border-[var(--evf-rule-strong)] bg-transparent text-[var(--evf-ink)] hover:border-[var(--evf-sage)] hover:text-[var(--evf-sage-text)]",
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{ borderRadius: "var(--evf-radius-ctrl)" }}
      className={[
        "evf-transition inline-flex cursor-pointer select-none items-center justify-center gap-1.5 font-semibold whitespace-nowrap",
        variantClass[variant],
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--evf-sage)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <EvfLoader size="xs" className="text-current" /> : null}
      {children}
    </button>
  );
}

export function EvfBadge({
  tone = "sage",
  children,
  className = "",
}: {
  tone?: EvfBadgeTone;
  children: React.ReactNode;
  className?: string;
}) {
  const toneClass: Record<EvfBadgeTone, string> = {
    sage: "border-[var(--evf-sage)]/45 bg-[var(--evf-sage-soft)] text-[var(--evf-sage-text)]",
    aqua: "border-[var(--evf-aqua)]/45 bg-[var(--evf-aqua-soft)] text-[var(--evf-aqua-text)]",
    blue: "border-[var(--evf-blue)]/45 bg-[var(--evf-blue-soft)] text-[var(--evf-blue-text)]",
    yellow:
      "border-[var(--evf-yellow)]/45 bg-[var(--evf-yellow-soft)] text-[var(--evf-yellow-text)]",
    orange:
      "border-[var(--evf-orange)]/45 bg-[var(--evf-orange-soft)] text-[var(--evf-orange-text)]",
    red: "border-[var(--evf-red)]/45 bg-[var(--evf-red-soft)] text-[var(--evf-red-text)]",
    purple:
      "border-[var(--evf-purple)]/45 bg-[var(--evf-purple-soft)] text-[var(--evf-purple-text)]",
    neutral:
      "border-[var(--evf-rule-strong)] bg-[var(--evf-bg-elevated)] text-[var(--evf-ink-sub)]",
  };

  return (
    <span
      style={{ borderRadius: "var(--evf-radius-pill)" }}
      className={`evf-mono inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap ${toneClass[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export interface EvfInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export function EvfInput({ label, hint, error, id, className = "", ...props }: EvfInputProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const errId = `${inputId}-err`;

  return (
    <div className="min-w-0 space-y-1.5">
      {label ? (
        <label htmlFor={inputId} className="block text-xs font-medium text-[var(--evf-ink-sub)]">
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : undefined}
        style={{ borderRadius: "var(--evf-radius-ctrl)" }}
        className={[
          "evf-transition h-10 w-full border px-3 text-sm text-[var(--evf-ink)] placeholder:text-[var(--evf-ink-muted)]",
          error
            ? "border-[var(--evf-red)] bg-[var(--evf-red-soft)]"
            : "border-[var(--evf-rule-strong)] bg-[var(--evf-bg-deep)] hover:border-[var(--evf-sage)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--evf-sage)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          className="flex items-center gap-1.5 text-xs font-medium text-[var(--evf-red-text)]"
        >
          <EvfIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p className="text-xs text-[var(--evf-ink-muted)]">{hint}</p>
      ) : null}
    </div>
  );
}

export function EvfToggle({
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
        <div className="text-sm font-medium text-[var(--evf-ink)]">{label}</div>
        {description ? (
          <p className="text-xs leading-relaxed text-[var(--evf-ink-muted)]">{description}</p>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        style={{ borderRadius: "var(--evf-radius-pill)" }}
        className={[
          "evf-transition relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5",
          checked
            ? "border-[var(--evf-sage-fill)] bg-[var(--evf-sage-fill)]"
            : "border-[var(--evf-rule-strong)] bg-[var(--evf-bg-elevated)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--evf-sage)]",
        ].join(" ")}
      >
        <span
          style={{ borderRadius: "var(--evf-radius-pill)" }}
          className={[
            "evf-transition block h-4 w-4",
            checked
              ? "translate-x-5 bg-[var(--evf-on-sage)]"
              : "translate-x-0.5 bg-[var(--evf-ink-muted)]",
          ].join(" ")}
        />
      </button>
    </div>
  );
}

export function EvfTabs<T extends string>({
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
      style={{ borderRadius: "var(--evf-radius-ctrl)" }}
      className="inline-flex max-w-full flex-wrap items-center gap-1 border border-[var(--evf-rule)] bg-[var(--evf-bg-deep)] p-1"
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
            style={{ borderRadius: "var(--evf-radius-ctrl)" }}
            className={[
              "evf-transition inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-xs font-medium whitespace-nowrap",
              active
                ? "bg-[var(--evf-bg-surface)] text-[var(--evf-sage-text)] ring-1 ring-[var(--evf-sage)]/45"
                : "text-[var(--evf-ink-sub)] hover:text-[var(--evf-ink)]",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--evf-sage)]",
            ].join(" ")}
          >
            <span>{item.label}</span>
            {typeof item.count === "number" ? (
              <span className="evf-mono text-[11px] text-[var(--evf-ink-muted)]">{item.count}</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

const EVF_YAML_TONE: Record<EvfYamlTone, string> = {
  plain: "text-[var(--evf-ink)]",
  sage: "text-[var(--evf-sage-text)]",
  aqua: "text-[var(--evf-aqua-text)]",
  blue: "text-[var(--evf-blue-text)]",
  yellow: "text-[var(--evf-yellow-text)]",
  orange: "text-[var(--evf-orange-text)]",
  red: "text-[var(--evf-red-text)]",
  purple: "text-[var(--evf-purple-text)]",
  muted: "text-[var(--evf-ink-muted)]",
};

export function EvfYamlWindow({
  filename,
  tag,
  lines,
  surface = "deep",
}: {
  filename: string;
  tag?: string;
  lines: EvfYamlLine[];
  surface?: "deep" | "specimen";
}) {
  const outerClass =
    surface === "specimen"
      ? "evf-specimen-canvas min-w-0 overflow-hidden"
      : "evf-panel-deep min-w-0 overflow-hidden";
  const headerClass =
    surface === "specimen"
      ? "border-b border-[var(--evf-specimen-rule)] bg-[var(--evf-specimen-elevated)]"
      : "border-b border-[var(--evf-rule)] bg-[var(--evf-bg-elevated)]";

  return (
    <div className={outerClass}>
      <div className={`flex items-center justify-between gap-2 px-3.5 py-2 ${headerClass}`}>
        <div className="flex min-w-0 items-center gap-2">
          <EvfIcon icon={FileCode2} size="xs" className="text-[var(--evf-sage-text)]" />
          <span className="evf-mono truncate text-xs font-medium text-[var(--evf-ink)]">
            {filename}
          </span>
        </div>
        {tag ? (
          <span className="evf-mono shrink-0 text-[10px] uppercase tracking-[0.12em] text-[var(--evf-sage-text)]">
            {tag}
          </span>
        ) : null}
      </div>
      <div className="evf-mono overflow-x-auto p-3.5 text-xs leading-relaxed">
        <div className="min-w-max space-y-1">
          {lines.map((line, i) => (
            <div key={i} className="flex gap-3">
              <span className="w-5 shrink-0 select-none text-right text-[var(--evf-ink-muted)]">
                {i + 1}
              </span>
              <span className="whitespace-pre">
                {line.tokens.map((tok, j) => (
                  <span key={j} className={EVF_YAML_TONE[tok.tone ?? "plain"]}>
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
 * Interactive Everforest Hard / Medium / Soft contrast-tier switcher and live surface ladder.
 */
export function EvfContrastLadder({
  value,
  onChange,
  locale = "zh",
  compact = false,
}: {
  value: EvfContrastTier;
  onChange: (next: EvfContrastTier) => void;
  locale?: EvfLocale;
  compact?: boolean;
}) {
  const isZh = locale === "zh";
  const tiers: Array<{
    id: EvfContrastTier;
    bgVar: string;
    surfaceVar: string;
    elevVar: string;
  }> = [
    {
      id: "hard",
      bgVar: "--evf-tier-hard-bg",
      surfaceVar: "--evf-tier-hard-surface",
      elevVar: "--evf-tier-hard-elevated",
    },
    {
      id: "medium",
      bgVar: "--evf-tier-medium-bg",
      surfaceVar: "--evf-tier-medium-surface",
      elevVar: "--evf-tier-medium-elevated",
    },
    {
      id: "soft",
      bgVar: "--evf-tier-soft-bg",
      surfaceVar: "--evf-tier-soft-surface",
      elevVar: "--evf-tier-soft-elevated",
    },
  ];

  if (compact) {
    return (
      <div
        role="group"
        aria-label={isZh ? "背景反差档位" : "Background contrast tier"}
        style={{ borderRadius: "var(--evf-radius-ctrl)" }}
        className="inline-flex max-w-full flex-wrap items-center gap-1 border border-[var(--evf-rule)] bg-[var(--evf-bg-deep)] p-1"
      >
        {tiers.map((t) => {
          const spec = EVF_CONTRAST_TIERS[t.id];
          const active = value === t.id;
          return (
            <button
              key={t.id}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(t.id)}
              style={{ borderRadius: "var(--evf-radius-ctrl)" }}
              className={[
                "evf-transition inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium whitespace-nowrap",
                active
                  ? "bg-[var(--evf-bg-surface)] text-[var(--evf-sage-text)] ring-1 ring-[var(--evf-sage)]/55"
                  : "text-[var(--evf-ink-sub)] hover:text-[var(--evf-ink)]",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--evf-sage)]",
              ].join(" ")}
            >
              <span
                style={{ backgroundColor: `var(${t.bgVar})` }}
                className="h-3 w-3 shrink-0 rounded-full border border-[var(--evf-rule-strong)]"
                aria-hidden="true"
              />
              <span>{isZh ? spec.shortLabel.zh : spec.shortLabel.en}</span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {tiers.map((t) => {
        const spec = EVF_CONTRAST_TIERS[t.id];
        const active = value === t.id;
        return (
          <button
            key={t.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(t.id)}
            style={{
              backgroundColor: `var(${t.bgVar})`,
              borderRadius: "var(--evf-radius-card)",
            }}
            className={[
              "evf-transition min-w-0 cursor-pointer border p-3.5 text-left",
              active
                ? "border-[var(--evf-sage)] ring-1 ring-[var(--evf-sage)]/45"
                : "border-[var(--evf-rule)] hover:border-[var(--evf-sage)]/60",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--evf-sage)]",
            ].join(" ")}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="evf-display text-sm font-semibold text-[var(--evf-ink)]">
                {isZh ? spec.shortLabel.zh : spec.shortLabel.en}
              </span>
              <span
                className={`evf-mono text-[10px] font-semibold ${
                  active ? "text-[var(--evf-sage-text)]" : "text-[var(--evf-ink-muted)]"
                }`}
              >
                {active ? (isZh ? "当前" : "ACTIVE") : t.id.toUpperCase()}
              </span>
            </div>

            {/* 3-step live elevation bar (bg -> surface -> elevated) */}
            <div className="mt-2.5 grid grid-cols-3 gap-1.5" aria-hidden="true">
              <div
                style={{ backgroundColor: `var(${t.bgVar})` }}
                className="h-5 rounded-[4px] border border-[var(--evf-rule-strong)]"
              />
              <div
                style={{ backgroundColor: `var(${t.surfaceVar})` }}
                className="h-5 rounded-[4px] border border-[var(--evf-rule-strong)]"
              />
              <div
                style={{ backgroundColor: `var(${t.elevVar})` }}
                className="h-5 rounded-[4px] border border-[var(--evf-rule-strong)]"
              />
            </div>

            <div className="evf-mono mt-2.5 flex items-center justify-between gap-2 text-[10.5px] text-[var(--evf-ink-muted)]">
              <span>{spec.darkBg}</span>
              <span>/</span>
              <span>{spec.lightBg}</span>
            </div>
            <p className="mt-1.5 text-[11.5px] leading-relaxed text-[var(--evf-ink-sub)]">
              {isZh ? spec.ambient.zh : spec.ambient.en}
            </p>
          </button>
        );
      })}
    </div>
  );
}

/**
 * Museum-grade pressed-herbarium archival specimen plate frame with botanical corner ticks.
 */
export function EvfSpecimenFrame({
  plateNo,
  title,
  binomial,
  badge,
  tone = "sage",
  contrastTier,
  children,
  footer,
  className = "",
}: {
  plateNo: string;
  title: string;
  binomial?: string;
  badge?: string;
  tone?: EvfBadgeTone;
  contrastTier?: EvfContrastTier;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}) {
  const tierClass = contrastTier ? evfContrastClass(contrastTier) : "";
  const containerClass = contrastTier ? "evf-specimen-sheet" : "evf-card";

  return (
    <div className={`${tierClass} ${containerClass} relative min-w-0 overflow-hidden ${className}`}>
      {/* Corner botanical registration ticks */}
      <span
        className="pointer-events-none absolute top-2 left-2 h-2.5 w-2.5 border-t border-l border-[var(--evf-sage)]/55"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute top-2 right-2 h-2.5 w-2.5 border-t border-r border-[var(--evf-sage)]/55"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute bottom-2 left-2 h-2.5 w-2.5 border-b border-l border-[var(--evf-sage)]/55"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute right-2 bottom-2 h-2.5 w-2.5 border-r border-b border-[var(--evf-sage)]/55"
        aria-hidden="true"
      />

      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--evf-rule)] px-5 py-3.5">
        <div className="min-w-0">
          <div className="evf-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--evf-ink-muted)]">
            {plateNo}
          </div>
          <h3 className="evf-display mt-0.5 text-base font-semibold text-[var(--evf-ink)]">
            {title}
          </h3>
          {binomial ? (
            <p className="evf-display text-xs italic text-[var(--evf-ink-muted)]">{binomial}</p>
          ) : null}
        </div>
        {badge ? <EvfBadge tone={tone}>{badge}</EvfBadge> : null}
      </div>

      <div className="min-w-0 p-5">{children}</div>

      {footer ? (
        <div className="border-t border-[var(--evf-rule-faint)] px-5 py-3 text-xs text-[var(--evf-ink-muted)]">
          {footer}
        </div>
      ) : null}
    </div>
  );
}

/**
 * Botanical semicircular SVG micro-climate humidity & canopy shade gauge.
 */
export function EvfHumidityGauge({
  humidity,
  shade,
  locale = "zh",
  label,
}: {
  humidity: number;
  shade: number;
  locale?: EvfLocale;
  label?: string;
}) {
  const isZh = locale === "zh";
  const rh = Math.max(0, Math.min(100, humidity));
  const sh = Math.max(0, Math.min(100, shade));
  const radius = 52;
  const semiCircumference = Math.PI * radius;
  const rhOffset = semiCircumference * (1 - rh / 100);
  const innerRadius = 38;
  const innerCircumference = Math.PI * innerRadius;
  const shOffset = innerCircumference * (1 - sh / 100);

  const rhStroke =
    rh >= 80
      ? "var(--evf-aqua)"
      : rh >= 68
        ? "var(--evf-sage)"
        : rh >= 55
          ? "var(--evf-yellow)"
          : "var(--evf-red)";

  const rhToneLabel =
    rh >= 80
      ? isZh
        ? "林泉饱湿"
        : "Mist-Rich"
      : rh >= 68
        ? isZh
          ? "苔原适湿"
          : "Balanced"
        : isZh
          ? "偏干关注"
          : "Dry Watch";

  return (
    <div className="evf-panel-deep min-w-0 p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="evf-mono text-[11px] uppercase tracking-[0.09em] text-[var(--evf-ink-muted)]">
          {label ?? (isZh ? "微气候湿度与郁闭度" : "Humidity & Canopy Shade")}
        </span>
        <span className="evf-mono text-[11px] font-semibold text-[var(--evf-aqua-text)]">
          {rhToneLabel}
        </span>
      </div>

      <div className="mt-2 flex flex-col items-center">
        <svg
          viewBox="0 0 140 86"
          className="h-[88px] w-[150px]"
          role="img"
          aria-label={`${rh}% RH`}
        >
          {/* Outer humidity arc track */}
          <path
            d="M 18 72 A 52 52 0 0 1 122 72"
            fill="none"
            stroke="var(--evf-rule)"
            strokeWidth="8"
            strokeLinecap="round"
          />
          {/* Outer humidity arc fill */}
          <path
            d="M 18 72 A 52 52 0 0 1 122 72"
            fill="none"
            stroke={rhStroke}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={semiCircumference}
            strokeDashoffset={rhOffset}
            style={{
              transition: "stroke-dashoffset var(--evf-dur-settle) var(--evf-ease-canopy)",
            }}
          />

          {/* Inner canopy shade track */}
          <path
            d="M 32 72 A 38 38 0 0 1 108 72"
            fill="none"
            stroke="var(--evf-rule-faint)"
            strokeWidth="5"
            strokeLinecap="round"
          />
          {/* Inner canopy shade fill */}
          <path
            d="M 32 72 A 38 38 0 0 1 108 72"
            fill="none"
            stroke="var(--evf-sage)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={innerCircumference}
            strokeDashoffset={shOffset}
            style={{
              transition: "stroke-dashoffset var(--evf-dur-settle) var(--evf-ease-canopy)",
            }}
          />

          <text
            x="70"
            y="60"
            textAnchor="middle"
            fill="var(--evf-ink)"
            style={{ fontFamily: "var(--evf-font-mono)", fontSize: "17px", fontWeight: 600 }}
          >
            {rh}%
          </text>
          <text
            x="70"
            y="74"
            textAnchor="middle"
            fill="var(--evf-ink-muted)"
            style={{
              fontFamily: "var(--evf-font-mono)",
              fontSize: "8.5px",
              letterSpacing: "0.08em",
            }}
          >
            RELATIVE RH
          </text>
        </svg>

        <div className="mt-1 grid w-full grid-cols-2 gap-2 border-t border-[var(--evf-rule-faint)] pt-2.5 text-xs">
          <div className="flex items-center justify-between gap-1">
            <span className="flex items-center gap-1.5 text-[var(--evf-ink-muted)]">
              <span className="h-2 w-2 rounded-full bg-[var(--evf-aqua)]" />
              {isZh ? "空气湿度" : "Moisture"}
            </span>
            <span className="evf-mono font-semibold text-[var(--evf-aqua-text)]">{rh}%</span>
          </div>
          <div className="flex items-center justify-between gap-1">
            <span className="flex items-center gap-1.5 text-[var(--evf-ink-muted)]">
              <span className="h-2 w-2 rounded-full bg-[var(--evf-sage)]" />
              {isZh ? "林冠郁闭" : "Shade"}
            </span>
            <span className="evf-mono font-semibold text-[var(--evf-sage-text)]">{sh}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const LAB_PLATES = [
  {
    id: "sphagnum",
    plateNo: "HERBARIUM PLATE IV · BRY-104",
    title: { zh: "阔叶泥炭藓压制图版", en: "Pressed Bog Moss Specimen" },
    binomial: "Sphagnum palustre L.",
    zone: { zh: "云雾针叶林 · 1,420m", en: "Cloud Forest · 1,420m" },
    humidity: 92,
    shade: 84,
    tone: "sage" as const,
    note: {
      zh: "透明储水细胞占叶面七成以上，在雨雾散射光下呈现低眩光的鼠尾草灰绿。",
      en: "Hyaline cells occupy over 70% of the lamina, refracting cloud-forest light into quiet sage.",
    },
  },
  {
    id: "leucobryum",
    plateNo: "HERBARIUM PLATE VII · BRY-118",
    title: { zh: "垫状白发藓溪岸样本", en: "Pincushion Moss Cushion" },
    binomial: "Leucobryum glaucum (Hedw.)",
    zone: { zh: "溪涧北坡 · 980m", en: "North Creek Bank · 980m" },
    humidity: 85,
    shade: 76,
    tone: "aqua" as const,
    note: {
      zh: "湿润时呈松溪青碧，风干压平后泛起柔和羊皮纸微白，是绝佳的双向色板灵感源。",
      en: "Glaucous spring-aqua when damp, shifting to soft parchment cream once air-dried on rag paper.",
    },
  },
  {
    id: "polytrichum",
    plateNo: "HERBARIUM PLATE XI · BRY-127",
    title: { zh: "大金发藓孢蒴图版", en: "Haircap Spore Capsule Plate" },
    binomial: "Polytrichum commune Hedw.",
    zone: { zh: "高地倒木层 · 1,650m", en: "Highland Nurse Log · 1,650m" },
    humidity: 72,
    shade: 61,
    tone: "yellow" as const,
    note: {
      zh: "秋季顶生四棱孢蒴与暖金帽状体，对应标本志中的枯叶黄批注与页边引文。",
      en: "Four-angled autumn capsules crowned in warm ochre haircaps echoing Everforest Amber Leaf.",
    },
  },
];

export default function EverforestMossPrimitives({ locale = "zh" }: { locale?: EvfLocale }) {
  const isZh = locale === "zh";
  const [tab, setTab] = React.useState<"palette" | "specimen" | "controls" | "motion">("palette");
  const [tier, setTier] = React.useState<EvfContrastTier>("medium");
  const [selectedPigment, setSelectedPigment] =
    React.useState<Exclude<EvfBadgeTone, "neutral">>("sage");
  const [plateId, setPlateId] = React.useState<string>("sphagnum");
  const [simHumidity, setSimHumidity] = React.useState(88);
  const [simShade, setSimShade] = React.useState(78);

  const [loading, setLoading] = React.useState(false);
  const [softReading, setSoftReading] = React.useState(true);
  const [parchmentDay, setParchmentDay] = React.useState(true);
  const [aquaLinks, setAquaLinks] = React.useState(true);
  const [voucherCode, setVoucherCode] = React.useState("BRY-104");
  const [voucherError, setVoucherError] = React.useState("");
  const [iconScale, setIconScale] = React.useState<EvfIconSize>("md");
  const [replayKey, setReplayKey] = React.useState(0);

  const activeTier = EVF_CONTRAST_TIERS[tier];
  const activePigment =
    EVF_BOTANICAL_PIGMENTS.find((p) => p.id === selectedPigment) ?? EVF_BOTANICAL_PIGMENTS[0];
  const activePlate = LAB_PLATES.find((p) => p.id === plateId) ?? LAB_PLATES[0];

  const checkVoucher = (val: string) => {
    setVoucherCode(val);
    if (!/^BRY-[0-9]{3,}$/i.test(val.trim())) {
      setVoucherError(
        isZh
          ? "标本编号须符合 BRY- 加三位数字格式（如 BRY-104）。"
          : "Accession code must match BRY- followed by 3+ digits (e.g. BRY-104)."
      );
    } else {
      setVoucherError("");
    }
  };

  const runSave = () => {
    setLoading(true);
    window.setTimeout(() => setLoading(false), 650);
  };

  const SURFACE_LEDGER = [
    { token: "--evf-bg-deep", label: "Deep Well", dark: "#232a2e", light: "#eae4cb" },
    { token: "--evf-bg", label: "Canvas bg0", dark: "#2d353b", light: "#fdf6e3" },
    { token: "--evf-bg-surface", label: "Sheet bg1", dark: "#343f44", light: "#fffdf2" },
    { token: "--evf-bg-elevated", label: "Elevated bg2", dark: "#3d484d", light: "#f4f0d9" },
    { token: "--evf-ink", label: "Primary Ink", dark: "#d3c6aa", light: "#374248" },
    { token: "--evf-ink-sub", label: "Prose Ink", dark: "#cabfa6", light: "#48555c" },
    { token: "--evf-ink-muted", label: "Muted Index", dark: "#b1bbb1", light: "#515f66" },
    { token: "--evf-light-fg-raw", label: "Light FG Ref", dark: "#5c6a72", light: "#5c6a72" },
  ];

  const LIVE_YAML: EvfYamlLine[] = [
    { tokens: [{ text: `# everforest-${tier}.yaml · active specimen tier`, tone: "muted" }] },
    {
      tokens: [
        { text: "contrast_tier", tone: "aqua" },
        { text: ": ", tone: "muted" },
        { text: `"${tier}"`, tone: "sage" },
      ],
    },
    {
      tokens: [
        { text: "dark_bg0", tone: "blue" },
        { text: ": ", tone: "muted" },
        { text: `"${activeTier.darkBg}"`, tone: "yellow" },
      ],
    },
    {
      tokens: [
        { text: "light_bg0", tone: "blue" },
        { text: ": ", tone: "muted" },
        { text: `"${activeTier.lightBg}"`, tone: "orange" },
      ],
    },
    {
      tokens: [
        { text: "focus_pigment", tone: "blue" },
        { text: ": ", tone: "muted" },
        { text: `"${activePigment.darkHex}"`, tone: activePigment.id },
        { text: `  # ${activePigment.id}`, tone: "muted" },
      ],
    },
  ];

  const ICON_SUITE = [
    { icon: Leaf, label: "Frond" },
    { icon: Sprout, label: "Moss" },
    { icon: Trees, label: "Canopy" },
    { icon: Droplets, label: "Dew" },
    { icon: CloudRain, label: "Mist" },
    { icon: Sun, label: "Dappled" },
    { icon: Mountain, label: "Altitude" },
    { icon: Compass, label: "Field" },
    { icon: BookOpen, label: "Folio" },
    { icon: FolderTree, label: "Taxon" },
    { icon: Flower2, label: "Spore" },
    { icon: Wind, label: "Breeze" },
  ];

  return (
    <div className="evf-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        {/* Top Herbarium Lab Header */}
        <header className="evf-card flex flex-col gap-4 p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex min-w-0 items-center gap-3.5">
              <EvfHerbariumMark className="h-10 w-10 shrink-0" />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="evf-display text-xl font-semibold text-[var(--evf-ink)]">
                    {isZh ? "常青苔林原语实验室" : "Everforest Moss Primitives Lab"}
                  </h1>
                  <EvfBadge tone="sage">TN-THEME-053</EvfBadge>
                  <EvfBadge tone="aqua">{tier.toUpperCase()}</EvfBadge>
                </div>
                <p className="mt-1 text-xs text-[var(--evf-ink-sub)]">
                  {isZh
                    ? "Hard / Medium / Soft 三档背景密度阶梯、七色林地植物色板、标本画框、微气候仪表与七态护眼控件。"
                    : "Live Hard / Medium / Soft surface ladder, 7-pigment botanical palette, specimen plates, micro-climate gauges, and 7-state controls."}
                </p>
              </div>
            </div>

            <EvfContrastLadder value={tier} onChange={setTier} locale={locale} compact />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--evf-rule-faint)] pt-3.5">
            <EvfTabs
              value={tab}
              onChange={setTab}
              items={[
                { id: "palette", label: isZh ? "阶梯与色板" : "Ladder & Palette", count: 7 },
                { id: "specimen", label: isZh ? "图版与仪表" : "Plates & Gauges", count: 3 },
                { id: "controls", label: isZh ? "七态控件" : "7-State Controls", count: 6 },
                { id: "motion", label: isZh ? "图标与动效" : "Icons & Motion", count: 12 },
              ]}
            />
            <div className="evf-mono text-[11px] text-[var(--evf-ink-muted)]">
              {activeTier.darkBg} / {activeTier.lightBg} · Newsreader + Source Sans 3
            </div>
          </div>
        </header>

        {/* TAB 1: Hard / Medium / Soft Ladder & 7-Pigment Botanical Palette */}
        {tab === "palette" ? (
          <div className="space-y-5">
            <section className="evf-card min-w-0 space-y-4 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="evf-display text-base font-semibold text-[var(--evf-ink)]">
                    {isZh
                      ? "Hard / Medium / Soft 实时背景反差阶梯"
                      : "Live Hard / Medium / Soft Background Density Ladder"}
                  </h2>
                  <p className="mt-0.5 text-xs text-[var(--evf-ink-muted)]">
                    {isZh
                      ? "点击任一档位，下方标本阅览画布将通过 .evf-contrast-* 实时切换炭松暗底与羊皮纸浅底密度。"
                      : "Select any tier to shift the live specimen preview canvas across charcoal-pine and parchment densities."}
                  </p>
                </div>
                <EvfBadge tone="sage">
                  {isZh
                    ? `舒目指数 ${activeTier.glareScore}/100`
                    : `Comfort ${activeTier.glareScore}/100`}
                </EvfBadge>
              </div>

              <EvfContrastLadder value={tier} onChange={setTier} locale={locale} />

              {/* Live Specimen Preview driven by .evf-contrast-${tier} */}
              <div className="grid grid-cols-1 gap-4 pt-1 lg:grid-cols-12">
                <div
                  className={`${evfContrastClass(tier)} evf-specimen-canvas min-w-0 space-y-3 p-4 lg:col-span-7`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--evf-specimen-rule)] pb-2.5">
                    <span className="evf-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--evf-sage-text)]">
                      {isZh
                        ? `实时画布 · ${activeTier.label.zh}`
                        : `LIVE SPECIMEN CANVAS · ${activeTier.label.en.toUpperCase()}`}
                    </span>
                    <span className="evf-mono text-[11px] text-[var(--evf-ink-muted)]">
                      bg0 {activeTier.darkBg} · {activeTier.lightBg}
                    </span>
                  </div>
                  <div className="evf-specimen-sheet p-4">
                    <div className="evf-display text-lg font-medium text-[var(--evf-ink)]">
                      {isZh
                        ? "林荫下的视觉平衡：柔和层次让十小时编研依然清醒"
                        : "Forest-Floor Equilibrium for Multi-Hour Research & Writing"}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--evf-ink-sub)]">
                      {isZh ? activeTier.note.zh : activeTier.note.en}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <span className="evf-mono rounded-[4px] border border-[var(--evf-specimen-rule)] bg-[var(--evf-specimen-elevated)] px-2 py-1 text-[11px] text-[var(--evf-aqua-text)]">
                        --evf-specimen-bg
                      </span>
                      <span className="evf-mono rounded-[4px] border border-[var(--evf-specimen-rule)] bg-[var(--evf-specimen-elevated)] px-2 py-1 text-[11px] text-[var(--evf-yellow-text)]">
                        --evf-specimen-surface
                      </span>
                      <span className="evf-mono rounded-[4px] border border-[var(--evf-specimen-rule)] bg-[var(--evf-specimen-elevated)] px-2 py-1 text-[11px] text-[var(--evf-sage-text)]">
                        --evf-specimen-elevated
                      </span>
                    </div>
                  </div>
                </div>

                <div className={`${evfContrastClass(tier)} min-w-0 lg:col-span-5`}>
                  <EvfYamlWindow
                    filename={`everforest-${tier}.yaml`}
                    tag={tier.toUpperCase()}
                    surface="specimen"
                    lines={LIVE_YAML}
                  />
                </div>
              </div>
            </section>

            {/* Interactive 7-Pigment Botanical Palette + Surface Matrix */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <section className="evf-card min-w-0 space-y-4 p-5 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="evf-display text-base font-semibold text-[var(--evf-ink)]">
                    {isZh
                      ? "七色自然林地色票（点击检视）"
                      : "Interactive 7-Pigment Botanical Palette"}
                  </h2>
                  <EvfBadge tone={activePigment.id}>{activePigment.darkHex}</EvfBadge>
                </div>

                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
                  {EVF_BOTANICAL_PIGMENTS.map((pig) => {
                    const isSel = pig.id === activePigment.id;
                    return (
                      <button
                        key={pig.id}
                        type="button"
                        aria-pressed={isSel}
                        onClick={() => setSelectedPigment(pig.id)}
                        style={{ borderRadius: "var(--evf-radius-ctrl)" }}
                        className={[
                          "evf-transition flex min-w-0 cursor-pointer flex-col items-start gap-2 border p-2.5 text-left",
                          isSel
                            ? "border-[var(--evf-sage)] bg-[var(--evf-bg-elevated)]"
                            : "border-[var(--evf-rule)] bg-[var(--evf-bg-deep)] hover:border-[var(--evf-sage)]/60",
                          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--evf-sage)]",
                        ].join(" ")}
                      >
                        <span
                          style={{ backgroundColor: `var(${pig.swatchVar})` }}
                          className="h-8 w-full rounded-[4px] border border-[var(--evf-rule-strong)]"
                        />
                        <span className="evf-mono truncate text-[10.5px] font-semibold text-[var(--evf-ink)]">
                          {pig.id}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Pigment Botanical Detail Card */}
                <div className="evf-panel-deep space-y-3 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="evf-display text-base font-semibold text-[var(--evf-ink)]">
                        {isZh ? activePigment.name.zh : activePigment.name.en}
                      </div>
                      <div className="evf-display text-xs italic text-[var(--evf-ink-muted)]">
                        {isZh ? activePigment.specimen.zh : activePigment.specimen.en}
                      </div>
                    </div>
                    <EvfBadge tone={activePigment.id}>{activePigment.swatchVar}</EvfBadge>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--evf-ink-sub)]">
                    {isZh ? activePigment.role.zh : activePigment.role.en}
                  </p>
                  <div className="grid grid-cols-1 gap-2 border-t border-[var(--evf-rule-faint)] pt-2.5 sm:grid-cols-3">
                    <div className="min-w-0">
                      <div className="evf-mono text-[10px] uppercase text-[var(--evf-ink-muted)]">
                        Dark Hex
                      </div>
                      <div className="evf-mono mt-0.5 text-xs font-semibold text-[var(--evf-ink)]">
                        {activePigment.darkHex}
                      </div>
                    </div>
                    <div className="min-w-0">
                      <div className="evf-mono text-[10px] uppercase text-[var(--evf-ink-muted)]">
                        Light Swatch
                      </div>
                      <div className="evf-mono mt-0.5 text-xs font-semibold text-[var(--evf-ink)]">
                        {activePigment.lightHex}
                      </div>
                    </div>
                    <div className="min-w-0">
                      <div className="evf-mono text-[10px] uppercase text-[var(--evf-ink-muted)]">
                        Light Ink Token
                      </div>
                      <div
                        style={{ color: `var(${activePigment.textVar})` }}
                        className="evf-mono mt-0.5 text-xs font-semibold"
                      >
                        {activePigment.lightTextHex}
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section className="evf-card min-w-0 space-y-3.5 p-5 lg:col-span-5">
                <h2 className="evf-display text-base font-semibold text-[var(--evf-ink)]">
                  {isZh ? "炭松与羊皮纸基础阶梯" : "Neutral Surface & Ink Ladder"}
                </h2>
                <div className="grid grid-cols-2 gap-2.5">
                  {SURFACE_LEDGER.map((sw) => (
                    <div
                      key={sw.token}
                      style={{ borderRadius: "var(--evf-radius-ctrl)" }}
                      className="min-w-0 border border-[var(--evf-rule)] bg-[var(--evf-bg-deep)] p-2.5"
                    >
                      <div
                        style={{
                          backgroundColor: `var(${sw.token})`,
                          borderRadius: "4px",
                        }}
                        className="h-7 w-full border border-[var(--evf-rule-strong)]"
                      />
                      <div className="mt-1.5 truncate text-xs font-medium text-[var(--evf-ink)]">
                        {sw.label}
                      </div>
                      <div className="evf-mono truncate text-[10px] text-[var(--evf-ink-muted)]">
                        {sw.dark} · {sw.light}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        ) : null}

        {/* TAB 2: Herbarium Specimen Frame, Humidity Gauge & Typography */}
        {tab === "specimen" ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="min-w-0 space-y-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                {LAB_PLATES.map((pl) => (
                  <EvfButton
                    key={pl.id}
                    size="sm"
                    variant={plateId === pl.id ? "sage" : "outline"}
                    onClick={() => {
                      setPlateId(pl.id);
                      setSimHumidity(pl.humidity);
                      setSimShade(pl.shade);
                    }}
                  >
                    {pl.binomial.split(" ")[0]}
                  </EvfButton>
                ))}
              </div>

              <EvfSpecimenFrame
                plateNo={activePlate.plateNo}
                title={isZh ? activePlate.title.zh : activePlate.title.en}
                binomial={activePlate.binomial}
                badge={isZh ? activePlate.zone.zh : activePlate.zone.en}
                tone={activePlate.tone}
                contrastTier={tier}
                footer={
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="evf-mono text-[11px]">
                      {isZh ? "无酸植物标本纸压制存档" : "Mounted on acid-free herbarium rag sheet"}
                    </span>
                    <span className="evf-mono text-[11px] text-[var(--evf-sage-text)]">
                      {activePlate.humidity}% RH · {activePlate.shade}% SHADE
                    </span>
                  </div>
                }
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-center">
                  <div className="evf-panel-deep flex items-center justify-center p-4 sm:col-span-5">
                    <svg
                      viewBox="0 0 110 116"
                      fill="none"
                      className="evf-frond-sway h-28 w-28"
                      aria-hidden="true"
                    >
                      <line
                        x1="14"
                        y1="102"
                        x2="96"
                        y2="102"
                        stroke="var(--evf-rule)"
                        strokeWidth="1"
                      />
                      <path
                        d="M54 102 C53 76 54 46 60 16"
                        stroke="var(--evf-ink)"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                      <path
                        d="M53.5 84 C36 81 24 72 17 62 C30 65 42 71 53.5 78 Z"
                        fill="var(--evf-sage)"
                        fillOpacity="0.9"
                      />
                      <path
                        d="M54 67 C39 64 28 56 22 46 C34 49 45 55 54 62 Z"
                        fill="var(--evf-aqua)"
                        fillOpacity="0.88"
                      />
                      <path
                        d="M56 50 C44 47 36 40 31 32 C41 35 49 40 56 46 Z"
                        fill="var(--evf-blue)"
                        fillOpacity="0.82"
                      />
                      <path
                        d="M54 80 C72 76 83 68 91 58 C78 61 66 67 54 74 Z"
                        fill="var(--evf-aqua)"
                        fillOpacity="0.9"
                      />
                      <path
                        d="M55 63 C71 59 81 51 87 42 C75 45 65 51 55 58 Z"
                        fill="var(--evf-sage)"
                        fillOpacity="0.88"
                      />
                      <path
                        d="M57 46 C70 43 78 36 83 28 C73 31 65 36 57 42 Z"
                        fill="var(--evf-yellow)"
                        fillOpacity="0.86"
                      />
                      <rect
                        x="40"
                        y="89"
                        width="28"
                        height="6"
                        rx="1.5"
                        transform="rotate(-6 40 89)"
                        fill="var(--evf-bg-elevated)"
                        stroke="var(--evf-rule-strong)"
                        strokeWidth="0.9"
                      />
                      <circle cx="60" cy="14" r="3.4" fill="var(--evf-red)" />
                    </svg>
                  </div>
                  <div className="min-w-0 space-y-3 sm:col-span-7">
                    <p className="text-sm leading-relaxed text-[var(--evf-ink-sub)]">
                      {isZh ? activePlate.note.zh : activePlate.note.en}
                    </p>
                    <div className="space-y-1.5 border-t border-[var(--evf-rule-faint)] pt-2.5">
                      <div className="evf-display text-lg font-medium text-[var(--evf-ink)]">
                        Newsreader · {isZh ? "植物志衬线刊头" : "Botanical Display Serif"}
                      </div>
                      <div className="text-xs text-[var(--evf-ink-sub)]">
                        Source Sans 3 + Noto Sans SC ·{" "}
                        {isZh ? "高开口度护眼正文体" : "Open-aperture prose UI sans"}
                      </div>
                      <div className="evf-mono text-xs text-[var(--evf-aqua-text)]">
                        IBM Plex Mono · 1,420m · 92% RH · BRY-104
                      </div>
                    </div>
                  </div>
                </div>
              </EvfSpecimenFrame>
            </div>

            <div className="min-w-0 space-y-4 lg:col-span-5">
              <EvfHumidityGauge
                humidity={simHumidity}
                shade={simShade}
                locale={locale}
                label={isZh ? "交互式微气候模拟器" : "Interactive Micro-Climate Gauge"}
              />

              <section className="evf-card space-y-4 p-5">
                <h2 className="evf-display text-base font-semibold text-[var(--evf-ink)]">
                  {isZh ? "拖动调节湿度与郁闭度" : "Simulate Micro-Habitat Readings"}
                </h2>
                <div className="space-y-3">
                  <label className="block space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[var(--evf-ink-sub)]">
                        {isZh ? "相对空气湿度 (RH)" : "Relative Humidity (RH)"}
                      </span>
                      <span className="evf-mono font-semibold text-[var(--evf-aqua-text)]">
                        {simHumidity}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={38}
                      max={99}
                      value={simHumidity}
                      onChange={(e) => setSimHumidity(Number(e.target.value))}
                      className="w-full accent-[var(--evf-aqua)]"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[var(--evf-ink-sub)]">
                        {isZh ? "林冠散射郁闭度" : "Canopy Diffuse Shade"}
                      </span>
                      <span className="evf-mono font-semibold text-[var(--evf-sage-text)]">
                        {simShade}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={20}
                      max={96}
                      value={simShade}
                      onChange={(e) => setSimShade(Number(e.target.value))}
                      className="w-full accent-[var(--evf-sage)]"
                    />
                  </label>
                </div>
              </section>
            </div>
          </div>
        ) : null}

        {/* TAB 3: 7-State Accessible Controls */}
        {tab === "controls" ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <section className="evf-card min-w-0 space-y-4 p-5">
              <h2 className="evf-display text-base font-semibold text-[var(--evf-ink)]">
                {isZh ? "七态护眼按钮与语义徽章" : "7-State Low-Strain Buttons & Badges"}
              </h2>
              <div className="flex flex-wrap gap-2.5">
                <EvfButton variant="sage" loading={loading} onClick={runSave}>
                  <EvfIcon icon={Leaf} size="xs" />
                  {isZh ? "归档标本" : "Archive"}
                </EvfButton>
                <EvfButton variant="aqua">{isZh ? "湿度校准" : "Calibrate"}</EvfButton>
                <EvfButton variant="yellow">{isZh ? "加注标签" : "Annotate"}</EvfButton>
                <EvfButton variant="surface">{isZh ? "次级表面" : "Surface"}</EvfButton>
                <EvfButton variant="outline">{isZh ? "细线描边" : "Outline"}</EvfButton>
                <EvfButton variant="danger">{isZh ? "移出样本" : "Discard"}</EvfButton>
                <EvfButton variant="sage" disabled>
                  {isZh ? "禁用态" : "Disabled"}
                </EvfButton>
              </div>

              <div className="space-y-2 border-t border-[var(--evf-rule)] pt-4">
                <div className="evf-mono text-[11px] uppercase tracking-[0.09em] text-[var(--evf-ink-muted)]">
                  {isZh ? "八类林地语义徽章" : "Forest Semantic Badges"}
                </div>
                <div className="flex flex-wrap gap-2">
                  <EvfBadge tone="sage">{isZh ? "苔原繁茂" : "Sage Thriving"}</EvfBadge>
                  <EvfBadge tone="aqua">{isZh ? "林泉高湿" : "Aqua Moist"}</EvfBadge>
                  <EvfBadge tone="blue">{isZh ? "溪涧沉水" : "Riparian"}</EvfBadge>
                  <EvfBadge tone="yellow">{isZh ? "孢蒴成熟" : "Amber Spore"}</EvfBadge>
                  <EvfBadge tone="orange">{isZh ? "倒木附生" : "Bark Zone"}</EvfBadge>
                  <EvfBadge tone="red">{isZh ? "干旱警示" : "Arid Watch"}</EvfBadge>
                  <EvfBadge tone="purple">{isZh ? "珍稀物种" : "Rare Taxon"}</EvfBadge>
                  <EvfBadge tone="neutral">{isZh ? "已压制" : "Archived"}</EvfBadge>
                </div>
              </div>

              <div className="divide-y divide-[var(--evf-rule-faint)] border-t border-[var(--evf-rule)] pt-2">
                <EvfToggle
                  checked={softReading}
                  onChange={setSoftReading}
                  label={isZh ? "柔雾低眩光长读模式" : "Soft Low-Glare Reading"}
                  description={
                    isZh
                      ? "保持暖米墨阶与静谧边框，缓解夜间连续阅读疲劳。"
                      : "Keeps warm cream ink and gentle dividers calm during night sessions."
                  }
                />
                <EvfToggle
                  checked={parchmentDay}
                  onChange={setParchmentDay}
                  label={isZh ? "白昼自动切换暖羊皮纸" : "Daylight Parchment Paper"}
                  description={
                    isZh
                      ? "随环境光照柔和过渡至 #fdf6e3 未漂白草纸底色。"
                      : "Shifts daytime views to unbleached #fdf6e3 field rag parchment."
                  }
                />
                <EvfToggle
                  checked={aquaLinks}
                  onChange={setAquaLinks}
                  label={isZh ? "林泉青双向链接标记" : "Aqua Wiki Backlink Accent"}
                  description={
                    isZh
                      ? "用柔和林泉青区分笔记交叉引用。"
                      : "Distinguishes specimen cross-links in calm spring aqua."
                  }
                />
              </div>
            </section>

            <section className="evf-card min-w-0 space-y-4 p-5">
              <h2 className="evf-display text-base font-semibold text-[var(--evf-ink)]">
                {isZh ? "标本编号实时校验与状态" : "Accession Input & Validation States"}
              </h2>
              <EvfInput
                label={isZh ? "馆藏编号（编辑触发赤陶告警）" : "Accession ID (Edit to Test Error)"}
                value={voucherCode}
                onChange={(e) => checkVoucher(e.target.value)}
                error={voucherError}
                hint={
                  isZh
                    ? "输入非 BRY- 数字格式即可预览赤陶红校验提示。"
                    : "Remove the BRY- prefix to preview accessible Terracotta validation."
                }
              />
              <div className="flex flex-wrap gap-2">
                <EvfButton size="sm" variant="surface" onClick={() => checkVoucher("BAD")}>
                  {isZh ? "触发赤陶告警" : "Trigger Alert"}
                </EvfButton>
                <EvfButton size="sm" variant="outline" onClick={() => checkVoucher("BRY-104")}>
                  <EvfIcon icon={RotateCcw} size="xs" />
                  {isZh ? "恢复有效编号" : "Restore Valid"}
                </EvfButton>
              </div>
              <div className="border-t border-[var(--evf-rule-faint)] pt-4">
                <EvfInput
                  label={isZh ? "只读归档柜号（禁用态示例）" : "Archive Cabinet (Disabled State)"}
                  value="CABINET-N4 · CLOUD FOREST"
                  disabled
                  onChange={() => {}}
                />
              </div>
              <div className="evf-panel-deep flex items-center justify-between gap-3 p-3.5 text-xs">
                <div className="flex items-center gap-2 text-[var(--evf-ink-sub)]">
                  <EvfIcon icon={Eye} size="sm" className="text-[var(--evf-sage-text)]" />
                  <span>
                    {isZh
                      ? `当前已启用 ${[softReading, parchmentDay, aquaLinks].filter(Boolean).length} / 3 项护眼开关`
                      : `${[softReading, parchmentDay, aquaLinks].filter(Boolean).length} / 3 eye-comfort options enabled`}
                  </span>
                </div>
                <EvfBadge tone="aqua">{isZh ? "无眩光" : "CALM"}</EvfBadge>
              </div>
            </section>
          </div>
        ) : null}

        {/* TAB 4: 1.6px Botanical Icons & Canopy Motion Lab */}
        {tab === "motion" ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <section className="evf-card min-w-0 space-y-4 p-5 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="evf-display text-base font-semibold text-[var(--evf-ink)]">
                    {isZh ? "1.6px 植物志图标组" : "1.6px Botanical Icon Suite"}
                  </h2>
                  <p className="mt-0.5 text-xs text-[var(--evf-ink-muted)]">
                    {isZh
                      ? "按尺寸微调笔宽（14px/1.7px · 16–18px/1.6px · 22px/1.5px），匹配 Newsreader 衬线质感。"
                      : "Optical stroke calibration across xs (14px), sm (16px), md (18px), and lg (22px)."}
                  </p>
                </div>
                <EvfTabs
                  value={iconScale}
                  onChange={setIconScale}
                  items={[
                    { id: "xs", label: "XS 14" },
                    { id: "sm", label: "SM 16" },
                    { id: "md", label: "MD 18" },
                    { id: "lg", label: "LG 22" },
                  ]}
                />
              </div>

              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-6">
                {ICON_SUITE.map((item) => (
                  <div
                    key={item.label}
                    style={{ borderRadius: "var(--evf-radius-ctrl)" }}
                    className="evf-transition flex flex-col items-center gap-2 border border-[var(--evf-rule)] bg-[var(--evf-bg-deep)] p-3 hover:border-[var(--evf-sage)]"
                  >
                    <EvfIcon
                      icon={item.icon}
                      size={iconScale}
                      className="text-[var(--evf-sage-text)]"
                    />
                    <span className="evf-mono text-[10.5px] text-[var(--evf-ink-muted)]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="evf-card min-w-0 space-y-4 p-5 lg:col-span-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="evf-display text-base font-semibold text-[var(--evf-ink)]">
                  {isZh ? "林荫落叶动效台" : "Canopy Motion Lab"}
                </h2>
                <EvfButton size="sm" variant="surface" onClick={() => setReplayKey((k) => k + 1)}>
                  <EvfIcon icon={Check} size="xs" />
                  {isZh ? "重播落定" : "Replay"}
                </EvfButton>
              </div>

              <div
                key={replayKey}
                className="evf-canopy-settle evf-panel-deep flex items-center justify-between gap-3 p-4"
              >
                <div className="min-w-0">
                  <div className="text-sm font-medium text-[var(--evf-ink)]">
                    {isZh ? "380ms 林地柔缓落定" : "380ms Unhurried Canopy Settle"}
                  </div>
                  <p className="evf-mono mt-1 text-xs text-[var(--evf-ink-muted)]">
                    cubic-bezier(0.22, 1, 0.36, 1)
                  </p>
                </div>
                <EvfLoader size="sm" label={isZh ? "压制中" : "Pressing"} />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="evf-panel-deep space-y-1.5 p-3">
                  <div className="flex items-center gap-2">
                    <span className="evf-spore-pulse h-2.5 w-2.5 rounded-full bg-[var(--evf-aqua)]" />
                    <span className="evf-mono text-[11px] font-semibold text-[var(--evf-ink)]">
                      evf-spore-pulse
                    </span>
                  </div>
                  <p className="text-[11px] text-[var(--evf-ink-muted)]">
                    {isZh ? "3.2s 雾林静谧呼吸" : "3.2s ambient mist breath"}
                  </p>
                </div>
                <div className="evf-panel-deep space-y-1.5 p-3">
                  <div className="flex items-center gap-2">
                    <EvfIcon
                      icon={Sparkles}
                      size="xs"
                      className="evf-frond-sway text-[var(--evf-sage-text)]"
                    />
                    <span className="evf-mono text-[11px] font-semibold text-[var(--evf-ink)]">
                      evf-frond-sway
                    </span>
                  </div>
                  <p className="text-[11px] text-[var(--evf-ink-muted)]">
                    {isZh ? "5.4s 微风蕨叶轻摆" : "5.4s gentle frond sway"}
                  </p>
                </div>
              </div>

              <div className="evf-mono grid grid-cols-3 gap-2 border-t border-[var(--evf-rule-faint)] pt-3 text-[11px]">
                <div>
                  <div className="text-[var(--evf-ink-muted)]">Tap</div>
                  <div className="font-semibold text-[var(--evf-sage-text)]">140ms</div>
                </div>
                <div>
                  <div className="text-[var(--evf-ink-muted)]">Glide</div>
                  <div className="font-semibold text-[var(--evf-aqua-text)]">230ms</div>
                </div>
                <div>
                  <div className="text-[var(--evf-ink-muted)]">Settle</div>
                  <div className="font-semibold text-[var(--evf-yellow-text)]">380ms</div>
                </div>
              </div>
            </section>
          </div>
        ) : null}
      </div>
    </div>
  );
}
