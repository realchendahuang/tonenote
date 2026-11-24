import {
  Activity,
  AlertCircle,
  Braces,
  Check,
  Code2,
  Command,
  Cpu,
  FileCode2,
  GitBranch,
  Layers,
  Play,
  RotateCcw,
  Sliders,
  Terminal,
  Zap,
} from "lucide-react";
import * as React from "react";

export type MnkLocale = "zh" | "en";
export type MnkHueId = "lime" | "magenta" | "cyan" | "amber";
export type MnkIconSize = "xs" | "sm" | "md" | "lg";

export type MnkSyntaxTone =
  | "plain"
  | "lime"
  | "magenta"
  | "cyan"
  | "amber"
  | "violet"
  | "straw"
  | "muted"
  | "accent";

export interface MnkCodeToken {
  text: string;
  tone?: MnkSyntaxTone;
  italic?: boolean;
}

export interface MnkCodeLine {
  tokens: MnkCodeToken[];
  active?: boolean;
  cursor?: boolean;
}

export function mnkHueClass(hue: MnkHueId): string {
  return `mnk-accent-${hue}`;
}

/**
 * Clean-room dual-cursor bracket emblem for TextCraft Studio.
 */
export function MnkBracketMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect
        x="2"
        y="2"
        width="32"
        height="32"
        rx="6"
        fill="var(--mnk-bg-deep)"
        stroke="var(--mnk-border-strong)"
        strokeWidth="1.5"
      />
      <path
        d="M12.5 11L7.5 18L12.5 25"
        stroke="var(--mnk-magenta)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M23.5 11L28.5 18L23.5 25"
        stroke="var(--mnk-cyan)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="19.5"
        y1="10.5"
        x2="16.5"
        y2="25.5"
        stroke="var(--mnk-lime)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="18" cy="29.5" r="1.4" fill="var(--mnk-amber)" />
    </svg>
  );
}

const MNK_ICON_SPEC: Record<MnkIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.75 },
  sm: { px: 16, stroke: 1.65 },
  md: { px: 18, stroke: 1.65 },
  lg: { px: 22, stroke: 1.55 },
};

export function MnkIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: MnkIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = MNK_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function MnkLoader({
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
      className={`mnk-mono inline-flex items-center gap-2 text-xs text-[var(--mnk-accent-text)] ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`mnk-spin shrink-0 ${dim}`}
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeOpacity="0.24"
          strokeWidth="2.3"
        />
        <path
          d="M12 3a9 9 0 0 1 8.5 6"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
      </svg>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

export interface MnkButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "accent" | "lime" | "magenta" | "cyan" | "amber" | "tray" | "outline";
  size?: "sm" | "md";
  loading?: boolean;
}

export function MnkButton({
  variant = "accent",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: MnkButtonProps) {
  const sizeClass = size === "sm" ? "h-8 px-3 text-xs" : "h-10 px-4 text-xs";

  const variantClass: Record<NonNullable<MnkButtonProps["variant"]>, string> = {
    accent:
      "border border-[var(--mnk-accent-fill)] bg-[var(--mnk-accent-fill)] text-[var(--mnk-on-accent)] hover:opacity-92",
    lime: "border border-[var(--mnk-lime-fill)] bg-[var(--mnk-lime-fill)] text-[var(--mnk-on-lime)] hover:opacity-92",
    magenta:
      "border border-[var(--mnk-magenta-fill)] bg-[var(--mnk-magenta-fill)] text-[var(--mnk-on-magenta)] hover:opacity-92",
    cyan: "border border-[var(--mnk-cyan-fill)] bg-[var(--mnk-cyan-fill)] text-[var(--mnk-on-cyan)] hover:opacity-92",
    amber:
      "border border-[var(--mnk-amber-fill)] bg-[var(--mnk-amber-fill)] text-[var(--mnk-on-amber)] hover:opacity-92",
    tray: "border border-[var(--mnk-border-strong)] bg-[var(--mnk-bg-surface)] text-[var(--mnk-ink)] hover:border-[var(--mnk-accent)] hover:text-[var(--mnk-accent-text)]",
    outline:
      "border border-[var(--mnk-border-strong)] bg-transparent text-[var(--mnk-ink)] hover:border-[var(--mnk-accent)] hover:text-[var(--mnk-accent-text)]",
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{ borderRadius: "var(--mnk-radius-ctrl)" }}
      className={[
        "mnk-transition inline-flex cursor-pointer select-none items-center justify-center gap-1.5 font-semibold whitespace-nowrap",
        variantClass[variant],
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mnk-accent)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <MnkLoader size="xs" className="text-current" /> : null}
      {children}
    </button>
  );
}

export function MnkBadge({
  children,
  tone = "accent",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "accent" | "lime" | "magenta" | "cyan" | "amber" | "violet" | "straw" | "muted";
  className?: string;
}) {
  const toneStyles: Record<typeof tone, React.CSSProperties> = {
    accent: {
      borderColor: "var(--mnk-accent)",
      backgroundColor: "var(--mnk-accent-soft)",
      color: "var(--mnk-accent-text)",
    },
    lime: {
      borderColor: "var(--mnk-lime)",
      backgroundColor: "var(--mnk-lime-soft)",
      color: "var(--mnk-lime-text)",
    },
    magenta: {
      borderColor: "var(--mnk-magenta)",
      backgroundColor: "var(--mnk-magenta-soft)",
      color: "var(--mnk-magenta-text)",
    },
    cyan: {
      borderColor: "var(--mnk-cyan)",
      backgroundColor: "var(--mnk-cyan-soft)",
      color: "var(--mnk-cyan-text)",
    },
    amber: {
      borderColor: "var(--mnk-amber)",
      backgroundColor: "var(--mnk-amber-soft)",
      color: "var(--mnk-amber-text)",
    },
    violet: {
      borderColor: "var(--mnk-violet)",
      backgroundColor: "var(--mnk-violet-soft)",
      color: "var(--mnk-violet-text)",
    },
    straw: {
      borderColor: "var(--mnk-straw)",
      backgroundColor: "var(--mnk-straw-soft)",
      color: "var(--mnk-straw-text)",
    },
    muted: {
      borderColor: "var(--mnk-border-strong)",
      backgroundColor: "var(--mnk-bg-surface)",
      color: "var(--mnk-ink-muted)",
    },
  };

  return (
    <span
      style={{ ...toneStyles[tone], borderRadius: "var(--mnk-radius-pill)" }}
      className={`mnk-mono inline-flex items-center gap-1 border px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.04em] whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

export interface MnkInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helper?: string;
  error?: string;
}

export function MnkInput({ label, helper, error, id, className = "", ...props }: MnkInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errId = `${inputId}-err`;

  return (
    <div className="min-w-0 space-y-1.5">
      {label ? (
        <label htmlFor={inputId} className="block text-xs font-semibold text-[var(--mnk-ink-sub)]">
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : undefined}
        style={{
          borderRadius: "var(--mnk-radius-ctrl)",
          borderColor: error ? "var(--mnk-magenta)" : "var(--mnk-border-strong)",
        }}
        className={[
          "mnk-transition h-10 w-full min-w-0 border bg-[var(--mnk-bg-deep)] px-3 text-sm text-[var(--mnk-ink)] placeholder:text-[var(--mnk-ink-muted)]",
          "hover:border-[var(--mnk-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mnk-accent)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          className="flex items-center gap-1.5 text-xs font-medium text-[var(--mnk-magenta-text)]"
        >
          <MnkIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : helper ? (
        <p className="text-xs text-[var(--mnk-ink-muted)]">{helper}</p>
      ) : null}
    </div>
  );
}

export function MnkToggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-1.5">
      <div className="min-w-0">
        <div className="text-sm font-semibold text-[var(--mnk-ink)]">{label}</div>
        {description ? (
          <p className="mt-0.5 text-xs leading-relaxed text-[var(--mnk-ink-muted)]">
            {description}
          </p>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        style={{
          borderColor: checked ? "var(--mnk-accent)" : "var(--mnk-border-strong)",
          backgroundColor: checked ? "var(--mnk-accent-soft)" : "var(--mnk-bg-deep)",
          borderRadius: "var(--mnk-radius-pill)",
        }}
        className="mnk-transition relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mnk-accent)]"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--mnk-accent-fill)" : "var(--mnk-ink-muted)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
          }}
          className="mnk-transition block h-4 w-4 rounded-full"
        />
      </button>
    </div>
  );
}

export function MnkTabs<T extends string>({
  items,
  value,
  onChange,
  ariaLabel = "Editor tabs",
}: {
  items: Array<{ id: T; label: string }>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      style={{ borderRadius: "var(--mnk-radius-card)" }}
      className="inline-flex max-w-full flex-wrap items-center gap-1 border border-[var(--mnk-border)] bg-[var(--mnk-bg-surface)] p-1"
    >
      {items.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            style={{
              borderRadius: "var(--mnk-radius-ctrl)",
              backgroundColor: active ? "var(--mnk-accent-fill)" : "transparent",
              color: active ? "var(--mnk-on-accent)" : "var(--mnk-ink-sub)",
            }}
            className="mnk-transition cursor-pointer px-3 py-1.5 text-xs font-semibold whitespace-nowrap hover:text-[var(--mnk-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mnk-accent)]"
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

const MNK_HUE_OPTIONS: Array<{
  id: MnkHueId;
  zh: string;
  en: string;
  swatchVar: string;
}> = [
  { id: "lime", zh: "鲜青柠", en: "Vivid Lime", swatchVar: "var(--mnk-lime)" },
  { id: "magenta", zh: "热品红", en: "Hot Magenta", swatchVar: "var(--mnk-magenta)" },
  { id: "cyan", zh: "电光青", en: "Electric Cyan", swatchVar: "var(--mnk-cyan)" },
  { id: "amber", zh: "暖琥珀", en: "Warm Amber", swatchVar: "var(--mnk-amber)" },
];

export function MnkSpectrumPicker({
  value,
  onChange,
  locale = "zh",
}: {
  value: MnkHueId;
  onChange: (next: MnkHueId) => void;
  locale?: MnkLocale;
}) {
  const isZh = locale === "zh";
  return (
    <div
      role="radiogroup"
      aria-label={isZh ? "莫诺凯语法主色" : "Monokai syntax accent"}
      className="flex flex-wrap items-center gap-1.5"
    >
      {MNK_HUE_OPTIONS.map((opt) => {
        const selected = opt.id === value;
        return (
          <button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(opt.id)}
            style={{
              borderRadius: "var(--mnk-radius-pill)",
              borderColor: selected ? "var(--mnk-accent)" : "var(--mnk-border)",
              backgroundColor: selected ? "var(--mnk-accent-soft)" : "var(--mnk-bg-surface)",
              color: selected ? "var(--mnk-accent-text)" : "var(--mnk-ink-sub)",
            }}
            className="mnk-transition inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mnk-accent)]"
          >
            <span
              style={{ backgroundColor: opt.swatchVar }}
              className="h-2.5 w-2.5 rounded-full"
              aria-hidden="true"
            />
            <span>{isZh ? opt.zh : opt.en}</span>
          </button>
        );
      })}
    </div>
  );
}

const MNK_TONE_VAR: Record<MnkSyntaxTone, string> = {
  plain: "var(--mnk-ink)",
  lime: "var(--mnk-lime-text)",
  magenta: "var(--mnk-magenta-text)",
  cyan: "var(--mnk-cyan-text)",
  amber: "var(--mnk-amber-text)",
  violet: "var(--mnk-violet-text)",
  straw: "var(--mnk-straw-text)",
  muted: "var(--mnk-ink-muted)",
  accent: "var(--mnk-accent-text)",
};

const MINIMAP_BARS = [
  { w: "86%", c: "var(--mnk-magenta)" },
  { w: "62%", c: "var(--mnk-cyan)" },
  { w: "94%", c: "var(--mnk-lime)" },
  { w: "74%", c: "var(--mnk-straw)" },
  { w: "58%", c: "var(--mnk-amber)" },
  { w: "80%", c: "var(--mnk-violet)" },
  { w: "45%", c: "var(--mnk-ink-muted)" },
];

export function MnkEditorWindow({
  file,
  lines,
  showMinimap = true,
  italicTypes = true,
  statusLeft = "Monokai Classic · Spaces: 2",
  statusRight = "UTF-8 · LF",
}: {
  file: string;
  lines: MnkCodeLine[];
  showMinimap?: boolean;
  italicTypes?: boolean;
  statusLeft?: string;
  statusRight?: string;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--mnk-bg)",
        borderColor: "var(--mnk-border-strong)",
        borderRadius: "var(--mnk-radius-card)",
      }}
      className="min-w-0 overflow-hidden border"
    >
      {/* Classic Editor Tab Bar */}
      <div
        style={{
          backgroundColor: "var(--mnk-bg-deep)",
          borderColor: "var(--mnk-border)",
        }}
        className="flex items-center justify-between gap-2 border-b px-3 pt-2"
      >
        <div className="flex min-w-0 items-center gap-1.5">
          <span
            style={{
              backgroundColor: "var(--mnk-bg)",
              borderColor: "var(--mnk-border)",
            }}
            className="mnk-mono inline-flex max-w-[220px] items-center gap-1.5 truncate rounded-t-[4px] border border-b-0 px-2.5 py-1 text-xs font-semibold text-[var(--mnk-ink)]"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--mnk-accent)]" />
            <span className="truncate">{file}</span>
          </span>
        </div>
        <span className="mnk-mono mb-1 shrink-0 text-[10px] font-semibold text-[var(--mnk-ink-muted)]">
          TEXTMATE
        </span>
      </div>

      {/* Main Code Plane + Optional Right Minimap */}
      <div className="flex items-stretch">
        <div className="min-w-0 flex-1 overflow-x-auto py-3">
          <div className="mnk-mono min-w-max space-y-0.5 text-[12px] leading-[1.75]">
            {lines.map((line, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: line.active ? "var(--mnk-bg-active)" : "transparent",
                  borderLeftColor: line.cursor ? "var(--mnk-accent)" : "transparent",
                }}
                className="flex items-baseline gap-3 border-l-2 px-3"
              >
                <span className="w-5 shrink-0 select-none text-right text-[11px] text-[var(--mnk-ink-muted)]">
                  {idx + 1}
                </span>
                <div className="whitespace-pre">
                  {line.tokens.map((tok, tIdx) => (
                    <span
                      key={tIdx}
                      style={{ color: MNK_TONE_VAR[tok.tone ?? "plain"] }}
                      className={italicTypes && tok.italic ? "italic" : ""}
                    >
                      {tok.text}
                    </span>
                  ))}
                  {line.cursor ? (
                    <span
                      className="mnk-caret-blink ml-0.5 inline-block h-3.5 w-[2px] align-middle bg-[var(--mnk-accent)]"
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>

        {showMinimap ? (
          <div
            style={{
              backgroundColor: "var(--mnk-bg-deep)",
              borderColor: "var(--mnk-border-faint)",
            }}
            className="hidden w-12 shrink-0 flex-col gap-1.5 border-l px-2 py-3 sm:flex"
            aria-hidden="true"
          >
            {MINIMAP_BARS.map((bar, idx) => (
              <span
                key={idx}
                style={{ width: bar.w, backgroundColor: bar.c }}
                className="h-[3px] rounded-[1px] opacity-85"
              />
            ))}
          </div>
        ) : null}
      </div>

      {/* Bottom Native Status Bar */}
      <div
        style={{
          backgroundColor: "var(--mnk-bg-deep)",
          borderColor: "var(--mnk-border)",
        }}
        className="mnk-mono flex flex-wrap items-center justify-between gap-2 border-t px-3.5 py-1.5 text-[10px] font-semibold"
      >
        <span className="text-[var(--mnk-accent-text)]">{statusLeft}</span>
        <span className="text-[var(--mnk-ink-muted)]">{statusRight}</span>
      </div>
    </div>
  );
}

const SWATCH_LEDGER = [
  { token: "--mnk-bg", dark: "#272822", light: "#fafafa", label: { zh: "主画布", en: "Canvas" } },
  {
    token: "--mnk-bg-deep",
    dark: "#1e1f1c",
    light: "#f0f0ec",
    label: { zh: "深侧栏槽", en: "Gutter" },
  },
  {
    token: "--mnk-bg-card",
    dark: "#2d2e27",
    light: "#ffffff",
    label: { zh: "面板卡片", en: "Card" },
  },
  {
    token: "--mnk-bg-active",
    dark: "#3e3d32",
    light: "#e7e7e0",
    label: { zh: "选中行", en: "Selection" },
  },
  {
    token: "--mnk-lime-fill",
    dark: "#a6e22e",
    light: "#436606",
    label: { zh: "鲜青柠", en: "Vivid Lime" },
  },
  {
    token: "--mnk-magenta-fill",
    dark: "#c91456",
    light: "#b0124b",
    label: { zh: "热品红", en: "Hot Magenta" },
  },
  {
    token: "--mnk-cyan-fill",
    dark: "#66d9ef",
    light: "#0b677a",
    label: { zh: "电光青", en: "Electric Cyan" },
  },
  {
    token: "--mnk-amber-fill",
    dark: "#fd971f",
    light: "#8c4500",
    label: { zh: "暖琥珀", en: "Warm Amber" },
  },
];

const LAB_SNIPPET: MnkCodeLine[] = [
  { tokens: [{ text: "// TextCraft · Monokai Classic Base16 Grammar", tone: "muted" }] },
  {
    tokens: [
      { text: "export ", tone: "magenta" },
      { text: "interface ", tone: "cyan", italic: true },
      { text: "GrammarScope ", tone: "lime" },
      { text: "{", tone: "plain" },
    ],
  },
  {
    active: true,
    cursor: true,
    tokens: [
      { text: "  background", tone: "amber", italic: true },
      { text: ": ", tone: "magenta" },
      { text: '"#272822"', tone: "straw" },
      { text: "; ", tone: "plain" },
      { text: "italicTypes", tone: "amber", italic: true },
      { text: ": ", tone: "magenta" },
      { text: "true", tone: "violet" },
      { text: ";", tone: "plain" },
    ],
  },
  { tokens: [{ text: "}", tone: "plain" }] },
];

export default function MonokaiPrimitivesLab({ locale = "zh" }: { locale?: MnkLocale }) {
  const isZh = locale === "zh";
  const [hue, setHue] = React.useState<MnkHueId>("lime");
  const [italicTypes, setItalicTypes] = React.useState(true);
  const [tab, setTab] = React.useState<"controls" | "inputs" | "motion">("controls");
  const [simLoading, setSimLoading] = React.useState(false);
  const [scopeInput, setScopeInput] = React.useState("source.ts");
  const [scopeErr, setScopeErr] = React.useState("");

  const handleCompileTest = () => {
    setSimLoading(true);
    window.setTimeout(() => setSimLoading(false), 600);
  };

  const handleScopeChange = (val: string) => {
    setScopeInput(val);
    if (val.trim().length > 0 && !val.includes(".")) {
      setScopeErr(
        isZh
          ? "TextMate 作用域需包含命名空间分隔符（如 source.ts）。"
          : "TextMate scope must include a dot separator (e.g. source.ts)."
      );
    } else {
      setScopeErr("");
    }
  };

  return (
    <div className={`mnk-root ${mnkHueClass(hue)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1200px] space-y-8 px-4 py-8 sm:px-8 sm:py-10">
        {/* Header Bar */}
        <div className="mnk-card flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <MnkBracketMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="mnk-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--mnk-accent-text)] uppercase">
                TN-THEME-068 · TEXTCRAFT STUDIO
              </div>
              <h1 className="mnk-display truncate text-xl font-bold text-[var(--mnk-ink)] sm:text-2xl">
                {isZh ? "经典莫诺凯原语实验室" : "Monokai Classic Primitives Lab"}
              </h1>
            </div>
          </div>
          <MnkSpectrumPicker value={hue} onChange={setHue} locale={locale} />
        </div>

        {/* Editor Showcase + Swatch Ledger */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-3 lg:col-span-6">
            <MnkEditorWindow
              file="grammar/monokai.ts"
              lines={LAB_SNIPPET}
              italicTypes={italicTypes}
              statusLeft={`SPECTRUM: ${hue.toUpperCase()} · MULTI-CURSOR`}
              statusRight="WCAG 2.1 AA >= 4.5:1"
            />
            <div className="mnk-card px-4 py-2">
              <MnkToggle
                checked={italicTypes}
                onChange={setItalicTypes}
                label={
                  isZh
                    ? "经典斜体类型与参数（IBM Plex Mono Italic）"
                    : "Classic Italic Types & Params"
                }
                description={
                  isZh
                    ? "还原 TextMate / Sublime 标志性的斜体电光青 storage.type 与暖琥珀参数风格。"
                    : "Honors TextMate's iconic italic cyan storage.type and amber parameter accents."
                }
              />
            </div>
          </div>

          <div className="mnk-card min-w-0 space-y-4 p-4 sm:p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="mnk-display text-lg font-bold text-[var(--mnk-ink)]">
                {isZh ? "暖炭黑 / 浅稿纸双极色板" : "Charcoal & Paper Swatch Ledger"}
              </h2>
              <MnkBadge tone="lime">{isZh ? "明暗全量 >= 4.5:1" : "ALL PAIRS >= 4.5:1"}</MnkBadge>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {SWATCH_LEDGER.map((sw) => (
                <div key={sw.token} className="mnk-tray flex items-center gap-2.5 p-2.5">
                  <span
                    style={{ backgroundColor: `var(${sw.token})` }}
                    className="h-7 w-7 shrink-0 rounded-[4px] border border-[var(--mnk-border-strong)]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <div className="truncate text-xs font-semibold text-[var(--mnk-ink)]">
                      {isZh ? sw.label.zh : sw.label.en}
                    </div>
                    <div className="mnk-mono truncate text-[10px] text-[var(--mnk-ink-muted)]">
                      {sw.dark} / {sw.light}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 7-State Controls & Motion Sheet */}
        <section className="mnk-card space-y-5 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="mnk-display text-lg font-bold text-[var(--mnk-ink)]">
              {isZh ? "七态原生控件与动效标尺" : "7-State Native Controls & Motion"}
            </h2>
            <MnkTabs
              value={tab}
              onChange={setTab}
              ariaLabel={isZh ? "原语分类" : "Primitives sections"}
              items={[
                { id: "controls", label: isZh ? "按钮与徽章" : "Buttons & Badges" },
                { id: "inputs", label: isZh ? "输入与校验" : "Inputs & Alerts" },
                { id: "motion", label: isZh ? "图标与节拍" : "Icons & Timing" },
              ]}
            />
          </div>

          {tab === "controls" ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <MnkButton variant="accent">
                  <MnkIcon icon={Play} size="xs" />
                  {isZh ? "当前光谱主按钮" : "Active Spectrum"}
                </MnkButton>
                <MnkButton variant="magenta">{isZh ? "热品红" : "Hot Magenta"}</MnkButton>
                <MnkButton variant="cyan">{isZh ? "电光青" : "Electric Cyan"}</MnkButton>
                <MnkButton variant="amber">{isZh ? "暖琥珀" : "Warm Amber"}</MnkButton>
                <MnkButton variant="tray">{isZh ? "托盘表面" : "Tray Surface"}</MnkButton>
                <MnkButton variant="outline">{isZh ? "描边命令" : "Outline Cmd"}</MnkButton>
                <MnkButton variant="accent" loading={simLoading} onClick={handleCompileTest}>
                  {simLoading
                    ? isZh
                      ? "编译中"
                      : "Building"
                    : isZh
                      ? "测试加载态"
                      : "Test Loading"}
                </MnkButton>
                <MnkButton variant="tray" disabled>
                  {isZh ? "禁用态" : "Disabled"}
                </MnkButton>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <MnkBadge tone="lime">ENTITY.FUNCTION</MnkBadge>
                <MnkBadge tone="magenta">KEYWORD.CONTROL</MnkBadge>
                <MnkBadge tone="cyan">STORAGE.TYPE</MnkBadge>
                <MnkBadge tone="amber">VARIABLE.PARAM</MnkBadge>
                <MnkBadge tone="violet">CONSTANT.NUMERIC</MnkBadge>
                <MnkBadge tone="straw">STRING.QUOTED</MnkBadge>
                <MnkBadge tone="muted">COMMENT.LINE</MnkBadge>
              </div>
            </div>
          ) : null}

          {tab === "inputs" ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <MnkInput
                label={
                  isZh
                    ? "TextMate 作用域选择器（去掉小数点触发告警）"
                    : "TextMate Scope (remove dot for alert)"
                }
                value={scopeInput}
                onChange={(e) => handleScopeChange(e.target.value)}
                error={scopeErr}
                helper={
                  isZh
                    ? "遵循 aria-invalid 与 role=alert 无障碍报错规范"
                    : "Implements aria-invalid and role=alert"
                }
              />
              <div className="mnk-tray flex flex-col justify-between gap-3 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[var(--mnk-ink)]">
                    {isZh ? "校验状态演示" : "Validation Preview"}
                  </span>
                  <MnkBadge tone={scopeErr ? "magenta" : "lime"}>
                    {scopeErr ? (isZh ? "格式错误" : "ERROR") : isZh ? "有效作用域" : "VALID"}
                  </MnkBadge>
                </div>
                <div className="flex flex-wrap gap-2">
                  <MnkButton
                    size="sm"
                    variant="tray"
                    onClick={() => handleScopeChange("invalidscope")}
                  >
                    {isZh ? "触发报错" : "Trigger Error"}
                  </MnkButton>
                  <MnkButton
                    size="sm"
                    variant="accent"
                    onClick={() => handleScopeChange("source.ts")}
                  >
                    <MnkIcon icon={RotateCcw} size="xs" />
                    {isZh ? "复位有效值" : "Reset Valid"}
                  </MnkButton>
                </div>
              </div>
            </div>
          ) : null}

          {tab === "motion" ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="mnk-tray space-y-3 p-4">
                <div className="mnk-mono text-xs font-semibold text-[var(--mnk-accent-text)]">
                  {isZh ? "1.65px 原生编辑器图标组" : "1.65px Native Editor Icon Suite"}
                </div>
                <div className="flex flex-wrap items-center gap-3 text-[var(--mnk-ink)]">
                  {[
                    Braces,
                    Code2,
                    FileCode2,
                    Command,
                    Terminal,
                    GitBranch,
                    Cpu,
                    Layers,
                    Sliders,
                    Activity,
                    Zap,
                    Check,
                  ].map((Icon, i) => (
                    <span
                      key={i}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--mnk-radius-ctrl)] border border-[var(--mnk-border)] bg-[var(--mnk-bg-card)]"
                    >
                      <MnkIcon icon={Icon} size="md" />
                    </span>
                  ))}
                </div>
              </div>
              <div className="mnk-tray space-y-3 p-4">
                <div className="mnk-mono text-xs font-semibold text-[var(--mnk-cyan-text)]">
                  {isZh ? "零延迟动效标尺" : "Native Editor Timing Scale"}
                </div>
                <div className="mnk-mono space-y-1.5 text-xs text-[var(--mnk-ink-sub)]">
                  <div className="flex justify-between">
                    <span>--mnk-dur-snap</span>
                    <span className="text-[var(--mnk-lime-text)]">90ms</span>
                  </div>
                  <div className="flex justify-between">
                    <span>--mnk-dur-spectrum</span>
                    <span className="text-[var(--mnk-cyan-text)]">170ms</span>
                  </div>
                  <div className="flex justify-between">
                    <span>--mnk-dur-toast</span>
                    <span className="text-[var(--mnk-amber-text)]">260ms</span>
                  </div>
                  <div className="flex justify-between">
                    <span>--mnk-ease-native</span>
                    <span className="text-[var(--mnk-magenta-text)]">0.2, 0.9, 0.3, 1</span>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
}
