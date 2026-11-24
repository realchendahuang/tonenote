import {
  AlertCircle,
  Check,
  Download,
  Eye,
  Layers,
  Move,
  Palette,
  PenTool,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Type,
} from "lucide-react";
import * as React from "react";

/**
 * ChromaForge Studio geometric prism mark.
 */
export function ChromaForgeMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="var(--spc-accent)" />
      <path
        d="M16 6.5L25 16L16 25.5L7 16L16 6.5Z"
        stroke="var(--spc-ink-on-accent)"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path
        d="M16 11.5L20.5 16L16 20.5L11.5 16L16 11.5Z"
        fill="var(--spc-ink-on-accent)"
        fillOpacity="0.92"
      />
      <circle cx="24.5" cy="8.5" r="2.3" fill="var(--spc-magenta)" />
    </svg>
  );
}

export type SpectrumIconSize = "xs" | "sm" | "md" | "lg";

const SPECTRUM_ICON_SPECS: Record<SpectrumIconSize, { px: number; stroke: number }> = {
  xs: { px: 12, stroke: 1.9 },
  sm: { px: 14, stroke: 1.75 },
  md: { px: 16, stroke: 1.75 },
  lg: { px: 20, stroke: 1.65 },
};

export function SpectrumIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: SpectrumIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = SPECTRUM_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function SpectrumSpinner({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className="spc-spinner shrink-0"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.24" strokeWidth="2" />
      <path d="M14 8a6 6 0 0 0-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function SpectrumSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--spc-radius-xs)" }}
      className={`spc-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type SpectrumButtonVariant = "accent" | "secondary" | "quiet" | "negative";
export type SpectrumButtonSize = "sm" | "md" | "lg";

export interface SpectrumButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: SpectrumButtonVariant;
  size?: SpectrumButtonSize;
  loading?: boolean;
}

/**
 * Spectrum 2 signature full-pill workflow CTA button.
 */
export function SpectrumButton({
  variant = "accent",
  size = "md",
  loading = false,
  disabled,
  className = "",
  style,
  children,
  type = "button",
  ...rest
}: SpectrumButtonProps) {
  const isDisabled = Boolean(disabled || loading);
  const sizeClass =
    size === "sm"
      ? "h-7 px-3.5 text-[11px] gap-1.5"
      : size === "lg"
        ? "h-10 px-5 text-sm gap-2"
        : "h-8.5 px-4 text-xs gap-1.5";

  const variantStyle: React.CSSProperties =
    variant === "accent"
      ? {
          backgroundColor: "var(--spc-accent)",
          color: "var(--spc-ink-on-accent)",
          border: "1px solid transparent",
        }
      : variant === "secondary"
        ? {
            backgroundColor: "var(--spc-layer-1)",
            color: "var(--spc-ink)",
            border: "1px solid var(--spc-border-strong)",
          }
        : variant === "negative"
          ? {
              backgroundColor: "var(--spc-negative-soft)",
              color: "var(--spc-negative-ink)",
              border: "1px solid var(--spc-border-negative)",
            }
          : {
              backgroundColor: "transparent",
              color: "var(--spc-accent-ink)",
              border: "1px solid transparent",
            };

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        borderRadius: "var(--spc-radius-pill)",
        fontFamily: "var(--spc-font-sans)",
        ...variantStyle,
        ...style,
      }}
      className={`spc-btn-motion spc-focus-ring inline-flex items-center justify-center font-semibold whitespace-nowrap select-none ${sizeClass} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer hover:brightness-95"
      } ${className}`}
      {...rest}
    >
      {loading ? <SpectrumSpinner size={13} /> : null}
      {children}
    </button>
  );
}

export interface SpectrumActionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
}

/**
 * Compact 8px rounded studio ActionButton for tool rails and property inspectors.
 */
export function SpectrumActionButton({
  selected = false,
  disabled = false,
  className = "",
  style,
  children,
  type = "button",
  ...rest
}: SpectrumActionButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      aria-pressed={selected}
      style={{
        backgroundColor: selected ? "var(--spc-accent-soft)" : "var(--spc-layer-2)",
        color: selected ? "var(--spc-accent-ink)" : "var(--spc-ink-secondary)",
        border: selected ? "1px solid var(--spc-border-focus)" : "1px solid var(--spc-border)",
        borderRadius: "var(--spc-radius-md)",
        fontFamily: "var(--spc-font-sans)",
        ...style,
      }}
      className={`spc-btn-motion spc-focus-ring inline-flex h-8 items-center justify-center gap-1.5 px-2.5 text-xs font-semibold whitespace-nowrap select-none ${
        disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer hover:brightness-95"
      } ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export interface SpectrumPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  level?: 1 | 2;
  elevated?: boolean;
}

export function SpectrumPanel({
  level = 1,
  elevated = false,
  className = "",
  style,
  children,
  ...rest
}: SpectrumPanelProps) {
  return (
    <div
      style={{
        backgroundColor: level === 1 ? "var(--spc-layer-1)" : "var(--spc-layer-2)",
        border: "1px solid var(--spc-border)",
        borderRadius: "var(--spc-radius-lg)",
        boxShadow: elevated ? "var(--spc-shadow-popover)" : "var(--spc-shadow-panel)",
        ...style,
      }}
      className={className}
      {...rest}
    >
      {children}
    </div>
  );
}

export type SpectrumBadgeTone =
  | "accent"
  | "positive"
  | "notice"
  | "negative"
  | "magenta"
  | "neutral";

export function SpectrumBadge({
  tone = "neutral",
  dot = false,
  pulse = false,
  className = "",
  children,
}: {
  tone?: SpectrumBadgeTone;
  dot?: boolean;
  pulse?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const map: Record<SpectrumBadgeTone, { bg: string; fg: string; dotColor: string }> = {
    accent: {
      bg: "var(--spc-accent-soft)",
      fg: "var(--spc-accent-ink)",
      dotColor: "var(--spc-accent)",
    },
    positive: {
      bg: "var(--spc-positive-soft)",
      fg: "var(--spc-positive-ink)",
      dotColor: "var(--spc-positive)",
    },
    notice: {
      bg: "var(--spc-notice-soft)",
      fg: "var(--spc-notice-ink)",
      dotColor: "var(--spc-notice)",
    },
    negative: {
      bg: "var(--spc-negative-soft)",
      fg: "var(--spc-negative-ink)",
      dotColor: "var(--spc-negative)",
    },
    magenta: {
      bg: "var(--spc-magenta-soft)",
      fg: "var(--spc-magenta-ink)",
      dotColor: "var(--spc-magenta)",
    },
    neutral: {
      bg: "var(--spc-layer-3)",
      fg: "var(--spc-ink-secondary)",
      dotColor: "var(--spc-ink-muted)",
    },
  };
  const styleCfg = map[tone];
  return (
    <span
      style={{
        backgroundColor: styleCfg.bg,
        color: styleCfg.fg,
        borderRadius: "var(--spc-radius-sm)",
        fontFamily: "var(--spc-font-sans)",
      }}
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap ${className}`}
    >
      {dot ? (
        <span
          style={{ backgroundColor: styleCfg.dotColor }}
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${pulse ? "spc-pulse" : ""}`}
        />
      ) : null}
      {children}
    </span>
  );
}

export function SpectrumTextField({
  id,
  label,
  value,
  onChange,
  placeholder,
  hint,
  error,
  disabled = false,
  mono = false,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  hint?: string;
  error?: string | null;
  disabled?: boolean;
  mono?: boolean;
}) {
  const errId = `${id}-error`;
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        style={{ color: "var(--spc-ink-secondary)" }}
        className="block text-xs font-semibold"
      >
        {label}
      </label>
      <div
        style={{
          backgroundColor: disabled ? "var(--spc-layer-2)" : "var(--spc-layer-1)",
          border: "1px solid var(--spc-border-strong)",
          borderRadius: "var(--spc-radius-md)",
        }}
        className={`spc-input-shell flex items-center px-3 py-1.5 ${error ? "spc-input-error" : ""} ${
          disabled ? "opacity-55" : ""
        }`}
      >
        <input
          id={id}
          type="text"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error ? errId : undefined}
          style={{
            color: "var(--spc-ink)",
            fontFamily: mono ? "var(--spc-font-mono)" : "var(--spc-font-sans)",
          }}
          className="w-full bg-transparent text-xs outline-none placeholder:opacity-55 disabled:cursor-not-allowed"
        />
      </div>
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--spc-negative-ink)" }}
          className="flex items-center gap-1.5 text-[11px] font-semibold"
        >
          <SpectrumIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p style={{ color: "var(--spc-ink-muted)" }} className="text-[11px]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function SpectrumSlider({
  id,
  label,
  value,
  min = 0,
  max = 100,
  unit = "%",
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  min?: number;
  max?: number;
  unit?: string;
  onChange: (next: number) => void;
}) {
  const pct = Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100));
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <label htmlFor={id} style={{ color: "var(--spc-ink-secondary)" }} className="font-semibold">
          {label}
        </label>
        <span
          style={{
            fontFamily: "var(--spc-font-mono)",
            color: "var(--spc-ink)",
            backgroundColor: "var(--spc-layer-2)",
            borderRadius: "var(--spc-radius-xs)",
          }}
          className="spc-tabular px-1.5 py-0.5 text-[11px] font-semibold"
        >
          {value}
          {unit}
        </span>
      </div>
      <div className="relative flex h-5 items-center">
        <div
          style={{ backgroundColor: "var(--spc-layer-3)" }}
          className="h-1.5 w-full overflow-hidden rounded-full"
        >
          <div
            style={{ width: `${pct}%`, backgroundColor: "var(--spc-accent)" }}
            className="h-full rounded-full"
          />
        </div>
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="spc-focus-ring absolute inset-0 h-full w-full cursor-pointer opacity-0"
        />
        <span
          aria-hidden="true"
          style={{
            left: `${pct}%`,
            backgroundColor: "var(--spc-layer-1)",
            borderColor: "var(--spc-accent)",
          }}
          className="pointer-events-none absolute h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 shadow-sm"
        />
      </div>
    </div>
  );
}

export function SpectrumSwitch({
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
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="spc-focus-ring flex w-full cursor-pointer items-center justify-between gap-3 rounded-[8px] py-1 text-left"
    >
      <div className="min-w-0">
        <div style={{ color: "var(--spc-ink)" }} className="text-xs font-semibold">
          {label}
        </div>
        {description ? (
          <div style={{ color: "var(--spc-ink-muted)" }} className="text-[11px]">
            {description}
          </div>
        ) : null}
      </div>
      <span
        style={{
          backgroundColor: checked ? "var(--spc-accent)" : "var(--spc-layer-3)",
          borderRadius: "var(--spc-radius-pill)",
        }}
        className="spc-btn-motion relative inline-flex h-5 w-9 shrink-0 items-center p-0.5"
      >
        <span
          style={{
            backgroundColor: "var(--spc-layer-1)",
            transform: checked ? "translateX(16px)" : "translateX(0px)",
          }}
          className="spc-btn-motion inline-flex h-4 w-4 items-center justify-center rounded-full shadow-xs"
        >
          {checked ? <Check size={10} style={{ color: "var(--spc-accent-ink)" }} /> : null}
        </span>
      </span>
    </button>
  );
}

export default function SpectrumPrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [selectedTool, setSelectedTool] = React.useState<"move" | "pen" | "type" | "swatch">("pen");
  const [opacity, setOpacity] = React.useState(88);
  const [feather, setFeather] = React.useState(12);
  const [exporting, setExporting] = React.useState(false);
  const [statusMsg, setStatusMsg] = React.useState<string | null>(null);
  const [fieldVal, setFieldVal] = React.useState("Display_P3_Hero_01");
  const [fieldErr, setFieldErr] = React.useState<string | null>(null);
  const [snapGrid, setSnapGrid] = React.useState(true);
  const [softProof, setSoftProof] = React.useState(false);
  const [raceRun, setRaceRun] = React.useState(0);
  const [raceOn, setRaceOn] = React.useState(true);

  const replayMotion = () => {
    setRaceOn(false);
    setRaceRun((c) => c + 1);
    window.setTimeout(() => setRaceOn(true), 40);
  };

  const triggerExport = () => {
    setExporting(true);
    window.setTimeout(() => {
      setExporting(false);
      setStatusMsg(
        isZh
          ? `已导出 ${fieldVal}.svg (Display P3 · ${opacity}%)`
          : `Exported ${fieldVal}.svg (Display P3 · ${opacity}%)`
      );
    }, 650);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--spc-bg)",
        color: "var(--spc-ink)",
        fontFamily: "var(--spc-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Header */}
        <SpectrumPanel level={1} className="flex flex-wrap items-center justify-between gap-3 p-4">
          <div className="flex items-center gap-3">
            <ChromaForgeMark className="h-8 w-8" />
            <div>
              <h1 className="text-base font-bold tracking-[-0.02em] sm:text-lg">
                {isZh
                  ? "色域工坊 · 原语与四阶中性灰实验室"
                  : "ChromaForge Studio · Primitives & Neutral Lab"}
              </h1>
              <p style={{ color: "var(--spc-ink-muted)" }} className="text-xs">
                {isZh
                  ? "无偏色四阶中性表面、全圆角药丸主按钮、8px 工具栏动作按钮与检视滑块。"
                  : "Achromatic four-step neutral surfaces, full-pill CTAs, 8px tool ActionButtons, and inspector sliders."}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <SpectrumBadge tone="accent" dot>
              Display P3
            </SpectrumBadge>
            <SpectrumBadge tone="positive" dot pulse>
              {isZh ? "校色引擎就绪" : "Color Managed"}
            </SpectrumBadge>
          </div>
        </SpectrumPanel>

        {/* Four-Step Neutral Elevation Ladder */}
        <SpectrumPanel level={1} className="space-y-3 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold">
              {isZh ? "四阶中性灰表面阶梯 (无色偏画布架构)" : "Four-Step Achromatic Surface Ladder"}
            </h2>
            <span
              style={{ fontFamily: "var(--spc-font-mono)", color: "var(--spc-ink-muted)" }}
              className="text-[11px]"
            >
              Layer 1 → Canvas → Layer 2 → Layer 3
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "Step 1 · Layer 1",
                code: "Gray 25 / #222",
                bg: "var(--spc-layer-1)",
                role: isZh ? "浮层检视器与主卡片" : "Elevated inspector & cards",
              },
              {
                step: "Step 2 · Base Canvas",
                code: "Gray 50 / #1B1",
                bg: "var(--spc-bg)",
                role: isZh ? "工坊基础工作区画布" : "Studio root backdrop",
              },
              {
                step: "Step 3 · Layer 2",
                code: "Gray 75 / #2C2",
                bg: "var(--spc-layer-2)",
                role: isZh ? "左侧工具栏与二级凹槽" : "Tool rails & secondary wells",
              },
              {
                step: "Step 4 · Layer 3",
                code: "Gray 100 / #393",
                bg: "var(--spc-layer-3)",
                role: isZh ? "滑块轨道与中性徽章底" : "Slider tracks & neutral chips",
              },
            ].map((item) => (
              <div
                key={item.step}
                style={{
                  backgroundColor: item.bg,
                  border: "1px solid var(--spc-border)",
                  borderRadius: "var(--spc-radius-md)",
                }}
                className="space-y-1.5 p-3"
              >
                <div className="text-xs font-bold">{item.step}</div>
                <div
                  style={{ fontFamily: "var(--spc-font-mono)", color: "var(--spc-accent-ink)" }}
                  className="text-[11px] font-semibold"
                >
                  {item.code}
                </div>
                <div style={{ color: "var(--spc-ink-muted)" }} className="text-[11px]">
                  {item.role}
                </div>
              </div>
            ))}
          </div>
        </SpectrumPanel>

        {/* Pill CTA vs 8px ActionButton + Semantic Badges */}
        <div className="grid gap-5 lg:grid-cols-12">
          <SpectrumPanel level={1} className="min-w-0 space-y-4 p-4 sm:p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-bold">
                {isZh
                  ? "双轨按钮几何：药丸主流程 CTA vs 8px 动作按钮"
                  : "Dual Button Geometry: Pill Workflow CTAs vs 8px ActionButtons"}
              </h2>
              {statusMsg ? <SpectrumBadge tone="positive">{statusMsg}</SpectrumBadge> : null}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <SpectrumButton variant="accent" loading={exporting} onClick={triggerExport}>
                <SpectrumIcon icon={Download} size="sm" />
                <span>
                  {exporting
                    ? isZh
                      ? "导出中…"
                      : "Exporting…"
                    : isZh
                      ? "导出 Display P3"
                      : "Export Display P3"}
                </span>
              </SpectrumButton>
              <SpectrumButton
                variant="secondary"
                onClick={() =>
                  setStatusMsg(
                    isZh
                      ? `已保存预设 (透明度 ${opacity}% · 羽化 ${feather}px)`
                      : `Preset saved (${opacity}% opacity · ${feather}px feather)`
                  )
                }
              >
                {isZh ? "另存为预设" : "Save Preset"}
              </SpectrumButton>
              <SpectrumButton
                variant="quiet"
                onClick={() => {
                  setOpacity(88);
                  setFeather(12);
                  setStatusMsg(isZh ? "参数已恢复默认值" : "Parameters reset to defaults");
                }}
              >
                {isZh ? "重置参数" : "Reset"}
              </SpectrumButton>
              <SpectrumButton
                variant="negative"
                onClick={() =>
                  setStatusMsg(
                    isZh
                      ? "图层已移入工坊回收站，可随时撤销"
                      : "Layer moved to studio trash (undoable)"
                  )
                }
              >
                {isZh ? "删除图层" : "Delete"}
              </SpectrumButton>
              <SpectrumButton variant="accent" disabled>
                {isZh ? "禁用态" : "Disabled"}
              </SpectrumButton>
            </div>

            <div className="space-y-2 border-t border-[var(--spc-border)] pt-3">
              <div style={{ color: "var(--spc-ink-muted)" }} className="text-[11px] font-semibold">
                {isZh
                  ? "工具栏 8px ActionButton（点击切换激活态）"
                  : "Toolbar 8px ActionButtons (click to select)"}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    { id: "move", icon: Move, label: isZh ? "选择 (V)" : "Select (V)" },
                    { id: "pen", icon: PenTool, label: isZh ? "钢笔 (P)" : "Pen (P)" },
                    { id: "type", icon: Type, label: isZh ? "排版 (T)" : "Type (T)" },
                    { id: "swatch", icon: Palette, label: isZh ? "色板 (I)" : "Swatch (I)" },
                  ] as const
                ).map((tool) => (
                  <SpectrumActionButton
                    key={tool.id}
                    selected={selectedTool === tool.id}
                    onClick={() => setSelectedTool(tool.id)}
                  >
                    <SpectrumIcon icon={tool.icon} size="sm" />
                    <span>{tool.label}</span>
                  </SpectrumActionButton>
                ))}
              </div>
            </div>

            <div className="space-y-2 border-t border-[var(--spc-border)] pt-3">
              <div style={{ color: "var(--spc-ink-muted)" }} className="text-[11px] font-semibold">
                {isZh ? "语义状态徽章矩阵" : "Semantic Status Badges"}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <SpectrumBadge tone="accent" dot>
                  Display P3
                </SpectrumBadge>
                <SpectrumBadge tone="positive" dot>
                  {isZh ? "已签核" : "Approved"}
                </SpectrumBadge>
                <SpectrumBadge tone="notice" dot>
                  {isZh ? "色域溢色提醒" : "Gamut Warning"}
                </SpectrumBadge>
                <SpectrumBadge tone="negative" dot>
                  {isZh ? "缺失字体" : "Missing Font"}
                </SpectrumBadge>
                <SpectrumBadge tone="magenta" dot>
                  {isZh ? "专色批注 #4" : "Spot Pin #4"}
                </SpectrumBadge>
                <SpectrumBadge tone="neutral">1440×900</SpectrumBadge>
              </div>
            </div>
          </SpectrumPanel>

          {/* 7-State Inspector Form + Sliders + Skeleton */}
          <SpectrumPanel level={1} className="min-w-0 space-y-4 p-4 sm:p-5 lg:col-span-5">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-1.5 text-sm font-bold">
                <SpectrumIcon icon={SlidersHorizontal} size="sm" />
                <span>{isZh ? "属性检视控件与校验" : "Inspector Controls & Validation"}</span>
              </h2>
              <SpectrumBadge tone="neutral">
                <SpectrumIcon icon={Layers} size="xs" />
                <span>{selectedTool.toUpperCase()}</span>
              </SpectrumBadge>
            </div>

            <SpectrumTextField
              id="spc-prim-layer"
              label={isZh ? "画板导出标识" : "Artboard Export Slug"}
              value={fieldVal}
              onChange={(e) => {
                const next = e.target.value;
                setFieldVal(next);
                if (!/^[A-Za-z0-9_-]{3,}$/.test(next.trim())) {
                  setFieldErr(
                    isZh
                      ? "仅支持字母、数字、下划线与短横线（至少 3 位）。"
                      : "Use at least 3 alphanumeric, underscore, or hyphen characters."
                  );
                } else {
                  setFieldErr(null);
                }
              }}
              mono
              error={fieldErr}
              hint={
                isZh
                  ? "清空输入可立即触发行内校验告警态"
                  : "Clear input to inspect inline error state"
              }
            />

            <SpectrumSlider
              id="spc-prim-opacity"
              label={isZh ? "图层不透明度" : "Layer Opacity"}
              value={opacity}
              onChange={setOpacity}
            />
            <SpectrumSlider
              id="spc-prim-feather"
              label={isZh ? "蒙版羽化半径" : "Mask Feather"}
              value={feather}
              max={64}
              unit="px"
              onChange={setFeather}
            />

            <div className="space-y-2 border-t border-[var(--spc-border)] pt-3">
              <SpectrumSwitch
                checked={snapGrid}
                onChange={setSnapGrid}
                label={isZh ? "对齐像素栅格 (8px)" : "Snap to 8px Pixel Grid"}
              />
              <SpectrumSwitch
                checked={softProof}
                onChange={setSoftProof}
                label={isZh ? "CMYK 印刷软打样" : "CMYK Soft-Proof Simulation"}
              />
            </div>

            <div className="space-y-1.5 border-t border-[var(--spc-border)] pt-3">
              <div
                style={{ color: "var(--spc-ink-muted)" }}
                className="flex items-center gap-1.5 text-[11px] font-semibold"
              >
                <SpectrumIcon icon={Eye} size="xs" />
                <span>{isZh ? "资产缩略图骨架加载态" : "Asset Thumbnail Skeleton"}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <SpectrumSkeleton className="h-8 w-full" />
                <SpectrumSkeleton className="h-8 w-full" />
                <SpectrumSkeleton className="h-8 w-full" />
              </div>
            </div>
          </SpectrumPanel>
        </div>

        {/* Motion Lab */}
        <SpectrumPanel level={1} className="space-y-3 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-bold">
                {isZh ? "动效曲线与阻尼实验室" : "Studio Motion Curve Lab"}
              </h2>
              <p
                style={{ fontFamily: "var(--spc-font-mono)", color: "var(--spc-ink-muted)" }}
                className="text-[11px]"
              >
                cubic-bezier(0.2, 0, 0, 1) · 130ms / 180ms / 240ms
              </p>
            </div>
            <SpectrumButton variant="secondary" size="sm" onClick={replayMotion}>
              <SpectrumIcon icon={raceOn ? RotateCcw : Play} size="xs" />
              <span>{isZh ? "重放时序" : "Replay"}</span>
            </SpectrumButton>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              {
                label: isZh ? "药丸与工具反馈 (130ms)" : "Pill & Tool Feedback (130ms)",
                ms: 130,
                color: "var(--spc-accent)",
              },
              {
                label: isZh ? "检视浮层展开 (180ms)" : "Popover Reveal (180ms)",
                ms: 180,
                color: "var(--spc-positive)",
              },
              {
                label: isZh ? "画板面板切换 (240ms)" : "Panel Transition (240ms)",
                ms: 240,
                color: "var(--spc-magenta)",
              },
            ].map((track) => (
              <div
                key={`${track.label}-${raceRun}`}
                style={{
                  backgroundColor: "var(--spc-layer-2)",
                  border: "1px solid var(--spc-border)",
                  borderRadius: "var(--spc-radius-md)",
                }}
                className="space-y-2 p-3"
              >
                <div className="text-xs font-semibold">{track.label}</div>
                <div
                  style={{ backgroundColor: "var(--spc-layer-3)" }}
                  className="h-2 w-full overflow-hidden rounded-full"
                >
                  <div
                    style={{
                      width: raceOn ? "100%" : "10%",
                      backgroundColor: track.color,
                      transition: `width ${track.ms * 2.5}ms cubic-bezier(0.2, 0, 0, 1)`,
                    }}
                    className="h-full rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </SpectrumPanel>
      </div>
    </div>
  );
}
