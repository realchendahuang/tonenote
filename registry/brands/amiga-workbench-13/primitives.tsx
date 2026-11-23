import {
  AlertTriangle,
  Check,
  Clock,
  Cpu,
  Disc,
  FolderOpen,
  HardDrive,
  Layers,
  Play,
  RotateCcw,
  Sliders,
  Terminal,
} from "lucide-react";
import * as React from "react";

export type AmgLocale = "zh" | "en";
export type AmgAccentId = "orange" | "blue";
export type AmgIconSize = "xs" | "sm" | "md" | "lg";
export type AmgTileKind = "floppy" | "ram" | "drawer" | "shell" | "prefs" | "clock";

export function amgAccentClass(accent: AmgAccentId): string {
  return `amg-accent-${accent}`;
}

/**
 * Clean-room 4-color 3.5-inch Workbench floppy disk emblem using strictly --amg-* tokens.
 */
export function AmgDiskMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect
        x="2"
        y="2"
        width="32"
        height="32"
        fill="var(--amg-bg-card)"
        stroke="var(--amg-border-strong)"
        strokeWidth="2.2"
      />
      <rect
        x="9"
        y="2"
        width="18"
        height="11"
        fill="var(--amg-chrome-bg)"
        stroke="var(--amg-border-strong)"
        strokeWidth="2"
      />
      <rect x="20" y="5" width="4" height="5" fill="var(--amg-chrome-ink)" />
      <rect
        x="7"
        y="17"
        width="22"
        height="14"
        fill="var(--amg-orange-fill)"
        stroke="var(--amg-border-strong)"
        strokeWidth="2"
      />
      <line x1="11" y1="22" x2="25" y2="22" stroke="var(--amg-on-orange)" strokeWidth="2" />
      <line x1="11" y1="26" x2="21" y2="26" stroke="var(--amg-on-orange)" strokeWidth="2" />
    </svg>
  );
}

const AMG_ICON_SPEC: Record<AmgIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 2 },
  sm: { px: 16, stroke: 2 },
  md: { px: 18, stroke: 2 },
  lg: { px: 22, stroke: 2 },
};

export function AmgIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: AmgIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = AMG_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function AmgLoader({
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
      className={`amg-mono inline-flex items-center gap-2 text-xs font-semibold text-[var(--amg-accent-text)] ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`amg-disk-seek shrink-0 ${dim}`}
        aria-hidden="true"
      >
        <rect x="2" y="4" width="20" height="16" stroke="currentColor" strokeWidth="2.2" />
        <rect x="6" y="9" width="12" height="3" fill="currentColor" />
        <rect x="16" y="15" width="3" height="2" fill="currentColor" />
      </svg>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

export interface AmgButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "accent" | "blue" | "tray" | "outline" | "danger";
  size?: "sm" | "md";
  loading?: boolean;
}

export function AmgButton({
  variant = "accent",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: AmgButtonProps) {
  const sizeClass = size === "sm" ? "h-8 px-3 text-xs" : "h-10 px-4 text-xs";
  const variantClass: Record<NonNullable<AmgButtonProps["variant"]>, string> = {
    accent:
      "border-2 border-[var(--amg-border-strong)] bg-[var(--amg-accent-fill)] text-[var(--amg-on-accent)] hover:translate-y-[-1px]",
    blue: "border-2 border-[var(--amg-border-strong)] bg-[var(--amg-blue-fill)] text-[var(--amg-on-blue)] hover:translate-y-[-1px]",
    tray: "border-2 border-[var(--amg-border-strong)] bg-[var(--amg-bg-surface)] text-[var(--amg-ink)] hover:border-[var(--amg-accent)] hover:text-[var(--amg-accent-text)]",
    outline:
      "border-2 border-[var(--amg-border)] bg-transparent text-[var(--amg-ink)] hover:border-[var(--amg-accent)] hover:text-[var(--amg-accent-text)]",
    danger:
      "border-2 border-[var(--amg-border-strong)] bg-[var(--amg-red-fill)] text-[var(--amg-on-red)] hover:translate-y-[-1px]",
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{ borderRadius: "var(--amg-radius-ctrl)" }}
      className={[
        "amg-mono amg-transition inline-flex cursor-pointer select-none items-center justify-center gap-1.5 font-bold whitespace-nowrap",
        variantClass[variant],
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--amg-accent)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <AmgLoader size="xs" className="text-current" /> : null}
      {children}
    </button>
  );
}

export function AmgBadge({
  children,
  tone = "accent",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "accent" | "orange" | "blue" | "cyan" | "green" | "red" | "muted";
  className?: string;
}) {
  const toneStyles: Record<typeof tone, React.CSSProperties> = {
    accent: {
      borderColor: "var(--amg-accent)",
      backgroundColor: "var(--amg-accent-soft)",
      color: "var(--amg-accent-text)",
    },
    orange: {
      borderColor: "var(--amg-orange)",
      backgroundColor: "var(--amg-orange-soft)",
      color: "var(--amg-orange-text)",
    },
    blue: {
      borderColor: "var(--amg-blue)",
      backgroundColor: "var(--amg-blue-soft)",
      color: "var(--amg-blue-text)",
    },
    cyan: {
      borderColor: "var(--amg-cyan)",
      backgroundColor: "var(--amg-cyan-soft)",
      color: "var(--amg-cyan-text)",
    },
    green: {
      borderColor: "var(--amg-green)",
      backgroundColor: "var(--amg-green-soft)",
      color: "var(--amg-green-text)",
    },
    red: {
      borderColor: "var(--amg-red)",
      backgroundColor: "var(--amg-red-soft)",
      color: "var(--amg-red-text)",
    },
    muted: {
      borderColor: "var(--amg-border)",
      backgroundColor: "var(--amg-bg-surface)",
      color: "var(--amg-ink-muted)",
    },
  };

  return (
    <span
      style={{ ...toneStyles[tone], borderRadius: "var(--amg-radius-badge)" }}
      className={`amg-mono inline-flex items-center gap-1 border px-2 py-0.5 text-[11px] font-bold tracking-[0.04em] whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

export interface AmgInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helper?: string;
  error?: string;
}

export function AmgInput({ label, helper, error, id, className = "", ...props }: AmgInputProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;

  return (
    <div className="min-w-0 space-y-1.5">
      {label ? (
        <label htmlFor={inputId} className="amg-mono block text-xs font-bold text-[var(--amg-ink)]">
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={Boolean(error) || undefined}
        style={{
          borderRadius: "var(--amg-radius-ctrl)",
          borderColor: error ? "var(--amg-red)" : "var(--amg-border-strong)",
          backgroundColor: "var(--amg-bg-deep)",
          color: "var(--amg-ink)",
        }}
        className={`amg-mono amg-transition h-10 w-full min-w-0 border-2 px-3 text-xs placeholder:text-[var(--amg-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--amg-accent)] disabled:cursor-not-allowed disabled:opacity-45 ${className}`}
        {...props}
      />
      {error ? (
        <p
          role="alert"
          className="amg-mono flex items-center gap-1.5 text-xs font-semibold text-[var(--amg-red-text)]"
        >
          <AmgIcon icon={AlertTriangle} size="xs" />
          <span>{error}</span>
        </p>
      ) : helper ? (
        <p className="text-xs text-[var(--amg-ink-muted)]">{helper}</p>
      ) : null}
    </div>
  );
}

export function AmgToggle({
  checked,
  onChange,
  label,
  hint,
  disabled = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  hint?: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className="amg-transition flex w-full cursor-pointer items-center justify-between gap-3 border-2 border-[var(--amg-border)] bg-[var(--amg-bg-surface)] px-3 py-2.5 text-left hover:border-[var(--amg-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--amg-accent)] disabled:cursor-not-allowed disabled:opacity-45"
    >
      <div className="min-w-0">
        <div className="amg-mono text-xs font-bold text-[var(--amg-ink)]">{label}</div>
        {hint ? <div className="mt-0.5 text-xs text-[var(--amg-ink-muted)]">{hint}</div> : null}
      </div>
      <span
        aria-hidden="true"
        style={{
          borderColor: checked ? "var(--amg-accent)" : "var(--amg-border-strong)",
          backgroundColor: checked ? "var(--amg-accent-soft)" : "var(--amg-bg-deep)",
        }}
        className="flex h-6 w-12 shrink-0 items-center border-2 p-0.5"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--amg-accent-fill)" : "var(--amg-ink-muted)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
          }}
          className="amg-transition h-4 w-4 border border-[var(--amg-border-strong)]"
        />
      </span>
    </button>
  );
}

export function AmgTabs<T extends string>({
  items,
  value,
  onChange,
  ariaLabel = "Workbench sections",
}: {
  items: ReadonlyArray<{ id: T; label: string; count?: number }>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="inline-flex flex-wrap items-center gap-1 border-2 border-[var(--amg-border-strong)] bg-[var(--amg-bg-surface)] p-1"
    >
      {items.map((item) => {
        const selected = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(item.id)}
            style={
              selected
                ? {
                    backgroundColor: "var(--amg-accent-fill)",
                    color: "var(--amg-on-accent)",
                    borderColor: "var(--amg-border-strong)",
                  }
                : {
                    backgroundColor: "transparent",
                    color: "var(--amg-ink-sub)",
                    borderColor: "transparent",
                  }
            }
            className="amg-mono amg-transition inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 text-xs font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--amg-accent)]"
          >
            <span>{item.label}</span>
            {item.count !== undefined ? <span>[{item.count}]</span> : null}
          </button>
        );
      })}
    </div>
  );
}

export function AmgAccentPicker({
  value,
  onChange,
  locale = "zh",
}: {
  value: AmgAccentId;
  onChange: (next: AmgAccentId) => void;
  locale?: AmgLocale;
}) {
  const isZh = locale === "zh";
  const options: Array<{ id: AmgAccentId; label: string; dotVar: string }> = [
    {
      id: "orange",
      label: isZh ? "工作台橙 (1.3)" : "WB Orange",
      dotVar: "var(--amg-orange-fill)",
    },
    {
      id: "blue",
      label: isZh ? "高反差蓝白" : "Blue / White",
      dotVar: "var(--amg-blue-fill)",
    },
  ];

  return (
    <div
      role="radiogroup"
      aria-label={isZh ? "切换工作台强调色" : "Switch Workbench accent"}
      className="inline-flex flex-wrap items-center gap-1.5"
    >
      {options.map((opt) => {
        const active = value === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt.id)}
            style={{
              borderColor: active ? "var(--amg-chrome-ink)" : "var(--amg-border)",
              backgroundColor: active ? "var(--amg-accent-fill)" : "var(--amg-bg-surface)",
              color: active ? "var(--amg-on-accent)" : "var(--amg-ink-sub)",
            }}
            className="amg-mono amg-transition inline-flex cursor-pointer items-center gap-2 border-2 px-2.5 py-1 text-xs font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--amg-accent)]"
          >
            <span
              style={{
                backgroundColor: opt.dotVar,
                borderColor: active ? "var(--amg-chrome-ink)" : "var(--amg-border-strong)",
              }}
              className="h-3 w-3 shrink-0 border"
              aria-hidden="true"
            />
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/**
 * Top 1985 Amiga Workbench Screen Bar displaying version & free Chip/Fast memory.
 */
export function AmgScreenBar({
  freeMemory = "412,680",
  locale = "zh",
  rightSlot,
}: {
  freeMemory?: string;
  locale?: AmgLocale;
  rightSlot?: React.ReactNode;
}) {
  const isZh = locale === "zh";
  return (
    <div
      style={{
        backgroundColor: "var(--amg-chrome-bg)",
        color: "var(--amg-chrome-ink)",
        borderColor: "var(--amg-border-strong)",
      }}
      className="flex flex-wrap items-center justify-between gap-2 border-b-2 px-4 py-2"
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <AmgDiskMark className="h-5 w-5 shrink-0" />
        <span className="amg-display truncate text-xs font-bold">
          {isZh ? "CopperBench 1.3 · 铜板工作台" : "CopperBench release 1.3"}
        </span>
        <span className="amg-mono hidden text-xs font-semibold sm:inline">
          · {freeMemory} {isZh ? "字节可用内存" : "free memory"}
        </span>
      </div>
      <div className="flex items-center gap-2">
        {rightSlot}
        {/* Screen-level Depth Arrangement Gadget */}
        <span
          aria-hidden="true"
          style={{ borderColor: "var(--amg-chrome-ink)" }}
          className="relative inline-flex h-5 w-6 items-center justify-center border-2"
          title={isZh ? "屏幕叠层切换" : "Screen Depth Gadget"}
        >
          <span
            style={{ backgroundColor: "var(--amg-blue)" }}
            className="absolute top-0.5 left-0.5 h-2 w-2.5 border border-current"
          />
          <span
            style={{ backgroundColor: "var(--amg-chrome-bg)" }}
            className="absolute right-0.5 bottom-0.5 h-2 w-2.5 border border-current"
          />
        </span>
      </div>
    </div>
  );
}

/**
 * Authentic 1985 Intuition Window Frame with Top-Left Close Gadget,
 * Split Horizontal Rails, and Top-Right Overlapping Depth-Arrangement Gadgets.
 */
export function AmgWindow({
  title,
  active = true,
  onToggleDepth,
  onClose,
  statusText,
  children,
  className = "",
}: {
  title: string;
  active?: boolean;
  onToggleDepth?: () => void;
  onClose?: () => void;
  statusText?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const barBg = active ? "var(--amg-chrome-bg)" : "var(--amg-chrome-inactive-bg)";
  const barInk = active ? "var(--amg-chrome-ink)" : "var(--amg-chrome-inactive-ink)";

  return (
    <section className={`amg-window min-w-0 overflow-hidden ${className}`}>
      {/* Intuition Titlebar */}
      <header
        style={{
          backgroundColor: barBg,
          color: barInk,
          borderColor: "var(--amg-border-strong)",
        }}
        className="flex items-center gap-2 border-b-2 px-2 py-1.5"
      >
        {/* Top-Left Close Gadget */}
        <button
          type="button"
          onClick={onClose}
          aria-label={`Close ${title}`}
          style={{ borderColor: barInk }}
          className="amg-transition flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center border-2 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--amg-accent)]"
        >
          <span style={{ backgroundColor: barInk }} className="h-2 w-2" />
        </button>

        {/* Title Plaque */}
        <h2 className="amg-display min-w-0 shrink truncate px-1 text-xs font-bold">{title}</h2>

        {/* Iconic Horizontal Split Rails */}
        <div aria-hidden="true" className="amg-title-rails h-3.5 min-w-[20px] flex-1 opacity-85" />

        {/* Top-Right Dual Overlapping Depth-Arrangement Gadgets (Back & Front) */}
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={onToggleDepth}
            aria-label={`Depth arrange ${title}`}
            title="Depth Gadget (Back / Front)"
            style={{ borderColor: barInk }}
            className="amg-transition relative h-5 w-6 cursor-pointer border-2 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--amg-accent)]"
          >
            <span
              style={{
                backgroundColor: active ? "var(--amg-orange-fill)" : barInk,
                borderColor: barInk,
              }}
              className="absolute top-0.5 left-0.5 h-2 w-2.5 border"
            />
            <span
              style={{ backgroundColor: barBg, borderColor: barInk }}
              className="absolute right-0.5 bottom-0.5 h-2 w-2.5 border"
            />
          </button>
          <button
            type="button"
            onClick={onToggleDepth}
            aria-label={`Bring ${title} forward`}
            title="Bring to Front"
            style={{ borderColor: barInk }}
            className="amg-transition relative h-5 w-6 cursor-pointer border-2 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--amg-accent)]"
          >
            <span
              style={{ backgroundColor: barBg, borderColor: barInk }}
              className="absolute top-0.5 left-0.5 h-2 w-2.5 border"
            />
            <span
              style={{ backgroundColor: barInk }}
              className="absolute right-0.5 bottom-0.5 h-2 w-2.5"
            />
          </button>
        </div>
      </header>

      {/* Window Body */}
      <div className="min-w-0 p-4 sm:p-5">{children}</div>

      {/* Optional Bottom Intuition Status & Sizing Corner */}
      {statusText ? (
        <footer
          style={{
            backgroundColor: "var(--amg-bg-surface)",
            borderColor: "var(--amg-border-strong)",
          }}
          className="amg-mono flex items-center justify-between gap-2 border-t-2 px-3 py-1.5 text-[11px] font-semibold text-[var(--amg-ink-muted)]"
        >
          <span className="min-w-0 truncate">{statusText}</span>
          <span
            aria-hidden="true"
            style={{ borderColor: "var(--amg-border-strong)" }}
            className="relative h-3.5 w-3.5 shrink-0 border-2"
          >
            <span
              style={{ backgroundColor: "var(--amg-border-strong)" }}
              className="absolute right-0 bottom-0 h-1.5 w-1.5"
            />
          </span>
        </footer>
      ) : null}
    </section>
  );
}

/**
 * Two-State 1985 Amiga Workbench Floppy Disk & Drawer Desktop Tile.
 * Unselected = crisp blue/white vector; Selected = vivid Workbench Orange open-state flip.
 */
export function AmgFloppyTile({
  kind,
  label,
  sublabel,
  selected = false,
  onSelect,
}: {
  kind: AmgTileKind;
  label: string;
  sublabel?: string;
  selected?: boolean;
  onSelect?: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      style={{
        backgroundColor: selected ? "var(--amg-orange-fill)" : "var(--amg-bg-surface)",
        color: selected ? "var(--amg-on-orange)" : "var(--amg-ink)",
        borderColor: "var(--amg-border-strong)",
      }}
      className="amg-transition flex w-full min-w-0 cursor-pointer flex-col items-center gap-2 border-2 px-3 py-3 text-center hover:border-[var(--amg-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--amg-accent)]"
    >
      <svg viewBox="0 0 36 32" fill="none" className="h-9 w-10 shrink-0" aria-hidden="true">
        {kind === "floppy" || kind === "ram" ? (
          <>
            <rect
              x="4"
              y="2"
              width="28"
              height="28"
              fill={selected ? "var(--amg-chrome-bg)" : "var(--amg-bg-card)"}
              stroke="currentColor"
              strokeWidth="2"
            />
            <rect
              x="10"
              y="2"
              width="16"
              height="10"
              fill={kind === "ram" ? "var(--amg-cyan-fill)" : "var(--amg-blue)"}
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <rect x="20" y="5" width="3" height="4" fill="var(--amg-chrome-bg)" />
            <rect
              x="8"
              y="16"
              width="20"
              height="11"
              fill={selected ? "var(--amg-orange-fill)" : "var(--amg-bg-deep)"}
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <line x1="11" y1="20" x2="25" y2="20" stroke="currentColor" strokeWidth="1.8" />
            <line x1="11" y1="24" x2="21" y2="24" stroke="currentColor" strokeWidth="1.8" />
          </>
        ) : kind === "drawer" ? (
          <>
            <rect
              x="3"
              y="8"
              width="30"
              height="20"
              fill={selected ? "var(--amg-chrome-bg)" : "var(--amg-bg-card)"}
              stroke="currentColor"
              strokeWidth="2"
            />
            <rect
              x="6"
              y="4"
              width="12"
              height="5"
              fill={selected ? "var(--amg-chrome-bg)" : "var(--amg-bg-surface)"}
              stroke="currentColor"
              strokeWidth="2"
            />
            {selected ? (
              <rect
                x="7"
                y="13"
                width="22"
                height="11"
                fill="var(--amg-orange-fill)"
                stroke="currentColor"
                strokeWidth="1.8"
              />
            ) : null}
            <rect x="13" y="16" width="10" height="4" fill="currentColor" />
          </>
        ) : kind === "shell" ? (
          <>
            <rect
              x="3"
              y="4"
              width="30"
              height="24"
              fill="var(--amg-bg-deep)"
              stroke="currentColor"
              strokeWidth="2"
            />
            <rect
              x="3"
              y="4"
              width="30"
              height="6"
              fill={selected ? "var(--amg-orange-fill)" : "var(--amg-chrome-bg)"}
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M9 16L13 19L9 22"
              stroke="var(--amg-ink)"
              strokeWidth="2"
              strokeLinecap="square"
            />
            <rect x="16" y="19" width="8" height="3" fill="var(--amg-orange-fill)" />
          </>
        ) : (
          <>
            <rect
              x="5"
              y="4"
              width="26"
              height="24"
              fill={selected ? "var(--amg-chrome-bg)" : "var(--amg-bg-card)"}
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle
              cx="18"
              cy="16"
              r="7"
              fill={selected ? "var(--amg-orange-fill)" : "var(--amg-bg-deep)"}
              stroke="currentColor"
              strokeWidth="2"
            />
            <line x1="18" y1="16" x2="18" y2="11" stroke="currentColor" strokeWidth="2" />
            <line x1="18" y1="16" x2="22" y2="18" stroke="currentColor" strokeWidth="2" />
          </>
        )}
      </svg>
      <div className="min-w-0">
        <div className="amg-mono truncate text-xs font-bold">{label}</div>
        {sublabel ? <div className="amg-mono mt-0.5 truncate text-[10px]">{sublabel}</div> : null}
      </div>
    </button>
  );
}

/**
 * Interactive Amiga Workbench 1.3 Primitives Lab (default export).
 */
export default function AmigaWorkbenchPrimitivesLab({ locale = "zh" }: { locale?: AmgLocale }) {
  const isZh = locale === "zh";
  const [accent, setAccent] = React.useState<AmgAccentId>("orange");
  const [windowFront, setWindowFront] = React.useState(true);
  const [selectedTile, setSelectedTile] = React.useState<string>("df0");
  const [tab, setTab] = React.useState<"palette" | "gadgets" | "motion">("palette");
  const [palMode, setPalMode] = React.useState(false);
  const [volumeInput, setVolumeInput] = React.useState("DF0:CopperBench1.3");
  const [inputErr, setInputErr] = React.useState("");
  const [seeking, setSeeking] = React.useState(false);
  const [guruPulse, setGuruPulse] = React.useState(false);

  const SWATCHES = [
    { token: "--amg-bg", label: isZh ? "阿米加桌面蓝 / 浅纸" : "Desktop Blue / Sheet" },
    { token: "--amg-bg-card", label: isZh ? "窗口主面" : "Window Plane" },
    { token: "--amg-bg-deep", label: isZh ? "CLI 深井" : "CLI Recess" },
    { token: "--amg-chrome-bg", label: isZh ? "标题栏反白" : "Titlebar Chrome" },
    { token: "--amg-orange-fill", label: isZh ? "工作台橙主色" : "WB Orange Fill" },
    { token: "--amg-blue", label: isZh ? "1985 经典钴蓝" : "Amiga Blue 1.3" },
  ];

  const triggerSeek = () => {
    if (!volumeInput.trim().includes(":")) {
      setInputErr(
        isZh
          ? "卷名必须包含 AmigaDOS 冒号后缀（例如 DF0:）"
          : "Volume must include AmigaDOS colon (e.g. DF0:)."
      );
      return;
    }
    setInputErr("");
    setSeeking(true);
    window.setTimeout(() => setSeeking(false), 680);
  };

  return (
    <div className={`amg-root ${amgAccentClass(accent)} min-h-full w-full overflow-x-hidden`}>
      <AmgScreenBar
        locale={locale}
        freeMemory="412,680"
        rightSlot={<AmgAccentPicker value={accent} onChange={setAccent} locale={locale} />}
      />

      <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-6 sm:px-8 sm:py-8">
        {/* Header Plaque */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[var(--amg-border-strong)] pb-5">
          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <AmgBadge tone="accent">TN-BRAND-195 · WORKBENCH 1.3</AmgBadge>
              <AmgBadge tone="cyan">640×200 · 4-COLOR</AmgBadge>
              <AmgBadge tone="green">WCAG AA &gt;= 4.69:1</AmgBadge>
            </div>
            <h1 className="amg-display text-2xl font-bold text-[var(--amg-ink)] sm:text-3xl">
              {isZh ? "阿米加工作台 1.3 原语实验室" : "Amiga Workbench 1.3 Primitives Lab"}
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-[var(--amg-ink-sub)]">
              {isZh
                ? "验证 1985 四色工作台双极令牌、带关闭与前后台叠层按钮的 Intuition 窗口、3.5 寸软盘双态抽屉、七态硬边控件与硬件光栅动效。"
                : "Verify 1985 4-color dual-polarity tokens, Intuition depth-gadget windows, 2-state 3.5-inch floppy drawers, 7-state square controls, and stepped raster motion."}
            </p>
          </div>
          <AmgTabs
            value={tab}
            onChange={setTab}
            ariaLabel={isZh ? "原语分类" : "Primitive sections"}
            items={[
              { id: "palette", label: isZh ? "四色令牌" : "4-Color Ledger" },
              { id: "gadgets", label: isZh ? "七态控件" : "7-State Gadgets" },
              { id: "motion", label: isZh ? "光栅与图标" : "Icons & Motion" },
            ]}
          />
        </div>

        {/* Section 1: 4-Color Ledger & Interactive Intuition Depth Window */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <AmgWindow
              title={
                windowFront
                  ? isZh
                    ? "DF0:CopperBench1.3 [前景激活]"
                    : "DF0:CopperBench1.3 [ACTIVE FRONT]"
                  : isZh
                    ? "DF0:CopperBench1.3 [已退至后台]"
                    : "DF0:CopperBench1.3 [DEPTH BACK]"
              }
              active={windowFront}
              onToggleDepth={() => setWindowFront((prev) => !prev)}
              statusText={
                isZh
                  ? "点击右上角叠层按钮切换窗口前后台铬条 · 0px 直角栅格"
                  : "Click top-right overlapping depth gadgets to flip front/back chrome · 0px raster"
              }
            >
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <AmgFloppyTile
                    kind="floppy"
                    label="DF0:WB1.3"
                    sublabel="880 KB"
                    selected={selectedTile === "df0"}
                    onSelect={() => setSelectedTile("df0")}
                  />
                  <AmgFloppyTile
                    kind="ram"
                    label="RAM Disk:"
                    sublabel="100% Free"
                    selected={selectedTile === "ram"}
                    onSelect={() => setSelectedTile("ram")}
                  />
                  <AmgFloppyTile
                    kind="drawer"
                    label="Utilities"
                    sublabel="14 Files"
                    selected={selectedTile === "drawer"}
                    onSelect={() => setSelectedTile("drawer")}
                  />
                  <AmgFloppyTile
                    kind="shell"
                    label="Shell"
                    sublabel="1.DF0:>"
                    selected={selectedTile === "shell"}
                    onSelect={() => setSelectedTile("shell")}
                  />
                </div>

                <div className="amg-recess flex flex-wrap items-center justify-between gap-3 p-3">
                  <div className="amg-mono text-xs text-[var(--amg-ink-sub)]">
                    {isZh ? "当前选中图标：" : "Selected desktop object: "}
                    <strong className="text-[var(--amg-accent-text)]">
                      {selectedTile.toUpperCase()}
                    </strong>
                  </div>
                  <AmgButton
                    size="sm"
                    variant="tray"
                    onClick={() => setWindowFront((prev) => !prev)}
                  >
                    <AmgIcon icon={Layers} size="xs" />
                    {isZh ? "切换窗口前后台叠层" : "Flip Depth Arrangement"}
                  </AmgButton>
                </div>
              </div>
            </AmgWindow>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <AmgWindow
              title={isZh ? "Palette.prefs · 四色色板" : "Palette.prefs · 4-Color Ledger"}
              statusText="AMIGA BLUE · WHITE · BLACK · ORANGE"
            >
              <div className="grid grid-cols-2 gap-2.5">
                {SWATCHES.map((sw) => (
                  <div key={sw.token} className="amg-tray flex items-center gap-2.5 p-2.5">
                    <span
                      style={{
                        backgroundColor: `var(${sw.token})`,
                        borderColor: "var(--amg-border-strong)",
                      }}
                      className="h-8 w-8 shrink-0 border-2"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <div className="amg-mono truncate text-[11px] font-bold text-[var(--amg-ink)]">
                        {sw.token}
                      </div>
                      <div className="truncate text-[11px] text-[var(--amg-ink-muted)]">
                        {sw.label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                <AmgBadge tone="orange">Orange AA</AmgBadge>
                <AmgBadge tone="blue">Amiga Blue</AmgBadge>
                <AmgBadge tone="cyan">Chip RAM</AmgBadge>
                <AmgBadge tone="green">Disk Ready</AmgBadge>
                <AmgBadge tone="red">Guru Fault</AmgBadge>
              </div>
            </AmgWindow>
          </div>
        </div>

        {/* Section 2: 7-State Controls & Hardware Motion Lab */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <AmgWindow
              title={isZh ? "Intuition 七态控件矩阵" : "Intuition 7-State Control Matrix"}
              statusText={
                isZh
                  ? "支持键盘焦点、禁用、磁盘寻道加载与告警校验"
                  : "Keyboard focus, disabled, disk-seek loading & inline error"
              }
            >
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <AmgButton variant="accent" loading={seeking} onClick={triggerSeek}>
                    <AmgIcon icon={Play} size="xs" />
                    {isZh ? "校验挂载卷" : "Verify Mount"}
                  </AmgButton>
                  <AmgButton variant="blue">
                    <AmgIcon icon={Disc} size="xs" />
                    {isZh ? "格式化 DF0:" : "Format DF0:"}
                  </AmgButton>
                  <AmgButton variant="tray">
                    <AmgIcon icon={FolderOpen} size="xs" />
                    {isZh ? "新建抽屉" : "New Drawer"}
                  </AmgButton>
                  <AmgButton variant="danger" onClick={() => setGuruPulse((prev) => !prev)}>
                    <AmgIcon icon={AlertTriangle} size="xs" />
                    {guruPulse
                      ? isZh
                        ? "复位 Guru 警报"
                        : "Clear Guru Alert"
                      : isZh
                        ? "模拟 Guru 闪烁"
                        : "Simulate Guru"}
                  </AmgButton>
                  <AmgButton variant="outline" disabled>
                    {isZh ? "写保护禁用" : "Write Protected"}
                  </AmgButton>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <AmgInput
                    label={
                      isZh ? "目标软盘卷名（须含冒号）" : "Target Floppy Volume (colon required)"
                    }
                    value={volumeInput}
                    onChange={(e) => setVolumeInput(e.target.value)}
                    error={inputErr}
                    helper={
                      isZh
                        ? "清空冒号再点「校验挂载卷」可测试红框无障碍报错"
                        : "Remove the colon and click Verify Mount to test alert validation"
                    }
                  />
                  <div className="flex flex-col justify-end gap-2">
                    <AmgToggle
                      checked={palMode}
                      onChange={setPalMode}
                      label={palMode ? "PAL 50Hz (640×256)" : "NTSC 60Hz (640×200)"}
                      hint={
                        isZh
                          ? "60ms 硬边阶跃开关，零弹性回弹"
                          : "60ms crisp raster switch with zero bounce"
                      }
                    />
                  </div>
                </div>

                {guruPulse ? (
                  <div role="alert" className="amg-guru-flash amg-recess border-2 p-3 text-center">
                    <div className="amg-mono text-xs font-bold text-[var(--amg-red-text)]">
                      Software Failure. Press left mouse button to continue.
                    </div>
                    <div className="amg-mono mt-1 text-xs text-[var(--amg-ink)]">
                      Guru Meditation #00000004.0000AAC0
                    </div>
                  </div>
                ) : null}
              </div>
            </AmgWindow>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <AmgWindow
              title={isZh ? "2.0px 图标栅格与阶跃动效" : "2.0px Icon Grid & Raster Motion"}
              statusText="steps(2, end) · 60ms / 120ms / 520ms"
            >
              <div className="space-y-4">
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { icon: Disc, name: "DF0:" },
                    { icon: HardDrive, name: "RAM:" },
                    { icon: FolderOpen, name: "Drawer" },
                    { icon: Terminal, name: "Shell" },
                    { icon: Sliders, name: "Prefs" },
                    { icon: Cpu, name: "Copper" },
                    { icon: Clock, name: "Clock" },
                    { icon: Check, name: "Verify" },
                  ].map((item) => (
                    <div
                      key={item.name}
                      className="amg-tray flex flex-col items-center gap-1.5 p-2.5 text-[var(--amg-ink)]"
                    >
                      <AmgIcon icon={item.icon} size="md" />
                      <span className="amg-mono text-[10px] font-bold text-[var(--amg-ink-muted)]">
                        {item.name}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="amg-recess space-y-2 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <AmgLoader
                      size="sm"
                      label={isZh ? "软盘磁头阶跃寻道 (840ms)" : "Floppy seek step (840ms)"}
                    />
                    <AmgButton
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setVolumeInput("DF0:CopperBench1.3");
                        setInputErr("");
                        setGuruPulse(false);
                      }}
                    >
                      <AmgIcon icon={RotateCcw} size="xs" />
                      {isZh ? "重置" : "Reset"}
                    </AmgButton>
                  </div>
                  <div className="amg-mono flex items-center gap-1.5 text-xs text-[var(--amg-ink)]">
                    <span className="text-[var(--amg-accent-text)]">1.DF0:&gt;</span>
                    <span>list s/startup-sequence</span>
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: "var(--amg-accent-fill)" }}
                      className="amg-caret-step inline-block h-3.5 w-2"
                    />
                  </div>
                </div>
              </div>
            </AmgWindow>
          </div>
        </div>
      </div>
    </div>
  );
}
