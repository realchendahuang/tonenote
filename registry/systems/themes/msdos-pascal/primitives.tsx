import {
  AlertTriangle,
  Bug,
  Check,
  Cpu,
  FileCode,
  Flame,
  Folder,
  HardDrive,
  HelpCircle,
  Play,
  Save,
  Settings,
  Sparkles,
  Terminal,
} from "lucide-react";
import * as React from "react";

export type DosLocale = "zh" | "en";
export type DosIconSize = "xs" | "sm" | "md" | "lg";

const DOS_ICON_SPEC: Record<DosIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 2.0 },
  sm: { px: 16, stroke: 2.0 },
  md: { px: 18, stroke: 2.0 },
  lg: { px: 22, stroke: 1.8 },
};

/**
 * Clean-room double-line [TB] character-cell monogram for TurboBox 5.5.
 */
export function DosLogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="28" height="28" stroke="currentColor" strokeWidth="2" />
      <rect x="6" y="6" width="20" height="20" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 12H16M12.5 12V21" stroke="var(--dos-yellow-ink)" strokeWidth="2" />
      <path
        d="M18.5 12H22.2C23.1 12 23.6 12.6 23.6 13.5C23.6 14.3 23.1 15.8 22.1 16.1C23.3 16.4 23.9 17.2 23.9 18.4C23.9 19.6 23.1 20.5 22 20.5H18.5V12Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <line x1="18.5" y1="16.2" x2="22.4" y2="16.2" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

/**
 * Calibrated 2.0px character-grid icon wrapper over lucide-react.
 */
export function DosIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: DosIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = DOS_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export interface DosMenuItem {
  id: string;
  hotkey: string;
  label: string;
}

/**
 * Authentic #b8b8b8 DOS top menu bar with #aa0000 red accelerator letters.
 */
export function DosMenuBar({
  items,
  activeId,
  onSelect,
  rightSlot,
}: {
  items: DosMenuItem[];
  activeId?: string;
  onSelect?: (id: string) => void;
  rightSlot?: React.ReactNode;
}) {
  return (
    <header
      style={{
        backgroundColor: "var(--dos-bg-menubar)",
        color: "var(--dos-ink-on-menubar)",
        borderColor: "var(--dos-border-dark)",
      }}
      className="dos-mono flex w-full flex-wrap items-center justify-between gap-2 border-b-2 px-3 py-1.5 text-xs font-bold"
    >
      <nav aria-label="DOS Menu" className="flex min-w-0 flex-wrap items-center gap-1">
        {items.map((item) => {
          const isActive = item.id === activeId;
          const idx = item.label.toLowerCase().indexOf(item.hotkey.toLowerCase());
          const before = idx > 0 ? item.label.slice(0, idx) : "";
          const keyChar = idx >= 0 ? item.label.slice(idx, idx + 1) : item.hotkey;
          const after = idx >= 0 ? item.label.slice(idx + 1) : item.label;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect?.(item.id)}
              style={{
                backgroundColor: isActive ? "var(--dos-bg-menubar-active)" : "transparent",
                color: isActive ? "var(--dos-on-menubar-active)" : "var(--dos-ink-on-menubar)",
              }}
              className="cursor-pointer px-2 py-0.5 text-left transition-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--dos-border-dark)]"
            >
              {before}
              <span
                style={{
                  color: isActive ? "var(--dos-yellow)" : "var(--dos-hotkey)",
                }}
              >
                {keyChar}
              </span>
              {after}
            </button>
          );
        })}
      </nav>
      {rightSlot ? <div className="shrink-0 text-[11px]">{rightSlot}</div> : null}
    </header>
  );
}

export interface DosFunctionKey {
  id: string;
  keyCode: string;
  label: string;
}

/**
 * Classic bottom DOS F1-F10 function-key bar.
 */
export function DosFunctionKeyBar({
  keys,
  activeId,
  onTrigger,
  rightStatus,
}: {
  keys: DosFunctionKey[];
  activeId?: string;
  onTrigger?: (id: string) => void;
  rightStatus?: string;
}) {
  return (
    <footer
      style={{
        backgroundColor: "var(--dos-bg-menubar)",
        color: "var(--dos-ink-on-menubar)",
        borderColor: "var(--dos-border-dark)",
      }}
      className="dos-mono flex w-full flex-wrap items-center justify-between gap-2 border-t-2 px-3 py-1.5 text-xs font-bold"
    >
      <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
        {keys.map((fk) => {
          const isActive = fk.id === activeId;
          return (
            <button
              key={fk.id}
              type="button"
              onClick={() => onTrigger?.(fk.id)}
              style={{
                backgroundColor: isActive ? "var(--dos-bg-menubar-active)" : "transparent",
                color: isActive ? "var(--dos-on-menubar-active)" : "var(--dos-ink-on-menubar)",
              }}
              className="inline-flex cursor-pointer items-center gap-1 px-1 py-0.5 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--dos-border-dark)]"
            >
              <span style={{ color: isActive ? "var(--dos-yellow)" : "var(--dos-hotkey)" }}>
                {fk.keyCode}
              </span>
              <span>{fk.label}</span>
            </button>
          );
        })}
      </div>
      {rightStatus ? (
        <span
          style={{ color: "var(--dos-ink-on-menubar-muted)" }}
          className="shrink-0 text-[11px] tracking-[0.06em]"
        >
          {rightStatus}
        </span>
      ) : null}
    </footer>
  );
}

/**
 * Double-line DOS Window Frame (Cobalt workspace, Cyan dialog overlay, or Red alert).
 */
export function DosWindow({
  title,
  variant = "workspace",
  windowIndex,
  statusRight,
  onClose,
  shadow = true,
  className = "",
  children,
}: {
  title: string;
  variant?: "workspace" | "dialog" | "alert";
  windowIndex?: number;
  statusRight?: string;
  onClose?: () => void;
  shadow?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const isDialog = variant === "dialog";
  const isAlert = variant === "alert";

  const bgColor = isAlert
    ? "var(--dos-error-bg)"
    : isDialog
      ? "var(--dos-bg-dialog)"
      : "var(--dos-bg-surface)";
  const fgColor = isAlert
    ? "var(--dos-on-error)"
    : isDialog
      ? "var(--dos-ink-on-dialog)"
      : "var(--dos-ink)";
  const borderColor = isAlert
    ? "var(--dos-on-error)"
    : isDialog
      ? "var(--dos-border-dark)"
      : "var(--dos-border)";
  const titleColor = isAlert
    ? "var(--dos-yellow)"
    : isDialog
      ? "var(--dos-ink-on-dialog)"
      : "var(--dos-yellow-ink)";

  return (
    <section
      style={{
        backgroundColor: bgColor,
        color: fgColor,
        borderColor,
        boxShadow: shadow ? "var(--dos-shadow-cell)" : "none",
      }}
      className={`dos-frame-double relative min-w-0 ${className}`}
    >
      {/* Window Title Header Strip */}
      <div
        style={{ borderColor }}
        className="dos-mono flex flex-wrap items-center justify-between gap-2 border-b px-3 py-1.5 text-xs font-bold"
      >
        <div className="flex min-w-0 items-center gap-2">
          {onClose ? (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close window"
              className="cursor-pointer px-1 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-[var(--dos-yellow)]"
            >
              [■]
            </button>
          ) : (
            <span aria-hidden="true">[■]</span>
          )}
          <span style={{ color: titleColor }} className="truncate tracking-[0.06em] uppercase">
            {title}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-2 text-[11px]">
          {statusRight ? <span>{statusRight}</span> : null}
          {windowIndex !== undefined ? <span>[{windowIndex}]</span> : null}
        </div>
      </div>
      <div className="min-w-0 p-4">{children}</div>
    </section>
  );
}

/**
 * Character-cell ASCII loading indicator honoring prefers-reduced-motion.
 */
export function DosLoader({
  label,
  onDialog = false,
  className = "",
}: {
  label?: string;
  onDialog?: boolean;
  className?: string;
}) {
  return (
    <span
      role="status"
      aria-live="polite"
      style={{
        color: onDialog ? "var(--dos-ink-on-dialog)" : "var(--dos-yellow-ink)",
      }}
      className={`dos-mono inline-flex items-center gap-2 text-xs font-bold ${className}`}
    >
      <span
        style={{
          borderColor: onDialog ? "var(--dos-border-dark)" : "var(--dos-border)",
          backgroundColor: onDialog ? "var(--dos-bg-dialog-muted)" : "var(--dos-bg-deep)",
        }}
        className="inline-block h-3 w-12 overflow-hidden border"
        aria-hidden="true"
      >
        <span className="dos-compile-sweep block h-full w-full" />
      </span>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

export interface DosButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "default" | "danger" | "dialog";
  size?: "sm" | "md";
  loading?: boolean;
  hotkey?: string;
}

/**
 * Classic DOS command button with hard 4px 4px 0 drop shadow and 7-state boundaries.
 */
export function DosButton({
  variant = "default",
  size = "md",
  loading = false,
  disabled = false,
  hotkey,
  className = "",
  children,
  type = "button",
  ...props
}: DosButtonProps) {
  const isDisabled = disabled || loading;

  const palette =
    variant === "primary"
      ? {
          bg: "var(--dos-green-fill)",
          fg: "var(--dos-on-green)",
          border: "var(--dos-border-dark)",
        }
      : variant === "danger"
        ? {
            bg: "var(--dos-error-bg)",
            fg: "var(--dos-on-error)",
            border: "var(--dos-border-dark)",
          }
        : variant === "dialog"
          ? {
              bg: "var(--dos-bg-menubar)",
              fg: "var(--dos-ink-on-menubar)",
              border: "var(--dos-border-dark)",
            }
          : {
              bg: "var(--dos-bg-deep)",
              fg: "var(--dos-ink)",
              border: "var(--dos-border)",
            };

  const pad = size === "sm" ? "px-2.5 py-1 text-xs" : "px-3.5 py-1.5 text-xs";

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        backgroundColor: palette.bg,
        color: palette.fg,
        borderColor: palette.border,
      }}
      className={`dos-mono dos-shadow-btn dos-btn-press inline-flex cursor-pointer items-center justify-center gap-2 border-2 font-bold tracking-[0.04em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dos-yellow)] disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none ${pad} ${className}`}
      {...props}
    >
      {loading ? <DosLoader onDialog={variant === "dialog" || variant === "primary"} /> : null}
      {hotkey ? (
        <span style={{ color: variant === "danger" ? "var(--dos-yellow)" : "var(--dos-hotkey)" }}>
          {hotkey}
        </span>
      ) : null}
      <span>{children}</span>
    </button>
  );
}

export interface DosInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  onDialog?: boolean;
}

/**
 * Sunken DOS character-cell input field with accessible aria-invalid and role="alert".
 */
export function DosInput({
  id,
  label,
  error,
  hint,
  onDialog = false,
  className = "",
  ...props
}: DosInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0">
      {label ? (
        <label
          htmlFor={inputId}
          style={{
            color: onDialog ? "var(--dos-ink-on-dialog)" : "var(--dos-ink-secondary)",
          }}
          className="dos-mono mb-1 block text-xs font-bold tracking-[0.04em]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        style={{
          backgroundColor: "var(--dos-bg-input)",
          color: "var(--dos-ink)",
          borderColor: error
            ? "var(--dos-error-bg)"
            : onDialog
              ? "var(--dos-border-dark)"
              : "var(--dos-border)",
        }}
        className={`dos-mono w-full min-w-0 border-2 px-2.5 py-1.5 text-xs placeholder:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dos-yellow)] disabled:cursor-not-allowed disabled:opacity-45 ${className}`}
        {...props}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          style={{
            backgroundColor: "var(--dos-error-bg)",
            color: "var(--dos-on-error)",
          }}
          className="dos-mono mt-1.5 inline-flex w-full items-center gap-1.5 px-2 py-1 text-[11px] font-bold"
        >
          <DosIcon icon={AlertTriangle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p
          id={hintId}
          style={{
            color: onDialog ? "var(--dos-ink-on-dialog-muted)" : "var(--dos-ink-muted)",
          }}
          className="dos-mono mt-1 text-[11px]"
        >
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Authentic ASCII [X] / [ ] Checkbox control.
 */
export function DosCheckbox({
  checked,
  onChange,
  label,
  description,
  onDialog = false,
  disabled = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
  onDialog?: boolean;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      style={{
        color: onDialog ? "var(--dos-ink-on-dialog)" : "var(--dos-ink)",
      }}
      className="dos-mono flex w-full min-w-0 cursor-pointer items-start gap-2.5 text-left text-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dos-yellow)] disabled:cursor-not-allowed disabled:opacity-45"
    >
      <span
        style={{
          color: checked
            ? onDialog
              ? "var(--dos-hotkey)"
              : "var(--dos-yellow-ink)"
            : onDialog
              ? "var(--dos-ink-on-dialog-muted)"
              : "var(--dos-ink-muted)",
        }}
        className="shrink-0 font-bold"
        aria-hidden="true"
      >
        {checked ? "[X]" : "[ ]"}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-bold">{label}</span>
        {description ? (
          <span
            style={{
              color: onDialog ? "var(--dos-ink-on-dialog-muted)" : "var(--dos-ink-muted)",
            }}
            className="mt-0.5 block text-[11px]"
          >
            {description}
          </span>
        ) : null}
      </span>
    </button>
  );
}

export interface DosRadioOption {
  value: string;
  label: string;
  detail?: string;
}

/**
 * Authentic ASCII (•) / ( ) Radio group control.
 */
export function DosRadioGroup({
  name,
  value,
  onChange,
  options,
  onDialog = false,
}: {
  name: string;
  value: string;
  onChange: (val: string) => void;
  options: DosRadioOption[];
  onDialog?: boolean;
}) {
  return (
    <div role="radiogroup" aria-label={name} className="space-y-2">
      {options.map((opt) => {
        const selected = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(opt.value)}
            style={{
              color: onDialog ? "var(--dos-ink-on-dialog)" : "var(--dos-ink)",
            }}
            className="dos-mono flex w-full min-w-0 cursor-pointer items-start gap-2.5 text-left text-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dos-yellow)]"
          >
            <span
              style={{
                color: selected
                  ? onDialog
                    ? "var(--dos-hotkey)"
                    : "var(--dos-yellow-ink)"
                  : onDialog
                    ? "var(--dos-ink-on-dialog-muted)"
                    : "var(--dos-ink-muted)",
              }}
              className="shrink-0 font-bold"
              aria-hidden="true"
            >
              {selected ? "(•)" : "( )"}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-bold">{opt.label}</span>
              {opt.detail ? (
                <span
                  style={{
                    color: onDialog ? "var(--dos-ink-on-dialog-muted)" : "var(--dos-ink-muted)",
                  }}
                  className="block text-[11px]"
                >
                  {opt.detail}
                </span>
              ) : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/**
 * Blocky VGA status tag.
 */
export function DosBadge({
  children,
  tone = "info",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "info" | "yellow" | "green" | "danger" | "dialog";
  className?: string;
}) {
  const style =
    tone === "yellow"
      ? {
          backgroundColor: "var(--dos-bg-deep)",
          color: "var(--dos-yellow-ink)",
          borderColor: "var(--dos-border)",
        }
      : tone === "green"
        ? {
            backgroundColor: "var(--dos-green-fill)",
            color: "var(--dos-on-green)",
            borderColor: "var(--dos-border-dark)",
          }
        : tone === "danger"
          ? {
              backgroundColor: "var(--dos-error-bg)",
              color: "var(--dos-on-error)",
              borderColor: "var(--dos-border-dark)",
            }
          : tone === "dialog"
            ? {
                backgroundColor: "var(--dos-bg-dialog)",
                color: "var(--dos-ink-on-dialog)",
                borderColor: "var(--dos-border-dark)",
              }
            : {
                backgroundColor: "var(--dos-bg-deep)",
                color: "var(--dos-cyan)",
                borderColor: "var(--dos-border-cyan)",
              };

  return (
    <span
      style={style}
      className={`dos-mono inline-flex items-center gap-1 border px-1.5 py-0.5 text-[11px] font-bold tracking-[0.04em] ${className}`}
    >
      {children}
    </span>
  );
}

export interface DosTabItem {
  id: string;
  label: string;
  badge?: string;
}

/**
 * Sharp 0px buffer/pane tab switcher.
 */
export function DosTabs({
  items,
  activeId,
  onChange,
  onDialog = false,
}: {
  items: DosTabItem[];
  activeId: string;
  onChange: (id: string) => void;
  onDialog?: boolean;
}) {
  return (
    <div
      role="tablist"
      style={{
        borderColor: onDialog ? "var(--dos-border-dark)" : "var(--dos-border)",
      }}
      className="dos-mono flex flex-wrap gap-1 border-b-2 pb-1.5"
    >
      {items.map((tab) => {
        const active = tab.id === activeId;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            style={{
              backgroundColor: active
                ? "var(--dos-bg-selection)"
                : onDialog
                  ? "var(--dos-bg-dialog-muted)"
                  : "var(--dos-bg-deep)",
              color: active
                ? "var(--dos-on-selection)"
                : onDialog
                  ? "var(--dos-ink-on-dialog)"
                  : "var(--dos-ink-secondary)",
              borderColor: onDialog ? "var(--dos-border-dark)" : "var(--dos-border)",
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 text-xs font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dos-yellow)]"
          >
            <span>{tab.label}</span>
            {tab.badge ? <span className="opacity-80">({tab.badge})</span> : null}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Character-cell ASCII progress meter (▓▓▓▓▓▓░░░░).
 */
export function DosProgressBar({
  value,
  label,
  onDialog = false,
}: {
  value: number;
  label?: string;
  onDialog?: boolean;
}) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  const totalBlocks = 16;
  const filledBlocks = Math.round((clamped / 100) * totalBlocks);

  return (
    <div className="dos-mono min-w-0 space-y-1 text-xs">
      {label ? (
        <div
          style={{
            color: onDialog ? "var(--dos-ink-on-dialog)" : "var(--dos-ink-secondary)",
          }}
          className="flex items-center justify-between gap-2 font-bold"
        >
          <span className="truncate">{label}</span>
          <span>{clamped}%</span>
        </div>
      ) : null}
      <div
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        style={{
          borderColor: onDialog ? "var(--dos-border-dark)" : "var(--dos-border)",
          backgroundColor: onDialog ? "var(--dos-bg-dialog-muted)" : "var(--dos-bg-deep)",
          color: onDialog ? "var(--dos-ink-on-dialog)" : "var(--dos-yellow-ink)",
        }}
        className="overflow-hidden border px-2 py-0.5 text-xs tracking-[0.12em]"
      >
        {"▓".repeat(filledBlocks)}
        <span className="opacity-40">{"░".repeat(totalBlocks - filledBlocks)}</span>
      </div>
    </div>
  );
}

/**
 * Interactive Bilingual Primitives Lab for MS-DOS Turbo TUI (TurboBox 5.5).
 */
export function MsdosPascalPrimitivesDemo({ locale = "zh" }: { locale?: DosLocale }) {
  const isZh = locale === "zh";
  const [activeMenu, setActiveMenu] = React.useState("compile");
  const [activeTab, setActiveTab] = React.useState("units");
  const [demoLoading, setDemoLoading] = React.useState(false);
  const [checkRange, setCheckRange] = React.useState(true);
  const [checkStack, setCheckStack] = React.useState(false);
  const [memModel, setMemModel] = React.useState("640k");
  const [serialInput, setSerialInput] = React.useState("TB55-BAD");
  const [compileProgress, setCompileProgress] = React.useState(68);
  const [statusBanner, setStatusBanner] = React.useState(
    isZh
      ? "就绪：按 F9 触发编译演示，或在表单中测试错误态与加载态。"
      : "READY: Trigger F9 compile demo or test 7-state boundaries below."
  );

  React.useEffect(() => {
    setStatusBanner(
      isZh
        ? "就绪：按 F9 触发编译演示，或在表单中测试错误态与加载态。"
        : "READY: Trigger F9 compile demo or test 7-state boundaries below."
    );
  }, [isZh]);

  const serialError =
    serialInput.trim().length > 0 && !/^TB55-[A-Z0-9]{4}-[A-Z0-9]{4}$/i.test(serialInput.trim())
      ? isZh
        ? "无效卷标格式：需匹配 TB55-XXXX-XXXX（例如 TB55-1992-8086）。"
        : "Invalid volume key: expected TB55-XXXX-XXXX (e.g. TB55-1992-8086)."
      : undefined;

  const triggerCompile = () => {
    setDemoLoading(true);
    setCompileProgress(35);
    setStatusBanner(
      isZh ? "正在链接 TURBOBOX.TPU（640K 常规内存）..." : "LINKING TURBOBOX.TPU IN 640K RAM..."
    );
    window.setTimeout(() => {
      setDemoLoading(false);
      setCompileProgress(100);
      setStatusBanner(
        isZh
          ? "编译成功：0 错误 · 4,820 字节代码段 · 耗时 0.14 秒。"
          : "COMPILE SUCCESS: 0 ERRORS · 4,820 BYTES CODE · 0.14 SEC."
      );
    }, 900);
  };

  return (
    <div className="dos-root flex min-h-full w-full flex-col overflow-x-hidden">
      <DosMenuBar
        activeId={activeMenu}
        onSelect={(id) => {
          setActiveMenu(id);
          setStatusBanner(
            isZh
              ? `已切换顶栏指令：${id.toUpperCase()}`
              : `MENU COMMAND SELECTED: ${id.toUpperCase()}`
          );
        }}
        items={[
          { id: "file", hotkey: "F", label: isZh ? "File 文件" : "File" },
          { id: "edit", hotkey: "E", label: isZh ? "Edit 编辑" : "Edit" },
          { id: "run", hotkey: "R", label: isZh ? "Run 运行" : "Run" },
          { id: "compile", hotkey: "C", label: isZh ? "Compile 编译" : "Compile" },
          { id: "help", hotkey: "H", label: isZh ? "Help 帮助" : "Help" },
        ]}
        rightSlot={<span>TURBOBOX 5.5 · 612K FREE</span>}
      />

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6">
        {/* Identity Header */}
        <DosWindow
          title={isZh ? "蓝屏编译器 5.5 · TUI 原语实验室" : "TURBOBOX 5.5 · TUI PRIMITIVES LAB"}
          windowIndex={1}
          statusRight="80x25 VGA"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <DosLogoMark className="h-9 w-9 shrink-0" />
              <div className="min-w-0">
                <h1 className="dos-mono text-base font-bold tracking-[0.04em] sm:text-lg">
                  {isZh ? "MS-DOS 钴蓝双线原语系统" : "MS-DOS Turbo TUI Primitive Matrix"}
                </h1>
                <p className="dos-mono mt-1 text-xs text-[var(--dos-ink-muted)]">
                  {statusBanner}
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: "var(--dos-yellow-ink)" }}
                    className="dos-cursor-blink ml-1.5 inline-block h-3 w-2 align-middle"
                  />
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <DosBadge tone="yellow">border-style: double</DosBadge>
              <DosBadge tone="info">8px 8px 0</DosBadge>
              <DosBadge tone="green">0px RADIUS</DosBadge>
            </div>
          </div>
        </DosWindow>

        {/* Two-Column Matrix: Cobalt Workspace Controls + Cyan Dialog Overlay */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <DosWindow
            title={isZh ? "七态命令按钮与缓冲标签" : "7-STATE BUTTONS & BUFFER TABS"}
            windowIndex={2}
          >
            <div className="space-y-5">
              <DosTabs
                activeId={activeTab}
                onChange={setActiveTab}
                items={[
                  { id: "units", label: isZh ? "单元 UNITS" : "UNITS", badge: "4" },
                  { id: "memory", label: isZh ? "内存 HEAP" : "HEAP", badge: "612K" },
                  { id: "symbols", label: isZh ? "符号 SYM" : "SYMBOLS", badge: "28" },
                ]}
              />

              <div className="flex flex-wrap items-center gap-3">
                <DosButton
                  variant="primary"
                  hotkey="F9"
                  loading={demoLoading}
                  onClick={triggerCompile}
                >
                  {isZh ? "编译运行" : "Compile & Run"}
                </DosButton>
                <DosButton
                  variant="default"
                  onClick={() => setCompileProgress((prev) => (prev >= 100 ? 25 : prev + 25))}
                >
                  {isZh ? "步进进度" : "Step Bar"}
                </DosButton>
                <DosButton variant="danger" hotkey="ESC">
                  {isZh ? "中止链接" : "Abort Link"}
                </DosButton>
                <DosButton variant="default" disabled>
                  {isZh ? "写保护" : "Write-Locked"}
                </DosButton>
              </div>

              <DosProgressBar
                value={compileProgress}
                label={isZh ? "代码段链接进度 (MAIN.PAS)" : "CODE SEGMENT LINK (MAIN.PAS)"}
              />

              <div className="grid grid-cols-1 gap-4 pt-1 sm:grid-cols-2">
                <div className="min-w-0 space-y-2.5">
                  <DosCheckbox
                    checked={checkRange}
                    onChange={setCheckRange}
                    label={isZh ? "数组越界检查 {$R+}" : "Range Checking {$R+}"}
                    description={isZh ? "生成运行时边界指令" : "Emit runtime bounds traps"}
                  />
                  <DosCheckbox
                    checked={checkStack}
                    onChange={setCheckStack}
                    label={isZh ? "堆栈溢出保护 {$S+}" : "Stack Overflow {$S+}"}
                    description={isZh ? "16KB 过程调用栈警戒" : "16KB procedure stack guard"}
                  />
                </div>
                <div className="min-w-0">
                  <DosRadioGroup
                    name="Memory Model"
                    value={memModel}
                    onChange={setMemModel}
                    options={[
                      {
                        value: "640k",
                        label: isZh ? "640K 实模式" : "640K Real Mode",
                        detail: "8086 / DOS 5.0",
                      },
                      {
                        value: "xms",
                        label: isZh ? "XMS 保护扩展" : "XMS Protected",
                        detail: "80286 / HIMEM.SYS",
                      },
                    ]}
                  />
                </div>
              </div>
            </div>
          </DosWindow>

          {/* Cyan Modal Dialog Overlay Showcase */}
          <DosWindow
            title={isZh ? "青色模态校验对话框 (#00AAAA)" : "CYAN MODAL DIALOG (#00AAAA)"}
            variant="dialog"
            windowIndex={3}
            statusRight="ALT+F3"
          >
            <div className="space-y-4">
              <p className="dos-mono text-xs leading-relaxed text-[var(--dos-ink-on-dialog)]">
                {isZh
                  ? '所有对话框浮层均位于 #00aaaa 青色面板之上，搭配纯黑文本与 8px 硬投影。下方输入字段演示实时错误告警（aria-invalid + role="alert"）与只读禁用态。'
                  : 'Modal overlays lift onto solid #00aaaa cyan with pure black text and hard 8px cell shadows. Inspect live error validation (aria-invalid + role="alert") and disabled inputs below.'}
              </p>

              <DosInput
                onDialog
                label={
                  isZh
                    ? "软盘授权密钥 (尝试修正为 TB55-1992-8086)"
                    : "FLOPPY LICENSE KEY (FIX TO TB55-1992-8086)"
                }
                value={serialInput}
                onChange={(e) => setSerialInput(e.target.value)}
                error={serialError}
                hint={isZh ? "格式校验通过！" : "Checksum format valid."}
              />

              <DosInput
                onDialog
                label={isZh ? "只读驱动器路径 (禁用态)" : "READ-ONLY DRIVE PATH (DISABLED)"}
                value="A:\TURBOBOX\DISK1.VOL"
                disabled
                readOnly
              />

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <DosLoader onDialog label={isZh ? "正在扫描磁道 00/40" : "SCANNING TRACK 00/40"} />
                <div className="flex flex-wrap gap-2">
                  <DosButton
                    variant="primary"
                    size="sm"
                    onClick={() => setSerialInput("TB55-1992-8086")}
                  >
                    {isZh ? "填入有效密钥" : "Fill Valid Key"}
                  </DosButton>
                  <DosButton variant="dialog" size="sm" onClick={() => setSerialInput("TB55-BAD")}>
                    {isZh ? "触发校验告警" : "Trigger Alert"}
                  </DosButton>
                </div>
              </div>
            </div>
          </DosWindow>
        </div>

        {/* 2.0px Icon Scale + Stepped Motion & Do/Don't Redlines */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <DosWindow title={isZh ? "2.0px 字符栅格图标" : "2.0PX GRID ICONS"} windowIndex={4}>
            <div className="grid grid-cols-4 gap-2">
              {[
                { icon: Terminal, label: "TTY" },
                { icon: FileCode, label: ".PAS" },
                { icon: Folder, label: "DIR" },
                { icon: HardDrive, label: "C:\\" },
                { icon: Cpu, label: "8086" },
                { icon: Play, label: "F9" },
                { icon: Bug, label: "DBG" },
                { icon: Save, label: "F2" },
              ].map((entry) => (
                <div
                  key={entry.label}
                  style={{
                    borderColor: "var(--dos-rule)",
                    backgroundColor: "var(--dos-bg-deep)",
                  }}
                  className="flex flex-col items-center justify-center gap-1.5 border p-2.5 text-center"
                >
                  <DosIcon icon={entry.icon} size="md" className="text-[var(--dos-yellow-ink)]" />
                  <span className="dos-mono text-[10px] font-bold">{entry.label}</span>
                </div>
              ))}
            </div>
          </DosWindow>

          <DosWindow title={isZh ? "蓝屏准则 · DO" : "TUI CRAFT · DO"} windowIndex={5}>
            <div className="space-y-2 text-xs leading-relaxed text-[var(--dos-ink-secondary)]">
              <div className="dos-mono inline-flex items-center gap-1.5 font-bold text-[var(--dos-green)]">
                <DosIcon icon={Sparkles} size="xs" />
                <span>{isZh ? "严格字符格秩序" : "STRICT CHARACTER GRID"}</span>
              </div>
              <p>
                {isZh
                  ? "使用双线边框、8px 硬黑投影、红字热键菜单与底部功能键条；浅色模式切至 IBM 针式连续折叠打印纸（#f2f4f0 配钴蓝墨水），确保两套主题均满足 WCAG AA。"
                  : "Enforce border-style: double frames, hard 8px cell shadows, red accelerator menus, and F1–F10 key strips while grounding Light Mode in IBM dot-matrix fanfold paper."}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                <DosBadge tone="green">
                  <DosIcon icon={Check} size="xs" />
                  <span>{isZh ? "零圆角 0px" : "0px Corners"}</span>
                </DosBadge>
                <DosBadge tone="info">
                  <DosIcon icon={Settings} size="xs" />
                  <span>steps(2)</span>
                </DosBadge>
              </div>
            </div>
          </DosWindow>

          <DosWindow title={isZh ? "严禁失格 · DON'T" : "BANNED SLOP · DON'T"} windowIndex={6}>
            <div className="space-y-2 text-xs leading-relaxed text-[var(--dos-ink-secondary)]">
              <div className="dos-mono inline-flex items-center gap-1.5 font-bold text-[var(--dos-error)]">
                <DosIcon icon={Flame} size="xs" />
                <span>{isZh ? "禁用现代圆角与虚影" : "NO MODERN GLASS OR SPRINGS"}</span>
              </div>
              <p>
                {isZh
                  ? "禁止使用 rounded-xl 圆角卡片、毛玻璃模糊、渐变按钮或弹性弹簧动画；禁止在浅色打印纸上直接放低对比亮黄文字（须通过 --dos-yellow-ink 语义变量映射）。"
                  : "Never render rounded cards, glassmorphism blurs, soft radial shadows, elastic springs, or raw #ffff55 yellow copy directly on light fanfold paper."}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                <DosBadge tone="danger">
                  <DosIcon icon={HelpCircle} size="xs" />
                  <span>{isZh ? "拒绝伪终端装饰" : "No Fake Blur"}</span>
                </DosBadge>
              </div>
            </div>
          </DosWindow>
        </div>
      </div>

      <DosFunctionKeyBar
        keys={[
          { id: "f1", keyCode: "F1", label: isZh ? "Help 帮助" : "Help" },
          { id: "f2", keyCode: "F2", label: isZh ? "Save 保存" : "Save" },
          { id: "f9", keyCode: "F9", label: isZh ? "Run 编译运行" : "Run" },
          { id: "f10", keyCode: "F10", label: isZh ? "Menu 菜单" : "Menu" },
        ]}
        onTrigger={(id) => {
          if (id === "f9") {
            triggerCompile();
          } else {
            setStatusBanner(
              isZh
                ? `功能键 ${id.toUpperCase()} 已响应（原语演示模式）。`
                : `FUNCTION KEY ${id.toUpperCase()} TRIGGERED IN LAB.`
            );
          }
        }}
        rightStatus="INS · LINE 14 COL 08"
      />
    </div>
  );
}

export default MsdosPascalPrimitivesDemo;
