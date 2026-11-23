import { AlertCircle, Grid3X3, Terminal } from "lucide-react";
import * as React from "react";

export type MgwLocale = "zh" | "en";
export type MgwBorderStyle = "single" | "double" | "unicode";
export type MgwTone = "neutral" | "link" | "ok" | "warn" | "err";

/**
 * Clean-room character-cell monogram ([MG]) for Monogrid Almanac.
 */
export function MgwMonogram({ className = "" }: { className?: string }) {
  return (
    <span
      style={{
        borderColor: "var(--mgw-border)",
        backgroundColor: "var(--mgw-ink)",
        color: "var(--mgw-on-ink)",
      }}
      className={`inline-flex items-center border-2 px-1.5 py-0.5 text-xs font-bold leading-none ${className}`}
      aria-hidden="true"
    >
      [MG]
    </span>
  );
}

export type MgwIconSize = "xs" | "sm" | "md" | "lg";

const MGW_ICON_SPEC: Record<MgwIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.85 },
  sm: { px: 16, stroke: 1.75 },
  md: { px: 18, stroke: 1.75 },
  lg: { px: 20, stroke: 1.6 },
};

export function MgwIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: MgwIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = MGW_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Strict 0px Box Frame supporting single, double, or literal Unicode box-drawing borders.
 */
export function MgwBox({
  title,
  meta,
  borderStyle = "single",
  children,
  className = "",
}: {
  title?: string;
  meta?: string;
  borderStyle?: MgwBorderStyle;
  children: React.ReactNode;
  className?: string;
}) {
  if (borderStyle === "unicode") {
    return (
      <div style={{ backgroundColor: "var(--mgw-bg-elevated)" }} className={`min-w-0 ${className}`}>
        <div className="flex items-center gap-2 overflow-hidden text-xs font-bold text-[var(--mgw-ink)] select-none">
          <span className="shrink-0">┌─</span>
          {title ? <span className="truncate">{title}</span> : null}
          <span className="min-w-0 flex-1 overflow-hidden whitespace-nowrap text-[var(--mgw-ink-muted)]">
            ────────────────────────────────────────────────────────────────────────────
          </span>
          {meta ? <span className="shrink-0 text-[var(--mgw-link)]">{meta}</span> : null}
          <span className="shrink-0">─┐</span>
        </div>

        <div
          style={{ borderColor: "var(--mgw-border)" }}
          className="min-w-0 border-x-2 px-4 py-4 sm:px-5"
        >
          {children}
        </div>

        <div className="flex items-center overflow-hidden text-xs font-bold text-[var(--mgw-ink)] select-none">
          <span className="shrink-0">└</span>
          <span className="min-w-0 flex-1 overflow-hidden whitespace-nowrap text-[var(--mgw-ink-muted)]">
            ────────────────────────────────────────────────────────────────────────────
          </span>
          <span className="shrink-0">┘</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`${borderStyle === "double" ? "mgw-box-double" : "mgw-box"} min-w-0 ${className}`}
    >
      {title || meta ? (
        <div
          style={{
            borderColor: "var(--mgw-border)",
            backgroundColor: "var(--mgw-bg-surface)",
          }}
          className="flex flex-wrap items-center justify-between gap-2 border-b-2 px-4 py-2 text-xs font-bold"
        >
          <span className="truncate text-[var(--mgw-ink)]">{title}</span>
          {meta ? <span className="shrink-0 text-[var(--mgw-link)]">{meta}</span> : null}
        </div>
      ) : null}
      <div className="min-w-0 p-4 sm:p-5">{children}</div>
    </div>
  );
}

/**
 * Plain-Text Bracketed Command Button (0px, binary ink inversion).
 */
export interface MgwButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "outline" | "solid" | "link";
  size?: "sm" | "md";
  loading?: boolean;
  bracketed?: boolean;
}

export function MgwButton({
  variant = "outline",
  size = "md",
  loading = false,
  bracketed = true,
  disabled,
  className = "",
  children,
  ...props
}: MgwButtonProps) {
  const sizeCls = size === "sm" ? "h-8 px-2.5 text-xs" : "h-9 px-3.5 text-xs sm:text-[13px]";
  const variantCls =
    variant === "solid"
      ? "mgw-btn-solid font-bold"
      : variant === "link"
        ? "border-2 border-transparent bg-transparent text-[var(--mgw-link)] underline underline-offset-4 hover:bg-[var(--mgw-link-soft)]"
        : "mgw-btn font-bold";

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={[
        "inline-flex cursor-pointer select-none items-center justify-center gap-1.5 whitespace-nowrap",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mgw-focus)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        variantCls,
        sizeCls,
        className,
      ].join(" ")}
      {...props}
    >
      {bracketed ? <span aria-hidden="true">[</span> : null}
      {loading ? <span className="mgw-cursor-blink">■</span> : null}
      {children}
      {bracketed ? <span aria-hidden="true">]</span> : null}
    </button>
  );
}

/**
 * Monospace Character-Grid Input with Accessible [ERROR] Boundary.
 */
export interface MgwInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export function MgwInput({ id, label, error, hint, className = "", ...props }: MgwInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0">
      {label ? (
        <label
          htmlFor={inputId}
          className="mb-1 block text-xs font-bold uppercase text-[var(--mgw-ink)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        style={{
          borderColor: error ? "var(--mgw-err)" : "var(--mgw-border)",
          backgroundColor: "var(--mgw-bg-sunken)",
          color: "var(--mgw-ink)",
        }}
        className={[
          "h-9 w-full rounded-none border-2 px-2.5 text-xs sm:text-sm",
          "placeholder:text-[var(--mgw-ink-muted)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mgw-focus)]",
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
            borderColor: "var(--mgw-err)",
            backgroundColor: "var(--mgw-err-soft)",
            color: "var(--mgw-err)",
          }}
          className="mt-1.5 flex items-start gap-1.5 border px-2 py-1 text-xs font-semibold"
        >
          <MgwIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>[ERROR] {error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-1 text-[11px] text-[var(--mgw-ink-muted)]">
          # {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Plain-Text Semantic Status Tag (0px square rule, WCAG AA verified).
 */
export function MgwTag({
  children,
  tone = "neutral",
  className = "",
}: {
  children: React.ReactNode;
  tone?: MgwTone;
  className?: string;
}) {
  const styles: Record<MgwTone, React.CSSProperties> = {
    neutral: {
      borderColor: "var(--mgw-border)",
      backgroundColor: "var(--mgw-bg-surface)",
      color: "var(--mgw-ink)",
    },
    link: {
      borderColor: "var(--mgw-link)",
      backgroundColor: "var(--mgw-link-soft)",
      color: "var(--mgw-link)",
    },
    ok: {
      borderColor: "var(--mgw-ok)",
      backgroundColor: "var(--mgw-ok-soft)",
      color: "var(--mgw-ok)",
    },
    warn: {
      borderColor: "var(--mgw-warn)",
      backgroundColor: "var(--mgw-warn-soft)",
      color: "var(--mgw-warn)",
    },
    err: {
      borderColor: "var(--mgw-err)",
      backgroundColor: "var(--mgw-err-soft)",
      color: "var(--mgw-err)",
    },
  };

  return (
    <span
      style={styles[tone]}
      className={`inline-flex items-center gap-1 border px-1.5 py-0.5 text-[11px] font-bold uppercase whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Literal 16-Cell ASCII Progress Meter ([██████████░░░░░░] 62%).
 */
export function MgwAsciiMeter({
  value = 75,
  label,
  className = "",
}: {
  value?: number;
  label?: string;
  className?: string;
}) {
  const clamped = Math.max(0, Math.min(100, value));
  const cells = 16;
  const filled = Math.round((clamped / 100) * cells);
  const bar = `${"█".repeat(filled)}${"░".repeat(cells - filled)}`;

  return (
    <div
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`min-w-0 text-xs ${className}`}
    >
      {label ? (
        <div className="mb-1 flex items-center justify-between gap-2">
          <span className="font-bold text-[var(--mgw-ink)]">{label}</span>
          <span className="text-[var(--mgw-link)]">{clamped}%</span>
        </div>
      ) : null}
      <div
        style={{
          borderColor: "var(--mgw-border)",
          backgroundColor: "var(--mgw-bg-sunken)",
        }}
        className="overflow-x-auto border-2 px-2.5 py-1.5 font-bold whitespace-nowrap text-[var(--mgw-ink)]"
      >
        [{bar}] {String(clamped).padStart(3, " ")}%
      </div>
    </div>
  );
}

/**
 * Plain-Text Tab Strip (Hard Ink Inversion).
 */
export function MgwTabs<T extends string>({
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
      style={{ borderColor: "var(--mgw-border)" }}
      className={`flex max-w-full flex-wrap items-center gap-1.5 border-b-2 pb-2 ${className}`}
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
              borderColor: "var(--mgw-border)",
              backgroundColor: active ? "var(--mgw-ink)" : "var(--mgw-bg)",
              color: active ? "var(--mgw-on-ink)" : "var(--mgw-ink)",
            }}
            className="cursor-pointer border-2 px-2.5 py-1 text-xs font-bold uppercase whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mgw-focus)]"
          >
            [{opt.label}]
          </button>
        );
      })}
    </div>
  );
}

/**
 * Literal Plain-Text Checkbox Switch ([x] / [ ]).
 */
export function MgwToggle({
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
      className="inline-flex cursor-pointer items-center gap-2 text-left text-xs font-bold text-[var(--mgw-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mgw-focus)]"
    >
      <span
        style={{
          borderColor: "var(--mgw-border)",
          backgroundColor: checked ? "var(--mgw-ink)" : "var(--mgw-bg)",
          color: checked ? "var(--mgw-on-ink)" : "var(--mgw-ink)",
        }}
        className="inline-block border-2 px-1.5 py-0.5 leading-none"
      >
        {checked ? "x" : " "}
      </span>
      <span>{label}</span>
    </button>
  );
}

/**
 * Full Interactive Primitives Lab for Monospace Grid Web (TN-BRAND-127).
 */
export function MonospaceGridWebPrimitivesDemo({ locale = "zh" }: { locale?: MgwLocale } = {}) {
  const isZh = locale === "zh";
  const [showGrid, setShowGrid] = React.useState(true);
  const [borderStyle, setBorderStyle] = React.useState<MgwBorderStyle>("unicode");
  const [activeTab, setActiveTab] = React.useState<"boxes" | "controls" | "rhythm">("boxes");
  const [meterPct, setMeterPct] = React.useState(75);
  const [loadingDemo, setLoadingDemo] = React.useState(false);
  const [handle, setHandle] = React.useState("monogrid@spec.txt");

  const SWATCHES = [
    {
      token: "--mgw-bg",
      label: isZh ? "工程纸白 / 石墨黑" : "Paper / Graphite",
      hex: "#FFFFFF / #0E0F0E",
    },
    {
      token: "--mgw-ink",
      label: isZh ? "碳墨主字 / 粉笔白" : "Carbon / Chalk Ink",
      hex: "#111111 / #EDEDEB",
    },
    { token: "--mgw-link", label: isZh ? "超文本蓝" : "Hypertext Blue", hex: "#0044AA / #82BFFF" },
    { token: "--mgw-ok", label: isZh ? "核准森绿" : "Ratified Forest", hex: "#165C32 / #72E09D" },
    { token: "--mgw-err", label: isZh ? "勘误铁锈红" : "Errata Rust", hex: "#992416 / #FF9485" },
  ];

  return (
    <div
      className={`mgw-root min-h-full w-full overflow-x-hidden ${showGrid ? "mgw-grid-debug" : ""}`}
    >
      <div className="mx-auto max-w-[1120px] space-y-6 px-4 py-6 sm:px-8 sm:py-8">
        <MgwBox
          borderStyle={borderStyle}
          title={
            isZh
              ? "等宽格志 — 1ch × 1lh 原语实验室 (TN-BRAND-127)"
              : "MONOGRID ALMANAC — 1ch x 1lh PRIMITIVES LAB (TN-BRAND-127)"
          }
          meta={`BORDER=${borderStyle.toUpperCase()}`}
        >
          <div className="space-y-6">
            {/* Grid Debug Ruler Toggle */}
            <div
              style={{
                borderColor: "var(--mgw-border)",
                backgroundColor: "var(--mgw-bg-surface)",
              }}
              className="flex flex-wrap items-center justify-between gap-3 border-2 px-3 py-2 text-xs"
            >
              <div className="flex items-center gap-2">
                <MgwIcon icon={Grid3X3} size="xs" />
                <MgwToggle
                  checked={showGrid}
                  onChange={setShowGrid}
                  label={
                    isZh
                      ? "显示 1ch × 1lh 字符栅格标尺 (.mgw-grid-debug)"
                      : "SHOW 1ch x 1lh CHARACTER GRID RULER (.mgw-grid-debug)"
                  }
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(["single", "double", "unicode"] as MgwBorderStyle[]).map((style) => (
                  <MgwButton
                    key={style}
                    size="sm"
                    variant={borderStyle === style ? "solid" : "outline"}
                    onClick={() => setBorderStyle(style)}
                  >
                    {style}
                  </MgwButton>
                ))}
              </div>
            </div>

            {/* 01 Palette */}
            <section className="space-y-2">
              <div className="text-xs font-bold uppercase text-[var(--mgw-ink)]">
                {isZh ? "## 01. 零装饰双极墨色阶" : "## 01. AUSTERE DUAL-POLARITY INK"}
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {SWATCHES.map((sw) => (
                  <div
                    key={sw.token}
                    style={{
                      borderColor: "var(--mgw-border)",
                      backgroundColor: "var(--mgw-bg)",
                    }}
                    className="min-w-0 border-2 p-2.5"
                  >
                    <div
                      style={{
                        backgroundColor: `var(${sw.token})`,
                        borderColor: "var(--mgw-border)",
                      }}
                      className="mb-2 h-8 w-full border"
                    />
                    <div className="truncate text-xs font-bold text-[var(--mgw-ink)]">
                      {sw.label}
                    </div>
                    <div className="text-[10.5px] text-[var(--mgw-ink-muted)]">{sw.hex}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* 02 Tabs */}
            <section className="space-y-4">
              <MgwTabs
                value={activeTab}
                onChange={setActiveTab}
                options={[
                  { value: "boxes", label: isZh ? "框线与计量" : "BOXES & METERS" },
                  { value: "controls", label: isZh ? "七态纯文本控件" : "7-STATE INPUTS" },
                  { value: "rhythm", label: isZh ? "1ch × 1lh 韵律" : "GRID RHYTHM" },
                ]}
              />

              {activeTab === "boxes" ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="min-w-0 space-y-3">
                    <MgwAsciiMeter
                      value={meterPct}
                      label={isZh ? "ASCII 块状计量槽" : "ASCII CELL PROGRESS METER"}
                    />
                    <div className="flex flex-wrap gap-2">
                      <MgwButton
                        size="sm"
                        variant="solid"
                        onClick={() => setMeterPct((p) => (p >= 100 ? 25 : Math.min(100, p + 12)))}
                      >
                        {isZh ? "+12% 步进" : "STEP +12%"}
                      </MgwButton>
                      <MgwButton
                        size="sm"
                        loading={loadingDemo}
                        onClick={() => {
                          setLoadingDemo(true);
                          window.setTimeout(() => setLoadingDemo(false), 900);
                        }}
                      >
                        {isZh ? "测试加载光标" : "TEST LOADING"}
                      </MgwButton>
                      <MgwButton size="sm" disabled>
                        {isZh ? "禁用" : "DISABLED"}
                      </MgwButton>
                    </div>
                  </div>

                  <div
                    style={{
                      borderColor: "var(--mgw-border)",
                      backgroundColor: "var(--mgw-bg-surface)",
                    }}
                    className="min-w-0 space-y-2 border-2 p-3 text-xs"
                  >
                    <div className="font-bold text-[var(--mgw-ink)]">
                      {isZh ? "语义标签（零圆角）" : "SEMANTIC TAGS (0PX)"}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <MgwTag tone="neutral">SPEC-01</MgwTag>
                      <MgwTag tone="link">HYPERTEXT</MgwTag>
                      <MgwTag tone="ok">RATIFIED</MgwTag>
                      <MgwTag tone="warn">DRAFT</MgwTag>
                      <MgwTag tone="err">ERRATA</MgwTag>
                    </div>
                  </div>
                </div>
              ) : null}

              {activeTab === "controls" ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <MgwInput
                    label={isZh ? "编者纯文本代号" : "EDITOR HANDLE"}
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)}
                    hint={isZh ? "对齐至 1ch 等宽单元" : "Aligned strictly to 1ch cell increments"}
                  />
                  <MgwInput
                    label={isZh ? "校验错误态示例" : "ERROR BOUNDARY SAMPLE"}
                    defaultValue="BAD_HASH"
                    error={
                      isZh
                        ? "摘要校验失败：须以 MGW- 开头且长度不少于 8 字符。"
                        : "Checksum rejected: key must start with MGW- (>= 8 chars)."
                    }
                  />
                </div>
              ) : null}

              {activeTab === "rhythm" ? (
                <div
                  style={{
                    borderColor: "var(--mgw-border)",
                    backgroundColor: "var(--mgw-bg-sunken)",
                  }}
                  className="overflow-x-auto border-2 p-3 text-xs leading-[1.5rem]"
                >
                  <div className="mb-1 flex items-center gap-2 font-bold text-[var(--mgw-ink)]">
                    <MgwIcon icon={Terminal} size="xs" />
                    <span>{isZh ? "阶跃光标与字符树示例" : "STEPPED CURSOR & ASCII TREE"}</span>
                  </div>
                  <pre className="m-0 leading-[1.5rem] text-[var(--mgw-ink-secondary)]">
                    {`monogrid/
├── 00-spec.txt      [1ch x 1lh]
├── 01-unicode.txt   [┌─┬─┐ / └─┴─┘]
└── 02-wcag-aa.txt   [>= 6.1:1] `}
                    <span className="mgw-cursor-blink inline-block bg-[var(--mgw-ink)] px-1 text-[var(--mgw-on-ink)]">
                      _
                    </span>
                  </pre>
                </div>
              ) : null}
            </section>
          </div>
        </MgwBox>
      </div>
    </div>
  );
}

export default MonospaceGridWebPrimitivesDemo;
