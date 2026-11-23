import { AlertCircle, Clock, Play, RotateCcw, Sparkles, Terminal } from "lucide-react";
import * as React from "react";

export type ChmLocale = "zh" | "en";
export type ChmBorderStyle = "rounded" | "thick" | "normal";
export type ChmTone = "orchid" | "violet" | "mint" | "peach" | "coral";

/**
 * Clean-room rounded Lipgloss monogram (╭V╮) for VelvetCLI Studio.
 */
export function ChmBadgeMark({ className = "" }: { className?: string }) {
  return (
    <span
      style={{
        backgroundColor: "var(--chm-orchid)",
        color: "var(--chm-on-orchid)",
      }}
      className={`inline-flex items-center rounded-[4px] px-1.5 py-0.5 text-xs font-bold leading-none ${className}`}
      aria-hidden="true"
    >
      ╭V╮
    </span>
  );
}

export type ChmIconSize = "xs" | "sm" | "md" | "lg";

const CHM_ICON_SPEC: Record<ChmIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.85 },
  sm: { px: 16, stroke: 1.75 },
  md: { px: 18, stroke: 1.75 },
  lg: { px: 20, stroke: 1.6 },
};

export function ChmIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: ChmIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = CHM_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

const BRAILLE_FRAMES = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];

/**
 * Bubbletea Animated Braille Spinner (honors prefers-reduced-motion).
 */
export function ChmSpinner({
  active = true,
  label,
  className = "",
}: {
  active?: boolean;
  label?: string;
  className?: string;
}) {
  const [frame, setFrame] = React.useState(0);

  React.useEffect(() => {
    if (!active) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const id = window.setInterval(() => {
      setFrame((f) => (f + 1) % BRAILLE_FRAMES.length);
    }, 90);
    return () => window.clearInterval(id);
  }, [active]);

  return (
    <span
      role="status"
      aria-live="polite"
      className={`inline-flex items-center gap-1.5 text-xs font-bold text-[var(--chm-orchid-text)] ${className}`}
    >
      <span aria-hidden="true">{active ? BRAILLE_FRAMES[frame] : "•"}</span>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

/**
 * Lipgloss Rounded / Thick / Normal Unicode Box Frame (╭──╮ / ┏━━┓ / ┌──┐).
 */
export function ChmBox({
  title,
  badge,
  borderStyle = "rounded",
  elevated = false,
  children,
  className = "",
}: {
  title?: string;
  badge?: React.ReactNode;
  borderStyle?: ChmBorderStyle;
  elevated?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const glyphs =
    borderStyle === "thick"
      ? { tl: "┏━", tr: "━┓", bl: "┗", br: "┛", h: "━", bw: "2.5px", radius: "2px" }
      : borderStyle === "normal"
        ? { tl: "┌─", tr: "─┐", bl: "└", br: "┘", h: "─", bw: "1.5px", radius: "0px" }
        : { tl: "╭─", tr: "─╮", bl: "╰", br: "╯", h: "─", bw: "1.5px", radius: "8px" };

  return (
    <div
      style={{
        backgroundColor: elevated ? "var(--chm-bg-elevated)" : "var(--chm-bg-surface)",
        borderColor: "var(--chm-border)",
        borderWidth: glyphs.bw,
        borderRadius: glyphs.radius,
      }}
      className={`chm-panel-in min-w-0 border ${className}`}
    >
      {title || badge ? (
        <div
          style={{
            borderColor: "var(--chm-border-subtle)",
            backgroundColor: "var(--chm-bg-chrome)",
          }}
          className="flex flex-wrap items-center justify-between gap-2 border-b px-3.5 py-2 text-xs"
        >
          <div className="flex min-w-0 items-center gap-1.5 font-bold text-[var(--chm-orchid-text)]">
            <span className="shrink-0 text-[var(--chm-violet-text)]">{glyphs.tl}</span>
            <span className="truncate">{title}</span>
            <span className="shrink-0 text-[var(--chm-violet-text)]">{glyphs.tr}</span>
          </div>
          {badge ? <div className="shrink-0">{badge}</div> : null}
        </div>
      ) : null}

      <div className="min-w-0 p-4 sm:p-5">{children}</div>
    </div>
  );
}

/**
 * Glamorous CLI Command Button (Orchid solid / Lipgloss outline).
 */
export interface ChmButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "orchid" | "outline" | "ghost";
  size?: "sm" | "md";
  loading?: boolean;
}

export function ChmButton({
  variant = "outline",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: ChmButtonProps) {
  const sizeCls = size === "sm" ? "h-8 px-3 text-xs" : "h-9 px-4 text-xs sm:text-[13px]";
  const variantCls =
    variant === "orchid"
      ? "chm-btn-orchid font-bold"
      : variant === "ghost"
        ? "rounded-[4px] border border-transparent bg-transparent text-[var(--chm-ink-secondary)] hover:bg-[var(--chm-violet-soft)] hover:text-[var(--chm-violet-text)]"
        : "chm-btn font-semibold";

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={[
        "inline-flex cursor-pointer select-none items-center justify-center gap-1.5 whitespace-nowrap",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--chm-focus)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        variantCls,
        sizeCls,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <ChmSpinner active /> : null}
      {children}
    </button>
  );
}

/**
 * Huh-Style Prompt Input with Accessible Coral Alert Boundary.
 */
export interface ChmInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export function ChmInput({ id, label, error, hint, className = "", ...props }: ChmInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0">
      {label ? (
        <label
          htmlFor={inputId}
          className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[var(--chm-violet-text)]"
        >
          <span aria-hidden="true" className="text-[var(--chm-orchid-text)]">
            ┃
          </span>
          <span>{label}</span>
        </label>
      ) : null}
      <div className="relative">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2 left-2.5 text-xs font-bold text-[var(--chm-orchid-text)]"
        >
          &gt;
        </span>
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : hint ? hintId : undefined}
          style={{
            borderColor: error ? "var(--chm-coral)" : "var(--chm-border-subtle)",
            backgroundColor: "var(--chm-bg-sunken)",
            color: "var(--chm-ink)",
          }}
          className={[
            "h-9 w-full rounded-[4px] border-[1.5px] pr-3 pl-7 text-xs sm:text-sm",
            "placeholder:text-[var(--chm-ink-muted)]",
            "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--chm-focus)]",
            "disabled:cursor-not-allowed disabled:opacity-45",
            className,
          ].join(" ")}
          {...props}
        />
      </div>
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-1 inline-flex items-start gap-1.5 text-xs font-semibold text-[var(--chm-coral-text)]"
        >
          <ChmIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-1 text-[11px] text-[var(--chm-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Lipgloss AdaptiveColor Status Pill.
 */
export function ChmPill({
  children,
  tone = "orchid",
  className = "",
}: {
  children: React.ReactNode;
  tone?: ChmTone;
  className?: string;
}) {
  const styles: Record<ChmTone, React.CSSProperties> = {
    orchid: {
      borderColor: "var(--chm-orchid)",
      backgroundColor: "var(--chm-orchid-soft)",
      color: "var(--chm-orchid-text)",
    },
    violet: {
      borderColor: "var(--chm-violet)",
      backgroundColor: "var(--chm-violet-soft)",
      color: "var(--chm-violet-text)",
    },
    mint: {
      borderColor: "var(--chm-mint)",
      backgroundColor: "var(--chm-mint-soft)",
      color: "var(--chm-mint-text)",
    },
    peach: {
      borderColor: "var(--chm-peach)",
      backgroundColor: "var(--chm-peach-soft)",
      color: "var(--chm-peach-text)",
    },
    coral: {
      borderColor: "var(--chm-coral)",
      backgroundColor: "var(--chm-coral-soft)",
      color: "var(--chm-coral-text)",
    },
  };

  return (
    <span
      style={styles[tone]}
      className={`inline-flex items-center gap-1 rounded-[4px] border px-2 py-0.5 text-[11px] font-bold whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Vivid Orchid -> Violet -> Mint Gradient Progress Bar.
 */
export function ChmGradientBar({
  value = 74,
  label,
  animated = true,
  customGradient,
  className = "",
}: {
  value?: number;
  label?: string;
  animated?: boolean;
  customGradient?: string;
  className?: string;
}) {
  const clamped = Math.max(0, Math.min(100, value));

  return (
    <div className={`min-w-0 ${className}`}>
      {label ? (
        <div className="mb-1 flex items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-[var(--chm-ink-secondary)]">{label}</span>
          <span className="font-bold text-[var(--chm-mint-text)]">{clamped}%</span>
        </div>
      ) : null}
      <div
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        style={{
          borderColor: "var(--chm-border-subtle)",
          backgroundColor: "var(--chm-bg-sunken)",
        }}
        className="h-3.5 w-full overflow-hidden rounded-[4px] border p-[2px]"
      >
        <div
          style={{
            width: `${clamped}%`,
            ...(customGradient ? { backgroundImage: customGradient } : {}),
            transition: "width var(--chm-dur-bar) var(--chm-ease-tea)",
          }}
          className={`chm-grad-fill h-full rounded-[2px] ${animated ? "chm-grad-animated" : ""}`}
        />
      </div>
    </div>
  );
}

/**
 * Lipgloss Inline Tab Switcher.
 */
export function ChmTabs<T extends string>({
  options,
  value,
  onChange,
  className = "",
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (next: T) => void;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      style={{ borderColor: "var(--chm-border-subtle)" }}
      className={`flex max-w-full flex-wrap items-center gap-1.5 border-b pb-2 ${className}`}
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
              borderColor: active ? "var(--chm-orchid)" : "var(--chm-border-subtle)",
              backgroundColor: active ? "var(--chm-orchid-soft)" : "var(--chm-bg-elevated)",
              color: active ? "var(--chm-orchid-text)" : "var(--chm-ink-secondary)",
            }}
            className="cursor-pointer rounded-[4px] border px-3 py-1 text-xs font-bold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--chm-focus)]"
          >
            {active ? `▸ ${opt.label}` : opt.label}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Interactive Terminal Toggle Switch.
 */
export function ChmToggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="inline-flex cursor-pointer items-center gap-2 text-left text-xs font-semibold text-[var(--chm-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--chm-focus)]"
    >
      <span
        style={{
          borderColor: checked ? "var(--chm-orchid)" : "var(--chm-border-subtle)",
          backgroundColor: checked ? "var(--chm-orchid)" : "var(--chm-bg-sunken)",
          color: checked ? "var(--chm-on-orchid)" : "var(--chm-ink-muted)",
        }}
        className="inline-flex h-5 w-8 items-center justify-center rounded-[4px] border text-[10px] font-bold"
      >
        {checked ? "ON" : "OFF"}
      </span>
      <span>{label}</span>
    </button>
  );
}

/**
 * Interactive Bubbletea Keycap Help Footer (↑/↓ navigate • enter select • q quit).
 */
export function ChmHelpFooter({
  items,
  className = "",
}: {
  items: { keycap: string; label: string; onClick?: () => void }[];
  className?: string;
}) {
  return (
    <div
      style={{
        borderColor: "var(--chm-border-subtle)",
        backgroundColor: "var(--chm-bg-chrome)",
      }}
      className={`flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-[5px] border px-3 py-2 text-[11px] ${className}`}
    >
      {items.map((item, idx) => (
        <React.Fragment key={`${item.keycap}-${item.label}`}>
          {idx > 0 ? (
            <span aria-hidden="true" className="text-[var(--chm-ink-muted)]">
              •
            </span>
          ) : null}
          {item.onClick ? (
            <button
              type="button"
              onClick={item.onClick}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] focus-visible:outline-2 focus-visible:outline-[var(--chm-focus)]"
            >
              <kbd
                style={{
                  borderColor: "var(--chm-keycap-border)",
                  backgroundColor: "var(--chm-keycap-bg)",
                  color: "var(--chm-orchid-text)",
                }}
                className="rounded-[3px] border px-1.5 py-0.5 font-bold"
              >
                {item.keycap}
              </kbd>
              <span className="text-[var(--chm-ink-secondary)] hover:text-[var(--chm-ink)]">
                {item.label}
              </span>
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5">
              <kbd
                style={{
                  borderColor: "var(--chm-keycap-border)",
                  backgroundColor: "var(--chm-keycap-bg)",
                  color: "var(--chm-violet-text)",
                }}
                className="rounded-[3px] border px-1.5 py-0.5 font-bold"
              >
                {item.keycap}
              </kbd>
              <span className="text-[var(--chm-ink-muted)]">{item.label}</span>
            </span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

/**
 * Full Interactive Primitives Lab for Charm Glam TUI (TN-BRAND-128).
 */
export function CharmGlamTuiPrimitivesDemo({ locale = "zh" }: { locale?: ChmLocale } = {}) {
  const isZh = locale === "zh";
  const [borderStyle, setBorderStyle] = React.useState<ChmBorderStyle>("rounded");
  const [tab, setTab] = React.useState<"glam" | "inputs" | "motion">("glam");
  const [barVal, setBarVal] = React.useState(78);
  const [spinning, setSpinning] = React.useState(true);
  const [cliToken, setCliToken] = React.useState("VELVET-2026-CLI");
  const [motionOpen, setMotionOpen] = React.useState(true);
  const [motionKey, setMotionKey] = React.useState(0);

  const SWATCHES = [
    { token: "--chm-orchid", label: isZh ? "兰花洋红" : "Orchid Pop", hex: "#A61B74 / #FF6BC4" },
    {
      token: "--chm-violet",
      label: isZh ? "电子紫框" : "Electric Violet",
      hex: "#5A2CC9 / #A06DFF",
    },
    { token: "--chm-mint", label: isZh ? "赛博薄荷" : "Cyber Mint", hex: "#046C4E / #35E5A8" },
    { token: "--chm-peach", label: isZh ? "暖桃告警" : "Warm Peach", hex: "#944800 / #FFB86C" },
    { token: "--chm-coral", label: isZh ? "珊瑚报错" : "Rose Coral", hex: "#B31B3C / #FF6E84" },
  ];

  return (
    <div className="chm-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1160px] space-y-5 px-4 py-6 sm:px-8 sm:py-8">
        <ChmBox
          borderStyle={borderStyle}
          title={
            isZh
              ? "丝绒终端 — Lipgloss 原语实验室 (TN-BRAND-128)"
              : "VelvetCLI — Lipgloss Primitives Lab (TN-BRAND-128)"
          }
          badge={<ChmSpinner active={spinning} label={spinning ? "live" : "idle"} />}
        >
          <div className="space-y-6">
            {/* Border Switcher & Palette */}
            <section className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-[var(--chm-violet-text)]">
                  {isZh ? "01 · AdaptiveColor 双极真彩色阶" : "01 · ADAPTIVECOLOR PALETTE"}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {(["rounded", "thick", "normal"] as ChmBorderStyle[]).map((style) => (
                    <ChmButton
                      key={style}
                      size="sm"
                      variant={borderStyle === style ? "orchid" : "outline"}
                      onClick={() => setBorderStyle(style)}
                    >
                      {style === "rounded"
                        ? "╭╮ rounded"
                        : style === "thick"
                          ? "┏┓ thick"
                          : "┌┐ normal"}
                    </ChmButton>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {SWATCHES.map((sw) => (
                  <div
                    key={sw.token}
                    style={{
                      borderColor: "var(--chm-border-subtle)",
                      backgroundColor: "var(--chm-bg-elevated)",
                    }}
                    className="min-w-0 rounded-[5px] border p-3"
                  >
                    <div
                      style={{ backgroundColor: `var(${sw.token})` }}
                      className="mb-2 h-8 w-full rounded-[3px]"
                    />
                    <div className="truncate text-xs font-bold text-[var(--chm-ink)]">
                      {sw.label}
                    </div>
                    <div className="text-[10.5px] text-[var(--chm-ink-muted)]">{sw.hex}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* Interactive Lab Tabs */}
            <section className="space-y-4">
              <ChmTabs
                value={tab}
                onChange={setTab}
                options={[
                  { value: "glam", label: isZh ? "渐变进度与徽章" : "Gradient & Pills" },
                  { value: "inputs", label: isZh ? "Huh 七态输入" : "7-State Inputs" },
                  { value: "motion", label: isZh ? "事件循环动效" : "Bubbletea Motion" },
                ]}
              />

              {tab === "glam" ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="min-w-0 space-y-3">
                    <ChmGradientBar
                      value={barVal}
                      animated={spinning}
                      label={
                        isZh ? "兰花紫红 → 薄荷青 构建进度" : "Orchid → Mint Pipeline Progress"
                      }
                    />
                    <div className="flex flex-wrap gap-2">
                      <ChmButton
                        size="sm"
                        variant="orchid"
                        onClick={() => setBarVal((v) => (v >= 100 ? 34 : Math.min(100, v + 14)))}
                      >
                        <ChmIcon icon={Sparkles} size="xs" />
                        <span>{isZh ? "推进 +14%" : "Step +14%"}</span>
                      </ChmButton>
                      <ChmButton size="sm" onClick={() => setSpinning((v) => !v)}>
                        <span>
                          {spinning
                            ? isZh
                              ? "暂停旋转"
                              : "Pause Spinner"
                            : isZh
                              ? "启动旋转"
                              : "Start Spinner"}
                        </span>
                      </ChmButton>
                      <ChmButton size="sm" disabled>
                        <span>{isZh ? "禁用态" : "Disabled"}</span>
                      </ChmButton>
                    </div>
                  </div>

                  <div
                    style={{
                      borderColor: "var(--chm-border-subtle)",
                      backgroundColor: "var(--chm-bg-elevated)",
                    }}
                    className="min-w-0 space-y-3 rounded-[5px] border p-3.5"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--chm-ink)]">
                      <ChmIcon
                        icon={Terminal}
                        size="xs"
                        className="text-[var(--chm-orchid-text)]"
                      />
                      <span>{isZh ? "Lipgloss 语义胶囊" : "Lipgloss Semantic Pills"}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <ChmPill tone="orchid">▸ ACTIVE</ChmPill>
                      <ChmPill tone="violet">LIPGLOSS</ChmPill>
                      <ChmPill tone="mint">✓ PASSED</ChmPill>
                      <ChmPill tone="peach">QUEUED</ChmPill>
                      <ChmPill tone="coral">✗ FAILED</ChmPill>
                    </div>
                  </div>
                </div>
              ) : null}

              {tab === "inputs" ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <ChmInput
                    label={isZh ? "CLI 会话令牌" : "CLI Session Token"}
                    value={cliToken}
                    onChange={(e) => setCliToken(e.target.value)}
                    hint={
                      isZh ? "使用 > 提示符与 ┃ 左竖线标签" : "Styled with > prompt & ┃ rail label"
                    }
                  />
                  <ChmInput
                    label={isZh ? "无障碍报错边界" : "Error Validation State"}
                    defaultValue="INVALID"
                    error={
                      isZh
                        ? "令牌格式错误：须以 VELVET- 开头且长度不少于 10 位。"
                        : "Invalid token: must begin with VELVET- (>= 10 chars)."
                    }
                  />
                </div>
              ) : null}

              {tab === "motion" ? (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 text-[var(--chm-ink-secondary)]">
                      <ChmIcon icon={Clock} size="xs" />
                      <span>cubic-bezier(0.22, 1, 0.36, 1)</span>
                    </span>
                    <ChmButton
                      size="sm"
                      variant="orchid"
                      onClick={() => {
                        setMotionOpen((v) => !v);
                        setMotionKey((k) => k + 1);
                      }}
                    >
                      <ChmIcon icon={motionOpen ? RotateCcw : Play} size="xs" />
                      <span>{isZh ? "重播动效" : "Replay"}</span>
                    </ChmButton>
                  </div>
                  {[
                    { id: "hop", label: "CURSOR HOP · 100ms", ms: 100, color: "var(--chm-orchid)" },
                    {
                      id: "reveal",
                      label: "BOX REVEAL · 180ms",
                      ms: 180,
                      color: "var(--chm-violet)",
                    },
                    {
                      id: "bar",
                      label: "GRADIENT FILL · 240ms",
                      ms: 240,
                      color: "var(--chm-mint)",
                    },
                  ].map((tr) => (
                    <div key={`${tr.id}-${motionKey}`} className="min-w-0">
                      <div className="mb-1 flex justify-between text-[11px] text-[var(--chm-ink-secondary)]">
                        <span>{tr.label}</span>
                        <span>{motionOpen ? "84%" : "18%"}</span>
                      </div>
                      <div
                        style={{
                          borderColor: "var(--chm-border-subtle)",
                          backgroundColor: "var(--chm-bg-sunken)",
                        }}
                        className="h-3.5 rounded-[3px] border p-[2px]"
                      >
                        <div
                          style={{
                            width: motionOpen ? "84%" : "18%",
                            backgroundColor: tr.color,
                            transitionProperty: "width",
                            transitionDuration: `${tr.ms}ms`,
                            transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                          }}
                          className="h-full rounded-[2px]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}
            </section>

            {/* Bottom Keycap Help Footer */}
            <ChmHelpFooter
              items={[
                { keycap: "↑/↓", label: isZh ? "切换" : "navigate" },
                {
                  keycap: "tab",
                  label: isZh ? "切页签" : "switch tab",
                  onClick: () =>
                    setTab((t) => (t === "glam" ? "inputs" : t === "inputs" ? "motion" : "glam")),
                },
                {
                  keycap: "space",
                  label: isZh ? "进度 +14%" : "step bar",
                  onClick: () => setBarVal((v) => (v >= 100 ? 34 : Math.min(100, v + 14))),
                },
                {
                  keycap: "s",
                  label: isZh ? "启停盲文" : "spinner",
                  onClick: () => setSpinning((v) => !v),
                },
              ]}
            />
          </div>
        </ChmBox>
      </div>
    </div>
  );
}

export default CharmGlamTuiPrimitivesDemo;
