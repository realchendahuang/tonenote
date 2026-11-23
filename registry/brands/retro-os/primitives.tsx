import * as React from "react";
import {
  AlertOctagon,
  Cpu,
  Disc3,
  FolderOpen,
  HardDrive,
  Monitor,
  Play,
  Radio,
  RotateCcw,
  Save,
  Settings,
  Terminal,
  Volume2,
} from "lucide-react";

export type RosEraMode = "win95" | "sys7";
export type RosWallpaperMode = "teal" | "dither" | "checker";
export type RosLocale = "zh" | "en";

export type RosGlyphKind =
  | "floppy"
  | "folder"
  | "computer"
  | "cd"
  | "notepad"
  | "modem"
  | "speaker"
  | "chip"
  | "globe"
  | "trash";

/**
 * Clean-room 16x16 pixel-grid SVG icons (shapeRendering="crispEdges").
 * Zero proprietary OS trademarks or copyrighted bitmap assets.
 */
export function RosPixelGlyph({
  kind,
  size = 24,
  className = "",
}: {
  kind: RosGlyphKind;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {kind === "floppy" && (
        <>
          <rect x="1" y="1" width="13" height="14" fill="#1e3a8a" />
          <rect x="14" y="2" width="1" height="13" fill="#000000" />
          <rect x="1" y="15" width="14" height="1" fill="#000000" />
          <rect x="1" y="1" width="13" height="1" fill="#60a5fa" />
          <rect x="4" y="1" width="7" height="5" fill="#d4d4d8" />
          <rect x="8" y="2" width="2" height="3" fill="#1e3a8a" />
          <rect x="3" y="8" width="10" height="6" fill="#ffffff" />
          <rect x="4" y="10" width="8" height="1" fill="#008080" />
          <rect x="4" y="12" width="6" height="1" fill="#808080" />
        </>
      )}
      {kind === "folder" && (
        <>
          <rect x="1" y="3" width="5" height="2" fill="#eab308" />
          <rect x="1" y="5" width="14" height="9" fill="#facc15" />
          <rect x="1" y="3" width="5" height="1" fill="#fef08a" />
          <rect x="1" y="5" width="13" height="1" fill="#fef08a" />
          <rect x="14" y="5" width="1" height="9" fill="#854d0e" />
          <rect x="1" y="13" width="14" height="1" fill="#854d0e" />
          <rect x="2" y="14" width="13" height="1" fill="#000000" />
        </>
      )}
      {kind === "computer" && (
        <>
          <rect x="2" y="1" width="12" height="9" fill="#d4d4d8" />
          <rect x="2" y="1" width="11" height="1" fill="#ffffff" />
          <rect x="13" y="2" width="1" height="8" fill="#52525b" />
          <rect x="3" y="2" width="10" height="7" fill="#008080" />
          <rect x="4" y="3" width="4" height="1" fill="#7dd3fc" />
          <rect x="4" y="5" width="6" height="1" fill="#ffffff" />
          <rect x="6" y="10" width="4" height="2" fill="#a1a1aa" />
          <rect x="1" y="12" width="14" height="3" fill="#d4d4d8" />
          <rect x="1" y="12" width="13" height="1" fill="#ffffff" />
          <rect x="1" y="14" width="14" height="1" fill="#52525b" />
          <rect x="11" y="13" width="2" height="1" fill="#22c55e" />
        </>
      )}
      {kind === "cd" && (
        <>
          <rect x="4" y="1" width="8" height="14" fill="#d4d4d8" />
          <rect x="2" y="3" width="12" height="10" fill="#e4e4e7" />
          <rect x="1" y="5" width="14" height="6" fill="#e4e4e7" />
          <rect x="4" y="2" width="4" height="2" fill="#38bdf8" />
          <rect x="9" y="10" width="4" height="2" fill="#f472b6" />
          <rect x="3" y="9" width="3" height="2" fill="#4ade80" />
          <rect x="6" y="6" width="4" height="4" fill="#71717a" />
          <rect x="7" y="7" width="2" height="2" fill="#008080" />
        </>
      )}
      {kind === "notepad" && (
        <>
          <rect x="2" y="1" width="11" height="14" fill="#ffffff" />
          <rect x="2" y="1" width="11" height="2" fill="#008080" />
          <rect x="13" y="2" width="1" height="13" fill="#000000" />
          <rect x="3" y="14" width="11" height="1" fill="#000000" />
          <rect x="4" y="5" width="7" height="1" fill="#1e293b" />
          <rect x="4" y="7" width="6" height="1" fill="#1e293b" />
          <rect x="4" y="9" width="7" height="1" fill="#64748b" />
          <rect x="4" y="11" width="5" height="1" fill="#64748b" />
        </>
      )}
      {kind === "modem" && (
        <>
          <rect x="1" y="6" width="14" height="7" fill="#d4d4d8" />
          <rect x="1" y="6" width="13" height="1" fill="#ffffff" />
          <rect x="1" y="12" width="14" height="1" fill="#52525b" />
          <rect x="2" y="8" width="12" height="3" fill="#18181b" />
          <rect x="3" y="9" width="2" height="1" fill="#22c55e" />
          <rect x="6" y="9" width="2" height="1" fill="#f59e0b" />
          <rect x="9" y="9" width="2" height="1" fill="#22c55e" />
          <rect x="12" y="9" width="1" height="1" fill="#ef4444" />
          <rect x="5" y="2" width="1" height="4" fill="#52525b" />
          <rect x="3" y="2" width="5" height="1" fill="#000080" />
        </>
      )}
      {kind === "speaker" && (
        <>
          <rect x="2" y="5" width="4" height="6" fill="#71717a" />
          <rect x="6" y="3" width="2" height="10" fill="#a1a1aa" />
          <rect x="8" y="2" width="2" height="12" fill="#d4d4d8" />
          <rect x="8" y="2" width="1" height="12" fill="#ffffff" />
          <rect x="11" y="5" width="1" height="6" fill="#000080" />
          <rect x="13" y="3" width="1" height="10" fill="#1084d0" />
        </>
      )}
      {kind === "chip" && (
        <>
          <rect x="4" y="4" width="8" height="8" fill="#27272a" />
          <rect x="5" y="5" width="6" height="6" fill="#3f3f46" />
          <rect x="6" y="6" width="4" height="4" fill="#eab308" />
          <rect x="5" y="1" width="1" height="3" fill="#d4d4d8" />
          <rect x="8" y="1" width="1" height="3" fill="#d4d4d8" />
          <rect x="10" y="1" width="1" height="3" fill="#d4d4d8" />
          <rect x="5" y="12" width="1" height="3" fill="#d4d4d8" />
          <rect x="8" y="12" width="1" height="3" fill="#d4d4d8" />
          <rect x="10" y="12" width="1" height="3" fill="#d4d4d8" />
          <rect x="1" y="5" width="3" height="1" fill="#d4d4d8" />
          <rect x="1" y="9" width="3" height="1" fill="#d4d4d8" />
          <rect x="12" y="5" width="3" height="1" fill="#d4d4d8" />
          <rect x="12" y="9" width="3" height="1" fill="#d4d4d8" />
        </>
      )}
      {kind === "globe" && (
        <>
          <rect x="4" y="1" width="8" height="14" fill="#0284c7" />
          <rect x="2" y="3" width="12" height="10" fill="#0ea5e9" />
          <rect x="1" y="5" width="14" height="6" fill="#0ea5e9" />
          <rect x="4" y="3" width="4" height="4" fill="#22c55e" />
          <rect x="9" y="6" width="4" height="4" fill="#22c55e" />
          <rect x="5" y="10" width="3" height="2" fill="#4ade80" />
          <rect x="2" y="7" width="12" height="1" fill="#bae6fd" opacity="0.55" />
          <rect x="7" y="2" width="1" height="12" fill="#bae6fd" opacity="0.55" />
        </>
      )}
      {kind === "trash" && (
        <>
          <rect x="5" y="1" width="6" height="2" fill="#a1a1aa" />
          <rect x="2" y="3" width="12" height="2" fill="#d4d4d8" />
          <rect x="2" y="3" width="12" height="1" fill="#ffffff" />
          <rect x="3" y="5" width="10" height="10" fill="#d4d4d8" />
          <rect x="12" y="5" width="1" height="10" fill="#52525b" />
          <rect x="3" y="14" width="10" height="1" fill="#000000" />
          <rect x="5" y="7" width="1" height="6" fill="#52525b" />
          <rect x="8" y="7" width="1" height="6" fill="#52525b" />
          <rect x="10" y="7" width="1" height="6" fill="#52525b" />
        </>
      )}
    </svg>
  );
}

/**
 * Calibrated 2px sharp-miter lucide-react icon wrapper.
 */
export function RosIcon({
  icon: Icon,
  size = 15,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: number;
  className?: string;
}) {
  return (
    <Icon size={size} strokeWidth={2} className={`ros-icon-pixel shrink-0 ${className}`} />
  );
}

/**
 * Root 90s Desktop Canvas with switchable Teal Solid / Teal Dither / 50% Checkerboard backdrop.
 */
export function RosShell({
  wallpaper = "teal",
  children,
  className = "",
}: {
  wallpaper?: RosWallpaperMode;
  children: React.ReactNode;
  className?: string;
}) {
  const bgClass =
    wallpaper === "dither"
      ? "ros-dither-desktop"
      : wallpaper === "checker"
        ? "ros-dither-checker"
        : "";

  return (
    <div
      className={`ros-root ${bgClass} relative min-h-full w-full overflow-x-hidden ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Classic 90s 4-Edge 2px Bevel Button with 0ms snap, 1px pressed shift, and dotted focus rect.
 */
export interface RosButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: "xs" | "sm" | "md";
  pressed?: boolean;
  defaultAction?: boolean;
  loading?: boolean;
}

export function RosButton({
  size = "md",
  pressed = false,
  defaultAction = false,
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: RosButtonProps) {
  const pad =
    size === "xs"
      ? "px-1.5 py-0.5 text-[10px]"
      : size === "sm"
        ? "px-2.5 py-1 text-[11px]"
        : "px-3.5 py-1.5 text-xs";

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={[
        "ros-btn inline-flex cursor-pointer select-none items-center justify-center font-bold tracking-[0.02em] whitespace-nowrap",
        "focus-visible:outline-1 focus-visible:outline-dotted focus-visible:outline-offset-[-4px] focus-visible:outline-[var(--ros-ink)]",
        pressed ? "ros-btn-pressed" : "",
        defaultAction ? "ros-btn-default" : "",
        "disabled:cursor-not-allowed disabled:opacity-55",
        pad,
        className,
      ].join(" ")}
      {...props}
    >
      <span className="ros-btn-inner inline-flex items-center justify-center gap-1.5">
        {loading ? (
          <span
            aria-hidden="true"
            style={{ backgroundColor: "var(--ros-selection)" }}
            className="ros-led-blink inline-block h-2.5 w-2.5"
          />
        ) : null}
        {children}
      </span>
    </button>
  );
}

/**
 * Classic 95 Stepped Block Sweep Loading Meter (uses .ros-block-sweep).
 */
export function RosLoader({
  label,
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div role="status" aria-live="polite" className={`min-w-0 space-y-1 ${className}`}>
      {label ? (
        <div className="flex items-center gap-1.5 text-[11px] font-bold text-[var(--ros-ink)]">
          <span
            style={{ backgroundColor: "var(--ros-selection)" }}
            className="ros-led-blink inline-block h-2 w-2 shrink-0"
          />
          <span className="truncate">{label}</span>
        </div>
      ) : null}
      <div className="ros-bevel-sunken h-4 w-full overflow-hidden p-[2px]">
        <div
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, var(--ros-selection) 0px, var(--ros-selection) 8px, transparent 8px, transparent 10px)",
          }}
          className="ros-block-sweep h-full"
        />
      </div>
    </div>
  );
}

/**
 * Classic 90s Sunken Bevel Text Input with accessible validation error alert.
 */
export interface RosInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function RosInput({
  id,
  label,
  error,
  className = "",
  ...props
}: RosInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;

  return (
    <div className="min-w-0 space-y-1">
      {label ? (
        <label htmlFor={inputId} className="block text-[11px] font-bold text-[var(--ros-ink)]">
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        style={error ? { outline: "1px solid var(--ros-err)" } : undefined}
        className={`ros-bevel-sunken w-full min-w-0 px-2 py-1 text-xs text-[var(--ros-ink)] placeholder:text-[var(--ros-ink-muted)] focus-visible:outline-1 focus-visible:outline-dotted focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--ros-ink)] disabled:cursor-not-allowed disabled:opacity-55 ${className}`}
        {...props}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          style={{ color: "var(--ros-err)" }}
          className="inline-flex items-start gap-1 text-[11px] font-bold"
        >
          <RosIcon icon={AlertOctagon} size={12} className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}

/**
 * Sunken 4-Edge 2px White/Dark Content Well (Listboxes, Inputs, Editors).
 */
export function RosBevelWell({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`ros-bevel-sunken min-w-0 ${className}`}>{children}</div>;
}

/**
 * Classic Etched GroupBox (Fieldset) with raised legend.
 */
export function RosGroupBox({
  legend,
  children,
  className = "",
}: {
  legend: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <fieldset className={`ros-bevel-groove min-w-0 px-3 pt-2.5 pb-3 ${className}`}>
      <legend
        style={{ backgroundColor: "var(--ros-chrome)", color: "var(--ros-ink)" }}
        className="px-1.5 text-[11px] font-bold"
      >
        {legend}
      </legend>
      {children}
    </fieldset>
  );
}

/**
 * Live Era Titlebar Switcher (95 Navy Gradient vs Classic System 7 Pinstripe) + Optional Wallpaper Toggle.
 */
export function RosEraToolbar({
  era,
  onEraChange,
  wallpaper,
  onWallpaperChange,
  locale = "zh",
  desktopLabel,
}: {
  era: RosEraMode;
  onEraChange: (next: RosEraMode) => void;
  wallpaper?: RosWallpaperMode;
  onWallpaperChange?: (next: RosWallpaperMode) => void;
  locale?: RosLocale;
  desktopLabel?: string;
}) {
  const isZh = locale === "zh";

  return (
    <div className="ros-bevel-raised flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 text-[11px]">
      <div className="flex min-w-0 items-center gap-2">
        <RosPixelGlyph kind="computer" size={16} />
        <span className="ros-font-pixel truncate text-[11px] font-bold text-[var(--ros-ink)]">
          {desktopLabel ?? (isZh ? "RETRO-OS 96 // 经典桌面" : "RETRO-OS 96 // DESKTOP")}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <span className="hidden text-[10px] font-bold text-[var(--ros-ink-muted)] sm:inline">
          {isZh ? "标题栏纪元:" : "TITLEBAR ERA:"}
        </span>
        <RosButton
          size="xs"
          pressed={era === "win95"}
          onClick={() => onEraChange("win95")}
        >
          {isZh ? "95 深蓝渐变" : "95 Navy Grad"}
        </RosButton>
        <RosButton
          size="xs"
          pressed={era === "sys7"}
          onClick={() => onEraChange("sys7")}
        >
          {isZh ? "经典细条纹" : "Classic Pinstripe"}
        </RosButton>

        {wallpaper && onWallpaperChange ? (
          <div className="flex items-center gap-1 border-l border-[var(--ros-bevel-lo-1)] pl-1.5">
            {(
              [
                { id: "teal", zh: "青绿", en: "Teal" },
                { id: "dither", zh: "抖动", en: "Dither" },
                { id: "checker", zh: "棋盘", en: "50%" },
              ] as const
            ).map((w) => (
              <RosButton
                key={w.id}
                size="xs"
                pressed={wallpaper === w.id}
                onClick={() => onWallpaperChange(w.id)}
              >
                {isZh ? w.zh : w.en}
              </RosButton>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

/**
 * Authentic 1990s Window Chrome supporting BOTH:
 * - "win95": 4-edge 2px raised bevel + #000080 -> #1084d0 gradient titlebar + [_][□][×] bevel buttons
 * - "sys7": Crisp 1px frame + hard shadow + horizontal 1px pinstripe titlebar + centered title plate
 */
export function RosWindow({
  title,
  era = "win95",
  icon = "computer",
  active = true,
  menuBar,
  statusBar,
  onClose,
  children,
  className = "",
  bodyClassName = "",
}: {
  title: string;
  era?: RosEraMode;
  icon?: RosGlyphKind;
  active?: boolean;
  menuBar?: React.ReactNode;
  statusBar?: React.ReactNode;
  onClose?: () => void;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  const isSys7 = era === "sys7";

  return (
    <section
      className={`${isSys7 ? "ros-window-sys7" : "ros-bevel-raised"} min-w-0 p-[3px] ${className}`}
    >
      {/* Titlebar */}
      {isSys7 ? (
        <div className="ros-titlebar-pinstripe flex min-w-0 items-center justify-between gap-2 px-2 py-1">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close window"
            style={{
              backgroundColor: "var(--ros-chrome)",
              borderColor: "var(--ros-pinstripe-frame)",
            }}
            className="flex h-3.5 w-3.5 shrink-0 cursor-pointer items-center justify-center border focus-visible:outline-1 focus-visible:outline-dotted focus-visible:outline-[var(--ros-ink)]"
          >
            <span className="sr-only">Close</span>
          </button>

          <div
            style={{
              backgroundColor: "var(--ros-pinstripe-plate)",
              color: "var(--ros-pinstripe-ink)",
            }}
            className="flex min-w-0 items-center gap-1.5 px-2.5 py-0.5 text-[11px] font-bold"
          >
            <RosPixelGlyph kind={icon} size={13} />
            <span className="truncate">{title}</span>
          </div>

          <span
            aria-hidden="true"
            style={{
              backgroundColor: "var(--ros-chrome)",
              borderColor: "var(--ros-pinstripe-frame)",
            }}
            className="flex h-3.5 w-3.5 shrink-0 items-start justify-start border p-[2px]"
          >
            <span
              style={{ borderColor: "var(--ros-pinstripe-frame)" }}
              className="block h-1.5 w-1.5 border-r border-b"
            />
          </span>
        </div>
      ) : (
        <div
          className={`${
            active ? "ros-titlebar-win95" : "ros-titlebar-win95-inactive"
          } flex min-w-0 items-center justify-between gap-2 px-1.5 py-1`}
        >
          <div className="flex min-w-0 items-center gap-1.5">
            <RosPixelGlyph kind={icon} size={14} />
            <span className="truncate text-[11px] font-bold tracking-[0.01em]">{title}</span>
          </div>
          <div className="flex shrink-0 items-center gap-[2px]">
            <span
              aria-hidden="true"
              className="ros-btn inline-flex h-4 w-4 items-end justify-center pb-[3px] text-[9px] leading-none font-bold"
            >
              _
            </span>
            <span
              aria-hidden="true"
              className="ros-btn inline-flex h-4 w-4 items-center justify-center text-[9px] leading-none font-bold"
            >
              □
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="ros-btn inline-flex h-4 w-4 cursor-pointer items-center justify-center text-[10px] leading-none font-bold focus-visible:outline-1 focus-visible:outline-dotted focus-visible:outline-[var(--ros-ink)]"
            >
              <span className="ros-btn-inner">×</span>
            </button>
          </div>
        </div>
      )}

      {/* Optional Classic Menu Bar */}
      {menuBar ? (
        <div
          style={{ borderColor: "var(--ros-bevel-lo-1)" }}
          className="flex flex-wrap items-center gap-3 border-b px-2 py-1 text-[11px] text-[var(--ros-ink)]"
        >
          {menuBar}
        </div>
      ) : null}

      {/* Window Body */}
      <div className={`min-w-0 p-3 ${bodyClassName}`}>{children}</div>

      {/* Optional Sunken Status Bar */}
      {statusBar ? (
        <div className="mt-0.5 flex flex-wrap items-center justify-between gap-1.5 px-1 pb-0.5 text-[10px] text-[var(--ros-ink-secondary)]">
          {statusBar}
        </div>
      ) : null}
    </section>
  );
}

/**
 * Selectable 90s Desktop Icon with crisp pixel caption shadow & navy selection inversion.
 */
export function RosDesktopIcon({
  icon,
  label,
  selected = false,
  onClick,
}: {
  icon: RosGlyphKind;
  label: string;
  selected?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-[78px] cursor-pointer flex-col items-center gap-1 p-1 text-center focus-visible:outline-1 focus-visible:outline-dotted focus-visible:outline-[var(--ros-selection-ink)]"
    >
      <div className={selected ? "opacity-90 brightness-90" : ""}>
        <RosPixelGlyph kind={icon} size={32} />
      </div>
      <span
        style={
          selected
            ? {
                backgroundColor: "var(--ros-selection)",
                color: "var(--ros-selection-ink)",
                outline: "1px dotted #ffffff",
              }
            : {
                color: "var(--ros-desktop-ink)",
                textShadow: "var(--ros-desktop-shadow)",
              }
        }
        className="max-w-full break-words px-1 py-0.5 text-[10px] leading-tight font-bold"
      >
        {label}
      </span>
    </button>
  );
}

/**
 * Classic 95 Segmented Block Progress Meter inside a sunken bevel track.
 */
export function RosProgressBlocks({
  percent,
  blocks = 14,
  label,
}: {
  percent: number;
  blocks?: number;
  label?: string;
}) {
  const clamped = Math.max(0, Math.min(100, Math.round(percent)));
  const filled = Math.round((clamped / 100) * blocks);

  return (
    <div className="min-w-0 space-y-1">
      {label ? (
        <div className="flex items-center justify-between text-[11px] font-bold text-[var(--ros-ink)]">
          <span className="truncate">{label}</span>
          <span>{clamped}%</span>
        </div>
      ) : null}
      <div className="ros-bevel-sunken flex items-center gap-[2px] p-[3px]">
        {Array.from({ length: blocks }).map((_, idx) => (
          <div
            key={idx}
            style={{
              backgroundColor: idx < filled ? "var(--ros-selection)" : "transparent",
            }}
            className="h-3.5 flex-1"
          />
        ))}
      </div>
    </div>
  );
}

/**
 * Authentic 90s Taskbar with Working Start Menu Popup & Sunken Clock Tray.
 */
export function RosTaskbar({
  locale = "zh",
  activeWindowTitle,
  windows = [],
  onSelectWindow,
  startMenuOpen,
  onToggleStartMenu,
  startMenuItems,
  clockText = "09:45 AM",
}: {
  locale?: RosLocale;
  activeWindowTitle: string;
  windows?: { id: string; title: string; icon: RosGlyphKind; active?: boolean }[];
  onSelectWindow?: (id: string) => void;
  startMenuOpen: boolean;
  onToggleStartMenu: () => void;
  startMenuItems?: { id: string; label: string; icon: RosGlyphKind; onClick: () => void }[];
  clockText?: string;
}) {
  const isZh = locale === "zh";

  return (
    <div className="relative z-20">
      {/* Working Start Menu Popup */}
      {startMenuOpen && startMenuItems?.length ? (
        <div className="ros-bevel-raised absolute bottom-full left-1 mb-0.5 flex w-[236px] max-w-[calc(100vw-24px)] p-[3px]">
          <div
            style={{
              background:
                "linear-gradient(180deg, var(--ros-selection) 0%, var(--ros-selection-end) 100%)",
              color: "var(--ros-selection-ink)",
            }}
            className="flex w-7 shrink-0 items-end justify-center py-2"
          >
            <span
              style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
              className="ros-font-pixel text-[11px] font-bold tracking-[0.08em]"
            >
              RETRO 96
            </span>
          </div>
          <div className="min-w-0 flex-1 py-0.5">
            {startMenuItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                className="flex w-full cursor-pointer items-center gap-2 px-2.5 py-1.5 text-left text-[11px] font-bold text-[var(--ros-ink)] hover:bg-[var(--ros-selection)] hover:text-[var(--ros-selection-ink)] focus-visible:bg-[var(--ros-selection)] focus-visible:text-[var(--ros-selection-ink)] focus-visible:outline-1 focus-visible:outline-dotted"
              >
                <RosPixelGlyph kind={item.icon} size={16} />
                <span className="truncate">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {/* Taskbar Strip */}
      <div className="ros-bevel-raised flex flex-wrap items-center justify-between gap-1.5 px-1.5 py-1">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
          <RosButton
            size="sm"
            pressed={startMenuOpen}
            onClick={onToggleStartMenu}
            className="ros-font-pixel"
          >
            <RosPixelGlyph kind="globe" size={14} />
            <span>{isZh ? "开始" : "Start"}</span>
          </RosButton>

          <span
            aria-hidden="true"
            style={{
              borderLeftColor: "var(--ros-bevel-lo-1)",
              borderRightColor: "var(--ros-bevel-hi-1)",
            }}
            className="hidden h-5 border-r border-l sm:inline-block"
          />

          {windows.length > 0 ? (
            windows.map((win) => (
              <RosButton
                key={win.id}
                size="sm"
                pressed={Boolean(win.active)}
                onClick={() => onSelectWindow?.(win.id)}
                className={`max-w-[170px] ${win.active ? "ros-dither-diagonal" : ""}`}
              >
                <RosPixelGlyph kind={win.icon} size={13} />
                <span className="truncate">{win.title}</span>
              </RosButton>
            ))
          ) : (
            <div className="ros-bevel-tray flex max-w-[200px] min-w-0 items-center gap-1.5 px-2 py-1 text-[11px] font-bold">
              <RosPixelGlyph kind="computer" size={13} />
              <span className="truncate">{activeWindowTitle}</span>
            </div>
          )}
        </div>

        {/* Sunken System Tray */}
        <div className="ros-bevel-tray flex shrink-0 items-center gap-2 px-2 py-1 text-[11px] font-bold text-[var(--ros-ink)]">
          <RosPixelGlyph kind="speaker" size={13} />
          <span className="ros-font-lcd text-sm leading-none tracking-[0.04em]">{clockText}</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Primitives Lab Showcase (TN-BRAND-022):
 * Raised vs Sunken Bevel Inspector, Dither Pattern Swatches, Pixel Icon Spec,
 * and Zero-Transition 0ms Instant-Snap vs CRT-Frame Motion Lab.
 */
export function RosPrimitivesDemo({ locale = "zh" }: { locale?: RosLocale } = {}) {
  const isZh = locale === "zh";

  const [era, setEra] = React.useState<RosEraMode>("win95");
  const [wallpaper, setWallpaper] = React.useState<RosWallpaperMode>("teal");
  const [bevelMode, setBevelMode] = React.useState<"raised" | "sunken">("raised");
  const [pressCount, setPressCount] = React.useState(0);
  const [forcePressed, setForcePressed] = React.useState(false);
  const [checkedDither, setCheckedDither] = React.useState(true);
  const [iconScale, setIconScale] = React.useState<16 | 24 | 32>(24);
  const [eqRunning, setEqRunning] = React.useState(true);
  const [progressRunId, setProgressRunId] = React.useState(0);
  const [progressPct, setProgressPct] = React.useState(72);

  const PIXEL_GLYPHS: { kind: RosGlyphKind; zh: string; en: string }[] = [
    { kind: "computer", zh: "工作站", en: "Workstation" },
    { kind: "folder", zh: "目录", en: "Folder" },
    { kind: "floppy", zh: "软盘 3.5\"", en: "Floppy 3.5\"" },
    { kind: "cd", zh: "光盘", en: "Audio CD" },
    { kind: "notepad", zh: "记事本", en: "Note Pad" },
    { kind: "modem", zh: "调制解调器", en: "Modem 56k" },
    { kind: "speaker", zh: "扬声器", en: "Audio Out" },
    { kind: "chip", zh: "处理器", en: "CPU Bus" },
    { kind: "globe", zh: "拨号网络", en: "Dial Net" },
    { kind: "trash", zh: "回收站", en: "Trash" },
  ];

  const LUCIDE_SPECS = [
    { icon: Monitor, label: "CRT" },
    { icon: FolderOpen, label: "DIR" },
    { icon: Save, label: "DSK" },
    { icon: Disc3, label: "CD" },
    { icon: Radio, label: "FM" },
    { icon: Volume2, label: "WAV" },
    { icon: HardDrive, label: "HDD" },
    { icon: Cpu, label: "MHZ" },
    { icon: Settings, label: "CFG" },
    { icon: Terminal, label: "DOS" },
  ];

  return (
    <RosShell wallpaper={wallpaper}>
      <div className="mx-auto max-w-[1260px] space-y-5 p-3 sm:p-5">
        {/* Global Era & Wallpaper Switcher Bar */}
        <RosEraToolbar
          era={era}
          onEraChange={setEra}
          wallpaper={wallpaper}
          onWallpaperChange={setWallpaper}
          locale={locale}
          desktopLabel={
            isZh
              ? "TN-BRAND-022 // 复古 90s 桌面原语实验室"
              : "TN-BRAND-022 // RETRO 90S DESKTOP PRIMITIVES LAB"
          }
        />

        {/* Masthead Window */}
        <RosWindow
          era={era}
          icon="computer"
          title={
            isZh
              ? "RETRO_OS_SPEC.HLP — 像素斜角与双纪元规范"
              : "RETRO_OS_SPEC.HLP — PIXEL BEVEL & DUAL-ERA SPECIFICATION"
          }
          menuBar={
            <>
              <span>
                <span className="underline">F</span>
                {isZh ? " 文件" : "ile"}
              </span>
              <span>
                <span className="underline">E</span>
                {isZh ? " 编辑" : "dit"}
              </span>
              <span>
                <span className="underline">V</span>
                {isZh ? " 视图" : "iew"}
              </span>
              <span>
                <span className="underline">H</span>
                {isZh ? " 帮助" : "elp"}
              </span>
            </>
          }
          statusBar={
            <>
              <div className="ros-bevel-tray px-2 py-0.5">
                {isZh ? `当前标题栏: ${era === "win95" ? "95 深蓝渐变" : "经典细条纹"}` : `ERA: ${era === "win95" ? "95 NAVY GRADIENT" : "CLASSIC PINSTRIPE"}`}
              </div>
              <div className="ros-bevel-tray px-2 py-0.5">
                RADIUS: 0PX · BEVEL: 4-EDGE 2PX · SNAP: 0MS
              </div>
            </>
          }
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="min-w-0 space-y-2">
              <div className="flex flex-wrap gap-1.5">
                <span
                  style={{
                    backgroundColor: "var(--ros-selection)",
                    color: "var(--ros-selection-ink)",
                  }}
                  className="ros-font-pixel px-2 py-0.5 text-[10px] font-bold"
                >
                  4-EDGE 2PX BEVEL
                </span>
                <span className="ros-bevel-tray px-2 py-0.5 text-[10px] font-bold">
                  #008080 TEAL / #C0C0C0 CHROME
                </span>
                <span className="ros-bevel-tray px-2 py-0.5 text-[10px] font-bold">
                  0MS SNAP
                </span>
              </div>
              <h1 className="ros-font-pixel text-lg leading-snug font-bold text-[var(--ros-ink)] sm:text-2xl">
                {isZh
                  ? "复古 90s 桌面 // 像素斜角原语与交互实验室"
                  : "RETRO 90S DESKTOP // PIXEL-BEVEL PRIMITIVES LAB"}
              </h1>
              <p className="max-w-[70ch] text-xs leading-relaxed text-[var(--ros-ink-secondary)]">
                {isZh
                  ? "完整还原 90 年代个人计算机桌面手艺：4 边 2px 立体凸起/凹陷斜角、经典 System 7 横向细条纹与 95 深蓝渐变实时切换、棋盘抖动纹理、白色凹槽列表框与 1px 虚线焦点框。"
                  : "Authentic 1990s personal computer GUI craft: 4-edge 2px raised/sunken pixel bevels, live Classic Pinstripe vs 95 Navy Gradient titlebars, checkerboard dithering, sunken wells, and 1px dotted focus rects."}
              </p>
            </div>
            <div className="ros-bevel-sunken flex shrink-0 items-center gap-3 p-3">
              <RosPixelGlyph kind="floppy" size={32} />
              <div className="text-[11px]">
                <div className="font-bold text-[var(--ros-ink)]">SYSTEM_96.DLL</div>
                <div className="text-[var(--ros-ink-muted)]">
                  {isZh ? "亮/暗双模式自适应" : "Light & Dark Calibrated"}
                </div>
              </div>
            </div>
          </div>
        </RosWindow>

        {/* SECTION 01 & 02: Bevel Inspector + Dither Pattern Swatches */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Section 01: Raised vs Sunken Bevel Inspector */}
          <RosWindow
            era={era}
            icon="chip"
            title={
              isZh
                ? "01 凸起与凹陷 4 边 2px 斜角检视器"
                : "01 RAISED VS SUNKEN 4-EDGE 2PX BEVEL INSPECTOR"
            }
            className="min-w-0 lg:col-span-6"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  <RosButton
                    size="sm"
                    pressed={bevelMode === "raised"}
                    onClick={() => setBevelMode("raised")}
                  >
                    {isZh ? "凸起 Raised (窗口/按钮)" : "Raised (Chrome/Btn)"}
                  </RosButton>
                  <RosButton
                    size="sm"
                    pressed={bevelMode === "sunken"}
                    onClick={() => setBevelMode("sunken")}
                  >
                    {isZh ? "凹陷 Sunken (输入框/列表)" : "Sunken (Well/Input)"}
                  </RosButton>
                </div>
                <span className="text-[10px] font-bold text-[var(--ros-ink-muted)]">
                  inset 1px + inset 2px
                </span>
              </div>

              {/* Magnified 4-Edge Pixel Diagram */}
              <div className="ros-dither-checker p-4">
                <div
                  className={`${
                    bevelMode === "raised" ? "ros-bevel-raised" : "ros-bevel-sunken"
                  } mx-auto max-w-[360px] p-4 text-center`}
                >
                  <div className="text-[10px] font-bold text-[var(--ros-ink-muted)]">
                    TOP / LEFT:{" "}
                    {bevelMode === "raised"
                      ? "outer #ffffff + inner #dfdfdf"
                      : "outer #808080 + inner #000000"}
                  </div>
                  <div className="ros-font-pixel my-2 text-sm font-bold text-[var(--ros-ink)]">
                    {bevelMode === "raised"
                      ? isZh
                        ? "[ 凸起表面 · 可点击 ]"
                        : "[ RAISED SURFACE ]"
                      : isZh
                        ? "[ 凹陷槽位 · 内容区 ]"
                        : "[ SUNKEN WELL ]"}
                  </div>
                  <div className="text-[10px] font-bold text-[var(--ros-ink-muted)]">
                    BOTTOM / RIGHT:{" "}
                    {bevelMode === "raised"
                      ? "inner #808080 + outer #000000"
                      : "inner #dfdfdf + outer #ffffff"}
                  </div>
                </div>
              </div>

              {/* Interactive Controls: Dotted 1px Focus + Sunken Input */}
              <RosGroupBox
                legend={isZh ? "经典控件与 1px 虚线焦点框" : "Controls & 1px Dotted Focus Rect"}
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <RosButton
                      defaultAction
                      onClick={() => setPressCount((c) => c + 1)}
                    >
                      {isZh ? `确定 (${pressCount})` : `OK (${pressCount})`}
                    </RosButton>
                    <RosButton
                      pressed={forcePressed}
                      onClick={() => setForcePressed((v) => !v)}
                    >
                      {forcePressed
                        ? isZh
                          ? "已按压 (1px 偏移+虚线)"
                          : "Pressed (1px + Dotted)"
                        : isZh
                          ? "锁定按压态"
                          : "Lock Pressed"}
                    </RosButton>
                    <RosButton loading>
                      {isZh ? "读取软盘中" : "Reading..."}
                    </RosButton>
                    <RosButton disabled>{isZh ? "禁用态" : "Disabled"}</RosButton>
                  </div>

                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <RosInput
                      aria-label={isZh ? "经典凹陷输入框" : "Classic sunken text input"}
                      defaultValue={isZh ? "C:\\STUDIO\\README.TXT" : "C:\\STUDIO\\README.TXT"}
                    />
                    <label className="flex min-w-0 cursor-pointer items-center gap-2 text-xs text-[var(--ros-ink)]">
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={checkedDither}
                        onClick={() => setCheckedDither((v) => !v)}
                        className={`ros-bevel-sunken flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center text-[10px] font-bold text-[var(--ros-ink)] focus-visible:outline-1 focus-visible:outline-dotted focus-visible:outline-[var(--ros-ink)] ${
                          checkedDither ? "ros-dotted-focus" : ""
                        }`}
                      >
                        {checkedDither ? "✓" : ""}
                      </button>
                      <span className="truncate">
                        {isZh ? "启用 1px 点状焦点框" : "Show 1px dotted focus"}
                      </span>
                    </label>
                  </div>

                  <div className="space-y-2.5 border-t border-[var(--ros-bevel-lo-1)] pt-2.5">
                    <RosLoader
                      label={isZh ? "正在装载驱动模块 SYSTEM_96.DLL..." : "Loading driver module SYSTEM_96.DLL..."}
                    />
                    <RosInput
                      label={isZh ? "工作组口令校验（Error 态示例）" : "Workgroup Password (Error State)"}
                      value="12"
                      readOnly
                      error={
                        isZh
                          ? "口令长度不足：请输入至少 6 位登录密码。"
                          : "Password too short: enter at least 6 characters."
                      }
                    />
                  </div>
                </div>
              </RosGroupBox>
            </div>
          </RosWindow>

          {/* Section 02: Dither Pattern Swatches & Palette Matrix */}
          <RosWindow
            era={era}
            icon="notepad"
            title={
              isZh
                ? "02 棋盘抖动底纹与经典桌面色板"
                : "02 DITHER PATTERN SWATCHES & PALETTE MATRIX"
            }
            className="min-w-0 lg:col-span-6"
          >
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {[
                  {
                    id: "checker",
                    titleZh: "50% 像素棋盘",
                    titleEn: "50% Checker",
                    meta: "4x4px Dither",
                    cls: "ros-dither-checker",
                  },
                  {
                    id: "desktop-dither",
                    titleZh: "青绿网点抖动",
                    titleEn: "Teal Halftone",
                    meta: "Desktop Pattern",
                    cls: "ros-dither-desktop",
                  },
                  {
                    id: "diagonal",
                    titleZh: "45° 斜纹抖动",
                    titleEn: "45° Weave",
                    meta: "Active Taskbar",
                    cls: "ros-dither-diagonal",
                  },
                  {
                    id: "navy",
                    titleZh: "95 深蓝渐变",
                    titleEn: "95 Navy Grad",
                    meta: "#000080→#1084d0",
                    cls: "ros-titlebar-win95",
                  },
                  {
                    id: "pinstripe",
                    titleZh: "经典 1px 细条纹",
                    titleEn: "1px Pinstripe",
                    meta: "System 7 Chrome",
                    cls: "ros-titlebar-pinstripe",
                  },
                  {
                    id: "well",
                    titleZh: "凹陷文档白槽",
                    titleEn: "Sunken Well",
                    meta: "#FFFFFF / #141820",
                    cls: "ros-bevel-sunken",
                  },
                ].map((sw) => (
                  <div key={sw.id} className="ros-bevel-raised min-w-0 p-1.5">
                    <div
                      className={`${sw.cls} h-14 w-full border border-[var(--ros-bevel-lo-1)]`}
                    />
                    <div className="mt-1.5 text-[11px] font-bold text-[var(--ros-ink)]">
                      {isZh ? sw.titleZh : sw.titleEn}
                    </div>
                    <div className="truncate text-[10px] text-[var(--ros-ink-muted)]">
                      {sw.meta}
                    </div>
                  </div>
                ))}
              </div>

              {/* Sunken White Listbox Preview */}
              <RosBevelWell className="p-2">
                <div className="mb-1 flex items-center justify-between border-b border-[var(--ros-bevel-lo-1)] pb-1 text-[10px] font-bold text-[var(--ros-ink-muted)]">
                  <span>{isZh ? "经典凹陷列表框 (SUNKEN LISTBOX)" : "SUNKEN LISTBOX SPECIMEN"}</span>
                  <span>640K OK</span>
                </div>
                <div className="space-y-0.5 text-xs">
                  <div
                    style={{
                      backgroundColor: "var(--ros-selection)",
                      color: "var(--ros-selection-ink)",
                      outline: "1px dotted #ffffff",
                      outlineOffset: "-1px",
                    }}
                    className="flex items-center justify-between px-1.5 py-0.5 font-bold"
                  >
                    <span>▶ DESKTOP_96.PAL</span>
                    <span>16-COLOR</span>
                  </div>
                  <div className="flex items-center justify-between px-1.5 py-0.5 text-[var(--ros-ink)]">
                    <span>  PINSTRIPE.SYS</span>
                    <span className="text-[var(--ros-ink-muted)]">1PX STRIPE</span>
                  </div>
                  <div className="flex items-center justify-between px-1.5 py-0.5 text-[var(--ros-ink)]">
                    <span>  VGA_DITHER.BMP</span>
                    <span className="text-[var(--ros-ink-muted)]">4X4 TILE</span>
                  </div>
                </div>
              </RosBevelWell>
            </div>
          </RosWindow>
        </div>

        {/* SECTION 03 & 04: Pixel Icon Spec + Zero-Transition vs CRT-Frame Motion Lab */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Section 03: Pixel Icon Spec */}
          <RosWindow
            era={era}
            icon="folder"
            title={
              isZh
                ? "03 像素图标规范与 16px 原创图元"
                : "03 PIXEL ICON SPEC & CLEAN-ROOM GLYPHS"
            }
            className="min-w-0 lg:col-span-6"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-bold text-[var(--ros-ink-secondary)]">
                  {isZh ? "像素网格缩放 (crispEdges):" : "Pixel Grid Scale (crispEdges):"}
                </span>
                <div className="flex gap-1">
                  {([16, 24, 32] as const).map((sz) => (
                    <RosButton
                      key={sz}
                      size="xs"
                      pressed={iconScale === sz}
                      onClick={() => setIconScale(sz)}
                    >
                      {sz}px
                    </RosButton>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                {PIXEL_GLYPHS.map((g) => (
                  <div
                    key={g.kind}
                    className="ros-bevel-sunken flex min-w-0 flex-col items-center justify-center gap-1.5 p-2 text-center"
                  >
                    <RosPixelGlyph kind={g.kind} size={iconScale} />
                    <span className="max-w-full truncate text-[10px] font-bold text-[var(--ros-ink)]">
                      {isZh ? g.zh : g.en}
                    </span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-5 gap-1.5 sm:grid-cols-10">
                {LUCIDE_SPECS.map((item) => (
                  <div
                    key={item.label}
                    className="ros-bevel-tray flex min-w-0 flex-col items-center gap-1 py-1.5"
                  >
                    <RosIcon icon={item.icon} size={14} />
                    <span className="text-[9px] font-bold text-[var(--ros-ink-muted)]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </RosWindow>

          {/* Section 04: 0ms Instant-Snap vs CRT-Frame Motion Lab */}
          <RosWindow
            era={era}
            icon="speaker"
            title={
              isZh
                ? "04 零过渡 0ms 瞬切 vs CRT 步进动效实验室"
                : "04 ZERO-TRANSITION 0MS SNAP VS CRT-FRAME MOTION LAB"
            }
            className="min-w-0 lg:col-span-6"
          >
            <div className="space-y-4">
              {/* Segmented Block Progress Replay */}
              <div className="ros-bevel-tray space-y-2.5 p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-[var(--ros-ink)]">
                    {isZh
                      ? "分块步进进度条 // steps(6, end)"
                      : "SEGMENTED BLOCK PROGRESS // steps(6, end)"}
                  </span>
                  <div className="flex gap-1.5">
                    <RosButton
                      size="xs"
                      onClick={() => {
                        setProgressRunId((id) => id + 1);
                        setProgressPct((p) => (p >= 92 ? 48 : p + 14));
                      }}
                    >
                      <RosIcon icon={progressRunId > 0 ? RotateCcw : Play} size={11} />
                      <span>{isZh ? "步进测试" : "Step Bar"}</span>
                    </RosButton>
                  </div>
                </div>
                <RosProgressBlocks
                  key={progressRunId}
                  percent={progressPct}
                  label={isZh ? "正在读取软盘扇区 A:\\..." : "Reading Floppy Sector A:\\..."}
                />
              </div>

              {/* Stepped Pixel Equalizer + Floppy LED */}
              <div
                style={{ backgroundColor: "var(--ros-lcd-bg)", color: "var(--ros-lcd-ink)" }}
                className="ros-bevel-sunken flex flex-wrap items-center justify-between gap-3 p-3"
              >
                <div className="flex items-end gap-1.5">
                  {[0, 120, 240, 360, 180, 300, 90, 210].map((delay, i) => (
                    <div
                      key={i}
                      style={{
                        backgroundColor: i > 5 ? "var(--ros-lcd-amber)" : "var(--ros-lcd-ink)",
                        animationDelay: `${delay}ms`,
                        animationPlayState: eqRunning ? "running" : "paused",
                      }}
                      className="ros-eq-bar h-7 w-2"
                    />
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="flex items-center gap-1.5 text-[11px] font-bold">
                    <span
                      style={{ backgroundColor: "var(--ros-lcd-ink)" }}
                      className={
                        eqRunning
                          ? "ros-led-blink inline-block h-2 w-2"
                          : "inline-block h-2 w-2 opacity-30"
                      }
                    />
                    <span className="ros-font-lcd text-base tracking-[0.06em]">
                      {eqRunning ? "CRT 60HZ OK" : "PAUSED"}
                    </span>
                  </span>
                  <RosButton size="xs" onClick={() => setEqRunning((v) => !v)}>
                    {eqRunning ? (isZh ? "暂停帧" : "Pause") : isZh ? "运行帧" : "Run"}
                  </RosButton>
                </div>
              </div>

              {/* DO / DON'T Cards */}
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <div className="ros-bevel-sunken min-w-0 p-2.5 text-[11px]">
                  <div style={{ color: "var(--ros-ok)" }} className="font-bold">
                    {isZh ? "[DO] 0ms 瞬切 + 硬边步进" : "[DO] 0ms Snap + Hard Steps"}
                  </div>
                  <p className="mt-1 leading-relaxed text-[var(--ros-ink-secondary)]">
                    {isZh
                      ? "按钮按压、菜单展开和窗口激活保持 0ms 零延迟，用 1px 偏移与斜角反转传递机械反馈。"
                      : "Keep clicks, menus, and window focus strictly 0ms; express tactility via 1px offset and bevel inversion."}
                  </p>
                </div>
                <div className="ros-bevel-sunken min-w-0 p-2.5 text-[11px]">
                  <div style={{ color: "var(--ros-err)" }} className="font-bold">
                    {isZh ? "[DON'T] 禁止圆角与现代弹性" : "[DON'T] No Blur or Springs"}
                  </div>
                  <p className="mt-1 leading-relaxed text-[var(--ros-ink-secondary)]">
                    {isZh
                      ? "绝不使用 border-radius、高斯模糊玻璃或弹簧回弹，也绝不在战舰灰上放低对比浅灰字。"
                      : "Never add border-radius, backdrop blur, elastic springs, or low-contrast #808080 text on #c0c0c0 chrome."}
                  </p>
                </div>
              </div>
            </div>
          </RosWindow>
        </div>
      </div>
    </RosShell>
  );
}

export default RosPrimitivesDemo;
