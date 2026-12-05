import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Loader2,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import * as React from "react";

export type SnLocale = "zh" | "en";

/* ==========================================================================
 * 1. Brand Mark & Signal-Period Display Heading
 * ========================================================================== */

export function SnBrandMark({
  locale = "zh",
  compact = false,
}: {
  locale?: SnLocale;
  compact?: boolean;
}) {
  return (
    <div className="inline-flex min-w-0 items-center gap-2.5">
      <span
        aria-hidden="true"
        style={{
          backgroundColor: "var(--sn-bg-card)",
          borderColor: "var(--sn-border-strong)",
        }}
        className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--sn-radius-sm)] border"
      >
        <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none">
          <path
            d="M4 4V16M4 10L11 4M7.5 7.5L13 16"
            stroke="var(--sn-ink)"
            strokeWidth="1.8"
            strokeLinecap="square"
          />
          <rect x="13.5" y="13" width="3.5" height="3.5" fill="var(--sn-signal)" />
        </svg>
      </span>
      <div className="min-w-0">
        <div className="sn-mono flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] uppercase">
          <span style={{ color: "var(--sn-ink)" }}>KINETA LAB</span>
          {!compact && (
            <span
              style={{ color: "var(--sn-copper)" }}
              className="hidden text-[10px] sm:inline"
            >
              // {locale === "zh" ? "信号工坊" : "NETWORK"}
            </span>
          )}
        </div>
        {!compact && (
          <div
            style={{ color: "var(--sn-ink-muted)" }}
            className="sn-mono text-[10px] tracking-[0.08em] uppercase"
          >
            {locale === "zh" ? "独立建造者编辑网络" : "INDEPENDENT BUILDER COLLECTIVE"}
          </div>
        )}
      </div>
    </div>
  );
}

export interface SnDisplayHeadingProps {
  as?: "h1" | "h2" | "h3";
  size?: "hero" | "section" | "card";
  period?: boolean;
  className?: string;
  children: React.ReactNode;
}

export function SnDisplayHeading({
  as = "h2",
  size = "section",
  period = false,
  className = "",
  children,
}: SnDisplayHeadingProps) {
  const Tag = as;
  const sizeClass =
    size === "hero"
      ? "text-[clamp(2.65rem,6.8vw,5.4rem)] leading-[0.96] font-bold tracking-[-0.03em]"
      : size === "section"
        ? "text-[clamp(1.75rem,3.6vw,2.9rem)] leading-[1.04] font-bold tracking-[-0.03em]"
        : "text-[clamp(1.25rem,2vw,1.65rem)] leading-[1.12] font-semibold tracking-[-0.025em]";

  return (
    <Tag
      style={{ color: "var(--sn-ink)", fontFamily: "var(--sn-font-display)" }}
      className={`min-w-0 break-words ${sizeClass} ${className}`}
    >
      {children}
      {period ? (
        <span
          aria-hidden="true"
          style={{ backgroundColor: "var(--sn-signal)" }}
          className="ml-[0.08em] inline-block h-[0.19em] w-[0.19em] align-baseline"
        />
      ) : null}
    </Tag>
  );
}

/* ==========================================================================
 * 2. Swiss 170px-Rail Editorial Section
 * ========================================================================== */

export interface SnSwissSectionProps {
  index: string;
  kicker: string;
  meta?: string;
  title?: React.ReactNode;
  action?: React.ReactNode;
  bordered?: boolean;
  className?: string;
  children: React.ReactNode;
}

export function SnSwissSection({
  index,
  kicker,
  meta,
  title,
  action,
  bordered = true,
  className = "",
  children,
}: SnSwissSectionProps) {
  return (
    <section
      style={{ borderColor: "var(--sn-border)" }}
      className={`${bordered ? "border-t" : ""} py-10 sm:py-14 ${className}`}
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[var(--sn-rail-width)_minmax(0,1fr)] lg:gap-10">
        {/* Left 170px Swiss Index Rail */}
        <div className="flex flex-wrap items-baseline justify-between gap-2 lg:flex-col lg:justify-start lg:gap-2.5">
          <div className="flex items-center gap-2.5 lg:flex-col lg:items-start lg:gap-1.5">
            <span
              style={{ color: "var(--sn-copper)" }}
              className="sn-mono text-xs font-semibold tracking-[0.1em]"
            >
              {index}
            </span>
            <span
              style={{ color: "var(--sn-ink-muted)" }}
              className="sn-kicker"
            >
              {kicker}
            </span>
          </div>
          {meta ? (
            <span
              style={{ color: "var(--sn-ink-muted)" }}
              className="sn-mono text-[10px] tracking-[0.08em] uppercase"
            >
              {meta}
            </span>
          ) : null}
        </div>

        {/* Right Fluid Editorial Column */}
        <div className="min-w-0">
          {title || action ? (
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              {title ? <div className="min-w-0">{title}</div> : null}
              {action ? <div className="shrink-0">{action}</div> : null}
            </div>
          ) : null}
          {children}
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
 * 3. Action Button & Editorial Badge
 * ========================================================================== */

export type SnButtonVariant = "primary" | "signal" | "outline" | "ghost";
export type SnButtonSize = "sm" | "md" | "lg";

export interface SnActionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: SnButtonVariant;
  size?: SnButtonSize;
  loading?: boolean;
}

export function SnActionButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  style,
  children,
  ...rest
}: SnActionButtonProps) {
  const [hovered, setHovered] = React.useState(false);
  const isDisabled = disabled || loading;

  const sizeClass =
    size === "sm"
      ? "px-3.5 py-1.5 text-xs gap-1.5"
      : size === "lg"
        ? "px-6 py-3 text-sm gap-2"
        : "px-4.5 py-2 text-[13px] gap-2";

  const palette: React.CSSProperties =
    variant === "primary"
      ? {
          backgroundColor: hovered && !isDisabled ? "var(--sn-action-hover)" : "var(--sn-action-bg)",
          color: "var(--sn-action-ink)",
          borderColor: "transparent",
        }
      : variant === "signal"
        ? {
            backgroundColor: hovered && !isDisabled ? "var(--sn-signal-deep)" : "var(--sn-signal)",
            color: "var(--sn-on-signal)",
            borderColor: "transparent",
          }
        : variant === "outline"
          ? {
              backgroundColor: hovered && !isDisabled ? "var(--sn-bg-hover)" : "transparent",
              color: "var(--sn-ink)",
              borderColor: hovered && !isDisabled ? "var(--sn-border-strong)" : "var(--sn-border)",
            }
          : {
              backgroundColor: hovered && !isDisabled ? "var(--sn-bg-elevated)" : "transparent",
              color: hovered && !isDisabled ? "var(--sn-ink)" : "var(--sn-ink-body)",
              borderColor: "transparent",
            };

  return (
    <button
      type={rest.type ?? "button"}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      onMouseEnter={(e) => {
        setHovered(true);
        rest.onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        setHovered(false);
        rest.onMouseLeave?.(e);
      }}
      style={{ ...palette, ...style }}
      className={[
        "sn-transition sn-focus inline-flex items-center justify-center rounded-[var(--sn-radius-pill)] border font-medium whitespace-nowrap",
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer",
        sizeClass,
        className,
      ].join(" ")}
      {...rest}
    >
      {loading ? <Loader2 className="sn-spin h-3.5 w-3.5" strokeWidth={1.75} /> : null}
      {children}
    </button>
  );
}

export type SnBadgeTone = "neutral" | "signal" | "copper" | "success" | "danger";

export function SnBadge({
  tone = "neutral",
  dot = false,
  className = "",
  children,
}: {
  tone?: SnBadgeTone;
  dot?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const toneStyle: React.CSSProperties =
    tone === "signal"
      ? {
          backgroundColor: "var(--sn-signal-soft)",
          color: "var(--sn-signal-badge-ink)",
          borderColor: "var(--sn-signal-soft)",
        }
      : tone === "copper"
        ? {
            backgroundColor: "var(--sn-copper-soft)",
            color: "var(--sn-copper)",
            borderColor: "var(--sn-copper-soft)",
          }
        : tone === "success"
          ? {
              backgroundColor: "var(--sn-success-soft)",
              color: "var(--sn-success)",
              borderColor: "var(--sn-success-soft)",
            }
          : tone === "danger"
            ? {
                backgroundColor: "var(--sn-danger-soft)",
                color: "var(--sn-danger)",
                borderColor: "var(--sn-danger-soft)",
              }
            : {
                backgroundColor: "var(--sn-bg-elevated)",
                color: "var(--sn-ink-muted)",
                borderColor: "var(--sn-border)",
              };

  const dotColor =
    tone === "signal"
      ? "var(--sn-signal)"
      : tone === "copper"
        ? "var(--sn-copper)"
        : tone === "success"
          ? "var(--sn-success)"
          : tone === "danger"
            ? "var(--sn-danger)"
            : "var(--sn-ink-muted)";

  return (
    <span
      style={toneStyle}
      className={`sn-mono inline-flex items-center gap-1.5 rounded-[var(--sn-radius-pill)] border px-2.5 py-0.5 text-[10px] font-medium tracking-[0.08em] uppercase ${className}`}
    >
      {dot ? (
        <span
          aria-hidden="true"
          style={{ backgroundColor: dotColor }}
          className="h-1.5 w-1.5 shrink-0 rounded-full"
        />
      ) : null}
      {children}
    </span>
  );
}

/* ==========================================================================
 * 4. Numbered Directory Row
 * ========================================================================== */

export interface SnDirectoryRowProps {
  index: string;
  title: string;
  subtitle?: string;
  category?: string;
  meta?: string;
  active?: boolean;
  onClick?: () => void;
}

export function SnDirectoryRow({
  index,
  title,
  subtitle,
  category,
  meta,
  active = false,
  onClick,
}: SnDirectoryRowProps) {
  const [hovered, setHovered] = React.useState(false);

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderColor: "var(--sn-border)",
        backgroundColor: active
          ? "var(--sn-bg-elevated)"
          : hovered
            ? "var(--sn-bg-hover)"
            : "transparent",
      }}
      className="sn-transition sn-focus group grid w-full cursor-pointer grid-cols-[40px_minmax(0,1fr)_auto] items-center gap-3 border-b px-3 py-4 text-left sm:grid-cols-[52px_minmax(0,1.4fr)_minmax(0,0.8fr)_auto] sm:px-4"
    >
      <span
        style={{ color: active ? "var(--sn-signal-badge-ink)" : "var(--sn-copper)" }}
        className="sn-mono text-xs font-semibold tracking-[0.06em]"
      >
        {index}
      </span>

      <div className="min-w-0">
        <div
          style={{ color: "var(--sn-ink)" }}
          className="truncate text-[15px] font-semibold tracking-[-0.015em]"
        >
          {title}
        </div>
        {subtitle ? (
          <div
            style={{ color: "var(--sn-ink-muted)" }}
            className="mt-0.5 truncate text-xs"
          >
            {subtitle}
          </div>
        ) : null}
      </div>

      <div className="hidden min-w-0 sm:block">
        {category ? (
          <span
            style={{ color: "var(--sn-ink-body)" }}
            className="sn-mono block truncate text-[11px] tracking-[0.06em] uppercase"
          >
            {category}
          </span>
        ) : null}
      </div>

      <div className="flex items-center gap-3">
        {meta ? (
          <span
            style={{ color: "var(--sn-ink-muted)" }}
            className="sn-mono hidden text-[11px] tracking-[0.05em] md:inline"
          >
            {meta}
          </span>
        ) : null}
        <ArrowUpRight
          size={16}
          strokeWidth={1.5}
          style={{
            color: active || hovered ? "var(--sn-signal-badge-ink)" : "var(--sn-ink-muted)",
            transform: hovered ? "translate(2px, -2px)" : "translate(0, 0)",
          }}
          className="sn-transition shrink-0"
        />
      </div>
    </button>
  );
}

/* ==========================================================================
 * 5. Chapter Stage Switcher (01–08)
 * ========================================================================== */

export interface SnChapterItem {
  id: string;
  num: string;
  city: string;
  kicker: string;
  title: string;
  summary: string;
  schedule: string;
  metricLabel: string;
  metricValue: string;
  tags: string[];
}

export function SnChapterStage({
  chapters,
  activeId,
  onSelect,
  actionLabel,
  onAction,
}: {
  chapters: SnChapterItem[];
  activeId: string;
  onSelect: (id: string) => void;
  actionLabel?: string;
  onAction?: (chapter: SnChapterItem) => void;
}) {
  const active = chapters.find((c) => c.id === activeId) ?? chapters[0];
  if (!active) return null;

  return (
    <div className="space-y-4">
      {/* 01–08 Numbered Index Selector Strip */}
      <div
        role="tablist"
        aria-label="Chapters"
        className="grid grid-cols-4 gap-2 sm:grid-cols-8"
      >
        {chapters.map((chapter) => {
          const isSelected = chapter.id === active.id;
          return (
            <button
              key={chapter.id}
              role="tab"
              aria-selected={isSelected}
              type="button"
              onClick={() => onSelect(chapter.id)}
              style={{
                backgroundColor: isSelected ? "var(--sn-bg-elevated)" : "var(--sn-bg-card)",
                borderColor: isSelected ? "var(--sn-signal)" : "var(--sn-border)",
              }}
              className="sn-transition sn-focus flex cursor-pointer flex-col items-start gap-1 rounded-[var(--sn-radius-sm)] border px-2.5 py-2 text-left"
            >
              <div className="flex w-full items-center justify-between gap-1">
                <span
                  style={{
                    color: isSelected ? "var(--sn-signal-badge-ink)" : "var(--sn-copper)",
                  }}
                  className="sn-mono text-xs font-semibold"
                >
                  {chapter.num}
                </span>
                {isSelected ? (
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: "var(--sn-signal)" }}
                    className="h-1.5 w-1.5"
                  />
                ) : null}
              </div>
              <span
                style={{
                  color: isSelected ? "var(--sn-ink)" : "var(--sn-ink-muted)",
                }}
                className="sn-mono w-full truncate text-[10px] tracking-[0.06em] uppercase"
              >
                {chapter.city}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Chapter Editorial Stage Card */}
      <div
        key={active.id}
        role="tabpanel"
        className="sn-card-warm sn-stage-enter grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)]"
      >
        <div className="flex min-w-0 flex-col justify-between gap-5">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2.5">
              <SnBadge tone="signal" dot>
                CHAPTER {active.num}
              </SnBadge>
              <span
                style={{ color: "var(--sn-ink-muted)" }}
                className="sn-kicker"
              >
                {active.kicker}
              </span>
            </div>
            <h3
              style={{ color: "var(--sn-ink)", fontFamily: "var(--sn-font-display)" }}
              className="text-[clamp(1.5rem,3vw,2.35rem)] leading-[1.06] font-bold tracking-[-0.03em]"
            >
              {active.title}
              <span
                aria-hidden="true"
                style={{ backgroundColor: "var(--sn-signal)" }}
                className="ml-1 inline-block h-[0.2em] w-[0.2em]"
              />
            </h3>
            <p
              style={{ color: "var(--sn-ink-body)" }}
              className="mt-3 max-w-2xl text-sm leading-relaxed sm:text-[15px]"
            >
              {active.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {active.tags.map((tag) => (
              <SnBadge key={tag} tone="neutral">
                {tag}
              </SnBadge>
            ))}
          </div>
        </div>

        {/* Right Architectural Chapter Telemetry Panel */}
        <div
          style={{
            backgroundColor: "var(--sn-bg-elevated)",
            borderColor: "var(--sn-border)",
          }}
          className="flex min-w-0 flex-col justify-between gap-5 rounded-[var(--sn-radius-md)] border p-5"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <div
                style={{ color: "var(--sn-ink-muted)" }}
                className="sn-kicker"
              >
                {active.metricLabel}
              </div>
              <div
                style={{ color: "var(--sn-ink)" }}
                className="sn-mono mt-1.5 text-3xl font-bold tracking-[-0.03em]"
              >
                {active.metricValue}
              </div>
            </div>
            <span
              style={{ color: "var(--sn-copper)" }}
              className="sn-mono text-3xl leading-none font-bold opacity-75"
            >
              {active.num}
            </span>
          </div>

          <div
            style={{ borderColor: "var(--sn-border)" }}
            className="border-t pt-4"
          >
            <div
              style={{ color: "var(--sn-ink-muted)" }}
              className="sn-kicker"
            >
              {active.city}
            </div>
            <div
              style={{ color: "var(--sn-ink-body)" }}
              className="sn-mono mt-1 text-xs font-medium"
            >
              {active.schedule}
            </div>
          </div>

          {actionLabel ? (
            <SnActionButton
              variant="primary"
              size="sm"
              onClick={() => onAction?.(active)}
              className="w-full justify-between"
            >
              <span>{actionLabel}</span>
              <ArrowRight size={14} strokeWidth={1.6} />
            </SnActionButton>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
 * 6. Full-Bleed Signal Orange High-Conviction CTA Tile
 * ========================================================================== */

export function SnSignalCtaTile({
  kicker,
  title,
  description,
  actionLabel,
  meta,
  onClick,
}: {
  kicker: string;
  title: string;
  description: string;
  actionLabel: string;
  meta?: string;
  onClick?: () => void;
}) {
  const [hovered, setHovered] = React.useState(false);

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        backgroundColor: hovered ? "var(--sn-signal-deep)" : "var(--sn-signal)",
        color: "var(--sn-on-signal)",
      }}
      className="sn-transition sn-focus group flex w-full cursor-pointer flex-col justify-between gap-8 rounded-[var(--sn-radius-md)] p-6 text-left sm:p-8 lg:flex-row lg:items-end"
    >
      <div className="min-w-0 space-y-3">
        <div className="sn-kicker flex items-center gap-2 font-semibold">
          <span
            aria-hidden="true"
            style={{ backgroundColor: "var(--sn-on-signal)" }}
            className="inline-block h-1.5 w-1.5"
          />
          <span>{kicker}</span>
          {meta ? <span className="opacity-75">· {meta}</span> : null}
        </div>
        <div
          style={{ fontFamily: "var(--sn-font-display)" }}
          className="text-[clamp(1.75rem,3.8vw,3rem)] leading-[1.02] font-bold tracking-[-0.03em]"
        >
          {title}
        </div>
        <p className="max-w-xl text-sm leading-relaxed font-medium opacity-90 sm:text-[15px]">
          {description}
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <span
          style={{
            backgroundColor: "var(--sn-on-signal)",
            color: "#f7f7f5",
          }}
          className="inline-flex items-center gap-2 rounded-[var(--sn-radius-pill)] px-5 py-2.5 text-sm font-semibold"
        >
          <span>{actionLabel}</span>
          <ArrowUpRight
            size={16}
            strokeWidth={1.75}
            style={{
              transform: hovered ? "translate(2px, -2px)" : "translate(0, 0)",
            }}
            className="sn-transition"
          />
        </span>
      </div>
    </button>
  );
}

/* ==========================================================================
 * 7. Countable Filter Bar
 * ========================================================================== */

export interface SnFilterOption {
  id: string;
  label: string;
  count: number;
}

export function SnFilterBar({
  options,
  value,
  onChange,
  label,
}: {
  options: SnFilterOption[];
  value: string;
  onChange: (id: string) => void;
  label?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={label ?? "Filter"}
      className="flex flex-wrap items-center gap-2"
    >
      {options.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            role="tab"
            aria-selected={active}
            type="button"
            onClick={() => onChange(opt.id)}
            style={{
              backgroundColor: active ? "var(--sn-action-bg)" : "var(--sn-bg-card)",
              color: active ? "var(--sn-action-ink)" : "var(--sn-ink-body)",
              borderColor: active ? "var(--sn-action-bg)" : "var(--sn-border)",
            }}
            className="sn-transition sn-focus inline-flex cursor-pointer items-center gap-2 rounded-[var(--sn-radius-pill)] border px-3.5 py-1.5 text-xs font-medium"
          >
            {active ? (
              <span
                aria-hidden="true"
                style={{ backgroundColor: "var(--sn-signal)" }}
                className="h-1.5 w-1.5 rounded-full"
              />
            ) : null}
            <span>{opt.label}</span>
            <span
              style={{
                color: active ? "var(--sn-action-ink)" : "var(--sn-ink-muted)",
              }}
              className="sn-mono text-[10px] opacity-80"
            >
              {String(opt.count).padStart(2, "0")}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* ==========================================================================
 * 8. Warm-Glow Impact KPI Card
 * ========================================================================== */

export function SnImpactKpiCard({
  index,
  label,
  value,
  unit,
  delta,
  deltaTone = "signal",
  caption,
  warm = false,
}: {
  index?: string;
  label: string;
  value: string;
  unit?: string;
  delta?: string;
  deltaTone?: SnBadgeTone;
  caption?: string;
  warm?: boolean;
}) {
  return (
    <div
      className={`${warm ? "sn-card-warm" : "sn-card"} flex min-w-0 flex-col justify-between gap-4 p-5`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          {index ? (
            <span
              style={{ color: "var(--sn-copper)" }}
              className="sn-mono mr-2 text-[10px] font-semibold"
            >
              {index}
            </span>
          ) : null}
          <span
            style={{ color: "var(--sn-ink-muted)" }}
            className="sn-kicker"
          >
            {label}
          </span>
        </div>
        {delta ? <SnBadge tone={deltaTone}>{delta}</SnBadge> : null}
      </div>

      <div className="flex items-baseline gap-1.5">
        <span
          style={{
            color: warm ? "var(--sn-signal-text)" : "var(--sn-ink)",
            fontFamily: "var(--sn-font-display)",
          }}
          className="sn-mono text-[clamp(2rem,3.8vw,2.85rem)] leading-none font-bold tracking-[-0.03em]"
        >
          {value}
        </span>
        {unit ? (
          <span
            style={{ color: "var(--sn-ink-muted)" }}
            className="sn-mono text-xs font-medium"
          >
            {unit}
          </span>
        ) : null}
      </div>

      {caption ? (
        <p
          style={{ color: "var(--sn-ink-body)" }}
          className="text-xs leading-relaxed"
        >
          {caption}
        </p>
      ) : null}
    </div>
  );
}

/* ==========================================================================
 * 9. Segmented Milestone Distribution Bar
 * ========================================================================== */

export interface SnMilestoneSegment {
  id: string;
  label: string;
  value: number;
  tone: "signal" | "warm" | "copper" | "ink" | "muted";
}

export function SnMilestoneBar({
  title,
  totalLabel,
  segments,
}: {
  title?: string;
  totalLabel?: string;
  segments: SnMilestoneSegment[];
}) {
  const total = segments.reduce((sum, s) => sum + s.value, 0) || 1;

  const toneColor = (tone: SnMilestoneSegment["tone"]) =>
    tone === "signal"
      ? "var(--sn-signal)"
      : tone === "warm"
        ? "var(--sn-signal-warm)"
        : tone === "copper"
          ? "var(--sn-copper)"
          : tone === "ink"
            ? "var(--sn-ink)"
            : "var(--sn-border-strong)";

  return (
    <div className="sn-card space-y-4 p-5">
      {title || totalLabel ? (
        <div className="flex flex-wrap items-center justify-between gap-2">
          {title ? (
            <span style={{ color: "var(--sn-ink)" }} className="text-sm font-semibold">
              {title}
            </span>
          ) : null}
          {totalLabel ? (
            <span style={{ color: "var(--sn-ink-muted)" }} className="sn-kicker">
              {totalLabel}
            </span>
          ) : null}
        </div>
      ) : null}

      {/* Proportional Segmented Track */}
      <div
        style={{ backgroundColor: "var(--sn-bg-elevated)" }}
        className="flex h-3 w-full gap-[2px] overflow-hidden rounded-[var(--sn-radius-sm)] p-[2px]"
      >
        {segments.map((seg) => {
          const pct = (seg.value / total) * 100;
          return (
            <div
              key={seg.id}
              title={`${seg.label}: ${seg.value} (${pct.toFixed(1)}%)`}
              style={{
                width: `${pct}%`,
                backgroundColor: toneColor(seg.tone),
              }}
              className="h-full rounded-[2px]"
            />
          );
        })}
      </div>

      {/* Tabular Legend */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {segments.map((seg) => {
          const pct = ((seg.value / total) * 100).toFixed(1);
          return (
            <div key={seg.id} className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: toneColor(seg.tone) }}
                  className="h-2 w-2 shrink-0 rounded-[1px]"
                />
                <span
                  style={{ color: "var(--sn-ink-muted)" }}
                  className="truncate text-xs"
                >
                  {seg.label}
                </span>
              </div>
              <div className="sn-mono mt-1 flex items-baseline gap-1.5">
                <span
                  style={{ color: "var(--sn-ink)" }}
                  className="text-sm font-semibold"
                >
                  {seg.value.toLocaleString()}
                </span>
                <span
                  style={{ color: "var(--sn-ink-muted)" }}
                  className="text-[11px]"
                >
                  {pct}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ==========================================================================
 * 10. Orange-Glow Trend Chart (Pure SVG)
 * ========================================================================== */

export interface SnTrendPoint {
  label: string;
  value: number;
  detail: string;
}

export function SnTrendChart({
  title,
  kicker,
  points,
  unit = "",
}: {
  title: string;
  kicker?: string;
  points: SnTrendPoint[];
  unit?: string;
}) {
  const [activeIdx, setActiveIdx] = React.useState(Math.max(0, points.length - 1));
  const chartId = React.useId().replace(/:/g, "");

  if (points.length < 2) return null;

  const width = 760;
  const height = 228;
  const padX = 32;
  const padY = 20;
  const clampedIdx = Math.min(activeIdx, points.length - 1);
  const maxVal = Math.max(...points.map((p) => p.value)) * 1.1;
  const minVal = Math.min(...points.map((p) => p.value)) * 0.85;
  const span = Math.max(1, maxVal - minVal);

  const coords = points.map((p, idx) => {
    const x = padX + (idx / (points.length - 1)) * (width - padX * 2);
    const y = height - padY - ((p.value - minVal) / span) * (height - padY * 2);
    return { x, y, ...p };
  });

  const linePath = coords
    .map((c, idx) => `${idx === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(" ");
  const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${height - padY} L ${coords[0].x.toFixed(1)} ${height - padY} Z`;
  const activePoint = coords[clampedIdx] ?? coords[coords.length - 1];

  return (
    <div className="sn-card flex min-w-0 flex-col gap-4 p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          {kicker ? (
            <div style={{ color: "var(--sn-copper)" }} className="sn-kicker">
              {kicker}
            </div>
          ) : null}
          <h3 style={{ color: "var(--sn-ink)" }} className="mt-1 text-base font-semibold">
            {title}
          </h3>
        </div>
        <div className="text-right">
          <div style={{ color: "var(--sn-signal-text)" }} className="sn-mono text-xl font-bold">
            {activePoint.value.toLocaleString()}
            {unit}
          </div>
          <div style={{ color: "var(--sn-ink-muted)" }} className="sn-mono text-[11px]">
            {activePoint.label} · {activePoint.detail}
          </div>
        </div>
      </div>

      <div className="w-full">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="block h-auto w-full"
          role="img"
          aria-label={title}
        >
          <defs>
            <linearGradient id={`sn-grad-${chartId}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" style={{ stopColor: "var(--sn-chart-fill-top)" }} />
              <stop offset="100%" style={{ stopColor: "var(--sn-chart-fill-bottom)" }} />
            </linearGradient>
          </defs>

          {/* Horizontal Editorial Grid Rules */}
          {[0.2, 0.5, 0.8].map((ratio) => {
            const y = padY + ratio * (height - padY * 2);
            return (
              <line
                key={ratio}
                x1={padX}
                y1={y}
                x2={width - padX}
                y2={y}
                stroke="var(--sn-chart-grid)"
                strokeWidth="1"
              />
            );
          })}

          {/* Area Glow & Signal Stroke */}
          <path d={areaPath} fill={`url(#sn-grad-${chartId})`} />
          <path
            d={linePath}
            fill="none"
            stroke="var(--sn-signal)"
            strokeWidth="2.2"
            strokeLinejoin="miter"
          />

          {/* Active Hairline Cursor */}
          <line
            x1={activePoint.x}
            y1={padY}
            x2={activePoint.x}
            y2={height}
            stroke="var(--sn-signal)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          {/* Interactive Datum Points */}
          {coords.map((c, idx) => {
            const selected = idx === clampedIdx;
            return (
              <g
                key={c.label}
                className="cursor-pointer"
                onClick={() => setActiveIdx(idx)}
                onMouseEnter={() => setActiveIdx(idx)}
              >
                <circle cx={c.x} cy={c.y} r="16" fill="transparent" />
                {selected ? (
                  <rect
                    x={c.x - 4.5}
                    y={c.y - 4.5}
                    width="9"
                    height="9"
                    fill="var(--sn-signal)"
                    stroke="var(--sn-bg-card)"
                    strokeWidth="2"
                  />
                ) : (
                  <circle
                    cx={c.x}
                    cy={c.y}
                    r="2.75"
                    fill="var(--sn-bg-card)"
                    stroke="var(--sn-signal)"
                    strokeWidth="1.5"
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* X-Axis Interactive Tick Selector — 1:1 aligned to SVG coordinates */}
        <div
          style={{ borderColor: "var(--sn-border)" }}
          className="relative h-7 w-full border-t"
        >
          {coords.map((c, idx) => {
            const selected = idx === clampedIdx;
            const leftPct = `${((c.x / width) * 100).toFixed(4)}%`;
            return (
              <button
                key={c.label}
                type="button"
                onClick={() => setActiveIdx(idx)}
                style={{
                  left: leftPct,
                  color: selected ? "var(--sn-signal-text)" : "var(--sn-ink-muted)",
                }}
                className="sn-transition sn-mono sn-focus absolute top-1.5 -translate-x-1/2 cursor-pointer px-1 py-0.5 text-[10px] font-medium whitespace-nowrap uppercase"
              >
                {c.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
 * 11. Reduced-Motion-Safe Editorial Marquee Strip
 * ========================================================================== */

export function SnMarqueeStrip({ items }: { items: string[] }) {
  const doubled = [...items, ...items];
  return (
    <div
      style={{
        backgroundColor: "var(--sn-bg-soft)",
        borderColor: "var(--sn-border)",
      }}
      className="w-full overflow-hidden border-y py-3"
    >
      <div className="sn-marquee-track items-center">
        {doubled.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="sn-mono inline-flex items-center gap-4 pr-6 text-[11px] font-medium tracking-[0.1em] uppercase whitespace-nowrap"
          >
            <span style={{ color: "var(--sn-ink-body)" }}>{item}</span>
            <span
              aria-hidden="true"
              style={{ backgroundColor: "var(--sn-signal)" }}
              className="inline-block h-1.5 w-1.5"
            />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ==========================================================================
 * 12. Editorial Form Controls (Input, Textarea, Toggle)
 * ========================================================================== */

export interface SnInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  index?: string;
  hint?: string;
  error?: string;
}

export function SnInput({
  label,
  index,
  hint,
  error,
  id,
  className = "",
  ...rest
}: SnInputProps) {
  const generatedId = React.useId();
  const fieldId = id ?? generatedId;

  return (
    <div className={`min-w-0 space-y-1.5 ${className}`}>
      <label
        htmlFor={fieldId}
        className="flex items-center justify-between gap-2 text-xs font-medium"
      >
        <span style={{ color: "var(--sn-ink)" }}>
          {index ? (
            <span style={{ color: "var(--sn-copper)" }} className="sn-mono mr-2 text-[11px]">
              {index}
            </span>
          ) : null}
          {label}
        </span>
        {hint ? (
          <span style={{ color: "var(--sn-ink-muted)" }} className="sn-mono text-[10px]">
            {hint}
          </span>
        ) : null}
      </label>
      <input
        id={fieldId}
        aria-invalid={Boolean(error) || undefined}
        style={{
          backgroundColor: "var(--sn-bg-elevated)",
          color: "var(--sn-ink)",
          borderColor: error ? "var(--sn-danger)" : "var(--sn-border)",
        }}
        className="sn-transition sn-focus w-full rounded-[var(--sn-radius-sm)] border px-3.5 py-2.5 text-sm"
        {...rest}
      />
      {error ? (
        <p role="alert" style={{ color: "var(--sn-danger)" }} className="sn-mono text-[11px]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export interface SnTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  index?: string;
  error?: string;
}

export function SnTextarea({
  label,
  index,
  error,
  id,
  className = "",
  ...rest
}: SnTextareaProps) {
  const generatedId = React.useId();
  const fieldId = id ?? generatedId;

  return (
    <div className={`min-w-0 space-y-1.5 ${className}`}>
      <label htmlFor={fieldId} className="block text-xs font-medium" style={{ color: "var(--sn-ink)" }}>
        {index ? (
          <span style={{ color: "var(--sn-copper)" }} className="sn-mono mr-2 text-[11px]">
            {index}
          </span>
        ) : null}
        {label}
      </label>
      <textarea
        id={fieldId}
        aria-invalid={Boolean(error) || undefined}
        style={{
          backgroundColor: "var(--sn-bg-elevated)",
          color: "var(--sn-ink)",
          borderColor: error ? "var(--sn-danger)" : "var(--sn-border)",
        }}
        className="sn-transition sn-focus w-full rounded-[var(--sn-radius-sm)] border px-3.5 py-2.5 text-sm leading-relaxed"
        {...rest}
      />
      {error ? (
        <p role="alert" style={{ color: "var(--sn-danger)" }} className="sn-mono text-[11px]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function SnToggle({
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
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      style={{
        borderColor: "var(--sn-border)",
        backgroundColor: checked ? "var(--sn-bg-elevated)" : "transparent",
      }}
      className="sn-transition sn-focus flex w-full cursor-pointer items-center justify-between gap-4 rounded-[var(--sn-radius-sm)] border px-4 py-3 text-left"
    >
      <div className="min-w-0">
        <div style={{ color: "var(--sn-ink)" }} className="text-sm font-medium">
          {label}
        </div>
        {description ? (
          <div style={{ color: "var(--sn-ink-muted)" }} className="mt-0.5 text-xs">
            {description}
          </div>
        ) : null}
      </div>
      <span
        aria-hidden="true"
        style={{
          backgroundColor: checked ? "var(--sn-signal)" : "var(--sn-border)",
        }}
        className="sn-transition relative inline-flex h-5 w-9 shrink-0 items-center rounded-[var(--sn-radius-pill)] p-0.5"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--sn-on-signal)" : "var(--sn-ink)",
            transform: checked ? "translateX(16px)" : "translateX(0px)",
          }}
          className="sn-transition h-4 w-4 rounded-full"
        />
      </span>
    </button>
  );
}

/* ==========================================================================
 * 13. Primitives Showcase Scene (Default Export)
 * ========================================================================== */

const DEMO_CHAPTERS_ZH: SnChapterItem[] = [
  {
    id: "ch-01",
    num: "01",
    city: "上海",
    kicker: "硬件原语 · 季度冲刺",
    title: "开源桌面仪表的工业外壳共创",
    summary: "18 位工业设计师与嵌入式工程师在 48 小时内完成铝合金 CNC 旋钮与电子墨水桌牌原型，全部 CAD 图纸开源归档。",
    schedule: "周六 14:00 · 静安工坊 B2",
    metricLabel: "开源提交",
    metricValue: "142",
    tags: ["CNC", "嵌入式", "开源图纸"],
  },
  {
    id: "ch-02",
    num: "02",
    city: "东京",
    kicker: "字体工程 · 排印对谈",
    title: "中日拉丁混排等宽字阶校对营",
    summary: "围绕 11px 索引栏与 84px 巨幅海报字体的光学基线对齐，实测高对比暗色屏下的字重衰减补偿策略。",
    schedule: "周日 16:30 · 代官山工作室",
    metricLabel: "校对样本",
    metricValue: "68",
    tags: ["混排", "字阶", "暗色校色"],
  },
  {
    id: "ch-03",
    num: "03",
    city: "苏黎世",
    kicker: "栅格系统 · 档案整理",
    title: "170px 瑞士边栏与响应式断点实验",
    summary: "将经典印刷网格索引转译为现代数字组件，确保 390px 窄屏与 1440px 宽屏保持一致的纵向视觉主轴。",
    schedule: "周四 19:00 · LIMMAT 展厅",
    metricLabel: "归档模板",
    metricValue: "24",
    tags: ["170PX RAIL", "网格", "无障碍"],
  },
  {
    id: "ch-04",
    num: "04",
    city: "柏林",
    kicker: "合成声学 · 夜间演示",
    title: "模块化音频界面与触觉旋钮实验室",
    summary: "抛弃拟物阴影，以 1px 碳黑细线与高饱和信号橙指示灯重构多轨合成器控制面板。",
    schedule: "周五 20:00 · KREUZBERG LAB",
    metricLabel: "现场演出",
    metricValue: "09",
    tags: ["声学", "指示灯", "硬件 UI"],
  },
];

const DEMO_CHAPTERS_EN: SnChapterItem[] = [
  {
    id: "ch-01",
    num: "01",
    city: "SHANGHAI",
    kicker: "HARDWARE SPRINT · EDITION IV",
    title: "Open-Enclosure Desktop Instrumentation",
    summary: "18 industrial designers and firmware engineers shipped milled-aluminum rotary dials and e-paper status plates in 48 hours, publishing every STEP file.",
    schedule: "SAT 14:00 · JINGAN STUDIO B2",
    metricLabel: "OPEN COMMITS",
    metricValue: "142",
    tags: ["CNC", "FIRMWARE", "OPEN CAD"],
  },
  {
    id: "ch-02",
    num: "02",
    city: "TOKYO",
    kicker: "TYPE ENGINEERING · STUDIO SESSION",
    title: "Bilingual CJK & Latin Tabular Baseline Clinic",
    summary: "Optical calibration pairing 11px technical monospace indices with 84px grotesque display headers under dark-room matte luminance.",
    schedule: "SUN 16:30 · DAIKANYAMA LOFT",
    metricLabel: "SPECIMENS",
    metricValue: "68",
    tags: ["TYPOGRAPHY", "OPTICAL SCALE", "DARK UI"],
  },
  {
    id: "ch-03",
    num: "03",
    city: "ZÜRICH",
    kicker: "GRID ARCHIVE · FIELD MANUAL",
    title: "Translating the 170px Editorial Rail to Fluid Screens",
    summary: "Preserving Swiss vertical spine alignment from 1440px desktop spreads down to compact 390px mobile viewports without losing rhythm.",
    schedule: "THU 19:00 · LIMMAT HALL",
    metricLabel: "SPEC PLATES",
    metricValue: "24",
    tags: ["170PX RAIL", "SWISS GRID", "WCAG AA"],
  },
  {
    id: "ch-04",
    num: "04",
    city: "BERLIN",
    kicker: "MODULAR AUDIO · NIGHT DEMO",
    title: "Zero-Shadow Synthesizer Panels with Signal Indicators",
    summary: "Replacing skeuomorphic chrome with 1px matte-carbon hairlines and high-visibility Signal Orange focal telemetry lamps.",
    schedule: "FRI 20:00 · KREUZBERG LAB",
    metricLabel: "LIVE SETS",
    metricValue: "09",
    tags: ["AUDIO", "SIGNAL LAMP", "PANEL UI"],
  },
];

export default function SignalNoirEditorialPrimitives({
  locale = "zh",
}: {
  locale?: SnLocale;
}) {
  const isZh = locale === "zh";
  const chapters = isZh ? DEMO_CHAPTERS_ZH : DEMO_CHAPTERS_EN;
  const [activeChapter, setActiveChapter] = React.useState(chapters[0].id);
  const [filterVal, setFilterVal] = React.useState("all");
  const [activeRow, setActiveRow] = React.useState("01");
  const [ctaConfirmed, setCtaConfirmed] = React.useState(false);
  const [digestEnabled, setDigestEnabled] = React.useState(true);
  const [handle, setHandle] = React.useState("@kineta-builder");

  const filterOptions: SnFilterOption[] = isZh
    ? [
        { id: "all", label: "全部原语", count: 9 },
        { id: "layout", label: "瑞士栅格", count: 3 },
        { id: "telemetry", label: "脉冲指标", count: 3 },
        { id: "controls", label: "交互控件", count: 3 },
      ]
    : [
        { id: "all", label: "All Primitives", count: 9 },
        { id: "layout", label: "Swiss Grid", count: 3 },
        { id: "telemetry", label: "Telemetry", count: 3 },
        { id: "controls", label: "Controls", count: 3 },
      ];

  const rows = isZh
    ? [
        { index: "01", title: "暖碳阶梯与 1px 细线表面协议", subtitle: "#0A0A0A → #111111 → #141413 → #1C1C1E", category: "SURFACES", meta: "4 STEPS" },
        { index: "02", title: "信号橙焦点标点克制法则", subtitle: "仅限方形句点、激活点、满铺行动卡与主趋势折线", category: "PUNCTUATION", meta: "<= 8% AREA" },
        { index: "03", title: "日光编辑纸浅色对比度映射", subtitle: "#F6F5F2 画布 + #C24900 焦橙文本，全项 >= 4.5:1", category: "WCAG 2.1 AA", meta: "VERIFIED" },
      ]
    : [
        { index: "01", title: "Warm Carbon Ladder & 1px Hairline Protocol", subtitle: "#0A0A0A -> #111111 -> #141413 -> #1C1C1E", category: "SURFACES", meta: "4 STEPS" },
        { index: "02", title: "Signal Orange Focal Punctuation Discipline", subtitle: "Reserved for square periods, active dots, CTA tiles & primary strokes", category: "PUNCTUATION", meta: "<= 8% AREA" },
        { index: "03", title: "Daylight Editorial Paper AA Contrast Mapping", subtitle: "#F6F5F2 canvas + #C24900 burnt orange text, all pairs >= 4.5:1", category: "WCAG 2.1 AA", meta: "VERIFIED" },
      ];

  const swatches = [
    { name: isZh ? "暖碳底" : "Carbon Bg", varName: "--sn-bg", hex: "#0A0A0A / #F6F5F2" },
    { name: isZh ? "卡片槽" : "Card Well", varName: "--sn-bg-card", hex: "#141413 / #FFFFFF" },
    { name: isZh ? "浮升面" : "Elevated", varName: "--sn-bg-elevated", hex: "#1C1C1E / #EAE7E0" },
    { name: isZh ? "信号橙" : "Signal", varName: "--sn-signal", hex: "#FF6A00" },
    { name: isZh ? "铜索引" : "Copper", varName: "--sn-copper", hex: "#D59155 / #7F4514" },
    { name: isZh ? "主行动" : "Action", varName: "--sn-action-bg", hex: "#FFFFFF / #111110" },
  ];

  return (
    <div className="sn-root min-h-full w-full overflow-x-hidden">
      {/* Full-Width Hero Glow Backdrop (Zero 1440px Cutoff Edge) */}
      <div style={{ backgroundImage: "var(--sn-hero-glow)" }} className="w-full">
        <div className="mx-auto max-w-[1220px] px-4 pt-8 sm:px-8 sm:pt-12">
          {/* Specimen Header */}
          <header
            style={{ borderColor: "var(--sn-border)" }}
            className="flex flex-wrap items-center justify-between gap-4 border-b pb-6"
          >
            <SnBrandMark locale={locale} />
            <div className="flex flex-wrap items-center gap-2">
              <SnBadge tone="copper">TN-THEME-101</SnBadge>
              <SnBadge tone="signal" dot>
                {isZh ? "暗夜优先 · 瑞士编辑原语" : "DARK-FIRST · NEO-SWISS PRIMITIVES"}
              </SnBadge>
            </div>
          </header>

          {/* Hero Typography Specimen */}
          <div className="py-10 sm:py-14">
            <div style={{ color: "var(--sn-copper)" }} className="sn-kicker mb-4">
              {isZh ? "00 // 编辑原语实验室 · 极端字阶与标点系统" : "00 // EDITORIAL PRIMITIVES LAB · SCALE & PUNCTUATION"}
            </div>
            <SnDisplayHeading as="h1" size="hero" period>
              {isZh ? "克制即锋芒" : "Precision Noir"}
            </SnDisplayHeading>
            <p
              style={{ color: "var(--sn-ink-body)" }}
              className="mt-5 max-w-2xl text-sm leading-relaxed sm:text-base"
            >
              {isZh
                ? "围绕暖碳哑光表面、1px 锐利分割线、170px 瑞士左侧索引栏与高信念信号橙标点构建的完整基础组件集，支持明暗双模式自动切换。"
                : "A self-contained kit of warm carbon matte surfaces, crisp 1px hairlines, 170px Swiss index rails, and high-conviction Signal Orange focal primitives calibrated for Dark and Light modes."}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <SnActionButton variant="primary">
                <span>{isZh ? "主行动胶囊" : "Primary Pill"}</span>
                <ArrowRight size={15} strokeWidth={1.6} />
              </SnActionButton>
              <SnActionButton variant="signal">
                <Sparkles size={14} strokeWidth={1.6} />
                <span>{isZh ? "高信念信号橙" : "Signal Action"}</span>
              </SnActionButton>
              <SnActionButton variant="outline">
                <SlidersHorizontal size={14} strokeWidth={1.5} />
                <span>{isZh ? "细线次级按钮" : "Hairline Outline"}</span>
              </SnActionButton>
              <SnActionButton variant="ghost">
                {isZh ? "静默操作" : "Ghost Action"}
              </SnActionButton>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1220px] px-4 pb-8 sm:px-8 sm:pb-12">

        {/* 01. Surface Swatches & Filter Bar */}
        <SnSwissSection
          index="01"
          kicker={isZh ? "色阶与筛选" : "TOKENS & FILTERS"}
          meta="WCAG 2.1 AA"
          title={
            <SnDisplayHeading as="h2" size="card">
              {isZh ? "双模式材质色板与计数筛选栏" : "Dual-Mode Surface Swatches & Countable Filter"}
            </SnDisplayHeading>
          }
        >
          <div className="space-y-6">
            <SnFilterBar
              options={filterOptions}
              value={filterVal}
              onChange={setFilterVal}
              label={isZh ? "筛选原语类别" : "Filter primitives"}
            />

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {swatches.map((sw) => (
                <div key={sw.varName} className="sn-card flex min-w-0 flex-col gap-2.5 p-3">
                  <div
                    style={{
                      backgroundColor: `var(${sw.varName})`,
                      borderColor: "var(--sn-border)",
                    }}
                    className="h-12 w-full rounded-[var(--sn-radius-sm)] border"
                  />
                  <div className="min-w-0">
                    <div style={{ color: "var(--sn-ink)" }} className="truncate text-xs font-semibold">
                      {sw.name}
                    </div>
                    <div
                      style={{ color: "var(--sn-ink-muted)" }}
                      className="sn-mono mt-0.5 truncate text-[10px]"
                    >
                      {sw.hex}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </SnSwissSection>

        {/* 02. Warm-Glow KPI Cards & Segmented Milestone Bar */}
        <SnSwissSection
          index="02"
          kicker={isZh ? "脉冲与分布" : "IMPACT & MILESTONES"}
          meta="TABULAR-NUMS"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <SnImpactKpiCard
                index="A1"
                label={isZh ? "30 日活跃贡献" : "30D ACTIVE SHIPS"}
                value="+38.4"
                unit="%"
                delta={isZh ? "加速中" : "SURGING"}
                deltaTone="signal"
                caption={
                  isZh
                    ? "暖橙径向微光专用于单页核心增长卡，强化视觉锚点。"
                    : "Subtle radial orange warmth highlights the single highest-conviction growth metric."
                }
                warm
              />
              <SnImpactKpiCard
                index="A2"
                label={isZh ? "开源工坊发布" : "OPEN RELEASES"}
                value="1,284"
                delta="+112"
                deltaTone="success"
                caption={
                  isZh
                    ? "涵盖硬件 CAD、排印脚本与本地优先开发者工具。"
                    : "Across milled hardware CAD, type tools, and local-first engineering utilities."
                }
              />
              <SnImpactKpiCard
                index="A3"
                label={isZh ? "城市章节节点" : "ACTIVE CHAPTERS"}
                value="18"
                unit={isZh ? "城" : "CITIES"}
                delta="Q4"
                deltaTone="copper"
                caption={
                  isZh
                    ? "每月同步举办线下构建冲刺与夜间演示交流。"
                    : "Synchronized monthly hardware build sprints and late-night studio demos."
                }
              />
            </div>

            <SnMilestoneBar
              title={isZh ? "2026 年度开源里程碑占比" : "2026 Open Artifact Distribution"}
              totalLabel={isZh ? "总计 1,284 项归档" : "1,284 TOTAL ARTIFACTS"}
              segments={[
                { id: "hw", label: isZh ? "硬件与外壳" : "Hardware", value: 462, tone: "signal" },
                { id: "type", label: isZh ? "排印与设计" : "Typography", value: 334, tone: "warm" },
                { id: "sys", label: isZh ? "系统工具" : "Systems", value: 296, tone: "copper" },
                { id: "zines", label: isZh ? "田野刊物" : "Field Zines", value: 192, tone: "muted" },
              ]}
            />
          </div>
        </SnSwissSection>

        {/* 03. Chapter Stage Switcher */}
        <SnSwissSection
          index="03"
          kicker={isZh ? "章节舞台" : "CHAPTER STAGE"}
          meta="01 — 04 DEMO"
        >
          <SnChapterStage
            chapters={chapters}
            activeId={activeChapter}
            onSelect={setActiveChapter}
            actionLabel={isZh ? "查看章节纪要" : "Read Chapter Brief"}
            onAction={(c) => setActiveChapter(c.id)}
          />
        </SnSwissSection>

        {/* 04. Numbered Directory Rows & Form Controls */}
        <SnSwissSection
          index="04"
          kicker={isZh ? "目录与表单" : "DIRECTORY & INPUTS"}
          meta="1PX HAIRLINES"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div
              style={{ borderColor: "var(--sn-border)" }}
              className="min-w-0 border-t lg:col-span-7"
            >
              {rows.map((row) => (
                <SnDirectoryRow
                  key={row.index}
                  {...row}
                  active={activeRow === row.index}
                  onClick={() => setActiveRow(row.index)}
                />
              ))}
            </div>

            <div className="sn-card min-w-0 space-y-4 p-5 lg:col-span-5">
              <SnInput
                index="01"
                label={isZh ? "建造者代号" : "Builder Handle"}
                hint={isZh ? "必填" : "REQUIRED"}
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
              />
              <SnToggle
                checked={digestEnabled}
                onChange={setDigestEnabled}
                label={isZh ? "订阅双周田野纪要" : "Bi-Weekly Field Dispatches"}
                description={
                  isZh
                    ? "仅发送开源发布索引与线下冲刺席位通知"
                    : "Curated release indices and build-sprint seats only"
                }
              />
              <div className="flex flex-wrap gap-2 pt-1">
                <SnBadge tone="neutral">NEUTRAL</SnBadge>
                <SnBadge tone="signal" dot>
                  SIGNAL
                </SnBadge>
                <SnBadge tone="copper">COPPER</SnBadge>
                <SnBadge tone="success">VERIFIED</SnBadge>
                <SnBadge tone="danger">ALERT</SnBadge>
              </div>
            </div>
          </div>
        </SnSwissSection>

        {/* 05. Full-Bleed Signal Orange CTA Tile */}
        <div className="pb-10">
          <SnSignalCtaTile
            kicker={isZh ? "高信念行动块 · 满铺信号橙" : "HIGH-CONVICTION CTA TILE · FULL-BLEED SIGNAL"}
            meta="CONTRAST 6.90:1"
            title={
              ctaConfirmed
                ? isZh
                  ? "已登记 2026 秋季工坊观察席位"
                  : "Autumn 2026 Studio Seat Reserved"
                : isZh
                  ? "加入信号工坊，公开建造下一件真实器物。"
                  : "Join Kineta Lab. Ship real tools in the open."
            }
            description={
              isZh
                ? "满铺 #FF6A00 严格配对 #0A0A0A 碳黑字体，确保大面积色彩张力下依然具备清晰的瑞士印刷可读性。"
                : "Solid #FF6A00 paired strictly with #0A0A0A carbon ink delivers uncompromising poster impact at 6.90:1 WCAG AA+ contrast."
            }
            actionLabel={
              ctaConfirmed
                ? isZh
                  ? "已确认席位"
                  : "Seat Confirmed"
                : isZh
                  ? "立即申请加入"
                  : "Apply To Network"
            }
            onClick={() => setCtaConfirmed((v) => !v)}
          />
          {ctaConfirmed ? (
            <div
              style={{ color: "var(--sn-success)" }}
              className="sn-mono mt-3 flex items-center gap-1.5 text-xs"
            >
              <Check size={14} strokeWidth={1.75} />
              <span>
                {isZh
                  ? "状态已更新：#KN-2026-084 已加入待审核队列。"
                  : "State updated: #KN-2026-084 queued for chapter review."}
              </span>
            </div>
          ) : null}
        </div>
      </div>

      {/* Seamless Marquee Footer Strip */}
      <SnMarqueeStrip
        items={
          isZh
            ? [
                "KINETA LAB // 信号工坊",
                "18 座城市独立建造者网络",
                "暖碳哑光 #0A0A0A",
                "信号橙 #FF6A00 焦点标点",
                "170PX 瑞士左侧索引栏",
                "WCAG 2.1 AA 双模式验证",
              ]
            : [
                "KINETA LAB // BUILDER NETWORK",
                "18 ACTIVE CITY CHAPTERS",
                "WARM CARBON #0A0A0A",
                "SIGNAL ORANGE #FF6A00 PUNCTUATION",
                "170PX SWISS EDITORIAL RAIL",
                "WCAG 2.1 AA VERIFIED",
              ]
        }
      />
    </div>
  );
}
