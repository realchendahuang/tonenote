import {
  AlertOctagon,
  Clock,
  Copy,
  FileText,
  Folder,
  HardDrive,
  Info,
  Monitor,
  MousePointer,
  Paintbrush,
  Play,
  Printer,
  RotateCcw,
  Save,
  Search,
  Settings,
  Sliders,
  Trash2,
} from "lucide-react";
import * as React from "react";

export type MacLocale = "zh" | "en";
export type MacDitherPreset = "desktop" | "stipple" | "diagonal" | "weave";

/**
 * Clean-room 1-bit smiling CRT desktop bitmap emblem (zero proprietary brand logos).
 */
export function MacBitmapMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      {/* Outer 1-bit CRT casing */}
      <rect x="2" y="1" width="12" height="14" stroke="currentColor" strokeWidth="1.5" />
      {/* Inner CRT viewport */}
      <rect x="4" y="3" width="8" height="6" stroke="currentColor" strokeWidth="1" />
      {/* Pixel smile */}
      <rect x="6" y="4.5" width="1" height="1.5" fill="currentColor" />
      <rect x="9" y="4.5" width="1" height="1.5" fill="currentColor" />
      <rect x="6" y="7" width="4" height="1" fill="currentColor" />
      {/* Floppy drive slot & power LED pixel */}
      <rect x="8.5" y="11" width="3.5" height="1" fill="currentColor" />
      <rect x="4" y="11" width="1.5" height="1.5" fill="currentColor" />
      {/* Base foot */}
      <rect x="3" y="13.5" width="10" height="1" fill="currentColor" />
    </svg>
  );
}

/**
 * Calibrated 2px Pixel-Aligned Icon wrapper over lucide-react.
 */
export type MacIconSize = "xs" | "sm" | "md" | "lg";

const MAC_ICON_PX: Record<MacIconSize, number> = {
  xs: 14,
  sm: 16,
  md: 18,
  lg: 22,
};

export function MacIcon({
  icon: Icon,
  size = "sm",
  strokeWidth = 2,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: MacIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  return (
    <Icon size={MAC_ICON_PX[size]} strokeWidth={strokeWidth} className={`shrink-0 ${className}`} />
  );
}

/**
 * Clean-room 1-bit pixel bitmap desktop icons drawn on an integer 24x24 grid.
 */
export type MacPixelIconKind = "floppy" | "folder" | "document" | "trash" | "paint" | "disk";

export function MacPixelIcon({
  kind,
  inverted = false,
  className = "h-8 w-8",
}: {
  kind: MacPixelIconKind;
  inverted?: boolean;
  className?: string;
}) {
  const stroke = inverted ? "var(--mac-ink-invert)" : "var(--mac-ink)";
  const fill = inverted ? "var(--mac-bg-invert)" : "var(--mac-bg)";

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      {kind === "floppy" ? (
        <>
          <path d="M4 3h13l3 3v15H4V3z" fill={fill} stroke={stroke} strokeWidth="1.5" />
          <rect x="7" y="3" width="9" height="6" fill={fill} stroke={stroke} strokeWidth="1.5" />
          <rect x="13" y="4.5" width="1.5" height="3" fill={stroke} />
          <rect x="6" y="12" width="12" height="9" fill={fill} stroke={stroke} strokeWidth="1.5" />
          <line x1="8" y1="15" x2="16" y2="15" stroke={stroke} strokeWidth="1.2" />
          <line x1="8" y1="18" x2="14" y2="18" stroke={stroke} strokeWidth="1.2" />
        </>
      ) : null}

      {kind === "folder" ? (
        <>
          <path d="M2 6h7l2 2h11v12H2V6z" fill={fill} stroke={stroke} strokeWidth="1.5" />
          <line x1="2" y1="10" x2="22" y2="10" stroke={stroke} strokeWidth="1.2" />
        </>
      ) : null}

      {kind === "document" ? (
        <>
          <path d="M5 2h9l5 5v15H5V2z" fill={fill} stroke={stroke} strokeWidth="1.5" />
          <path d="M14 2v5h5" stroke={stroke} strokeWidth="1.5" />
          <line x1="8" y1="11" x2="16" y2="11" stroke={stroke} strokeWidth="1.3" />
          <line x1="8" y1="14.5" x2="16" y2="14.5" stroke={stroke} strokeWidth="1.3" />
          <line x1="8" y1="18" x2="13" y2="18" stroke={stroke} strokeWidth="1.3" />
        </>
      ) : null}

      {kind === "trash" ? (
        <>
          <rect x="9" y="2.5" width="6" height="2" fill={fill} stroke={stroke} strokeWidth="1.4" />
          <rect
            x="4"
            y="4.5"
            width="16"
            height="2.5"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.5"
          />
          <rect x="6" y="7" width="12" height="14" fill={fill} stroke={stroke} strokeWidth="1.5" />
          <line x1="9.5" y1="10" x2="9.5" y2="18" stroke={stroke} strokeWidth="1.4" />
          <line x1="12" y1="10" x2="12" y2="18" stroke={stroke} strokeWidth="1.4" />
          <line x1="14.5" y1="10" x2="14.5" y2="18" stroke={stroke} strokeWidth="1.4" />
        </>
      ) : null}

      {kind === "paint" ? (
        <>
          <rect x="3" y="3" width="18" height="18" fill={fill} stroke={stroke} strokeWidth="1.5" />
          <rect x="6" y="6" width="4" height="4" fill={stroke} />
          <rect x="10" y="10" width="4" height="4" fill={stroke} />
          <rect x="14" y="6" width="4" height="4" fill={stroke} />
          <rect x="6" y="14" width="4" height="4" fill={stroke} />
          <rect x="14" y="14" width="4" height="4" fill={stroke} />
        </>
      ) : null}

      {kind === "disk" ? (
        <>
          <rect x="2" y="6" width="20" height="12" fill={fill} stroke={stroke} strokeWidth="1.5" />
          <line x1="2" y1="14" x2="22" y2="14" stroke={stroke} strokeWidth="1.2" />
          <rect x="15" y="15.5" width="4" height="1.2" fill={stroke} />
          <rect x="5" y="15.5" width="2" height="1.2" fill={stroke} />
        </>
      ) : null}
    </svg>
  );
}

/**
 * Classic System 6 Wristwatch Busy Loader (honors prefers-reduced-motion).
 */
export function MacWatchLoader({
  size = "sm",
  label,
  className = "",
}: {
  size?: "xs" | "sm" | "md";
  label?: string;
  className?: string;
}) {
  const dim = size === "xs" ? "h-4 w-4" : size === "md" ? "h-6 w-6" : "h-5 w-5";
  return (
    <span
      role="status"
      aria-live="polite"
      className={`mac-mono inline-flex items-center gap-2 text-xs text-current ${className}`}
    >
      <svg
        viewBox="0 0 20 20"
        fill="none"
        shapeRendering="crispEdges"
        className={`shrink-0 ${dim}`}
        aria-hidden="true"
      >
        {/* Top & bottom watch straps */}
        <rect x="7" y="1" width="6" height="3" fill="currentColor" />
        <rect x="7" y="16" width="6" height="3" fill="currentColor" />
        {/* Watch bezel */}
        <rect
          x="4"
          y="4"
          width="12"
          height="12"
          fill="var(--mac-bg)"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        {/* Side crown */}
        <rect x="16" y="8.5" width="2" height="3" fill="currentColor" />
        {/* Stepped ticking hand */}
        <g style={{ transformOrigin: "10px 10px" }} className="mac-watch-tick">
          <line x1="10" y1="10" x2="10" y2="6" stroke="currentColor" strokeWidth="1.5" />
          <line x1="10" y1="10" x2="13" y2="10" stroke="currentColor" strokeWidth="1.5" />
        </g>
      </svg>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

/**
 * Classic System 6 1px-bordered Top Menu Bar with interactive menu highlight & clock.
 */
export interface MacMenuBarProps {
  items: Array<{ id: string; label: string }>;
  activeItem?: string;
  onSelectItem?: (id: string) => void;
  clockText?: string;
  rightSlot?: React.ReactNode;
}

export function MacMenuBar({
  items,
  activeItem,
  onSelectItem,
  clockText = "9:41 AM",
  rightSlot,
}: MacMenuBarProps) {
  return (
    <nav
      aria-label="DeskSystem Menu Bar"
      style={{
        backgroundColor: "var(--mac-bg)",
        borderColor: "var(--mac-border)",
        color: "var(--mac-ink)",
      }}
      className="flex flex-wrap items-center justify-between gap-2 border-b-[1.5px] px-3 py-1"
    >
      <div className="flex min-w-0 flex-wrap items-center gap-0.5">
        <span className="mr-1 inline-flex items-center px-1.5 py-0.5">
          <MacBitmapMark className="h-4 w-4" />
        </span>
        {items.map((item) => {
          const isActive = activeItem === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectItem?.(item.id)}
              style={{
                backgroundColor: isActive ? "var(--mac-bg-invert)" : "transparent",
                color: isActive ? "var(--mac-ink-invert)" : "var(--mac-ink)",
              }}
              className="mac-display mac-transition cursor-pointer px-2.5 py-0.5 text-[11px] font-bold tracking-[0.02em] hover:bg-[var(--mac-bg-invert)] hover:text-[var(--mac-ink-invert)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--mac-border)]"
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="flex shrink-0 items-center gap-2.5">
        {rightSlot}
        <span className="mac-pixel text-base leading-none tracking-[0.04em] text-[var(--mac-ink)]">
          {clockText}
        </span>
      </div>
    </nav>
  );
}

/**
 * Iconic System 6 Window Container with 6-Stripe Horizontal Titlebar, Square Close Box,
 * and Hard 2px Zero-Blur Pixel Drop Shadow.
 */
export interface MacWindowProps {
  title: string;
  active?: boolean;
  variant?: "window" | "dialog";
  showCloseBox?: boolean;
  onClose?: () => void;
  statusBar?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
}

export function MacWindow({
  title,
  active = true,
  variant = "window",
  showCloseBox = true,
  onClose,
  statusBar,
  children,
  className = "",
  bodyClassName = "p-4",
}: MacWindowProps) {
  return (
    <section
      className={[
        variant === "dialog" ? "mac-dialog-frame" : "mac-window-frame",
        "min-w-0 overflow-hidden",
        className,
      ].join(" ")}
    >
      {variant === "window" ? (
        <header
          style={{
            borderColor: "var(--mac-border)",
            backgroundColor: "var(--mac-bg)",
          }}
          className="relative flex h-7 items-center border-b-[1.5px] px-2"
        >
          {/* 6-stripe horizontal active titlebar lines */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-2 top-1/2 -translate-y-1/2 ${
              active ? "mac-titlebar-stripes" : ""
            }`}
          />

          {/* Classic top-left 13x13 square Close Box */}
          {showCloseBox ? (
            <button
              type="button"
              onClick={onClose}
              aria-label={`Close ${title}`}
              style={{
                borderColor: "var(--mac-border)",
                backgroundColor: "var(--mac-bg)",
              }}
              className="mac-transition relative z-10 mr-2 flex h-3.5 w-3.5 shrink-0 cursor-pointer items-center justify-center border-[1.5px] hover:bg-[var(--mac-bg-invert)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--mac-border)]"
            />
          ) : null}

          {/* Centered opaque title block breaking the 6 horizontal stripes */}
          <div className="relative z-10 mx-auto max-w-[80%] min-w-0">
            <span
              style={{
                backgroundColor: "var(--mac-bg)",
                color: active ? "var(--mac-ink)" : "var(--mac-ink-muted)",
              }}
              className="mac-display block truncate px-2.5 text-[11px] leading-none font-bold"
            >
              {title}
            </span>
          </div>

          {/* Right spacer balances the close box */}
          {showCloseBox ? <span className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> : null}
        </header>
      ) : null}

      {statusBar ? (
        <div
          style={{
            borderColor: "var(--mac-border)",
            backgroundColor: "var(--mac-bg)",
            color: "var(--mac-ink)",
          }}
          className="mac-mono flex flex-wrap items-center justify-between gap-2 border-b px-3 py-1 text-[11px]"
        >
          {statusBar}
        </div>
      ) : null}

      <div className={`min-w-0 ${bodyClassName}`}>{children}</div>
    </section>
  );
}

/**
 * Classic 1-Bit Push Button & Iconic Double-Outlined Default OK Pill Button.
 */
export interface MacButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "standard" | "invert" | "plain";
  size?: "sm" | "md";
  loading?: boolean;
}

export function MacButton({
  variant = "standard",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: MacButtonProps) {
  const isDisabled = Boolean(disabled || loading);
  const sizeClass = size === "sm" ? "h-7 px-3 text-[11px]" : "h-8 px-4 text-xs";

  const surfaceClass =
    variant === "invert"
      ? "border-[1.5px] border-[var(--mac-border)] bg-[var(--mac-bg-invert)] text-[var(--mac-ink-invert)] hover:bg-[var(--mac-bg)] hover:text-[var(--mac-ink)]"
      : variant === "plain"
        ? "border border-transparent bg-transparent text-[var(--mac-ink)] hover:border-[var(--mac-border)] hover:bg-[var(--mac-bg-invert)] hover:text-[var(--mac-ink-invert)]"
        : "border-[1.5px] border-[var(--mac-border)] bg-[var(--mac-bg)] text-[var(--mac-ink)] hover:bg-[var(--mac-bg-invert)] hover:text-[var(--mac-ink-invert)]";

  const innerBtn = (
    <button
      type="button"
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{ borderRadius: "var(--mac-radius-btn)" }}
      className={[
        "mac-display mac-transition inline-flex cursor-pointer select-none items-center justify-center gap-1.5 font-bold whitespace-nowrap",
        surfaceClass,
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mac-border)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        variant === "default" ? "" : className,
      ].join(" ")}
      {...props}
    >
      {loading ? <MacWatchLoader size="xs" /> : null}
      {children}
    </button>
  );

  if (variant === "default") {
    return (
      <span className={`mac-btn-default-ring ${isDisabled ? "opacity-50" : ""} ${className}`}>
        {innerBtn}
      </span>
    );
  }

  return innerBtn;
}

/**
 * 1-Bit System Tag / Spec Badge.
 */
export function MacBadge({
  children,
  tone = "outline",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "outline" | "invert" | "dither";
  className?: string;
}) {
  const toneClass =
    tone === "invert"
      ? "border-[var(--mac-border)] bg-[var(--mac-bg-invert)] text-[var(--mac-ink-invert)]"
      : tone === "dither"
        ? "mac-dither-stipple border-[var(--mac-border)] text-[var(--mac-ink)]"
        : "border-[var(--mac-border)] bg-[var(--mac-bg)] text-[var(--mac-ink)]";

  return (
    <span
      className={`mac-mono inline-flex items-center gap-1.5 border px-2 py-0.5 text-[10px] font-semibold tracking-[0.06em] uppercase whitespace-nowrap ${toneClass} ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * 1-Bit Crisp Text Input with Accessible Error State (aria-invalid + role="alert").
 */
export interface MacInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export function MacInput({ id, label, error, hint, className = "", ...props }: MacInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0">
      {label ? (
        <label
          htmlFor={inputId}
          className="mac-display mb-1.5 block text-[11px] font-bold text-[var(--mac-ink)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        style={{
          borderColor: "var(--mac-border)",
          backgroundColor: "var(--mac-bg)",
          color: "var(--mac-ink)",
          boxShadow: error ? "inset 0 0 0 1px var(--mac-border)" : "none",
        }}
        className={[
          "mac-mono h-9 w-full border-[1.5px] px-2.5 text-xs placeholder:text-[var(--mac-ink-muted)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mac-border)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          style={{
            backgroundColor: "var(--mac-bg-invert)",
            color: "var(--mac-ink-invert)",
          }}
          className="mac-mono mt-1.5 flex items-start gap-1.5 px-2 py-1 text-[11px] font-medium"
        >
          <MacIcon icon={AlertOctagon} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="mac-mono mt-1 text-[11px] text-[var(--mac-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Pure 1-Bit System 6 Checkbox (crisp X inside a 1px square box).
 */
export function MacCheckbox({
  checked,
  onChange,
  label,
  disabled = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className="inline-flex cursor-pointer items-center gap-2 text-left text-xs text-[var(--mac-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mac-border)] disabled:cursor-not-allowed disabled:opacity-45"
    >
      <span
        style={{
          borderColor: "var(--mac-border)",
          backgroundColor: "var(--mac-bg)",
        }}
        className="flex h-3.5 w-3.5 shrink-0 items-center justify-center border-[1.5px]"
      >
        {checked ? (
          <svg viewBox="0 0 10 10" className="h-2.5 w-2.5" aria-hidden="true">
            <line x1="1" y1="1" x2="9" y2="9" stroke="var(--mac-ink)" strokeWidth="1.6" />
            <line x1="9" y1="1" x2="1" y2="9" stroke="var(--mac-ink)" strokeWidth="1.6" />
          </svg>
        ) : null}
      </span>
      <span className="mac-mono text-xs">{label}</span>
    </button>
  );
}

/**
 * Pure 1-Bit System 6 Radio Button (solid inner pixel dot).
 */
export function MacRadio({
  selected,
  onSelect,
  label,
  disabled = false,
}: {
  selected: boolean;
  onSelect: () => void;
  label: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      disabled={disabled}
      onClick={onSelect}
      className="inline-flex cursor-pointer items-center gap-2 text-left text-xs text-[var(--mac-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mac-border)] disabled:cursor-not-allowed disabled:opacity-45"
    >
      <span
        style={{
          borderColor: "var(--mac-border)",
          backgroundColor: "var(--mac-bg)",
        }}
        className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border-[1.5px]"
      >
        {selected ? (
          <span
            style={{ backgroundColor: "var(--mac-ink)" }}
            className="h-1.5 w-1.5 rounded-full"
          />
        ) : null}
      </span>
      <span className="mac-mono text-xs">{label}</span>
    </button>
  );
}

/**
 * Authentic Stippled System 6 Horizontal Scrollbar / Meter Track.
 */
export function MacScrollbar({
  value,
  max = 100,
  label,
}: {
  value: number;
  max?: number;
  label?: string;
}) {
  const pct = Math.max(0, Math.min(100, Math.round((value / max) * 100)));
  return (
    <div className="min-w-0">
      {label ? (
        <div className="mac-mono mb-1 flex items-center justify-between text-[11px] text-[var(--mac-ink)]">
          <span>{label}</span>
          <span>{pct}%</span>
        </div>
      ) : null}
      <div
        style={{ borderColor: "var(--mac-border)" }}
        className="flex h-4 w-full items-stretch border-[1.5px]"
      >
        <span
          style={{
            borderColor: "var(--mac-border)",
            backgroundColor: "var(--mac-bg)",
          }}
          className="mac-mono flex w-4 shrink-0 items-center justify-center border-r text-[9px]"
          aria-hidden="true"
        >
          ◀
        </span>
        <div className="mac-dither-stipple relative flex-1 overflow-hidden">
          <div
            style={{
              width: `${pct}%`,
              backgroundColor: "var(--mac-bg-invert)",
              borderColor: "var(--mac-border)",
            }}
            className="h-full border-r"
          />
        </div>
        <span
          style={{
            borderColor: "var(--mac-border)",
            backgroundColor: "var(--mac-bg)",
          }}
          className="mac-mono flex w-4 shrink-0 items-center justify-center border-l text-[9px]"
          aria-hidden="true"
        >
          ▶
        </span>
      </div>
    </div>
  );
}

/**
 * Bilingual Primitives Lab Showcase (`classic-mac-1bit`).
 */
export function ClassicMac1BitPrimitivesDemo({ locale = "zh" }: { locale?: MacLocale }) {
  const isZh = locale === "zh";
  const [windowActive, setWindowActive] = React.useState(true);
  const [ditherMode, setDitherMode] = React.useState<MacDitherPreset>("desktop");
  const [beepOn, setBeepOn] = React.useState(true);
  const [ramCache, setRamCache] = React.useState(false);
  const [blinkSpeed, setBlinkSpeed] = React.useState<"slow" | "medium" | "fast">("medium");
  const [stepPlay, setStepPlay] = React.useState(false);
  const [slowFactor, setSlowFactor] = React.useState<1 | 2>(1);
  const [stepRun, setStepRun] = React.useState(0);

  const ditherClassMap: Record<MacDitherPreset, string> = {
    desktop: "mac-dither-desktop",
    stipple: "mac-dither-stipple",
    diagonal: "mac-dither-diagonal",
    weave: "mac-dither-weave",
  };

  const MOTION_TRACKS = [
    {
      id: "snap",
      code: "--mac-dur-snap",
      label: isZh ? "按钮反白阶跃" : "1-Bit Video Reverse",
      spec: `${80 * slowFactor}ms · steps(2, end)`,
      durationMs: 80 * slowFactor,
    },
    {
      id: "window",
      code: "mac-window-snap",
      label: isZh ? "窗口线框弹开" : "Window Outline Snap",
      spec: `${160 * slowFactor}ms · steps(3, end)`,
      durationMs: 160 * slowFactor,
    },
    {
      id: "blink",
      code: "--mac-dur-blink",
      label: isZh ? "文本光标闪烁" : "Block Caret Blink",
      spec: `${530 * slowFactor}ms · steps(2, end)`,
      durationMs: 530 * slowFactor,
    },
  ];

  return (
    <div className={`mac-root min-h-full w-full overflow-x-hidden ${ditherClassMap[ditherMode]}`}>
      <MacMenuBar
        items={[
          { id: "file", label: isZh ? "文件" : "File" },
          { id: "edit", label: isZh ? "编辑" : "Edit" },
          { id: "view", label: isZh ? "显示" : "View" },
          { id: "special", label: isZh ? "特别" : "Special" },
        ]}
        activeItem="view"
        clockText="9:41 AM"
        rightSlot={
          <MacBadge tone="invert">
            <span>SYS 6.0</span>
          </MacBadge>
        }
      />

      <div className="mx-auto max-w-[1160px] space-y-8 px-4 py-8 sm:px-8 sm:py-10">
        {/* SECTION 01: Hero Specimen & Window Chrome Lab */}
        <MacWindow
          title={
            isZh ? "DeskSystem 6.0 — 1-Bit 原语实验室" : "DeskSystem 6.0 — 1-Bit Primitives Lab"
          }
          active={windowActive}
          statusBar={
            <>
              <span>
                {isZh
                  ? "纯黑白 21:1 对比 · 零模糊硬边投影"
                  : "PURE 1-BIT 21:1 CONTRAST · ZERO BLUR"}
              </span>
              <span>1,024K RAM · 512×342 CRT</span>
            </>
          }
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 space-y-3 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2">
                <MacBadge tone="invert">TN-BRAND-052</MacBadge>
                <MacBadge tone="outline">1-BIT MONOCHROME</MacBadge>
                <MacBadge tone="dither">SYSTEM 6 CHROME</MacBadge>
              </div>
              <h1 className="mac-display text-2xl leading-tight font-bold sm:text-3xl">
                {isZh
                  ? "纯黑白点阵桌面与六道横纹窗口系统"
                  : "Pure 1-Bit Monochrome Windows & Dithered Desktops"}
              </h1>
              <p className="mac-mono text-xs leading-relaxed text-[var(--mac-ink-muted)]">
                {isZh
                  ? "不依赖任何彩色渐变或毛玻璃阴影，仅靠 1px 墨线、2×2 像素棋盘抖动、六道横纹标题栏与双框默认 OK 按钮构建完整人机界面。"
                  : "Zero chromatic accents, zero soft blur shadows — complete hierarchy built strictly from 1px ink borders, 2x2 pixel checkerboard dither, 6-stripe titlebars, and double-outlined OK pills."}
              </p>
            </div>

            <div className="flex min-w-0 flex-wrap items-center gap-2 lg:col-span-4 lg:justify-end">
              <MacButton
                variant={windowActive ? "invert" : "standard"}
                size="sm"
                onClick={() => setWindowActive((v) => !v)}
              >
                <span>
                  {windowActive
                    ? isZh
                      ? "标题栏：已激活（6 横纹）"
                      : "Titlebar: Active (6 Stripes)"
                    : isZh
                      ? "标题栏：非激活"
                      : "Titlebar: Inactive"}
                </span>
              </MacButton>
              <MacButton
                variant="default"
                size="sm"
                onClick={() =>
                  setDitherMode((m) =>
                    m === "desktop"
                      ? "stipple"
                      : m === "stipple"
                        ? "diagonal"
                        : m === "diagonal"
                          ? "weave"
                          : "desktop"
                  )
                }
              >
                <span>{isZh ? "切换桌面底纹" : "Cycle Dither"}</span>
              </MacButton>
            </div>
          </div>
        </MacWindow>

        {/* SECTION 02: 7-State Controls & Double-Outlined Default Pill */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <MacWindow
            title={isZh ? "02 · 七态按钮与错误校验边界" : "02 · 7-State Buttons & Error Boundaries"}
            className="lg:col-span-6"
          >
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <MacButton variant="default">
                  <span>{isZh ? "确认 OK" : "OK"}</span>
                </MacButton>
                <MacButton variant="standard">
                  <MacIcon icon={Save} size="xs" />
                  <span>{isZh ? "保存文档" : "Save"}</span>
                </MacButton>
                <MacButton variant="invert">
                  <span>{isZh ? "反白选中" : "Inverted"}</span>
                </MacButton>
                <MacButton variant="standard" loading>
                  <span>{isZh ? "读盘中" : "Reading"}</span>
                </MacButton>
                <MacButton variant="standard" disabled>
                  <span>{isZh ? "已锁定" : "Locked"}</span>
                </MacButton>
              </div>

              <div
                style={{ borderColor: "var(--mac-border)" }}
                className="flex flex-wrap items-center justify-between gap-3 border-t pt-4"
              >
                <MacWatchLoader
                  size="sm"
                  label={isZh ? "正在读取 800K 软盘扇区..." : "Reading 800K floppy track..."}
                />
                <MacScrollbar value={68} max={100} />
              </div>

              <div style={{ borderColor: "var(--mac-border)" }} className="space-y-3 border-t pt-4">
                <MacInput
                  label={isZh ? "终端序列号（Error 态示例）" : "STATION SERIAL ID (ERROR STATE)"}
                  value="SYS-??"
                  readOnly
                  error={
                    isZh
                      ? "格式错误：请输入以 MAC- 开头的 4 位以上编号（如 MAC-1984）。"
                      : "Invalid ID: enter a station code starting with MAC- (e.g. MAC-1984)."
                  }
                />
              </div>

              <div
                style={{ borderColor: "var(--mac-border)" }}
                className="grid grid-cols-1 gap-4 border-t pt-4 sm:grid-cols-2"
              >
                <div className="space-y-2">
                  <div className="mac-display text-[10px] font-bold uppercase">
                    {isZh ? "复选框" : "Checkboxes"}
                  </div>
                  <div className="flex flex-col gap-2">
                    <MacCheckbox
                      checked={beepOn}
                      onChange={setBeepOn}
                      label={isZh ? "启用启动蜂鸣音" : "Enable System Beep"}
                    />
                    <MacCheckbox
                      checked={ramCache}
                      onChange={setRamCache}
                      label={isZh ? "开启 256K 内存缓存" : "256K RAM Disk Cache"}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="mac-display text-[10px] font-bold uppercase">
                    {isZh ? "光标闪烁频率" : "Caret Blink Rate"}
                  </div>
                  <div className="flex flex-col gap-2" role="radiogroup">
                    {(["slow", "medium", "fast"] as const).map((rate) => (
                      <MacRadio
                        key={rate}
                        selected={blinkSpeed === rate}
                        onSelect={() => setBlinkSpeed(rate)}
                        label={
                          rate === "slow"
                            ? isZh
                              ? "慢速 (800ms)"
                              : "Slow (800ms)"
                            : rate === "medium"
                              ? isZh
                                ? "标准 (530ms)"
                                : "Standard (530ms)"
                              : isZh
                                ? "快速 (300ms)"
                                : "Fast (300ms)"
                        }
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </MacWindow>

          {/* SECTION 03: Pure-CSS Dithers & 1-Bit Bitmap Icon Matrix */}
          <MacWindow
            title={
              isZh ? "03 · 纯 CSS 像素抖动与 1-Bit 图标集" : "03 · Pure-CSS Dithers & 1-Bit Icons"
            }
            className="lg:col-span-6"
          >
            <div className="space-y-5">
              <div>
                <div className="mac-display mb-2 text-[10px] font-bold uppercase">
                  {isZh
                    ? "桌面抖动图案样本（点击切换画布背景）"
                    : "Desktop Dither Swatches (Click to Apply)"}
                </div>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {(
                    [
                      { id: "desktop", cls: "mac-dither-desktop", label: "2x2 CHECK" },
                      { id: "stipple", cls: "mac-dither-stipple", label: "25% DOT" },
                      { id: "diagonal", cls: "mac-dither-diagonal", label: "DIAGONAL" },
                      { id: "weave", cls: "mac-dither-weave", label: "WEAVE" },
                    ] as const
                  ).map((pat) => {
                    const selected = ditherMode === pat.id;
                    return (
                      <button
                        key={pat.id}
                        type="button"
                        onClick={() => setDitherMode(pat.id)}
                        style={{ borderColor: "var(--mac-border)" }}
                        className="cursor-pointer border-[1.5px] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mac-border)]"
                      >
                        <div className={`h-12 w-full ${pat.cls}`} />
                        <div
                          style={{
                            borderColor: "var(--mac-border)",
                            backgroundColor: selected ? "var(--mac-bg-invert)" : "var(--mac-bg)",
                            color: selected ? "var(--mac-ink-invert)" : "var(--mac-ink)",
                          }}
                          className="mac-mono border-t px-2 py-1 text-[10px] font-semibold"
                        >
                          {pat.label}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div style={{ borderColor: "var(--mac-border)" }} className="border-t pt-4">
                <div className="mac-display mb-2 text-[10px] font-bold uppercase">
                  {isZh ? "原生 1-Bit 像素桌面图标" : "Clean-Room 1-Bit Desktop Sprites"}
                </div>
                <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                  {(["disk", "floppy", "folder", "document", "paint", "trash"] as const).map(
                    (kind) => (
                      <div
                        key={kind}
                        style={{ borderColor: "var(--mac-border)" }}
                        className="flex flex-col items-center justify-center gap-1 border py-2.5"
                      >
                        <MacPixelIcon kind={kind} className="h-7 w-7" />
                        <span className="mac-mono text-[9px] uppercase">{kind}</span>
                      </div>
                    )
                  )}
                </div>
              </div>

              <div style={{ borderColor: "var(--mac-border)" }} className="border-t pt-4">
                <div className="mac-display mb-2 text-[10px] font-bold uppercase">
                  {isZh ? "2PX 硬边几何图标校准" : "2PX Miter-Stroke Utility Icons"}
                </div>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                  {[
                    { icon: Monitor, label: "CRT" },
                    { icon: HardDrive, label: "SCSI" },
                    { icon: Folder, label: "DIR" },
                    { icon: FileText, label: "DOC" },
                    { icon: Paintbrush, label: "PAINT" },
                    { icon: Trash2, label: "TRASH" },
                    { icon: Printer, label: "PRINT" },
                    { icon: Search, label: "FIND" },
                    { icon: Settings, label: "CTRL" },
                    { icon: Sliders, label: "TUNE" },
                    { icon: Clock, label: "ALARM" },
                    { icon: Copy, label: "CLIP" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      style={{ borderColor: "var(--mac-border)" }}
                      className="flex flex-col items-center justify-center gap-1 border py-2"
                    >
                      <MacIcon icon={item.icon} size="sm" />
                      <span className="mac-mono text-[9px]">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </MacWindow>
        </div>

        {/* SECTION 04: Stepped Clockwork Motion Lab & Do/Don't */}
        <MacWindow title={isZh ? "04 · 1-Bit 阶跃动效实验室" : "04 · Stepped Binary Motion Lab"}>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="mac-mono text-xs text-[var(--mac-ink-muted)]">
              {isZh
                ? "完全摒弃弹簧缓动：所有状态切换使用 steps() 阶跃翻转，再现 60Hz 黑白 CRT 帧更新感。"
                : "Zero spring physics: every transition snaps cleanly via steps() frames, faithful to a 60Hz monochrome CRT."}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <MacButton
                size="sm"
                variant={slowFactor === 2 ? "invert" : "standard"}
                onClick={() => setSlowFactor((f) => (f === 1 ? 2 : 1))}
              >
                <span>{slowFactor === 2 ? "2× SLOW" : "1× STEP"}</span>
              </MacButton>
              <MacButton
                size="sm"
                variant="default"
                onClick={() => {
                  setStepPlay((v) => !v);
                  setStepRun((r) => r + 1);
                }}
              >
                <MacIcon icon={stepPlay ? RotateCcw : Play} size="xs" />
                <span>{isZh ? "触发阶跃演示" : "Trigger Step"}</span>
              </MacButton>
            </div>
          </div>

          <div
            style={{ borderColor: "var(--mac-border)" }}
            className="mb-5 divide-y border-[1.5px]"
          >
            {MOTION_TRACKS.map((track) => (
              <div
                key={`${track.id}-${stepRun}`}
                style={{ borderColor: "var(--mac-border)" }}
                className="grid grid-cols-1 gap-3 p-3 md:grid-cols-12 md:items-center"
              >
                <div className="min-w-0 md:col-span-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="mac-mono text-xs font-bold">{track.code}</span>
                    <span className="mac-mono text-xs text-[var(--mac-ink-muted)]">
                      {track.label}
                    </span>
                  </div>
                  <div className="mac-mono text-[10px] text-[var(--mac-ink-muted)]">
                    {track.spec}
                  </div>
                </div>
                <div className="min-w-0 md:col-span-7">
                  <div
                    style={{ borderColor: "var(--mac-border)" }}
                    className="mac-dither-stipple h-5 w-full overflow-hidden border-[1.5px]"
                  >
                    <div
                      style={{
                        backgroundColor: "var(--mac-bg-invert)",
                        width: stepPlay ? "88%" : "14%",
                        transitionProperty: "width",
                        transitionDuration: `${track.durationMs}ms`,
                        transitionTimingFunction: "steps(4, end)",
                      }}
                      className="h-full"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <MacWindow variant="dialog" title="DO" showCloseBox={false} bodyClassName="p-4">
              <div className="mac-display mb-1.5 flex items-center gap-1.5 text-xs font-bold">
                <MacIcon icon={Info} size="xs" />
                <span>{isZh ? "系统准绳 · DO" : "SYSTEM 6 RULE · DO"}</span>
              </div>
              <p className="mac-mono text-xs leading-relaxed text-[var(--mac-ink-muted)]">
                {isZh
                  ? "使用纯黑白 1-bit 极性、六道横纹标题栏、硬边 2px 像素阴影与双框默认 OK 按钮，以 2×2 抖动替代灰阶。"
                  : "Enforce pure 1-bit polarity, 6-stripe titlebars, hard 2px shadows, double-outlined default OK pills, and 2x2 checkerboard dither instead of soft gray fills."}
              </p>
            </MacWindow>

            <MacWindow variant="dialog" title="DON'T" showCloseBox={false} bodyClassName="p-4">
              <div className="mac-display mb-1.5 flex items-center gap-1.5 text-xs font-bold">
                <MacIcon icon={MousePointer} size="xs" />
                <span>{isZh ? "严禁破格 · DON'T" : "BANNED SLOP · DON'T"}</span>
              </div>
              <p className="mac-mono text-xs leading-relaxed text-[var(--mac-ink-muted)]">
                {isZh
                  ? "禁止出现彩色红绿灯圆点、柔和模糊投影、半透明毛玻璃背景或现代品牌商标图标。"
                  : "Never introduce colored traffic-light dots, blurred SaaS shadows, frosted backdrop blur, or trademarked hardware logos."}
              </p>
            </MacWindow>
          </div>
        </MacWindow>
      </div>
    </div>
  );
}

export default ClassicMac1BitPrimitivesDemo;
