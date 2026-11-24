import {
  Activity,
  AlertCircle,
  Check,
  Compass,
  Copy,
  Cpu,
  Eye,
  Gauge,
  Layers,
  Mountain,
  Radio,
  RotateCcw,
  Satellite,
  ShieldCheck,
  Snowflake,
  Terminal,
  Thermometer,
  Wind,
} from "lucide-react";
import * as React from "react";

export type NraLocale = "zh" | "en";
export type NraIconSize = "xs" | "sm" | "md" | "lg";
export type NraBadgeTone =
  | "frost"
  | "mint"
  | "green"
  | "amber"
  | "orange"
  | "red"
  | "purple"
  | "neutral";
export type NraYamlTone =
  | "plain"
  | "frost"
  | "mint"
  | "glacier"
  | "green"
  | "amber"
  | "orange"
  | "red"
  | "purple"
  | "muted";

export type NraNordFamily = "polar-night" | "snow-storm" | "frost" | "aurora";

export interface NraNordSwatch {
  id: string;
  index: number;
  family: NraNordFamily;
  hex: string;
  cssVar: string;
  base16: string;
  nameZh: string;
  nameEn: string;
  roleZh: string;
  roleEn: string;
}

export const NRA_NORD_SWATCHES: NraNordSwatch[] = [
  {
    id: "nord0",
    index: 0,
    family: "polar-night",
    hex: "#2e3440",
    cssVar: "--nra-nord0",
    base16: "base00",
    nameZh: "极夜零阶 · 原点画布",
    nameEn: "Polar Night 0 · Origin Canvas",
    roleZh: "深色默认底层画布，消除纯黑眩光与 OLED 晕染。",
    roleEn: "Primary dark observatory canvas eliminating pure-black halation.",
  },
  {
    id: "nord1",
    index: 1,
    family: "polar-night",
    hex: "#3b4252",
    cssVar: "--nra-nord1",
    base16: "base01",
    nameZh: "极夜一阶 · 卡片表面",
    nameEn: "Polar Night 1 · Elevated Sheet",
    roleZh: "主容器卡片、遥测工作面板与表单表面。",
    roleEn: "Primary 6px cards, telemetry sheets, and station consoles.",
  },
  {
    id: "nord2",
    index: 2,
    family: "polar-night",
    hex: "#434c5e",
    cssVar: "--nra-nord2",
    base16: "base02",
    nameZh: "极夜二阶 · 选中轨道",
    nameEn: "Polar Night 2 · Selection Track",
    roleZh: "激活行底色、分段标签轨道与 1px 暗色分隔线。",
    roleEn: "Active row highlights, segmented tab tracks, and 1px dark rules.",
  },
  {
    id: "nord3",
    index: 3,
    family: "polar-night",
    hex: "#4c566a",
    cssVar: "--nra-nord3",
    base16: "base03",
    nameZh: "极夜三阶 · 注释与标尺",
    nameEn: "Polar Night 3 · Reticle & Guide",
    roleZh: "代码缩进参考线、不可见字符与高对比边框参考（小字文本改用 AA 校准阶）。",
    roleEn: "Indent guides, subtle grid ticks, and structural borders (use AA ink for body text).",
  },
  {
    id: "nord4",
    index: 4,
    family: "snow-storm",
    hex: "#d8dee9",
    cssVar: "--nra-nord4",
    base16: "base05",
    nameZh: "风雪四阶 · 柔和正文墨",
    nameEn: "Snow Storm 4 · Soft Snow Ink",
    roleZh: "极夜模式下长文次级正文与代码变量默认前景色。",
    roleEn: "Primary body prose and calm code foreground over Polar Night.",
  },
  {
    id: "nord5",
    index: 5,
    family: "snow-storm",
    hex: "#e5e9f0",
    cssVar: "--nra-nord5",
    base16: "base06",
    nameZh: "风雪五阶 · 日间次表面",
    nameEn: "Snow Storm 5 · Overcast Track",
    roleZh: "浅色风雪模式的表头轨道、标签底托与次级面板。",
    roleEn: "Daylight table headers, segmented tracks, and elevated snow wells.",
  },
  {
    id: "nord6",
    index: 6,
    family: "snow-storm",
    hex: "#eceff4",
    cssVar: "--nra-nord6",
    base16: "base07",
    nameZh: "风雪六阶 · 纯净雪原",
    nameEn: "Snow Storm 6 · Arctic Snowfield",
    roleZh: "极夜模式标题高光墨色，以及风雪浅色模式主画布底色。",
    roleEn: "Polar Night focal heading ink and Snow Storm light canvas origin.",
  },
  {
    id: "nord7",
    index: 7,
    family: "frost",
    hex: "#8fbcbb",
    cssVar: "--nra-nord7",
    base16: "base0C",
    nameZh: "冰霜七阶 · 冰原冻青",
    nameEn: "Frost 7 · Frozen Glacier Mint",
    roleZh: "类定义、冰川水文指标与极光过渡谱带。",
    roleEn: "Classes, glacial hydrology markers, and soft aurora transitions.",
  },
  {
    id: "nord8",
    index: 8,
    family: "frost",
    hex: "#88c0d0",
    cssVar: "--nra-nord8",
    base16: "base08*",
    nameZh: "冰霜八阶 · 冰晶霜青",
    nameEn: "Frost 8 · Pure Ice Crystal",
    roleZh: "Nord 标志性主焦点色：键盘聚焦环、激活选项卡与核心 CTA。",
    roleEn: "Signature Nord primary focus: focus rings, active tabs, and primary actions.",
  },
  {
    id: "nord9",
    index: 9,
    family: "frost",
    hex: "#81a1c1",
    cssVar: "--nra-nord9",
    base16: "base0D",
    nameZh: "冰霜九阶 · 极海蓝灰",
    nameEn: "Frost 9 · Arctic Sea Slate",
    roleZh: "语言关键字、运算符与次级结构图表系列。",
    roleEn: "Syntax keywords, operators, and calm secondary data series.",
  },
  {
    id: "nord10",
    index: 10,
    family: "frost",
    hex: "#5e81ac",
    cssVar: "--nra-nord10",
    base16: "base0A*",
    nameZh: "冰霜十阶 · 深邃峡湾蓝",
    nameEn: "Frost 10 · Deep Fjord Blue",
    roleZh: "浅色模式激活边框、深海结构按钮与编译宏标识。",
    roleEn: "Daylight active borders, structural Fjord buttons, and preprocessor pragmas.",
  },
  {
    id: "nord11",
    index: 11,
    family: "aurora",
    hex: "#bf616a",
    cssVar: "--nra-nord11",
    base16: "base08",
    nameZh: "极光十一 · 极地赤红",
    nameEn: "Aurora 11 · Polar Crimson",
    roleZh: "校验错误边界、暴雪中断告警与危险中断动作。",
    roleEn: "Validation error borders, blizzard link interrupts, and destructive actions.",
  },
  {
    id: "nord12",
    index: 12,
    family: "aurora",
    hex: "#d08770",
    cssVar: "--nra-nord12",
    base16: "base09",
    nameZh: "极光十二 · 冻土赤橙",
    nameEn: "Aurora 12 · Permafrost Amber-Orange",
    roleZh: "热漂移预警、注释注解与低温电池退化提示。",
    roleEn: "Thermal drift advisories, annotations, and cold-battery degradation flags.",
  },
  {
    id: "nord13",
    index: 13,
    family: "aurora",
    hex: "#ebcb8b",
    cssVar: "--nra-nord13",
    base16: "base0A",
    nameZh: "极光十三 · 暮光琥珀",
    nameEn: "Aurora 13 · Twilight Ochre",
    roleZh: "阵风警戒、火山灰标记层与转义字符语义。",
    roleEn: "Katabatic wind watch, tephra core markers, and escape sequences.",
  },
  {
    id: "nord14",
    index: 14,
    family: "aurora",
    hex: "#a3be8c",
    cssVar: "--nra-nord14",
    base16: "base0B",
    nameZh: "极光十四 · 氧谱极光绿",
    nameEn: "Aurora 14 · 557.7nm Aurora Sage",
    roleZh: "稳态传感回执、字符串字面量与 557.7nm 绿光氧谱曲线。",
    roleEn: "Nominal telemetry states, string literals, and 557.7nm oxygen emission arcs.",
  },
  {
    id: "nord15",
    index: 15,
    family: "aurora",
    hex: "#b48ead",
    cssVar: "--nra-nord15",
    base16: "base0E",
    nameZh: "极光十五 · 电离层丁香紫",
    nameEn: "Aurora 15 · Ionosphere Mauve",
    roleZh: "数字常量、630nm 高空电离层回波与共轭站标签。",
    roleEn: "Numeric literals, 630nm F-region ionosphere echoes, and conjugate tags.",
  },
];

export interface NraYamlToken {
  text: string;
  tone?: NraYamlTone;
}

export interface NraYamlLine {
  tokens: NraYamlToken[];
}

/**
 * Clean-room Svalbard Field Desk polar compass emblem.
 */
export function NraCompassMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect
        x="2"
        y="2"
        width="32"
        height="32"
        rx="6"
        fill="var(--nra-bg-deep)"
        stroke="var(--nra-rule-strong)"
        strokeWidth="1.4"
      />
      <circle
        cx="18"
        cy="18"
        r="10.5"
        stroke="var(--nra-frost)"
        strokeWidth="1.3"
        strokeDasharray="2.5 2.5"
      />
      <path
        d="M18 6.5L21.2 18L18 29.5L14.8 18L18 6.5Z"
        fill="var(--nra-frost-soft)"
        stroke="var(--nra-frost)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M18 6.5L21.2 18H14.8L18 6.5Z" fill="var(--nra-frost)" fillOpacity="0.82" />
      <circle
        cx="18"
        cy="18"
        r="2"
        fill="var(--nra-bg-deep)"
        stroke="var(--nra-aurora-green)"
        strokeWidth="1.4"
      />
    </svg>
  );
}

const NRA_ICON_SPEC: Record<NraIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.6 },
  sm: { px: 16, stroke: 1.5 },
  md: { px: 18, stroke: 1.5 },
  lg: { px: 22, stroke: 1.4 },
};

export function NraIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: NraIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = NRA_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function NraLoader({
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
      className={`nra-mono inline-flex items-center gap-2 text-xs text-[var(--nra-frost-text)] ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`nra-beacon-spin shrink-0 ${dim}`}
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

export interface NraButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "frost" | "fjord" | "green" | "danger" | "surface" | "outline";
  size?: "sm" | "md";
  loading?: boolean;
}

export function NraButton({
  variant = "frost",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: NraButtonProps) {
  const sizeClass = size === "sm" ? "h-9 px-3.5 text-xs" : "h-10 px-4 text-xs";
  const variantClass: Record<NonNullable<NraButtonProps["variant"]>, string> = {
    frost:
      "border border-[var(--nra-frost-fill)] bg-[var(--nra-frost-fill)] text-[var(--nra-on-frost)] hover:opacity-90 active:scale-[0.99]",
    fjord:
      "border border-[var(--nra-fjord-fill)] bg-[var(--nra-fjord-fill)] text-[var(--nra-on-fjord)] hover:opacity-90 active:scale-[0.99]",
    green:
      "border border-[var(--nra-aurora-green-fill)] bg-[var(--nra-aurora-green-fill)] text-[var(--nra-on-green)] hover:opacity-90 active:scale-[0.99]",
    danger:
      "border border-[var(--nra-aurora-red-fill)] bg-[var(--nra-aurora-red-fill)] text-[var(--nra-on-red)] hover:opacity-90 active:scale-[0.99]",
    surface:
      "border border-[var(--nra-rule-strong)] bg-[var(--nra-bg-elevated)] text-[var(--nra-ink)] hover:border-[var(--nra-frost)] hover:text-[var(--nra-frost-text)]",
    outline:
      "border border-[var(--nra-rule-strong)] bg-transparent text-[var(--nra-ink)] hover:border-[var(--nra-frost)] hover:text-[var(--nra-frost-text)]",
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{ borderRadius: "var(--nra-radius-ctrl)" }}
      className={[
        "nra-transition inline-flex cursor-pointer select-none items-center justify-center gap-1.5 font-semibold whitespace-nowrap",
        variantClass[variant],
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nra-frost)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <NraLoader size="xs" className="text-current" /> : null}
      {children}
    </button>
  );
}

export function NraBadge({
  tone = "frost",
  children,
  className = "",
}: {
  tone?: NraBadgeTone;
  children: React.ReactNode;
  className?: string;
}) {
  const toneClass: Record<NraBadgeTone, string> = {
    frost: "border-[var(--nra-frost)]/40 bg-[var(--nra-frost-soft)] text-[var(--nra-frost-text)]",
    mint: "border-[var(--nra-frost-mint)]/45 bg-[var(--nra-frost-mint-soft)] text-[var(--nra-frost-mint-text)]",
    green:
      "border-[var(--nra-aurora-green)]/40 bg-[var(--nra-aurora-green-soft)] text-[var(--nra-aurora-green-text)]",
    amber:
      "border-[var(--nra-aurora-amber)]/45 bg-[var(--nra-aurora-amber-soft)] text-[var(--nra-aurora-amber-text)]",
    orange:
      "border-[var(--nra-aurora-orange)]/45 bg-[var(--nra-aurora-orange-soft)] text-[var(--nra-aurora-orange-text)]",
    red: "border-[var(--nra-aurora-red)]/45 bg-[var(--nra-aurora-red-soft)] text-[var(--nra-aurora-red-text)]",
    purple:
      "border-[var(--nra-aurora-purple)]/45 bg-[var(--nra-aurora-purple-soft)] text-[var(--nra-aurora-purple-text)]",
    neutral:
      "border-[var(--nra-rule-strong)] bg-[var(--nra-bg-elevated)] text-[var(--nra-ink-sub)]",
  };

  return (
    <span
      style={{ borderRadius: "var(--nra-radius-pill)" }}
      className={`nra-mono inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap ${toneClass[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export interface NraInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export function NraInput({ label, hint, error, id, className = "", ...props }: NraInputProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const errId = `${inputId}-err`;

  return (
    <div className="min-w-0 space-y-1.5">
      {label ? (
        <label htmlFor={inputId} className="block text-xs font-medium text-[var(--nra-ink-sub)]">
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : undefined}
        style={{ borderRadius: "var(--nra-radius-ctrl)" }}
        className={[
          "nra-transition h-10 w-full border px-3 text-sm text-[var(--nra-ink)] placeholder:text-[var(--nra-ink-muted)]",
          error
            ? "border-[var(--nra-aurora-red)] bg-[var(--nra-aurora-red-soft)]"
            : "border-[var(--nra-rule-strong)] bg-[var(--nra-bg-deep)] hover:border-[var(--nra-frost)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nra-frost)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          className="flex items-center gap-1.5 text-xs font-medium text-[var(--nra-aurora-red-text)]"
        >
          <NraIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p className="text-xs text-[var(--nra-ink-muted)]">{hint}</p>
      ) : null}
    </div>
  );
}

export function NraToggle({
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
        <div className="text-sm font-medium text-[var(--nra-ink)]">{label}</div>
        {description ? (
          <p className="text-xs leading-relaxed text-[var(--nra-ink-muted)]">{description}</p>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        style={{ borderRadius: "var(--nra-radius-pill)" }}
        className={[
          "nra-transition relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5",
          checked
            ? "border-[var(--nra-frost-fill)] bg-[var(--nra-frost-fill)]"
            : "border-[var(--nra-rule-strong)] bg-[var(--nra-bg-elevated)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nra-frost)]",
        ].join(" ")}
      >
        <span
          style={{ borderRadius: "var(--nra-radius-pill)" }}
          className={[
            "nra-transition block h-4 w-4",
            checked
              ? "translate-x-5 bg-[var(--nra-on-frost)]"
              : "translate-x-0.5 bg-[var(--nra-ink-muted)]",
          ].join(" ")}
        />
      </button>
    </div>
  );
}

export function NraTabs<T extends string>({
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
      style={{ borderRadius: "var(--nra-radius-ctrl)" }}
      className="inline-flex max-w-full flex-wrap items-center gap-1 border border-[var(--nra-rule)] bg-[var(--nra-bg-deep)] p-1"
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
            style={{ borderRadius: "var(--nra-radius-ctrl)" }}
            className={[
              "nra-transition inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-xs font-medium whitespace-nowrap",
              active
                ? "bg-[var(--nra-bg-surface)] text-[var(--nra-frost-text)] ring-1 ring-[var(--nra-frost)]/45"
                : "text-[var(--nra-ink-sub)] hover:text-[var(--nra-ink)]",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nra-frost)]",
            ].join(" ")}
          >
            <span>{item.label}</span>
            {typeof item.count === "number" ? (
              <span className="nra-mono text-[11px] text-[var(--nra-ink-muted)]">{item.count}</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

const NRA_YAML_TONE_CLASS: Record<NraYamlTone, string> = {
  plain: "text-[var(--nra-ink)]",
  frost: "text-[var(--nra-frost-text)]",
  mint: "text-[var(--nra-frost-mint-text)]",
  glacier: "text-[var(--nra-glacier-text)]",
  green: "text-[var(--nra-aurora-green-text)]",
  amber: "text-[var(--nra-aurora-amber-text)]",
  orange: "text-[var(--nra-aurora-orange-text)]",
  red: "text-[var(--nra-aurora-red-text)]",
  purple: "text-[var(--nra-aurora-purple-text)]",
  muted: "text-[var(--nra-ink-muted)]",
};

export function NraYamlWindow({
  filename,
  tag,
  lines,
}: {
  filename: string;
  tag?: string;
  lines: NraYamlLine[];
}) {
  return (
    <div className="nra-panel-deep min-w-0 overflow-hidden">
      <div className="flex items-center justify-between gap-2 border-b border-[var(--nra-rule)] bg-[var(--nra-bg-elevated)] px-3.5 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <NraIcon icon={Terminal} size="xs" className="text-[var(--nra-frost-text)]" />
          <span className="nra-mono truncate text-xs font-medium text-[var(--nra-ink)]">
            {filename}
          </span>
        </div>
        {tag ? (
          <span className="nra-mono shrink-0 text-[10px] uppercase tracking-[0.12em] text-[var(--nra-frost-text)]">
            {tag}
          </span>
        ) : null}
      </div>
      <div className="nra-mono overflow-x-auto p-3.5 text-xs leading-relaxed">
        <div className="min-w-max space-y-1">
          {lines.map((line, i) => (
            <div key={i} className="flex gap-3">
              <span className="w-5 shrink-0 select-none text-right text-[var(--nra-ink-muted)]">
                {i + 1}
              </span>
              <span className="whitespace-pre">
                {line.tokens.map((tok, j) => (
                  <span key={j} className={NRA_YAML_TONE_CLASS[tok.tone ?? "plain"]}>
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

const FAMILY_META: Array<{
  id: NraNordFamily;
  zh: string;
  en: string;
  range: string;
  tone: NraBadgeTone;
}> = [
  { id: "polar-night", zh: "极夜四阶", en: "Polar Night", range: "0–3", tone: "neutral" },
  { id: "snow-storm", zh: "风雪三阶", en: "Snow Storm", range: "4–6", tone: "neutral" },
  { id: "frost", zh: "冰霜四阶", en: "Frost", range: "7–10", tone: "frost" },
  { id: "aurora", zh: "极光五阶", en: "Aurora", range: "11–15", tone: "green" },
];

/**
 * Interactive 16-Color Nord0–Nord15 Taxonomy Strip & Live Inspector.
 */
export function NraNordTaxonomyStrip({
  locale = "zh",
  selectedId = "nord8",
  onSelect,
}: {
  locale?: NraLocale;
  selectedId?: string;
  onSelect?: (swatch: NraNordSwatch) => void;
}) {
  const isZh = locale === "zh";
  const [internalId, setInternalId] = React.useState(selectedId);
  const [copiedHex, setCopiedHex] = React.useState(false);

  const currentId = onSelect ? selectedId : internalId;
  const active = NRA_NORD_SWATCHES.find((item) => item.id === currentId) ?? NRA_NORD_SWATCHES[8];

  const handlePick = (sw: NraNordSwatch) => {
    setInternalId(sw.id);
    onSelect?.(sw);
    setCopiedHex(false);
  };

  const handleCopyHex = () => {
    setCopiedHex(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(`${active.cssVar}: ${active.hex};`);
    }
    window.setTimeout(() => setCopiedHex(false), 1400);
  };

  return (
    <div className="nra-card min-w-0 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--nra-rule)] bg-[var(--nra-bg-elevated)] px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <span className="nra-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--nra-frost-text)]">
            {isZh ? "NORD0–NORD15 官方十六色全谱" : "NORD0–NORD15 CANONICAL 16-COLOR SHEET"}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {FAMILY_META.map((fam) => (
            <span
              key={fam.id}
              className="nra-mono text-[10px] tracking-[0.06em] text-[var(--nra-ink-muted)]"
            >
              {isZh ? fam.zh : fam.en} ({fam.range})
            </span>
          ))}
        </div>
      </div>

      {/* 4-family grouped 16-swatch strip */}
      <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4">
        {FAMILY_META.map((fam) => {
          const items = NRA_NORD_SWATCHES.filter((s) => s.family === fam.id);
          return (
            <div key={fam.id} className="min-w-0 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="nra-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[var(--nra-ink-sub)]">
                  {isZh ? fam.zh : fam.en}
                </span>
                <span className="nra-mono text-[10px] text-[var(--nra-ink-muted)]">
                  nord{fam.range}
                </span>
              </div>
              <div className="flex gap-1.5">
                {items.map((sw) => {
                  const isSelected = sw.id === active.id;
                  return (
                    <button
                      key={sw.id}
                      type="button"
                      aria-pressed={isSelected}
                      aria-label={`${sw.id} ${sw.hex}`}
                      onClick={() => handlePick(sw)}
                      style={{
                        borderRadius: "var(--nra-radius-ctrl)",
                        backgroundColor: `var(${sw.cssVar})`,
                      }}
                      className={[
                        "nra-transition group relative h-11 min-w-0 flex-1 cursor-pointer border",
                        isSelected
                          ? "scale-[1.03] border-[var(--nra-ink)] ring-2 ring-[var(--nra-frost)] ring-offset-1 ring-offset-[var(--nra-bg-surface)]"
                          : "border-[var(--nra-rule-strong)]/70 hover:-translate-y-0.5 hover:border-[var(--nra-frost)]",
                        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nra-frost)]",
                      ].join(" ")}
                    >
                      <span className="sr-only">
                        {sw.id} {sw.hex}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="flex justify-between gap-1">
                {items.map((sw) => (
                  <span
                    key={sw.id}
                    className={[
                      "nra-mono flex-1 truncate text-center text-[10px]",
                      sw.id === active.id
                        ? "font-semibold text-[var(--nra-frost-text)]"
                        : "text-[var(--nra-ink-muted)]",
                    ].join(" ")}
                  >
                    n{sw.index}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Live Selected Swatch Instrument Readout */}
      <div className="flex flex-col gap-3 border-t border-[var(--nra-rule)] bg-[var(--nra-bg-deep)] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <div
            style={{
              backgroundColor: `var(${active.cssVar})`,
              borderRadius: "var(--nra-radius-ctrl)",
            }}
            className="h-10 w-10 shrink-0 border border-[var(--nra-rule-strong)]"
            aria-hidden="true"
          />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="nra-display text-sm font-bold text-[var(--nra-ink)]">
                {active.id}
              </span>
              <span className="nra-mono text-xs font-semibold text-[var(--nra-frost-text)]">
                {active.hex.toUpperCase()}
              </span>
              <span className="nra-mono text-[11px] text-[var(--nra-ink-muted)]">
                var({active.cssVar}) · {active.base16}
              </span>
            </div>
            <p className="mt-0.5 truncate text-xs text-[var(--nra-ink-sub)]">
              {isZh ? `${active.nameZh} — ${active.roleZh}` : `${active.nameEn} — ${active.roleEn}`}
            </p>
          </div>
        </div>
        <NraButton size="sm" variant="surface" onClick={handleCopyHex} className="shrink-0">
          <NraIcon icon={copiedHex ? Check : Copy} size="xs" />
          {copiedHex ? (isZh ? "已复制 Token" : "Copied Token") : isZh ? "复制变量" : "Copy Var"}
        </NraButton>
      </div>
    </div>
  );
}

/**
 * Calibrated SVG Aurora 557.7nm Sparkline & Flux Waveform.
 */
export function NraAuroraSparkline({
  series,
  label,
  unit = "kR",
  tone = "green",
}: {
  series: number[];
  label: string;
  unit?: string;
  tone?: "frost" | "green" | "amber" | "purple";
}) {
  const strokeVar =
    tone === "frost"
      ? "var(--nra-frost)"
      : tone === "amber"
        ? "var(--nra-aurora-amber)"
        : tone === "purple"
          ? "var(--nra-aurora-purple)"
          : "var(--nra-aurora-green)";

  const softVar =
    tone === "frost"
      ? "var(--nra-frost-soft)"
      : tone === "amber"
        ? "var(--nra-aurora-amber-soft)"
        : tone === "purple"
          ? "var(--nra-aurora-purple-soft)"
          : "var(--nra-aurora-green-soft)";

  const max = Math.max(...series, 1);
  const min = Math.min(...series, 0);
  const span = Math.max(max - min, 0.01);
  const width = 260;
  const height = 74;
  const padX = 6;
  const padY = 10;

  const coords = series.map((val, idx) => {
    const x = padX + (idx / Math.max(series.length - 1, 1)) * (width - padX * 2);
    const y = height - padY - ((val - min) / span) * (height - padY * 2);
    return { x, y, val };
  });

  const linePath = coords
    .map((pt, i) => `${i === 0 ? "M" : "L"}${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(" ");
  const areaPath = `${linePath} L${coords[coords.length - 1]?.x.toFixed(1) ?? width} ${height - 2} L${coords[0]?.x.toFixed(1) ?? 0} ${height - 2} Z`;
  const peak = coords.reduce((best, cur) => (cur.val > best.val ? cur : best), coords[0]);
  const latest = series[series.length - 1] ?? 0;

  return (
    <div className="nra-panel-deep min-w-0 space-y-2 p-3.5">
      <div className="flex items-center justify-between gap-2">
        <span className="nra-mono truncate text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--nra-ink-muted)]">
          {label}
        </span>
        <span className="nra-mono shrink-0 text-xs font-semibold text-[var(--nra-ink)]">
          {latest.toFixed(2)} {unit}
        </span>
      </div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        fill="none"
        className="h-[74px] w-full"
        aria-hidden="true"
      >
        <line
          x1="0"
          y1={height * 0.25}
          x2={width}
          y2={height * 0.25}
          stroke="var(--nra-rule-faint)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <line
          x1="0"
          y1={height * 0.55}
          x2={width}
          y2={height * 0.55}
          stroke="var(--nra-rule-faint)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <line
          x1="0"
          y1={height * 0.85}
          x2={width}
          y2={height * 0.85}
          stroke="var(--nra-rule)"
          strokeWidth="1"
        />
        <path d={areaPath} fill={softVar} />
        <path
          d={linePath}
          stroke={strokeVar}
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {peak ? (
          <g>
            <circle cx={peak.x} cy={peak.y} r="3.2" fill={strokeVar} />
            <circle cx={peak.x} cy={peak.y} r="6" stroke={strokeVar} strokeOpacity="0.35" />
          </g>
        ) : null}
      </svg>
      <div className="flex items-center justify-between font-mono text-[10px] text-[var(--nra-ink-muted)]">
        <span>MIN {min.toFixed(1)}</span>
        <span>
          PEAK {max.toFixed(1)} {unit}
        </span>
      </div>
    </div>
  );
}

/**
 * Dual-Polarity Specimen Comparator rendering Polar Night (#2e3440) and Snow Storm (#eceff4) side by side.
 */
export function NraPolarityComparator({ locale = "zh" }: { locale?: NraLocale }) {
  const isZh = locale === "zh";

  const panes = [
    {
      id: "polar",
      scopeClass: "nra-specimen-polar",
      title: isZh ? "Polar Night · 极夜深色" : "Polar Night · Nocturnal",
      code: "nord0 #2E3440 · nord1 #3B4252",
      ratio: "NOCTURNAL · 78°N",
      badge: isZh ? "极夜观测" : "POLAR NIGHT",
      sampleTitle: isZh ? "新奥尔松 78.92°N 冰芯队列" : "Ny-Alesund 78.92°N Core Queue",
      sampleBody: isZh
        ? "以 Nord0/Nord1 蓝灰阶承接深夜长时读数，避免纯黑眩光。"
        : "Nord0/Nord1 blue-slate steps sustain multi-hour nocturnal clarity without black halation.",
    },
    {
      id: "snow",
      scopeClass: "nra-specimen-snow",
      title: isZh ? "Snow Storm · 风雪日光" : "Snow Storm · Polar Day",
      code: "nord6 #ECEFF4 · nord5 #E5E9F0",
      ratio: "POLAR DAY · 78°N",
      badge: isZh ? "风雪白昼" : "SNOW STORM",
      sampleTitle: isZh ? "极昼冰川地形图与实验手记" : "Polar Day Glacier Chart & Notes",
      sampleBody: isZh
        ? "以 Nord6 漫反射雪白与校准深霜青墨字提供清爽无刺眼日间排印。"
        : "Diffuse Nord6 snowfield paper paired with AA-darkened Frost inks for crisp daylight prose.",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {panes.map((pane) => (
        <div
          key={pane.id}
          style={{
            backgroundColor: "var(--nra-cmp-bg)",
            borderColor: "var(--nra-cmp-rule)",
            borderRadius: "var(--nra-radius-card)",
            color: "var(--nra-cmp-ink)",
          }}
          className={`${pane.scopeClass} min-w-0 space-y-3 border p-4`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              style={{ color: "var(--nra-cmp-frost)" }}
              className="nra-mono text-[11px] font-semibold tracking-[0.08em]"
            >
              {pane.badge}
            </span>
            <span style={{ color: "var(--nra-cmp-ink-muted)" }} className="nra-mono text-[10.5px]">
              {pane.ratio}
            </span>
          </div>

          <div
            style={{
              backgroundColor: "var(--nra-cmp-surface)",
              borderColor: "var(--nra-cmp-rule)",
              borderRadius: "var(--nra-radius-ctrl)",
            }}
            className="space-y-2 border p-3.5"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="nra-display text-sm font-bold">{pane.sampleTitle}</div>
              <span
                style={{ color: "var(--nra-cmp-green)" }}
                className="nra-mono text-[10.5px] font-semibold"
              >
                557.7nm
              </span>
            </div>
            <p style={{ color: "var(--nra-cmp-ink-sub)" }} className="text-xs leading-relaxed">
              {pane.sampleBody}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1 font-mono text-[10.5px]">
              <span style={{ color: "var(--nra-cmp-frost)" }}>frost</span>
              <span style={{ color: "var(--nra-cmp-green)" }}>nominal</span>
              <span style={{ color: "var(--nra-cmp-amber)" }}>wind-watch</span>
              <span style={{ color: "var(--nra-cmp-red)" }}>storm</span>
              <span style={{ color: "var(--nra-cmp-purple)" }}>ionosphere</span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 text-[11px]">
            <span className="font-medium">{pane.title}</span>
            <span style={{ color: "var(--nra-cmp-ink-muted)" }} className="nra-mono truncate">
              {pane.code}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

const SWATCH_FAMILIES = [
  {
    id: "surfaces",
    zh: "表面阶梯与边框语义",
    en: "Surface Ladder & Structural Rules",
    items: [
      { token: "--nra-bg-deep", label: "Deep Well" },
      { token: "--nra-bg", label: "Canvas Base" },
      { token: "--nra-bg-surface", label: "Card Surface" },
      { token: "--nra-bg-elevated", label: "Elevated Track" },
    ],
  },
  {
    id: "accents",
    zh: "Frost 四色与 Aurora 五色语义",
    en: "Frost Quartet & Aurora Quintet",
    items: [
      { token: "--nra-frost-mint", label: "Frost Nord7" },
      { token: "--nra-frost", label: "Frost Nord8" },
      { token: "--nra-glacier", label: "Glacier Nord9" },
      { token: "--nra-fjord", label: "Fjord Nord10" },
      { token: "--nra-aurora-green", label: "Aurora Green" },
      { token: "--nra-aurora-amber", label: "Aurora Amber" },
      { token: "--nra-aurora-orange", label: "Aurora Orange" },
      { token: "--nra-aurora-red", label: "Aurora Red" },
    ],
  },
];

const SPARK_SERIES: Record<
  string,
  { label: string; data: number[]; tone: "frost" | "green" | "amber" }
> = {
  calm: {
    label: "557.7nm OXYGEN EMISSION · KP 1.8",
    data: [0.6, 0.72, 0.68, 0.84, 0.91, 0.88, 1.04, 0.96, 1.12, 1.08, 1.18, 1.14],
    tone: "frost",
  },
  active: {
    label: "557.7nm OXYGEN EMISSION · KP 3.4",
    data: [1.1, 1.35, 1.28, 1.62, 1.94, 1.82, 2.26, 2.48, 2.15, 2.64, 2.52, 2.78],
    tone: "green",
  },
  storm: {
    label: "557.7nm OXYGEN EMISSION · KP 5.8",
    data: [2.4, 2.9, 3.6, 3.3, 4.4, 4.9, 4.2, 5.5, 5.1, 5.8, 5.4, 6.1],
    tone: "amber",
  },
};

export default function NordArcticPrimitives({ locale = "zh" }: { locale?: NraLocale }) {
  const isZh = locale === "zh";
  const [activeTab, setActiveTab] = React.useState<"matrix" | "polarity" | "controls" | "motion">(
    "matrix"
  );
  const [selectedNord, setSelectedNord] = React.useState<string>("nord8");
  const [sparkLevel, setSparkLevel] = React.useState<"calm" | "active" | "storm">("active");
  const [simLoading, setSimLoading] = React.useState(false);
  const [lowPower, setLowPower] = React.useState(true);
  const [autoSnow, setAutoSnow] = React.useState(true);
  const [stationCode, setStationCode] = React.useState("SVB-78N");
  const [codeError, setCodeError] = React.useState("");
  const [driftKey, setDriftKey] = React.useState(0);

  const handleValidateCode = (val: string) => {
    setStationCode(val);
    if (!/^SVB-[A-Z0-9]{2,}$/i.test(val.trim())) {
      setCodeError(
        isZh
          ? "站点编号须符合 SVB- 前缀格式（如 SVB-78N）。"
          : "Station code must start with SVB- (e.g. SVB-78N)."
      );
    } else {
      setCodeError("");
    }
  };

  const triggerSync = () => {
    setSimLoading(true);
    window.setTimeout(() => setSimLoading(false), 700);
  };

  const SAMPLE_YAML: NraYamlLine[] = [
    { tokens: [{ text: "# tinted-theming Base16 Nord Arctic (Nord0..Nord15)", tone: "muted" }] },
    {
      tokens: [
        { text: "scheme", tone: "frost" },
        { text: ": ", tone: "muted" },
        { text: '"Nord Arctic"', tone: "green" },
      ],
    },
    {
      tokens: [
        { text: "nord0_polar", tone: "glacier" },
        { text: ": ", tone: "muted" },
        { text: '"#2E3440"', tone: "amber" },
        { text: "  # Polar Night origin", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "nord6_snow", tone: "glacier" },
        { text: ": ", tone: "muted" },
        { text: '"#ECEFF4"', tone: "plain" },
        { text: "  # Snow Storm canvas", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "nord7_mint", tone: "glacier" },
        { text: ": ", tone: "muted" },
        { text: '"#8FBCBB"', tone: "mint" },
        { text: "  # Glacier Mint", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "nord8_frost", tone: "glacier" },
        { text: ": ", tone: "muted" },
        { text: '"#88C0D0"', tone: "frost" },
        { text: "  # Primary Frost focus", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "nord14_aurora", tone: "glacier" },
        { text: ": ", tone: "muted" },
        { text: '"#A3BE8C"', tone: "green" },
        { text: "  # 557.7nm oxygen arc", tone: "muted" },
      ],
    },
  ];

  const activeSpark = SPARK_SERIES[sparkLevel];

  return (
    <div className="nra-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        {/* Scandinavian Instrument Sheet Header */}
        <header className="nra-card overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--nra-rule)] bg-[var(--nra-bg-deep)] px-5 py-2 font-mono text-[11px] text-[var(--nra-ink-muted)]">
            <span>TN-THEME-051 · NORD ARCTIC SPECIFICATION SHEET</span>
            <span className="text-[var(--nra-frost-text)]">78°55&apos;N · WCAG AA ≥ 4.75:1</span>
          </div>
          <div className="flex flex-col gap-4 p-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex min-w-0 items-center gap-3.5">
              <NraCompassMark className="h-10 w-10 shrink-0" />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="nra-display text-xl font-bold text-[var(--nra-ink)]">
                    {isZh ? "北欧极地原语与十六色实验室" : "Nord Arctic 16-Color & Primitives Lab"}
                  </h1>
                  <NraBadge tone="frost">NORD0–15</NraBadge>
                </div>
                <p className="mt-1 text-xs text-[var(--nra-ink-sub)]">
                  {isZh
                    ? "完整十六色极地色谱、Polar Night / Snow Storm 双极性对照、557.7nm 极光波形与七态冰霜交互控件。"
                    : "Complete 16-color arctic taxonomy, dual-polarity specimen comparator, 557.7nm aurora sparklines, and 7-state Frost controls."}
                </p>
              </div>
            </div>
            <NraTabs
              value={activeTab}
              onChange={setActiveTab}
              items={[
                { id: "matrix", label: isZh ? "十六色矩阵" : "16-Color Matrix", count: 16 },
                { id: "polarity", label: isZh ? "双极性与波形" : "Polarity & Wave" },
                { id: "controls", label: isZh ? "七态控件" : "7-State Controls" },
                { id: "motion", label: isZh ? "气象图标与动效" : "Icons & Motion" },
              ]}
            />
          </div>
        </header>

        {activeTab === "matrix" ? (
          <div className="space-y-5">
            <NraNordTaxonomyStrip
              locale={locale}
              selectedId={selectedNord}
              onSelect={(sw) => setSelectedNord(sw.id)}
            />

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <section className="nra-card min-w-0 space-y-5 p-5 lg:col-span-7">
                {SWATCH_FAMILIES.map((fam) => (
                  <div key={fam.id} className="space-y-2.5">
                    <h2 className="nra-mono text-xs font-semibold uppercase tracking-[0.1em] text-[var(--nra-frost-text)]">
                      {isZh ? fam.zh : fam.en}
                    </h2>
                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {fam.items.map((sw) => (
                        <div
                          key={sw.token}
                          style={{ borderRadius: "var(--nra-radius-ctrl)" }}
                          className="min-w-0 border border-[var(--nra-rule)] bg-[var(--nra-bg-deep)] p-2.5"
                        >
                          <div
                            style={{
                              backgroundColor: `var(${sw.token})`,
                              borderRadius: "var(--nra-radius-ctrl)",
                            }}
                            className="h-9 w-full border border-[var(--nra-rule-strong)]"
                          />
                          <div className="mt-2 truncate text-xs font-medium text-[var(--nra-ink)]">
                            {sw.label}
                          </div>
                          <div className="nra-mono truncate text-[10.5px] text-[var(--nra-ink-muted)]">
                            {sw.token}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </section>

              <section className="min-w-0 space-y-4 lg:col-span-5">
                <NraYamlWindow filename="nord-arctic.yaml" tag="BASE16" lines={SAMPLE_YAML} />
                <div className="nra-card space-y-2.5 p-4">
                  <div className="nra-mono text-[11px] uppercase tracking-[0.1em] text-[var(--nra-ink-muted)]">
                    {isZh ? "Frost 与 Aurora 全态语义徽章" : "Frost & Aurora Semantic Badges"}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <NraBadge tone="mint">{isZh ? "冰川冻青" : "Glacier Mint"}</NraBadge>
                    <NraBadge tone="frost">{isZh ? "冰霜激活" : "Frost Focus"}</NraBadge>
                    <NraBadge tone="green">{isZh ? "传感稳态" : "Nominal"}</NraBadge>
                    <NraBadge tone="amber">{isZh ? "风速警戒" : "Wind Watch"}</NraBadge>
                    <NraBadge tone="orange">{isZh ? "热漂移" : "Thermal Drift"}</NraBadge>
                    <NraBadge tone="red">{isZh ? "暴雪阻断" : "Blizzard Alert"}</NraBadge>
                    <NraBadge tone="purple">{isZh ? "电离层峰" : "Ionosphere"}</NraBadge>
                    <NraBadge tone="neutral">{isZh ? "离线归档" : "Archived"}</NraBadge>
                  </div>
                </div>
              </section>
            </div>
          </div>
        ) : null}

        {activeTab === "polarity" ? (
          <div className="space-y-5">
            <section className="nra-card space-y-4 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="nra-display text-base font-bold text-[var(--nra-ink)]">
                    {isZh ? "双极性光学对照板" : "Dual-Polarity Specimen Comparator"}
                  </h2>
                  <p className="mt-0.5 text-xs text-[var(--nra-ink-sub)]">
                    {isZh
                      ? "同时检视 Polar Night（#2e3440）与 Snow Storm（#eceff4）的文本阶梯与语义保真度。"
                      : "Inspect Polar Night (#2e3440) and Snow Storm (#eceff4) ink ladders and semantics simultaneously."}
                  </p>
                </div>
                <NraBadge tone="mint">ΔL ≥ 0.72</NraBadge>
              </div>
              <NraPolarityComparator locale={locale} />
            </section>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <section className="nra-card min-w-0 space-y-4 p-5 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="nra-display text-base font-bold text-[var(--nra-ink)]">
                    {isZh ? "557.7nm 极光氧谱波形原语" : "557.7nm Aurora Sparkline Primitive"}
                  </h2>
                  <NraTabs
                    value={sparkLevel}
                    onChange={setSparkLevel}
                    items={[
                      { id: "calm", label: "Kp 1.8" },
                      { id: "active", label: "Kp 3.4" },
                      { id: "storm", label: "Kp 5.8" },
                    ]}
                  />
                </div>
                <NraAuroraSparkline
                  label={activeSpark.label}
                  series={activeSpark.data}
                  tone={activeSpark.tone}
                />
              </section>

              <section className="nra-card min-w-0 space-y-3 p-5 lg:col-span-5">
                <div className="nra-mono text-[11px] uppercase tracking-[0.1em] text-[var(--nra-frost-text)]">
                  {isZh ? "北欧三族字体阶梯" : "Nordic Typography Scale"}
                </div>
                <div className="space-y-3 border-t border-[var(--nra-rule-faint)] pt-3">
                  <div>
                    <div className="nra-mono text-[10px] text-[var(--nra-ink-muted)]">
                      --nra-font-display · Space Grotesk
                    </div>
                    <div className="nra-display text-2xl font-bold text-[var(--nra-ink)]">
                      Svalbard 78.92°N
                    </div>
                  </div>
                  <div>
                    <div className="nra-mono text-[10px] text-[var(--nra-ink-muted)]">
                      --nra-font-ui · Inter + Noto Sans SC
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--nra-ink-sub)]">
                      {isZh
                        ? "静谧极夜蓝灰与霜青坐标秩序，适配中英双语长时专注。"
                        : "Calm arctic slates calibrated for bilingual long-form research clarity."}
                    </p>
                  </div>
                  <div>
                    <div className="nra-mono text-[10px] text-[var(--nra-ink-muted)]">
                      --nra-font-mono · IBM Plex Mono (tabular-nums)
                    </div>
                    <div className="nra-mono text-xs font-medium text-[var(--nra-frost-text)]">
                      2026-11-24T22:18:04Z · -14.2°C · 1014.6 hPa
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        ) : null}

        {activeTab === "controls" ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <section className="nra-card min-w-0 space-y-4 p-5">
              <h2 className="nra-display text-base font-semibold text-[var(--nra-ink)]">
                {isZh ? "七态 Frost 焦点按钮与开关" : "7-State Frost Buttons & Switches"}
              </h2>
              <div className="flex flex-wrap gap-2.5">
                <NraButton variant="frost" onClick={triggerSync} loading={simLoading}>
                  <NraIcon icon={Radio} size="xs" />
                  {isZh ? "同步观测站" : "Sync Station"}
                </NraButton>
                <NraButton variant="fjord">{isZh ? "导出 Base16" : "Export Base16"}</NraButton>
                <NraButton variant="green">
                  <NraIcon icon={Check} size="xs" />
                  {isZh ? "校准确认" : "Verify"}
                </NraButton>
                <NraButton variant="surface">{isZh ? "次级面板" : "Surface"}</NraButton>
                <NraButton variant="outline">{isZh ? "细线描边" : "Outline"}</NraButton>
                <NraButton variant="danger">{isZh ? "中断链路" : "Abort Link"}</NraButton>
                <NraButton variant="frost" disabled>
                  {isZh ? "禁用态" : "Disabled"}
                </NraButton>
              </div>
              <div className="divide-y divide-[var(--nra-rule-faint)] border-t border-[var(--nra-rule)] pt-3">
                <NraToggle
                  checked={lowPower}
                  onChange={setLowPower}
                  label={isZh ? "极夜低功耗休眠采样" : "Polar-Night Low-Power Sampling"}
                  description={
                    isZh
                      ? "在 -25°C 以下自动将采样周期拉长至 15 分钟以保护蓄电池。"
                      : "Automatically spaces readings to 15-minute intervals below -25°C."
                  }
                />
                <NraToggle
                  checked={autoSnow}
                  onChange={setAutoSnow}
                  label={isZh ? "太阳高度角触发 Snow Storm" : "Solar-Angle Snow Storm Switch"}
                  description={
                    isZh
                      ? "极昼地平线仰角高于 6° 时平滑切入浅色风雪面板。"
                      : "Cross-fades smoothly into Snow Storm when solar elevation exceeds 6 deg."
                  }
                />
              </div>
            </section>

            <section className="nra-card min-w-0 space-y-4 p-5">
              <h2 className="nra-display text-base font-semibold text-[var(--nra-ink)]">
                {isZh ? "表单校验与无障碍报错边界" : "Validated Input & Error Boundary"}
              </h2>
              <NraInput
                label={
                  isZh ? "观测站编号（可编辑触发校验）" : "Station Identifier (Edit to Test Error)"
                }
                value={stationCode}
                onChange={(e) => handleValidateCode(e.target.value)}
                error={codeError}
                hint={
                  isZh
                    ? "输入非 SVB- 前缀文本即可预览 aria-invalid 与 Aurora 红报错态。"
                    : "Clear or remove the SVB- prefix to preview aria-invalid and Aurora Red alert state."
                }
              />
              <NraInput
                label={isZh ? "只读禁用坐标字段" : "Disabled Coordinate Field"}
                value="78°55'23&quot;N · 11°55'41&quot;E"
                disabled
              />
              <div className="flex flex-wrap gap-2">
                <NraButton
                  size="sm"
                  variant="surface"
                  onClick={() => handleValidateCode("INVALID")}
                >
                  {isZh ? "触发错误态" : "Trigger Error"}
                </NraButton>
                <NraButton
                  size="sm"
                  variant="outline"
                  onClick={() => handleValidateCode("SVB-78N")}
                >
                  <NraIcon icon={RotateCcw} size="xs" />
                  {isZh ? "恢复有效值" : "Restore Valid"}
                </NraButton>
              </div>
            </section>
          </div>
        ) : null}

        {activeTab === "motion" ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <section className="nra-card min-w-0 space-y-4 p-5 lg:col-span-7">
              <div className="flex items-center justify-between gap-2">
                <h2 className="nra-display text-base font-semibold text-[var(--nra-ink)]">
                  {isZh ? "1.5px 极地气象仪器图标矩阵" : "1.5px Arctic Instrument Icon Matrix"}
                </h2>
                <NraBadge tone="frost">strokeWidth 1.5</NraBadge>
              </div>
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 lg:grid-cols-6">
                {[
                  { icon: Snowflake, label: "Frost" },
                  { icon: Compass, label: "Bearing" },
                  { icon: Thermometer, label: "Temp" },
                  { icon: Wind, label: "Katabatic" },
                  { icon: Radio, label: "HF Radio" },
                  { icon: ShieldCheck, label: "Nominal" },
                  { icon: Activity, label: "Kp Flux" },
                  { icon: Layers, label: "Strata" },
                  { icon: Mountain, label: "Glacier" },
                  { icon: Satellite, label: "Polar Sat" },
                  { icon: Gauge, label: "Barometer" },
                  { icon: Eye, label: "Visibility" },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{ borderRadius: "var(--nra-radius-ctrl)" }}
                    className="flex flex-col items-center gap-2 border border-[var(--nra-rule)] bg-[var(--nra-bg-deep)] p-3"
                  >
                    <NraIcon icon={item.icon} size="md" className="text-[var(--nra-frost-text)]" />
                    <span className="nra-mono truncate text-[10.5px] text-[var(--nra-ink-muted)]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="nra-card min-w-0 space-y-4 p-5 lg:col-span-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="nra-display text-base font-semibold text-[var(--nra-ink)]">
                  {isZh ? "零回弹冰面缓移实验台" : "Glacial Glide Motion Lab"}
                </h2>
                <NraButton size="sm" variant="surface" onClick={() => setDriftKey((k) => k + 1)}>
                  <NraIcon icon={Cpu} size="xs" />
                  {isZh ? "重播落定" : "Replay"}
                </NraButton>
              </div>
              <div
                key={driftKey}
                className="nra-frost-settle nra-panel-deep flex items-center justify-between gap-3 p-4"
              >
                <div className="min-w-0">
                  <div className="text-sm font-medium text-[var(--nra-ink)]">
                    {isZh ? "360ms 极地静谧落定曲线" : "360ms Critically Damped Arctic Settle"}
                  </div>
                  <p className="nra-mono mt-1 text-xs text-[var(--nra-ink-muted)]">
                    cubic-bezier(0.22, 1, 0.36, 1)
                  </p>
                </div>
                <NraLoader size="sm" label={isZh ? "同步" : "Sync"} />
              </div>

              {/* Ambient aurora horizon shimmer strip */}
              <div className="nra-panel-deep space-y-2 p-3.5">
                <div className="flex items-center justify-between text-[11px] font-mono text-[var(--nra-ink-muted)]">
                  <span>nra-aurora-drift · 4.6s</span>
                  <span className="text-[var(--nra-aurora-green-text)]">REDUCED-MOTION SAFE</span>
                </div>
                <div className="relative h-2 w-full overflow-hidden rounded-full bg-[var(--nra-bg-elevated)]">
                  <div
                    style={{
                      backgroundImage:
                        "linear-gradient(90deg, var(--nra-nord14), var(--nra-nord7), var(--nra-nord8), var(--nra-nord15))",
                    }}
                    className="nra-aurora-drift h-full w-3/4 rounded-full"
                  />
                </div>
              </div>
            </section>
          </div>
        ) : null}
      </div>
    </div>
  );
}
