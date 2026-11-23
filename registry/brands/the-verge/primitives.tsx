import * as React from "react";
import {
  ArrowUpRight,
  Bookmark,
  Check,
  Cpu,
  Flame,
  Headphones,
  Layers,
  Play,
  Radio,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  ThumbsUp,
  X,
  Zap,
} from "lucide-react";

export type VrgLocale = "zh" | "en";
export type VrgBadgeTone = "mint" | "uv" | "yellow" | "magenta" | "neutral" | "live";
export type VrgPlateKind = "silicon" | "audio" | "prism" | "neural" | "optics";

export interface VrgStreamItem {
  id: string;
  time: string;
  category: string;
  categoryKey: string;
  tone?: VrgBadgeTone;
  headline: string;
  blurb: string;
  author: string;
  likes: number;
  linkLabel?: string;
}

export interface VrgScorecardData {
  productName: string;
  category: string;
  score: number;
  price: string;
  verdict: string;
  goodStuff: string[];
  badStuff: string[];
  testedNote?: string;
}

/**
 * Root Avant-Garde Newsroom Shell.
 */
export function VrgShell({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`vrg-root relative min-h-full w-full overflow-x-hidden ${className}`}
    >
      <div className="relative z-10 min-w-0">{children}</div>
    </div>
  );
}

/**
 * High-Voltage Solid 4-Block Broadcast Accent Rule (Ultraviolet / Mint / Yellow / Magenta).
 * Replaces fabricated diagonal barber-pole stripes with authentic The Verge 2022+ solid color blocks.
 */
export function VrgSlashBar({
  height = 4,
  accent = "spectrum",
  className = "",
}: {
  height?: number;
  accent?: "spectrum" | "uv" | "mint" | "yellow" | "magenta";
  className?: string;
}) {
  if (accent !== "spectrum") {
    const colorMap = {
      uv: "var(--vrg-uv)",
      mint: "var(--vrg-mint)",
      yellow: "var(--vrg-yellow)",
      magenta: "var(--vrg-magenta)",
    };
    return (
      <div
        aria-hidden="true"
        style={{ height: `${height}px`, backgroundColor: colorMap[accent] }}
        className={`w-full ${className}`}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      style={{ height: `${height}px` }}
      className={`grid w-full grid-cols-12 overflow-hidden ${className}`}
    >
      <span style={{ backgroundColor: "var(--vrg-uv)" }} className="col-span-5 h-full" />
      <span style={{ backgroundColor: "var(--vrg-mint)" }} className="col-span-3 h-full" />
      <span style={{ backgroundColor: "var(--vrg-yellow)" }} className="col-span-2 h-full" />
      <span style={{ backgroundColor: "var(--vrg-magenta)" }} className="col-span-2 h-full" />
    </div>
  );
}

/**
 * High-contrast Newsroom Tag / Beat Pill.
 */
export function VrgSlashBadge({
  tone = "mint",
  children,
  className = "",
}: {
  tone?: VrgBadgeTone;
  children: React.ReactNode;
  className?: string;
}) {
  const styles: Record<VrgBadgeTone, React.CSSProperties> = {
    mint: {
      backgroundColor: "var(--vrg-mint)",
      color: "var(--vrg-mint-ink)",
      borderColor: "var(--vrg-mint)",
    },
    uv: {
      backgroundColor: "var(--vrg-uv)",
      color: "var(--vrg-uv-ink)",
      borderColor: "var(--vrg-uv)",
    },
    yellow: {
      backgroundColor: "var(--vrg-yellow)",
      color: "var(--vrg-yellow-ink)",
      borderColor: "var(--vrg-yellow)",
    },
    magenta: {
      backgroundColor: "var(--vrg-magenta-solid)",
      color: "var(--vrg-magenta-ink)",
      borderColor: "var(--vrg-magenta-solid)",
    },
    neutral: {
      backgroundColor: "var(--vrg-surface-alt)",
      color: "var(--vrg-ink)",
      borderColor: "var(--vrg-border)",
    },
    live: {
      backgroundColor: "var(--vrg-magenta-solid)",
      color: "var(--vrg-magenta-ink)",
      borderColor: "var(--vrg-magenta-solid)",
    },
  };

  return (
    <span
      style={styles[tone]}
      className={`vrg-mono inline-flex items-center gap-1.5 rounded-[2px] border px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.06em] whitespace-nowrap ${className}`}
    >
      {tone === "live" ? (
        <span
          aria-hidden="true"
          style={{ backgroundColor: "var(--vrg-mint)" }}
          className="vrg-live-dot inline-block h-1.5 w-1.5 rounded-full"
        />
      ) : null}
      {children}
    </span>
  );
}

export function VrgSpinner({
  size = 14,
  className = "",
  label = "Loading",
}: {
  size?: number;
  className?: string;
  label?: string;
}) {
  return (
    <span
      role="status"
      aria-label={label}
      style={{ width: size, height: size }}
      className={`vrg-spinner shrink-0 ${className}`}
    />
  );
}

export function VrgSkeleton({
  className = "h-4 w-full",
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`vrg-skeleton rounded-[2px] ${className}`}
    />
  );
}

/**
 * Razor-sharp Editorial Action Button.
 */
export interface VrgButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "mint" | "uv" | "yellow" | "magenta" | "outline" | "ghost";
  size?: "sm" | "md";
  loading?: boolean;
}

export function VrgButton({
  variant = "mint",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  style,
  ...props
}: VrgButtonProps) {
  const isDisabled = disabled || loading;
  const pad = size === "sm" ? "px-2.5 py-1.5 text-xs" : "px-4 py-2 text-xs";

  const styleMap: Record<
    NonNullable<VrgButtonProps["variant"]>,
    React.CSSProperties
  > = {
    mint: {
      backgroundColor: "var(--vrg-mint)",
      color: "var(--vrg-mint-ink)",
      borderColor: "var(--vrg-mint)",
    },
    uv: {
      backgroundColor: "var(--vrg-uv)",
      color: "var(--vrg-uv-ink)",
      borderColor: "var(--vrg-uv)",
    },
    yellow: {
      backgroundColor: "var(--vrg-yellow)",
      color: "var(--vrg-yellow-ink)",
      borderColor: "var(--vrg-yellow)",
    },
    magenta: {
      backgroundColor: "var(--vrg-magenta-solid)",
      color: "var(--vrg-magenta-ink)",
      borderColor: "var(--vrg-magenta-solid)",
    },
    outline: {
      backgroundColor: "transparent",
      color: "var(--vrg-ink)",
      borderColor: "var(--vrg-border-strong)",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--vrg-mint-text)",
      borderColor: "transparent",
    },
  };

  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        ...styleMap[variant],
        transition:
          "transform var(--vrg-dur-snap) var(--vrg-ease-cut), opacity var(--vrg-dur-snap) var(--vrg-ease-cut)",
        ...style,
      }}
      className={`vrg-mono inline-flex min-w-0 cursor-pointer select-none items-center justify-center gap-1.5 rounded-[2px] border font-bold uppercase tracking-[0.06em] whitespace-nowrap hover:opacity-90 active:translate-y-[1px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vrg-mint)] disabled:cursor-not-allowed disabled:opacity-50 ${pad} ${className}`}
      {...props}
    >
      {loading ? <VrgSpinner size={12} /> : null}
      {children}
    </button>
  );
}

/**
 * Signature Verge Section Header with Editorial Slash (`SECTION / SUB-DECK`).
 */
export function VrgSectionHeader({
  title,
  deck,
  rightSlot,
  accent = "mint",
}: {
  title: string;
  deck?: string;
  rightSlot?: React.ReactNode;
  accent?: "mint" | "uv" | "yellow" | "magenta";
}) {
  const slashColor =
    accent === "uv"
      ? "var(--vrg-uv-text)"
      : accent === "yellow"
        ? "var(--vrg-yellow-text)"
        : accent === "magenta"
          ? "var(--vrg-magenta-text)"
          : "var(--vrg-mint-text)";

  return (
    <div
      style={{ borderColor: "var(--vrg-border-strong)" }}
      className="flex flex-wrap items-end justify-between gap-3 border-b-2 pb-2.5"
    >
      <div className="flex min-w-0 flex-wrap items-baseline gap-x-2.5 gap-y-1">
        <h2 className="vrg-display text-2xl font-bold uppercase tracking-tight text-[var(--vrg-ink)] sm:text-3xl">
          {title}
        </h2>
        {deck ? (
          <div className="flex min-w-0 items-baseline gap-2">
            <span
              aria-hidden="true"
              style={{ color: slashColor }}
              className="vrg-display text-2xl font-bold"
            >
              /
            </span>
            <p className="min-w-0 text-sm font-medium text-[var(--vrg-ink-secondary)]">
              {deck}
            </p>
          </div>
        ) : null}
      </div>
      {rightSlot ? <div className="shrink-0">{rightSlot}</div> : null}
    </div>
  );
}

/**
 * Signature Verge-style Hardware Review Scorecard (`8.5 / 10`).
 */
export function VrgScorecard({
  data,
  locale = "zh",
  compact = false,
  className = "",
}: {
  data: VrgScorecardData;
  locale?: VrgLocale;
  compact?: boolean;
  className?: string;
}) {
  const isZh = locale === "zh";
  const clamped = Math.max(1, Math.min(10, Math.round(data.score * 2) / 2));
  const fullSegments = Math.floor(clamped);
  const hasHalf = clamped - fullSegments >= 0.5;

  const tier =
    clamped >= 8.5
      ? {
          label: isZh ? "编辑精选" : "EDITORS' CHOICE",
          tone: "mint" as VrgBadgeTone,
          meterColor: "var(--vrg-mint)",
        }
      : clamped >= 7
        ? {
            label: isZh ? "值得推荐" : "RECOMMENDED",
            tone: "uv" as VrgBadgeTone,
            meterColor: "var(--vrg-uv)",
          }
        : {
            label: isZh ? "褒贬参半" : "MIXED VERDICT",
            tone: "magenta" as VrgBadgeTone,
            meterColor: "var(--vrg-magenta-solid)",
          };

  return (
    <section
      style={{
        backgroundColor: "var(--vrg-surface)",
        borderColor: "var(--vrg-border-strong)",
      }}
      className={`vrg-accent-rule min-w-0 rounded-[2px] border-2 ${className}`}
    >
      {/* Top Score Header Band */}
      <div
        style={{
          backgroundColor: "var(--vrg-surface-alt)",
          borderColor: "var(--vrg-border)",
        }}
        className="grid grid-cols-1 gap-4 border-b p-4 sm:grid-cols-12 sm:items-center sm:p-5"
      >
        {/* Monumental Numeric Score Tile */}
        <div className="min-w-0 sm:col-span-4">
          <div
            style={{
              backgroundColor: "var(--vrg-mint)",
              color: "var(--vrg-mint-ink)",
            }}
            className="inline-flex flex-col rounded-[2px] px-4 py-3"
          >
            <span className="vrg-mono text-[10px] font-bold uppercase tracking-[0.12em]">
              {isZh ? "硬件评测总分" : "REVIEW SCORE"}
            </span>
            <div className="mt-1 flex items-baseline gap-1">
              <span className="vrg-display text-5xl font-bold leading-none">
                {clamped.toFixed(1)}
              </span>
              <span className="vrg-mono text-base font-bold opacity-80">
                / 10
              </span>
            </div>
          </div>
        </div>

        {/* Product Meta + Segmented 10-Point Meter */}
        <div className="min-w-0 space-y-2.5 sm:col-span-8">
          <div className="flex flex-wrap items-center gap-2">
            <VrgSlashBadge tone={tier.tone}>
              <Sparkles size={12} strokeWidth={2} />
              <span>{tier.label}</span>
            </VrgSlashBadge>
            <VrgSlashBadge tone="neutral">{data.category}</VrgSlashBadge>
            <span className="vrg-mono text-xs font-bold text-[var(--vrg-ink-muted)]">
              {data.price}
            </span>
          </div>

          <h3 className="vrg-display text-2xl font-bold uppercase tracking-tight text-[var(--vrg-ink)] sm:text-3xl">
            {data.productName}
          </h3>

          {/* 10-Segment Dynamic Neon Meter */}
          <div
            aria-label={`${clamped.toFixed(1)} / 10`}
            className="grid grid-cols-10 gap-1 pt-0.5"
          >
            {Array.from({ length: 10 }).map((_, i) => {
              const segIdx = i + 1;
              const isFull = segIdx <= fullSegments;
              const isHalfSeg = segIdx === fullSegments + 1 && hasHalf;
              return (
                <div
                  key={segIdx}
                  style={{
                    backgroundColor: "var(--vrg-bg)",
                    borderColor: "var(--vrg-border)",
                  }}
                  className="relative h-2.5 min-w-0 overflow-hidden border"
                >
                  {isFull ? (
                    <div
                      style={{ backgroundColor: tier.meterColor }}
                      className="h-full w-full"
                    />
                  ) : isHalfSeg ? (
                    <div
                      style={{ backgroundColor: tier.meterColor }}
                      className="h-full w-1/2"
                    />
                  ) : null}
                </div>
              );
            })}
          </div>

          <p className="text-xs leading-relaxed text-[var(--vrg-ink-secondary)]">
            {data.verdict}
          </p>
        </div>
      </div>

      {/* Good Stuff / Bad Stuff Side-by-Side Columns */}
      {!compact ? (
        <div className="grid grid-cols-1 divide-y divide-[var(--vrg-border)] md:grid-cols-2 md:divide-x md:divide-y-0">
          <div className="min-w-0 p-4 sm:p-5">
            <div className="mb-3 flex items-center gap-2">
              <span
                style={{
                  backgroundColor: "var(--vrg-mint)",
                  color: "var(--vrg-mint-ink)",
                }}
                className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px]"
              >
                <Check size={13} strokeWidth={2.5} />
              </span>
              <h4 className="vrg-display text-lg font-bold uppercase tracking-wide text-[var(--vrg-mint-text)]">
                {isZh ? "值得称赞 / THE GOOD STUFF" : "THE GOOD STUFF"}
              </h4>
            </div>
            <ul className="space-y-2 text-sm text-[var(--vrg-ink)]">
              {data.goodStuff.map((item, idx) => (
                <li key={idx} className="flex min-w-0 items-start gap-2">
                  <span
                    style={{ color: "var(--vrg-mint-text)" }}
                    className="vrg-mono mt-0.5 shrink-0 font-bold"
                  >
                    +
                  </span>
                  <span className="min-w-0 leading-snug text-[var(--vrg-ink-secondary)]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 p-4 sm:p-5">
            <div className="mb-3 flex items-center gap-2">
              <span
                style={{
                  backgroundColor: "var(--vrg-magenta-solid)",
                  color: "var(--vrg-magenta-ink)",
                }}
                className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px]"
              >
                <X size={13} strokeWidth={2.5} />
              </span>
              <h4 className="vrg-display text-lg font-bold uppercase tracking-wide text-[var(--vrg-magenta-text)]">
                {isZh ? "遗憾与短板 / THE BAD STUFF" : "THE BAD STUFF"}
              </h4>
            </div>
            <ul className="space-y-2 text-sm text-[var(--vrg-ink)]">
              {data.badStuff.map((item, idx) => (
                <li key={idx} className="flex min-w-0 items-start gap-2">
                  <span
                    style={{ color: "var(--vrg-magenta-text)" }}
                    className="vrg-mono mt-0.5 shrink-0 font-bold"
                  >
                    -
                  </span>
                  <span className="min-w-0 leading-snug text-[var(--vrg-ink-secondary)]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}

      {data.testedNote ? (
        <div
          style={{
            borderColor: "var(--vrg-border)",
            backgroundColor: "var(--vrg-bg)",
          }}
          className="vrg-mono flex flex-wrap items-center justify-between gap-2 border-t px-4 py-2 text-[11px] uppercase text-[var(--vrg-ink-muted)]"
        >
          <span>{data.testedNote}</span>
          <span style={{ color: "var(--vrg-uv-text)" }} className="font-bold">
            {isZh ? "实验室独立实测" : "LAB TESTED INDEPENDENTLY"}
          </span>
        </div>
      ) : null}
    </section>
  );
}

/**
 * Signature Live Story Stream Vertical Timestamp Rail.
 */
export function VrgStoryStream({
  items,
  locale = "zh",
  title,
  onSelectItem,
  selectedId,
  className = "",
}: {
  items: VrgStreamItem[];
  locale?: VrgLocale;
  title?: string;
  onSelectItem?: (item: VrgStreamItem) => void;
  selectedId?: string;
  className?: string;
}) {
  const isZh = locale === "zh";
  const [savedIds, setSavedIds] = React.useState<Record<string, boolean>>({});
  const [likedIds, setLikedIds] = React.useState<Record<string, boolean>>({});

  return (
    <div
      style={{
        backgroundColor: "var(--vrg-surface)",
        borderColor: "var(--vrg-border)",
      }}
      className={`min-w-0 rounded-[2px] border p-4 ${className}`}
    >
      <div
        style={{ borderColor: "var(--vrg-border-strong)" }}
        className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b-2 pb-2.5"
      >
        <div className="flex min-w-0 items-center gap-2">
          <VrgSlashBadge tone="live">
            <span>{isZh ? "实时快讯" : "LIVE STREAM"}</span>
          </VrgSlashBadge>
          <span className="vrg-display truncate text-lg font-bold uppercase text-[var(--vrg-ink)]">
            {title ?? (isZh ? "科技新闻时间轴" : "TODAY'S STORY STREAM")}
          </span>
        </div>
        <span className="vrg-mono text-[11px] font-bold uppercase text-[var(--vrg-ink-muted)]">
          {items.length} {isZh ? "条更新" : "POSTS"}
        </span>
      </div>

      <div className="relative pl-4">
        {/* Vertical 2px Story Stream Rail */}
        <div
          aria-hidden="true"
          style={{ backgroundColor: "var(--vrg-rail)" }}
          className="absolute top-1.5 bottom-1.5 left-[5px] w-[2px]"
        />

        <div className="space-y-4">
          {items.map((item, idx) => {
            const isSelected = selectedId === item.id;
            const isSaved = Boolean(savedIds[item.id]);
            const isLiked = Boolean(likedIds[item.id]);
            const nodeBg =
              idx === 0
                ? "var(--vrg-mint)"
                : item.tone === "magenta"
                  ? "var(--vrg-magenta-solid)"
                  : "var(--vrg-uv)";

            return (
              <article
                key={item.id}
                style={{
                  borderColor: isSelected
                    ? "var(--vrg-mint)"
                    : "var(--vrg-border)",
                  backgroundColor: isSelected
                    ? "var(--vrg-surface-alt)"
                    : "var(--vrg-bg)",
                }}
                className="relative min-w-0 rounded-[2px] border p-3"
              >
                {/* Square Rail Marker Node */}
                <span
                  aria-hidden="true"
                  style={{
                    backgroundColor: nodeBg,
                    borderColor: "var(--vrg-bg)",
                  }}
                  className="absolute top-3.5 -left-[16px] h-2.5 w-2.5 border"
                />

                <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <time className="vrg-mono text-[11px] font-bold uppercase tracking-[0.04em] text-[var(--vrg-mint-text)]">
                      {item.time}
                    </time>
                    <span
                      style={{ color: "var(--vrg-uv-text)" }}
                      className="vrg-mono text-[11px] font-bold uppercase"
                    >
                      / {item.category}
                    </span>
                  </div>
                  <span className="vrg-mono text-[10px] uppercase text-[var(--vrg-ink-muted)]">
                    {item.author}
                  </span>
                </div>

                {onSelectItem ? (
                  <button
                    type="button"
                    onClick={() => onSelectItem(item)}
                    className="block w-full cursor-pointer text-left text-sm font-bold leading-snug text-[var(--vrg-ink)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vrg-mint)]"
                  >
                    {item.headline}
                  </button>
                ) : (
                  <h3 className="text-sm font-bold leading-snug text-[var(--vrg-ink)]">
                    {item.headline}
                  </h3>
                )}

                <p className="mt-1.5 text-xs leading-relaxed text-[var(--vrg-ink-secondary)]">
                  {item.blurb}
                </p>

                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setLikedIds((prev) => ({
                          ...prev,
                          [item.id]: !prev[item.id],
                        }))
                      }
                      style={{
                        borderColor: isLiked
                          ? "var(--vrg-mint)"
                          : "var(--vrg-border)",
                        backgroundColor: isLiked
                          ? "var(--vrg-mint)"
                          : "transparent",
                        color: isLiked
                          ? "var(--vrg-mint-ink)"
                          : "var(--vrg-ink-muted)",
                      }}
                      className="vrg-mono inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border px-2 py-0.5 text-[11px] font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vrg-mint)]"
                    >
                      <ThumbsUp size={11} strokeWidth={2} />
                      <span>{item.likes + (isLiked ? 1 : 0)}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setSavedIds((prev) => ({
                          ...prev,
                          [item.id]: !prev[item.id],
                        }))
                      }
                      style={{
                        borderColor: isSaved
                          ? "var(--vrg-uv)"
                          : "var(--vrg-border)",
                        backgroundColor: isSaved
                          ? "var(--vrg-uv)"
                          : "transparent",
                        color: isSaved
                          ? "var(--vrg-uv-ink)"
                          : "var(--vrg-ink-muted)",
                      }}
                      className="vrg-mono inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border px-2 py-0.5 text-[11px] font-bold uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vrg-mint)]"
                    >
                      <Bookmark size={11} strokeWidth={2} />
                      <span>
                        {isSaved
                          ? isZh
                            ? "已收藏"
                            : "SAVED"
                          : isZh
                            ? "收藏"
                            : "SAVE"}
                      </span>
                    </button>
                  </div>

                  {item.linkLabel ? (
                    <span
                      style={{ color: "var(--vrg-uv-text)" }}
                      className="vrg-mono inline-flex items-center gap-1.5 text-[11px] font-bold uppercase"
                    >
                      <span>{item.linkLabel}</span>
                      <ArrowUpRight size={12} strokeWidth={2} />
                    </span>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/**
 * Clean-Room Duotone Avant-Garde Editorial SVG Plates (Zero External Photos or Logos).
 */
export function VrgEditorialPlate({
  kind,
  label,
  className = "",
}: {
  kind: VrgPlateKind;
  label?: string;
  className?: string;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--vrg-plate-bg)",
        borderColor: "var(--vrg-border-strong)",
      }}
      className={`relative w-full overflow-hidden rounded-[2px] border ${className}`}
    >
      <svg
        viewBox="0 0 400 220"
        className="block h-auto w-full"
        role="img"
        aria-label={label ?? kind}
      >
        <defs>
          <pattern
            id={`vrg-grid-${kind}`}
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="rgba(255,255,255,0.09)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="400" height="220" fill="#131313" />
        <rect width="400" height="220" fill={`url(#vrg-grid-${kind})`} />

        {/* Authentic 2022+ Solid High-Voltage Editorial Color Blocks */}
        <rect x="0" y="0" width="14" height="220" fill="#5200ff" />
        <rect x="14" y="0" width="5" height="96" fill="#3cffd0" />
        <rect x="348" y="0" width="52" height="24" fill="#ffea00" />
        <rect x="372" y="160" width="28" height="60" fill="#e5127d" opacity="0.9" />

        {kind === "silicon" ? (
          <g>
            <rect
              x="140"
              y="46"
              width="120"
              height="120"
              fill="#1b1b1f"
              stroke="#3cffd0"
              strokeWidth="3"
            />
            <rect
              x="164"
              y="70"
              width="72"
              height="72"
              fill="#5200ff"
              stroke="#ffffff"
              strokeWidth="2"
            />
            <rect x="184" y="90" width="32" height="32" fill="#3cffd0" />
            {[62, 86, 110, 134, 150].map((y) => (
              <React.Fragment key={y}>
                <line
                  x1="116"
                  y1={y}
                  x2="140"
                  y2={y}
                  stroke="#3cffd0"
                  strokeWidth="3"
                />
                <line
                  x1="260"
                  y1={y}
                  x2="284"
                  y2={y}
                  stroke="#e5127d"
                  strokeWidth="3"
                />
              </React.Fragment>
            ))}
          </g>
        ) : null}

        {kind === "audio" ? (
          <g>
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => {
              const h = [34, 68, 102, 56, 126, 88, 114, 62, 92, 46, 72][i];
              return (
                <rect
                  key={i}
                  x={108 + i * 18}
                  y={110 - h / 2}
                  width="10"
                  height={h}
                  fill={i % 3 === 0 ? "#3cffd0" : i % 3 === 1 ? "#ffffff" : "#e5127d"}
                />
              );
            })}
            <line
              x1="92"
              y1="110"
              x2="316"
              y2="110"
              stroke="#5200ff"
              strokeWidth="2"
            />
          </g>
        ) : null}

        {kind === "prism" ? (
          <g>
            <polygon
              points="200,32 290,180 110,180"
              fill="#1b1b1f"
              stroke="#3cffd0"
              strokeWidth="3"
            />
            <polygon
              points="200,66 258,162 142,162"
              fill="#5200ff"
              opacity="0.85"
            />
            <line
              x1="60"
              y1="126"
              x2="165"
              y2="108"
              stroke="#ffffff"
              strokeWidth="4"
            />
            <line
              x1="238"
              y1="108"
              x2="364"
              y2="84"
              stroke="#3cffd0"
              strokeWidth="4"
            />
            <line
              x1="242"
              y1="118"
              x2="364"
              y2="122"
              stroke="#e5127d"
              strokeWidth="4"
            />
          </g>
        ) : null}

        {kind === "neural" ? (
          <g>
            {[
              [125, 65],
              [125, 110],
              [125, 155],
              [200, 50],
              [200, 110],
              [200, 170],
              [275, 78],
              [275, 142],
            ].map(([cx, cy], idx) => (
              <React.Fragment key={idx}>
                {idx < 3 ? (
                  <>
                    <line
                      x1={cx}
                      y1={cy}
                      x2={200}
                      y2={50}
                      stroke="#5200ff"
                      strokeWidth="2"
                    />
                    <line
                      x1={cx}
                      y1={cy}
                      x2={200}
                      y2={110}
                      stroke="#3cffd0"
                      strokeWidth="1.5"
                    />
                    <line
                      x1={cx}
                      y1={cy}
                      x2={200}
                      y2={170}
                      stroke="#e5127d"
                      strokeWidth="1.5"
                    />
                  </>
                ) : null}
                {idx >= 3 && idx < 6 ? (
                  <>
                    <line
                      x1={cx}
                      y1={cy}
                      x2={275}
                      y2={78}
                      stroke="#3cffd0"
                      strokeWidth="2"
                    />
                    <line
                      x1={cx}
                      y1={cy}
                      x2={275}
                      y2={142}
                      stroke="#ffffff"
                      strokeWidth="1.5"
                    />
                  </>
                ) : null}
                <circle
                  cx={cx}
                  cy={cy}
                  r={idx === 4 ? 12 : 8}
                  fill={idx >= 6 ? "#3cffd0" : idx >= 3 ? "#e5127d" : "#ffffff"}
                  stroke="#131313"
                  strokeWidth="2"
                />
              </React.Fragment>
            ))}
          </g>
        ) : null}

        {kind === "optics" ? (
          <g>
            <circle
              cx="200"
              cy="110"
              r="70"
              fill="#1b1b1f"
              stroke="#3cffd0"
              strokeWidth="3"
            />
            <circle
              cx="200"
              cy="110"
              r="46"
              fill="#5200ff"
              stroke="#ffffff"
              strokeWidth="2"
            />
            <circle cx="200" cy="110" r="22" fill="#131313" stroke="#e5127d" strokeWidth="3" />
            <circle cx="208" cy="102" r="6" fill="#3cffd0" />
            <line x1="115" y1="110" x2="148" y2="110" stroke="#ffffff" strokeWidth="2" />
            <line x1="252" y1="110" x2="285" y2="110" stroke="#ffffff" strokeWidth="2" />
          </g>
        ) : null}

        {label ? (
          <g>
            <rect x="14" y="182" width="154" height="24" fill="#131313" stroke="#3cffd0" strokeWidth="1.5" />
            <text
              x="24"
              y="198"
              fill="#3cffd0"
              fontSize="11"
              fontWeight="700"
              fontFamily="IBM Plex Mono, monospace"
            >
              {label}
            </text>
          </g>
        ) : null}
      </svg>
    </div>
  );
}

/**
 * Full Primitives Showcase Scene (`primitives.tsx`).
 */
export default function VrgPrimitivesDemo({
  locale = "zh",
}: { locale?: VrgLocale } = {}) {
  const isZh = locale === "zh";

  // Interactive Review Scorecard Lab State
  const [labScore, setLabScore] = React.useState(8.5);
  const [streamFilter, setStreamFilter] = React.useState("all");
  const [motionTick, setMotionTick] = React.useState(0);

  const sampleStream: VrgStreamItem[] = [
    {
      id: "s1",
      time: "11:42 AM",
      category: isZh ? "芯片与 AI" : "AI SILICON",
      categoryKey: "ai",
      tone: "mint",
      headline: isZh
        ? "本地 32B 推理芯片功耗首次压至 14W，实测桌面端静音运行"
        : "Desktop 32B neural accelerator hits 14W envelope in quiet thermal tests",
      blurb: isZh
        ? "我们拿到了工程样机并在连续 4 小时编码负载下记录温度曲线。"
        : "Engineering sample stayed under 58C across four hours of continuous token decode.",
      author: "L. CHEN",
      likes: 84,
      linkLabel: isZh ? "查看跑分" : "BENCHMARKS",
    },
    {
      id: "s2",
      time: "10:15 AM",
      category: isZh ? "硬件评测" : "REVIEWS",
      categoryKey: "hardware",
      tone: "uv",
      headline: isZh
        ? "双折叠掌机一周深测：屏幕惊艳，但铰链厚度仍是妥协"
        : "Seven days with a dual-fold handheld: gorgeous OLED, bulky hinge",
      blurb: isZh
        ? "最终给出 8.5 / 10 分，续航比预期多出 90 分钟。"
        : "Final score lands at 8.5 / 10 after beating battery projections by 90 minutes.",
      author: "M. PATEL",
      likes: 61,
      linkLabel: isZh ? "完整计分卡" : "SCORECARD",
    },
    {
      id: "s3",
      time: "09:04 AM",
      category: isZh ? "政策速递" : "POLICY",
      categoryKey: "policy",
      tone: "magenta",
      headline: isZh
        ? "右修权新规要求 2027 年起旗舰手机电池必须支持无胶快拆"
        : "Right-to-repair mandate locks tool-free battery swaps for 2027 flagships",
      blurb: isZh
        ? "厂商需提供至少五年官方备件与公开电路诊断手册。"
        : "OEMs must publish service schematics and stock replacement cells for five years.",
      author: "S. KIM",
      likes: 112,
    },
  ];

  const filteredStream =
    streamFilter === "all"
      ? sampleStream
      : sampleStream.filter((s) => s.categoryKey === streamFilter);

  const labScorecard: VrgScorecardData = {
    productName: isZh ? "KINO STUDIO FOLD PRO" : "KINO STUDIO FOLD PRO",
    category: isZh ? "旗舰评测" : "FLAGSHIP REVIEW",
    score: labScore,
    price: "$1,199",
    verdict:
      labScore >= 8.5
        ? isZh
          ? "酸性薄荷绿级别的高完成度旗舰：工业设计与全天候续航均达到新标杆。"
          : "An Editors' Choice benchmark combining razor-thin OLED engineering with all-day stamina."
        : labScore >= 7
          ? isZh
            ? "硬件素质扎实，适合发烧友尝鲜，但在软件多任务生态上仍有打磨空间。"
            : "Strong core hardware for enthusiasts, held back slightly by unfinished multitasking software."
          : isZh
            ? "创意大胆但关键体验失衡，建议等待第二代固件与散热改进版本。"
            : "Ambitious industrial concept with notable compromises — worth waiting for rev two.",
    goodStuff: isZh
      ? [
          "120Hz 防眩光双层 OLED，强光可读性出众",
          "单次充电连续重度使用突破 14 小时",
          "模块化磁吸键盘手感清脆，零延迟切换",
        ]
      : [
          "Glare-free 120Hz tandem OLED shines even outdoors",
          "Clears 14 hours of mixed workload on a single charge",
          "Snappy modular keyboard deck with zero pairing lag",
        ],
    badStuff: isZh
      ? [
          "起售价较上代上涨 150 美元",
          "外接 4K 显示器时仅开放单个全速雷电口",
        ]
      : [
          "Starting price climbs $150 over last year's model",
          "Only one full-bandwidth Thunderbolt port for external 4K",
        ],
    testedNote: isZh
      ? "测试固件 v2.4 · 实测周期 12 天"
      : "FIRMWARE v2.4 · TESTED OVER 12 DAYS",
  };

  return (
    <VrgShell>
      <VrgSlashBar height={6} />

      <div className="mx-auto max-w-[1280px] space-y-8 px-4 py-6 sm:px-6 sm:py-8">
        {/* Masthead Header */}
        <div
          style={{
            backgroundColor: "var(--vrg-surface)",
            borderColor: "var(--vrg-border-strong)",
          }}
          className="min-w-0 rounded-[2px] border-2 p-5 sm:p-6"
        >
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <VrgSlashBadge tone="live">TN-BRAND-039</VrgSlashBadge>
            <VrgSlashBadge tone="uv">ULTRAVIOLET #5200FF</VrgSlashBadge>
            <VrgSlashBadge tone="mint">ACID MINT #3CFFD0</VrgSlashBadge>
            <VrgSlashBadge tone="yellow">VERGE YELLOW #FFEA00</VrgSlashBadge>
            <VrgSlashBadge tone="magenta">MAGENTA #E5127D</VrgSlashBadge>
          </div>
          <h1 className="vrg-display text-3xl font-bold uppercase tracking-tight text-[var(--vrg-ink)] sm:text-5xl">
            {isZh
              ? "THE VERGE / 2022+ 高能色块与科技媒体原语实验室"
              : "THE VERGE / 2022+ HIGH-VOLTAGE TECH MEDIA PRIMITIVES"}
          </h1>
          <p className="mt-3 max-w-[76ch] text-sm leading-relaxed text-[var(--vrg-ink-secondary)]">
            {isZh
              ? "对齐 theverge.com 2022+ 改版视觉语言：以 #131313 暗黑新闻室与 #ffffff 锐利亮色版面配电光紫、酸性薄荷绿、标志亮黄 (#ffea00) 与洋红实色块，结合超窄大标题、Story Stream 垂直快讯轨与 10 分制硬件评测计分卡。"
              : "Aligned with theverge.com's 2022+ redesign: #131313 dark newsroom and crisp #ffffff Light Mode energized by solid Ultraviolet, Acid Mint, Verge Yellow (#ffea00), and Hot Magenta blocks alongside condensed headlines, Story Stream rails, and 10-point scorecards."}
          </p>
        </div>

        {/* 01 Dual-Polarity Neon Calibration Swatches */}
        <section className="space-y-4">
          <VrgSectionHeader
            title={isZh ? "01 四色高能色块与双极校准" : "01 FOUR-COLOR HIGH-VOLTAGE SWATCHES"}
            deck={
              isZh
                ? "暗黑主舞台与亮色深薄荷/暗黄校准（全员 >= 5.0:1 AA）"
                : "Dark newsroom stage & calibrated light inks (>= 5.0:1 AA)"
            }
          />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {[
              {
                name: "ULTRAVIOLET",
                hex: "#5200FF",
                bg: "#5200ff",
                fg: "#ffffff",
                note: "7.49:1 AAA",
              },
              {
                name: "ACID MINT",
                hex: "#3CFFD0",
                bg: "#3cffd0",
                fg: "#0a1a16",
                note: "14.0:1 AAA",
              },
              {
                name: "VERGE YELLOW",
                hex: "#FFEA00",
                bg: "#ffea00",
                fg: "#131313",
                note: "16.4:1 AAA",
              },
              {
                name: "HOT MAGENTA",
                hex: "#D10D70",
                bg: "#d10d70",
                fg: "#ffffff",
                note: "5.25:1 AA",
              },
              {
                name: "LIGHT MINT",
                hex: "#006B52",
                bg: "#006b52",
                fg: "#ffffff",
                note: "6.51:1 ON W",
              },
              {
                name: "DARK ROOM",
                hex: "#131313",
                bg: "#131313",
                fg: "#ffffff",
                note: "18.5:1 AAA",
              },
            ].map((sw) => (
              <div
                key={sw.name}
                style={{
                  backgroundColor: sw.bg,
                  color: sw.fg,
                  borderColor: "var(--vrg-border-strong)",
                }}
                className="min-w-0 rounded-[2px] border p-3"
              >
                <div className="vrg-display text-lg font-bold uppercase">
                  {sw.name}
                </div>
                <div className="vrg-mono mt-3 text-xs font-bold">{sw.hex}</div>
                <div className="vrg-mono text-[10px] opacity-85">{sw.note}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 02 Interactive Hardware Review Scorecard Lab */}
        <section className="space-y-4">
          <VrgSectionHeader
            title={isZh ? "02 交互式硬件评测计分卡" : "02 HARDWARE REVIEW SCORECARD LAB"}
            deck={
              isZh
                ? "拖动调节 0.5 步进 Verge 评分，实时切换编辑精选等级"
                : "Slide in 0.5-point Verge increments to test score tiers"
            }
            accent="uv"
            rightSlot={
              <div className="flex flex-wrap items-center gap-1.5">
                {[6.0, 7.5, 8.5, 9.5].map((preset) => (
                  <VrgButton
                    key={preset}
                    size="sm"
                    variant={labScore === preset ? "mint" : "outline"}
                    onClick={() => setLabScore(preset)}
                  >
                    {preset.toFixed(1)}
                  </VrgButton>
                ))}
              </div>
            }
          />

          <div
            style={{
              backgroundColor: "var(--vrg-surface)",
              borderColor: "var(--vrg-border)",
            }}
            className="flex flex-wrap items-center gap-3 rounded-[2px] border px-4 py-3"
          >
            <label
              htmlFor="vrg-score-slider"
              className="vrg-mono text-xs font-bold uppercase text-[var(--vrg-ink-muted)]"
            >
              {isZh ? "实时调整评分:" : "LIVE SCORE:"}
            </label>
            <input
              id="vrg-score-slider"
              type="range"
              min={1}
              max={10}
              step={0.5}
              value={labScore}
              onChange={(e) => setLabScore(Number(e.target.value))}
              style={{ accentColor: "var(--vrg-uv)" }}
              className="min-w-[140px] flex-1 cursor-pointer"
            />
            <span className="vrg-mono text-sm font-bold text-[var(--vrg-mint-text)]">
              {labScore.toFixed(1)} / 10
            </span>
          </div>

          <VrgScorecard data={labScorecard} locale={locale} />
        </section>

        {/* 03 Live Story Stream Rail + 04 Controls & Duotone Art */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <VrgSectionHeader
              title={isZh ? "03 实时快讯轨原语" : "03 STORY STREAM RAIL"}
              deck={isZh ? "按频道即时筛选" : "Filter by newsroom beat"}
              accent="magenta"
              rightSlot={
                <div className="flex flex-wrap items-center gap-1.5">
                  {[
                    { id: "all", label: isZh ? "全部" : "ALL" },
                    { id: "ai", label: "AI" },
                    { id: "hardware", label: isZh ? "硬件" : "GEAR" },
                    { id: "policy", label: isZh ? "政策" : "POLICY" },
                  ].map((tab) => (
                    <VrgButton
                      key={tab.id}
                      size="sm"
                      variant={streamFilter === tab.id ? "uv" : "outline"}
                      onClick={() => setStreamFilter(tab.id)}
                    >
                      {tab.label}
                    </VrgButton>
                  ))}
                </div>
              }
            />
            <VrgStoryStream items={filteredStream} locale={locale} />
          </div>

          <div className="min-w-0 space-y-4 lg:col-span-5">
            <VrgSectionHeader
              title={isZh ? "04 控件与双色版画" : "04 CONTROLS & PLATES"}
              accent="mint"
            />
            <div
              style={{
                backgroundColor: "var(--vrg-surface)",
                borderColor: "var(--vrg-border)",
              }}
              className="space-y-4 rounded-[2px] border p-4"
            >
              <div className="flex flex-wrap gap-2">
                <VrgButton variant="mint">
                  <Zap size={13} strokeWidth={2} />
                  <span>{isZh ? "立即订阅" : "SUBSCRIBE"}</span>
                </VrgButton>
                <VrgButton variant="yellow">
                  <Sparkles size={13} strokeWidth={2} />
                  <span>{isZh ? "选购指南" : "BUYING GUIDE"}</span>
                </VrgButton>
                <VrgButton variant="uv">
                  <Radio size={13} strokeWidth={2} />
                  <span>{isZh ? "直播流" : "LIVE WIRE"}</span>
                </VrgButton>
                <VrgButton variant="magenta">
                  <Flame size={13} strokeWidth={2} />
                  <span>{isZh ? "深度评测" : "REVIEWS"}</span>
                </VrgButton>
                <VrgButton variant="outline">
                  <span>{isZh ? "线框按钮" : "OUTLINE"}</span>
                </VrgButton>
                <VrgButton variant="uv" size="sm" loading>
                  <span>{isZh ? "拉取快讯" : "SYNCING"}</span>
                </VrgButton>
              </div>

              {/* Loading & Skeleton Boundary Preview */}
              <div
                style={{
                  borderColor: "var(--vrg-border)",
                  backgroundColor: "var(--vrg-bg)",
                }}
                className="grid grid-cols-1 gap-3 rounded-[2px] border p-3 sm:grid-cols-2"
              >
                <div className="flex items-center gap-2 text-xs text-[var(--vrg-ink-secondary)]">
                  <VrgSpinner size={14} />
                  <span className="vrg-mono text-[11px] uppercase">
                    {isZh ? "正在刷新 Story Stream…" : "FETCHING STORY STREAM..."}
                  </span>
                </div>
                <div className="space-y-1.5">
                  <VrgSkeleton className="h-3 w-4/5" />
                  <VrgSkeleton className="h-3 w-1/2" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="min-w-0">
                  <VrgEditorialPlate kind="silicon" label="SILICON // 01" />
                </div>
                <div className="min-w-0">
                  <VrgEditorialPlate kind="audio" label="AUDIO // 02" />
                </div>
              </div>

              {/* 4-Tier Typography Specimen */}
              <div
                style={{
                  borderColor: "var(--vrg-border)",
                  backgroundColor: "var(--vrg-bg)",
                }}
                className="space-y-2 rounded-[2px] border p-3"
              >
                <div className="vrg-display text-2xl font-bold uppercase text-[var(--vrg-ink)]">
                  {isZh
                    ? "OSWALD 超窄标题 / HEADLINE"
                    : "OSWALD CONDENSED / HEADLINE"}
                </div>
                <div className="text-sm font-bold text-[var(--vrg-ink)]">
                  {isZh
                    ? "Space Grotesk 编辑导语与交互按钮层级"
                    : "Space Grotesk newsroom decks & interactive UI"}
                </div>
                <div className="vrg-editorial text-sm text-[var(--vrg-ink-secondary)]">
                  {isZh
                    ? "Newsreader 英文长文衬线 + 中文 Noto Sans SC 无衬线混排（严格拒绝宋体）。"
                    : "Newsreader editorial serif keeps long-form hardware essays authoritative and readable."}
                </div>
                <div className="vrg-mono text-xs font-bold uppercase text-[var(--vrg-mint-text)]">
                  IBM PLEX MONO · NOV 22 · 11:42 AM · 8.5 / 10
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 05 Broadcast Cut Motion Lab */}
        <section className="space-y-4">
          <VrgSectionHeader
            title={isZh ? "05 快切动效与图标规范" : "05 BROADCAST CUT MOTION LAB"}
            deck="cubic-bezier(0.2, 0.9, 0.2, 1) · 110ms–220ms"
            rightSlot={
              <VrgButton
                size="sm"
                variant="mint"
                onClick={() => setMotionTick((n) => n + 1)}
              >
                {motionTick > 0 ? (
                  <RotateCcw size={13} strokeWidth={2} />
                ) : (
                  <Play size={13} strokeWidth={2} />
                )}
                <span>{isZh ? "重播斜切切入" : "REPLAY BROADCAST CUT"}</span>
              </VrgButton>
            }
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            <div
              style={{
                backgroundColor: "var(--vrg-surface)",
                borderColor: "var(--vrg-border)",
              }}
              className="min-w-0 space-y-3 rounded-[2px] border p-4 md:col-span-7"
            >
              <div key={`sweep-${motionTick}`} className="vrg-bar-sweep">
                <VrgSlashBar height={10} />
              </div>
              <div
                key={`cut-${motionTick}`}
                style={{
                  backgroundColor: "var(--vrg-bg)",
                  borderColor: "var(--vrg-mint)",
                }}
                className="vrg-cut-in border-l-4 p-3"
              >
                <div className="mb-1 flex flex-wrap items-center gap-2">
                  <VrgSlashBadge tone="live">
                    <span>{isZh ? "即时切入" : "BREAKING CUT"}</span>
                  </VrgSlashBadge>
                  <span className="vrg-mono text-[11px] uppercase text-[var(--vrg-ink-muted)]">
                    220ms · --vrg-ease-cut
                  </span>
                </div>
                <p className="text-sm font-bold text-[var(--vrg-ink)]">
                  {isZh
                    ? "新闻室转场如导播台切镜般干脆：快速抵达、零弹簧回弹。"
                    : "Editorial transitions hit like a live control-room cut: fast attack, crisp settle, zero bounce."}
                </p>
              </div>

              <div className="grid grid-cols-5 gap-2 pt-1">
                {[
                  { icon: Cpu, label: "CHIP" },
                  { icon: Headphones, label: "AUDIO" },
                  { icon: Radio, label: "WIRE" },
                  { icon: Layers, label: "SPEC" },
                  { icon: ShieldAlert, label: "POLICY" },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    style={{
                      borderColor: "var(--vrg-border)",
                      backgroundColor: "var(--vrg-bg)",
                    }}
                    className="flex min-w-0 flex-col items-center gap-1 rounded-[2px] border py-2"
                  >
                    <Icon size={16} strokeWidth={2} />
                    <span className="vrg-mono text-[10px] text-[var(--vrg-ink-muted)]">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="min-w-0 space-y-3 md:col-span-5">
              <div
                style={{
                  borderColor: "var(--vrg-mint-text)",
                  backgroundColor: "var(--vrg-surface)",
                }}
                className="rounded-[2px] border border-l-4 p-3.5"
              >
                <div
                  style={{ color: "var(--vrg-mint-text)" }}
                  className="vrg-mono text-xs font-bold uppercase"
                >
                  {isZh ? "[DO] 高能实色块与 1px 网格" : "[DO] SOLID COLOR BLOCKS & 1PX GRIDS"}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[var(--vrg-ink-secondary)]">
                  {isZh
                    ? "以电光紫、薄荷绿、亮黄 (#ffea00) 与洋红实色块配 2px 纵轨和 `/` 标题组织版面，亮色文字采用 #006b52 / #7a6b00 校准。"
                    : "Build punchy blocks with solid Ultraviolet, Mint, Verge Yellow (#ffea00), and Magenta paired with 2px rails and AA-calibrated light text."}
                </p>
              </div>
              <div
                style={{
                  borderColor: "var(--vrg-magenta-text)",
                  backgroundColor: "var(--vrg-surface)",
                }}
                className="rounded-[2px] border border-l-4 p-3.5"
              >
                <div
                  style={{ color: "var(--vrg-magenta-text)" }}
                  className="vrg-mono text-xs font-bold uppercase"
                >
                  {isZh
                    ? "[DON'T] 禁止三色斜纹与荧光白底字"
                    : "[DON'T] NO DIAGONAL STRIPES OR NEON ON WHITE"}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[var(--vrg-ink-secondary)]">
                  {isZh
                    ? "避免理发店式三色斜纹渐变，也绝不把 #3cffd0 或 #ffea00 文字直接印在纯白背景上。"
                    : "Avoid barber-pole diagonal stripe gradients, and never place raw #3cffd0 or #ffea00 text directly on crisp white paper."}
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </VrgShell>
  );
}

export { VrgPrimitivesDemo };
