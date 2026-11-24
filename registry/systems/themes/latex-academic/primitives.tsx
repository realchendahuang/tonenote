import {
  AlertCircle,
  BookOpen,
  Bookmark,
  Check,
  ChevronDown,
  ChevronRight,
  Columns2,
  Copy,
  FileCode2,
  FileText,
  Filter,
  Hash,
  Library,
  Link2,
  Play,
  Quote,
  RotateCcw,
  Rows3,
  Scale,
  Search,
  Sigma,
  Sparkles,
} from "lucide-react";
import * as React from "react";

export type LatexLocale = "zh" | "en";

/**
 * Clean-room mathematical monograph colophon seal (zero publisher trademarks).
 */
export function LatexSealMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <circle cx="18" cy="18" r="16.25" stroke="currentColor" strokeWidth="1.2" />
      <circle
        cx="18"
        cy="18"
        r="13.25"
        stroke="var(--ltx-cobalt)"
        strokeWidth="0.85"
        opacity="0.85"
      />
      <line x1="18" y1="1.75" x2="18" y2="5.25" stroke="currentColor" strokeWidth="1.1" />
      <line x1="18" y1="30.75" x2="18" y2="34.25" stroke="currentColor" strokeWidth="1.1" />
      <line x1="1.75" y1="18" x2="5.25" y2="18" stroke="currentColor" strokeWidth="1.1" />
      <line x1="30.75" y1="18" x2="34.25" y2="18" stroke="currentColor" strokeWidth="1.1" />
      <path
        d="M23.5 11.5H12.75L18.75 18L12.75 24.5H23.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <line
        x1="23.5"
        y1="11.5"
        x2="23.5"
        y2="13.75"
        stroke="var(--ltx-cobalt)"
        strokeWidth="1.35"
      />
      <line
        x1="23.5"
        y1="22.25"
        x2="23.5"
        y2="24.5"
        stroke="var(--ltx-cobalt)"
        strokeWidth="1.35"
      />
    </svg>
  );
}

/**
 * Calibrated 1.45px Scientific Engraving Icon wrapper over lucide-react.
 */
export type LatexIconSize = "xs" | "sm" | "md" | "lg";

const LTX_ICON_SPEC: Record<LatexIconSize, { px: number; stroke: number }> = {
  xs: { px: 13, stroke: 1.55 },
  sm: { px: 15, stroke: 1.45 },
  md: { px: 17, stroke: 1.45 },
  lg: { px: 20, stroke: 1.35 },
};

export function LatexIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: LatexIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = LTX_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Restrained Scholarly Typesetting Loader (honors prefers-reduced-motion).
 */
export function LatexLoader({
  size = "sm",
  label,
  className = "",
}: {
  size?: "xs" | "sm" | "md";
  label?: string;
  className?: string;
}) {
  const barH = size === "xs" ? "h-2.5" : size === "md" ? "h-4" : "h-3";
  return (
    <span
      role="status"
      aria-live="polite"
      className={`ltx-mono inline-flex items-center gap-2 text-xs text-[var(--ltx-cobalt)] ${className}`}
    >
      <span className="inline-flex items-center gap-0.5" aria-hidden="true">
        <span
          style={{ animationDelay: "0ms" }}
          className={`ltx-quill-pulse inline-block w-[2px] bg-current ${barH}`}
        />
        <span
          style={{ animationDelay: "180ms" }}
          className={`ltx-quill-pulse inline-block w-[2px] bg-current ${barH}`}
        />
        <span
          style={{ animationDelay: "360ms" }}
          className={`ltx-quill-pulse inline-block w-[2px] bg-current ${barH}`}
        />
      </span>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

/**
 * Academic Action Button with full 7-state boundaries (loading, disabled, focus-visible).
 */
export interface LatexButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "cobalt" | "solid" | "outline" | "ghost" | "crimson";
  size?: "sm" | "md";
  loading?: boolean;
}

export function LatexButton({
  variant = "cobalt",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: LatexButtonProps) {
  const sizeClass =
    size === "sm" ? "h-8 px-3 text-xs tracking-[0.02em]" : "h-9 px-4 text-xs tracking-[0.03em]";

  const variantClass: Record<NonNullable<LatexButtonProps["variant"]>, string> = {
    cobalt:
      "border border-[var(--ltx-cobalt)] bg-[var(--ltx-cobalt)] text-[var(--ltx-on-cobalt)] hover:opacity-90",
    solid:
      "border border-[var(--ltx-ink)] bg-[var(--ltx-ink)] text-[var(--ltx-bg)] hover:opacity-88",
    outline:
      "border border-[var(--ltx-rule-strong)] bg-[var(--ltx-bg)] text-[var(--ltx-ink)] hover:border-[var(--ltx-cobalt)] hover:text-[var(--ltx-cobalt)]",
    ghost:
      "border border-transparent bg-transparent text-[var(--ltx-ink-secondary)] hover:bg-[var(--ltx-bg-surface)] hover:text-[var(--ltx-cobalt)]",
    crimson:
      "border border-[var(--ltx-crimson)] bg-[var(--ltx-crimson)] text-[var(--ltx-on-crimson)] hover:opacity-90",
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{ borderRadius: "var(--ltx-radius-subtle)" }}
      className={[
        "ltx-transition ltx-mono inline-flex cursor-pointer select-none items-center justify-center gap-1.5 font-medium whitespace-nowrap",
        variantClass[variant],
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ltx-cobalt)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <LatexLoader size="xs" className="text-current" /> : null}
      {children}
    </button>
  );
}

/**
 * Manuscript Form Input with accessible validation (aria-invalid & role="alert").
 */
export interface LatexInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  mono?: boolean;
}

export function LatexInput({
  id,
  label,
  error,
  hint,
  mono = false,
  className = "",
  ...props
}: LatexInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0">
      {label ? (
        <label
          htmlFor={inputId}
          className="ltx-smallcaps mb-1.5 block text-xs font-semibold text-[var(--ltx-ink-secondary)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        style={{
          borderColor: error ? "var(--ltx-crimson)" : "var(--ltx-rule)",
          backgroundColor: "var(--ltx-bg)",
          color: "var(--ltx-ink)",
          borderRadius: "var(--ltx-radius-subtle)",
        }}
        className={[
          "ltx-transition h-10 w-full border px-3 text-sm placeholder:text-[var(--ltx-ink-muted)]",
          "hover:border-[var(--ltx-rule-strong)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ltx-cobalt)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          mono ? "ltx-mono text-xs" : "ltx-serif",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 inline-flex items-start gap-1.5 text-xs font-medium text-[var(--ltx-crimson)]"
        >
          <LatexIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-1 text-xs text-[var(--ltx-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Clean Academic Classification & Metadata Badge.
 */
export function LatexBadge({
  children,
  tone = "muted",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "cobalt" | "definition" | "crimson" | "muted" | "ink";
  className?: string;
}) {
  const toneStyles: Record<typeof tone, React.CSSProperties> = {
    cobalt: {
      borderColor: "var(--ltx-cobalt-border)",
      backgroundColor: "var(--ltx-cobalt-soft)",
      color: "var(--ltx-cobalt)",
    },
    definition: {
      borderColor: "var(--ltx-definition-accent)",
      backgroundColor: "var(--ltx-definition-soft)",
      color: "var(--ltx-definition-accent)",
    },
    crimson: {
      borderColor: "var(--ltx-crimson)",
      backgroundColor: "var(--ltx-crimson-soft)",
      color: "var(--ltx-crimson)",
    },
    muted: {
      borderColor: "var(--ltx-rule)",
      backgroundColor: "var(--ltx-bg-surface)",
      color: "var(--ltx-ink-secondary)",
    },
    ink: {
      borderColor: "var(--ltx-rule-strong)",
      backgroundColor: "var(--ltx-bg)",
      color: "var(--ltx-ink)",
    },
  };

  return (
    <span
      style={{ borderRadius: "var(--ltx-radius-subtle)", ...toneStyles[tone] }}
      className={`ltx-mono inline-flex items-center gap-1.5 border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Semantic Stacked Math Fraction (clean-room TeX \frac{a}{b}).
 */
export function LatexFrac({
  num,
  den,
  className = "",
}: {
  num: React.ReactNode;
  den: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`ltx-math mx-0.5 inline-flex flex-col items-center align-middle text-[0.86em] leading-[1.15] ${className}`}
    >
      <span className="border-b border-current px-1 pb-0.5">{num}</span>
      <span className="px-1 pt-0.5">{den}</span>
    </span>
  );
}

/**
 * Semantic Display Summation / Integral Operator with limits (\sum_{i=1}^{n}).
 */
export function LatexOp({
  symbol,
  lower,
  upper,
}: {
  symbol: "∑" | "∫" | "∏" | "lim";
  lower?: React.ReactNode;
  upper?: React.ReactNode;
}) {
  const isWord = symbol === "lim";
  return (
    <span className="ltx-math mx-1 inline-flex flex-col items-center align-middle leading-none">
      {upper ? <span className="mb-0.5 text-[0.66em]">{upper}</span> : null}
      <span className={isWord ? "text-[0.95em] not-italic" : "text-[1.45em] leading-[0.92]"}>
        {symbol}
      </span>
      {lower ? <span className="mt-0.5 text-[0.66em]">{lower}</span> : null}
    </span>
  );
}

/**
 * Clickable Hyperref Citation Tag ([1]) that jumps to / flashes its bibliography entry.
 */
export function LatexCitation({
  number,
  active = false,
  title,
  onClick,
  className = "",
}: {
  number: number | string;
  active?: boolean;
  title?: string;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      aria-pressed={active || undefined}
      style={{
        color: "var(--ltx-cobalt)",
        backgroundColor: active ? "var(--ltx-cobalt-soft)" : "transparent",
        borderColor: active ? "var(--ltx-cobalt-border)" : "transparent",
        borderRadius: "var(--ltx-radius-subtle)",
      }}
      className={[
        "ltx-transition ltx-mono mx-0.5 inline-flex cursor-pointer items-center border px-1 py-0 text-[0.8em] leading-snug font-medium align-baseline hover:underline",
        "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--ltx-cobalt)]",
        className,
      ].join(" ")}
    >
      [{number}]
    </button>
  );
}

/**
 * Numbered Display Equation Environment with Flush-Right Tag (1.1).
 */
export function LatexEquation({
  number,
  label,
  highlighted = false,
  children,
  className = "",
}: {
  number?: string;
  label?: string;
  highlighted?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <figure
      aria-label={label ?? (number ? `Equation ${number}` : "Mathematical equation")}
      style={{
        borderColor: highlighted ? "var(--ltx-cobalt-border)" : "var(--ltx-rule-faint)",
        backgroundColor: highlighted ? "var(--ltx-cobalt-soft)" : "var(--ltx-bg-paper)",
        borderRadius: "var(--ltx-radius-subtle)",
      }}
      className={`ltx-avoid-break ltx-transition my-4 flex min-w-0 items-center justify-between gap-3 border px-3.5 py-3 sm:px-5 ${className}`}
    >
      <div className="ltx-math min-w-0 flex-1 overflow-x-auto py-0.5 text-center text-[15px] leading-relaxed text-[var(--ltx-ink)] sm:text-base">
        <div className="inline-flex min-w-max items-center justify-center gap-1 whitespace-nowrap">
          {children}
        </div>
      </div>
      {number ? (
        <span className="ltx-mono shrink-0 text-xs font-medium text-[var(--ltx-ink-muted)]">
          ({number})
        </span>
      ) : null}
    </figure>
  );
}

/**
 * AMS-LaTeX Structured Mathematical Environment:
 * Theorem, Lemma, Definition, Corollary, and Collapsible Proof with Halmos QED □.
 */
export type LatexTheoremKind = "theorem" | "lemma" | "definition" | "corollary" | "proof";

export function LatexTheoremBox({
  kind,
  number,
  title,
  locale = "en",
  collapsible = false,
  defaultOpen = true,
  showQed,
  children,
  className = "",
}: {
  kind: LatexTheoremKind;
  number?: string;
  title?: string;
  locale?: LatexLocale;
  collapsible?: boolean;
  defaultOpen?: boolean;
  showQed?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const [open, setOpen] = React.useState(defaultOpen);
  const isZh = locale === "zh";
  const isProof = kind === "proof";
  const renderQed = showQed ?? isProof;

  const LABELS: Record<LatexTheoremKind, { zh: string; en: string; accent: string }> = {
    theorem: { zh: "定理", en: "Theorem", accent: "var(--ltx-theorem-accent)" },
    lemma: { zh: "引理", en: "Lemma", accent: "var(--ltx-lemma-accent)" },
    definition: { zh: "定义", en: "Definition", accent: "var(--ltx-definition-accent)" },
    corollary: { zh: "推论", en: "Corollary", accent: "var(--ltx-theorem-accent)" },
    proof: { zh: "证明", en: "Proof", accent: "var(--ltx-rule)" },
  };

  const meta = LABELS[kind];
  const headingText = `${isZh ? meta.zh : meta.en}${number ? ` ${number}` : ""}`;
  const isItalicBody = kind === "theorem" || kind === "lemma" || kind === "corollary";

  return (
    <div
      style={{
        borderColor: isProof ? "var(--ltx-rule-faint)" : "var(--ltx-rule)",
        borderLeftColor: meta.accent,
        backgroundColor: isProof ? "var(--ltx-bg)" : "var(--ltx-bg-surface)",
        borderRadius: "var(--ltx-radius-subtle)",
      }}
      className={`ltx-avoid-break my-4 min-w-0 border border-l-[2.5px] px-4 py-3.5 sm:px-5 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0 text-sm leading-snug text-[var(--ltx-ink)]">
          <span
            style={{ color: isProof ? "var(--ltx-ink)" : meta.accent }}
            className={isProof ? "italic font-semibold" : "font-bold"}
          >
            {headingText}
          </span>
          {title ? (
            <span className="font-normal text-[var(--ltx-ink-secondary)]">
              {isZh ? `（${title}）` : ` (${title})`}
            </span>
          ) : null}
          <span className="font-semibold text-[var(--ltx-ink)]">.</span>
        </div>

        {collapsible ? (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="ltx-transition ltx-mono inline-flex cursor-pointer items-center gap-1 text-[11px] font-medium text-[var(--ltx-cobalt)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ltx-cobalt)]"
          >
            <LatexIcon icon={open ? ChevronDown : ChevronRight} size="xs" />
            <span>
              {open ? (isZh ? "收起推导" : "Hide steps") : isZh ? "展开推导" : "Expand steps"}
            </span>
          </button>
        ) : null}
      </div>

      {(!collapsible || open) && (
        <div
          className={[
            "mt-2 text-[15px] leading-[1.7] text-[var(--ltx-ink-secondary)]",
            isItalicBody ? "italic" : "not-italic",
            collapsible ? "ltx-proof-unfold" : "",
          ].join(" ")}
        >
          {children}
          {renderQed ? (
            <div className="mt-2 flex items-center justify-end">
              <span
                title={isZh ? "证毕 (Q.E.D.)" : "Quod Erat Demonstrandum (Q.E.D.)"}
                aria-label="Q.E.D."
                style={{ borderColor: "var(--ltx-qed)" }}
                className="inline-block h-2.5 w-2.5 border-[1.35px]"
              />
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}

/**
 * Centered Narrow-Measure Academic Abstract Box with Booktabs Rules.
 */
export function LatexAbstractBox({
  heading,
  keywordsLabel,
  keywords,
  mscCode,
  children,
  className = "",
}: {
  heading?: string;
  keywordsLabel?: string;
  keywords?: string[];
  mscCode?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      style={{
        borderColor: "var(--ltx-rule)",
        backgroundColor: "var(--ltx-bg-paper)",
      }}
      className={`mx-auto my-6 max-w-[68ch] border-t border-b px-4 py-5 sm:px-7 ${className}`}
    >
      <h2 className="ltx-smallcaps mb-2.5 text-center text-xs font-bold tracking-[0.14em] text-[var(--ltx-ink)]">
        {heading ?? "Abstract"}
      </h2>
      <div className="text-[14.5px] leading-[1.72] text-[var(--ltx-ink-secondary)]">{children}</div>
      {(keywords && keywords.length > 0) || mscCode ? (
        <div
          style={{ borderColor: "var(--ltx-rule-faint)" }}
          className="mt-3.5 flex flex-wrap items-baseline justify-between gap-2 border-t pt-2.5 text-xs text-[var(--ltx-ink-muted)]"
        >
          {keywords && keywords.length > 0 ? (
            <p className="min-w-0">
              <span className="font-semibold italic text-[var(--ltx-ink-secondary)]">
                {keywordsLabel ?? "Keywords:"}{" "}
              </span>
              {keywords.join(" · ")}
            </p>
          ) : null}
          {mscCode ? <span className="ltx-mono shrink-0 text-[11px]">{mscCode}</span> : null}
        </div>
      ) : null}
    </section>
  );
}

/**
 * Single-Column Preprint vs. Two-Column Journal View Switch.
 */
export function LatexColumnSwitch({
  columns,
  onChange,
  locale = "zh",
}: {
  columns: 1 | 2;
  onChange: (next: 1 | 2) => void;
  locale?: LatexLocale;
}) {
  const isZh = locale === "zh";
  return (
    <div
      role="group"
      aria-label={isZh ? "期刊排布栏数切换" : "Journal column layout switch"}
      style={{
        borderColor: "var(--ltx-rule)",
        backgroundColor: "var(--ltx-bg-surface)",
        borderRadius: "var(--ltx-radius-subtle)",
      }}
      className="inline-flex items-center border p-0.5"
    >
      <button
        type="button"
        aria-pressed={columns === 1}
        onClick={() => onChange(1)}
        style={{
          backgroundColor: columns === 1 ? "var(--ltx-bg)" : "transparent",
          color: columns === 1 ? "var(--ltx-cobalt)" : "var(--ltx-ink-muted)",
          borderColor: columns === 1 ? "var(--ltx-rule)" : "transparent",
          borderRadius: "var(--ltx-radius-subtle)",
        }}
        className="ltx-transition ltx-mono inline-flex h-7 cursor-pointer items-center gap-1.5 border px-2.5 text-[11px] font-medium whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--ltx-cobalt)]"
      >
        <LatexIcon icon={Rows3} size="xs" />
        <span>{isZh ? "单栏预印本" : "1-Col Preprint"}</span>
      </button>
      <button
        type="button"
        aria-pressed={columns === 2}
        onClick={() => onChange(2)}
        style={{
          backgroundColor: columns === 2 ? "var(--ltx-bg)" : "transparent",
          color: columns === 2 ? "var(--ltx-cobalt)" : "var(--ltx-ink-muted)",
          borderColor: columns === 2 ? "var(--ltx-rule)" : "transparent",
          borderRadius: "var(--ltx-radius-subtle)",
        }}
        className="ltx-transition ltx-mono inline-flex h-7 cursor-pointer items-center gap-1.5 border px-2.5 text-[11px] font-medium whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--ltx-cobalt)]"
      >
        <LatexIcon icon={Columns2} size="xs" />
        <span>{isZh ? "双栏期刊" : "2-Col Journal"}</span>
      </button>
    </div>
  );
}

/**
 * Hairline Academic Section & Filter Tabs.
 */
export function LatexTabs<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; code?: string; label: string }[];
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div
      role="tablist"
      style={{
        borderColor: "var(--ltx-rule)",
        backgroundColor: "var(--ltx-bg-surface)",
        borderRadius: "var(--ltx-radius-subtle)",
      }}
      className="inline-flex max-w-full flex-wrap items-center gap-1 border p-1"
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
              backgroundColor: active ? "var(--ltx-cobalt)" : "transparent",
              color: active ? "var(--ltx-on-cobalt)" : "var(--ltx-ink-secondary)",
              borderRadius: "var(--ltx-radius-subtle)",
            }}
            className="ltx-transition ltx-mono inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium whitespace-nowrap hover:text-[var(--ltx-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ltx-cobalt)]"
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
 * Scholarly Hairline Boolean Switch (role="switch").
 */
export function LatexToggle({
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
        borderColor: checked ? "var(--ltx-cobalt)" : "var(--ltx-rule)",
        backgroundColor: checked ? "var(--ltx-cobalt-soft)" : "var(--ltx-bg)",
        borderRadius: "var(--ltx-radius-subtle)",
      }}
      className="ltx-transition relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ltx-cobalt)]"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--ltx-cobalt)" : "var(--ltx-ink-muted)",
          transform: checked ? "translateX(20px)" : "translateX(0px)",
          borderRadius: "1px",
          transition: "transform var(--ltx-dur-ink) var(--ltx-ease-typeset)",
        }}
        className="block h-4 w-4"
      />
    </button>
  );
}

/**
 * Full Interactive Bilingual Primitives Lab for LaTeX Academic Paper (TN-THEME-026).
 */
export function LatexAcademicPrimitivesDemo({ locale = "zh" }: { locale?: LatexLocale } = {}) {
  const isZh = locale === "zh";
  const [columns, setColumns] = React.useState<1 | 2>(1);
  const [activeRef, setActiveRef] = React.useState<number | null>(1);
  const [flashTick, setFlashTick] = React.useState(0);
  const [envFilter, setEnvFilter] = React.useState<"all" | "theorem" | "proof">("all");
  const [slowFactor, setSlowFactor] = React.useState<1 | 2>(1);
  const [motionExpanded, setMotionExpanded] = React.useState(true);
  const [motionRun, setMotionRun] = React.useState(0);

  const jumpToCitation = (num: number) => {
    setActiveRef(num);
    setFlashTick((t) => t + 1);
  };

  const SWATCHES = [
    {
      token: "--ltx-bg",
      label: isZh ? "纯白稿纸 / 夜间审稿暗底" : "Rag Manuscript / Nocturne Folio",
      hex: "#FFFFFF / #121316",
      note: isZh ? "主纸面画布" : "Primary Paper Canvas",
    },
    {
      token: "--ltx-bg-surface",
      label: isZh ? "定理框微灰 / 暗岩框底" : "Theorem Tint / Slate Inset",
      hex: "#F6F7F9 / #1B1D23",
      note: isZh ? "定理、引理与工具栏" : "Callout & Toolbar Surface",
    },
    {
      token: "--ltx-ink",
      label: isZh ? "纯黑碳墨 / 粉笔纸白" : "Pure Carbon Ink / Chalk Rag",
      hex: "#0D0D0D / #E9EBF0",
      note: isZh ? "主标题与公式 (>15.6:1)" : "Headings & Math (>15.6:1)",
    },
    {
      token: "--ltx-cobalt",
      label: isZh ? "学术钴蓝 Hyperref" : "Academic Hyperref Cobalt",
      hex: "#1A4B8C / #7AB3FF",
      note: isZh ? "引文 [1] 与交叉引用 (8.7:1)" : "Citations [1] & Refs (8.7:1)",
    },
    {
      token: "--ltx-definition-accent",
      label: isZh ? "公理松青 / 暗境青玉" : "Axiom Pine / Sage",
      hex: "#166534 / #6EE7A8",
      note: isZh ? "定义环境左标尺 (>7.1:1)" : "Definition Accent (>7.1:1)",
    },
    {
      token: "--ltx-crimson",
      label: isZh ? "勘误朱红 / 校验告警" : "Errata Crimson / Alert",
      hex: "#9B1C1C / #F87171",
      note: isZh ? "表单校验与勘误 (>6.9:1)" : "Validation & Errata (>6.9:1)",
    },
  ];

  const MOTION_TRACKS = [
    {
      id: "ink",
      code: "\\hyperref",
      label: isZh ? "墨迹焦点与下划线 (140ms)" : "Ink Hairline Focus (140ms)",
      spec: "140ms · cubic-bezier(0.22, 1, 0.36, 1)",
      durationMs: 140 * slowFactor,
      accent: "var(--ltx-cobalt)",
    },
    {
      id: "ref",
      code: "\\cite{1}",
      label: isZh ? "引文跳转微闪反馈 (220ms)" : "Citation Target Pulse (220ms)",
      spec: "220ms · --ltx-dur-ref · calm settle",
      durationMs: 220 * slowFactor,
      accent: "var(--ltx-definition-accent)",
    },
    {
      id: "proof",
      code: "\\qed □",
      label: isZh ? "证明步骤沉静展开 (280ms)" : "Proof Step Unfold (280ms)",
      spec: "280ms · translateY(4px → 0) zero bounce",
      durationMs: 280 * slowFactor,
      accent: "var(--ltx-ink)",
    },
  ];

  return (
    <div className="ltx-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1100px] px-4 py-10 sm:px-8 sm:py-14">
        {/* Top Running Journal Folio & Column Toggle */}
        <header className="mb-12">
          <div
            style={{ borderColor: "var(--ltx-rule-strong)" }}
            className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b pb-3"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <LatexSealMark className="h-7 w-7 text-[var(--ltx-ink)]" />
              <span className="ltx-smallcaps text-xs font-semibold text-[var(--ltx-ink)]">
                {isZh
                  ? "形式计算年刊 · 排印原语规范"
                  : "Annals of Formal Computation · Primitives Specimen"}
              </span>
              <LatexBadge tone="cobalt">TN-THEME-026</LatexBadge>
            </div>
            <LatexColumnSwitch columns={columns} onChange={setColumns} locale={locale} />
          </div>

          <div className="mx-auto max-w-[740px] text-center">
            <p className="ltx-mono mb-2 text-[11px] tracking-[0.12em] uppercase text-[var(--ltx-ink-muted)]">
              {isZh
                ? "TEX 排印体系 · AMS-LATEX 原语实验室"
                : "KNUTHIAN TEX SPECIFICATION · PRIMITIVES LAB"}
            </p>
            <h1 className="ltx-display text-[clamp(1.85rem,4.4vw,3.05rem)] leading-[1.15] font-bold text-[var(--ltx-ink)]">
              {isZh
                ? "LaTeX 学术论文 · 数学排印原语集"
                : "LaTeX Academic Paper — Typesetting Primitives"}
            </h1>
            <p className="mt-3 text-sm text-[var(--ltx-ink-muted)]">
              {isZh
                ? "林清羽¹ · 苏砚衡² — 子午形式计算学会 · 2026 年秋卷"
                : "Qingyu Lin¹ · Yanheng Su² — Meridian Society for Formal Computation · Autumn 2026"}
            </p>
          </div>

          <LatexAbstractBox
            heading={isZh ? "摘 要 · ABSTRACT" : "Abstract"}
            keywordsLabel={isZh ? "关键词：" : "Keywords:"}
            keywords={
              isZh
                ? ["编号定理环境", "右对齐公式", "交互式引文", "Halmos 证毕符 □"]
                : [
                    "AMS Theorem Boxes",
                    "Flush-Right Equations",
                    "Hyperref Citations",
                    "Halmos QED □",
                  ]
            }
            mscCode="MSC 68Q05 · TeX 3.14159"
          >
            {isZh
              ? "本原语集以纯白稿纸与夜间审稿双色板为基础，完整封装定理、引理、定义与可折叠证明环境、语义分式与求和公式、可点击学术钴蓝引文脚注以及单/双栏期刊排布开关。"
              : "This specimen defines dual-mode manuscript surfaces, numbered theorem/lemma/definition/proof environments with flush-right QED tombstones, semantic display equations, clickable hyperref citations, and single/two-column journal flow."}
          </LatexAbstractBox>
        </header>

        {/* SECTION 01: Mathematical Environments, Display Equations & Clickable Citations */}
        <section className="mb-14">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="ltx-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ltx-cobalt)]">
                {isZh
                  ? "§ 1 · 数学环境、精排公式与交互引文"
                  : "§ 1 · THEOREMS, EQUATIONS & CITATIONS"}
              </span>
              <h2 className="ltx-display mt-1 text-2xl font-bold text-[var(--ltx-ink)]">
                {isZh
                  ? "编号定理框、右对齐方程与 Halmos □ 证明"
                  : "Theorem Boxes, Numbered Equations & Proof □"}
              </h2>
            </div>
            <LatexTabs
              value={envFilter}
              onChange={setEnvFilter}
              options={[
                { value: "all", label: isZh ? "全部环境" : "All Envs" },
                { value: "theorem", label: isZh ? "定理与定义" : "Theorems" },
                { value: "proof", label: isZh ? "交互证明" : "Proof □" },
              ]}
            />
          </div>

          <div className={columns === 2 ? "ltx-twocol" : "space-y-4"}>
            {(envFilter === "all" || envFilter === "theorem") && (
              <>
                <LatexTheoremBox
                  kind="definition"
                  number="1.1"
                  title={isZh ? "最优断行惩罚泛函" : "Line-Breaking Demerit Functional"}
                  locale={locale}
                >
                  {isZh ? (
                    <p>
                      设段落词元序列为 <em className="ltx-math">W = (w₁, …, wₙ)</em>
                      ，任一可行断点集合 <em className="ltx-math">B ⊆ &#123;1, …, n&#125;</em>{" "}
                      的排版总劣度由各行弹性伸缩比 <em className="ltx-math">rₖ</em> 与连字符惩罚{" "}
                      <em className="ltx-math">pₖ</em> 唯一确定
                      <LatexCitation
                        number={1}
                        active={activeRef === 1}
                        onClick={() => jumpToCitation(1)}
                      />
                      。
                    </p>
                  ) : (
                    <p>
                      For a token sequence <em className="ltx-math">W = (w₁, …, wₙ)</em>, the total
                      typesetting demerit of any feasible break set{" "}
                      <em className="ltx-math">B ⊆ &#123;1, …, n&#125;</em> is determined by
                      per-line adjustment ratios <em className="ltx-math">rₖ</em> and hyphenation
                      penalties <em className="ltx-math">pₖ</em>
                      <LatexCitation
                        number={1}
                        active={activeRef === 1}
                        onClick={() => jumpToCitation(1)}
                      />
                      .
                    </p>
                  )}
                </LatexTheoremBox>

                <LatexTheoremBox
                  kind="theorem"
                  number="1.1"
                  title={isZh ? "全局动态规划断行收敛性" : "Global Optimal Paragraph Breaking"}
                  locale={locale}
                >
                  {isZh ? (
                    <p>
                      在有限行宽弹性界 <em className="ltx-math">ρ &lt; ∞</em>{" "}
                      条件下，段落最小劣度满足最优子结构，并可在{" "}
                      <em className="ltx-math">O(n · w̄)</em> 时间内求得全局唯一最优排布
                      <LatexCitation
                        number={2}
                        active={activeRef === 2}
                        onClick={() => jumpToCitation(2)}
                      />
                      ：
                    </p>
                  ) : (
                    <p>
                      Under bounded glue stretch <em className="ltx-math">ρ &lt; ∞</em>, minimum
                      paragraph demerit satisfies optimal substructure and admits a globally optimal
                      layout in <em className="ltx-math">O(n · w̄)</em> time
                      <LatexCitation
                        number={2}
                        active={activeRef === 2}
                        onClick={() => jumpToCitation(2)}
                      />
                      :
                    </p>
                  )}
                  <LatexEquation number="1.1" highlighted={activeRef === 2}>
                    <em className="ltx-math">D*(n)</em>
                    <span>=</span>
                    <LatexOp symbol="lim" lower={<span>ε→0⁺</span>} />
                    <span>min</span>
                    <sub>B</sub>
                    <LatexOp symbol="∑" lower={<span>k=1</span>} upper={<span>m</span>} />
                    <span>(1 + 100 |rₖ|³ + pₖ)² +</span>
                    <LatexFrac num={<span>α · δ(cₖ, cₖ₋₁)</span>} den={<span>1 + ε</span>} />
                  </LatexEquation>
                </LatexTheoremBox>
              </>
            )}

            {(envFilter === "all" || envFilter === "proof") && (
              <LatexTheoremBox kind="proof" locale={locale} collapsible defaultOpen showQed>
                <p>
                  {isZh
                    ? "记 F(j) 为前 j 个词元在合法行宽内可达的最小累积劣度。由转移方程 F(j) = min_{i < j} [ F(i) + d(i, j) ]，每条可行边仅依赖末尾行弹性系数与相邻行紧密度类 cₖ，因而无后效性成立；反向追踪最优前驱即得全篇最小劣度解。"
                    : "Let F(j) denote the minimal cumulative demerit across the first j tokens. By the recurrence F(j) = min_{i < j} [F(i) + d(i, j)], each admissible transition depends solely on the active line's adjustment ratio and fitness class cₖ; backtracking from n yields the globally optimal break sequence."}
                </p>
              </LatexTheoremBox>
            )}
          </div>

          {/* Interactive Citation Footnote Target Strip */}
          <div
            style={{ borderColor: "var(--ltx-rule)", backgroundColor: "var(--ltx-bg-paper)" }}
            className="mt-5 border-t pt-4"
          >
            <div className="ltx-smallcaps mb-2 text-xs font-bold text-[var(--ltx-ink)]">
              {isZh
                ? "参考文献脚注（点击文内 [1] / [2] 触发高亮）"
                : "References (Click [1] / [2] above to flash)"}
            </div>
            <ol className="space-y-1.5 text-xs leading-relaxed text-[var(--ltx-ink-secondary)]">
              {[
                {
                  id: 1,
                  text: 'D. E. Knuth & M. F. Plass, "Breaking Paragraphs into Lines," Software: Practice and Experience, vol. 11, no. 11, pp. 1119–1184, 1981.',
                },
                {
                  id: 2,
                  text: 'Q. Lin & Y. Su, "Deterministic Typesetting Bounds on Variable-Measure Grids," Annals of Formal Computation, vol. 42, no. 3, pp. 41–68, 2026.',
                },
              ].map((ref) => {
                const isActive = activeRef === ref.id;
                return (
                  <li
                    key={`${ref.id}-${isActive ? flashTick : 0}`}
                    style={{
                      borderColor: isActive ? "var(--ltx-cobalt-border)" : "transparent",
                    }}
                    className={`rounded-[2px] border px-2.5 py-1.5 ${isActive ? "ltx-cite-flash" : ""}`}
                  >
                    <span className="ltx-mono mr-2 font-semibold text-[var(--ltx-cobalt)]">
                      [{ref.id}]
                    </span>
                    <span>{ref.text}</span>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* SECTION 02: Dual-Mode Rag Paper & Hyperref Swatch Ledger */}
        <section style={{ borderColor: "var(--ltx-rule)" }} className="mb-14 border-t pt-10">
          <div className="mb-5">
            <span className="ltx-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ltx-cobalt)]">
              {isZh ? "§ 2 · 双色板稿纸对比度纪律" : "§ 2 · DUAL-MODE MANUSCRIPT PALETTE"}
            </span>
            <h2 className="ltx-display mt-1 text-2xl font-bold text-[var(--ltx-ink)]">
              {isZh
                ? "纯白稿纸 × 夜间审稿暗底（全系 >= 5.4:1 AA）"
                : "Crisp Rag Paper × Nocturne Desk (>= 5.4:1 AA)"}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {SWATCHES.map((sw) => (
              <div
                key={sw.token}
                style={{
                  borderColor: "var(--ltx-rule)",
                  backgroundColor: "var(--ltx-bg-surface)",
                  borderRadius: "var(--ltx-radius-subtle)",
                }}
                className="min-w-0 border p-3.5"
              >
                <div className="flex items-center gap-3">
                  <span
                    style={{
                      backgroundColor: `var(${sw.token})`,
                      borderColor: "var(--ltx-rule-strong)",
                    }}
                    className="h-10 w-10 shrink-0 rounded-[2px] border"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[var(--ltx-ink)]">{sw.label}</div>
                    <div className="ltx-mono mt-0.5 text-[11px] text-[var(--ltx-cobalt)]">
                      {sw.hex}
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--ltx-ink-muted)]">{sw.note}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 03: 7-State Controls & 1.45px Engraving Icon Matrix */}
        <section style={{ borderColor: "var(--ltx-rule)" }} className="mb-14 border-t pt-10">
          <div className="mb-5">
            <span className="ltx-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ltx-cobalt)]">
              {isZh
                ? "§ 3 · 七态交互控件与 1.45PX 铜版图标"
                : "§ 3 · 7-STATE CONTROLS & 1.45PX ENGRAVING ICONS"}
            </span>
            <h2 className="ltx-display mt-1 text-2xl font-bold text-[var(--ltx-ink)]">
              {isZh
                ? "审稿按钮、错误校验输入与学术符号图标矩阵"
                : "Scholarly Action Controls, Validation & Icon Specimen"}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div
              style={{
                borderColor: "var(--ltx-rule)",
                backgroundColor: "var(--ltx-bg-surface)",
                borderRadius: "var(--ltx-radius-subtle)",
              }}
              className="min-w-0 space-y-5 border p-5 lg:col-span-5"
            >
              <div className="ltx-mono text-[10px] tracking-[0.12em] uppercase text-[var(--ltx-ink-muted)]">
                {isZh ? "操作按钮七态覆盖" : "ACTION CONTROLS & STATES"}
              </div>
              <div className="flex flex-wrap gap-2">
                <LatexButton variant="cobalt">
                  <LatexIcon icon={FileText} size="xs" />
                  <span>{isZh ? "导出 PDF" : "Export PDF"}</span>
                </LatexButton>
                <LatexButton variant="solid">
                  <LatexIcon icon={Copy} size="xs" />
                  <span>{isZh ? "复制 BibTeX" : "Copy BibTeX"}</span>
                </LatexButton>
                <LatexButton variant="outline">
                  <LatexIcon icon={BookOpen} size="xs" />
                  <span>{isZh ? "审稿批注" : "Annotate"}</span>
                </LatexButton>
                <LatexButton variant="cobalt" loading>
                  <span>{isZh ? "XeTeX 编译中" : "Compiling TeX"}</span>
                </LatexButton>
                <LatexButton variant="outline" disabled>
                  <span>{isZh ? "终稿已锁" : "Final Locked"}</span>
                </LatexButton>
              </div>

              <div style={{ borderColor: "var(--ltx-rule)" }} className="space-y-3 border-t pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <LatexLoader
                    size="sm"
                    label={isZh ? "BibTeX 交叉引用校验中..." : "Resolving cross-references..."}
                  />
                  <LatexBadge tone="definition">
                    <LatexIcon icon={Check} size="xs" />
                    <span>PEER REVIEWED</span>
                  </LatexBadge>
                </div>

                <LatexInput
                  label={
                    isZh ? "稿件编号校验（Error 态示例）" : "MANUSCRIPT IDENTIFIER (ERROR STATE)"
                  }
                  value="AFC-2026-??"
                  readOnly
                  mono
                  error={
                    isZh
                      ? "稿件号须符合 AFC-YYYY-NNNN 格式（例如 AFC-2026-0418）。"
                      : "Identifier must match AFC-YYYY-NNNN (e.g., AFC-2026-0418)."
                  }
                />
              </div>
            </div>

            <div
              style={{
                borderColor: "var(--ltx-rule)",
                backgroundColor: "var(--ltx-bg-surface)",
                borderRadius: "var(--ltx-radius-subtle)",
              }}
              className="min-w-0 border p-5 lg:col-span-7"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="ltx-mono text-[10px] tracking-[0.12em] uppercase text-[var(--ltx-ink-muted)]">
                  {isZh ? "1.45PX 科学图版线框图标矩阵" : "1.45PX ENGRAVED PLATE ICON MATRIX"}
                </span>
                <span className="ltx-mono text-[11px] text-[var(--ltx-cobalt)]">STROKE 1.45PX</span>
              </div>
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                {[
                  { icon: Sigma, label: "MATH" },
                  { icon: BookOpen, label: "PAPER" },
                  { icon: Quote, label: "CITE" },
                  { icon: Library, label: "ARCHIVE" },
                  { icon: Columns2, label: "TWOCOL" },
                  { icon: Hash, label: "EQNUM" },
                  { icon: FileCode2, label: "TEX" },
                  { icon: Link2, label: "REF" },
                  { icon: Bookmark, label: "FOLIO" },
                  { icon: Search, label: "INDEX" },
                  { icon: Filter, label: "MSC" },
                  { icon: Scale, label: "PROOF" },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{
                      borderColor: "var(--ltx-rule-faint)",
                      backgroundColor: "var(--ltx-bg)",
                    }}
                    className="flex min-w-0 flex-col items-center justify-center gap-1.5 rounded-[2px] border py-3"
                  >
                    <LatexIcon icon={item.icon} size="md" className="text-[var(--ltx-cobalt)]" />
                    <span className="ltx-mono text-[9px] text-[var(--ltx-ink-muted)]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 04: Restrained Scholarly Motion & Craft Redlines */}
        <section style={{ borderColor: "var(--ltx-rule)" }} className="border-t pt-10">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="ltx-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ltx-cobalt)]">
                {isZh ? "§ 4 · 学术动效克制纪律" : "§ 4 · SCHOLARLY MOTION RESTRAINT LAB"}
              </span>
              <h2 className="ltx-display mt-1 text-2xl font-bold text-[var(--ltx-ink)]">
                {isZh
                  ? "零回弹铅字落位 × 引文温和反馈"
                  : "Zero-Bounce Typeset Settle × Calm Reference Flash"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <LatexButton
                size="sm"
                variant={slowFactor === 2 ? "solid" : "outline"}
                onClick={() => setSlowFactor((f) => (f === 1 ? 2 : 1))}
              >
                <span>{slowFactor === 2 ? "2× SLOW" : "1× NORMAL"}</span>
              </LatexButton>
              <LatexButton
                size="sm"
                variant="cobalt"
                onClick={() => {
                  setMotionExpanded((v) => !v);
                  setMotionRun((r) => r + 1);
                }}
              >
                <LatexIcon icon={motionExpanded ? RotateCcw : Play} size="xs" />
                <span>{isZh ? "重放过渡曲线" : "Replay Curves"}</span>
              </LatexButton>
            </div>
          </div>

          <div
            style={{
              borderColor: "var(--ltx-rule)",
              backgroundColor: "var(--ltx-bg-surface)",
              borderRadius: "var(--ltx-radius-subtle)",
            }}
            className="mb-6 divide-y border"
          >
            {MOTION_TRACKS.map((track) => (
              <div
                key={`${track.id}-${motionRun}`}
                style={{ borderColor: "var(--ltx-rule-faint)" }}
                className="grid grid-cols-1 gap-3 p-4 md:grid-cols-12 md:items-center"
              >
                <div className="min-w-0 md:col-span-5">
                  <div className="flex items-center gap-2">
                    <span className="ltx-mono text-xs font-semibold text-[var(--ltx-cobalt)]">
                      {track.code}
                    </span>
                    <span className="text-xs font-semibold text-[var(--ltx-ink)]">
                      {track.label}
                    </span>
                  </div>
                  <div className="ltx-mono mt-0.5 text-[11px] text-[var(--ltx-ink-muted)]">
                    {track.spec}
                  </div>
                </div>
                <div className="min-w-0 md:col-span-7">
                  <div
                    style={{
                      borderColor: "var(--ltx-rule)",
                      backgroundColor: "var(--ltx-bg)",
                    }}
                    className="relative h-5 w-full overflow-hidden rounded-[1px] border"
                  >
                    <div
                      style={{
                        backgroundColor: track.accent,
                        width: motionExpanded ? "84%" : "12%",
                        transitionProperty: "width",
                        transitionDuration: `${track.durationMs}ms`,
                        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                      className="h-full"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div
              style={{
                borderColor: "var(--ltx-rule)",
                borderTopColor: "var(--ltx-cobalt)",
                backgroundColor: "var(--ltx-bg-surface)",
              }}
              className="min-w-0 rounded-[2px] border border-t-2 p-5"
            >
              <div className="ltx-mono mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase text-[var(--ltx-cobalt)]">
                <LatexIcon icon={Sparkles} size="xs" />
                <span>{isZh ? "排印准绳 · DO" : "TYPESETTING CRAFT · DO"}</span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--ltx-ink-secondary)]">
                {isZh
                  ? "使用居中题名摘要块、booktabs 三线表、带编号的定理与 Halmos □ 证毕符、右对齐公式编号与学术钴蓝 [1] 引文脚注，令学术长文在浅色稿纸与深色审稿模式下皆清晰沉静。"
                  : "Anchor manuscripts with centered frontmatter, booktabs rules, numbered Theorem/Proof □ environments, flush-right equation tags, and hyperref cobalt [1] citations with verified WCAG AA contrast."}
              </p>
            </div>
            <div
              style={{
                borderColor: "var(--ltx-rule)",
                borderTopColor: "var(--ltx-crimson)",
                backgroundColor: "var(--ltx-bg-surface)",
              }}
              className="min-w-0 rounded-[2px] border border-t-2 p-5"
            >
              <div className="ltx-mono mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase text-[var(--ltx-crimson)]">
                <LatexIcon icon={AlertCircle} size="xs" />
                <span>{isZh ? "严禁失格 · DON'T" : "BANNED SLOP · DON'T"}</span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--ltx-ink-secondary)]">
                {isZh
                  ? "禁止使用大圆角彩色渐变卡片、弹性跳动动效、杂乱竖线网格表格或低对比浅灰脚注，避免削弱正式数学期刊的纸面秩序。"
                  : "Never introduce glossy SaaS gradients, rounded pill clouds, bouncy springs, caged vertical-border tables, or low-contrast footnotes that break scholarly typographic authority."}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default LatexAcademicPrimitivesDemo;
