import {
  ArrowRight,
  BookMarked,
  BookOpen,
  Compass,
  Feather,
  FileText,
  KeyRound,
  LampDesk,
  Landmark,
  Library,
  Play,
  Quote,
  RotateCcw,
  ScrollText,
  Search,
  Sparkles,
  Stamp,
} from "lucide-react";
import * as React from "react";

type AcaLocale = "zh" | "en";

/**
 * Clean-room Aurelian Collegiate Archive Heraldic Crest (zero proprietary seals).
 */
export function AcademiaCrestMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M5 4H27V16C27 22.8 21.8 27.6 16 29.5C10.2 27.6 5 22.8 5 16V4Z"
        stroke="var(--aca-brass)"
        strokeWidth="1.25"
      />
      <path
        d="M8.5 7.5H23.5V15.5C23.5 20.5 19.9 24.1 16 25.8C12.1 24.1 8.5 20.5 8.5 15.5V7.5Z"
        stroke="currentColor"
        strokeWidth="0.85"
        opacity="0.7"
      />
      <path
        d="M11 19.5C12.8 18.4 14.5 18.4 16 19.5C17.5 18.4 19.2 18.4 21 19.5V12.5C19.2 11.4 17.5 11.4 16 12.5C14.5 11.4 12.8 11.4 11 12.5V19.5Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <line x1="16" y1="12.5" x2="16" y2="19.5" stroke="var(--aca-brass)" strokeWidth="1" />
      <circle cx="16" cy="9.5" r="1.4" fill="var(--aca-brass)" />
    </svg>
  );
}

/**
 * Calibrated 1.4px Engraved Fountain-Nib Icon wrapper over lucide-react.
 */
export type AcademiaIconSize = "xs" | "sm" | "md" | "lg";

const ACA_ICON_SPEC: Record<AcademiaIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.5 },
  sm: { px: 16, stroke: 1.4 },
  md: { px: 18, stroke: 1.4 },
  lg: { px: 22, stroke: 1.3 },
};

export function AcademiaIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: AcademiaIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = ACA_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Centered Ornamental Brass & Walnut Folio Rule with optional Roman numeral / fleuron.
 */
export function AcademiaOrnamentalRule({
  numeral,
  className = "",
}: {
  numeral?: string;
  className?: string;
}) {
  return (
    <div
      className={`aca-brass-draw flex w-full items-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <div className="min-w-0 flex-1 space-y-[3px]">
        <div style={{ backgroundColor: "var(--aca-rule-strong)" }} className="h-[1px] w-full" />
        <div
          style={{ backgroundColor: "var(--aca-brass)" }}
          className="h-[1px] w-full opacity-55"
        />
      </div>
      <span
        style={{ color: "var(--aca-brass-text)" }}
        className="aca-serif shrink-0 px-1 text-xs tracking-[0.24em] uppercase"
      >
        {numeral ?? "✦"}
      </span>
      <div className="min-w-0 flex-1 space-y-[3px]">
        <div style={{ backgroundColor: "var(--aca-rule-strong)" }} className="h-[1px] w-full" />
        <div
          style={{ backgroundColor: "var(--aca-brass)" }}
          className="h-[1px] w-full opacity-55"
        />
      </div>
    </div>
  );
}

/**
 * Scholarly Leather & Brass Action Button (2px folio edge, AA+ contrast in light & dark).
 */
export interface AcademiaButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "brass" | "pine" | "oxblood" | "vellum" | "footnote";
  size?: "sm" | "md";
  loading?: boolean;
}

export function AcademiaButton({
  variant = "brass",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: AcademiaButtonProps) {
  const sizeClass =
    size === "sm"
      ? "h-9 px-3.5 text-xs tracking-[0.06em]"
      : "h-10 px-4.5 text-xs tracking-[0.08em]";

  const variantStyles: Record<NonNullable<AcademiaButtonProps["variant"]>, string> = {
    brass:
      "border border-[var(--aca-brass-fill)] bg-[var(--aca-brass-fill)] text-[var(--aca-on-brass)] hover:opacity-90",
    pine: "border border-[var(--aca-brass)] bg-[var(--aca-bg-pine)] text-[var(--aca-on-pine)] hover:opacity-92",
    oxblood:
      "border border-[var(--aca-oxblood)] bg-[var(--aca-oxblood)] text-[var(--aca-on-oxblood)] hover:opacity-90",
    vellum:
      "border border-[var(--aca-rule-strong)] bg-transparent text-[var(--aca-ink)] hover:border-[var(--aca-brass)] hover:bg-[var(--aca-brass-soft)]",
    footnote:
      "border-b border-[var(--aca-brass)] bg-transparent px-0 text-[var(--aca-brass-text)] hover:border-[var(--aca-ink)] hover:text-[var(--aca-ink)]",
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{
        borderRadius: variant === "footnote" ? "0px" : "var(--aca-radius-folio)",
      }}
      className={[
        "aca-transition inline-flex cursor-pointer select-none items-center justify-center gap-1.5 font-medium whitespace-nowrap",
        variantStyles[variant],
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aca-brass)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? (
        <span aria-hidden="true" className="inline-flex items-center gap-1">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current opacity-55" />
        </span>
      ) : null}
      {children}
    </button>
  );
}

/**
 * Archival Ledger Input Field with Oxblood validation alert & ARIA bindings.
 */
export interface AcademiaFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helper?: string;
  error?: string;
}

export function AcademiaField({
  label,
  helper,
  error,
  className = "",
  id,
  ...props
}: AcademiaFieldProps) {
  const autoId = React.useId();
  const fieldId = id ?? autoId;
  const feedbackId = `${fieldId}-feedback`;
  const hasError = Boolean(error);

  return (
    <div className="min-w-0 w-full space-y-1.5">
      {label ? (
        <label
          htmlFor={fieldId}
          className="aca-smallcaps block text-[10px] text-[var(--aca-ink-muted)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={fieldId}
        aria-invalid={hasError || undefined}
        aria-describedby={error || helper ? feedbackId : undefined}
        style={{
          borderColor: hasError ? "var(--aca-oxblood)" : "var(--aca-rule-strong)",
          backgroundColor: hasError ? "var(--aca-oxblood-soft)" : "var(--aca-bg)",
          color: "var(--aca-ink)",
        }}
        className={[
          "aca-transition h-10 w-full min-w-0 rounded-[2px] border px-3 text-sm placeholder:text-[var(--aca-ink-muted)]",
          "focus:border-[var(--aca-brass)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aca-brass)]",
          "disabled:cursor-not-allowed disabled:opacity-50",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={feedbackId}
          role="alert"
          className="text-[11px] font-medium text-[var(--aca-oxblood-text)]"
        >
          ✦ {error}
        </p>
      ) : helper ? (
        <p id={feedbackId} className="text-[11px] text-[var(--aca-ink-muted)]">
          {helper}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Quiet Brass Shelf-Retrieval Loading Bar for library catalog & lending actions.
 */
export function AcademiaLoadingBar({
  label,
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div role="status" aria-live="polite" className={`min-w-0 space-y-1.5 ${className}`}>
      {label ? (
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span className="truncate text-[var(--aca-ink-secondary)]">{label}</span>
          <span className="aca-mono shrink-0 text-[10px] text-[var(--aca-brass-text)]">
            RETRIEVING
          </span>
        </div>
      ) : null}
      <div
        style={{
          borderColor: "var(--aca-rule)",
          backgroundColor: "var(--aca-bg)",
        }}
        className="relative h-1.5 w-full overflow-hidden rounded-[2px] border"
      >
        <span
          aria-hidden="true"
          style={{ backgroundColor: "var(--aca-brass-fill)" }}
          className="aca-loading-bar absolute inset-y-0 left-0 block w-1/3"
        />
      </div>
    </div>
  );
}

/**
 * Archival Shelf Stamp / Wax Seal Badge (strictly inline-flex items-center gap-1.5).
 */
export function AcademiaBadge({
  children,
  tone = "brass",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "brass" | "oxblood" | "pine" | "vellum";
  className?: string;
}) {
  const styles: Record<typeof tone, React.CSSProperties> = {
    brass: {
      borderColor: "var(--aca-brass)",
      backgroundColor: "var(--aca-brass-soft)",
      color: "var(--aca-brass-text)",
    },
    oxblood: {
      borderColor: "var(--aca-oxblood)",
      backgroundColor: "var(--aca-oxblood)",
      color: "var(--aca-on-oxblood)",
    },
    pine: {
      borderColor: "var(--aca-brass)",
      backgroundColor: "var(--aca-bg-pine)",
      color: "var(--aca-on-pine)",
    },
    vellum: {
      borderColor: "var(--aca-rule-strong)",
      backgroundColor: "var(--aca-bg-surface)",
      color: "var(--aca-ink-secondary)",
    },
  };

  return (
    <span
      style={{ borderRadius: "var(--aca-radius-folio)", ...styles[tone] }}
      className={`aca-smallcaps inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[10px] whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Roman Numeral Indexed Tab Bar (I · II · III · IV).
 */
export function AcademiaRomanTabs<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; roman: string; label: string }[];
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div
      role="tablist"
      style={{ borderColor: "var(--aca-rule)" }}
      className="inline-flex max-w-full flex-wrap items-center gap-x-5 gap-y-2 border-b pb-1"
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
              borderBottomColor: active ? "var(--aca-brass)" : "transparent",
              color: active ? "var(--aca-ink)" : "var(--aca-ink-muted)",
            }}
            className="aca-transition -mb-[5px] inline-flex cursor-pointer items-center gap-1.5 border-b-2 pb-2 text-xs font-medium whitespace-nowrap hover:text-[var(--aca-ink)]"
          >
            <span
              style={{ color: active ? "var(--aca-brass-text)" : "var(--aca-ink-muted)" }}
              className="aca-serif text-sm tracking-[0.08em]"
            >
              {opt.roman}.
            </span>
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/**
 * Tactile Brass Bankers-Lamp Desk Switch (role="switch").
 */
export function AcademiaBrassToggle({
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
        borderColor: checked ? "var(--aca-brass)" : "var(--aca-rule-strong)",
        backgroundColor: checked ? "var(--aca-bg-pine)" : "var(--aca-bg-surface)",
        borderRadius: "var(--aca-radius-folio)",
      }}
      className="aca-transition relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aca-brass)]"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--aca-brass)" : "var(--aca-ink-muted)",
          transform: checked ? "translateX(20px)" : "translateX(0px)",
          borderRadius: "1px",
          transition: "transform var(--aca-dur-drawer) var(--aca-ease-folio)",
        }}
        className="block h-4 w-4"
      />
    </button>
  );
}

/**
 * Authentic University Library Index Card Catalog component:
 * - Horizontal ruled ledger lines + crimson vertical margin rule (.aca-ruled-card)
 * - Top shelf code (e.g., MS. 408.B) & Roman volume stamp
 * - Authentic bottom-center brass rod-punch perforation hole
 */
export function AcademiaIndexCard({
  shelfCode,
  romanClass,
  title,
  author,
  note,
  meta,
  selected = false,
  showPunchHole = true,
  onClick,
  footer,
  className = "",
}: {
  shelfCode: string;
  romanClass?: string;
  title: string;
  author: string;
  note: string;
  meta?: string;
  selected?: boolean;
  showPunchHole?: boolean;
  onClick?: () => void;
  footer?: React.ReactNode;
  className?: string;
}) {
  const Tag = onClick ? "button" : "article";
  return (
    <Tag
      type={onClick ? "button" : undefined}
      onClick={onClick}
      style={{
        borderColor: selected ? "var(--aca-brass)" : "var(--aca-rule-strong)",
        borderRadius: "var(--aca-radius-card)",
      }}
      className={[
        "aca-ruled-card aca-transition relative block w-full min-w-0 border text-left",
        onClick ? "cursor-pointer hover:border-[var(--aca-brass)]" : "",
        className,
      ].join(" ")}
    >
      {/* Top Crimson Double Ledger Header */}
      <div
        style={{ borderColor: "var(--aca-card-margin)" }}
        className="flex flex-wrap items-center justify-between gap-2 border-b-2 py-2 pr-4 pl-10"
      >
        <span className="aca-mono text-xs font-medium tracking-[0.06em] text-[var(--aca-oxblood-text)]">
          {shelfCode}
        </span>
        {romanClass ? (
          <span className="aca-serif text-xs tracking-[0.14em] uppercase text-[var(--aca-brass-text)]">
            {romanClass}
          </span>
        ) : null}
      </div>

      {/* Ruled Body Content */}
      <div className={`pr-4 pl-10 pt-3.5 ${showPunchHole ? "pb-10" : "pb-5"}`}>
        <h3 className="aca-serif text-lg leading-[1.28] font-semibold text-[var(--aca-ink)]">
          {title}
        </h3>
        <p className="aca-serif-italic mt-1 text-sm text-[var(--aca-brass-text)]">{author}</p>
        <p className="mt-2.5 text-xs leading-[1.75] text-[var(--aca-ink-secondary)]">{note}</p>

        {meta ? (
          <div className="aca-mono mt-3 text-[11px] text-[var(--aca-ink-muted)]">{meta}</div>
        ) : null}

        {footer ? <div className="mt-3.5">{footer}</div> : null}
      </div>

      {/* Authentic Library Drawer Brass Rod Perforation Hole */}
      {showPunchHole ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-2.5 left-0 flex justify-center"
        >
          <span
            style={{
              backgroundColor: "var(--aca-punch-bg)",
              borderColor: selected ? "var(--aca-brass)" : "var(--aca-rule-strong)",
            }}
            className="block h-3.5 w-3.5 rounded-full border shadow-inner"
          />
        </div>
      ) : null}
    </Tag>
  );
}

/**
 * Clean-room Copperplate Engraved Scholarly SVG Plates.
 */
export type AcademiaPlateKind =
  | "cloister"
  | "astrolabe"
  | "codex"
  | "herbarium"
  | "orrery"
  | "archway";

export function AcademiaFolioPlate({
  kind,
  plateLabel,
  aspect = "portrait",
  className = "",
}: {
  kind: AcademiaPlateKind;
  plateLabel?: string;
  aspect?: "portrait" | "landscape" | "square";
  className?: string;
}) {
  const aspectCls =
    aspect === "landscape"
      ? "aspect-[16/10]"
      : aspect === "square"
        ? "aspect-square"
        : "aspect-[4/5]";

  const renderSvg = () => {
    switch (kind) {
      case "cloister":
        return (
          <svg viewBox="0 0 320 400" fill="none" className="h-full w-full" aria-hidden="true">
            <rect width="320" height="400" fill="var(--aca-bg-surface)" />
            <rect
              x="18"
              y="18"
              width="284"
              height="364"
              stroke="var(--aca-rule-strong)"
              strokeWidth="1"
            />
            <rect
              x="24"
              y="24"
              width="272"
              height="352"
              stroke="var(--aca-brass)"
              strokeWidth="0.7"
              opacity="0.6"
            />
            <path
              d="M64 330V172C64 118 106 76 160 76C214 76 256 118 256 172V330"
              stroke="var(--aca-ink)"
              strokeWidth="1.3"
            />
            <path
              d="M90 330V182C90 142 121 110 160 110C199 110 230 142 230 182V330"
              stroke="var(--aca-brass)"
              strokeWidth="1"
            />
            <path
              d="M118 330V198C118 172 136 150 160 150C184 150 202 172 202 198V330"
              stroke="var(--aca-ink)"
              strokeWidth="1"
              opacity="0.75"
            />
            <circle cx="160" cy="116" r="18" stroke="var(--aca-oxblood-text)" strokeWidth="1" />
            <line
              x1="160"
              y1="54"
              x2="160"
              y2="346"
              stroke="var(--aca-rule-strong)"
              strokeWidth="0.75"
              strokeDasharray="3 4"
            />
            <line x1="48" y1="330" x2="272" y2="330" stroke="var(--aca-ink)" strokeWidth="1.2" />
            <line x1="48" y1="342" x2="272" y2="342" stroke="var(--aca-brass)" strokeWidth="0.85" />
          </svg>
        );
      case "astrolabe":
        return (
          <svg viewBox="0 0 320 400" fill="none" className="h-full w-full" aria-hidden="true">
            <rect width="320" height="400" fill="var(--aca-bg-surface)" />
            <rect
              x="18"
              y="18"
              width="284"
              height="364"
              stroke="var(--aca-rule-strong)"
              strokeWidth="1"
            />
            <circle cx="160" cy="204" r="102" stroke="var(--aca-ink)" strokeWidth="1.35" />
            <circle cx="160" cy="204" r="90" stroke="var(--aca-brass)" strokeWidth="1" />
            <circle
              cx="160"
              cy="204"
              r="64"
              stroke="var(--aca-ink)"
              strokeWidth="0.9"
              strokeDasharray="4 3"
            />
            <circle cx="160" cy="184" r="46" stroke="var(--aca-brass)" strokeWidth="1" />
            <circle cx="160" cy="84" r="18" stroke="var(--aca-brass)" strokeWidth="1.2" />
            <line
              x1="58"
              y1="204"
              x2="262"
              y2="204"
              stroke="var(--aca-rule-strong)"
              strokeWidth="0.85"
            />
            <line
              x1="160"
              y1="102"
              x2="160"
              y2="306"
              stroke="var(--aca-rule-strong)"
              strokeWidth="0.85"
            />
            <line
              x1="92"
              y1="272"
              x2="228"
              y2="136"
              stroke="var(--aca-oxblood-text)"
              strokeWidth="1.25"
            />
            <circle cx="160" cy="204" r="5" fill="var(--aca-brass)" />
          </svg>
        );
      case "codex":
        return (
          <svg viewBox="0 0 320 400" fill="none" className="h-full w-full" aria-hidden="true">
            <rect width="320" height="400" fill="var(--aca-bg-surface)" />
            <rect
              x="18"
              y="18"
              width="284"
              height="364"
              stroke="var(--aca-rule-strong)"
              strokeWidth="1"
            />
            <path
              d="M52 104C94 94 128 98 160 118C192 98 226 94 268 104V296C226 286 192 290 160 310C128 290 94 286 52 296V104Z"
              stroke="var(--aca-ink)"
              strokeWidth="1.3"
            />
            <line x1="160" y1="118" x2="160" y2="310" stroke="var(--aca-brass)" strokeWidth="1.2" />
            <line
              x1="74"
              y1="142"
              x2="140"
              y2="148"
              stroke="var(--aca-rule-strong)"
              strokeWidth="0.9"
            />
            <line
              x1="74"
              y1="166"
              x2="140"
              y2="172"
              stroke="var(--aca-rule-strong)"
              strokeWidth="0.9"
            />
            <line
              x1="74"
              y1="190"
              x2="140"
              y2="196"
              stroke="var(--aca-rule-strong)"
              strokeWidth="0.9"
            />
            <line
              x1="74"
              y1="214"
              x2="128"
              y2="219"
              stroke="var(--aca-rule-strong)"
              strokeWidth="0.9"
            />
            <line
              x1="180"
              y1="148"
              x2="246"
              y2="142"
              stroke="var(--aca-rule-strong)"
              strokeWidth="0.9"
            />
            <line
              x1="180"
              y1="172"
              x2="246"
              y2="166"
              stroke="var(--aca-rule-strong)"
              strokeWidth="0.9"
            />
            <line
              x1="180"
              y1="196"
              x2="246"
              y2="190"
              stroke="var(--aca-rule-strong)"
              strokeWidth="0.9"
            />
            <rect
              x="180"
              y="218"
              width="54"
              height="44"
              stroke="var(--aca-brass)"
              strokeWidth="0.9"
            />
            <path
              d="M160 310V344L172 334L184 344V296"
              stroke="var(--aca-oxblood-text)"
              strokeWidth="1.15"
            />
          </svg>
        );
      case "herbarium":
        return (
          <svg viewBox="0 0 320 400" fill="none" className="h-full w-full" aria-hidden="true">
            <rect width="320" height="400" fill="var(--aca-bg-surface)" />
            <rect
              x="18"
              y="18"
              width="284"
              height="364"
              stroke="var(--aca-rule-strong)"
              strokeWidth="1"
            />
            <path d="M160 338C156 248 160 162 176 74" stroke="var(--aca-ink)" strokeWidth="1.3" />
            <path
              d="M159 258C116 242 94 206 88 164C126 178 152 214 159 258Z"
              stroke="var(--aca-brass)"
              strokeWidth="1.1"
            />
            <path
              d="M164 214C204 198 228 162 238 118C198 134 172 170 164 214Z"
              stroke="var(--aca-ink)"
              strokeWidth="1.1"
            />
            <path
              d="M168 148C140 132 126 102 124 72C150 86 164 114 168 148Z"
              stroke="var(--aca-oxblood-text)"
              strokeWidth="1"
            />
            <rect
              x="134"
              y="282"
              width="52"
              height="14"
              stroke="var(--aca-brass)"
              strokeWidth="0.9"
            />
            <line
              x1="66"
              y1="338"
              x2="254"
              y2="338"
              stroke="var(--aca-rule-strong)"
              strokeWidth="1"
            />
          </svg>
        );
      case "orrery":
        return (
          <svg viewBox="0 0 320 400" fill="none" className="h-full w-full" aria-hidden="true">
            <rect width="320" height="400" fill="var(--aca-bg-surface)" />
            <rect
              x="18"
              y="18"
              width="284"
              height="364"
              stroke="var(--aca-rule-strong)"
              strokeWidth="1"
            />
            <ellipse cx="160" cy="196" rx="108" ry="44" stroke="var(--aca-ink)" strokeWidth="1.1" />
            <ellipse cx="160" cy="196" rx="76" ry="30" stroke="var(--aca-brass)" strokeWidth="1" />
            <ellipse
              cx="160"
              cy="196"
              rx="44"
              ry="18"
              stroke="var(--aca-rule-strong)"
              strokeWidth="0.9"
            />
            <circle cx="160" cy="196" r="14" stroke="var(--aca-brass)" strokeWidth="1.25" />
            <circle cx="236" cy="196" r="6" fill="var(--aca-oxblood-text)" />
            <circle cx="102" cy="176" r="4" fill="var(--aca-ink)" />
            <line x1="160" y1="210" x2="160" y2="326" stroke="var(--aca-ink)" strokeWidth="1.2" />
            <path
              d="M116 326H204L192 310H128L116 326Z"
              stroke="var(--aca-brass)"
              strokeWidth="1.1"
            />
          </svg>
        );
      case "archway":
        return (
          <svg viewBox="0 0 320 400" fill="none" className="h-full w-full" aria-hidden="true">
            <rect width="320" height="400" fill="var(--aca-bg-surface)" />
            <rect
              x="18"
              y="18"
              width="284"
              height="364"
              stroke="var(--aca-rule-strong)"
              strokeWidth="1"
            />
            <path
              d="M68 332V168C68 118 110 78 160 60C210 78 252 118 252 168V332"
              stroke="var(--aca-ink)"
              strokeWidth="1.35"
            />
            <line x1="68" y1="208" x2="252" y2="208" stroke="var(--aca-brass)" strokeWidth="1" />
            <line
              x1="68"
              y1="256"
              x2="252"
              y2="256"
              stroke="var(--aca-rule-strong)"
              strokeWidth="0.9"
            />
            <line
              x1="68"
              y1="304"
              x2="252"
              y2="304"
              stroke="var(--aca-rule-strong)"
              strokeWidth="0.9"
            />
            <line
              x1="114"
              y1="158"
              x2="114"
              y2="332"
              stroke="var(--aca-rule-strong)"
              strokeWidth="0.9"
            />
            <line x1="160" y1="60" x2="160" y2="332" stroke="var(--aca-brass)" strokeWidth="0.9" />
            <line
              x1="206"
              y1="158"
              x2="206"
              y2="332"
              stroke="var(--aca-rule-strong)"
              strokeWidth="0.9"
            />
          </svg>
        );
    }
  };

  return (
    <div
      style={{
        borderColor: "var(--aca-rule-strong)",
        borderRadius: "var(--aca-radius-folio)",
      }}
      className={`relative w-full overflow-hidden border ${aspectCls} ${className}`}
    >
      {renderSvg()}
      {plateLabel ? (
        <span
          style={{
            backgroundColor: "var(--aca-bg)",
            borderColor: "var(--aca-brass)",
            color: "var(--aca-brass-text)",
          }}
          className="aca-mono absolute right-3 bottom-3 border px-2 py-0.5 text-[10px] tracking-[0.12em]"
        >
          {plateLabel}
        </span>
      ) : null}
    </div>
  );
}

/**
 * Clickable Scholarly Superscript Citation Marker linked to Margin Footnotes.
 */
export function AcademiaFootnoteRef({
  index,
  active,
  onClick,
  ariaLabel,
}: {
  index: number;
  active: boolean;
  onClick: () => void;
  ariaLabel: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      aria-pressed={active}
      style={{
        borderColor: active ? "var(--aca-brass)" : "var(--aca-oxblood-text)",
        backgroundColor: active ? "var(--aca-oxblood)" : "var(--aca-oxblood-soft)",
        color: active ? "var(--aca-on-oxblood)" : "var(--aca-oxblood-text)",
      }}
      className="aca-transition aca-mono mx-0.5 inline-flex -translate-y-1 cursor-pointer items-center justify-center rounded-[2px] border px-1.5 py-0 text-[10px] leading-4 font-semibold hover:opacity-90"
    >
      [{index}]
    </button>
  );
}

/**
 * Full 5-Section Interactive Primitives Lab for Dark Academia (TN-THEME-023).
 */
export function DarkAcademiaPrimitivesDemo({ locale = "zh" }: { locale?: AcaLocale } = {}) {
  const isZh = locale === "zh";

  // Section II: Index Card Catalog Specimen
  const [cardPunch, setCardPunch] = React.useState(true);
  const [selectedCard, setSelectedCard] = React.useState<"408" | "219" | "774">("408");

  // Section III: Citation Footnote Specimen
  const [activeNote, setActiveNote] = React.useState<number>(1);

  // Section IV: Plates & Controls
  const [activePlate, setActivePlate] = React.useState<AcademiaPlateKind>("astrolabe");
  const [brassLamp, setBrassLamp] = React.useState(true);
  const [romanIndex, setRomanIndex] = React.useState(true);

  // Section V: Motion Lab
  const [slowFactor, setSlowFactor] = React.useState<1 | 2>(1);
  const [motionOpen, setMotionOpen] = React.useState(true);
  const [motionRun, setMotionRun] = React.useState(0);

  const SWATCHES = [
    {
      token: "--aca-bg",
      label: isZh ? "牛津深棕 / 羊皮纸" : "Oxford Espresso / Vellum",
      hex: "#16120F / #F4EDE0",
      role: isZh ? "主阅读画布" : "Primary Canvas",
    },
    {
      token: "--aca-bg-surface",
      label: isZh ? "胡桃书桌 / 典籍亚麻" : "Walnut Study / Folio Linen",
      hex: "#211B16 / #E9DFC9",
      role: isZh ? "侧栏与抽屉衬底" : "Rail & Drawer",
    },
    {
      token: "--aca-bg-pine",
      label: isZh ? "猎人松绿" : "Hunter Pine",
      hex: "#1B3022",
      role: isZh ? "学院徽章与台灯面板" : "Collegiate Panel",
    },
    {
      token: "--aca-brass-fill",
      label: isZh ? "做旧黄铜 / 沉金" : "Antique / Burnished Brass",
      hex: "#C9A25E / #7A5A18",
      role: isZh ? "罗马卷次与书脊烫金" : "Indices & Trim",
    },
    {
      token: "--aca-oxblood",
      label: isZh ? "火漆牛血红" : "Deep Oxblood",
      hex: "#8E2C2C / #7A2323",
      role: isZh ? "火漆印章与学术引注" : "Seals & Citations",
    },
    {
      token: "--aca-ink",
      label: isZh ? "古旧羊皮墨 / 乌贼墨" : "Aged Parchment / Sepia Ink",
      hex: "#ECE2CE / #231A14",
      role: isZh ? "古典主文字" : "Primary Ink",
    },
  ];

  const CARDS = [
    {
      id: "408" as const,
      shelfCode: "MS. 408.B",
      romanClass: "CLASSIS IV · ASTRONOMIA",
      title: isZh ? "星盘历算与黄道十二宫注疏" : "Treatise on the Brass Astrolabe & Ecliptic",
      author: isZh ? "奥雷利乌斯·卡西奥多鲁斯 · 1642" : "Aurelius Cassiodorus · 1642",
      note: isZh
        ? "牛皮装帧对开本，含二十四幅铜版黄道星图与十六世纪拉丁边注。"
        : "Calfskin-bound folio containing twenty-four copperplate ecliptic diagrams and marginal scholia.",
      meta: "FOLIO 148 PP · VAULT WEST · TIER II",
    },
    {
      id: "219" as const,
      shelfCode: "MS. 219.F",
      romanClass: "CLASSIS II · PHILOLOGIA",
      title: isZh ? "修道院抄本学与古典拉丁韵律" : "Monastic Scriptoria & Classical Prosody",
      author: isZh ? "海伦娜·冯·海德堡 · 1789" : "Helena von Heidelberg · 1789",
      note: isZh
        ? "系统考据铁胆墨水配比、鹅毛笔切角与双栏羊皮纸留白比例。"
        : "Examines iron-gall ink chemistry, quill nib cuts, and double-column parchment margin ratios.",
      meta: "QUARTO 212 PP · NORTH GALLERY · OPEN",
    },
    {
      id: "774" as const,
      shelfCode: "MS. 774.A",
      romanClass: "CLASSIS VII · BOTANICA",
      title: isZh ? "高地药用植物压制标本集" : "Pressed Flora of the Northern Cloisters",
      author: isZh ? "托马斯·布莱克伍德 · 1831" : "Thomas Blackwood · 1831",
      note: isZh
        ? "附亚麻线装手绘植物根茎解剖图与冬令温室采收手记。"
        : "Sewn rag signatures preserving pressed specimens, root engravings, and conservatory notes.",
      meta: "OCTAVO 96 PP · PINE ROOM · ARCHIVE",
    },
  ];

  const FOOTNOTES: Record<number, { ref: string; zh: string; en: string }> = {
    1: {
      ref: "MS. 408.B · fol. 14r",
      zh: "牛津古籍馆藏惯例要求每张目录卡底部钻孔，以供黄铜锁杆穿入抽屉固定，防读者误抽散佚。",
      en: "Nineteenth-century library cabinets drilled a centered lower rod-hole so a brass locking bar secured every catalog card.",
    },
    2: {
      ref: "Codex Aurelianus · § III.12",
      zh: "拉丁主标题采用高对比古典衬线（Garamond 谱系），中文正文落回 PingFang SC / Noto Sans SC，确保双语清朗克制。",
      en: "Garalde Latin headings pair with modern CJK sans-serif body text so bilingual editions stay crisp without legacy CJK serif glyphs.",
    },
  };

  const PLATES: { kind: AcademiaPlateKind; roman: string; zh: string; en: string }[] = [
    { kind: "astrolabe", roman: "TAB. I", zh: "黄铜星盘", en: "Brass Astrolabe" },
    { kind: "cloister", roman: "TAB. II", zh: "拱廊回廊", en: "Vaulted Cloister" },
    { kind: "codex", roman: "TAB. III", zh: "锁链典籍", en: "Chained Codex" },
    { kind: "herbarium", roman: "TAB. IV", zh: "植物标本", en: "Pressed Herbarium" },
    { kind: "orrery", roman: "TAB. V", zh: "天体仪轨", en: "Celestial Orrery" },
    { kind: "archway", roman: "TAB. VI", zh: "书库尖拱", en: "Library Archway" },
  ];

  const MOTION_TRACKS = [
    {
      id: "rule",
      roman: "I",
      label: isZh ? "黄铜细线聚焦 (200ms)" : "Brass Rule Focus (200ms)",
      spec: "200ms · cubic-bezier(0.22, 1, 0.36, 1)",
      durationMs: 200 * slowFactor,
      accent: "var(--aca-brass-fill)",
    },
    {
      id: "drawer",
      roman: "II",
      label: isZh ? "索引卡抽屉推拉 (360ms)" : "Catalog Drawer Slide (360ms)",
      spec: "360ms · --aca-dur-drawer · oak detent",
      durationMs: 360 * slowFactor,
      accent: "var(--aca-oxblood)",
    },
    {
      id: "folio",
      roman: "III",
      label: isZh ? "羊皮书页静落 (480ms)" : "Folio Page Settle (480ms)",
      spec: "480ms · translateY(10px → 0) zero bounce",
      durationMs: 480 * slowFactor,
      accent: "var(--aca-bg-pine)",
    },
    {
      id: "candelabra",
      roman: "IV",
      label: isZh ? "卷首徽饰展开 (640ms)" : "Ornamental Rule Draw (640ms)",
      spec: "640ms · scaleX(0 → 1) centered rule",
      durationMs: 640 * slowFactor,
      accent: "var(--aca-ink)",
    },
  ];

  return (
    <div className="aca-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-8 sm:py-14">
        {/* Masthead */}
        <header className="mb-14">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <AcademiaBadge tone="oxblood">
                <AcademiaIcon icon={Stamp} size="xs" />
                <span>TN-THEME-023</span>
              </AcademiaBadge>
              <AcademiaBadge tone="pine">
                <AcademiaIcon icon={Library} size="xs" />
                <span>{isZh ? "暗黑学院 · 原语典藏" : "DARK ACADEMIA · PRIMITIVES"}</span>
              </AcademiaBadge>
            </div>
            <span className="aca-mono text-[11px] text-[var(--aca-ink-muted)]">
              MS. ARCHIVE · WCAG AA+ · MODERN CJK
            </span>
          </div>

          <AcademiaOrnamentalRule numeral="I · II · III" className="my-4" />

          <div className="grid grid-cols-1 gap-6 py-4 md:grid-cols-12 md:items-end">
            <div className="min-w-0 md:col-span-8">
              <p className="aca-smallcaps mb-2 text-[var(--aca-brass-text)]">
                {isZh ? "典籍视觉规范 · 卷册 I–V" : "SCHOLARLY SPECIFICATION · VOL. I–V"}
              </p>
              <h1 className="aca-serif text-[clamp(2.1rem,5.2vw,3.9rem)] leading-[1.06] font-semibold tracking-[-0.015em] text-[var(--aca-ink)]">
                {isZh ? "暗黑学院 / 典籍 · 原语实验室" : "Dark Academia — Scholarly Primitives"}
              </h1>
            </div>
            <div className="min-w-0 md:col-span-4 md:text-right">
              <p className="aca-serif-italic text-base text-[var(--aca-ink-muted)]">
                {isZh
                  ? "以牛津深棕书斋、穿孔索引卡、罗马卷次与黄铜羊皮纸重现古典大学图书馆。"
                  : "Oxford espresso timber, rod-punched index cards, Roman folios, and antique brass."}
              </p>
            </div>
          </div>
        </header>

        {/* SECTION I: Dual-Polarity Scholarly Palette */}
        <section className="mb-16">
          <div className="mb-6">
            <span className="aca-smallcaps text-[var(--aca-brass-text)]">
              {isZh ? "SECTIO I · 馆藏色板" : "SECTIO I · ARCHIVAL PALETTE"}
            </span>
            <h2 className="aca-serif mt-1 text-2xl font-semibold sm:text-3xl">
              {isZh ? "牛津浓缩咖啡书斋 × 羊皮纸阅览室" : "Oxford Espresso Study × Vellum Library"}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SWATCHES.map((sw) => (
              <div
                key={sw.token}
                style={{
                  borderColor: "var(--aca-rule)",
                  backgroundColor: "var(--aca-bg-surface)",
                  borderRadius: "var(--aca-radius-card)",
                }}
                className="min-w-0 border p-4"
              >
                <div className="flex items-center gap-3.5">
                  <span
                    style={{
                      backgroundColor: `var(${sw.token})`,
                      borderColor: "var(--aca-rule-strong)",
                    }}
                    className="h-11 w-11 shrink-0 rounded-[2px] border"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-[var(--aca-ink)]">{sw.label}</div>
                    <div className="aca-mono mt-0.5 text-[11px] text-[var(--aca-brass-text)]">
                      {sw.hex}
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--aca-ink-muted)]">{sw.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION II: Library Index Card Catalog Specimen */}
        <section style={{ borderColor: "var(--aca-rule)" }} className="mb-16 border-t pt-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="aca-smallcaps text-[var(--aca-brass-text)]">
                {isZh ? "SECTIO II · 图书馆穿孔索引卡" : "SECTIO II · LIBRARY INDEX CARD CATALOG"}
              </span>
              <h2 className="aca-serif mt-1 text-2xl font-semibold sm:text-3xl">
                {isZh
                  ? "横线格目录、红边栏与黄铜穿杆圆孔"
                  : "Ruled Ledger Lines, Crimson Margin & Rod Punch"}
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="aca-smallcaps text-[10px] text-[var(--aca-ink-muted)]">
                {isZh ? "穿杆圆孔" : "ROD PUNCH"}
              </span>
              <AcademiaBrassToggle
                checked={cardPunch}
                onChange={setCardPunch}
                ariaLabel={
                  isZh ? "切换索引卡底部穿杆圆孔" : "Toggle index card bottom rod punch hole"
                }
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {CARDS.map((card) => (
              <div key={card.id} className="min-w-0">
                <AcademiaIndexCard
                  shelfCode={card.shelfCode}
                  romanClass={card.romanClass}
                  title={card.title}
                  author={card.author}
                  note={card.note}
                  meta={card.meta}
                  selected={selectedCard === card.id}
                  showPunchHole={cardPunch}
                  onClick={() => setSelectedCard(card.id)}
                />
              </div>
            ))}
          </div>
        </section>

        {/* SECTION III: Typography, Roman Numerals & Margin Footnotes */}
        <section style={{ borderColor: "var(--aca-rule)" }} className="mb-16 border-t pt-12">
          <div className="mb-6">
            <span className="aca-smallcaps text-[var(--aca-brass-text)]">
              {isZh
                ? "SECTIO III · 古典排版与可点击脚注"
                : "SECTIO III · SERIF SCALE & MARGIN FOOTNOTES"}
            </span>
            <h2 className="aca-serif mt-1 text-2xl font-semibold sm:text-3xl">
              {isZh
                ? "Garamond 拉丁衬线 × 清晰现代中文无衬线"
                : "Garamond Latin Headings × Crisp Modern CJK"}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div
              style={{
                borderColor: "var(--aca-rule)",
                backgroundColor: "var(--aca-bg-surface)",
                borderRadius: "var(--aca-radius-card)",
              }}
              className="min-w-0 border p-6 lg:col-span-7"
            >
              <div className="aca-smallcaps mb-3 text-[var(--aca-brass-text)]">
                {isZh
                  ? "可交互学术引注示例（点击上标）"
                  : "INTERACTIVE CITATION SPECIMEN (CLICK MARKERS)"}
              </div>
              <p className="aca-serif text-2xl leading-[1.3] font-semibold text-[var(--aca-ink)] sm:text-3xl">
                {isZh
                  ? "卷三 · 论手稿索引抽屉与书页留白秩序"
                  : "Liber III · On Catalog Drawers & Archival Margins"}
              </p>
              <p className="aca-prose mt-4 text-sm leading-[1.9] text-[var(--aca-ink-secondary)]">
                {isZh ? (
                  <>
                    十九世纪大学图书馆以栎木抽屉与横线硬卡维系百万卷典籍的检索秩序。每张卡片下方均钻有黄铜锁杆圆孔
                    <AcademiaFootnoteRef
                      index={1}
                      active={activeNote === 1}
                      onClick={() => setActiveNote(1)}
                      ariaLabel="查看脚注 1"
                    />
                    ，以确保借阅翻查时条目不致错乱。今日数字典藏在保留拉丁古典衬线庄重感的同时，将中文界面精准落回现代无衬线字体
                    <AcademiaFootnoteRef
                      index={2}
                      active={activeNote === 2}
                      onClick={() => setActiveNote(2)}
                      ariaLabel="查看脚注 2"
                    />
                    ，实现跨越百年的阅读清晰度。
                  </>
                ) : (
                  <>
                    Nineteenth-century university reading rooms governed hundreds of thousands of
                    volumes via oak drawers and ruled cotton index cards. Each card carried a lower
                    locking rod perforation
                    <AcademiaFootnoteRef
                      index={1}
                      active={activeNote === 1}
                      onClick={() => setActiveNote(1)}
                      ariaLabel="Inspect footnote 1"
                    />{" "}
                    so visiting fellows could browse freely without misfiling. Modern bilingual
                    archives preserve Garalde dignity for Latin titles while routing CJK copy to
                    crisp sans-serif glyphs
                    <AcademiaFootnoteRef
                      index={2}
                      active={activeNote === 2}
                      onClick={() => setActiveNote(2)}
                      ariaLabel="Inspect footnote 2"
                    />
                    .
                  </>
                )}
              </p>
            </div>

            <aside
              style={{
                borderColor: "var(--aca-brass)",
                backgroundColor: "var(--aca-bg-elevated)",
                borderRadius: "var(--aca-radius-card)",
              }}
              className="min-w-0 border border-l-4 p-6 lg:col-span-5"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="aca-smallcaps text-[var(--aca-oxblood-text)]">
                  {isZh ? `边注 GLOSSARIUM [${activeNote}]` : `MARGIN FOOTNOTE [${activeNote}]`}
                </span>
                <span className="aca-mono text-[11px] text-[var(--aca-brass-text)]">
                  {FOOTNOTES[activeNote].ref}
                </span>
              </div>
              <p className="text-sm leading-[1.8] text-[var(--aca-ink-secondary)]">
                {isZh ? FOOTNOTES[activeNote].zh : FOOTNOTES[activeNote].en}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {[1, 2].map((n) => (
                  <AcademiaButton
                    key={n}
                    size="sm"
                    variant={activeNote === n ? "oxblood" : "vellum"}
                    onClick={() => setActiveNote(n)}
                  >
                    <AcademiaIcon icon={Quote} size="xs" />
                    <span>{isZh ? `引注 [${n}]` : `Note [${n}]`}</span>
                  </AcademiaButton>
                ))}
              </div>
            </aside>
          </div>
        </section>

        {/* SECTION IV: Engraved Plates, Controls & 1.4px Nib Icons */}
        <section style={{ borderColor: "var(--aca-rule)" }} className="mb-16 border-t pt-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="aca-smallcaps text-[var(--aca-brass-text)]">
                {isZh
                  ? "SECTIO IV · 铜版图谱与 1.4px 钢笔图标"
                  : "SECTIO IV · ENGRAVED PLATES & 1.4PX NIB ICONS"}
              </span>
              <h2 className="aca-serif mt-1 text-2xl font-semibold sm:text-3xl">
                {isZh
                  ? "书斋控件、猎人松绿面板与馆藏蚀刻版"
                  : "Study Controls, Hunter Pine Surfaces & Plates"}
              </h2>
            </div>

            <AcademiaRomanTabs
              value={activePlate}
              onChange={setActivePlate}
              options={PLATES.slice(0, 4).map((p, idx) => ({
                value: p.kind,
                roman: ["I", "II", "III", "IV"][idx],
                label: isZh ? p.zh : p.en,
              }))}
            />
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-4">
              <AcademiaFolioPlate
                kind={activePlate}
                plateLabel={PLATES.find((p) => p.kind === activePlate)?.roman ?? "TAB. I"}
                aspect="portrait"
              />
            </div>

            <div className="min-w-0 space-y-6 lg:col-span-8">
              <div
                style={{
                  borderColor: "var(--aca-rule)",
                  backgroundColor: "var(--aca-bg-surface)",
                  borderRadius: "var(--aca-radius-card)",
                }}
                className="border p-5"
              >
                <div className="aca-smallcaps mb-4 text-[10px] text-[var(--aca-ink-muted)]">
                  {isZh ? "典籍动作按钮与开关" : "SCHOLARLY ACTIONS & DESK SWITCHES"}
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <AcademiaButton variant="brass">
                    <AcademiaIcon icon={BookOpen} size="xs" />
                    <span>{isZh ? "调阅孤本" : "Request Folio"}</span>
                  </AcademiaButton>
                  <AcademiaButton variant="pine" loading>
                    <span>{isZh ? "调卷中" : "Retrieving"}</span>
                  </AcademiaButton>
                  <AcademiaButton variant="oxblood">
                    <AcademiaIcon icon={Stamp} size="xs" />
                    <span>{isZh ? "火漆封缄" : "Seal Entry"}</span>
                  </AcademiaButton>
                  <AcademiaButton variant="vellum" disabled>
                    <span>{isZh ? "馆内禁借" : "Vault Only"}</span>
                  </AcademiaButton>
                  <AcademiaButton variant="footnote" size="sm">
                    <span>{isZh ? "查看脚注" : "View Footnotes"}</span>
                    <AcademiaIcon icon={ArrowRight} size="xs" />
                  </AcademiaButton>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <AcademiaField
                    label={isZh ? "索书号校验（边界态示例）" : "Call Number (Validation Demo)"}
                    defaultValue="408"
                    className="aca-mono text-xs"
                    error={
                      isZh
                        ? "请以 MS. 或 CODEX 开头（如 MS. 408.B）"
                        : "Shelf mark must begin with MS. or CODEX (e.g. MS. 408.B)"
                    }
                  />
                  <AcademiaLoadingBar
                    label={isZh ? "闭架书库调卷队列同步中" : "Syncing closed-stack call slip"}
                    className="self-end pb-1"
                  />
                </div>

                <div
                  style={{ borderColor: "var(--aca-rule)" }}
                  className="mt-5 grid grid-cols-1 gap-4 border-t pt-4 sm:grid-cols-2"
                >
                  <div className="flex min-w-0 items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-[var(--aca-ink)]">
                        {isZh ? "绿色银行家台灯护眼" : "Banker's Lamp Warmth"}
                      </div>
                      <div className="aca-serif-italic text-xs text-[var(--aca-ink-muted)]">
                        {brassLamp
                          ? isZh
                            ? "已开启 · 2700K 暖烛光"
                            : "Active · 2700K candlelight"
                          : isZh
                            ? "已关闭 · 自然窗光"
                            : "Off · Daylight window"}
                      </div>
                    </div>
                    <AcademiaBrassToggle
                      checked={brassLamp}
                      onChange={setBrassLamp}
                      ariaLabel={isZh ? "切换台灯暖光" : "Toggle banker lamp warmth"}
                    />
                  </div>

                  <div className="flex min-w-0 items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-[var(--aca-ink)]">
                        {isZh ? "罗马数字卷次标号" : "Roman Numeral Folio Index"}
                      </div>
                      <div className="aca-serif-italic text-xs text-[var(--aca-ink-muted)]">
                        {romanIndex
                          ? isZh
                            ? "已启用 · I · II · III · IV"
                            : "Enabled · I · II · III · IV"
                          : isZh
                            ? "已关闭 · 阿拉伯页码"
                            : "Disabled · Arabic numerals"}
                      </div>
                    </div>
                    <AcademiaBrassToggle
                      checked={romanIndex}
                      onChange={setRomanIndex}
                      ariaLabel={isZh ? "切换罗马数字标号" : "Toggle Roman numeral index"}
                    />
                  </div>
                </div>
              </div>

              <div
                style={{
                  borderColor: "var(--aca-rule)",
                  backgroundColor: "var(--aca-bg-surface)",
                  borderRadius: "var(--aca-radius-card)",
                }}
                className="border p-5"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="aca-smallcaps text-[10px] text-[var(--aca-ink-muted)]">
                    {isZh ? "1.4PX 铜版钢笔图标矩阵" : "1.4PX ENGRAVED NIB ICON MATRIX"}
                  </span>
                  <span className="aca-mono text-[11px] text-[var(--aca-brass-text)]">
                    STROKE 1.40PX
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                  {[
                    { icon: BookOpen, label: "CODEX" },
                    { icon: ScrollText, label: "FOLIO" },
                    { icon: Feather, label: "QUILL" },
                    { icon: Compass, label: "CHART" },
                    { icon: Landmark, label: "HALL" },
                    { icon: LampDesk, label: "STUDY" },
                    { icon: BookMarked, label: "INDEX" },
                    { icon: Stamp, label: "SEAL" },
                    { icon: KeyRound, label: "VAULT" },
                    { icon: FileText, label: "SLIP" },
                    { icon: Quote, label: "GLOSS" },
                    { icon: Sparkles, label: "GILT" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      style={{
                        borderColor: "var(--aca-rule-faint)",
                        backgroundColor: "var(--aca-bg-elevated)",
                      }}
                      className="flex min-w-0 flex-col items-center justify-center gap-1.5 rounded-[2px] border py-3"
                    >
                      <AcademiaIcon
                        icon={item.icon}
                        size="md"
                        className="text-[var(--aca-brass-text)]"
                      />
                      <span className="aca-mono text-[9px] text-[var(--aca-ink-muted)]">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION V: Candlelight & Folio Turn Motion Lab */}
        <section style={{ borderColor: "var(--aca-rule)" }} className="border-t pt-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="aca-smallcaps text-[var(--aca-brass-text)]">
                {isZh ? "SECTIO V · 烛光与翻页动效" : "SECTIO V · CANDLELIGHT FOLIO MOTION LAB"}
              </span>
              <h2 className="aca-serif mt-1 text-2xl font-semibold sm:text-3xl">
                {isZh ? "零回弹沉静落位节律" : "Zero-Bounce Weighted Library Cadence"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <AcademiaButton
                size="sm"
                variant={slowFactor === 2 ? "oxblood" : "vellum"}
                onClick={() => setSlowFactor((f) => (f === 1 ? 2 : 1))}
              >
                <span>{slowFactor === 2 ? "2× SLOW" : "1× ARCHIVE"}</span>
              </AcademiaButton>
              <AcademiaButton
                size="sm"
                variant="brass"
                onClick={() => {
                  setMotionOpen((v) => !v);
                  setMotionRun((r) => r + 1);
                }}
              >
                <AcademiaIcon icon={motionOpen ? RotateCcw : Play} size="xs" />
                <span>{isZh ? "重演动效" : "Replay Motion"}</span>
              </AcademiaButton>
            </div>
          </div>

          <div
            style={{
              borderColor: "var(--aca-rule)",
              backgroundColor: "var(--aca-bg-surface)",
              borderRadius: "var(--aca-radius-card)",
            }}
            className="mb-6 divide-y border"
          >
            {MOTION_TRACKS.map((track) => (
              <div
                key={`${track.id}-${motionRun}`}
                style={{ borderColor: "var(--aca-rule-faint)" }}
                className="grid grid-cols-1 gap-3 p-4 md:grid-cols-12 md:items-center"
              >
                <div className="min-w-0 md:col-span-5">
                  <div className="flex items-center gap-2">
                    <span className="aca-serif text-sm font-semibold text-[var(--aca-brass-text)]">
                      {track.roman}.
                    </span>
                    <span className="text-xs font-medium text-[var(--aca-ink)]">{track.label}</span>
                  </div>
                  <div className="aca-mono mt-0.5 text-[11px] text-[var(--aca-ink-muted)]">
                    {track.spec}
                  </div>
                </div>
                <div className="min-w-0 md:col-span-7">
                  <div
                    style={{
                      borderColor: "var(--aca-rule)",
                      backgroundColor: "var(--aca-bg)",
                    }}
                    className="relative h-6 w-full overflow-hidden rounded-[2px] border"
                  >
                    <div
                      style={{
                        backgroundColor: track.accent,
                        width: motionOpen ? "84%" : "10%",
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
                borderColor: "var(--aca-rule)",
                borderTopColor: "var(--aca-brass)",
                backgroundColor: "var(--aca-bg-surface)",
              }}
              className="min-w-0 rounded-[2px] border border-t-2 p-5"
            >
              <div className="aca-smallcaps mb-2 text-[var(--aca-brass-text)]">
                {isZh ? "馆藏准绳 · DO" : "ARCHIVAL DISCIPLINE · DO"}
              </div>
              <p className="text-sm leading-relaxed text-[var(--aca-ink-secondary)]">
                {isZh
                  ? "以横线索引卡、穿杆圆孔、罗马数字卷次与沉静 360ms–480ms 显影营造书斋仪式感，并保证浅深色双模式均达 WCAG AA 对比度。"
                  : "Ground interfaces in ruled index cards, brass rod-punch perforations, Roman folio numerals, and calm 360ms–480ms transitions with strict WCAG AA contrast."}
              </p>
            </div>

            <div
              style={{
                borderColor: "var(--aca-rule)",
                borderTopColor: "var(--aca-oxblood)",
                backgroundColor: "var(--aca-bg-surface)",
              }}
              className="min-w-0 rounded-[2px] border border-t-2 p-5"
            >
              <div className="aca-smallcaps mb-2 text-[var(--aca-oxblood-text)]">
                {isZh ? "严禁失格 · DON'T" : "BANNED SLOP · DON'T"}
              </div>
              <p className="text-sm leading-relaxed text-[var(--aca-ink-secondary)]">
                {isZh
                  ? "禁止对中文界面强加老旧宋体、禁止高饱和霓虹渐变与圆滚滚气泡卡片，避免破坏古老学院阅览室的厚重肃静。"
                  : "Never force stiff legacy CJK serif onto Chinese UI copy, and ban neon gradients, elastic spring bounces, or bubbly SaaS pills that break scholarly gravity."}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default DarkAcademiaPrimitivesDemo;
