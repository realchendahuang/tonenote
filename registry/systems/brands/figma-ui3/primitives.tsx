import {
  Code2,
  Component,
  Eye,
  Frame,
  Grid2x2,
  Layers,
  Lock,
  MessageCircle,
  MousePointer2,
  PenTool,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Square,
  Type,
  Variable,
} from "lucide-react";
import * as React from "react";

export type FigmaLocale = "zh" | "en";
export type FigmaToolId = "move" | "frame" | "shape" | "pen" | "text" | "comment";
export type FigmaLayerKind = "frame" | "component" | "instance" | "autolayout" | "text" | "vector";

/**
 * Clean-room geometric vector Bezier node & handle mark (zero proprietary Figma logos).
 */
export function FigmaVectorMark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M5 17C5 10.5 10.5 7 19 7"
        stroke="var(--fig-blue)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path d="M11 7H18.5" stroke="var(--fig-purple)" strokeWidth="1.25" strokeDasharray="2 2" />
      <rect
        x="3"
        y="15"
        width="4.5"
        height="4.5"
        rx="1"
        fill="var(--fig-panel)"
        stroke="var(--fig-blue)"
        strokeWidth="1.5"
      />
      <rect
        x="16.5"
        y="4.75"
        width="4.5"
        height="4.5"
        rx="1"
        fill="var(--fig-panel)"
        stroke="var(--fig-blue)"
        strokeWidth="1.5"
      />
      <circle cx="11" cy="7" r="2.2" fill="var(--fig-purple)" />
    </svg>
  );
}

/**
 * Ultra-crisp 1.25px calibrated Figma UI3 vector tool icon wrapper.
 */
export type FigmaIconSize = "xs" | "sm" | "md" | "lg";

const FIGMA_ICON_SPECS: Record<FigmaIconSize, { px: number; stroke: number }> = {
  xs: { px: 12, stroke: 1.35 },
  sm: { px: 14, stroke: 1.25 },
  md: { px: 16, stroke: 1.25 },
  lg: { px: 18, stroke: 1.3 },
};

export function FigmaIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: FigmaIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = FIGMA_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Authentic Figma UI3 Layer Tree SVG Glyphs:
 * Frame (#), Component Master (4-diamond ❖), Instance (◇), Auto-Layout, Text (T), Vector.
 */
export function FigmaLayerGlyph({ kind, size = 13 }: { kind: FigmaLayerKind; size?: number }) {
  switch (kind) {
    case "component":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          className="shrink-0"
          aria-hidden="true"
        >
          <path d="M8 1.5L10.3 3.8L8 6.1L5.7 3.8L8 1.5Z" fill="var(--fig-purple-fg)" />
          <path d="M12.2 5.7L14.5 8L12.2 10.3L9.9 8L12.2 5.7Z" fill="var(--fig-purple-fg)" />
          <path d="M8 9.9L10.3 12.2L8 14.5L5.7 12.2L8 9.9Z" fill="var(--fig-purple-fg)" />
          <path d="M3.8 5.7L6.1 8L3.8 10.3L1.5 8L3.8 5.7Z" fill="var(--fig-purple-fg)" />
        </svg>
      );
    case "instance":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          className="shrink-0"
          aria-hidden="true"
        >
          <path
            d="M8 2.2L13.8 8L8 13.8L2.2 8L8 2.2Z"
            stroke="var(--fig-purple-fg)"
            strokeWidth="1.35"
          />
        </svg>
      );
    case "frame":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          className="shrink-0"
          aria-hidden="true"
        >
          <path
            d="M5 2V14M11 2V14M2 5H14M2 11H14"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </svg>
      );
    case "autolayout":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          className="shrink-0"
          aria-hidden="true"
        >
          <rect
            x="2.5"
            y="3"
            width="4.2"
            height="10"
            rx="1"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <rect
            x="9.3"
            y="3"
            width="4.2"
            height="10"
            rx="1"
            stroke="currentColor"
            strokeWidth="1.25"
          />
        </svg>
      );
    case "text":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          className="shrink-0"
          aria-hidden="true"
        >
          <path
            d="M3.5 3.5H12.5M8 3.5V12.5M6 12.5H10"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </svg>
      );
    case "vector":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          className="shrink-0"
          aria-hidden="true"
        >
          <path
            d="M3.5 12.5C3.5 7 7 3.5 12.5 3.5"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <rect
            x="2.2"
            y="11.2"
            width="2.6"
            height="2.6"
            stroke="currentColor"
            strokeWidth="1.15"
          />
          <rect
            x="11.2"
            y="2.2"
            width="2.6"
            height="2.6"
            stroke="currentColor"
            strokeWidth="1.15"
          />
        </svg>
      );
  }
}

/**
 * Compact UI3 Loading Spinner & Skeleton Placeholders (prefers-reduced-motion safe).
 */
export function FigmaSpinner({
  size = "xs",
  label = "Loading",
  className = "",
}: {
  size?: "xs" | "sm";
  label?: string;
  className?: string;
}) {
  const dim = size === "sm" ? "h-4 w-4" : "h-3 w-3";
  return (
    <span role="status" aria-label={label} className={`fig-spinner shrink-0 ${dim} ${className}`} />
  );
}

export function FigmaSkeleton({ className = "h-3.5 w-full" }: { className?: string }) {
  return <div aria-hidden="true" className={`fig-skeleton ${className}`} />;
}

/**
 * Compact UI3 24px / 28px Text Field with inline validation error & focus ring.
 */
export function FigmaTextField({
  id,
  label,
  error,
  size = "sm",
  className = "",
  ...props
}: Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> & {
  id: string;
  label?: string;
  error?: string;
  size?: "sm" | "md";
}) {
  return (
    <div className="min-w-0 space-y-1">
      {label ? (
        <label htmlFor={id} className="block text-[11px] font-medium text-[var(--fig-ink-muted)]">
          {label}
        </label>
      ) : null}
      <div
        style={{ height: size === "md" ? "var(--fig-control-h-lg)" : "var(--fig-control-h)" }}
        className={`fig-input-well flex items-center px-2.5 ${
          error ? "fig-input-well-error" : ""
        } ${className}`}
      >
        <input
          id={id}
          aria-invalid={Boolean(error) || undefined}
          className="w-full min-w-0 bg-transparent text-[11.5px] text-[var(--fig-ink)] placeholder:text-[var(--fig-ink-tertiary)] focus:outline-none"
          {...props}
        />
      </div>
      {error ? (
        <p role="alert" className="text-[10.5px] font-medium text-[var(--fig-error-fg)]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export interface FigmaButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "blue" | "purple" | "secondary" | "ghost";
  size?: "xs" | "sm" | "md";
  loading?: boolean;
}

export function FigmaButton({
  variant = "secondary",
  size = "sm",
  loading = false,
  disabled,
  className = "",
  style,
  children,
  ...props
}: FigmaButtonProps) {
  const hasHiddenClass = /\bhidden\b/.test(className);
  const sizeClass =
    size === "xs"
      ? "h-6 px-2 text-[11px] gap-1"
      : size === "md"
        ? "h-7 px-3 text-[11.5px] gap-1.5"
        : "h-6 px-2.5 text-[11px] gap-1.5";

  const styleMap: Record<NonNullable<FigmaButtonProps["variant"]>, React.CSSProperties> = {
    blue: {
      backgroundColor: "var(--fig-blue)",
      color: "var(--fig-blue-on-fill)",
      border: "1px solid transparent",
    },
    purple: {
      backgroundColor: "var(--fig-purple)",
      color: "var(--fig-purple-on-fill)",
      border: "1px solid transparent",
    },
    secondary: {
      backgroundColor: "var(--fig-well)",
      color: "var(--fig-ink)",
      border: "1px solid var(--fig-border)",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--fig-ink-secondary)",
      border: "1px solid transparent",
    },
  };

  return (
    <button
      type="button"
      disabled={Boolean(disabled || loading)}
      aria-busy={loading || undefined}
      style={{
        borderRadius: "var(--fig-radius-control)",
        fontWeight: 500,
        ...styleMap[variant],
        ...style,
      }}
      className={[
        hasHiddenClass
          ? "fig-snap select-none items-center justify-center whitespace-nowrap"
          : "fig-snap inline-flex select-none items-center justify-center whitespace-nowrap",
        variant === "blue"
          ? "hover:bg-[var(--fig-blue-hover)]"
          : variant === "purple"
            ? "hover:brightness-110"
            : variant === "secondary"
              ? "hover:bg-[var(--fig-well-hover)]"
              : "hover:bg-[var(--fig-hover)] hover:text-[var(--fig-ink)]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fig-blue)]",
        "disabled:cursor-not-allowed disabled:opacity-55",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <FigmaSpinner size="xs" /> : null}
      {children}
    </button>
  );
}

export type FigmaBadgeTone = "blue" | "purple" | "green" | "neutral";

export function FigmaBadge({
  tone = "neutral",
  children,
}: {
  tone?: FigmaBadgeTone;
  children: React.ReactNode;
}) {
  const styles: Record<FigmaBadgeTone, React.CSSProperties> = {
    blue: {
      backgroundColor: "var(--fig-blue-soft)",
      color: "var(--fig-blue-fg)",
      borderColor: "var(--fig-blue-border)",
    },
    purple: {
      backgroundColor: "var(--fig-purple-soft)",
      color: "var(--fig-purple-fg)",
      borderColor: "var(--fig-purple-border)",
    },
    green: {
      backgroundColor: "var(--fig-green-soft)",
      color: "var(--fig-green)",
      borderColor: "transparent",
    },
    neutral: {
      backgroundColor: "var(--fig-well)",
      color: "var(--fig-ink-secondary)",
      borderColor: "var(--fig-border)",
    },
  };

  return (
    <span
      style={styles[tone]}
      className="inline-flex h-5 items-center gap-1 rounded-[4px] border px-1.5 text-[10.5px] font-medium whitespace-nowrap"
    >
      {children}
    </span>
  );
}

/**
 * Compact 24px UI3 Scrubbable Numeric Input Well (drag prefix label horizontally to scrub!).
 */
export function FigmaScrubInput({
  label,
  value,
  onChange,
  min = 0,
  max = 999,
  step = 1,
  suffix = "",
  className = "",
}: {
  label: string;
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
  className?: string;
}) {
  const clamp = (n: number) => Math.min(max, Math.max(min, Math.round(n / step) * step));

  const startScrub = (e: React.PointerEvent<HTMLSpanElement>) => {
    e.preventDefault();
    const startX = e.clientX;
    const startVal = value;

    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      onChange(clamp(startVal + Math.round(dx / 2) * step));
    };
    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  return (
    <div className={`fig-input-well flex min-w-0 items-center gap-1.5 px-2 ${className}`}>
      <span
        onPointerDown={startScrub}
        title="Drag left/right to scrub"
        style={{ fontFamily: "var(--fig-font-mono)" }}
        className="shrink-0 cursor-ew-resize select-none text-[10.5px] font-medium text-[var(--fig-ink-muted)] hover:text-[var(--fig-blue-fg)]"
      >
        {label}
      </span>
      <input
        type="number"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => {
          const parsed = Number(e.target.value);
          if (!Number.isNaN(parsed)) onChange(clamp(parsed));
        }}
        className="w-full min-w-0 bg-transparent text-[11.5px] font-medium text-[var(--fig-ink)] tabular-nums focus:outline-none"
      />
      {suffix ? (
        <span className="shrink-0 text-[10.5px] text-[var(--fig-ink-tertiary)]">{suffix}</span>
      ) : null}
    </div>
  );
}

/**
 * Authentic Figma UI3 Selection Bounding Box with 8px white corner resize handles & dimension pill.
 */
export function FigmaSelectionFrame({
  label,
  dimensions,
  mode = "selection",
  selected = true,
  onClick,
  children,
  className = "",
}: {
  label: string;
  dimensions?: string;
  mode?: "selection" | "component";
  selected?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  const accent = mode === "component" ? "var(--fig-purple)" : "var(--fig-blue)";
  const accentFg = mode === "component" ? "var(--fig-purple-fg)" : "var(--fig-blue-fg)";

  return (
    <div
      onClick={onClick}
      className={`relative min-w-0 ${onClick ? "cursor-pointer" : ""} ${className}`}
    >
      {/* Top-Left Frame / Component Name Tag */}
      <div
        style={{ color: selected ? accentFg : "var(--fig-ink-muted)" }}
        className="mb-1 flex items-center gap-1 text-[10.5px] font-medium leading-none select-none"
      >
        {mode === "component" ? <FigmaLayerGlyph kind="component" size={11} /> : null}
        <span className="truncate">{label}</span>
      </div>

      {/* Bounding Box */}
      <div
        style={{
          outline: selected ? `1.5px solid ${accent}` : "1px solid transparent",
          outlineOffset: "0px",
          transition: "outline-color var(--fig-dur-snap) var(--fig-ease-snap)",
        }}
        className="relative"
      >
        {children}

        {/* Four 8px Corner Resize Handles */}
        {selected ? (
          <>
            {(
              [
                "-top-1 -left-1",
                "-top-1 -right-1",
                "-bottom-1 -left-1",
                "-bottom-1 -right-1",
              ] as const
            ).map((pos) => (
              <span
                key={pos}
                aria-hidden="true"
                style={{
                  borderColor: accent,
                  backgroundColor: "var(--fig-handle-bg)",
                }}
                className={`pointer-events-none absolute h-2 w-2 rounded-[1.5px] border-[1.5px] ${pos}`}
              />
            ))}
          </>
        ) : null}
      </div>

      {/* Bottom-Center Solid Dimension Pill */}
      {selected && dimensions ? (
        <div className="mt-1.5 flex justify-center">
          <span
            style={{
              backgroundColor: accent,
              color: "var(--fig-on-color)",
              fontFamily: "var(--fig-font-mono)",
            }}
            className="rounded-[3px] px-1.5 py-0.5 text-[10px] font-medium leading-none tabular-nums"
          >
            {dimensions}
          </span>
        </div>
      ) : null}
    </div>
  );
}

const DOCK_TOOLS: {
  id: FigmaToolId;
  keycap: string;
  zh: string;
  en: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
}[] = [
  { id: "move", keycap: "V", zh: "移动", en: "Move", icon: MousePointer2 },
  { id: "frame", keycap: "F", zh: "画板", en: "Frame", icon: Frame },
  { id: "shape", keycap: "R", zh: "矩形", en: "Shape", icon: Square },
  { id: "pen", keycap: "P", zh: "钢笔", en: "Pen", icon: PenTool },
  { id: "text", keycap: "T", zh: "文字", en: "Text", icon: Type },
  { id: "comment", keycap: "C", zh: "批注", en: "Comment", icon: MessageCircle },
];

/**
 * Authentic Figma UI3 Centered Floating Bottom Island Tool Dock.
 */
export function FigmaToolDock({
  activeTool,
  onSelectTool,
  devMode = false,
  onToggleDevMode,
  locale = "zh",
}: {
  activeTool: FigmaToolId;
  onSelectTool: (tool: FigmaToolId) => void;
  devMode?: boolean;
  onToggleDevMode?: () => void;
  locale?: FigmaLocale;
}) {
  return (
    <div
      role="toolbar"
      aria-label="Figma UI3 Tool Dock"
      className="fig-dock inline-flex max-w-full flex-wrap items-center justify-center gap-1 p-1.5"
    >
      {DOCK_TOOLS.map((tool) => {
        const active = activeTool === tool.id;
        return (
          <button
            key={tool.id}
            type="button"
            onClick={() => onSelectTool(tool.id)}
            title={`${locale === "zh" ? tool.zh : tool.en} (${tool.keycap})`}
            aria-label={`${locale === "zh" ? tool.zh : tool.en} (${tool.keycap})`}
            style={{
              backgroundColor: active ? "var(--fig-blue)" : "transparent",
              color: active ? "var(--fig-blue-on-fill)" : "var(--fig-ink-secondary)",
            }}
            className="fig-snap flex h-8 w-8 items-center justify-center rounded-[6px] hover:bg-[var(--fig-hover)] hover:text-[var(--fig-ink)]"
          >
            <FigmaIcon icon={tool.icon} size="md" />
          </button>
        );
      })}

      {onToggleDevMode ? (
        <>
          <span
            aria-hidden="true"
            style={{ backgroundColor: "var(--fig-divider)" }}
            className="mx-1 h-5 w-px"
          />
          <button
            type="button"
            onClick={onToggleDevMode}
            title="Dev Mode (⇧D)"
            style={{
              backgroundColor: devMode ? "var(--fig-green-fill)" : "var(--fig-well)",
              color: devMode ? "var(--fig-green-on-fill)" : "var(--fig-ink-secondary)",
            }}
            className="fig-snap inline-flex h-8 items-center gap-1.5 rounded-[6px] px-2.5 text-[11px] font-medium"
          >
            <FigmaIcon icon={Code2} size="sm" />
            <span className="hidden sm:inline">Dev</span>
          </button>
        </>
      ) : null}
    </div>
  );
}

/**
 * Live Multiplayer Colored Cursor Pointer + Name Pill.
 */
export function FigmaMultiplayerCursor({
  name,
  color,
  className = "",
  style,
}: {
  name: string;
  color: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        transition: "transform var(--fig-dur-cursor) var(--fig-ease-snap)",
        ...style,
      }}
      className={`pointer-events-none inline-flex items-start select-none ${className}`}
    >
      <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path
          d="M2.5 2L15 7.4L9.4 9.5L7.4 15L2.5 2Z"
          fill={color}
          stroke="var(--fig-on-color)"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
      </svg>
      <span
        style={{ backgroundColor: color, color: "var(--fig-on-color)" }}
        className="mt-3 -ml-1 rounded-[4px] px-1.5 py-0.5 text-[10px] font-semibold leading-none whitespace-nowrap shadow-sm"
      >
        {name}
      </span>
    </div>
  );
}

export function FigmaSwitch({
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
        backgroundColor: checked ? "var(--fig-blue)" : "var(--fig-well-hover)",
      }}
      className="fig-snap inline-flex h-[16px] w-[28px] shrink-0 items-center rounded-full p-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fig-blue)]"
    >
      <span
        style={{
          backgroundColor: "var(--fig-switch-thumb)",
          transform: checked ? "translateX(12px)" : "translateX(0px)",
          transition: "transform var(--fig-dur-snap) var(--fig-ease-snap)",
        }}
        className="block h-3 w-3 rounded-full"
      />
    </button>
  );
}

export function FigmaSegmented<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (val: T) => void;
}) {
  return (
    <div
      role="tablist"
      style={{ backgroundColor: "var(--fig-well)" }}
      className="inline-flex max-w-full flex-wrap items-center gap-0.5 rounded-[6px] p-0.5"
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
              backgroundColor: active ? "var(--fig-panel)" : "transparent",
              color: active ? "var(--fig-ink)" : "var(--fig-ink-muted)",
              boxShadow: active ? "0 1px 2px rgba(0,0,0,0.22)" : "none",
            }}
            className="fig-snap rounded-[4px] px-2.5 py-1 text-[11px] font-medium whitespace-nowrap"
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

/* ==========================================================================
 * Interactive Figma UI3 Primitives Laboratory
 * ========================================================================== */
export default function FigmaPrimitivesDemo({ locale = "zh" }: { locale?: FigmaLocale } = {}) {
  const isZh = locale === "zh";

  // 01. Selection Blue vs Component Purple Lab
  const [boxMode, setBoxMode] = React.useState<"selection" | "component">("selection");

  // 02. Compact 24px Scrubbable Inputs, Loading/Error Boundary & Bottom Island Tool Dock
  const [posX, setPosX] = React.useState(128);
  const [posY, setPosY] = React.useState(64);
  const [radius, setRadius] = React.useState(12);
  const [opacity, setOpacity] = React.useState(100);
  const [activeTool, setActiveTool] = React.useState<FigmaToolId>("move");
  const [devMode, setDevMode] = React.useState(false);
  const [publishing, setPublishing] = React.useState(false);
  const [tokenSlug, setTokenSlug] = React.useState("bad token!");

  // 03. 1.25px Tool Icon Calibration
  const [strokeMode, setStrokeMode] = React.useState<"ui3" | "default">("ui3");
  const [selectedIconId, setSelectedIconId] = React.useState("frame");

  // 04. Snappy 120ms Canvas Motion Lab
  const [slowMo, setSlowMo] = React.useState(false);
  const [raceActive, setRaceActive] = React.useState(true);
  const [raceRunId, setRaceRunId] = React.useState(0);
  const [pinKey, setPinKey] = React.useState(0);

  const replayTracks = React.useCallback(() => {
    setRaceActive(false);
    setRaceRunId((n) => n + 1);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setRaceActive(true);
      });
    });
  }, []);

  const toolIcons = [
    { id: "move", icon: MousePointer2, label: isZh ? "移动 V" : "Move V", role: "md · 16px Dock" },
    { id: "frame", icon: Frame, label: isZh ? "画板 F" : "Frame F", role: "md · 16px Dock" },
    { id: "shape", icon: Square, label: isZh ? "矩形 R" : "Shape R", role: "md · 16px Dock" },
    { id: "pen", icon: PenTool, label: isZh ? "钢笔 P" : "Pen P", role: "md · 16px Dock" },
    { id: "text", icon: Type, label: isZh ? "文字 T" : "Text T", role: "md · 16px Dock" },
    {
      id: "comment",
      icon: MessageCircle,
      label: isZh ? "批注 C" : "Comment C",
      role: "md · 16px Dock",
    },
    { id: "comp", icon: Component, label: isZh ? "组件 ❖" : "Component", role: "sm · 14px Panel" },
    { id: "var", icon: Variable, label: isZh ? "变量令牌" : "Variables", role: "sm · 14px Panel" },
    { id: "layers", icon: Layers, label: isZh ? "图层树" : "Layers", role: "sm · 14px Tree" },
    {
      id: "grid",
      icon: Grid2x2,
      label: isZh ? "布局网格" : "Layout Grid",
      role: "sm · 14px Panel",
    },
    { id: "eye", icon: Eye, label: isZh ? "可见性" : "Visibility", role: "xs · 12px Row" },
    { id: "lock", icon: Lock, label: isZh ? "锁定图层" : "Lock", role: "xs · 12px Row" },
  ];

  const activeIconMeta = toolIcons.find((i) => i.id === selectedIconId) ?? toolIcons[0];

  const motionTracks = [
    {
      id: "instant",
      name: isZh ? "工具岛点击响应（Instant Click）" : "Tool Dock Click (Instant)",
      spec: "60ms · cubic-bezier(0.2, 0, 0, 1)",
      durationMs: 60,
      easing: "var(--fig-ease-snap)",
      accent: "var(--fig-blue)",
    },
    {
      id: "snap",
      name: isZh ? "画布选区与 24px 槽聚焦（Core Snap）" : "Canvas Selection & 24px Well Focus",
      spec: "120ms · cubic-bezier(0.2, 0, 0, 1)",
      durationMs: 120,
      easing: "var(--fig-ease-snap)",
      accent: "var(--fig-purple)",
    },
    {
      id: "pin",
      name: isZh ? "批注图钉弹出（Pin Pop）" : "Canvas Comment Pin Pop",
      spec: "180ms · cubic-bezier(0.22, 1.15, 0.36, 1)",
      durationMs: 180,
      easing: "var(--fig-ease-pin)",
      accent: "var(--fig-green)",
    },
    {
      id: "cursor",
      name: isZh ? "多人光标平滑插值（Multiplayer Glide）" : "Multiplayer Cursor Glide",
      spec: "260ms · cubic-bezier(0.2, 0, 0, 1)",
      durationMs: 260,
      easing: "var(--fig-ease-snap)",
      accent: "var(--fig-coral)",
    },
  ];

  const speedMult = slowMo ? 3 : 1;

  return (
    <div className="fig-root fig-canvas min-h-full p-5 sm:p-10">
      <div className="mx-auto max-w-4xl space-y-12">
        {/* ================================================================
         * 01. Selection Blue (#0d99ff / #0c8ce9) vs Component Purple (#9747ff / #8a38f5)
         * ================================================================ */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <span
                style={{ fontFamily: "var(--fig-font-mono)", color: "var(--fig-blue-fg)" }}
                className="text-[11px] font-medium uppercase tracking-wider"
              >
                {isZh
                  ? "01 · 选区蓝 (#0d99ff / #0c8ce9) vs 组件紫 (#9747ff / #8a38f5)"
                  : "01 · Selection Blue (#0d99ff / #0c8ce9) vs Component Purple (#9747ff / #8a38f5)"}
              </span>
              <h2 className="mt-1 text-2xl font-semibold tracking-[-0.025em] sm:text-3xl">
                {isZh
                  ? "普通几何归选区蓝，复用系统归组件紫"
                  : "Blue Marks Geometry. Purple Marks Reusable Components."}
              </h2>
            </div>

            <FigmaSegmented
              value={boxMode}
              onChange={setBoxMode}
              options={[
                { value: "selection", label: isZh ? "普通画板 · Brand" : "Frame · Brand" },
                { value: "component", label: isZh ? "组件母版 · Component" : "Component · Purple" },
              ]}
            />
          </div>

          <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
            {/* Live Interactive Selection vs Component Bounding Box */}
            <div className="fig-panel flex min-w-0 flex-col items-center justify-center p-6 sm:p-8">
              <div className={boxMode === "component" ? "fig-variant-box p-4" : "p-4"}>
                <FigmaSelectionFrame
                  label={
                    boxMode === "component"
                      ? "Button / Primary · Variant=Default"
                      : "Hero Card · Auto Layout"
                  }
                  dimensions={`240 × 104 · R${radius}`}
                  mode={boxMode}
                  selected
                >
                  <div
                    style={{
                      borderRadius: `${radius}px`,
                      opacity: opacity / 100,
                      backgroundColor:
                        boxMode === "component" ? "var(--fig-purple-soft)" : "var(--fig-blue-soft)",
                      borderColor:
                        boxMode === "component"
                          ? "var(--fig-purple-border)"
                          : "var(--fig-blue-border)",
                    }}
                    className="flex h-[104px] w-[220px] max-w-full flex-col justify-between border p-3.5 sm:w-[240px]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <FigmaBadge tone={boxMode === "component" ? "purple" : "blue"}>
                        {boxMode === "component" ? "❖ Master" : "# Frame"}
                      </FigmaBadge>
                      <span
                        style={{ fontFamily: "var(--fig-font-mono)" }}
                        className="text-[10.5px] text-[var(--fig-ink-muted)]"
                      >
                        {opacity}%
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-[var(--fig-ink)]">
                      {boxMode === "component"
                        ? isZh
                          ? "组件紫虚线变体框与 8px 角点"
                          : "Purple Variant Set & 8px Handles"
                        : isZh
                          ? "选区蓝边界框与 8px 白色角点"
                          : "Blue Selection Box & 8px Handles"}
                    </div>
                  </div>
                </FigmaSelectionFrame>
              </div>
            </div>

            {/* Multiplayer Cursor Palette & Token Swatches */}
            <div className="fig-panel flex min-w-0 flex-col justify-between gap-4 p-5">
              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-[var(--fig-ink)]">
                  {isZh ? "核心画布与语义令牌" : "Core Canvas & Accent Tokens"}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { name: "Canvas", hex: "#e5e5e5 / #1e1e1e", bg: "var(--fig-canvas)" },
                    { name: "Panel", hex: "#ffffff / #2c2c2c", bg: "var(--fig-panel-elevated)" },
                    { name: "Brand Blue", hex: "#0070e0 / #0072e5", bg: "var(--fig-blue)" },
                    { name: "Component", hex: "#9747ff / #8a38f5", bg: "var(--fig-purple)" },
                  ].map((sw) => (
                    <div
                      key={sw.name}
                      style={{
                        backgroundColor: "var(--fig-well)",
                        borderColor: "var(--fig-border)",
                      }}
                      className="flex items-center gap-2 rounded-[6px] border p-2"
                    >
                      <span
                        style={{ backgroundColor: sw.bg, borderColor: "var(--fig-border-strong)" }}
                        className="h-5 w-5 shrink-0 rounded-[4px] border"
                      />
                      <div className="min-w-0">
                        <div className="truncate text-[11px] font-medium">{sw.name}</div>
                        <div
                          style={{ fontFamily: "var(--fig-font-mono)" }}
                          className="text-[10px] text-[var(--fig-ink-muted)]"
                        >
                          {sw.hex}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div
                style={{ borderColor: "var(--fig-divider)" }}
                className="space-y-2 border-t pt-3.5"
              >
                <div className="text-[11px] font-medium text-[var(--fig-ink-muted)]">
                  {isZh ? "实时多人协作光标标签" : "Multiplayer Cursor Tags"}
                </div>
                <div className="flex flex-wrap gap-3 pt-1">
                  <FigmaMultiplayerCursor name="Maya" color="#f24e1e" />
                  <FigmaMultiplayerCursor name="Kai" color="#14ae5c" />
                  <FigmaMultiplayerCursor name="Lin" color="#9747ff" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
         * 02. Compact 24px Scrubbable Inputs, Loading/Error & Tool Dock
         * ================================================================ */}
        <section className="grid gap-5 md:grid-cols-2">
          <div className="fig-panel min-w-0 space-y-4 p-5">
            <div className="flex items-center justify-between gap-2">
              <span
                style={{ fontFamily: "var(--fig-font-mono)" }}
                className="text-[11px] font-medium uppercase tracking-wider text-[var(--fig-ink-muted)]"
              >
                {isZh ? "02 · 24px 可拖拽微调输入槽" : "02 · 24px Scrubbable Property Wells"}
              </span>
              <FigmaBadge tone="blue">24px · tabular</FigmaBadge>
            </div>

            <p className="text-[11.5px] text-[var(--fig-ink-muted)]">
              {isZh
                ? "按住 X / Y / R / % 前缀左右拖拽，或直接输入数值——实时联动上方选区卡片。"
                : "Drag any prefix label (X, Y, R, %) horizontally to scrub, or type directly—updates the frame above live."}
            </p>

            <div className="grid grid-cols-2 gap-2">
              <FigmaScrubInput label="X" value={posX} onChange={setPosX} min={0} max={960} />
              <FigmaScrubInput label="Y" value={posY} onChange={setPosY} min={0} max={640} />
              <FigmaScrubInput
                label="R"
                value={radius}
                onChange={setRadius}
                min={0}
                max={32}
                suffix="px"
              />
              <FigmaScrubInput
                label="%"
                value={opacity}
                onChange={setOpacity}
                min={20}
                max={100}
                suffix="%"
              />
            </div>

            <div
              style={{ borderColor: "var(--fig-divider)" }}
              className="flex flex-wrap items-center gap-2 border-t pt-3.5"
            >
              <FigmaButton variant="blue" loading={publishing}>
                {publishing
                  ? isZh
                    ? "发布中..."
                    : "Publishing..."
                  : isZh
                    ? "发布变量库"
                    : "Publish library"}
              </FigmaButton>
              <FigmaButton variant="secondary" onClick={() => setPublishing((v) => !v)}>
                {publishing
                  ? isZh
                    ? "恢复常态"
                    : "Reset loading"
                  : isZh
                    ? "预览加载态"
                    : "Preview loading"}
              </FigmaButton>
              <FigmaButton variant="purple">
                <FigmaLayerGlyph kind="component" size={12} />
                {isZh ? "创建组件" : "Create component"}
              </FigmaButton>
              <FigmaButton variant="secondary">
                <FigmaIcon icon={SlidersHorizontal} size="xs" />
                {isZh ? "属性" : "Props"}
              </FigmaButton>
            </div>

            {publishing ? (
              <div
                style={{ backgroundColor: "var(--fig-well)" }}
                className="space-y-2 rounded-[6px] p-2.5"
              >
                <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[var(--fig-ink-secondary)]">
                  <FigmaSpinner size="xs" />
                  <span>{isZh ? "正在校验 24 个变量差异" : "Checking 24 variable diffs"}</span>
                </div>
                <FigmaSkeleton className="h-3 w-4/5" />
                <FigmaSkeleton className="h-3 w-3/5" />
              </div>
            ) : (
              <FigmaTextField
                id="fig-prim-token-slug"
                label={isZh ? "变量键名校验（输入 slug/name 清除报错）" : "Variable key validation"}
                value={tokenSlug}
                onChange={(e) => setTokenSlug(e.target.value)}
                error={
                  /^[a-z0-9/-]+$/.test(tokenSlug.trim())
                    ? undefined
                    : isZh
                      ? "仅允许小写字母、数字、斜杠与连字符（如 color/bg/brand）。"
                      : "Use lowercase letters, digits, slashes, or hyphens (e.g. color/bg/brand)."
                }
              />
            )}
          </div>

          <div className="fig-panel flex min-w-0 flex-col justify-between gap-4 p-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span
                  style={{ fontFamily: "var(--fig-font-mono)" }}
                  className="text-[11px] font-medium uppercase tracking-wider text-[var(--fig-ink-muted)]"
                >
                  {isZh ? "悬浮底部工具岛与图层符号" : "Floating Bottom Dock & Layer Glyphs"}
                </span>
                <span
                  style={{ fontFamily: "var(--fig-font-mono)" }}
                  className="text-[11px] text-[var(--fig-blue-fg)]"
                >
                  {activeTool.toUpperCase()}
                </span>
              </div>

              <div className="flex justify-center py-2">
                <FigmaToolDock
                  activeTool={activeTool}
                  onSelectTool={setActiveTool}
                  devMode={devMode}
                  onToggleDevMode={() => setDevMode((v) => !v)}
                  locale={locale}
                />
              </div>
            </div>

            <div
              style={{ borderColor: "var(--fig-divider)" }}
              className="grid grid-cols-2 gap-1.5 border-t pt-3.5 sm:grid-cols-3"
            >
              {(
                [
                  { k: "frame", label: "Frame" },
                  { k: "component", label: "Component" },
                  { k: "instance", label: "Instance" },
                  { k: "autolayout", label: "Auto Layout" },
                  { k: "text", label: "Text" },
                  { k: "vector", label: "Vector" },
                ] as const
              ).map((item) => (
                <div
                  key={item.k}
                  style={{
                    backgroundColor:
                      item.k === "component" || item.k === "instance"
                        ? "var(--fig-purple-soft)"
                        : "var(--fig-well)",
                    color:
                      item.k === "component" || item.k === "instance"
                        ? "var(--fig-purple-fg)"
                        : "var(--fig-ink-secondary)",
                  }}
                  className="flex items-center gap-1.5 rounded-[5px] px-2 py-1.5 text-[11px] font-medium"
                >
                  <FigmaLayerGlyph kind={item.k} size={12} />
                  <span className="truncate">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
         * 03. 1.25px Ultra-Crisp Vector Tool Iconography Calibration
         * ================================================================ */}
        <section style={{ borderColor: "var(--fig-divider)" }} className="space-y-5 border-t pt-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <span
                style={{ fontFamily: "var(--fig-font-mono)", color: "var(--fig-blue-fg)" }}
                className="text-[11px] font-medium uppercase tracking-wider"
              >
                {isZh ? "03 · 1.25px 超锐利工具图标校准" : "03 · 1.25px Ultra-Crisp Tool Icons"}
              </span>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.02em]">
                {isZh
                  ? "为 240px 高密度检查器校准的极细矢量笔触"
                  : "Razor-Crisp 1.25px Strokes Built for 240px Inspectors"}
              </h3>
            </div>

            <FigmaSegmented
              value={strokeMode}
              onChange={setStrokeMode}
              options={[
                { value: "ui3", label: "UI3 1.25px" },
                { value: "default", label: isZh ? "默认 2.0px" : "Default 2.0px" },
              ]}
            />
          </div>

          <div className="grid gap-4 lg:grid-cols-[220px_1fr]">
            <div className="fig-panel min-w-0 space-y-2 p-3.5">
              {(
                [
                  { k: "xs", px: "12px", sw: 1.35, note: isZh ? "图层树行内" : "Layer Tree" },
                  { k: "sm", px: "14px", sw: 1.25, note: isZh ? "属性检查器" : "Inspector" },
                  { k: "md", px: "16px", sw: 1.25, note: isZh ? "底部工具岛" : "Bottom Dock" },
                  { k: "lg", px: "18px", sw: 1.3, note: isZh ? "模态框标题" : "Modal Header" },
                ] as const
              ).map((row) => {
                const sw = strokeMode === "ui3" ? row.sw : 2.0;
                return (
                  <div
                    key={row.k}
                    style={{ backgroundColor: "var(--fig-well)" }}
                    className="flex items-center justify-between rounded-[6px] px-2.5 py-2"
                  >
                    <div className="flex items-center gap-2">
                      <FigmaIcon icon={activeIconMeta.icon} size={row.k} strokeWidth={sw} />
                      <div>
                        <div className="text-[11.5px] font-semibold">
                          {row.k.toUpperCase()} · {row.px}
                        </div>
                        <div className="text-[10.5px] text-[var(--fig-ink-muted)]">{row.note}</div>
                      </div>
                    </div>
                    <span
                      style={{ fontFamily: "var(--fig-font-mono)" }}
                      className="text-[10.5px] text-[var(--fig-ink-muted)]"
                    >
                      {sw}px
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="fig-panel flex min-w-0 flex-col justify-between gap-3 p-4">
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {toolIcons.map((item) => {
                  const active = item.id === selectedIconId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedIconId(item.id)}
                      style={{
                        backgroundColor: active ? "var(--fig-blue-soft)" : "var(--fig-well)",
                        borderColor: active ? "var(--fig-blue-border)" : "transparent",
                        color: active ? "var(--fig-blue-fg)" : "var(--fig-ink-secondary)",
                      }}
                      className="fig-snap flex min-w-0 flex-col items-center gap-1.5 rounded-[6px] border px-2 py-2.5 text-center"
                    >
                      <FigmaIcon
                        icon={item.icon}
                        size="md"
                        strokeWidth={strokeMode === "ui3" ? 1.25 : 2.0}
                      />
                      <span className="max-w-full truncate text-[10.5px] font-medium">
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                style={{ backgroundColor: "var(--fig-well)" }}
                className="flex flex-wrap items-center justify-between gap-2 rounded-[6px] px-3 py-2 text-[11.5px]"
              >
                <div className="flex items-center gap-2">
                  <FigmaIcon
                    icon={activeIconMeta.icon}
                    size="sm"
                    strokeWidth={strokeMode === "ui3" ? 1.25 : 2.0}
                  />
                  <span className="font-semibold">{activeIconMeta.label}</span>
                  <span className="text-[var(--fig-ink-muted)]">· {activeIconMeta.role}</span>
                </div>
                <span
                  style={{ fontFamily: "var(--fig-font-mono)", color: "var(--fig-blue-fg)" }}
                  className="text-[11px]"
                >
                  strokeWidth={strokeMode === "ui3" ? "1.25" : "2.0"}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
         * 04. Snappy 120ms Canvas Motion Lab & Comment Pin Pop Sandbox
         * ================================================================ */}
        <section style={{ borderColor: "var(--fig-divider)" }} className="space-y-5 border-t pt-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <span
                style={{ fontFamily: "var(--fig-font-mono)", color: "var(--fig-blue-fg)" }}
                className="text-[11px] font-medium uppercase tracking-wider"
              >
                {isZh ? "04 · 120ms 瞬时画布微动效实验室" : "04 · Snappy 120ms Canvas Motion Lab"}
              </span>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.02em]">
                {isZh
                  ? "60ms 工具点击 · 120ms 选区吸附 · 180ms 批注图钉弹起"
                  : "60ms Tool Click · 120ms Selection Snap · 180ms Pin Pop"}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <FigmaSegmented
                value={slowMo ? "3x" : "1x"}
                onChange={(v) => setSlowMo(v === "3x")}
                options={[
                  { value: "1x", label: isZh ? "1× 实速" : "1× Real" },
                  { value: "3x", label: isZh ? "3× 慢放" : "3× Slow-Mo" },
                ]}
              />
              <FigmaButton variant="blue" size="xs" onClick={replayTracks}>
                <FigmaIcon icon={Play} size="xs" />
                {isZh ? "重播" : "Replay"}
              </FigmaButton>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="fig-panel min-w-0 space-y-4 p-5">
              {motionTracks.map((track) => {
                const effMs = track.durationMs * speedMult;
                return (
                  <div key={`${track.id}-${raceRunId}`} className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-1 text-[11.5px]">
                      <span className="font-medium text-[var(--fig-ink)]">{track.name}</span>
                      <span
                        style={{ fontFamily: "var(--fig-font-mono)" }}
                        className="text-[10.5px] text-[var(--fig-ink-muted)]"
                      >
                        {effMs}ms
                      </span>
                    </div>
                    <div
                      style={{ backgroundColor: "var(--fig-well)" }}
                      className="h-7 rounded-[5px] px-1.5 py-1.5"
                    >
                      <div
                        style={{ containerType: "inline-size" }}
                        className="relative flex h-full w-full items-center"
                      >
                        <span
                          aria-hidden="true"
                          style={{ left: "88%", backgroundColor: "var(--fig-border-strong)" }}
                          className="pointer-events-none absolute top-0 bottom-0 w-px"
                        />
                        <span
                          style={{
                            backgroundColor: track.accent,
                            transform: raceActive
                              ? "translateX(calc(88cqi - 14px))"
                              : "translateX(0px)",
                            transition: raceActive
                              ? `transform ${effMs}ms ${track.easing}`
                              : "none",
                          }}
                          className="block h-3.5 w-3.5 rounded-full"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Live Canvas Pin Pop Sandbox */}
            <div className="fig-panel flex min-w-0 flex-col justify-between gap-3 p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-xs font-semibold">
                    {isZh ? "画布批注图钉弹起（180ms）" : "Canvas Comment Pin Pop (180ms)"}
                  </div>
                  <div className="text-[10.5px] text-[var(--fig-ink-muted)]">
                    cubic-bezier(0.22, 1.15, 0.36, 1)
                  </div>
                </div>
                <FigmaButton variant="secondary" size="xs" onClick={() => setPinKey((k) => k + 1)}>
                  <FigmaIcon icon={RotateCcw} size="xs" />
                  {isZh ? "触发" : "Pop"}
                </FigmaButton>
              </div>

              <div className="fig-canvas flex min-h-[120px] items-center justify-center rounded-[8px] border border-[var(--fig-border)] p-4">
                <div
                  key={pinKey}
                  style={{ animationDuration: `${180 * speedMult}ms` }}
                  className="fig-pin-pop flex items-start gap-2"
                >
                  <span
                    style={{ backgroundColor: "var(--fig-blue)", color: "var(--fig-blue-on-fill)" }}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-t-full rounded-br-full rounded-bl-[4px] text-xs font-semibold shadow-md"
                  >
                    1
                  </span>
                  <div
                    style={{
                      backgroundColor: "var(--fig-panel)",
                      borderColor: "var(--fig-border-strong)",
                    }}
                    className="rounded-[8px] border px-3 py-2 text-[11px] shadow-md"
                  >
                    <div className="font-semibold text-[var(--fig-ink)]">Maya Lin</div>
                    <div className="mt-0.5 text-[var(--fig-ink-muted)]">
                      {isZh
                        ? "把卡片圆角从 8px 调成 13px 更贴合 UI3！"
                        : "Bump card radius to 13px for UI3 parity!"}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export { FigmaPrimitivesDemo };
