import {
  AlertCircle,
  BookOpen,
  Compass,
  FileText,
  Grid2x2,
  Layers,
  PenTool,
  Play,
  RotateCcw,
  Ruler,
  Scissors,
  SlidersHorizontal,
  Sparkles,
  Stamp,
} from "lucide-react";
import * as React from "react";

export type OrigamiLocale = "zh" | "en";

/**
 * Clean-room geometric folded origami crane emblem (Oru Paper Lab).
 */
export function OrigamiCraneMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <polygon points="4,22 15,6 19,17" fill="var(--org-indigo)" opacity="0.92" />
      <polygon points="15,6 28,11 19,17" fill="var(--org-vermilion)" />
      <polygon
        points="4,22 19,17 16,27"
        fill="var(--org-fold-face)"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="bevel"
      />
      <polygon
        points="19,17 28,11 24,24"
        fill="var(--org-bg-elevated)"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="bevel"
      />
      <line x1="15" y1="6" x2="19" y2="17" stroke="var(--org-bg-elevated)" strokeWidth="0.9" />
    </svg>
  );
}

/**
 * Calibrated 1.5px bone-folder & craft-knife icon wrapper over lucide-react.
 */
export type OrigamiIconSize = "xs" | "sm" | "md" | "lg";

const ORG_ICON_SPEC: Record<OrigamiIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.6 },
  sm: { px: 16, stroke: 1.5 },
  md: { px: 18, stroke: 1.5 },
  lg: { px: 22, stroke: 1.4 },
};

export function OrigamiIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: OrigamiIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = ORG_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Pure-CSS Folded Dog-Ear Cardstock Container with diagonal crease triangle & cast paper shadow.
 */
export function OrigamiFoldCard({
  children,
  foldSize = "md",
  accent = "none",
  elevated = false,
  className = "",
  innerClassName = "p-5",
}: {
  children: React.ReactNode;
  foldSize?: "sm" | "md";
  accent?: "none" | "vermilion" | "indigo";
  elevated?: boolean;
  className?: string;
  innerClassName?: string;
}) {
  const accentBar =
    accent === "vermilion"
      ? "var(--org-vermilion)"
      : accent === "indigo"
        ? "var(--org-indigo)"
        : "var(--org-rule)";

  return (
    <div className={`org-dogear-shell min-w-0 ${className}`}>
      <div
        style={{
          backgroundColor: elevated ? "var(--org-bg-elevated)" : "var(--org-bg-surface)",
          borderColor: "var(--org-rule)",
          borderLeftColor: accent !== "none" ? accentBar : "var(--org-rule)",
          borderLeftWidth: accent !== "none" ? "3px" : "1px",
        }}
        className={`${foldSize === "sm" ? "org-dogear-sm" : "org-dogear"} org-transition min-w-0 border ${innerClassName}`}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Yoshizawa-Randlett Mountain (dash-dot vermilion) or Valley (dashed indigo) Crease Divider.
 */
export function OrigamiCreaseDivider({
  kind = "valley",
  label,
  className = "",
}: {
  kind?: "mountain" | "valley";
  label?: string;
  className?: string;
}) {
  return (
    <div className={`flex min-w-0 items-center gap-3 ${className}`}>
      <div
        className={kind === "mountain" ? "org-crease-mountain flex-1" : "org-crease-valley flex-1"}
        aria-hidden="true"
      />
      {label ? (
        <span
          style={{
            color: kind === "mountain" ? "var(--org-vermilion-text)" : "var(--org-indigo-text)",
          }}
          className="org-mono shrink-0 text-[10px] font-semibold tracking-[0.14em] uppercase"
        >
          {label}
        </span>
      ) : null}
    </div>
  );
}

/**
 * Japanese Hanko-inspired Paper Fold Stamp Badge.
 */
export function OrigamiStampBadge({
  children,
  tone = "vermilion",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "vermilion" | "indigo" | "sage" | "neutral";
  className?: string;
}) {
  const styles: Record<
    "vermilion" | "indigo" | "sage" | "neutral",
    { bg: string; color: string; border: string }
  > = {
    vermilion: {
      bg: "var(--org-vermilion-soft)",
      color: "var(--org-vermilion-text)",
      border: "var(--org-vermilion)",
    },
    indigo: {
      bg: "var(--org-indigo-soft)",
      color: "var(--org-indigo-text)",
      border: "var(--org-indigo)",
    },
    sage: {
      bg: "var(--org-sage-soft)",
      color: "var(--org-sage-text)",
      border: "var(--org-sage)",
    },
    neutral: {
      bg: "var(--org-bg-recess)",
      color: "var(--org-ink-secondary)",
      border: "var(--org-rule-strong)",
    },
  };

  const s = styles[tone];
  return (
    <span
      style={{
        backgroundColor: s.bg,
        color: s.color,
        borderColor: s.border,
        borderRadius: "var(--org-radius-stamp)",
      }}
      className={`org-mono inline-flex items-center gap-1.5 border px-2 py-0.5 text-[10px] font-semibold tracking-[0.12em] uppercase ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Folded Diamond Origami Loader (honors prefers-reduced-motion).
 */
export function OrigamiLoader({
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
      className={`org-mono inline-flex items-center gap-2 text-xs text-[var(--org-vermilion-text)] ${className}`}
    >
      <svg
        viewBox="0 0 20 20"
        fill="none"
        className={`org-fold-spin shrink-0 ${dim}`}
        aria-hidden="true"
      >
        <polygon
          points="10,2 18,10 10,18 2,10"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeDasharray="16 6"
        />
        <polygon points="10,6 14,10 10,14 6,10" fill="currentColor" opacity="0.35" />
      </svg>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

/**
 * 7-State Paper Craft Button (default, hover, active, focus-visible, disabled, loading).
 */
export function OrigamiButton({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  type = "button",
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "indigo" | "paper" | "ghost";
  size?: "sm" | "md";
  loading?: boolean;
}) {
  const isDisabled = disabled || loading;

  const variantStyle: Record<"primary" | "indigo" | "paper" | "ghost", React.CSSProperties> = {
    primary: {
      backgroundColor: "var(--org-vermilion-fill)",
      color: "var(--org-on-vermilion)",
      borderColor: "var(--org-vermilion-fill)",
      boxShadow: "var(--org-shadow-sheet)",
    },
    indigo: {
      backgroundColor: "var(--org-indigo-fill)",
      color: "var(--org-on-indigo)",
      borderColor: "var(--org-indigo-fill)",
      boxShadow: "var(--org-shadow-sheet)",
    },
    paper: {
      backgroundColor: "var(--org-bg-elevated)",
      color: "var(--org-ink)",
      borderColor: "var(--org-rule-strong)",
      boxShadow: "var(--org-shadow-sheet)",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--org-ink-secondary)",
      borderColor: "transparent",
    },
  };

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        ...variantStyle[variant],
        borderRadius: "var(--org-radius-cut)",
      }}
      className={`org-transition inline-flex cursor-pointer items-center justify-center gap-2 border font-medium active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--org-vermilion)] disabled:cursor-not-allowed disabled:opacity-45 ${
        size === "sm" ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm"
      } ${variant === "paper" ? "hover:border-[var(--org-ink)]" : "hover:brightness-95"} ${className}`}
      {...rest}
    >
      {loading ? <OrigamiLoader size="xs" /> : null}
      {children}
    </button>
  );
}

/**
 * Cardstock Input Field with full 7-state boundaries including aria-invalid & role="alert".
 */
export function OrigamiInput({
  label,
  error,
  helperText,
  mono = false,
  className = "",
  id,
  disabled,
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
  helperText?: string;
  mono?: boolean;
}) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errId = `${inputId}-err`;

  return (
    <div className={`min-w-0 space-y-1.5 ${className}`}>
      {label ? (
        <label
          htmlFor={inputId}
          className="org-mono block text-[11px] font-semibold tracking-[0.1em] uppercase text-[var(--org-ink-secondary)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : undefined}
        style={{
          backgroundColor: "var(--org-bg-elevated)",
          color: "var(--org-ink)",
          borderColor: error ? "var(--org-vermilion)" : "var(--org-rule-strong)",
          borderRadius: "var(--org-radius-cut)",
        }}
        className={`org-transition w-full min-w-0 border px-3 py-2 text-sm placeholder:text-[var(--org-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--org-vermilion)] disabled:cursor-not-allowed disabled:opacity-45 ${
          mono ? "org-mono" : ""
        }`}
        {...rest}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          className="flex items-start gap-1.5 text-xs font-medium text-[var(--org-vermilion-text)]"
        >
          <OrigamiIcon icon={AlertCircle} size="xs" className="mt-0.5 shrink-0" />
          <span>{error}</span>
        </p>
      ) : helperText ? (
        <p className="text-xs text-[var(--org-ink-muted)]">{helperText}</p>
      ) : null}
    </div>
  );
}

/**
 * Paper Index Tabs with active dog-ear fold notch.
 */
export function OrigamiFoldTabs<T extends string>({
  items,
  value,
  onChange,
  className = "",
}: {
  items: Array<{ id: T; label: string; count?: number }>;
  value: T;
  onChange: (next: T) => void;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      style={{
        borderColor: "var(--org-rule)",
        backgroundColor: "var(--org-bg-recess)",
        borderRadius: "var(--org-radius-cut)",
      }}
      className={`inline-flex max-w-full flex-wrap items-center gap-1 border p-1 ${className}`}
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
              backgroundColor: active ? "var(--org-bg-elevated)" : "transparent",
              color: active ? "var(--org-ink)" : "var(--org-ink-secondary)",
              borderColor: active ? "var(--org-rule-strong)" : "transparent",
              borderRadius: "var(--org-radius-cut)",
            }}
            className={`org-transition inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--org-vermilion)] ${
              active ? "org-dogear-sm pr-5" : "hover:text-[var(--org-ink)]"
            }`}
          >
            <span>{item.label}</span>
            {item.count !== undefined ? (
              <span className="org-mono text-[10px] text-[var(--org-ink-muted)]">{item.count}</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Tactile Paper-Flap Toggle Switch.
 */
export function OrigamiToggle({
  checked,
  onChange,
  label,
  hint,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  hint?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      style={{
        borderColor: checked ? "var(--org-indigo)" : "var(--org-rule)",
        backgroundColor: "var(--org-bg-elevated)",
        borderRadius: "var(--org-radius-cut)",
      }}
      className="org-transition flex w-full min-w-0 cursor-pointer items-center justify-between gap-3 border px-3.5 py-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--org-vermilion)]"
    >
      <div className="min-w-0">
        <div className="text-sm font-medium text-[var(--org-ink)]">{label}</div>
        {hint ? <div className="mt-0.5 text-xs text-[var(--org-ink-muted)]">{hint}</div> : null}
      </div>
      <span
        style={{
          backgroundColor: checked ? "var(--org-indigo-fill)" : "var(--org-bg-recess)",
          borderColor: checked ? "var(--org-indigo)" : "var(--org-rule-strong)",
        }}
        className="org-transition relative inline-flex h-5 w-10 shrink-0 items-center rounded-[2px] border p-0.5"
        aria-hidden="true"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--org-on-indigo)" : "var(--org-ink-muted)",
            transform: checked ? "translateX(18px)" : "translateX(0px)",
          }}
          className="org-transition block h-3.5 w-3.5 rounded-[1px]"
        />
      </span>
    </button>
  );
}

/**
 * Interactive Clean-Room Origami Crease-Diagram SVG Plate.
 */
export type OrigamiModelId = "tsuru" | "miura" | "pavilion" | "lotus";

export function OrigamiCreaseDiagram({
  model = "tsuru",
  showMountain = true,
  showValley = true,
  showFacets = true,
  activeStep = 3,
  className = "",
}: {
  model?: OrigamiModelId;
  showMountain?: boolean;
  showValley?: boolean;
  showFacets?: boolean;
  activeStep?: number;
  className?: string;
}) {
  const stepHighlight = Math.max(1, Math.min(5, activeStep));

  return (
    <div
      style={{
        backgroundColor: "var(--org-bg-recess)",
        borderColor: "var(--org-rule)",
        borderRadius: "var(--org-radius-cut)",
      }}
      className={`relative overflow-hidden border p-3 sm:p-4 ${className}`}
    >
      <svg
        viewBox="0 0 280 220"
        fill="none"
        className="mx-auto block h-auto w-full max-w-[320px]"
        role="img"
        aria-label={`Origami crease diagram ${model}`}
      >
        {/* Outer 1:1 Paper Sheet */}
        <rect
          x="40"
          y="14"
          width="200"
          height="192"
          fill="var(--org-bg-elevated)"
          stroke="var(--org-rule-strong)"
          strokeWidth="1.2"
        />

        {/* Relief Facet Shading */}
        {showFacets && model === "tsuru" ? (
          <g>
            <polygon points="40,14 140,110 40,206" fill="var(--org-bg-surface)" />
            <polygon points="240,14 140,110 240,206" fill="var(--org-fold-face)" opacity="0.65" />
            <polygon points="140,14 188,62 140,110 92,62" fill="var(--org-bg)" />
            <polygon points="140,110 188,158 140,206 92,158" fill="var(--org-bg-surface)" />
          </g>
        ) : null}

        {showFacets && model === "miura" ? (
          <g>
            <polygon points="40,14 106,36 90,110 40,88" fill="var(--org-bg-surface)" />
            <polygon
              points="106,36 174,14 190,88 90,110"
              fill="var(--org-fold-face)"
              opacity="0.6"
            />
            <polygon points="174,14 240,36 240,110 190,88" fill="var(--org-bg-surface)" />
            <polygon
              points="40,88 90,110 106,184 40,206"
              fill="var(--org-fold-face)"
              opacity="0.55"
            />
            <polygon points="90,110 190,88 174,206 106,184" fill="var(--org-bg)" />
            <polygon points="190,88 240,110 240,206 174,206" fill="var(--org-bg-surface)" />
          </g>
        ) : null}

        {showFacets && model === "pavilion" ? (
          <g>
            <polygon points="40,14 140,60 240,14" fill="var(--org-bg-surface)" />
            <polygon
              points="40,14 140,60 88,156 40,206"
              fill="var(--org-fold-face)"
              opacity="0.55"
            />
            <polygon points="240,14 140,60 192,156 240,206" fill="var(--org-bg-surface)" />
            <polygon points="140,60 192,156 88,156" fill="var(--org-bg)" />
            <polygon
              points="88,156 192,156 240,206 40,206"
              fill="var(--org-fold-face)"
              opacity="0.45"
            />
          </g>
        ) : null}

        {showFacets && model === "lotus" ? (
          <g>
            <polygon points="140,14 185,65 140,110 95,65" fill="var(--org-bg-surface)" />
            <polygon
              points="240,110 185,155 140,110 185,65"
              fill="var(--org-fold-face)"
              opacity="0.6"
            />
            <polygon points="140,206 95,155 140,110 185,155" fill="var(--org-bg-surface)" />
            <polygon
              points="40,110 95,65 140,110 95,155"
              fill="var(--org-fold-face)"
              opacity="0.6"
            />
          </g>
        ) : null}

        {/* Mountain Folds (Dash-Dot Vermilion) */}
        {showMountain ? (
          <g stroke="var(--org-vermilion)" strokeWidth="1.45" strokeDasharray="9 3.5 2.2 3.5">
            {model === "tsuru" ? (
              <>
                <line x1="40" y1="14" x2="240" y2="206" />
                <line x1="240" y1="14" x2="40" y2="206" />
                <polygon points="140,42 208,110 140,178 72,110" fill="none" />
              </>
            ) : null}
            {model === "miura" ? (
              <>
                <polyline points="40,88 90,110 190,88 240,110" />
                <line x1="106" y1="14" x2="90" y2="110" />
                <line x1="90" y1="110" x2="106" y2="206" />
              </>
            ) : null}
            {model === "pavilion" ? (
              <>
                <line x1="40" y1="14" x2="140" y2="60" />
                <line x1="240" y1="14" x2="140" y2="60" />
                <line x1="140" y1="60" x2="88" y2="156" />
                <line x1="140" y1="60" x2="192" y2="156" />
              </>
            ) : null}
            {model === "lotus" ? (
              <>
                <line x1="40" y1="14" x2="240" y2="206" />
                <line x1="240" y1="14" x2="40" y2="206" />
                <polygon points="140,26 226,110 140,194 54,110" fill="none" />
              </>
            ) : null}
          </g>
        ) : null}

        {/* Valley Folds (Dashed Indigo) */}
        {showValley ? (
          <g stroke="var(--org-indigo)" strokeWidth="1.35" strokeDasharray="6 4">
            {model === "tsuru" ? (
              <>
                <line x1="140" y1="14" x2="140" y2="206" />
                <line x1="40" y1="110" x2="240" y2="110" />
              </>
            ) : null}
            {model === "miura" ? (
              <>
                <polyline points="40,14 106,36 174,14 240,36" />
                <polyline points="40,206 106,184 174,206 240,184" />
                <line x1="174" y1="14" x2="190" y2="88" />
                <line x1="190" y1="88" x2="174" y2="206" />
              </>
            ) : null}
            {model === "pavilion" ? (
              <>
                <line x1="88" y1="156" x2="192" y2="156" />
                <line x1="88" y1="156" x2="40" y2="206" />
                <line x1="192" y1="156" x2="240" y2="206" />
                <line x1="140" y1="14" x2="140" y2="206" />
              </>
            ) : null}
            {model === "lotus" ? (
              <>
                <line x1="140" y1="14" x2="140" y2="206" />
                <line x1="40" y1="110" x2="240" y2="110" />
                <rect x="95" y="65" width="90" height="90" fill="none" />
              </>
            ) : null}
          </g>
        ) : null}

        {/* Step Highlight Vertex Marker */}
        <circle
          cx={
            stepHighlight === 1
              ? 140
              : stepHighlight === 2
                ? 92
                : stepHighlight === 3
                  ? 140
                  : stepHighlight === 4
                    ? 188
                    : 140
          }
          cy={
            stepHighlight === 1
              ? 62
              : stepHighlight === 2
                ? 110
                : stepHighlight === 3
                  ? 110
                  : stepHighlight === 4
                    ? 158
                    : 110
          }
          r={stepHighlight === 5 ? 11 : 6}
          fill="var(--org-vermilion-soft)"
          stroke="var(--org-vermilion)"
          strokeWidth="1.5"
        />
        <circle
          cx={
            stepHighlight === 1
              ? 140
              : stepHighlight === 2
                ? 92
                : stepHighlight === 3
                  ? 140
                  : stepHighlight === 4
                    ? 188
                    : 140
          }
          cy={
            stepHighlight === 1
              ? 62
              : stepHighlight === 2
                ? 110
                : stepHighlight === 3
                  ? 110
                  : stepHighlight === 4
                    ? 158
                    : 110
          }
          r="2.4"
          fill="var(--org-vermilion)"
        />

        {/* Edge Corner Ruler Ticks */}
        <text
          x="44"
          y="28"
          fill="var(--org-ink-muted)"
          fontSize="8.5"
          fontFamily="IBM Plex Mono, monospace"
        >
          {`STEP 0${stepHighlight}/05`}
        </text>
        <text
          x="236"
          y="198"
          textAnchor="end"
          fill="var(--org-ink-muted)"
          fontSize="8.5"
          fontFamily="IBM Plex Mono, monospace"
        >
          210×210MM
        </text>
      </svg>
    </div>
  );
}

/**
 * Bilingual Primitives Lab for Paper Origami (Oru Paper Lab).
 */
export function PaperOrigamiPrimitivesDemo({ locale = "zh" }: { locale?: OrigamiLocale }) {
  const isZh = locale === "zh";
  const [model, setModel] = React.useState<OrigamiModelId>("tsuru");
  const [showMountain, setShowMountain] = React.useState(true);
  const [showValley, setShowValley] = React.useState(true);
  const [activeStep, setActiveStep] = React.useState(3);
  const [slowFactor, setSlowFactor] = React.useState<1 | 2>(1);
  const [unfoldOpen, setUnfoldOpen] = React.useState(false);
  const [unfoldRun, setUnfoldRun] = React.useState(0);

  const SWATCHES = [
    { name: isZh ? "白垩棉卡纸" : "Chalk Cotton", token: "--org-bg", hex: "#f7f5f0 / #161920" },
    {
      name: isZh ? "层叠厚纸" : "Cardstock Layer",
      token: "--org-bg-surface",
      hex: "#ede9e0 / #1f242e",
    },
    {
      name: isZh ? "朱印山折" : "Hanko Vermilion",
      token: "--org-vermilion",
      hex: "#cc3d2e / #ff6b5b",
    },
    { name: isZh ? "蓝染谷折" : "Aizome Indigo", token: "--org-indigo", hex: "#24477a / #78a9ff" },
  ];

  const MOTION_TRACKS = [
    {
      id: "crease",
      code: "CREASE",
      label: isZh ? "骨刀压痕反馈" : "Bone-Folder Detent",
      spec: `${140 * slowFactor}ms · cubic-bezier(0.22, 1, 0.36, 1)`,
      durationMs: 140 * slowFactor,
      accent: "var(--org-vermilion)",
    },
    {
      id: "fold",
      code: "FOLD",
      label: isZh ? "折角纸卡浮升" : "Dog-Ear Sheet Lift",
      spec: `${240 * slowFactor}ms · cubic-bezier(0.22, 1, 0.36, 1)`,
      durationMs: 240 * slowFactor,
      accent: "var(--org-indigo)",
    },
    {
      id: "unfold",
      code: "UNFOLD",
      label: isZh ? "三维纸页展开" : "3D Perspective Unfold",
      spec: `${420 * slowFactor}ms · cubic-bezier(0.22, 1, 0.36, 1)`,
      durationMs: 420 * slowFactor,
      accent: "var(--org-sage)",
    },
  ];

  return (
    <div className="org-root min-h-full w-full overflow-x-hidden px-4 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-5xl space-y-12">
        {/* Header Banner */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <OrigamiCraneMark className="h-8 w-8 text-[var(--org-ink)]" />
              <div className="min-w-0">
                <div className="org-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--org-vermilion-text)]">
                  {isZh ? "ORU PAPER LAB · TN-THEME-049" : "ORU PAPER LAB · TN-THEME-049"}
                </div>
                <h1 className="org-display text-2xl font-bold sm:text-3xl">
                  {isZh ? "折纸层叠原语实验室" : "Paper Origami Primitives Lab"}
                </h1>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <OrigamiStampBadge tone="vermilion">
                {isZh ? "山折 · - · -" : "MOUNTAIN · - · -"}
              </OrigamiStampBadge>
              <OrigamiStampBadge tone="indigo">
                {isZh ? "谷折 · - - -" : "VALLEY · - - -"}
              </OrigamiStampBadge>
            </div>
          </div>
          <OrigamiCreaseDivider
            kind="mountain"
            label={isZh ? "240GSM 棉卡纸基准" : "240GSM COTTON BASE"}
          />
        </header>

        {/* Section 01: Swatches & Dog-Ear Architecture */}
        <section className="space-y-5">
          <div className="min-w-0">
            <span className="org-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--org-indigo-text)]">
              {isZh ? "01 · 纸张色阶与折角浮雕" : "01 · CARDSTOCK SWATCHES & DOG-EAR RELIEF"}
            </span>
            <h2 className="org-display mt-1 text-xl font-bold sm:text-2xl">
              {isZh ? "白垩棉卡纸 × 靛蓝墨染牛皮纸" : "Chalk Cotton × Indigo Sumi Kraft"}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SWATCHES.map((sw) => (
              <OrigamiFoldCard key={sw.token} foldSize="sm" elevated innerClassName="p-4 pr-6">
                <div
                  style={{
                    backgroundColor: `var(${sw.token})`,
                    borderColor: "var(--org-rule-strong)",
                  }}
                  className="mb-3 h-12 w-full rounded-[2px] border"
                />
                <div className="text-sm font-semibold text-[var(--org-ink)]">{sw.name}</div>
                <div className="org-mono mt-0.5 text-[11px] text-[var(--org-ink-muted)]">
                  {sw.token}
                </div>
                <div className="org-mono mt-1 text-[10px] text-[var(--org-ink-secondary)]">
                  {sw.hex}
                </div>
              </OrigamiFoldCard>
            ))}
          </div>
        </section>

        {/* Section 02: Interactive Crease-Diagram Lab */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="org-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--org-vermilion-text)]">
                {isZh ? "02 · 吉泽折痕图交互试纸" : "02 · INTERACTIVE CREASE DIAGRAM"}
              </span>
              <h2 className="org-display mt-1 text-xl font-bold sm:text-2xl">
                {isZh ? "山谷折线图层与步骤步进" : "Mountain/Valley Layers & Step Progression"}
              </h2>
            </div>
            <OrigamiFoldTabs
              value={model}
              onChange={setModel}
              items={[
                { id: "tsuru", label: isZh ? "纸鹤浮雕" : "Crane" },
                { id: "miura", label: isZh ? "三浦折叠" : "Miura-Ori" },
                { id: "pavilion", label: isZh ? "折面亭阁" : "Pavilion" },
                { id: "lotus", label: isZh ? "八瓣星棱" : "Star Lotus" },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <OrigamiFoldCard
              elevated
              accent="indigo"
              className="lg:col-span-7"
              innerClassName="p-5"
            >
              <OrigamiCreaseDiagram
                model={model}
                showMountain={showMountain}
                showValley={showValley}
                activeStep={activeStep}
              />
            </OrigamiFoldCard>

            <OrigamiFoldCard className="lg:col-span-5" innerClassName="p-5 pr-7 space-y-4">
              <div className="org-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--org-ink-muted)]">
                {isZh ? "折痕图层控制" : "CREASE LAYER CONTROLS"}
              </div>
              <OrigamiToggle
                checked={showMountain}
                onChange={setShowMountain}
                label={isZh ? "山折线 (Mountain Fold)" : "Mountain Folds"}
                hint={isZh ? "朱红点划线 · 向上凸折" : "Vermilion dash-dot · Ridge fold"}
              />
              <OrigamiToggle
                checked={showValley}
                onChange={setShowValley}
                label={isZh ? "谷折线 (Valley Fold)" : "Valley Folds"}
                hint={isZh ? "蓝染虚线 · 向下凹折" : "Indigo dashed · Recess fold"}
              />
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="org-mono text-[var(--org-ink-muted)]">
                    {isZh ? "当前折纸工序" : "ACTIVE FOLD STEP"}
                  </span>
                  <span className="org-mono font-semibold text-[var(--org-vermilion-text)]">
                    {`0${activeStep} / 05`}
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-1.5">
                  {[1, 2, 3, 4, 5].map((step) => (
                    <button
                      key={step}
                      type="button"
                      onClick={() => setActiveStep(step)}
                      style={{
                        backgroundColor:
                          activeStep === step
                            ? "var(--org-vermilion-fill)"
                            : "var(--org-bg-elevated)",
                        color:
                          activeStep === step
                            ? "var(--org-on-vermilion)"
                            : "var(--org-ink-secondary)",
                        borderColor:
                          activeStep === step ? "var(--org-vermilion)" : "var(--org-rule-strong)",
                      }}
                      className="org-mono org-transition cursor-pointer rounded-[2px] border py-1.5 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--org-vermilion)]"
                    >
                      {`0${step}`}
                    </button>
                  ))}
                </div>
              </div>
            </OrigamiFoldCard>
          </div>
        </section>

        {/* Section 03: 7-State Controls & 1.5px Icon Specimen */}
        <section className="space-y-5">
          <div className="min-w-0">
            <span className="org-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--org-indigo-text)]">
              {isZh ? "03 · 七态控件边界与 1.5PX 骨刀图标" : "03 · 7-STATE CONTROLS & 1.5PX ICONS"}
            </span>
            <h2 className="org-display mt-1 text-xl font-bold sm:text-2xl">
              {isZh ? "加载、禁用与错误校验状态" : "Loading, Disabled & Validation Boundaries"}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <OrigamiFoldCard elevated className="lg:col-span-6" innerClassName="p-5 pr-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <OrigamiButton variant="primary">
                  <OrigamiIcon icon={Stamp} size="xs" />
                  <span>{isZh ? "压印折痕" : "Score Fold"}</span>
                </OrigamiButton>
                <OrigamiButton variant="indigo">
                  <OrigamiIcon icon={Layers} size="xs" />
                  <span>{isZh ? "新建纸层" : "Add Sheet"}</span>
                </OrigamiButton>
                <OrigamiButton variant="primary" loading>
                  <span>{isZh ? "压痕导出中" : "Exporting..."}</span>
                </OrigamiButton>
                <OrigamiButton variant="paper" disabled>
                  <span>{isZh ? "已锁定模版" : "Locked"}</span>
                </OrigamiButton>
              </div>

              <OrigamiCreaseDivider kind="valley" label="STATE AUDIT" />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <OrigamiLoader
                  size="sm"
                  label={
                    isZh ? "正在校准 240gsm 纸张纹路..." : "Calibrating 240gsm cotton grain..."
                  }
                />
                <OrigamiStampBadge tone="sage">
                  {isZh ? "已通过耐折测试" : "HINGE PASS"}
                </OrigamiStampBadge>
              </div>

              <OrigamiInput
                label={isZh ? "工坊图纸编号（Error 态示例）" : "SHEET ARCHIVE CODE (ERROR STATE)"}
                value="ORU-??"
                readOnly
                mono
                error={
                  isZh
                    ? "编号格式不合法：请以 ORU- 开头并接 4 位数字。"
                    : "Invalid sheet code: start with ORU- followed by 4 digits."
                }
              />
            </OrigamiFoldCard>

            <OrigamiFoldCard className="lg:col-span-6" innerClassName="p-5 pr-7 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="org-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--org-ink-muted)]">
                  {isZh ? "1.5PX 骨刀刻线图标矩阵" : "1.5PX BONE-FOLDER ICON MATRIX"}
                </span>
                <span className="org-mono text-[11px] text-[var(--org-vermilion-text)]">
                  STROKE 1.50PX
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                {[
                  { icon: Scissors, label: "CUT" },
                  { icon: Ruler, label: "SCALE" },
                  { icon: Layers, label: "STOCK" },
                  { icon: Compass, label: "ANGLE" },
                  { icon: PenTool, label: "SCORE" },
                  { icon: Stamp, label: "HANKO" },
                  { icon: BookOpen, label: "FOLIO" },
                  { icon: Grid2x2, label: "GRID" },
                  { icon: FileText, label: "SHEET" },
                  { icon: SlidersHorizontal, label: "GSM" },
                  { icon: Sparkles, label: "RELIEF" },
                  { icon: AlertCircle, label: "CHECK" },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{
                      borderColor: "var(--org-rule)",
                      backgroundColor: "var(--org-bg-elevated)",
                    }}
                    className="flex min-w-0 flex-col items-center justify-center gap-1.5 rounded-[2px] border py-3"
                  >
                    <OrigamiIcon
                      icon={item.icon}
                      size="md"
                      className="text-[var(--org-indigo-text)]"
                    />
                    <span className="org-mono text-[9px] text-[var(--org-ink-muted)]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </OrigamiFoldCard>
          </div>
        </section>

        {/* Section 04: Tactile Paper Motion Lab */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="org-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--org-vermilion-text)]">
                {isZh ? "04 · 纸张折展动效节律" : "04 · PAPER HINGE MOTION LAB"}
              </span>
              <h2 className="org-display mt-1 text-xl font-bold sm:text-2xl">
                {isZh ? "利落压痕落位 × 零弹簧漂浮" : "Decisive Crease Settle × Zero Bounce"}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <OrigamiButton
                size="sm"
                variant={slowFactor === 2 ? "indigo" : "paper"}
                onClick={() => setSlowFactor((f) => (f === 1 ? 2 : 1))}
              >
                <span>{slowFactor === 2 ? "2× SLOW" : "1× FOLD"}</span>
              </OrigamiButton>
              <OrigamiButton
                size="sm"
                variant="primary"
                onClick={() => {
                  setUnfoldOpen((v) => !v);
                  setUnfoldRun((r) => r + 1);
                }}
              >
                <OrigamiIcon icon={unfoldOpen ? RotateCcw : Play} size="xs" />
                <span>{isZh ? "触发折展演示" : "Trigger Fold"}</span>
              </OrigamiButton>
            </div>
          </div>

          <OrigamiFoldCard elevated innerClassName="divide-y divide-[var(--org-rule-faint)] p-0">
            {MOTION_TRACKS.map((track) => (
              <div
                key={`${track.id}-${unfoldRun}`}
                className="grid grid-cols-1 gap-3 p-4 md:grid-cols-12 md:items-center"
              >
                <div className="min-w-0 md:col-span-5">
                  <div className="flex items-center gap-2">
                    <span className="org-mono text-xs font-semibold text-[var(--org-vermilion-text)]">
                      {track.code}
                    </span>
                    <span className="text-xs font-medium text-[var(--org-ink)]">{track.label}</span>
                  </div>
                  <div className="org-mono mt-0.5 text-[11px] text-[var(--org-ink-muted)]">
                    {track.spec}
                  </div>
                </div>
                <div className="min-w-0 md:col-span-7">
                  <div
                    style={{
                      borderColor: "var(--org-rule)",
                      backgroundColor: "var(--org-bg-recess)",
                    }}
                    className="h-6 w-full overflow-hidden rounded-[2px] border"
                  >
                    <div
                      style={{
                        backgroundColor: track.accent,
                        width: unfoldOpen ? "88%" : "14%",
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
          </OrigamiFoldCard>
        </section>
      </div>
    </div>
  );
}

export default PaperOrigamiPrimitivesDemo;
