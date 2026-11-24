import { AlertCircle, Check, Copy, Grid3X3, Terminal } from "lucide-react";
import * as React from "react";

export type MgwLocale = "zh" | "en";
export type MgwBorderStyle = "single" | "double" | "unicode";
export type MgwTone = "neutral" | "link" | "ok" | "warn" | "err";
export type MgwDiagramKind = "architecture" | "tree" | "gantt" | "matrix";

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
      className={`inline-flex items-center border-2 px-1.5 py-0.5 text-xs leading-none font-bold ${className}`}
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
 * Live 1ch Column Drafting Ruler visualizing exact monospace character widths.
 */
export function MgwCharRuler({
  measureCh = 72,
  label,
  className = "",
}: {
  measureCh?: 60 | 72 | 80;
  label?: string;
  className?: string;
}) {
  const segments = Math.floor(measureCh / 10);
  const ticks = Array.from({ length: segments }, (_, i) => {
    const start = String(i * 10).padEnd(5, "·");
    const mid = String(i * 10 + 5).padEnd(5, "·");
    return `${start}${mid}`;
  }).join("");
  const tail = String(measureCh);

  return (
    <div
      className={`mgw-ruler-bar overflow-x-auto px-3 py-1.5 text-[11px] leading-none ${className}`}
    >
      <div className="mb-1 flex items-center justify-between gap-2 text-[10px] font-bold">
        <span className="text-[var(--mgw-ink)]">{label ?? "1ch CHARACTER COLUMN RULER"}</span>
        <span className="text-[var(--mgw-link)]">MEASURE = {measureCh}ch · 1lh = 1.5rem</span>
      </div>
      <div className="whitespace-pre text-[var(--mgw-ink-muted)] select-none">
        {ticks}
        <span className="font-bold text-[var(--mgw-link)]">▼{tail}</span>
      </div>
    </div>
  );
}

/**
 * Authentic the-monospace-web Specification Metadata Header Table.
 */
export function MgwSpecHeader({
  title,
  subtitle,
  version = "v1.04-RFC",
  license = "MIT / OPEN SPEC",
  measureCh = 72,
  gridOverlay,
  onToggleGrid,
  locale = "zh",
}: {
  title: string;
  subtitle: string;
  version?: string;
  license?: string;
  measureCh?: number;
  gridOverlay: boolean;
  onToggleGrid: (next: boolean) => void;
  locale?: MgwLocale;
}) {
  const isZh = locale === "zh";
  return (
    <div className="overflow-x-auto">
      <table
        style={{
          borderColor: "var(--mgw-border)",
          backgroundColor: "var(--mgw-bg-elevated)",
        }}
        className="w-full min-w-[560px] border-collapse border-2 text-left text-xs"
      >
        <tbody>
          <tr style={{ borderColor: "var(--mgw-border)" }} className="border-b-2">
            <td
              colSpan={2}
              rowSpan={2}
              style={{ borderColor: "var(--mgw-border)" }}
              className="border-r-2 p-3 align-top"
            >
              <div className="flex items-center gap-2">
                <MgwMonogram />
                <span className="text-base font-bold text-[var(--mgw-ink)] uppercase">{title}</span>
              </div>
              <div className="mt-1 text-xs text-[var(--mgw-ink-secondary)]">{subtitle}</div>
            </td>
            <td
              style={{
                borderColor: "var(--mgw-border)",
                backgroundColor: "var(--mgw-bg-surface)",
              }}
              className="border-r-2 px-3 py-1.5 font-bold"
            >
              {isZh ? "版本" : "VERSION"}
            </td>
            <td className="px-3 py-1.5 font-bold text-[var(--mgw-link)]">{version}</td>
          </tr>
          <tr style={{ borderColor: "var(--mgw-border)" }} className="border-b-2">
            <td
              style={{
                borderColor: "var(--mgw-border)",
                backgroundColor: "var(--mgw-bg-surface)",
              }}
              className="border-r-2 px-3 py-1.5 font-bold"
            >
              {isZh ? "许可" : "LICENSE"}
            </td>
            <td className="px-3 py-1.5 font-bold text-[var(--mgw-ok)]">{license}</td>
          </tr>
          <tr>
            <td
              style={{
                borderColor: "var(--mgw-border)",
                backgroundColor: "var(--mgw-bg-surface)",
              }}
              className="border-r-2 px-3 py-1.5 font-bold"
            >
              {isZh ? "栅格基准" : "GRID UNIT"}
            </td>
            <td style={{ borderColor: "var(--mgw-border)" }} className="border-r-2 px-3 py-1.5">
              1ch × 1.5rem · {measureCh}ch · 0px radius
            </td>
            <td
              style={{
                borderColor: "var(--mgw-border)",
                backgroundColor: "var(--mgw-bg-surface)",
              }}
              className="border-r-2 px-3 py-1.5 font-bold"
            >
              {isZh ? "标尺网格" : "DEBUG GRID"}
            </td>
            <td className="px-3 py-1.5">
              <MgwToggle
                checked={gridOverlay}
                onChange={onToggleGrid}
                label={gridOverlay ? "ON" : "OFF"}
              />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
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

const ASCII_DIAGRAMS: Record<
  MgwDiagramKind,
  { title: { zh: string; en: string }; caption: string; art: string }
> = {
  architecture: {
    title: { zh: "FIG 1. 盒模型拓扑", en: "FIG 1. BOX TOPOLOGY" },
    caption: "42ch × 11lh",
    art: `┌────────────────────────────────────────┐
│  SPEC HEADER TABLE   (2px SOLID RULE)  │
├───────────────────┬────────────────────┤
│  LEFT TREE RAIL   │  MAIN RFC LEDGER   │
│  ├── [ALL]        │  ┌────┬──────────┐ │
│  ├── [RATIFIED]   │  │ ID │ STATUS   │ │
│  └── [ERRATA]     │  ├────┼──────────┤ │
│                   │  │001 │ [OK]     │ │
│  MEASURE: 72ch    │  └────┴──────────┘ │
├───────────────────┴────────────────────┤
│  FOOTNOTES [1][2] · RADIUS: 0px        │
└────────────────────────────────────────┘`,
  },
  tree: {
    title: { zh: "FIG 2. 纯文本规范树", en: "FIG 2. DIRECTORY TREE" },
    caption: "40ch × 10lh",
    art: `monogrid-almanac/
├── 00-manifest.txt      [1ch × 1lh]
├── 01-typography.txt    [JetBrains Mono]
├── 02-primitives/
│   ├── box-double.txt   [4px double]
│   ├── ascii-meter.txt  [████████░░]
│   └── bracket-btn.txt  [ ACTION ]
└── 03-print-audit.txt   [600 DPI PRINT]`,
  },
  gantt: {
    title: { zh: "FIG 3. ASCII 里程碑甘特", en: "FIG 3. ASCII GANTT" },
    caption: "42ch × 9lh",
    art: `PHASE           | W1   W2   W3   W4   W5
────────────────┼─────────────────────────
01 GRID SPEC    | ██████████              
02 UNICODE BOX  |      ████████████       
03 CJK 2CH PAIR |           ██████████    
04 PRINT AUDIT  |                 ████████
────────────────┴─────────────────────────
STATUS: [RATIFIED] · DRIFT = 0.00px`,
  },
  matrix: {
    title: { zh: "FIG 4. 纸墨色值矩阵", en: "FIG 4. INK SPEC MATRIX" },
    caption: "42ch × 9lh",
    art: `┌──────────────┬───────────┬─────────────┐
│ SURFACE      │ INK HEX   │ PAPER ROLE  │
├──────────────┼───────────┼─────────────┤
│ #FFFFFF (LT) │ #111111   │ DRAFTING    │
│ #F5F5F2 (LT) │ #0044AA   │ HYPERTEXT   │
│ #0E0F0E (DK) │ #EDEDEB   │ GRAPHITE    │
│ #161816 (DK) │ #82BFFF   │ ANCHOR REF  │
└──────────────┴───────────┴─────────────┘`,
  },
};

/**
 * Interactive Unicode ASCII Schematic Viewer with Copy-to-Clipboard.
 */
export function MgwAsciiDiagram({
  initialKind = "architecture",
  locale = "zh",
}: {
  initialKind?: MgwDiagramKind;
  locale?: MgwLocale;
}) {
  const isZh = locale === "zh";
  const [kind, setKind] = React.useState<MgwDiagramKind>(initialKind);
  const [copied, setCopied] = React.useState(false);

  const current = ASCII_DIAGRAMS[kind];

  const handleCopy = () => {
    setCopied(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(current.art);
    }
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      style={{
        borderColor: "var(--mgw-border)",
        backgroundColor: "var(--mgw-bg-sunken)",
      }}
      className="min-w-0 border-2"
    >
      <div
        style={{
          borderColor: "var(--mgw-border)",
          backgroundColor: "var(--mgw-bg-surface)",
        }}
        className="flex flex-wrap items-center justify-between gap-2 border-b-2 px-3 py-2 text-xs"
      >
        <div className="flex flex-wrap gap-1">
          {(["architecture", "tree", "gantt", "matrix"] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setKind(k)}
              style={{
                borderColor: "var(--mgw-border)",
                backgroundColor: kind === k ? "var(--mgw-ink)" : "var(--mgw-bg)",
                color: kind === k ? "var(--mgw-on-ink)" : "var(--mgw-ink)",
              }}
              className="cursor-pointer border px-1.5 py-0.5 text-[10.5px] font-bold uppercase focus-visible:outline-2 focus-visible:outline-[var(--mgw-focus)]"
            >
              {k.slice(0, 4)}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          style={{
            borderColor: "var(--mgw-border)",
            backgroundColor: "var(--mgw-bg)",
            color: "var(--mgw-link)",
          }}
          className="inline-flex cursor-pointer items-center gap-1 border px-1.5 py-0.5 text-[10.5px] font-bold uppercase focus-visible:outline-2 focus-visible:outline-[var(--mgw-focus)]"
        >
          <MgwIcon icon={copied ? Check : Copy} size="xs" />
          <span>{copied ? (isZh ? "已复制" : "COPIED") : "COPY TXT"}</span>
        </button>
      </div>

      <div className="overflow-x-auto p-3">
        <div className="mb-1.5 flex items-center justify-between gap-2 text-[11px] font-bold">
          <span className="text-[var(--mgw-link)]">
            {isZh ? current.title.zh : current.title.en}
          </span>
          <span className="text-[var(--mgw-ink-muted)]">{current.caption}</span>
        </div>
        <pre className="m-0 text-[11px] leading-[1.38] text-[var(--mgw-ink)]">{current.art}</pre>
      </div>
    </div>
  );
}

/**
 * Pure Unicode Block-Element Sparkline (▁▂▃▄▅▆▇█).
 */
export function MgwAsciiSparkline({
  values,
  label,
  unit = "%",
}: {
  values: number[];
  label: string;
  unit?: string;
}) {
  const blocks = ["▁", "▂", "▃", "▄", "▅", "▆", "▇", "█"];
  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  const span = max - min || 1;
  const glyphs = values
    .map((v) => {
      const idx = Math.round(((v - min) / span) * (blocks.length - 1));
      return blocks[Math.max(0, Math.min(blocks.length - 1, idx))];
    })
    .join("");
  const latest = values[values.length - 1] ?? 0;

  return (
    <div
      style={{
        borderColor: "var(--mgw-border)",
        backgroundColor: "var(--mgw-bg-surface)",
      }}
      className="flex flex-wrap items-center justify-between gap-2 border-2 px-3 py-2 text-xs"
    >
      <span className="font-bold text-[var(--mgw-ink)]">{label}</span>
      <span className="tracking-[0.12em] text-[var(--mgw-link)]">{glyphs}</span>
      <span className="font-bold text-[var(--mgw-ok)]">
        {latest}
        {unit}
      </span>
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
        "inline-flex cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap select-none",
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
          className="mb-1 block text-xs font-bold text-[var(--mgw-ink)] uppercase"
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
      className={`inline-flex items-center gap-1 border px-1.5 py-0.5 text-[11px] font-bold whitespace-nowrap uppercase ${className}`}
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
            className="cursor-pointer border-2 px-2.5 py-1 text-xs font-bold whitespace-nowrap uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mgw-focus)]"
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
 * Full Interactive Primitives Lab for Monospace Grid Web (TN-THEME-061).
 */
export function MonospaceGridWebPrimitivesDemo({ locale = "zh" }: { locale?: MgwLocale } = {}) {
  const isZh = locale === "zh";
  const [showGrid, setShowGrid] = React.useState(true);
  const [borderStyle, setBorderStyle] = React.useState<MgwBorderStyle>("unicode");
  const [measureCh, setMeasureCh] = React.useState<60 | 72 | 80>(72);
  const [activeTab, setActiveTab] = React.useState<"boxes" | "diagrams" | "controls" | "rhythm">(
    "boxes"
  );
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
    { token: "--mgw-warn", label: isZh ? "草案赭金" : "Draft Ochre", hex: "#7D4700 / #F2BE6B" },
    { token: "--mgw-err", label: isZh ? "勘误铁锈红" : "Errata Rust", hex: "#992416 / #FF9485" },
  ];

  return (
    <div
      className={`mgw-root min-h-full w-full overflow-x-hidden ${showGrid ? "mgw-grid-debug" : ""}`}
    >
      <div className="mx-auto max-w-[1140px] space-y-6 px-4 py-6 sm:px-8 sm:py-8">
        <MgwSpecHeader
          title={isZh ? "等宽格志 · 1ch × 1lh 原语实验室" : "MONOGRID ALMANAC · PRIMITIVES LAB"}
          subtitle={
            isZh
              ? "零圆角、零阴影、严格整数字符单元与 Unicode 框线规范组件套件"
              : "Zero-radius, zero-shadow integer character-cell & Unicode box specification primitives"
          }
          version="TN-THEME-061"
          measureCh={measureCh}
          gridOverlay={showGrid}
          onToggleGrid={setShowGrid}
          locale={locale}
        />

        <MgwCharRuler
          measureCh={measureCh}
          label={isZh ? "活动栏宽标尺 (1ch 刻度)" : "LIVE MEASURE RULER (1ch INCREMENTS)"}
        />

        <MgwBox
          borderStyle={borderStyle}
          title={
            isZh
              ? "PRIMITIVES LAB // 框线、图表、控件与阶跃光标"
              : "PRIMITIVES LAB // BOXES, SCHEMATICS, INPUTS & RHYTHM"
          }
          meta={`BORDER=${borderStyle.toUpperCase()} · ${measureCh}ch`}
        >
          <div className="space-y-6">
            {/* Live Border Style & Measure Bar */}
            <div
              style={{
                borderColor: "var(--mgw-border)",
                backgroundColor: "var(--mgw-bg-surface)",
              }}
              className="flex flex-wrap items-center justify-between gap-3 border-2 px-3 py-2 text-xs"
            >
              <div className="flex flex-wrap items-center gap-2">
                <MgwIcon icon={Grid3X3} size="xs" />
                <span className="font-bold">{isZh ? "框线:" : "FRAME:"}</span>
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
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-bold text-[var(--mgw-ink-muted)]">
                  {isZh ? "栏宽:" : "MEASURE:"}
                </span>
                {([60, 72, 80] as const).map((ch) => (
                  <MgwButton
                    key={ch}
                    size="sm"
                    variant={measureCh === ch ? "solid" : "outline"}
                    onClick={() => setMeasureCh(ch)}
                  >
                    {ch}ch
                  </MgwButton>
                ))}
              </div>
            </div>

            {/* 01 Palette */}
            <section className="space-y-2">
              <div className="text-xs font-bold text-[var(--mgw-ink)] uppercase">
                {isZh ? "## 01. 工程纸墨与石墨色阶" : "## 01. DRAFTING PAPER & GRAPHITE INK"}
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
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

            {/* 02 Interactive Lab Tabs */}
            <section className="space-y-4">
              <MgwTabs
                value={activeTab}
                onChange={setActiveTab}
                options={[
                  { value: "boxes", label: isZh ? "框线与计量" : "BOXES & METERS" },
                  { value: "diagrams", label: isZh ? "ASCII 图谱" : "ASCII DIAGRAMS" },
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
                    <MgwAsciiSparkline
                      label={isZh ? "单元格对齐率" : "CELL ALIGNMENT"}
                      values={[72, 76, 80, 84, 88, 92, 96, meterPct]}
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
                      <MgwButton size="sm" variant="link">
                        {isZh ? "超文本锚点" : "HYPERTEXT LINK"}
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
                    className="min-w-0 space-y-3 border-2 p-3 text-xs"
                  >
                    <div className="font-bold text-[var(--mgw-ink)]">
                      {isZh ? "语义标签与键盘标记（零圆角）" : "SEMANTIC TAGS & KEY TOKENS (0PX)"}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <MgwTag tone="neutral">SPEC-01</MgwTag>
                      <MgwTag tone="link">HYPERTEXT</MgwTag>
                      <MgwTag tone="ok">RATIFIED</MgwTag>
                      <MgwTag tone="warn">DRAFT</MgwTag>
                      <MgwTag tone="err">ERRATA</MgwTag>
                    </div>
                    <div className="border-t border-[var(--mgw-border-subtle)] pt-2 text-[var(--mgw-ink-secondary)]">
                      {isZh ? "快捷键：" : "KEYS: "}
                      <span className="mgw-kbd">g</span> <span className="mgw-kbd">tab</span>{" "}
                      <span className="mgw-kbd">enter</span> <span className="mgw-kbd">esc</span>
                    </div>
                  </div>
                </div>
              ) : null}

              {activeTab === "diagrams" ? <MgwAsciiDiagram locale={locale} /> : null}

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
├── 00-spec.txt      [1ch x 1lh · 60ms steps(2)]
├── 01-unicode.txt   [┌─┬─┐ / ├─┼─┤ / └─┴─┘]
├── 02-measure.txt   [${measureCh}ch max-inline-size]
└── 03-wcag-aa.txt   [#111111 paper / #ededeb graphite] `}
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
