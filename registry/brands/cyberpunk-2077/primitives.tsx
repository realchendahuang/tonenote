import {
  Activity,
  AlertCircle,
  CheckCircle2,
  Cpu,
  Crosshair,
  Lock,
  Play,
  Radio,
  RotateCcw,
  Scan,
  ShieldAlert,
  Sliders,
  Terminal,
  Wifi,
  Zap,
} from "lucide-react";
import * as React from "react";

export type CyberLocale = "zh" | "en";

/**
 * Clean-room chamfered hex-node sigil for NIGHTNET // KIRA (zero game trademarks).
 */
export function CyberMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <polygon
        points="4,2 22,2 26,6 26,24 22,26 6,26 2,22 2,4"
        stroke="var(--cpk-yellow-text)"
        strokeWidth="1.8"
      />
      <polygon
        points="9,8 19,8 20,9 20,19 19,20 9,20 8,19 8,9"
        stroke="var(--cpk-cyan)"
        strokeWidth="1.4"
      />
      <rect x="12" y="12" width="4" height="4" fill="var(--cpk-crimson)" />
    </svg>
  );
}

/**
 * Calibrated 1.75px Hardware-Etched Cybernetic Icon wrapper over lucide-react.
 */
export type CyberIconSize = "xs" | "sm" | "md" | "lg";

const CPK_ICON_SPEC: Record<CyberIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.85 },
  sm: { px: 16, stroke: 1.75 },
  md: { px: 18, stroke: 1.75 },
  lg: { px: 22, stroke: 1.6 },
};

export function CyberIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: CyberIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = CPK_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Scanline Sweep Cyberdeck Loader (honors prefers-reduced-motion).
 */
export function CyberLoader({
  size = "sm",
  label,
  className = "",
}: {
  size?: "xs" | "sm" | "md";
  label?: string;
  className?: string;
}) {
  const trackCls = size === "xs" ? "h-2.5 w-8" : size === "md" ? "h-3.5 w-16" : "h-3 w-12";
  return (
    <span
      role="status"
      aria-live="polite"
      className={`cpk-mono inline-flex items-center gap-2 text-xs font-semibold text-[var(--cpk-cyan-text)] ${className}`}
    >
      <span
        style={{
          borderColor: "var(--cpk-cyan)",
          backgroundColor: "var(--cpk-bg-recessed)",
        }}
        className={`relative inline-block shrink-0 overflow-hidden border ${trackCls}`}
        aria-hidden="true"
      >
        <span
          style={{ backgroundColor: "var(--cpk-cyan)" }}
          className="cpk-scan-sweep absolute inset-y-0 left-0 w-1/2"
        />
      </span>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

/**
 * Industrial Serial Barcode Tag (e.g. V-2077 // BREACH).
 */
export function CyberBarcodeTag({
  code = "V-2077 // BREACH",
  compact = false,
  className = "",
}: {
  code?: string;
  compact?: boolean;
  className?: string;
}) {
  const bars = compact ? [2, 1, 3, 1, 2, 1, 3, 2] : [3, 1, 2, 1, 4, 1, 2, 3, 1, 2, 1, 3];
  return (
    <div
      style={{
        borderColor: "var(--cpk-rule-strong)",
        backgroundColor: "var(--cpk-bg-surface)",
      }}
      className={`cpk-chamfer-sm inline-flex items-center gap-2 border px-2.5 py-1 ${className}`}
    >
      <span className="inline-flex items-center gap-[1.5px]" aria-hidden="true">
        {bars.map((w, idx) => (
          <span
            key={idx}
            style={{
              width: `${w}px`,
              backgroundColor: idx % 3 === 0 ? "var(--cpk-crimson)" : "var(--cpk-ink)",
            }}
            className="block h-3"
          />
        ))}
      </span>
      <span className="cpk-mono text-[10px] font-bold tracking-[0.14em] uppercase text-[var(--cpk-ink)]">
        {code}
      </span>
    </div>
  );
}

/**
 * Clipped Micro-Tag Telemetry Badge.
 */
export function CyberBadge({
  children,
  tone = "yellow",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "yellow" | "crimson" | "cyan" | "neutral";
  className?: string;
}) {
  const styles: Record<typeof tone, React.CSSProperties> = {
    yellow: {
      borderColor: "var(--cpk-yellow-fill)",
      backgroundColor: "var(--cpk-yellow-soft)",
      color: "var(--cpk-yellow-text)",
    },
    crimson: {
      borderColor: "var(--cpk-crimson)",
      backgroundColor: "var(--cpk-crimson-soft)",
      color: "var(--cpk-crimson-text)",
    },
    cyan: {
      borderColor: "var(--cpk-cyan)",
      backgroundColor: "var(--cpk-cyan-soft)",
      color: "var(--cpk-cyan-text)",
    },
    neutral: {
      borderColor: "var(--cpk-rule-strong)",
      backgroundColor: "var(--cpk-bg-surface)",
      color: "var(--cpk-ink-secondary)",
    },
  };

  return (
    <span
      style={styles[tone]}
      className={`cpk-chamfer-sm cpk-mono inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[10px] font-bold tracking-[0.12em] uppercase whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Dual-Layer Pure-CSS 45-Degree Chamfered Frame with Mechanical Border & Serial Header.
 */
export function CyberChamferCard({
  title,
  serial,
  tone = "yellow",
  hazard = false,
  glitchOffset = false,
  children,
  className = "",
}: {
  title?: string;
  serial?: string;
  tone?: "yellow" | "crimson" | "cyan" | "neutral";
  hazard?: boolean;
  glitchOffset?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const borderFill: Record<typeof tone, string> = {
    yellow: "var(--cpk-yellow-fill)",
    crimson: "var(--cpk-crimson)",
    cyan: "var(--cpk-cyan)",
    neutral: "var(--cpk-rule-strong)",
  };

  return (
    <div className={`relative min-w-0 ${className}`}>
      {glitchOffset ? (
        <div
          aria-hidden="true"
          style={{
            backgroundColor: "var(--cpk-crimson)",
            transform: "translate(3px, 3px)",
          }}
          className="cpk-chamfer pointer-events-none absolute inset-0 opacity-65"
        />
      ) : null}

      <div
        style={{ backgroundColor: borderFill[tone] }}
        className="cpk-chamfer relative min-w-0 p-[1.5px]"
      >
        <div
          style={{ backgroundColor: "var(--cpk-bg-surface)" }}
          className="cpk-chamfer cpk-scanlines min-w-0 overflow-hidden"
        >
          {hazard ? (
            <div className="cpk-hazard-bar h-2 w-full opacity-90" aria-hidden="true" />
          ) : null}

          {title || serial ? (
            <div
              style={{ borderColor: "var(--cpk-rule)" }}
              className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2"
            >
              {title ? (
                <span className="cpk-display text-sm font-bold tracking-[0.08em] uppercase text-[var(--cpk-ink)]">
                  {title}
                </span>
              ) : (
                <span />
              )}
              {serial ? (
                <span className="cpk-mono text-[10px] font-bold tracking-[0.14em] uppercase text-[var(--cpk-cyan-text)]">
                  {serial}
                </span>
              ) : null}
            </div>
          ) : null}

          <div className="min-w-0 p-4 sm:p-5">{children}</div>
        </div>
      </div>
    </div>
  );
}

/**
 * 45-Degree Chamfered Netrunner Action Button with Serial Tag & Glitch Shear (7-state boundary ready).
 */
export interface CyberButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "yellow" | "crimson" | "cyan" | "ghost";
  size?: "sm" | "md";
  tag?: string;
  loading?: boolean;
}

export function CyberButton({
  variant = "yellow",
  size = "md",
  tag,
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: CyberButtonProps) {
  const sizeCls = size === "sm" ? "h-9 px-3.5 text-xs" : "h-10 px-4 text-xs sm:text-[13px]";

  const toneStyles: Record<NonNullable<CyberButtonProps["variant"]>, React.CSSProperties> = {
    yellow: {
      backgroundColor: "var(--cpk-yellow-fill)",
      color: "var(--cpk-on-yellow)",
      borderColor: "var(--cpk-yellow-fill)",
    },
    crimson: {
      backgroundColor: "var(--cpk-crimson-fill)",
      color: "var(--cpk-on-crimson)",
      borderColor: "var(--cpk-crimson)",
    },
    cyan: {
      backgroundColor: "var(--cpk-cyan-fill)",
      color: "var(--cpk-on-cyan)",
      borderColor: "var(--cpk-cyan)",
    },
    ghost: {
      backgroundColor: "var(--cpk-bg-elevated)",
      color: "var(--cpk-ink)",
      borderColor: "var(--cpk-rule-strong)",
    },
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={toneStyles[variant]}
      className={[
        "cpk-chamfer-sm cpk-glitch-hover cpk-mono inline-flex cursor-pointer select-none items-center justify-center gap-2 border font-bold tracking-[0.08em] uppercase whitespace-nowrap",
        "hover:brightness-110",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cpk-cyan)]",
        "disabled:cursor-not-allowed disabled:opacity-40",
        sizeCls,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <CyberLoader size="xs" /> : null}
      {children}
      {tag ? <span className="text-[10px] opacity-75">{tag}</span> : null}
    </button>
  );
}

/**
 * Chamfered Cyberdeck Input with accessible error state (aria-invalid + role="alert").
 */
export interface CyberInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  mono?: boolean;
}

export function CyberInput({
  id,
  label,
  error,
  hint,
  mono = false,
  className = "",
  ...props
}: CyberInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0">
      {label ? (
        <label
          htmlFor={inputId}
          className="cpk-mono mb-1.5 block text-[10px] font-bold tracking-[0.14em] uppercase text-[var(--cpk-ink-muted)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        style={{
          borderColor: error ? "var(--cpk-crimson)" : "var(--cpk-rule-strong)",
          backgroundColor: "var(--cpk-bg-elevated)",
          color: "var(--cpk-ink)",
        }}
        className={[
          "h-10 w-full border px-3 text-sm placeholder:text-[var(--cpk-ink-muted)]",
          "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--cpk-cyan)]",
          "disabled:cursor-not-allowed disabled:opacity-40",
          mono ? "cpk-mono text-xs" : "",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="cpk-mono mt-1.5 inline-flex items-start gap-1.5 text-[11px] font-bold text-[var(--cpk-crimson-text)]"
        >
          <CyberIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="cpk-mono mt-1 text-[10px] text-[var(--cpk-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Chamfered Netrunner Sector Tabs.
 */
export function CyberTabs<T extends string>({
  options,
  value,
  onChange,
  className = "",
}: {
  options: { value: T; label: string; code?: string }[];
  value: T;
  onChange: (next: T) => void;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      style={{
        borderColor: "var(--cpk-rule-strong)",
        backgroundColor: "var(--cpk-bg-surface)",
      }}
      className={`inline-flex max-w-full flex-wrap items-center gap-1 border p-1 ${className}`}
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
              backgroundColor: active ? "var(--cpk-yellow-fill)" : "transparent",
              color: active ? "var(--cpk-on-yellow)" : "var(--cpk-ink-secondary)",
            }}
            className="cpk-chamfer-sm cpk-mono inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-[11px] font-bold tracking-[0.08em] uppercase whitespace-nowrap hover:text-[var(--cpk-ink)] focus-visible:outline-2 focus-visible:outline-[var(--cpk-cyan)]"
          >
            {opt.code ? <span className="opacity-75">{opt.code}</span> : null}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/**
 * Neural Link Hardware Breaker Switch (role="switch").
 */
export function CyberToggle({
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
        borderColor: checked ? "var(--cpk-cyan)" : "var(--cpk-rule-strong)",
        backgroundColor: checked ? "var(--cpk-cyan-soft)" : "var(--cpk-bg-elevated)",
      }}
      className="relative inline-flex h-6 w-12 shrink-0 cursor-pointer items-center border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cpk-cyan)]"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--cpk-cyan)" : "var(--cpk-ink-muted)",
          transform: checked ? "translateX(22px)" : "translateX(0px)",
          transition: "transform var(--cpk-dur-shear) var(--cpk-ease-glitch)",
        }}
        className="block h-4 w-4"
      />
    </button>
  );
}

/**
 * Interactive Playable Breach Protocol Hexadecimal Code Matrix.
 * Players alternate Row / Column selection to match daemon sequences inside the 4-slot buffer.
 */
const BREACH_GRID: string[][] = [
  ["BD", "1C", "E9", "55"],
  ["55", "BD", "7A", "E9"],
  ["E9", "55", "1C", "BD"],
  ["1C", "7A", "BD", "55"],
];

interface DaemonTarget {
  id: string;
  name: string;
  effect: { zh: string; en: string };
  seq: string[];
}

const DAEMON_TARGETS: DaemonTarget[] = [
  {
    id: "datamine",
    name: "DATAMINE_V1",
    effect: { zh: "提取 4,200 欧元资金", en: "Extract €4,200 eddies" },
    seq: ["BD", "55"],
  },
  {
    id: "icepick",
    name: "ICEPICK_BYPASS",
    effect: { zh: "全部快速破解 RAM 消耗 -2", en: "Reduce all Quickhack RAM cost by 2" },
    seq: ["BD", "E9", "55"],
  },
];

function containsSubsequence(buffer: string[], seq: string[]): boolean {
  if (buffer.length < seq.length) return false;
  for (let i = 0; i <= buffer.length - seq.length; i++) {
    let ok = true;
    for (let j = 0; j < seq.length; j++) {
      if (buffer[i + j] !== seq[j]) {
        ok = false;
        break;
      }
    }
    if (ok) return true;
  }
  return false;
}

export function CyberBreachMatrix({
  locale = "zh",
  compact = false,
  onBreachComplete,
}: {
  locale?: CyberLocale;
  compact?: boolean;
  onBreachComplete?: (uploaded: string[]) => void;
}) {
  const isZh = locale === "zh";
  const maxBuffer = 4;

  const [picks, setPicks] = React.useState<{ row: number; col: number; code: string }[]>([]);

  const step = picks.length;
  const isRowTurn = step % 2 === 0;
  const activeAxisIndex = step === 0 ? 0 : isRowTurn ? picks[step - 1].row : picks[step - 1].col;

  const bufferCodes = picks.map((p) => p.code);
  const completedDaemons = DAEMON_TARGETS.filter((d) =>
    containsSubsequence(bufferCodes, d.seq)
  ).map((d) => d.id);

  const handleCellClick = (row: number, col: number) => {
    if (picks.length >= maxBuffer) return;
    if (picks.some((p) => p.row === row && p.col === col)) return;
    const valid = isRowTurn ? row === activeAxisIndex : col === activeAxisIndex;
    if (!valid) return;

    const next = [...picks, { row, col, code: BREACH_GRID[row][col] }];
    setPicks(next);

    const nextCodes = next.map((p) => p.code);
    const done = DAEMON_TARGETS.filter((d) => containsSubsequence(nextCodes, d.seq)).map(
      (d) => d.name
    );
    if (done.length > 0) {
      onBreachComplete?.(done);
    }
  };

  const reset = () => setPicks([]);

  return (
    <div className="min-w-0 space-y-4">
      {/* Buffer Slots Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="cpk-mono text-[10px] font-bold tracking-[0.12em] uppercase text-[var(--cpk-ink-muted)]">
            {isZh ? "缓冲区" : "BUFFER"}
          </span>
          {Array.from({ length: maxBuffer }).map((_, idx) => {
            const val = bufferCodes[idx];
            return (
              <span
                key={idx}
                style={{
                  borderColor: val ? "var(--cpk-yellow-fill)" : "var(--cpk-rule-strong)",
                  backgroundColor: val ? "var(--cpk-yellow-fill)" : "var(--cpk-bg-elevated)",
                  color: val ? "var(--cpk-on-yellow)" : "var(--cpk-ink-muted)",
                }}
                className="cpk-mono flex h-7 w-9 items-center justify-center border text-xs font-extrabold"
              >
                {val ?? "--"}
              </span>
            );
          })}
        </div>

        <CyberButton size="sm" variant="ghost" onClick={reset}>
          <CyberIcon icon={RotateCcw} size="xs" />
          <span>{isZh ? "重置矩阵" : "RESET"}</span>
        </CyberButton>
      </div>

      {/* 4x4 Interactive Hex Matrix + Target Daemons */}
      <div className={`grid grid-cols-1 gap-4 ${compact ? "" : "md:grid-cols-12"}`}>
        <div
          style={{
            borderColor: "var(--cpk-rule-strong)",
            backgroundColor: "var(--cpk-bg-recessed)",
          }}
          className={`min-w-0 border p-3 ${compact ? "" : "md:col-span-6"}`}
        >
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="cpk-mono text-[10px] font-bold uppercase text-[var(--cpk-cyan-text)]">
              {picks.length >= maxBuffer
                ? isZh
                  ? "缓冲区已满 · 请重置"
                  : "BUFFER FULL · RESET"
                : isRowTurn
                  ? isZh
                    ? `选择第 ${activeAxisIndex + 1} 行十六进制码`
                    : `SELECT FROM ROW 0${activeAxisIndex + 1}`
                  : isZh
                    ? `选择第 ${activeAxisIndex + 1} 列十六进制码`
                    : `SELECT FROM COL 0${activeAxisIndex + 1}`}
            </span>
            <span className="cpk-mono text-[10px] text-[var(--cpk-ink-muted)]">
              {picks.length}/{maxBuffer}
            </span>
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            {BREACH_GRID.map((rowArr, rIdx) =>
              rowArr.map((code, cIdx) => {
                const picked = picks.some((p) => p.row === rIdx && p.col === cIdx);
                const selectable =
                  picks.length < maxBuffer &&
                  !picked &&
                  (isRowTurn ? rIdx === activeAxisIndex : cIdx === activeAxisIndex);
                return (
                  <button
                    key={`${rIdx}-${cIdx}`}
                    type="button"
                    disabled={!selectable}
                    onClick={() => handleCellClick(rIdx, cIdx)}
                    style={{
                      borderColor: picked
                        ? "var(--cpk-crimson)"
                        : selectable
                          ? "var(--cpk-cyan)"
                          : "var(--cpk-rule)",
                      backgroundColor: picked
                        ? "var(--cpk-crimson-soft)"
                        : selectable
                          ? "var(--cpk-cyan-soft)"
                          : "var(--cpk-bg-surface)",
                      color: picked
                        ? "var(--cpk-crimson-text)"
                        : selectable
                          ? "var(--cpk-ink)"
                          : "var(--cpk-ink-muted)",
                    }}
                    className={[
                      "cpk-mono flex h-10 items-center justify-center border text-sm font-bold",
                      "focus-visible:outline-2 focus-visible:outline-[var(--cpk-cyan)]",
                      selectable
                        ? "cursor-pointer hover:bg-[var(--cpk-yellow-fill)] hover:text-[var(--cpk-on-yellow)]"
                        : "cursor-not-allowed opacity-60",
                    ].join(" ")}
                  >
                    {picked ? "[]" : code}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Daemon Sequences List */}
        <div className={`min-w-0 space-y-2.5 ${compact ? "" : "md:col-span-6"}`}>
          {DAEMON_TARGETS.map((daemon) => {
            const uploaded = completedDaemons.includes(daemon.id);
            return (
              <div
                key={daemon.id}
                style={{
                  borderColor: uploaded ? "var(--cpk-cyan)" : "var(--cpk-rule)",
                  backgroundColor: uploaded ? "var(--cpk-cyan-soft)" : "var(--cpk-bg-elevated)",
                }}
                className="min-w-0 border p-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    {daemon.seq.map((s, idx) => (
                      <span
                        key={`${daemon.id}-${idx}`}
                        style={{
                          backgroundColor: uploaded
                            ? "var(--cpk-cyan-fill)"
                            : "var(--cpk-bg-surface)",
                          color: uploaded ? "var(--cpk-on-cyan)" : "var(--cpk-ink)",
                          borderColor: "var(--cpk-rule-strong)",
                        }}
                        className="cpk-mono border px-1.5 py-0.5 text-[11px] font-bold"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <CyberBadge tone={uploaded ? "cyan" : "neutral"}>
                    {uploaded ? (
                      <>
                        <CyberIcon icon={CheckCircle2} size="xs" />
                        <span>{isZh ? "已上传" : "UPLOADED"}</span>
                      </>
                    ) : (
                      <span>{daemon.name}</span>
                    )}
                  </CyberBadge>
                </div>
                <p className="mt-1.5 text-xs text-[var(--cpk-ink-secondary)]">
                  {isZh ? daemon.effect.zh : daemon.effect.en}
                </p>
              </div>
            );
          })}
          <p className="cpk-mono text-[10px] text-[var(--cpk-ink-muted)]">
            {isZh
              ? "提示：首行点击 BD → 首列点击 55 可立即破译 DATAMINE_V1。"
              : "TIP: Click Row 1 [BD] → Col 1 [55] to instantly upload DATAMINE_V1."}
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Full 5-Section Interactive Primitives Lab for Cyberpunk 2077 Acid (TN-BRAND-076).
 */
export function CyberpunkPrimitivesDemo({ locale = "zh" }: { locale?: CyberLocale } = {}) {
  const isZh = locale === "zh";
  const [sector, setSector] = React.useState<"breach" | "controls" | "motion">("breach");
  const [scanlinesOn, setScanlinesOn] = React.useState(true);
  const [slowFactor, setSlowFactor] = React.useState<1 | 2>(1);
  const [motionOpen, setMotionOpen] = React.useState(true);
  const [motionRun, setMotionRun] = React.useState(0);

  const SWATCHES = [
    {
      token: "--cpk-yellow-fill",
      label: isZh ? "赛博电光黄 / 警示黑" : "Cyber Yellow / Stencil Ink",
      hex: "#FCEE0A / #0A0A0F",
      note: isZh ? "核心信号填充与主按钮" : "Signature Acid Signal",
    },
    {
      token: "--cpk-crimson",
      label: isZh ? "霓虹绯红 ICE 告警" : "Neon Crimson ICE",
      hex: "#FF003C / #D90033",
      note: isZh ? "错位阴影、错误边界与威胁" : "Glitch Offset & Alert",
    },
    {
      token: "--cpk-cyan",
      label: isZh ? "黑客电光青" : "Netrunner Cyan",
      hex: "#00F0FF / #007D8C",
      note: isZh ? "入侵矩阵轴线与焦点外框" : "Breach Axis & Telemetry",
    },
    {
      token: "--cpk-bg",
      label: isZh ? "暗夜黑 / 高压警示黄底" : "Night Void / Hazard Yellow",
      hex: "#09090E / #FCEE0A",
      note: isZh ? "双电压画布基底" : "Dual-Voltage Canvas",
    },
    {
      token: "--cpk-bg-surface",
      label: isZh ? "接入仓黑曜 / 海报米白" : "Cyberdeck / Poster Ivory",
      hex: "#13131D / #FFFDF0",
      note: isZh ? "切角卡片与任务台面" : "Chamfer Panel Surface",
    },
    {
      token: "--cpk-ink",
      label: isZh ? "光学白 / 喷绘炭黑" : "Optical White / Jet Ink",
      hex: "#F4F5F9 / #0A0A0F",
      note: isZh ? "双模式 >= 14:1 高对比度" : "High-Contrast Primary Ink",
    },
  ];

  const MOTION_TRACKS = [
    {
      id: "shear",
      code: "90ms",
      label: isZh ? "故障切片悬停瞬移" : "Glitch-Slice Hover Shear",
      spec: "90ms · --cpk-dur-shear · steps(2, end) / cubic-bezier(0.16, 1, 0.3, 1)",
      durationMs: 90 * slowFactor,
      accent: "var(--cpk-crimson)",
    },
    {
      id: "lock",
      code: "160ms",
      label: isZh ? "十六进制矩阵行列锁定" : "Hex Matrix Axis Lock",
      spec: "160ms · --cpk-dur-lock · crisp target acquisition",
      durationMs: 160 * slowFactor,
      accent: "var(--cpk-cyan)",
    },
    {
      id: "reveal",
      code: "280ms",
      label: isZh ? "切角终端面板展开" : "Chamfer Deck Panel Settle",
      spec: "280ms · --cpk-dur-reveal · zero elastic bounce",
      durationMs: 280 * slowFactor,
      accent: "var(--cpk-yellow-fill)",
    },
  ];

  return (
    <div
      className={`cpk-root min-h-full w-full overflow-x-hidden ${scanlinesOn ? "cpk-scanlines" : ""}`}
    >
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-12">
        {/* Header */}
        <header className="mb-12">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <CyberBadge tone="yellow">
                <CyberMark className="h-3.5 w-3.5" />
                <span>TN-BRAND-076</span>
              </CyberBadge>
              <CyberBadge tone="crimson">
                <CyberIcon icon={ShieldAlert} size="xs" />
                <span>NIGHTNET // KIRA</span>
              </CyberBadge>
            </div>
            <CyberBarcodeTag code="V-2077 // BREACH" />
          </div>

          <div
            style={{ borderColor: "var(--cpk-rule-strong)" }}
            className="grid grid-cols-1 gap-5 border-t-2 border-b-2 py-6 md:grid-cols-12 md:items-end"
          >
            <div className="min-w-0 md:col-span-8">
              <p className="cpk-mono mb-1.5 text-[11px] font-bold tracking-[0.16em] uppercase text-[var(--cpk-cyan-text)]">
                {isZh ? "夜网接入终端 · 原语实验室" : "NIGHTNET // KIRA · PRIMITIVES LAB"}
              </p>
              <h1 className="cpk-display text-[clamp(2rem,4.8vw,3.4rem)] leading-[1.02] font-bold uppercase text-[var(--cpk-ink)]">
                {isZh ? "赛博霓虹切角 · 原语系统" : "Cyberpunk Acid — Chamfer Primitives"}
              </h1>
            </div>
            <div className="min-w-0 md:col-span-4 md:text-right">
              <div className="inline-flex items-center gap-2">
                <span className="cpk-mono text-[10px] font-bold uppercase text-[var(--cpk-ink-muted)]">
                  {isZh ? "扫描线滤镜" : "CRT SCANLINES"}
                </span>
                <CyberToggle
                  checked={scanlinesOn}
                  onChange={setScanlinesOn}
                  ariaLabel={isZh ? "切换扫描线纹理" : "Toggle scanline texture"}
                />
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--cpk-ink-muted)]">
                {isZh
                  ? "纯 CSS 45° 机械切角、电光黄/霓虹绯红/黑客青三原色与可交互入侵协议矩阵。"
                  : "Pure-CSS 45-degree chamfer polygons, high-voltage acid triad, glitch shears, and Breach Protocol matrix."}
              </p>
            </div>
          </div>
        </header>

        {/* SECTION 01: Interactive Breach Protocol Matrix & 7-State Boundaries */}
        <section className="mb-14">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <span className="cpk-mono text-[11px] font-bold tracking-[0.14em] uppercase text-[var(--cpk-cyan-text)]">
                {isZh
                  ? "01 · 45° 切角入侵协议矩阵与七态控件"
                  : "01 · BREACH PROTOCOL MATRIX & 7-STATE CONTROLS"}
              </span>
              <h2 className="cpk-display mt-1 text-2xl font-bold uppercase sm:text-3xl">
                {isZh
                  ? "实时破译十六进制矩阵与机械按钮边界"
                  : "Playable Hex Breach Matrix & Boundary Lab"}
              </h2>
            </div>

            <CyberTabs
              value={sector}
              onChange={setSector}
              options={[
                { value: "breach", code: "01", label: isZh ? "入侵矩阵" : "BREACH" },
                { value: "controls", code: "02", label: isZh ? "七态边界" : "7-STATES" },
                { value: "motion", code: "03", label: isZh ? "动效频谱" : "MOTION" },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <CyberChamferCard
              title={isZh ? "入侵协议 // 4×4 十六进制矩阵" : "BREACH PROTOCOL // 4×4 HEX MATRIX"}
              serial={sector === "breach" ? "ACTIVE · BUFFER_MAX: 04" : "BUFFER_MAX: 04"}
              tone={sector === "breach" ? "yellow" : "neutral"}
              hazard
              glitchOffset={sector === "breach"}
              className="lg:col-span-7"
            >
              <CyberBreachMatrix locale={locale} />
            </CyberChamferCard>

            <CyberChamferCard
              title={isZh ? "七态交互控件边界" : "7-STATE CONTROL BOUNDARIES"}
              serial={sector === "controls" ? "ACTIVE · ERR // LOAD" : "ERR // LOAD // LOCK"}
              tone={sector === "controls" ? "yellow" : "cyan"}
              glitchOffset={sector === "controls"}
              className="lg:col-span-5"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <CyberButton variant="yellow" tag="_01">
                    <CyberIcon icon={Zap} size="xs" />
                    <span>{isZh ? "注入木马" : "UPLOAD"}</span>
                  </CyberButton>
                  <CyberButton variant="crimson" tag="ICE">
                    <CyberIcon icon={ShieldAlert} size="xs" />
                    <span>{isZh ? "熔断回路" : "OVERHEAT"}</span>
                  </CyberButton>
                  <CyberButton variant="cyan" tag="RAM">
                    <CyberIcon icon={Scan} size="xs" />
                    <span>{isZh ? "扫描节点" : "PING"}</span>
                  </CyberButton>
                  <CyberButton variant="ghost">
                    <span>{isZh ? "取消链路" : "ABORT"}</span>
                  </CyberButton>
                  <CyberButton variant="yellow" loading>
                    <span>{isZh ? "破译中" : "DECRYPT"}</span>
                  </CyberButton>
                  <CyberButton variant="ghost" disabled>
                    <CyberIcon icon={Lock} size="xs" />
                    <span>{isZh ? "黑墙锁定" : "LOCKED"}</span>
                  </CyberButton>
                </div>

                <div style={{ borderColor: "var(--cpk-rule)" }} className="space-y-3 border-t pt-4">
                  <CyberLoader
                    size="sm"
                    label={isZh ? "正在穿透黑墙防火墙 ICE-9..." : "BYPASSING BLACKWALL ICE-9..."}
                  />
                  <CyberInput
                    label={
                      isZh ? "神经芯片序列号校验（Error 态示例）" : "NEURAL SHARD ID (ERROR STATE)"
                    }
                    value="INVALID-00"
                    readOnly
                    mono
                    error={
                      isZh
                        ? "芯片签名校验失败：必须以 KIRA- 开头并附带 4 位十六进制码。"
                        : "SHARD MISMATCH: ID must start with KIRA- followed by 4 hex digits."
                    }
                  />
                </div>
              </div>
            </CyberChamferCard>
          </div>
        </section>

        {/* SECTION 02: Dual-Voltage Acid Palette */}
        <section style={{ borderColor: "var(--cpk-rule)" }} className="mb-14 border-t pt-10">
          <div className="mb-5">
            <span className="cpk-mono text-[11px] font-bold tracking-[0.14em] uppercase text-[var(--cpk-cyan-text)]">
              {isZh ? "02 · 双电压酸色调色板" : "02 · DUAL-VOLTAGE ACID PALETTE"}
            </span>
            <h2 className="cpk-display mt-1 text-2xl font-bold uppercase sm:text-3xl">
              {isZh
                ? "暗夜黑客终端 × 高电压警示海报黄"
                : "Urban Night Void × High-Voltage Hazard Yellow"}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {SWATCHES.map((sw) => (
              <div
                key={sw.token}
                style={{
                  borderColor: "var(--cpk-rule-strong)",
                  backgroundColor: "var(--cpk-bg-surface)",
                }}
                className="cpk-chamfer-sm flex min-w-0 items-center gap-3.5 border p-4"
              >
                <span
                  style={{
                    backgroundColor: `var(${sw.token})`,
                    borderColor: "var(--cpk-rule-strong)",
                  }}
                  className="h-11 w-11 shrink-0 border"
                />
                <div className="min-w-0">
                  <div className="text-sm font-bold text-[var(--cpk-ink)]">{sw.label}</div>
                  <div className="cpk-mono text-[11px] font-bold text-[var(--cpk-cyan-text)]">
                    {sw.hex}
                  </div>
                  <div className="text-xs text-[var(--cpk-ink-muted)]">{sw.note}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 03: 1.75px Hardware Icon Matrix & Glitch Motion Lab */}
        <section style={{ borderColor: "var(--cpk-rule)" }} className="border-t pt-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <CyberChamferCard
              title={isZh ? "03 · 1.75PX 义体光学图标" : "03 · 1.75PX OPTICS ICON MATRIX"}
              serial="STROKE 1.75PX"
              tone="neutral"
              className="lg:col-span-6"
            >
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                {[
                  { icon: Terminal, label: "DECK" },
                  { icon: Cpu, label: "SHARD" },
                  { icon: Crosshair, label: "OPTICS" },
                  { icon: ShieldAlert, label: "ICE" },
                  { icon: Zap, label: "SHOCK" },
                  { icon: Radio, label: "HOLO" },
                  { icon: Wifi, label: "NET" },
                  { icon: Activity, label: "PULSE" },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{
                      borderColor: "var(--cpk-rule)",
                      backgroundColor: "var(--cpk-bg-elevated)",
                    }}
                    className="flex min-w-0 flex-col items-center justify-center gap-1.5 border py-3"
                  >
                    <CyberIcon
                      icon={item.icon}
                      size="md"
                      className="text-[var(--cpk-yellow-text)]"
                    />
                    <span className="cpk-mono text-[10px] font-bold text-[var(--cpk-ink-muted)]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </CyberChamferCard>

            <CyberChamferCard
              title={isZh ? "04 · 故障剪切与扫描动效" : "04 · GLITCH SHEAR & SCAN MOTION"}
              serial="ZERO BOUNCE"
              tone="crimson"
              className="lg:col-span-6"
            >
              <div className="mb-4 flex flex-wrap items-center justify-end gap-2">
                <CyberButton
                  size="sm"
                  variant="ghost"
                  onClick={() => setSlowFactor((f) => (f === 1 ? 2 : 1))}
                >
                  <CyberIcon icon={Sliders} size="xs" />
                  <span>{slowFactor === 2 ? "2× SLOW" : "1× REAL"}</span>
                </CyberButton>
                <CyberButton
                  size="sm"
                  variant="crimson"
                  onClick={() => {
                    setMotionOpen((v) => !v);
                    setMotionRun((r) => r + 1);
                  }}
                >
                  <CyberIcon icon={motionOpen ? RotateCcw : Play} size="xs" />
                  <span>{isZh ? "触发信号" : "TRIGGER"}</span>
                </CyberButton>
              </div>

              <div className="space-y-3.5">
                {MOTION_TRACKS.map((track) => (
                  <div key={`${track.id}-${motionRun}`} className="min-w-0">
                    <div className="mb-1 flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-[var(--cpk-ink)]">{track.label}</span>
                      <span className="cpk-mono font-bold text-[var(--cpk-cyan-text)]">
                        {track.code}
                      </span>
                    </div>
                    <div
                      style={{
                        borderColor: "var(--cpk-rule-strong)",
                        backgroundColor: "var(--cpk-bg-recessed)",
                      }}
                      className="h-5 w-full overflow-hidden border p-[2px]"
                    >
                      <div
                        style={{
                          backgroundColor: track.accent,
                          width: motionOpen ? "86%" : "10%",
                          transitionProperty: "width",
                          transitionDuration: `${track.durationMs}ms`,
                          transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
                        }}
                        className="h-full"
                      />
                    </div>
                    <div className="cpk-mono mt-0.5 text-[10px] text-[var(--cpk-ink-muted)]">
                      {track.spec}
                    </div>
                  </div>
                ))}
              </div>
            </CyberChamferCard>
          </div>
        </section>
      </div>
    </div>
  );
}

export default CyberpunkPrimitivesDemo;
