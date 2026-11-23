import {
  AlertCircle,
  Check,
  Compass,
  Grid,
  Layers,
  Monitor,
  RotateCcw,
  ShieldCheck,
  Sliders,
  Sparkles,
  Sun,
  Terminal,
  Wand2,
} from "lucide-react";
import * as React from "react";

export type AcrLocale = "zh" | "en";
export type AcrIconSize = "xs" | "sm" | "md" | "lg";
export type AcrBadgeTone = "neutral" | "accent" | "teal" | "amber" | "crimson";

export interface AcrCommandItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  badge?: string;
}

const ICON_SIZE_MAP: Record<AcrIconSize, { size: number; strokeWidth: number }> = {
  xs: { size: 14, strokeWidth: 1.7 },
  sm: { size: 16, strokeWidth: 1.65 },
  md: { size: 18, strokeWidth: 1.6 },
  lg: { size: 22, strokeWidth: 1.55 },
};

/**
 * Clean-room layered frosted acrylic prism mark for Vero Surface Lab.
 */
export function AcrPrismMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect
        x="3"
        y="7"
        width="22"
        height="22"
        rx="5"
        fill="var(--acr-accent-soft)"
        stroke="var(--acr-accent)"
        strokeWidth="1.35"
      />
      <rect
        x="11"
        y="3"
        width="22"
        height="22"
        rx="5"
        fill="var(--acr-pane-elevated)"
        stroke="var(--acr-rim-top)"
        strokeWidth="1.25"
      />
      <rect
        x="11"
        y="3"
        width="22"
        height="22"
        rx="5"
        stroke="var(--acr-border-strong)"
        strokeWidth="0.9"
      />
      <line
        x1="15"
        y1="8"
        x2="28"
        y2="8"
        stroke="var(--acr-accent)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <line
        x1="15"
        y1="14"
        x2="24"
        y2="14"
        stroke="var(--acr-ink)"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <circle cx="27" cy="19" r="2.2" fill="var(--acr-teal)" />
    </svg>
  );
}

export function AcrIcon({
  icon: Icon,
  size = "sm",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: AcrIconSize;
  className?: string;
}) {
  const cfg = ICON_SIZE_MAP[size];
  return (
    <Icon
      size={cfg.size}
      strokeWidth={cfg.strokeWidth}
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    />
  );
}

export function AcrSpinner({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className={`acr-ring-spin ${className}`}
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" />
      <path
        d="M10 2.5A7.5 7.5 0 0 1 17.5 10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Z1 primary translucent frosted acrylic pane with isolated z-index: -1 SVG micro-noise grain
 * and crisp 1px top-left specular bevel rim.
 */
export function AcrAcrylicPane({
  children,
  eyebrow,
  title,
  actions,
  accentRule = false,
  className = "",
}: {
  children: React.ReactNode;
  eyebrow?: string;
  title?: string;
  actions?: React.ReactNode;
  accentRule?: boolean;
  className?: string;
}) {
  return (
    <section className={`acr-pane acr-pane-reveal min-w-0 ${className}`}>
      {accentRule ? (
        <div
          aria-hidden="true"
          style={{
            background:
              "linear-gradient(90deg, var(--acr-accent) 0%, var(--acr-teal) 48%, transparent 100%)",
          }}
          className="h-[2px] w-full"
        />
      ) : null}
      <div className="p-4 sm:p-6">
        {eyebrow || title || actions ? (
          <div className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-[var(--acr-border-faint)] pb-3.5">
            <div className="min-w-0">
              {eyebrow ? (
                <div className="acr-mono text-[10.5px] font-semibold tracking-[0.11em] text-[var(--acr-accent-text)] uppercase">
                  {eyebrow}
                </div>
              ) : null}
              {title ? (
                <h2 className="acr-display mt-0.5 text-lg font-semibold text-[var(--acr-ink)] sm:text-xl">
                  {title}
                </h2>
              ) : null}
            </div>
            {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}

/**
 * Z2 nested acrylic tile with isolated micro-noise grain, 1px Reveal-Highlight border illumination,
 * and crisp 2px active left indicator bar.
 */
export function AcrRevealTile({
  children,
  active = false,
  onClick,
  className = "",
}: {
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  const shared = `acr-layer acr-reveal min-w-0 text-left ${
    active ? "border-[var(--acr-rim-reveal)] ring-1 ring-[var(--acr-accent)]" : ""
  } ${className}`;

  const indicator = active ? (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute top-3 bottom-3 left-0 w-[3px] rounded-r-full bg-[var(--acr-accent)]"
    />
  ) : null;

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={active}
        className={`${shared} w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)]`}
      >
        {indicator}
        {children}
      </button>
    );
  }

  return (
    <div className={shared}>
      {indicator}
      {children}
    </div>
  );
}

/**
 * Compact architectural fluent command strip with 2px bottom active indicator bar.
 */
export function AcrCommandStrip({
  items,
  activeId,
  onSelect,
  ariaLabel = "Fluent command navigation",
  className = "",
}: {
  items: AcrCommandItem[];
  activeId: string;
  onSelect: (id: string) => void;
  ariaLabel?: string;
  className?: string;
}) {
  return (
    <nav
      aria-label={ariaLabel}
      className={`acr-layer inline-flex max-w-full flex-wrap items-center gap-1 p-1.5 ${className}`}
    >
      {items.map((item) => {
        const isActive = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            aria-current={isActive ? "page" : undefined}
            className={`acr-transition relative inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--acr-radius-ctrl)] px-3 py-1.5 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)] ${
              isActive
                ? "bg-[var(--acr-accent-soft)] text-[var(--acr-accent-text)]"
                : "text-[var(--acr-ink-sub)] hover:bg-[var(--acr-bg-surface)] hover:text-[var(--acr-ink)]"
            }`}
          >
            <AcrIcon icon={item.icon} size="xs" />
            <span>{item.label}</span>
            {item.badge ? (
              <span className="acr-mono rounded bg-[var(--acr-bg-active)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--acr-ink)]">
                {item.badge}
              </span>
            ) : null}
            {isActive ? (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-2.5 bottom-0 h-[2px] rounded-full bg-[var(--acr-accent)]"
              />
            ) : null}
          </button>
        );
      })}
    </nav>
  );
}

export function AcrButton({
  children,
  variant = "accent",
  size = "md",
  loading = false,
  disabled = false,
  type = "button",
  onClick,
  className = "",
}: {
  children: React.ReactNode;
  variant?: "accent" | "neutral" | "acrylic" | "ghost" | "crimson";
  size?: "sm" | "md";
  loading?: boolean;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  className?: string;
}) {
  const isDisabled = disabled || loading;
  const sizeClass =
    size === "sm" ? "px-3 py-1.5 text-xs gap-1.5" : "px-4 py-2 text-xs sm:text-sm gap-2";

  const variantClass: Record<NonNullable<typeof variant>, string> = {
    accent:
      "bg-[var(--acr-accent-fill)] text-[var(--acr-on-accent)] border border-transparent hover:bg-[var(--acr-accent-hover)] shadow-[var(--acr-shadow-tile)]",
    neutral:
      "bg-[var(--acr-neutral-fill)] text-[var(--acr-on-neutral)] border border-transparent hover:brightness-95 shadow-[var(--acr-shadow-tile)]",
    acrylic:
      "acr-reveal bg-[var(--acr-pane-elevated)] text-[var(--acr-ink)] border border-[var(--acr-border-strong)] border-t-[var(--acr-rim-top)] hover:bg-[var(--acr-bg-surface)]",
    ghost:
      "bg-transparent text-[var(--acr-ink-sub)] border border-transparent hover:bg-[var(--acr-bg-surface)] hover:text-[var(--acr-ink)]",
    crimson:
      "bg-[var(--acr-crimson-fill)] text-[var(--acr-on-crimson)] border border-transparent hover:brightness-95",
  };

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      onClick={onClick}
      className={`acr-transition inline-flex items-center justify-center rounded-[var(--acr-radius-ctrl)] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)] ${sizeClass} ${variantClass[variant]} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer active:scale-[0.985]"
      } ${className}`}
    >
      {loading ? <AcrSpinner className="h-3.5 w-3.5" /> : null}
      {children}
    </button>
  );
}

export function AcrBadge({
  children,
  tone = "neutral",
  className = "",
}: {
  children: React.ReactNode;
  tone?: AcrBadgeTone;
  className?: string;
}) {
  const toneStyles: Record<AcrBadgeTone, string> = {
    neutral:
      "bg-[var(--acr-bg-surface)] text-[var(--acr-ink-sub)] border border-[var(--acr-border)]",
    accent:
      "bg-[var(--acr-accent-soft)] text-[var(--acr-accent-text)] border border-[var(--acr-border)]",
    teal: "bg-[var(--acr-teal-soft)] text-[var(--acr-teal-text)] border border-[var(--acr-border)]",
    amber:
      "bg-[var(--acr-amber-soft)] text-[var(--acr-amber-text)] border border-[var(--acr-border)]",
    crimson:
      "bg-[var(--acr-crimson-soft)] text-[var(--acr-crimson-text)] border border-[var(--acr-border)]",
  };

  return (
    <span
      className={`acr-mono inline-flex items-center gap-1.5 rounded-[6px] px-2.5 py-0.5 text-[11px] font-semibold ${toneStyles[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export interface AcrInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helper?: string;
  error?: string;
}

export function AcrInput({ label, helper, error, id, className = "", ...rest }: AcrInputProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const errId = `${inputId}-err`;

  return (
    <div className={`min-w-0 space-y-1.5 ${className}`}>
      {label ? (
        <label htmlFor={inputId} className="block text-xs font-semibold text-[var(--acr-ink-sub)]">
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? errId : undefined}
        className={`acr-well acr-transition w-full px-3 py-2 text-sm text-[var(--acr-ink)] placeholder:text-[var(--acr-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)] ${
          error
            ? "border-[var(--acr-crimson)] ring-1 ring-[var(--acr-crimson)]"
            : "hover:border-[var(--acr-border-strong)] focus:border-[var(--acr-accent)]"
        }`}
        {...rest}
      />
      {error ? (
        <div
          id={errId}
          role="alert"
          className="flex items-start gap-1.5 text-xs font-medium text-[var(--acr-crimson-text)]"
        >
          <AcrIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </div>
      ) : helper ? (
        <p className="text-xs text-[var(--acr-ink-muted)]">{helper}</p>
      ) : null}
    </div>
  );
}

export function AcrToggle({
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
    <div className="acr-well flex items-center justify-between gap-3 px-3.5 py-2.5">
      <div className="min-w-0">
        <div className="text-xs font-semibold text-[var(--acr-ink)] sm:text-sm">{label}</div>
        {description ? (
          <div className="mt-0.5 text-xs text-[var(--acr-ink-muted)]">{description}</div>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`acr-transition relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)] ${
          checked
            ? "border-transparent bg-[var(--acr-accent-fill)]"
            : "border-[var(--acr-border-strong)] bg-[var(--acr-bg-card)]"
        } ${disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"}`}
      >
        <span
          aria-hidden="true"
          className={`acr-transition h-4 w-4 rounded-full ${
            checked
              ? "translate-x-5 bg-[var(--acr-on-accent)]"
              : "translate-x-0.5 bg-[var(--acr-ink-sub)]"
          }`}
        />
      </button>
    </div>
  );
}

export function AcrTabs<T extends string>({
  items,
  value,
  onChange,
  ariaLabel,
}: {
  items: Array<{ id: T; label: string; count?: number }>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="acr-well inline-flex max-w-full flex-wrap items-center gap-1 p-1"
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
            className={`acr-transition relative inline-flex cursor-pointer items-center gap-1.5 rounded-[6px] px-3 py-1.5 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)] ${
              active
                ? "bg-[var(--acr-pane-elevated)] text-[var(--acr-accent-text)] shadow-[var(--acr-shadow-tile)]"
                : "text-[var(--acr-ink-sub)] hover:text-[var(--acr-ink)]"
            }`}
          >
            <span>{item.label}</span>
            {item.count !== undefined ? (
              <span className="acr-mono rounded bg-[var(--acr-bg-surface)] px-1.5 py-0.5 text-[10px] text-[var(--acr-ink-muted)]">
                {item.count}
              </span>
            ) : null}
            {active ? (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-2.5 bottom-0 h-[2px] rounded-full bg-[var(--acr-accent)]"
              />
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

const SWATCH_LEDGER = [
  {
    token: "--acr-bg",
    label: { zh: "环境基底 Z0", en: "Z0 Ambient Canvas" },
    meta: "L #EBF0F6 · D #10151C",
  },
  {
    token: "--acr-bg-card",
    label: { zh: "磨砂主面 Z1", en: "Z1 Calibrated Frost" },
    meta: "L #F6F9FC · D #19212C",
  },
  {
    token: "--acr-bg-surface",
    label: { zh: "抬升次层 Z2", en: "Z2 Elevated Layer" },
    meta: "L #EEF3F8 · D #212B38",
  },
  {
    token: "--acr-bg-active",
    label: { zh: "选中行高光", en: "Active Stratum" },
    meta: "L #DFE9F4 · D #283546",
  },
  {
    token: "--acr-accent-fill",
    label: { zh: "流态钴蓝主色", en: "Fluent Cobalt" },
    meta: "L #005A9E · D #62B8FF",
  },
  {
    token: "--acr-teal-fill",
    label: { zh: "光学定标青", en: "Optical Teal" },
    meta: "L #0B6B63 · D #4CE0C6",
  },
  {
    token: "--acr-amber-fill",
    label: { zh: "模糊预算琥珀", en: "Budget Amber" },
    meta: "L #8A4B00 · D #F5B958",
  },
  {
    token: "--acr-crimson-fill",
    label: { zh: "校验告警深红", en: "Alert Crimson" },
    meta: "L #A81C28 · D #FF8590",
  },
];

export default function FrostedAcrylicPrimitivesLab({ locale = "zh" }: { locale?: AcrLocale }) {
  const isZh = locale === "zh";
  const [activeCommand, setActiveCommand] = React.useState("acrylic");
  const [selectedDepth, setSelectedDepth] = React.useState<"Z0" | "Z1" | "Z2" | "Z3">("Z1");
  const [microNoise, setMicroNoise] = React.useState(true);
  const [revealRim, setRevealRim] = React.useState(true);
  const [isLoading, setIsLoading] = React.useState(false);
  const [keyInput, setKeyInput] = React.useState("VRO-4820");
  const [showError, setShowError] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState<"optics" | "states" | "icons">("optics");

  const commandItems: AcrCommandItem[] = [
    { id: "acrylic", label: isZh ? "亚克力层" : "Acrylic", icon: Layers, badge: "Z1" },
    { id: "reveal", label: isZh ? "揭示棱边" : "Reveal Rim", icon: Sparkles },
    { id: "noise", label: isZh ? "微噪点" : "Micro-Noise", icon: Grid },
    { id: "optics", label: isZh ? "光学校准" : "Optics", icon: Sliders },
  ];

  const depthPlanes: Array<{
    id: "Z0" | "Z1" | "Z2" | "Z3";
    blur: string;
    token: string;
    title: { zh: string; en: string };
    desc: { zh: string; en: string };
  }> = [
    {
      id: "Z0",
      blur: "0 px",
      token: "--acr-bg",
      title: { zh: "Z0 环境光景基底", en: "Z0 Ambient Backdrop" },
      desc: {
        zh: "冷昼雾蓝或暮岩深灰底层画布，承载柔和环境径向光域。",
        en: "Cool daylight mist or twilight slate canvas casting calm radial washes.",
      },
    },
    {
      id: "Z1",
      blur: "22 px",
      token: "--acr-pane",
      title: { zh: "Z1 磨砂亚克力主窗", en: "Z1 Frosted Acrylic Pane" },
      desc: {
        zh: "22px 模糊 + 隔离 z-index: -1 SVG 微噪点 + 1px 左上镜面棱边。",
        en: "22px blur + isolated z-index: -1 SVG micro-noise + 1px top-left specular bevel.",
      },
    },
    {
      id: "Z2",
      blur: "16 px",
      token: "--acr-pane-elevated",
      title: { zh: "Z2 揭示高光交互磁贴", en: "Z2 Reveal-Highlight Tile" },
      desc: {
        zh: "悬停与聚焦时点亮 1px 钴蓝/天光边界与定向柔光扫掠。",
        en: "Illuminates 1px cobalt/sky reveal rims and diagonal sheen on hover & focus.",
      },
    },
    {
      id: "Z3",
      blur: "Solid AA",
      token: "--acr-accent-fill",
      title: { zh: "Z3 高反差命令焦层", en: "Z3 High-Contrast Action" },
      desc: {
        zh: "主操作按钮、2px 状态指示条与聚焦轮廓，确保 >= 7.10:1 反差。",
        en: "Primary triggers, 2px indicator bars & focus rings locking >= 7.10:1 contrast.",
      },
    },
  ];

  const iconShowcase = [
    { name: "Layers", icon: Layers },
    { name: "Sparkles", icon: Sparkles },
    { name: "Compass", icon: Compass },
    { name: "Monitor", icon: Monitor },
    { name: "Sliders", icon: Sliders },
    { name: "ShieldCheck", icon: ShieldCheck },
    { name: "Sun", icon: Sun },
    { name: "Terminal", icon: Terminal },
  ];

  return (
    <div className="acr-root min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8 sm:py-9">
      <div className="mx-auto max-w-[1160px] space-y-6">
        {/* Top Lab Header */}
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <AcrPrismMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="acr-mono text-[10.5px] font-semibold tracking-[0.12em] text-[var(--acr-accent-text)]">
                VERO SURFACE LAB · TN-BRAND-183 · --acr-*
              </div>
              <h1 className="acr-display text-xl font-bold text-[var(--acr-ink)] sm:text-2xl">
                {isZh ? "微光亚克力流态原语实验室" : "Frosted Acrylic Fluent Primitives Lab"}
              </h1>
            </div>
          </div>

          <AcrCommandStrip
            items={commandItems}
            activeId={activeCommand}
            onSelect={setActiveCommand}
            ariaLabel={isZh ? "原语命令导航条" : "Primitives command ribbon"}
          />
        </header>

        {/* Dual-Polarity Token Swatch Ledger */}
        <AcrAcrylicPane
          accentRule
          eyebrow="DUAL-POLARITY OPTICS · WCAG 2.1 AA >= 5.18:1"
          title={isZh ? "冷昼雾蓝与暮岩亚克力色阶台账" : "Cool Daylight & Twilight Slate Swatches"}
          actions={
            <AcrTabs
              value={activeTab}
              onChange={setActiveTab}
              ariaLabel={isZh ? "切换原语检视视图" : "Switch primitive inspection view"}
              items={[
                { id: "optics", label: isZh ? "光学色阶与景深" : "Optics & Depth" },
                { id: "states", label: isZh ? "七态无障碍控件" : "7-State Controls" },
                { id: "icons", label: isZh ? "1.65px 架构图标" : "1.65px Icons" },
              ]}
            />
          }
        >
          {activeTab === "optics" ? (
            <div className="space-y-6">
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {SWATCH_LEDGER.map((sw) => (
                  <div key={sw.token} className="acr-layer flex items-center gap-3 p-3">
                    <span
                      style={{ backgroundColor: `var(${sw.token})` }}
                      className="h-10 w-10 shrink-0 rounded-[8px] border border-[var(--acr-border-strong)] shadow-[var(--acr-shadow-tile)]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold text-[var(--acr-ink)]">
                        {isZh ? sw.label.zh : sw.label.en}
                      </div>
                      <div className="acr-mono truncate text-[10.5px] text-[var(--acr-accent-text)]">
                        {sw.token}
                      </div>
                      <div className="acr-mono truncate text-[10px] text-[var(--acr-ink-muted)]">
                        {sw.meta}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Interactive Z0-Z3 Depth Stack & Micro-Noise Inspector */}
              <div className="grid gap-4 lg:grid-cols-12">
                <div className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
                  {depthPlanes.map((plane) => (
                    <AcrRevealTile
                      key={plane.id}
                      active={selectedDepth === plane.id}
                      onClick={() => setSelectedDepth(plane.id)}
                      className="p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <AcrBadge tone={selectedDepth === plane.id ? "accent" : "neutral"}>
                          {plane.id} · {plane.blur}
                        </AcrBadge>
                        <span className="acr-mono text-[10.5px] text-[var(--acr-ink-muted)]">
                          {plane.token}
                        </span>
                      </div>
                      <div className="acr-display mt-2.5 text-sm font-semibold text-[var(--acr-ink)]">
                        {isZh ? plane.title.zh : plane.title.en}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--acr-ink-sub)]">
                        {isZh ? plane.desc.zh : plane.desc.en}
                      </p>
                    </AcrRevealTile>
                  ))}
                </div>

                <div className="acr-well min-w-0 space-y-3 p-4 lg:col-span-4">
                  <div className="flex items-center justify-between">
                    <span className="acr-mono text-[10.5px] font-semibold tracking-[0.1em] text-[var(--acr-accent-text)]">
                      SURFACE STACK ISOLATION
                    </span>
                    <AcrBadge tone="teal">z-index: -1</AcrBadge>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--acr-ink-sub)]">
                    {isZh
                      ? "微噪点纹理与揭示高光均包裹于 isolation: isolate 的底层伪元素中，确保文字对比度不受叠加影响。"
                      : "Procedural micro-noise and reveal sheen sit strictly at z-index: -1 inside isolation: isolate so foreground ink stays sharp."}
                  </p>
                  <AcrToggle
                    checked={microNoise}
                    onChange={setMicroNoise}
                    label={isZh ? "SVG 微噪点颗粒" : "SVG Micro-Noise Grain"}
                    description={
                      microNoise ? "feTurbulence · 3.2%–4.0%" : isZh ? "已暂停" : "Paused"
                    }
                  />
                  <AcrToggle
                    checked={revealRim}
                    onChange={setRevealRim}
                    label={isZh ? "1px 揭示高光棱边" : "1px Reveal-Highlight Rim"}
                    description={
                      revealRim
                        ? isZh
                          ? "悬停与焦点边界扫掠开启"
                          : "Hover & focus border illumination active"
                        : isZh
                          ? "静态棱边模式"
                          : "Static specular bevel"
                    }
                  />
                </div>
              </div>
            </div>
          ) : null}

          {activeTab === "states" ? (
            <div className="grid gap-5 lg:grid-cols-12">
              <div className="min-w-0 space-y-4 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5">
                  <AcrButton variant="accent" onClick={() => setIsLoading((prev) => !prev)}>
                    <AcrIcon icon={Wand2} size="sm" />
                    {isZh ? "流态主按钮" : "Primary Fluent"}
                  </AcrButton>
                  <AcrButton variant="neutral">{isZh ? "中性深岩按钮" : "Neutral Slate"}</AcrButton>
                  <AcrButton variant="acrylic">{isZh ? "亚克力描边" : "Acrylic Outline"}</AcrButton>
                  <AcrButton variant="ghost">{isZh ? "幽灵命令" : "Ghost Command"}</AcrButton>
                  <AcrButton variant="crimson">{isZh ? "危险重置" : "Revoke"}</AcrButton>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <AcrButton
                    variant="accent"
                    loading={isLoading}
                    onClick={() => setIsLoading(true)}
                  >
                    {isLoading
                      ? isZh
                        ? "光学同步中…"
                        : "Syncing Optics…"
                      : isZh
                        ? "触发加载态"
                        : "Trigger Loading"}
                  </AcrButton>
                  <AcrButton variant="acrylic" disabled>
                    {isZh ? "禁用态 (45%)" : "Disabled (45%)"}
                  </AcrButton>
                  {isLoading ? (
                    <AcrButton variant="ghost" size="sm" onClick={() => setIsLoading(false)}>
                      <AcrIcon icon={RotateCcw} size="xs" />
                      {isZh ? "复位" : "Reset"}
                    </AcrButton>
                  ) : null}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <AcrBadge tone="neutral">{isZh ? "中性层" : "NEUTRAL"}</AcrBadge>
                  <AcrBadge tone="accent">{isZh ? "钴蓝聚焦" : "ACCENT 5.99:1"}</AcrBadge>
                  <AcrBadge tone="teal">
                    <AcrIcon icon={Check} size="xs" />
                    {isZh ? "定标通过" : "CALIBRATED"}
                  </AcrBadge>
                  <AcrBadge tone="amber">{isZh ? "模糊提醒" : "BLUR BUDGET"}</AcrBadge>
                  <AcrBadge tone="crimson">{isZh ? "凭证告警" : "KEY ALERT"}</AcrBadge>
                </div>
              </div>

              <div className="acr-layer min-w-0 space-y-3 p-4 lg:col-span-5">
                <AcrInput
                  label={
                    isZh ? "亚克力密匙输入框（测试错误态）" : "Acrylic Key Input (Error State Demo)"
                  }
                  value={keyInput}
                  onChange={(e) => setKeyInput(e.target.value)}
                  error={
                    showError
                      ? isZh
                        ? "示例校验失败：须包含完整 VRO-XXXX-ACRYLIC 凭证格式。"
                        : "Sample validation failed: expected full VRO-XXXX-ACRYLIC token format."
                      : undefined
                  }
                  helper={
                    isZh
                      ? "点击下方按钮切换 aria-invalid 与 role=alert 无障碍报错态。"
                      : "Toggle the button below to inspect aria-invalid and role=alert feedback."
                  }
                />
                <AcrButton
                  variant="acrylic"
                  size="sm"
                  onClick={() => setShowError((prev) => !prev)}
                >
                  {showError
                    ? isZh
                      ? "清除错误态"
                      : "Clear Error State"
                    : isZh
                      ? "模拟校验告警"
                      : "Simulate Error Alert"}
                </AcrButton>
              </div>
            </div>
          ) : null}

          {activeTab === "icons" ? (
            <div className="space-y-4">
              <p className="text-xs leading-relaxed text-[var(--acr-ink-sub)] sm:text-sm">
                {isZh
                  ? "采用 1.65px 统一几何圆端描边，确保在 22px 磨砂模糊与 SVG 微噪点背景上依然保持建筑级清晰锐度。"
                  : "Calibrated 1.65px rounded-cap strokes remain crisp over 22px Gaussian frosted blur and procedural SVG micro-noise grain."}
              </p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {iconShowcase.map((item) => (
                  <div
                    key={item.name}
                    className="acr-layer acr-reveal flex items-center gap-3 px-3.5 py-3"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-[var(--acr-accent-soft)] text-[var(--acr-accent-text)]">
                      <AcrIcon icon={item.icon} size="md" />
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold text-[var(--acr-ink)]">
                        {item.name}
                      </div>
                      <div className="acr-mono text-[10px] text-[var(--acr-ink-muted)]">
                        18px · 1.6px
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </AcrAcrylicPane>
      </div>
    </div>
  );
}
