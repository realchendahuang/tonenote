import {
  AlertCircle,
  Box,
  Check,
  ChevronRight,
  Code2,
  CornerDownLeft,
  Disc,
  FileText,
  Folder,
  Layers,
  Mail,
  PenTool,
  RotateCcw,
  Sliders,
  Terminal,
  Trash2,
} from "lucide-react";
import * as React from "react";

export type NxtLocale = "zh" | "en";
export type NxtModeId = "mono" | "dimension";
export type NxtIconSize = "xs" | "sm" | "md" | "lg";

export function nxtModeClass(mode: NxtModeId): string {
  return `nxt-mode-${mode}`;
}

/**
 * Clean-room isometric black-cube workstation emblem using strictly --nxt-* tokens.
 */
export function NxtCubeMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect
        x="1"
        y="1"
        width="34"
        height="34"
        fill="var(--nxt-bg-surface)"
        stroke="var(--nxt-border-strong)"
        strokeWidth="1.5"
      />
      <polygon
        points="18,6 29,12 29,24 18,30 7,24 7,12"
        fill="var(--nxt-titlebar-bg)"
        stroke="var(--nxt-border-strong)"
        strokeWidth="1.2"
      />
      <polygon points="18,6 29,12 18,18 7,12" fill="var(--nxt-gray-mid)" />
      <line x1="18" y1="18" x2="18" y2="30" stroke="var(--nxt-titlebar-ink)" strokeWidth="1.2" />
      <rect x="21" y="19" width="4" height="4" fill="var(--nxt-accent-fill)" />
    </svg>
  );
}

const NXT_ICON_SPEC: Record<NxtIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.85 },
  sm: { px: 16, stroke: 1.75 },
  md: { px: 18, stroke: 1.75 },
  lg: { px: 24, stroke: 1.65 },
};

export function NxtIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: NxtIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = NXT_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function NxtLoader({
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
      className={`nxt-mono inline-flex items-center gap-2 text-xs font-semibold text-[var(--nxt-ink)] ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`nxt-disc-spin shrink-0 ${dim}`}
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeOpacity="0.28"
          strokeWidth="2.2"
        />
        <path d="M12 3a9 9 0 0 1 9 9" stroke="currentColor" strokeWidth="2.4" />
        <circle cx="12" cy="12" r="2.2" fill="currentColor" />
      </svg>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

export interface NxtButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "bevel" | "primary" | "sunken" | "danger";
  size?: "sm" | "md";
  showReturn?: boolean;
  loading?: boolean;
}

export function NxtButton({
  variant = "bevel",
  size = "md",
  showReturn = false,
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: NxtButtonProps) {
  const sizeClass = size === "sm" ? "h-8 px-3 text-xs" : "h-10 px-4 text-xs";

  const variantClass: Record<NonNullable<NxtButtonProps["variant"]>, string> = {
    bevel:
      "nxt-bevel-raised text-[var(--nxt-ink)] hover:bg-[var(--nxt-bg-card)] active:translate-y-[1px]",
    primary:
      "border border-[var(--nxt-border-strong)] bg-[var(--nxt-accent-fill)] text-[var(--nxt-on-accent)] hover:opacity-92 active:translate-y-[1px]",
    sunken: "nxt-bevel-sunken text-[var(--nxt-ink)] hover:bg-[var(--nxt-bg-active)]",
    danger:
      "border border-[var(--nxt-border-strong)] bg-[var(--nxt-crimson-fill)] text-[var(--nxt-on-crimson)] hover:opacity-92 active:translate-y-[1px]",
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{ borderRadius: "var(--nxt-radius-ctrl)" }}
      className={[
        "nxt-transition inline-flex cursor-pointer select-none items-center justify-center gap-2 font-semibold whitespace-nowrap",
        variantClass[variant],
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nxt-accent)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <NxtLoader size="xs" className="text-current" /> : null}
      <span>{children}</span>
      {showReturn && !loading ? (
        <NxtIcon icon={CornerDownLeft} size="xs" className="opacity-85" />
      ) : null}
    </button>
  );
}

export function NxtBadge({
  children,
  tone = "accent",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "accent" | "mono" | "cobalt" | "emerald" | "crimson" | "muted";
  className?: string;
}) {
  const toneStyles: Record<typeof tone, React.CSSProperties> = {
    accent: {
      borderColor: "var(--nxt-accent)",
      backgroundColor: "var(--nxt-accent-soft)",
      color: "var(--nxt-accent-text)",
    },
    mono: {
      borderColor: "var(--nxt-border-strong)",
      backgroundColor: "var(--nxt-mono-soft)",
      color: "var(--nxt-mono-text)",
    },
    cobalt: {
      borderColor: "var(--nxt-cobalt)",
      backgroundColor: "var(--nxt-cobalt-soft)",
      color: "var(--nxt-cobalt-text)",
    },
    emerald: {
      borderColor: "var(--nxt-emerald)",
      backgroundColor: "var(--nxt-emerald-soft)",
      color: "var(--nxt-emerald-text)",
    },
    crimson: {
      borderColor: "var(--nxt-crimson)",
      backgroundColor: "var(--nxt-crimson-soft)",
      color: "var(--nxt-crimson-text)",
    },
    muted: {
      borderColor: "var(--nxt-border)",
      backgroundColor: "var(--nxt-bg-deep)",
      color: "var(--nxt-ink-muted)",
    },
  };

  return (
    <span
      style={toneStyles[tone]}
      className={`nxt-mono inline-flex items-center gap-1 border px-2 py-0.5 text-[11px] font-semibold tracking-[0.03em] whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

export interface NxtInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helper?: string;
  error?: string;
}

export function NxtInput({ label, helper, error, id, className = "", ...props }: NxtInputProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;

  return (
    <div className="min-w-0 space-y-1.5">
      {label ? (
        <label htmlFor={inputId} className="block text-xs font-semibold text-[var(--nxt-ink)]">
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={Boolean(error) || undefined}
        style={{
          borderColor: error ? "var(--nxt-crimson)" : undefined,
          backgroundColor: "var(--nxt-bg-card)",
          color: "var(--nxt-ink)",
        }}
        className={`nxt-mono nxt-bevel-sunken nxt-transition h-10 w-full min-w-0 px-3 text-xs placeholder:text-[var(--nxt-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nxt-accent)] disabled:cursor-not-allowed disabled:opacity-45 ${className}`}
        {...props}
      />
      {error ? (
        <p
          role="alert"
          className="flex items-center gap-1.5 text-xs font-semibold text-[var(--nxt-crimson-text)]"
        >
          <NxtIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : helper ? (
        <p className="text-xs text-[var(--nxt-ink-muted)]">{helper}</p>
      ) : null}
    </div>
  );
}

export function NxtToggle({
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
      className="nxt-bevel-raised nxt-transition flex w-full cursor-pointer items-center justify-between gap-3 px-3 py-2.5 text-left hover:bg-[var(--nxt-bg-card)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nxt-accent)] disabled:cursor-not-allowed disabled:opacity-45"
    >
      <div className="min-w-0">
        <div className="text-xs font-semibold text-[var(--nxt-ink)]">{label}</div>
        {hint ? <div className="mt-0.5 text-xs text-[var(--nxt-ink-muted)]">{hint}</div> : null}
      </div>
      <span
        aria-hidden="true"
        style={{
          backgroundColor: checked ? "var(--nxt-accent-fill)" : "var(--nxt-bg-card)",
          color: checked ? "var(--nxt-on-accent)" : "var(--nxt-ink-muted)",
        }}
        className="nxt-bevel-sunken flex h-5 w-5 shrink-0 items-center justify-center"
      >
        {checked ? <NxtIcon icon={Check} size="xs" /> : null}
      </span>
    </button>
  );
}

export function NxtTabs<T extends string>({
  items,
  value,
  onChange,
  ariaLabel = "Workstation tabs",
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
      className="inline-flex flex-wrap items-center gap-1 border border-[var(--nxt-border-strong)] bg-[var(--nxt-bg-deep)] p-1"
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
                    backgroundColor: "var(--nxt-accent-fill)",
                    color: "var(--nxt-on-accent)",
                  }
                : {
                    backgroundColor: "var(--nxt-bg-surface)",
                    color: "var(--nxt-ink)",
                  }
            }
            className={`nxt-transition inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nxt-accent)] ${
              selected ? "border border-[var(--nxt-border-strong)]" : "nxt-bevel-raised"
            }`}
          >
            <span>{item.label}</span>
            {item.count !== undefined ? (
              <span className="nxt-mono text-[11px]">({item.count})</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

export function NxtModePicker({
  value,
  onChange,
  locale = "zh",
}: {
  value: NxtModeId;
  onChange: (next: NxtModeId) => void;
  locale?: NxtLocale;
}) {
  const isZh = locale === "zh";
  return (
    <div
      role="radiogroup"
      aria-label={isZh ? "显示色阶模式" : "Display grayscale mode"}
      className="inline-flex flex-wrap items-center gap-1.5"
    >
      {[
        { id: "mono" as const, label: isZh ? "2-Bit 四阶灰" : "2-Bit 4-Shade" },
        { id: "dimension" as const, label: isZh ? "NeXTdimension 钴蓝" : "NeXTdimension Cobalt" },
      ].map((opt) => {
        const active = value === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt.id)}
            style={{
              backgroundColor: active ? "var(--nxt-accent-fill)" : "var(--nxt-bg-surface)",
              color: active ? "var(--nxt-on-accent)" : "var(--nxt-ink)",
            }}
            className={`nxt-mono nxt-transition cursor-pointer px-2.5 py-1 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nxt-accent)] ${
              active ? "border border-[var(--nxt-border-strong)]" : "nxt-bevel-raised"
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Iconic 1989 NeXTSTEP Window Frame with Pure Black Active Titlebar (or Mid-Gray Inactive),
 * Square Miniaturize & Close Buttons, and Chiseled Bottom Resize Bar.
 */
export function NxtWindow({
  title,
  active = true,
  onToggleActive,
  statusText,
  children,
  className = "",
}: {
  title: string;
  active?: boolean;
  onToggleActive?: () => void;
  statusText?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const barBg = active ? "var(--nxt-titlebar-bg)" : "var(--nxt-titlebar-inactive-bg)";
  const barInk = active ? "var(--nxt-titlebar-ink)" : "var(--nxt-titlebar-inactive-ink)";

  return (
    <section className={`nxt-window min-w-0 overflow-hidden ${className}`}>
      <header
        style={{
          backgroundColor: barBg,
          color: barInk,
          borderColor: "var(--nxt-border-strong)",
        }}
        className="flex items-center justify-between gap-2 border-b px-2 py-1.5"
      >
        {/* Left Square Miniaturize Button */}
        <button
          type="button"
          onClick={onToggleActive}
          aria-label={`Toggle active state for ${title}`}
          title="Miniaturize / Focus"
          style={{ borderColor: barInk }}
          className="nxt-transition flex h-4 w-4 shrink-0 cursor-pointer items-start justify-center border pt-0.5 text-[8px] leading-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--nxt-accent)]"
        >
          <span style={{ backgroundColor: barInk }} className="block h-1 w-2.5" />
        </button>

        {/* Centered NeXTSTEP Title */}
        <h2 className="min-w-0 flex-1 truncate text-center text-xs font-bold tracking-[0.01em]">
          {title}
        </h2>

        {/* Right Square Close Button */}
        <button
          type="button"
          onClick={onToggleActive}
          aria-label={`Close ${title}`}
          title="Close Window"
          style={{ borderColor: barInk }}
          className="nxt-transition flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center border font-mono text-[10px] leading-none font-bold focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--nxt-accent)]"
        >
          ×
        </button>
      </header>

      <div className="min-w-0 p-4 sm:p-5">{children}</div>

      {/* Classic NeXTSTEP Segmented Bottom Resize Bar */}
      <footer
        style={{
          backgroundColor: "var(--nxt-bg-deep)",
          borderColor: "var(--nxt-border-strong)",
        }}
        className="flex items-center justify-between border-t text-[11px]"
      >
        <span
          aria-hidden="true"
          style={{ borderColor: "var(--nxt-border)" }}
          className="h-5 w-6 shrink-0 border-r"
        />
        <span className="nxt-mono min-w-0 flex-1 truncate px-3 text-center text-[11px] font-medium text-[var(--nxt-ink-muted)]">
          {statusText ?? "Display PostScript · 92 DPI"}
        </span>
        <span
          aria-hidden="true"
          style={{ borderColor: "var(--nxt-border)" }}
          className="h-5 w-6 shrink-0 border-l"
        />
      </footer>
    </section>
  );
}

export interface NxtMenuRow {
  id: string;
  label: string;
  shortcut?: string;
  hasSubmenu?: boolean;
  subItems?: string[];
}

/**
 * Iconic 1989 NeXTSTEP Stacked Floating Vertical Titlebar Menu.
 */
export function NxtFloatingMenu({
  title,
  rows,
  activeId,
  onSelect,
}: {
  title: string;
  rows: NxtMenuRow[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  const activeRow = rows.find((r) => r.id === activeId);

  return (
    <div className="min-w-0 space-y-2">
      <nav aria-label={title} className="nxt-window w-full overflow-hidden">
        <div
          style={{
            backgroundColor: "var(--nxt-titlebar-bg)",
            color: "var(--nxt-titlebar-ink)",
          }}
          className="px-3 py-1.5 text-xs font-bold tracking-[0.02em]"
        >
          {title}
        </div>
        <div className="divide-y divide-[var(--nxt-border)]">
          {rows.map((row) => {
            const selected = row.id === activeId;
            return (
              <button
                key={row.id}
                type="button"
                onClick={() => onSelect(row.id)}
                style={{
                  backgroundColor: selected ? "var(--nxt-bg-card)" : "var(--nxt-bg-surface)",
                  color: "var(--nxt-ink)",
                }}
                className="nxt-transition flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-2 text-left text-xs font-semibold hover:bg-[var(--nxt-bg-card)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--nxt-accent)]"
              >
                <span className="truncate">{row.label}</span>
                <span className="flex shrink-0 items-center gap-1.5 text-[11px] text-[var(--nxt-ink-muted)]">
                  {row.shortcut ? <span className="nxt-mono">{row.shortcut}</span> : null}
                  {row.hasSubmenu ? <NxtIcon icon={ChevronRight} size="xs" /> : null}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Torn-Off Floating Submenu Preview */}
      {activeRow?.subItems && activeRow.subItems.length > 0 ? (
        <div className="nxt-menu-slide nxt-window overflow-hidden">
          <div
            style={{
              backgroundColor: "var(--nxt-titlebar-inactive-bg)",
              color: "var(--nxt-titlebar-inactive-ink)",
            }}
            className="px-3 py-1 text-[11px] font-bold"
          >
            {activeRow.label}
          </div>
          <ul className="divide-y divide-[var(--nxt-border-faint)] bg-[var(--nxt-bg-surface)]">
            {activeRow.subItems.map((sub) => (
              <li
                key={sub}
                className="nxt-mono px-3 py-1.5 text-[11px] font-medium text-[var(--nxt-ink-sub)]"
              >
                {sub}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

/**
 * Authentic 64x64 Square Chiseled Docked App Tile.
 */
export function NxtDockTile({
  icon,
  label,
  active = false,
  running = true,
  onSelect,
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  label: string;
  active?: boolean;
  running?: boolean;
  onSelect?: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onSelect}
      style={{
        backgroundColor: active ? "var(--nxt-bg-card)" : "var(--nxt-bg-surface)",
        color: "var(--nxt-ink)",
      }}
      className="nxt-dock-tile nxt-transition relative flex shrink-0 cursor-pointer flex-col items-center justify-center gap-1 p-1.5 hover:bg-[var(--nxt-bg-card)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nxt-accent)]"
    >
      <NxtIcon
        icon={icon}
        size="lg"
        className={active ? "text-[var(--nxt-accent-text)]" : "text-[var(--nxt-ink)]"}
      />
      <span className="nxt-mono max-w-[56px] truncate text-[9px] font-bold">{label}</span>
      {running ? (
        <span aria-hidden="true" className="absolute bottom-1 left-1.5 flex gap-0.5">
          <span style={{ backgroundColor: "var(--nxt-ink)" }} className="h-0.5 w-0.5" />
          <span style={{ backgroundColor: "var(--nxt-ink)" }} className="h-0.5 w-0.5" />
          <span style={{ backgroundColor: "var(--nxt-ink)" }} className="h-0.5 w-0.5" />
        </span>
      ) : null}
    </button>
  );
}

/**
 * Interactive NeXTSTEP Cube UI Primitives Lab (default export).
 */
export default function NextStepPrimitivesLab({ locale = "zh" }: { locale?: NxtLocale }) {
  const isZh = locale === "zh";
  const [mode, setMode] = React.useState<NxtModeId>("mono");
  const [windowFocused, setWindowFocused] = React.useState(true);
  const [menuId, setMenuId] = React.useState("file");
  const [dockId, setDockId] = React.useState("workspace");
  const [tab, setTab] = React.useState<"shades" | "controls" | "dock">("shades");
  const [leftScroll, setLeftScroll] = React.useState(true);
  const [hostInput, setHostInput] = React.useState("cube-04.monolith.local");
  const [hostErr, setHostErr] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const SHADES = [
    { token: "--nxt-bg-card", label: isZh ? "纯白纸面 / 暗面" : "Pure White / Card" },
    { token: "--nxt-bg", label: isZh ? "轻铝建筑灰 / 黑曜石" : "Light Gray / Cube" },
    { token: "--nxt-gray-mid", label: isZh ? "中灰斜角阴影" : "Mid-Tone Gray" },
    { token: "--nxt-titlebar-bg", label: isZh ? "纯黑激活标题栏" : "Black Titlebar" },
    { token: "--nxt-bg-surface", label: isZh ? "凿刻凸面按钮底" : "Raised Bevel Face" },
    { token: "--nxt-cobalt-fill", label: isZh ? "PostScript 钴蓝" : "PostScript Cobalt" },
  ];

  const MENU_ROWS: NxtMenuRow[] = [
    {
      id: "info",
      label: "Info",
      hasSubmenu: true,
      subItems: ["Info Panel...", "Preferences...", "Help..."],
    },
    {
      id: "file",
      label: "File",
      hasSubmenu: true,
      subItems: ["Open (⌘o)", "New Folder (⌘n)", "Destroy (⌘d)"],
    },
    {
      id: "windows",
      label: "Windows",
      hasSubmenu: true,
      subItems: ["Miniaturize (⌘m)", "Close (⌘w)"],
    },
    { id: "quit", label: "Quit", shortcut: "⌘q" },
  ];

  const handleTestPing = () => {
    if (!hostInput.trim().includes(".")) {
      setHostErr(
        isZh
          ? "请输入包含域名后缀的 NetInfo 主机地址。"
          : "Enter a qualified NetInfo hostname containing a dot."
      );
      return;
    }
    setHostErr("");
    setLoading(true);
    window.setTimeout(() => setLoading(false), 620);
  };

  return (
    <div className={`nxt-root ${nxtModeClass(mode)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-6 sm:px-8 sm:py-8">
        {/* Workstation Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--nxt-border-strong)] pb-5">
          <div className="flex min-w-0 items-start gap-3">
            <NxtCubeMark className="h-11 w-11 shrink-0" />
            <div className="min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <NxtBadge tone="mono">TN-THEME-096 · NEXTSTEP 1989</NxtBadge>
                <NxtBadge tone="cobalt">DISPLAY POSTSCRIPT</NxtBadge>
                <NxtBadge tone="emerald">WCAG AA &gt;= 4.57:1</NxtBadge>
              </div>
              <h1 className="text-2xl font-bold tracking-[-0.02em] text-[var(--nxt-ink)] sm:text-3xl">
                {isZh ? "NeXTSTEP 凿刻建筑原语实验室" : "NeXTSTEP Chiseled Primitives Lab"}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <NxtModePicker value={mode} onChange={setMode} locale={locale} />
            <NxtTabs
              value={tab}
              onChange={setTab}
              ariaLabel={isZh ? "原语分类" : "Primitives tabs"}
              items={[
                { id: "shades", label: isZh ? "四阶灰板" : "4-Shade Gray" },
                { id: "controls", label: isZh ? "七态斜角" : "7-State Bevels" },
                { id: "dock", label: isZh ? "64×64 瓷砖" : "64×64 Dock" },
              ]}
            />
          </div>
        </div>

        {/* Row 1: Floating Vertical Menu + Chiseled Window + 64x64 Dock Tiles */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-3">
            <NxtFloatingMenu
              title="MonolithStep"
              rows={MENU_ROWS}
              activeId={menuId}
              onSelect={setMenuId}
            />
          </div>

          <div className="min-w-0 lg:col-span-6">
            <NxtWindow
              title={
                windowFocused
                  ? isZh
                    ? "四阶建筑灰与标题栏状态 [激活]"
                    : "4-Shade Architectural Gray [KEY WINDOW]"
                  : isZh
                    ? "非激活中灰标题栏 [失焦]"
                    : "Inactive Mid-Gray Titlebar [UNFOCUSED]"
              }
              active={windowFocused}
              onToggleActive={() => setWindowFocused((prev) => !prev)}
              statusText={
                isZh
                  ? "点击左上角最小化方钮切换纯黑 / #8A8A8A 非激活标题栏"
                  : "Click top-left square button to flip #000000 Key vs #8A8A8A Inactive titlebar"
              }
            >
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-2.5">
                  {SHADES.map((sw) => (
                    <div
                      key={sw.token}
                      className="nxt-bevel-sunken flex items-center gap-2.5 p-2.5"
                    >
                      <span
                        style={{
                          backgroundColor: `var(${sw.token})`,
                          borderColor: "var(--nxt-border-strong)",
                        }}
                        className="h-8 w-8 shrink-0 border"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <div className="nxt-mono truncate text-[11px] font-bold text-[var(--nxt-ink)]">
                          {sw.token}
                        </div>
                        <div className="truncate text-[11px] text-[var(--nxt-ink-muted)]">
                          {sw.label}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <NxtButton
                    variant="bevel"
                    size="sm"
                    onClick={() => setWindowFocused((prev) => !prev)}
                  >
                    <NxtIcon icon={Layers} size="xs" />
                    {isZh ? "切换激活 / 非激活标题栏" : "Flip Key / Inactive Chrome"}
                  </NxtButton>
                  <div className="flex flex-wrap gap-1.5">
                    <NxtBadge tone="mono">Mono</NxtBadge>
                    <NxtBadge tone="cobalt">Cobalt</NxtBadge>
                    <NxtBadge tone="emerald">Mach OK</NxtBadge>
                    <NxtBadge tone="crimson">Alert</NxtBadge>
                  </div>
                </div>
              </div>
            </NxtWindow>
          </div>

          <div className="min-w-0 lg:col-span-3">
            <NxtWindow
              title={isZh ? "64×64 停靠栏" : "64×64 App Dock"}
              statusText={`ACTIVE: ${dockId.toUpperCase()}`}
            >
              <div className="flex flex-wrap justify-center gap-2.5">
                <NxtDockTile
                  icon={Box}
                  label="Workspace"
                  active={dockId === "workspace"}
                  onSelect={() => setDockId("workspace")}
                />
                <NxtDockTile
                  icon={Terminal}
                  label="Terminal"
                  active={dockId === "terminal"}
                  onSelect={() => setDockId("terminal")}
                />
                <NxtDockTile
                  icon={PenTool}
                  label="IB.app"
                  active={dockId === "ib"}
                  onSelect={() => setDockId("ib")}
                />
                <NxtDockTile
                  icon={Mail}
                  label="Mail"
                  active={dockId === "mail"}
                  onSelect={() => setDockId("mail")}
                />
                <NxtDockTile
                  icon={Sliders}
                  label="Prefs"
                  active={dockId === "prefs"}
                  onSelect={() => setDockId("prefs")}
                />
                <NxtDockTile
                  icon={Trash2}
                  label="Recycler"
                  running={false}
                  active={dockId === "recycler"}
                  onSelect={() => setDockId("recycler")}
                />
              </div>
            </NxtWindow>
          </div>
        </div>

        {/* Row 2: 7-State Chiseled Controls & 1.75px Icons */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <NxtWindow
              title={isZh ? "凿刻 3D 斜角按钮与七态表单" : "Chiseled 3D Bevel & 7-State Controls"}
              statusText="2px light/dark chamfer · Return (↵) default glyph"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2.5">
                  <NxtButton variant="bevel" showReturn loading={loading} onClick={handleTestPing}>
                    {isZh ? "确认连接" : "Connect Host"}
                  </NxtButton>
                  <NxtButton variant="primary" showReturn>
                    {isZh ? "保存 NIB" : "Save NIB"}
                  </NxtButton>
                  <NxtButton variant="sunken">{isZh ? "内陷按下态" : "Sunken Active"}</NxtButton>
                  <NxtButton variant="danger">{isZh ? "销毁进程" : "Kill Task"}</NxtButton>
                  <NxtButton variant="bevel" disabled>
                    {isZh ? "禁用按钮" : "Disabled"}
                  </NxtButton>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <NxtInput
                    label={isZh ? "NetInfo 主机域" : "NetInfo Host Domain"}
                    value={hostInput}
                    onChange={(e) => setHostInput(e.target.value)}
                    error={hostErr}
                    helper={
                      isZh
                        ? "删除点号并点「确认连接」可触发无障碍告警"
                        : "Remove dots and click Connect Host to test alert state"
                    }
                  />
                  <div className="flex flex-col justify-end">
                    <NxtToggle
                      checked={leftScroll}
                      onChange={setLeftScroll}
                      label={isZh ? "NeXT 左侧滚动条布局" : "Left-Hand Scrollbars"}
                      hint={isZh ? "75ms 机械斜角开关" : "75ms machined bevel switch"}
                    />
                  </div>
                </div>
              </div>
            </NxtWindow>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <NxtWindow
              title={isZh ? "1.75px 制图图标与光盘加载" : "1.75px Icons & Magneto-Optical Loader"}
              statusText="Machined curve · prefers-reduced-motion aware"
            >
              <div className="space-y-4">
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { icon: Box, name: "Cube" },
                    { icon: Folder, name: "Browser" },
                    { icon: FileText, name: "PostScript" },
                    { icon: Code2, name: "Obj-C" },
                    { icon: Terminal, name: "Shell" },
                    { icon: Disc, name: "256MB MO" },
                    { icon: PenTool, name: "IB Palette" },
                    { icon: Sliders, name: "Prefs" },
                  ].map((item) => (
                    <div
                      key={item.name}
                      className="nxt-bevel-raised flex flex-col items-center gap-1.5 p-2.5 text-[var(--nxt-ink)]"
                    >
                      <NxtIcon icon={item.icon} size="md" />
                      <span className="nxt-mono text-[10px] font-semibold text-[var(--nxt-ink-muted)]">
                        {item.name}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="nxt-bevel-sunken flex flex-wrap items-center justify-between gap-2 p-3">
                  <NxtLoader
                    size="sm"
                    label={isZh ? "256MB 磁光盘读取中..." : "Reading 256MB MO disc..."}
                  />
                  <NxtButton
                    size="sm"
                    variant="bevel"
                    onClick={() => {
                      setHostInput("cube-04.monolith.local");
                      setHostErr("");
                    }}
                  >
                    <NxtIcon icon={RotateCcw} size="xs" />
                    {isZh ? "复位" : "Reset"}
                  </NxtButton>
                </div>
              </div>
            </NxtWindow>
          </div>
        </div>
      </div>
    </div>
  );
}
