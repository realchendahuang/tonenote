import {
  AlertCircle,
  Bookmark,
  Check,
  Compass,
  Edit3,
  Eraser,
  Grid,
  Highlighter,
  Layers,
  Lightbulb,
  Paperclip,
  PenTool,
  Play,
  RotateCcw,
  Sparkles,
  StickyNote,
} from "lucide-react";
import * as React from "react";

export type PaperMode = "dots" | "grid" | "plain";
export type HighlighterColor = "yellow" | "mint" | "coral" | "sky";
export type SketchRoughness = "neat" | "sketchy" | "wild";
export type SketchDoodleKind =
  | "star"
  | "lightbulb"
  | "spiral"
  | "bookmark"
  | "sparkle"
  | "check-loop";

export const HIGHLIGHTER_TOKENS: Record<
  HighlighterColor,
  { bg: string; ink: string; dot: string; labelZh: string; labelEn: string; hexLight: string }
> = {
  yellow: {
    bg: "var(--skt-hl-yellow)",
    ink: "var(--skt-hl-yellow-ink)",
    dot: "var(--skt-hl-yellow-dot)",
    labelZh: "黄油黄",
    labelEn: "Butter Yellow",
    hexLight: "#FFF07C",
  },
  mint: {
    bg: "var(--skt-hl-mint)",
    ink: "var(--skt-hl-mint-ink)",
    dot: "var(--skt-hl-mint-dot)",
    labelZh: "薄荷绿",
    labelEn: "Mint",
    hexLight: "#B7F4D8",
  },
  coral: {
    bg: "var(--skt-hl-coral)",
    ink: "var(--skt-hl-coral-ink)",
    dot: "var(--skt-hl-coral-dot)",
    labelZh: "珊瑚粉",
    labelEn: "Coral",
    hexLight: "#FFC2D1",
  },
  sky: {
    bg: "var(--skt-hl-sky)",
    ink: "var(--skt-hl-sky-ink)",
    dot: "var(--skt-hl-sky-dot)",
    labelZh: "晴空蓝",
    labelEn: "Sky",
    hexLight: "#BAE6FD",
  },
};

export function roughnessClass(roughness: SketchRoughness): string {
  if (roughness === "neat") return "skt-wobble-neat";
  if (roughness === "wild") return "skt-wobble-wild";
  return "skt-wobble";
}

export function paperClass(paper: PaperMode): string {
  if (paper === "grid") return "skt-paper-grid";
  if (paper === "plain") return "skt-paper-plain";
  return "skt-paper-dots";
}

/**
 * Clean-room Hand-Drawn Sketchbook & Fineliner Mark.
 */
export function SketchMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M5 6.5C11 4.8 21.5 5.2 26.5 6C27.2 12 26.8 21 26 26.5C19.5 27.3 10.5 26.8 5.2 26C4.5 20 4.6 12 5 6.5Z"
        fill="var(--skt-hl-yellow)"
        stroke="var(--skt-stroke)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.5 19.5L21 9.5L23.5 12L13 22L9.5 23L10.5 19.5Z"
        fill="var(--skt-bg-elevated)"
        stroke="var(--skt-stroke)"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 12.5C11.5 11.8 13 12.2 14.5 12"
        stroke="var(--skt-stroke)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Calibrated 2px Rounded Felt-Tip Icon wrapper over lucide-react.
 */
export type SketchIconSize = "xs" | "sm" | "md" | "lg";

const SKT_ICON_SPEC: Record<SketchIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 2.1 },
  sm: { px: 16, stroke: 2 },
  md: { px: 18, stroke: 2 },
  lg: { px: 22, stroke: 1.9 },
};

export function SketchIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: SketchIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = SKT_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`skt-icon-round shrink-0 ${className}`}
    />
  );
}

/**
 * Hand-drawn double-pass wavy SVG underline.
 */
export function SketchUnderline({
  color = "var(--skt-stroke)",
  className = "w-full h-3",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 220 14"
      fill="none"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3 8.5C44 4.2 92 10.5 142 6.2C176 3.5 198 6.8 217 5.5"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        className="skt-stroke-draw"
      />
      <path
        d="M12 11.8C64 9.2 126 12.4 206 9.2"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.65"
      />
    </svg>
  );
}

/**
 * Custom hand-drawn sketchy SVG arrows for whiteboard flows and margin callouts.
 */
export function SketchArrow({
  direction = "right",
  className = "h-7 w-14",
}: {
  direction?: "right" | "down" | "curved";
  className?: string;
}) {
  if (direction === "down") {
    return (
      <svg viewBox="0 0 28 48" fill="none" className={className} aria-hidden="true">
        <path
          d="M14 4C12.5 16 16.5 28 14 42"
          stroke="var(--skt-stroke)"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M8.5 34.5C11 37.5 13 40 14 42.5C15.5 39.5 17.5 37 20.5 34"
          stroke="var(--skt-stroke)"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (direction === "curved") {
    return (
      <svg viewBox="0 0 80 42" fill="none" className={className} aria-hidden="true">
        <path
          d="M6 34C22 10 50 8 72 22"
          stroke="var(--skt-stroke)"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M62 14.5C66.5 17.5 69.5 20 73 22.5C68.5 23.5 65 25 60.5 27.5"
          stroke="var(--skt-stroke)"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 26" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 14C20 11.5 38 15 57 12.5"
        stroke="var(--skt-stroke)"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M48 6.5C51.5 9.2 54.5 11.2 58 12.6C54.2 14.6 51.5 17 48.5 20"
        stroke="var(--skt-stroke)"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Six clean-room hand-drawn SVG margin doodles.
 */
export function SketchDoodle({
  kind,
  className = "h-7 w-7",
}: {
  kind: SketchDoodleKind;
  className?: string;
}) {
  switch (kind) {
    case "star":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path
            d="M18.5 4L22 13.2L31.5 13.8L24.2 20L26.8 29.8L18 24.4L9.4 29.6L11.8 20.2L4.5 13.6L14.2 13L18.5 4Z"
            fill="var(--skt-hl-yellow)"
            stroke="var(--skt-stroke)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "lightbulb":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path
            d="M18 6C12.8 6 9.2 9.8 9.5 14.8C9.8 18.2 12 20 13.5 22.8H22.5C24 20 26.2 18 26.5 14.5C26.8 9.6 23.2 6 18 6Z"
            fill="var(--skt-hl-yellow)"
            stroke="var(--skt-stroke)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 26.5H22M15.2 30H20.8"
            stroke="var(--skt-stroke)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M18 2V3.5M5 14H3M33 14H31"
            stroke="var(--skt-stroke)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case "spiral":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path
            d="M18 18C18 15.5 20.5 14.5 22 16C24 18 22.8 22 19.5 23C15 24.2 11.2 20.5 11.8 15.8C12.5 10 18.2 7 23.8 9C29.5 11 31.5 18 28.5 24C25.5 29.8 17.5 32 11.5 28.8"
            stroke="var(--skt-stroke)"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );
    case "bookmark":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path
            d="M10 6.5C15 5.5 21 5.8 26 6.5L25.5 30L18 24.2L10.5 30.2L10 6.5Z"
            fill="var(--skt-hl-coral)"
            stroke="var(--skt-stroke)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "sparkle":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path
            d="M18 4C18.5 12.5 21.5 16.5 30 18C21.5 19.5 18.5 23.5 18 32C17.5 23.5 14.5 19.5 6 18C14.5 16.5 17.5 12.5 18 4Z"
            fill="var(--skt-hl-sky)"
            stroke="var(--skt-stroke)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "check-loop":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path
            d="M28 11C24.5 6.5 16.5 5.5 11 9.5C5.5 13.5 5.5 22 10.5 26.8C15.5 31.5 24 30.5 28 24.8C30.2 21.6 30.5 17.2 29.2 13.5"
            fill="var(--skt-hl-mint)"
            stroke="var(--skt-stroke)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M12.5 18.5L16.5 22.5L25.5 13"
            stroke="var(--skt-stroke)"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

/**
 * Translucent Highlighter Marker Sweep behind inline phrases (calibrated Light & Dark).
 */
export function SketchHighlight({
  color = "yellow",
  children,
  className = "",
}: {
  color?: HighlighterColor;
  children: React.ReactNode;
  className?: string;
}) {
  const token = HIGHLIGHTER_TOKENS[color];
  return (
    <mark
      style={{
        backgroundColor: token.bg,
        color: token.ink,
        borderRadius: "8px 4px 10px 3px / 4px 10px 3px 8px",
      }}
      className={`inline-block px-1.5 py-0.5 font-medium ${className}`}
    >
      {children}
    </mark>
  );
}

/**
 * Translucent Washi Masking Tape Strip pinning sticky notes and slips.
 */
export function SketchTape({
  tilt = "-2deg",
  className = "",
}: {
  tilt?: string;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      style={{
        backgroundColor: "var(--skt-tape-bg)",
        borderColor: "var(--skt-tape-border)",
        transform: `rotate(${tilt})`,
      }}
      className={`pointer-events-none block h-5 w-16 border border-dashed ${className}`}
    />
  );
}

/**
 * Wobbly Hand-Drawn Button with crisp hard offset ink shadow, physical tap press, and loading state.
 */
export interface SketchButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "ink" | "paper" | HighlighterColor;
  size?: "sm" | "md";
  roughness?: SketchRoughness;
  loading?: boolean;
}

export function SketchButton({
  variant = "yellow",
  size = "md",
  roughness = "sketchy",
  loading = false,
  disabled = false,
  className = "",
  children,
  ...props
}: SketchButtonProps) {
  const sizeClass = size === "sm" ? "h-9 px-3.5 text-sm gap-1.5" : "h-10 px-4 text-[15px] gap-2";

  const colorStyle: React.CSSProperties =
    variant === "ink"
      ? {
          backgroundColor: "var(--skt-ink)",
          color: "var(--skt-bg)",
        }
      : variant === "paper"
        ? {
            backgroundColor: "var(--skt-bg-elevated)",
            color: "var(--skt-ink)",
          }
        : {
            backgroundColor: HIGHLIGHTER_TOKENS[variant].bg,
            color: HIGHLIGHTER_TOKENS[variant].ink,
          };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{
        ...colorStyle,
        boxShadow: "var(--skt-shadow-sm)",
      }}
      className={[
        roughnessClass(roughness),
        "skt-bounce skt-hand inline-flex cursor-pointer select-none items-center justify-center font-medium whitespace-nowrap",
        "hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--skt-accent)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? (
        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path
            d="M4 12C6 6 11 4 15 8C17 10 15 15 10 15C7 15 5 13 6 10"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            className="skt-stroke-draw"
          />
        </svg>
      ) : null}
      {children}
    </button>
  );
}

/**
 * Hand-drawn pencil-scribble loading indicator with live status announcement.
 */
export function SketchSpinner({ label, className = "" }: { label?: string; className?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        backgroundColor: "var(--skt-bg-elevated)",
        boxShadow: "var(--skt-shadow-sm)",
      }}
      className={`skt-wobble-neat inline-flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-[var(--skt-ink)] ${className}`}
    >
      <span
        style={{ backgroundColor: "var(--skt-accent)", color: "var(--skt-accent-ink)" }}
        className="skt-wiggle inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
      >
        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
          <path
            d="M4 13C6.5 6 11.5 5 15 8.5C17 10.5 14.5 15.5 9.5 15C6.5 14.8 5 12 7 9.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="skt-stroke-draw"
          />
        </svg>
      </span>
      {label ? <span className="skt-hand text-sm">{label}</span> : null}
    </div>
  );
}

/**
 * Wobbly notebook input field with focus-visible accent outline and red-pen error correction mark.
 */
export interface SketchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export function SketchInput({
  label,
  error,
  icon,
  id,
  className = "",
  ...props
}: SketchInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errId = `${inputId}-error`;

  return (
    <div className="space-y-1.5">
      {label ? (
        <label htmlFor={inputId} className="skt-hand block text-sm font-bold text-[var(--skt-ink)]">
          {label}
        </label>
      ) : null}
      <div
        style={{
          borderColor: error ? "var(--skt-pen-red)" : "var(--skt-stroke)",
          backgroundColor: error ? "var(--skt-hl-coral)" : "var(--skt-bg-surface)",
        }}
        className="skt-wobble-neat flex items-center gap-2 px-3 py-2 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--skt-accent)]"
      >
        {icon ? <span className="shrink-0 text-[var(--skt-ink-muted)]">{icon}</span> : null}
        <input
          id={inputId}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error ? errId : undefined}
          style={{ color: error ? "var(--skt-hl-coral-ink)" : "var(--skt-ink)" }}
          className={`w-full min-w-0 bg-transparent text-sm focus:outline-none disabled:cursor-not-allowed disabled:opacity-45 ${className}`}
          {...props}
        />
      </div>
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--skt-pen-red)" }}
          className="skt-wiggle flex items-start gap-1.5 text-xs font-semibold"
        >
          <SketchIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}

/**
 * Toggleable Paper Background Switcher (Dot-Grid / Graph-Paper / Plain).
 */
export function SketchPaperSwitcher({
  value,
  onChange,
  locale = "zh",
}: {
  value: PaperMode;
  onChange: (next: PaperMode) => void;
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const options: { value: PaperMode; label: string }[] = [
    { value: "dots", label: isZh ? "点阵纸" : "Dot-Grid" },
    { value: "grid", label: isZh ? "方格纸" : "Graph" },
    { value: "plain", label: isZh ? "素白纸" : "Plain" },
  ];

  return (
    <div
      role="tablist"
      style={{
        backgroundColor: "var(--skt-bg-elevated)",
        boxShadow: "var(--skt-shadow-sm)",
      }}
      className="skt-wobble-neat inline-flex max-w-full flex-wrap items-center gap-1 p-1"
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
              backgroundColor: active ? "var(--skt-hl-yellow)" : "transparent",
              color: active ? "var(--skt-hl-yellow-ink)" : "var(--skt-ink-secondary)",
              borderColor: active ? "var(--skt-stroke)" : "transparent",
              borderRadius: "10px 4px 12px 5px / 5px 12px 4px 10px",
            }}
            className="skt-bounce skt-hand cursor-pointer border px-2.5 py-1 text-xs font-medium whitespace-nowrap"
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Masking-Tape Sticky Note Card with subtle playful -1.5deg / +1.5deg tilt.
 */
export function SketchStickyNote({
  color = "yellow",
  tilt = "-1.5deg",
  roughness = "sketchy",
  title,
  footer,
  children,
  className = "",
}: {
  color?: HighlighterColor;
  tilt?: string;
  roughness?: SketchRoughness;
  title?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  const token = HIGHLIGHTER_TOKENS[color];
  return (
    <div className={`min-w-0 px-1 pt-3 pb-1 ${className}`}>
      <div
        style={{
          backgroundColor: token.bg,
          color: token.ink,
          transform: `rotate(${tilt})`,
          boxShadow: "var(--skt-shadow)",
        }}
        className={`${roughnessClass(roughness)} skt-bounce relative p-4 sm:p-5 hover:rotate-0`}
      >
        <SketchTape
          tilt={tilt === "0deg" ? "-1deg" : tilt.startsWith("-") ? "2deg" : "-2deg"}
          className="absolute -top-2.5 left-1/2 -translate-x-1/2"
        />
        {title ? (
          <div className="skt-display mb-2 text-base font-bold leading-snug">{title}</div>
        ) : null}
        <div className="text-sm leading-relaxed">{children}</div>
        {footer ? (
          <div
            style={{ borderColor: "currentColor" }}
            className="mt-3.5 border-t border-dashed pt-2.5 opacity-90"
          >
            {footer}
          </div>
        ) : null}
      </div>
    </div>
  );
}

/**
 * Hand-Drawn Wobbly Toggle Switch with playful Pencil-Bounce thumb.
 */
export function SketchToggle({
  checked,
  onChange,
  ariaLabel,
  color = "mint",
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  ariaLabel: string;
  color?: HighlighterColor;
}) {
  const token = HIGHLIGHTER_TOKENS[color];
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={() => onChange(!checked)}
      style={{
        backgroundColor: checked ? token.bg : "var(--skt-bg-surface)",
        boxShadow: "var(--skt-shadow-sm)",
      }}
      className="skt-wobble-neat skt-bounce relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--skt-accent)]"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--skt-stroke)" : "var(--skt-bg-elevated)",
          borderColor: "var(--skt-stroke)",
          transform: checked ? "translateX(20px) rotate(8deg)" : "translateX(0px) rotate(-6deg)",
          borderRadius: "10px 6px 12px 5px / 6px 11px 5px 10px",
          transition:
            "transform var(--skt-dur-bounce) var(--skt-ease-pencil), background-color 140ms ease",
        }}
        className="block h-5 w-5 border-2"
      />
    </button>
  );
}

/**
 * Paper Surface Canvas container applying .skt-root and chosen paper texture.
 */
export function SketchPaperSurface({
  paper = "dots",
  className = "",
  children,
}: {
  paper?: PaperMode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`skt-root ${paperClass(paper)} min-h-full w-full overflow-x-hidden ${className}`}
    >
      {children}
    </div>
  );
}

type DemoLocale = "zh" | "en";

export function HandDrawnPrimitivesDemo({ locale = "zh" }: { locale?: DemoLocale } = {}) {
  const isZh = locale === "zh";

  // Section 1: Wobbly Radius & Paper Mode
  const [paper, setPaper] = React.useState<PaperMode>("dots");
  const [roughness, setRoughness] = React.useState<SketchRoughness>("sketchy");

  // Section 2: Highlighter Palette Tester
  const [activeHl, setActiveHl] = React.useState<HighlighterColor>("yellow");

  // Section 3: Tape & Sticky Note Kit
  const [tiltEnabled, setTiltEnabled] = React.useState(true);
  const [stickyColors, setStickyColors] = React.useState<HighlighterColor[]>([
    "yellow",
    "mint",
    "coral",
  ]);

  // Section 4: Margin Doodles selection
  const [activeDoodle, setActiveDoodle] = React.useState<SketchDoodleKind>("lightbulb");

  // Section 5: Pencil-Bounce Motion Lab
  const [slowFactor, setSlowFactor] = React.useState<1 | 2.5>(1);
  const [bounced, setBounced] = React.useState(true);
  const [wiggleRun, setWiggleRun] = React.useState(0);

  const COLOR_KEYS: HighlighterColor[] = ["yellow", "mint", "coral", "sky"];

  const cycleStickyColor = (idx: number) => {
    setStickyColors((prev) =>
      prev.map((c, i) => {
        if (i !== idx) return c;
        const nextIdx = (COLOR_KEYS.indexOf(c) + 1) % COLOR_KEYS.length;
        return COLOR_KEYS[nextIdx];
      })
    );
  };

  const MOTION_TRACKS = [
    {
      id: "jot",
      label: isZh ? "细笔轻触 (140ms)" : "Fineliner Jot (140ms)",
      spec: "140ms · --skt-ease-smooth · offset shadow press",
      durationMs: Math.round(140 * slowFactor),
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      color: "yellow" as HighlighterColor,
    },
    {
      id: "slip",
      label: isZh ? "纸签滑入 (280ms)" : "Paper Slip (280ms)",
      spec: "280ms · --skt-dur-slip · sheet & drawer glide",
      durationMs: Math.round(280 * slowFactor),
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      color: "sky" as HighlighterColor,
    },
    {
      id: "bounce",
      label: isZh ? "铅笔回弹 (340ms)" : "Pencil Bounce (340ms)",
      spec: "340ms · cubic-bezier(0.34, 1.56, 0.64, 1) · +12% spring",
      durationMs: Math.round(340 * slowFactor),
      easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      color: "mint" as HighlighterColor,
    },
    {
      id: "draw",
      label: isZh ? "手绘描线 (460ms)" : "SVG Ink Draw (460ms)",
      spec: "460ms · stroke-dashoffset + playful wiggle",
      durationMs: Math.round(460 * slowFactor),
      easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      color: "coral" as HighlighterColor,
    },
  ];

  const DOODLES: { kind: SketchDoodleKind; zh: string; en: string }[] = [
    { kind: "star", zh: "星标重点", en: "Starred Idea" },
    { kind: "lightbulb", zh: "灵感灯泡", en: "Spark Bulb" },
    { kind: "spiral", zh: "涂鸦螺旋", en: "Think Spiral" },
    { kind: "bookmark", zh: "折页书签", en: "Page Tab" },
    { kind: "sparkle", zh: "手绘闪烁", en: "Quick Spark" },
    { kind: "check-loop", zh: "圆圈勾销", en: "Done Loop" },
  ];

  return (
    <SketchPaperSurface paper={paper}>
      <div className="mx-auto max-w-[1180px] px-4 py-8 sm:px-6 sm:py-12">
        {/* Header Bar */}
        <header
          style={{
            backgroundColor: "var(--skt-bg-elevated)",
            boxShadow: "var(--skt-shadow)",
          }}
          className={`${roughnessClass(roughness)} mb-10 p-5 sm:p-7`}
        >
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <SketchMark className="h-7 w-7" />
                <SketchHighlight color="yellow">TN-THEME-010</SketchHighlight>
                <span className="skt-mono text-xs text-[var(--skt-ink-muted)]">
                  STROKE 2PX · WOBBLE BORDER · PAPER / CHALK
                </span>
              </div>
              <h1 className="skt-display text-[clamp(1.9rem,4.8vw,3.35rem)] leading-[1.12] font-bold text-[var(--skt-ink)]">
                {isZh ? "手绘草图 / 涂鸦 · 原语实验室" : "Hand-Drawn Sketch — Primitives Lab"}
              </h1>
              <div className="mt-1 max-w-[260px]">
                <SketchUnderline color="var(--skt-stroke)" />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="skt-hand text-sm text-[var(--skt-ink-muted)]">
                {isZh ? "切换纸面：" : "Paper:"}
              </span>
              <SketchPaperSwitcher value={paper} onChange={setPaper} locale={locale} />
            </div>
          </div>
        </header>

        {/* SECTION 1: Wobbly Radius & Roughness Lab */}
        <section className="mb-12">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <SketchHighlight color="sky">01</SketchHighlight>
              <h2 className="skt-display text-xl font-bold sm:text-2xl">
                {isZh ? "手绘不规则圆角与粗糙度实验室" : "Wobbly Radius & Roughness Lab"}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(["neat", "sketchy", "wild"] as SketchRoughness[]).map((level) => (
                <SketchButton
                  key={level}
                  size="sm"
                  variant={roughness === level ? "yellow" : "paper"}
                  roughness={level}
                  onClick={() => setRoughness(level)}
                >
                  <span>
                    {level === "neat"
                      ? isZh
                        ? "规整草稿 (Neat)"
                        : "Neat Draft"
                      : level === "sketchy"
                        ? isZh
                          ? "经典手绘 (Sketchy)"
                          : "Classic Sketchy"
                        : isZh
                          ? "奔放涂鸦 (Wild)"
                          : "Loose Wild"}
                  </span>
                </SketchButton>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            <div
              style={{
                backgroundColor: "var(--skt-bg-elevated)",
                boxShadow: "var(--skt-shadow)",
              }}
              className={`${roughnessClass(roughness)} min-w-0 p-6 md:col-span-7`}
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="skt-display text-lg font-bold">
                  {isZh ? "当前手绘笔触容器" : "Live Wobbly Border Container"}
                </span>
                <span className="skt-mono text-xs text-[var(--skt-ink-muted)]">
                  MODE: {roughness.toUpperCase()} · PAPER: {paper.toUpperCase()}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--skt-ink-secondary)]">
                {isZh
                  ? "利用非对称椭圆半径（255px 15px 225px 15px / 15px 225px 15px 255px）与 2px 墨线描边，无需重型图片资源即可让每个盒体呈现出真实的纸笔微颤弧度。"
                  : "Asymmetric dual-axis border-radius values paired with 2px fineliner outlines give every card tactile human tremor with pure CSS."}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <SketchButton variant="yellow" roughness={roughness}>
                  <SketchIcon icon={Edit3} size="xs" />
                  <span>{isZh ? "新建草图" : "New Sketch"}</span>
                </SketchButton>
                <SketchButton variant="mint" roughness={roughness}>
                  <SketchIcon icon={Check} size="xs" />
                  <span>{isZh ? "盖章保存" : "Stamp & Save"}</span>
                </SketchButton>
                <SketchButton variant="paper" roughness={roughness}>
                  <SketchIcon icon={Eraser} size="xs" />
                  <span>{isZh ? "橡皮擦" : "Eraser"}</span>
                </SketchButton>
              </div>
            </div>

            <div
              style={{
                backgroundColor: "var(--skt-bg-surface)",
                boxShadow: "var(--skt-shadow-sm)",
              }}
              className="skt-wobble-alt min-w-0 p-5 md:col-span-5"
            >
              <div className="skt-display mb-2 text-base font-bold">
                {isZh ? "手绘箭头与波浪下划线" : "Sketchy Arrows & Pen Underlines"}
              </div>
              <div className="my-4 flex flex-wrap items-center justify-around gap-3">
                <div className="flex flex-col items-center gap-1">
                  <SketchArrow direction="right" />
                  <span className="skt-mono text-[10px] text-[var(--skt-ink-muted)]">RIGHT</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <SketchArrow direction="curved" />
                  <span className="skt-mono text-[10px] text-[var(--skt-ink-muted)]">CURVED</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <SketchArrow direction="down" className="h-10 w-7" />
                  <span className="skt-mono text-[10px] text-[var(--skt-ink-muted)]">DOWN</span>
                </div>
              </div>
              <div className="skt-mono text-[11px] text-[var(--skt-ink-muted)]">
                radius: 255px 15px 225px 15px / 15px 225px 15px 255px
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Highlighter Palette Tester */}
        <section className="mb-12">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <SketchHighlight color="yellow">02</SketchHighlight>
              <h2 className="skt-display text-xl font-bold sm:text-2xl">
                {isZh
                  ? "四色荧光马克笔调色台（浅纸 / 黑板双校准）"
                  : "Highlighter Palette Tester (Paper & Chalkboard)"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {COLOR_KEYS.map((c) => {
                const token = HIGHLIGHTER_TOKENS[c];
                const active = activeHl === c;
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setActiveHl(c)}
                    style={{
                      backgroundColor: token.bg,
                      color: token.ink,
                      boxShadow: active ? "var(--skt-shadow-sm)" : "none",
                      transform: active ? "translateY(-2px)" : "none",
                    }}
                    className="skt-wobble-neat skt-bounce skt-hand inline-flex cursor-pointer items-center gap-1.5 px-3 py-1 text-sm font-medium"
                  >
                    <span
                      style={{ backgroundColor: token.dot, borderColor: "var(--skt-stroke)" }}
                      className="h-2.5 w-2.5 rounded-full border"
                    />
                    <span>{isZh ? token.labelZh : token.labelEn}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COLOR_KEYS.map((c) => {
              const token = HIGHLIGHTER_TOKENS[c];
              const selected = activeHl === c;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setActiveHl(c)}
                  style={{
                    backgroundColor: token.bg,
                    color: token.ink,
                    boxShadow: selected ? "var(--skt-shadow)" : "var(--skt-shadow-sm)",
                  }}
                  className={`${roughnessClass(roughness)} skt-bounce min-w-0 cursor-pointer p-4 text-left`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="skt-display text-base font-bold">
                      {isZh ? token.labelZh : token.labelEn}
                    </span>
                    <SketchIcon icon={Highlighter} size="sm" />
                  </div>
                  <div className="skt-mono mt-1 text-xs opacity-80">{token.hexLight}</div>
                  <p className="mt-2 text-xs leading-relaxed">
                    {isZh
                      ? "浅纸通透明快，深色黑板自动切换高对比度粉彩底色。"
                      : "Translucent on cream paper; shifts to rich high-contrast chalk wash in dark mode."}
                  </p>
                </button>
              );
            })}
          </div>

          <div
            style={{
              backgroundColor: "var(--skt-bg-elevated)",
              boxShadow: "var(--skt-shadow-sm)",
            }}
            className="skt-wobble-neat mt-5 p-5"
          >
            <p className="text-base leading-[1.9] text-[var(--skt-ink)]">
              {isZh ? (
                <>
                  划重点测试：在草图阶段，优先用{" "}
                  <SketchHighlight color={activeHl}>
                    {HIGHLIGHTER_TOKENS[activeHl].labelZh}荧光笔标出核心结论
                  </SketchHighlight>
                  ，让团队在三秒内看懂想法的流向，而不是迷失在过度打磨的像素里。
                </>
              ) : (
                <>
                  Live markup test: During early sketches, swipe{" "}
                  <SketchHighlight color={activeHl}>
                    {HIGHLIGHTER_TOKENS[activeHl].labelEn} highlighter over the key insight
                  </SketchHighlight>{" "}
                  so teammates grasp the idea in three seconds instead of debating pixel polish.
                </>
              )}
            </p>
          </div>
        </section>

        {/* SECTION 3: Masking-Tape & Sticky Note Kit */}
        <section className="mb-12">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <SketchHighlight color="coral">03</SketchHighlight>
              <h2 className="skt-display text-xl font-bold sm:text-2xl">
                {isZh ? "和纸胶带与微倾便签套件" : "Masking-Tape & Sticky Note Kit"}
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="skt-hand text-sm text-[var(--skt-ink-secondary)]">
                {isZh ? "±1.5° 手贴微倾" : "±1.5° Playful Tilt"}
              </span>
              <SketchToggle
                checked={tiltEnabled}
                onChange={setTiltEnabled}
                ariaLabel={isZh ? "切换便签微倾角度" : "Toggle sticky tilt"}
                color="coral"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {[
              {
                tilt: tiltEnabled ? "-1.5deg" : "0deg",
                title: isZh ? "点子 #01 · 手账感" : "Idea #01 · Tactile Warmth",
                body: isZh
                  ? "点击下方按钮可实时更换这张便签的荧光纸色！悬停时会轻轻扶正。"
                  : "Click below to cycle this note's highlighter stock! Hover gently straightens the slip.",
              },
              {
                tilt: tiltEnabled ? "1.5deg" : "0deg",
                title: isZh ? "点子 #02 · 半透明胶带" : "Idea #02 · Washi Tape",
                body: isZh
                  ? "顶部虚线和纸胶带以 2° 反向微倾贴牢纸面，营造真实桌面白板温度。"
                  : "Dashed translucent tape pins the top edge at an opposing 2° angle for real desk warmth.",
              },
              {
                tilt: tiltEnabled ? "-1deg" : "0deg",
                title: isZh ? "点子 #03 · 黑板清晰度" : "Idea #03 · Chalkboard Safe",
                body: isZh
                  ? "每张便签使用配对的 --skt-hl-*-ink 墨色，浅色深色双模式零眩光。"
                  : "Paired --skt-hl-*-ink tokens keep every note crisp on both cream paper and dark slate.",
              },
            ].map((note, idx) => (
              <SketchStickyNote
                key={note.title}
                color={stickyColors[idx]}
                tilt={note.tilt}
                roughness={roughness}
                title={note.title}
                footer={
                  <button
                    type="button"
                    onClick={() => cycleStickyColor(idx)}
                    className="skt-hand inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold underline decoration-dashed underline-offset-4"
                  >
                    <SketchIcon icon={Highlighter} size="xs" />
                    <span>{isZh ? "换一张彩纸" : "Cycle Paper Color"}</span>
                  </button>
                }
              >
                {note.body}
              </SketchStickyNote>
            ))}
          </div>
        </section>

        {/* SECTION 4: 2px Sketchy Rounded Icons & Margin Doodles */}
        <section className="mb-12">
          <div className="mb-5 flex items-center gap-2.5">
            <SketchHighlight color="mint">04</SketchHighlight>
            <h2 className="skt-display text-xl font-bold sm:text-2xl">
              {isZh
                ? "2px 圆头草图图标与页边涂鸦印章"
                : "2px Sketchy Rounded Icons & Margin Doodles"}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* 2px Rounded Lucide Icons */}
            <div
              style={{
                backgroundColor: "var(--skt-bg-elevated)",
                boxShadow: "var(--skt-shadow-sm)",
              }}
              className="skt-wobble-neat min-w-0 p-5 lg:col-span-7"
            >
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="skt-display text-sm font-bold">
                  {isZh ? "2px 圆头针管笔图标" : "2PX FELT-TIP ICON SET"}
                </span>
                <span className="skt-mono text-[11px] text-[var(--skt-ink-muted)]">
                  CAP: ROUND · STROKE: 2.0
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                {[
                  { icon: PenTool, name: "PEN" },
                  { icon: Edit3, name: "SKETCH" },
                  { icon: Highlighter, name: "MARKER" },
                  { icon: StickyNote, name: "STICKY" },
                  { icon: Eraser, name: "ERASE" },
                  { icon: Grid, name: "GRID" },
                  { icon: Paperclip, name: "CLIP" },
                  { icon: Bookmark, name: "TAB" },
                  { icon: Lightbulb, name: "IDEA" },
                  { icon: Sparkles, name: "DOODLE" },
                  { icon: Compass, name: "DRAFT" },
                  { icon: Layers, name: "SHEET" },
                ].map((item) => (
                  <div
                    key={item.name}
                    style={{
                      borderColor: "var(--skt-stroke-soft)",
                      backgroundColor: "var(--skt-bg-surface)",
                    }}
                    className="flex flex-col items-center justify-center gap-1.5 rounded-md border border-dashed py-3"
                  >
                    <SketchIcon icon={item.icon} size="lg" />
                    <span className="skt-mono text-[10px] text-[var(--skt-ink-muted)]">
                      {item.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 6 Interactive Clean-Room SVG Doodles */}
            <div
              style={{
                backgroundColor: "var(--skt-bg-elevated)",
                boxShadow: "var(--skt-shadow-sm)",
              }}
              className="skt-wobble-alt min-w-0 p-5 lg:col-span-5"
            >
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="skt-display text-sm font-bold">
                  {isZh ? "手绘涂鸦贴纸" : "CLEAN-ROOM SVG DOODLES"}
                </span>
                <span className="skt-mono text-[11px] text-[var(--skt-ink-muted)]">
                  {activeDoodle.toUpperCase()}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {DOODLES.map((d) => {
                  const selected = activeDoodle === d.kind;
                  return (
                    <button
                      key={d.kind}
                      type="button"
                      onClick={() => setActiveDoodle(d.kind)}
                      style={{
                        backgroundColor: selected
                          ? "var(--skt-hl-yellow)"
                          : "var(--skt-bg-surface)",
                        color: selected ? "var(--skt-hl-yellow-ink)" : "var(--skt-ink)",
                        boxShadow: selected ? "var(--skt-shadow-sm)" : "none",
                      }}
                      className="skt-wobble-neat skt-bounce flex cursor-pointer flex-col items-center justify-center gap-1.5 p-3"
                    >
                      <SketchDoodle kind={d.kind} className="h-8 w-8" />
                      <span className="skt-hand text-xs font-medium">{isZh ? d.zh : d.en}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: Pencil-Bounce Motion Lab */}
        <section>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <SketchHighlight color="yellow">05</SketchHighlight>
              <h2 className="skt-display text-xl font-bold sm:text-2xl">
                {isZh ? "铅笔回弹动效实验室" : "Pencil-Bounce Motion Lab"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <SketchButton
                size="sm"
                variant={slowFactor === 2.5 ? "coral" : "paper"}
                onClick={() => setSlowFactor((f) => (f === 1 ? 2.5 : 1))}
              >
                <span>{slowFactor === 2.5 ? "2.5× SLOW-MO" : "1× NATURAL"}</span>
              </SketchButton>
              <SketchButton
                size="sm"
                variant="ink"
                onClick={() => {
                  setBounced((v) => !v);
                  setWiggleRun((r) => r + 1);
                }}
              >
                <SketchIcon icon={bounced ? RotateCcw : Play} size="xs" />
                <span>{isZh ? "弹一下铅笔" : "Bounce Sketch"}</span>
              </SketchButton>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "var(--skt-bg-elevated)",
              boxShadow: "var(--skt-shadow)",
            }}
            className="skt-wobble mb-6 divide-y divide-dashed p-4 sm:p-5"
          >
            {MOTION_TRACKS.map((track) => {
              const token = HIGHLIGHTER_TOKENS[track.color];
              return (
                <div
                  key={`${track.id}-${wiggleRun}`}
                  style={{ borderColor: "var(--skt-stroke-soft)" }}
                  className="grid grid-cols-1 gap-3 py-3.5 first:pt-0 last:pb-0 md:grid-cols-12 md:items-center"
                >
                  <div className="min-w-0 md:col-span-5">
                    <div className="skt-display text-sm font-bold text-[var(--skt-ink)]">
                      {track.label}
                    </div>
                    <div className="skt-mono text-[11px] text-[var(--skt-ink-muted)]">
                      {track.spec}
                    </div>
                  </div>
                  <div className="min-w-0 md:col-span-7">
                    <div
                      style={{
                        borderColor: "var(--skt-stroke)",
                        backgroundColor: "var(--skt-bg-surface)",
                      }}
                      className="relative h-8 w-full overflow-hidden rounded-md border-2 border-dashed p-1"
                    >
                      <div
                        style={{
                          backgroundColor: token.bg,
                          borderColor: "var(--skt-stroke)",
                          width: bounced ? "76%" : "14%",
                          transitionProperty: "width",
                          transitionDuration: `${track.durationMs}ms`,
                          transitionTimingFunction: track.easing,
                        }}
                        className="h-full rounded-sm border-2"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Boundary States: Loading, Red-Pen Error & Disabled */}
          <div
            style={{
              backgroundColor: "var(--skt-bg-elevated)",
              boxShadow: "var(--skt-shadow)",
            }}
            className="skt-wobble mb-6 grid grid-cols-1 gap-5 p-5 md:grid-cols-2"
          >
            <div className="min-w-0 space-y-3.5">
              <div className="skt-display text-sm font-bold text-[var(--skt-ink)]">
                {isZh ? "手绘加载与禁用边界态" : "Sketch Loading & Disabled States"}
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <SketchButton variant="yellow" size="sm" loading>
                  {isZh ? "正在贴上便签..." : "Pinning note..."}
                </SketchButton>
                <SketchButton variant="paper" size="sm" disabled>
                  {isZh ? "已封存页" : "Archived"}
                </SketchButton>
              </div>
              <SketchSpinner
                label={isZh ? "铅笔正在描摹草稿线框..." : "Sketching notebook layout..."}
              />
            </div>

            <div className="min-w-0">
              <SketchInput
                label={isZh ? "红笔批改校验示例" : "Red-Pen Validation Specimen"}
                defaultValue="bad-email"
                error={
                  isZh
                    ? "手账邮箱缺少 @ 与域名，请补全后再盖章。"
                    : "Email needs @ and a domain before stamping the slip."
                }
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div
              style={{
                backgroundColor: "var(--skt-hl-mint)",
                color: "var(--skt-hl-mint-ink)",
                boxShadow: "var(--skt-shadow-sm)",
              }}
              className="skt-wobble-neat min-w-0 p-4"
            >
              <div className="skt-display mb-1 text-sm font-bold">
                {isZh ? "手作温度 · DO" : "TACTILE WARMTH · DO"}
              </div>
              <p className="text-xs leading-relaxed">
                {isZh
                  ? "使用轻快 340ms 铅笔微弹曲线与 2px 实体按下偏移，点缀 -1.5°/+1.5° 贴纸微倾，并遵守 prefers-reduced-motion。"
                  : "Use crisp 340ms pencil-bounce overshoot, physical 2px press depth, subtle ±1.5° sticky tilt, and prefers-reduced-motion."}
              </p>
            </div>
            <div
              style={{
                backgroundColor: "var(--skt-hl-coral)",
                color: "var(--skt-hl-coral-ink)",
                boxShadow: "var(--skt-shadow-sm)",
              }}
              className="skt-wobble-neat min-w-0 p-4"
            >
              <div className="skt-display mb-1 text-sm font-bold">
                {isZh ? "拒绝塑料感 · DON'T" : "AVOID STERILE SLOP · DON'T"}
              </div>
              <p className="text-xs leading-relaxed">
                {isZh
                  ? "禁止大面积毛玻璃、模糊柔光投影与生硬的冷灰企业卡片；别把整页文字都塞进高饱和荧光底色里。"
                  : "Avoid glossy blur glass, soft drop shadows, cold corporate chrome, or flooding long prose in blinding neon yellow."}
              </p>
            </div>
          </div>
        </section>
      </div>
    </SketchPaperSurface>
  );
}

export default HandDrawnPrimitivesDemo;
