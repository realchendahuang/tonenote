"use client";

import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Globe,
  MessageSquare,
  Pencil,
  RotateCcw,
  Search,
  Send,
  Slash,
  Sparkles,
  X,
} from "lucide-react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { ToneAvatar, ToneAvatarGroup } from "./avatar";
import { toneCn } from "./cn";
import { formatToneNumber, triggerToneSound } from "./format";
import { ToneGlass } from "./glass";
import { TONE_ICON_STROKE, ToneIcon } from "./icons";
import {
  resolveToneTransition,
  TONE_DURATIONS,
  TONE_EASE_OUT,
  TONE_REDUCED_TRANSITION,
  TONE_SPRING_SNAPPY,
} from "./motion-tokens";
import { isImeComposing, triggerToneHaptic, useToneLocale, useToneMotionMode } from "./runtime";
import { ToneBadge } from "./ui/badge";
import { ToneButton } from "./ui/button";
import { ToneInput } from "./ui/input";
import { ToneKbd } from "./ui/kbd";
import { ToneRollingNumber } from "./ui/rolling-number";
import { ToneTransitionPanel } from "./ui/transition-panel";

/* ==========================================================================
 * Tone UI — Brand, Portal & Editorial Showcase Primitives (editorial.json)
 *   ToneEditorialHero, ToneEditorialSection, ToneIndexedList,
 *   ToneFeatureStage, ToneDirectoryHeader, ToneDirectoryBar,
 *   ToneShowcaseCard, ToneActionTile, ToneMarquee
 * ========================================================================== */

const EDITORIAL_CONTAINER_VARS: Record<"xl" | "editorial", string> = {
  xl: "var(--tone-container-xl)",
  editorial: "var(--tone-container-editorial)",
};

const DISPLAY_SIZE_VARS: Record<"sm" | "md" | "lg", string> = {
  sm: "var(--tone-text-display-sm)",
  md: "var(--tone-text-display-md)",
  lg: "var(--tone-text-display-lg)",
};

function formatOrdinal(index: number): string {
  return String(index).padStart(2, "0");
}

function sanitizeEditorialSafeHref(raw?: string): string | undefined {
  if (!raw) return undefined;
  let trimmed = "";
  for (let i = 0; i < raw.length; i++) {
    const code = raw.charCodeAt(i);
    if (code >= 0x20 && code !== 0x7f) trimmed += raw[i];
  }
  trimmed = trimmed.trim();
  if (!trimmed) return undefined;
  if (
    (trimmed.startsWith("/") && !trimmed.startsWith("//")) ||
    trimmed.startsWith("./") ||
    trimmed.startsWith("../") ||
    trimmed.startsWith("#") ||
    trimmed.startsWith("?")
  ) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (
      parsed.protocol === "http:" ||
      parsed.protocol === "https:" ||
      parsed.protocol === "mailto:"
    ) {
      return trimmed;
    }
    return undefined;
  } catch {
    return undefined;
  }
}

/* --- 1. ToneEditorialHero --- */

export interface ToneEditorialHeroProps {
  /** Compact architectural eyebrow label rendered above the display title */
  eyebrow?: React.ReactNode;
  /** Primary display headline rendered with fluid `--tone-text-display-*` scale */
  title: React.ReactNode;
  /** Concise single-paragraph lead copy below the title */
  lead?: React.ReactNode;
  /** Action controls row (e.g. primary CTA + secondary/glass trigger) */
  actions?: React.ReactNode;
  /** Optional metadata strip rendered below actions */
  meta?: React.ReactNode;
  /** Optional media or live stage slot placed beside (split) or below (stacked) the copy */
  media?: React.ReactNode;
  /** Horizontal alignment for stacked hero layouts (default `"left"`) */
  align?: "left" | "center";
  /** Hero composition: `"stacked"` full-width or `"split"` 12-column pairing (default `"stacked"`) */
  layout?: "stacked" | "split";
  /** Fluid display scale token size (default `"lg"`) */
  size?: "sm" | "md" | "lg";
  /** Render crisp 1px bottom hairline divider (default `true`) */
  bordered?: boolean;
  /** Subtle architectural 24px neutral grid backing via `.tone-precision-grid` (default `false`) */
  gridBackground?: boolean;
  /** Container width ceiling (`"editorial"` 1440px default, or `"xl"` 1280px) */
  maxWidth?: "xl" | "editorial";
  locale?: "zh" | "en";
  className?: string;
}

export function ToneEditorialHero({
  eyebrow,
  title,
  lead,
  actions,
  meta,
  media,
  align = "left",
  layout = "stacked",
  size = "lg",
  bordered = true,
  gridBackground = false,
  maxWidth = "editorial",
  locale,
  className = "",
}: ToneEditorialHeroProps) {
  const activeLocale = useToneLocale(locale);
  const isCentered = align === "center" && layout === "stacked";
  const isSplit = layout === "split" && Boolean(media);

  return (
    <section
      lang={activeLocale}
      style={{
        paddingBlock: "var(--tone-section-py-lg)",
      }}
      className={toneCn(
        "relative w-full bg-[var(--tone-bg)] text-[var(--tone-ink)]",
        bordered && "border-b border-[var(--tone-border)]",
        gridBackground && "tone-precision-grid",
        className
      )}
    >
      <div
        style={{ maxWidth: EDITORIAL_CONTAINER_VARS[maxWidth] }}
        className="mx-auto w-full px-5 sm:px-8"
      >
        <div
          className={toneCn(
            isSplit
              ? "grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12"
              : "flex flex-col gap-10"
          )}
        >
          <div
            className={toneCn(
              "min-w-0 space-y-5",
              isSplit ? "lg:col-span-7" : "w-full",
              isCentered && "mx-auto flex max-w-3xl flex-col items-center text-center"
            )}
          >
            {eyebrow && (
              <div className="tone-eyebrow" lang={activeLocale}>
                {eyebrow}
              </div>
            )}

            <h1
              lang={activeLocale}
              style={{ fontSize: DISPLAY_SIZE_VARS[size] }}
              className={toneCn("tone-display-title", isCentered ? "max-w-4xl" : "max-w-4xl")}
            >
              {title}
            </h1>

            {lead && (
              <p
                style={{
                  fontSize: "var(--tone-text-lg)",
                  lineHeight: "var(--tone-leading-relaxed)",
                }}
                className={toneCn(
                  "tone-wrap-phrase max-w-2xl text-[var(--tone-ink-secondary)]",
                  isCentered && "mx-auto"
                )}
              >
                {lead}
              </p>
            )}

            {actions && (
              <div
                className={toneCn(
                  "flex flex-wrap items-center gap-2.5 pt-1",
                  isCentered && "justify-center"
                )}
              >
                {actions}
              </div>
            )}

            {meta && (
              <div
                style={{ fontSize: "var(--tone-text-sm)" }}
                className={toneCn(
                  "flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--tone-border-subtle)] pt-4 text-[var(--tone-ink-faint)]",
                  isCentered && "justify-center"
                )}
              >
                {meta}
              </div>
            )}
          </div>

          {media && (
            <div className={toneCn("min-w-0", isSplit ? "lg:col-span-5" : "w-full")}>{media}</div>
          )}
        </div>
      </div>
    </section>
  );
}

/* --- 2. ToneEditorialSection --- */

export interface ToneEditorialSectionProps {
  id?: string;
  /** Optional ordinal index stamp (e.g. `"01"` or `1`) rendered with `.tone-index-no` */
  index?: string | number;
  /** Compact eyebrow label paired with the index stamp */
  eyebrow?: React.ReactNode;
  /** Section heading rendered with `.tone-display-heading` */
  title?: React.ReactNode;
  /** Concise description below the section title */
  description?: React.ReactNode;
  /** Optional extra rail content (metadata, quick link, or status readout) */
  aside?: React.ReactNode;
  /** Optional right-aligned header control (e.g. tabs, action button) */
  headerAction?: React.ReactNode;
  /** Two-track desktop rail (`"rail"`) or stacked full-width header (`"stacked"`, default `"rail"`) */
  layout?: "rail" | "stacked";
  /** Section vertical rhythm using `--tone-section-py*` tokens (default `"default"`) */
  spacing?: "default" | "lg" | "compact";
  /** Crisp 1px top hairline rule via `--tone-border` (default `true`) */
  bordered?: boolean;
  /** Container width ceiling (`"editorial"` 1440px default, `"xl"` 1280px, or `"full"`) */
  maxWidth?: "xl" | "editorial" | "full";
  /** Pin left metadata rail on tall desktop sections (default `false`) */
  stickyRail?: boolean;
  locale?: "zh" | "en";
  className?: string;
  contentClassName?: string;
  children: React.ReactNode;
}

export const ToneEditorialSection = React.forwardRef<HTMLElement, ToneEditorialSectionProps>(
  function ToneEditorialSection(
    {
      id,
      index,
      eyebrow,
      title,
      description,
      aside,
      headerAction,
      layout = "rail",
      spacing = "default",
      bordered = true,
      maxWidth = "editorial",
      stickyRail = false,
      locale,
      className = "",
      contentClassName = "",
      children,
    },
    ref
  ) {
    const activeLocale = useToneLocale(locale);
    const hasMeta = Boolean(index !== undefined || eyebrow || title || description || aside);
    const useRail = layout === "rail" && hasMeta;
    const formattedIndex = typeof index === "number" ? formatOrdinal(index) : index;

    const sectionStyle: React.CSSProperties =
      spacing === "lg"
        ? { paddingBlock: "var(--tone-section-py-lg)" }
        : spacing === "default"
          ? { paddingBlock: "var(--tone-section-py)" }
          : {};

    return (
      <section
        ref={ref}
        id={id}
        lang={activeLocale}
        style={sectionStyle}
        className={toneCn(
          "w-full bg-[var(--tone-bg)] text-[var(--tone-ink)]",
          spacing === "compact" && "py-8 sm:py-10",
          bordered && "border-t border-[var(--tone-border)]",
          className
        )}
      >
        <div
          style={maxWidth === "full" ? undefined : { maxWidth: EDITORIAL_CONTAINER_VARS[maxWidth] }}
          className={toneCn("mx-auto w-full", maxWidth !== "full" && "px-5 sm:px-8")}
        >
          {useRail ? (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[248px_minmax(0,1fr)] lg:gap-12">
              <div
                className={toneCn(
                  "min-w-0 space-y-3",
                  stickyRail && "lg:sticky lg:top-20 lg:self-start"
                )}
              >
                {(formattedIndex || eyebrow) && (
                  <div className="flex items-center gap-2.5">
                    {formattedIndex && <span className="tone-index-no">{formattedIndex}</span>}
                    {formattedIndex && eyebrow && (
                      <span
                        aria-hidden="true"
                        className="h-3 w-px bg-[var(--tone-border-strong)]"
                      />
                    )}
                    {eyebrow && (
                      <span className="tone-eyebrow" lang={activeLocale}>
                        {eyebrow}
                      </span>
                    )}
                  </div>
                )}

                {title && (
                  <h2
                    lang={activeLocale}
                    style={{ fontSize: "var(--tone-text-2xl)" }}
                    className="tone-display-heading text-[var(--tone-ink)]"
                  >
                    {title}
                  </h2>
                )}

                {description && (
                  <p
                    style={{
                      fontSize: "var(--tone-text-caption)",
                      lineHeight: "var(--tone-leading-relaxed)",
                    }}
                    className="tone-wrap-phrase text-[var(--tone-ink-muted)]"
                  >
                    {description}
                  </p>
                )}

                {aside && <div className="pt-1">{aside}</div>}
              </div>

              <div className={toneCn("min-w-0 space-y-6", contentClassName)}>
                {headerAction && (
                  <div className="flex flex-wrap items-center justify-end gap-3">
                    {headerAction}
                  </div>
                )}
                {children}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {(hasMeta || headerAction) && (
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div className="max-w-2xl min-w-0 space-y-2">
                    {(formattedIndex || eyebrow) && (
                      <div className="flex items-center gap-2.5">
                        {formattedIndex && <span className="tone-index-no">{formattedIndex}</span>}
                        {formattedIndex && eyebrow && (
                          <span
                            aria-hidden="true"
                            className="h-3 w-px bg-[var(--tone-border-strong)]"
                          />
                        )}
                        {eyebrow && (
                          <span className="tone-eyebrow" lang={activeLocale}>
                            {eyebrow}
                          </span>
                        )}
                      </div>
                    )}
                    {title && (
                      <h2
                        lang={activeLocale}
                        style={{ fontSize: "var(--tone-text-2xl)" }}
                        className="tone-display-heading text-[var(--tone-ink)]"
                      >
                        {title}
                      </h2>
                    )}
                    {description && (
                      <p
                        style={{
                          fontSize: "var(--tone-text-base)",
                          lineHeight: "var(--tone-leading-relaxed)",
                        }}
                        className="tone-wrap-phrase text-[var(--tone-ink-muted)]"
                      >
                        {description}
                      </p>
                    )}
                    {aside && <div className="pt-1">{aside}</div>}
                  </div>
                  {headerAction && <div className="shrink-0">{headerAction}</div>}
                </div>
              )}

              <div className={toneCn("min-w-0", contentClassName)}>{children}</div>
            </div>
          )}
        </div>
      </section>
    );
  }
);

/* --- 3. ToneIndexedList --- */

export interface ToneIndexedListItem {
  id: string;
  /** Optional custom index string (defaults to zero-padded `01`, `02`, ...) */
  index?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Optional inline tag or status indicator */
  tag?: React.ReactNode;
  /** Optional trailing metadata (version, date, metric) */
  meta?: React.ReactNode;
  /** Optional explicit trailing control (when provided, replaces default arrow cue) */
  action?: React.ReactNode;
  href?: string;
  onClick?: () => void;
  active?: boolean;
  disabled?: boolean;
}

export interface ToneIndexedListProps {
  items: ReadonlyArray<ToneIndexedListItem>;
  /** Starting index for auto-numbered rows (default `1`) */
  startIndex?: number;
  /** Outer framing: `"flush"` hairline top/bottom rules or `"bordered"` card box (default `"flush"`) */
  variant?: "flush" | "bordered";
  /** Row vertical density (default `"default"`) */
  density?: "default" | "compact";
  /** Optional shared row selection handler */
  onSelect?: (item: ToneIndexedListItem, index: number) => void;
  emptyLabel?: React.ReactNode;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneIndexedList({
  items,
  startIndex = 1,
  variant = "flush",
  density = "default",
  onSelect,
  emptyLabel,
  locale,
  className = "",
}: ToneIndexedListProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh";

  if (items.length === 0) {
    return (
      <div
        style={{ fontSize: "var(--tone-text-caption)" }}
        className={toneCn(
          "flex min-h-[104px] items-center justify-center rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-5 py-6 text-[var(--tone-ink-muted)]",
          className
        )}
      >
        {emptyLabel ?? (isZh ? "暂无条目" : "No items")}
      </div>
    );
  }

  const rowPad =
    density === "compact"
      ? variant === "bordered"
        ? "px-4 py-3"
        : "px-2 py-3 sm:px-3"
      : variant === "bordered"
        ? "px-5 py-4"
        : "px-2 py-4 sm:px-3";

  return (
    <ol
      lang={activeLocale}
      className={toneCn(
        "divide-y divide-[var(--tone-border)]",
        variant === "bordered"
          ? "overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)]"
          : "border-y border-[var(--tone-border)]",
        className
      )}
    >
      {items.map((item, idx) => {
        const ordinal = item.index ?? formatOrdinal(startIndex + idx);
        const interactive = !item.disabled && Boolean(item.href || item.onClick || onSelect);
        const hasDedicatedAction = Boolean(item.action);

        const rowBody = (
          <div className="flex w-full min-w-0 flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <div className="flex min-w-0 flex-1 items-baseline gap-4 sm:gap-5">
              <span
                className={toneCn(
                  "tone-index-no w-6 shrink-0 select-none",
                  item.active ? "text-[var(--tone-ink)]" : "text-[var(--tone-ink-faint)]"
                )}
              >
                {ordinal}
              </span>

              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    style={{ fontSize: "var(--tone-text-base)" }}
                    className="font-medium tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]"
                  >
                    {item.title}
                  </span>
                  {item.tag && <span className="inline-flex shrink-0">{item.tag}</span>}
                </div>
                {item.description && (
                  <p
                    style={{
                      fontSize: "var(--tone-text-caption)",
                      lineHeight: "var(--tone-leading-normal)",
                    }}
                    className="tone-wrap-phrase text-[var(--tone-ink-muted)]"
                  >
                    {item.description}
                  </p>
                )}
              </div>
            </div>

            {(item.meta || item.action || (interactive && !hasDedicatedAction)) && (
              <div className="flex shrink-0 items-center justify-between gap-3 pl-10 sm:justify-end sm:pl-0">
                {item.meta && (
                  <span
                    style={{ fontSize: "var(--tone-text-sm)" }}
                    className="tone-tabular text-[var(--tone-ink-faint)]"
                  >
                    {item.meta}
                  </span>
                )}
                {item.action ? (
                  <div className="shrink-0">{item.action}</div>
                ) : (
                  interactive && (
                    <ToneIcon
                      icon={ArrowUpRight}
                      size="sm"
                      className="text-[var(--tone-ink-faint)] transition-[color,transform] duration-[var(--tone-dur-micro)] group-hover:text-[var(--tone-ink)] motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                    />
                  )
                )}
              </div>
            )}
          </div>
        );

        const baseRowClass = toneCn(
          "group flex min-h-[44px] w-full items-center text-left",
          rowPad,
          item.active && "bg-[var(--tone-bg-selected)]",
          !item.active && interactive && "tone-editorial-row",
          item.disabled && "opacity-[var(--tone-opacity-disabled)]"
        );

        const safeHref = sanitizeEditorialSafeHref(item.href);

        if (safeHref && !item.onClick && !onSelect && !hasDedicatedAction && !item.disabled) {
          return (
            <li key={item.id}>
              <a
                href={safeHref}
                className={toneCn(baseRowClass, "tone-focus tone-tap-highlight-none")}
              >
                {rowBody}
              </a>
            </li>
          );
        }

        if (interactive && !hasDedicatedAction) {
          return (
            <li key={item.id}>
              <button
                type="button"
                disabled={item.disabled}
                onClick={() => {
                  triggerToneHaptic("selection");
                  triggerToneSound("tick");
                  item.onClick?.();
                  onSelect?.(item, idx);
                }}
                className={toneCn(
                  baseRowClass,
                  "tone-focus tone-tap-highlight-none cursor-pointer"
                )}
              >
                {rowBody}
              </button>
            </li>
          );
        }

        return (
          <li key={item.id} className={baseRowClass}>
            {rowBody}
          </li>
        );
      })}
    </ol>
  );
}

/* --- 4. ToneFeatureStage --- */

export interface ToneFeatureStageItem {
  id: string;
  /** Optional custom index (defaults to `01`, `02`, ...) */
  index?: string;
  label: React.ReactNode;
  summary?: React.ReactNode;
  meta?: React.ReactNode;
  /** Live preview or architectural detail canvas rendered when selected */
  stage: React.ReactNode;
}

export interface ToneFeatureStageProps {
  items: ReadonlyArray<ToneFeatureStageItem>;
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  /** Position of the numbered index rail on desktop (`"left"` default or `"right"`) */
  railPosition?: "left" | "right";
  /** Optional header strip above the stage canvas */
  canvasTitle?: React.ReactNode;
  ariaLabel?: string;
  locale?: "zh" | "en";
  className?: string;
  stageClassName?: string;
}

export function ToneFeatureStage({
  items,
  value,
  defaultValue,
  onValueChange,
  railPosition = "left",
  canvasTitle,
  ariaLabel,
  locale,
  className = "",
  stageClassName = "",
}: ToneFeatureStageProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh";
  const stageId = React.useId();

  const [internalId, setInternalId] = React.useState<string>(
    () => value ?? defaultValue ?? items[0]?.id ?? ""
  );
  const activeId = value !== undefined ? value : internalId;

  const activeIdx = Math.max(
    0,
    items.findIndex((item) => item.id === activeId)
  );
  const activeItem = items[activeIdx] ?? items[0];

  const prevIdxRef = React.useRef(activeIdx);
  const [direction, setDirection] = React.useState<1 | -1>(1);
  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const motionMode = useToneMotionMode();

  React.useEffect(() => {
    if (prevIdxRef.current !== activeIdx) {
      setDirection(activeIdx >= prevIdxRef.current ? 1 : -1);
      prevIdxRef.current = activeIdx;
    }
  }, [activeIdx]);

  if (!activeItem) return null;

  const selectIndex = (nextIndex: number, moveFocus: boolean) => {
    const bounded = ((nextIndex % items.length) + items.length) % items.length;
    const target = items[bounded];
    if (!target) return;
    setDirection(bounded >= activeIdx ? 1 : -1);
    prevIdxRef.current = bounded;
    if (value === undefined) setInternalId(target.id);
    onValueChange?.(target.id);
    triggerToneHaptic("selection");
    triggerToneSound("tick");
    if (moveFocus) {
      tabRefs.current[bounded]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      selectIndex(idx + 1, true);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      selectIndex(idx - 1, true);
    } else if (e.key === "Home") {
      e.preventDefault();
      selectIndex(0, true);
    } else if (e.key === "End") {
      e.preventDefault();
      selectIndex(items.length - 1, true);
    }
  };

  const railNode = (
    <LayoutGroup id={stageId}>
      <div
        role="tablist"
        aria-label={ariaLabel ?? (isZh ? "特性展示导航" : "Feature stage navigation")}
        className="flex flex-col divide-y divide-[var(--tone-border)] border-y border-[var(--tone-border)] lg:col-span-5"
      >
        {items.map((item, idx) => {
          const isActive = item.id === activeItem.id;
          const ordinal = item.index ?? formatOrdinal(idx + 1);
          const tabDomId = `${stageId}-tab-${item.id}`;
          const panelDomId = `${stageId}-panel-${item.id}`;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={tabDomId}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={panelDomId}
              tabIndex={isActive ? 0 : -1}
              onClick={() => selectIndex(idx, false)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={toneCn(
                "tone-focus tone-tap-highlight-none relative flex min-h-[52px] w-full cursor-pointer items-start gap-4 px-4 py-4 text-left transition-colors",
                isActive
                  ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                  : "tone-editorial-row text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
              )}
            >
              {/* 2px Monochrome Gliding Active Bar */}
              {isActive && (
                <motion.span
                  layoutId={`${stageId}-active-bar`}
                  transition={resolveToneTransition(TONE_SPRING_SNAPPY, motionMode)}
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 bottom-0 left-0 w-[2px] bg-[var(--tone-primary)]"
                />
              )}

              <span
                className={toneCn(
                  "tone-index-no mt-0.5 w-6 shrink-0 select-none",
                  isActive ? "text-[var(--tone-ink)]" : "text-[var(--tone-ink-faint)]"
                )}
              >
                {ordinal}
              </span>

              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <span
                    style={{ fontSize: "var(--tone-text-base)" }}
                    className={toneCn(
                      "tone-wrap-phrase leading-[var(--tone-leading-snug)] tracking-[var(--tone-tracking-heading)]",
                      isActive
                        ? "font-semibold text-[var(--tone-ink)]"
                        : "font-medium text-[var(--tone-ink-secondary)]"
                    )}
                  >
                    {item.label}
                  </span>
                  {item.meta && (
                    <span
                      style={{ fontSize: "var(--tone-text-sm)" }}
                      className="tone-tabular shrink-0 text-[var(--tone-ink-faint)]"
                    >
                      {item.meta}
                    </span>
                  )}
                </div>

                {item.summary && (
                  <p
                    style={{
                      fontSize: "var(--tone-text-caption)",
                      lineHeight: "var(--tone-leading-normal)",
                    }}
                    className={toneCn(
                      "tone-wrap-phrase",
                      isActive ? "text-[var(--tone-ink-secondary)]" : "text-[var(--tone-ink-muted)]"
                    )}
                  >
                    {item.summary}
                  </p>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </LayoutGroup>
  );

  const canvasNode = (
    <div
      id={`${stageId}-panel-${activeItem.id}`}
      role="tabpanel"
      aria-labelledby={`${stageId}-tab-${activeItem.id}`}
      className={toneCn(
        "tone-card flex min-w-0 flex-col overflow-hidden lg:col-span-7",
        stageClassName
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] px-5 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="tone-index-no text-[var(--tone-ink)]">
            {activeItem.index ?? formatOrdinal(activeIdx + 1)}
          </span>
          <span aria-hidden="true" className="h-3 w-px bg-[var(--tone-border-strong)]" />
          <span
            style={{ fontSize: "var(--tone-text-caption)" }}
            className="truncate font-medium text-[var(--tone-ink)]"
          >
            {canvasTitle ?? activeItem.label}
          </span>
        </div>
        <span
          style={{ fontSize: "var(--tone-text-sm)" }}
          className="tone-tabular shrink-0 text-[var(--tone-ink-faint)]"
        >
          {formatOrdinal(activeIdx + 1)} / {formatOrdinal(items.length)}
        </span>
      </div>

      <div className="flex-1 p-5 sm:p-6">
        <ToneTransitionPanel activeKey={activeItem.id} direction={direction}>
          {activeItem.stage}
        </ToneTransitionPanel>
      </div>
    </div>
  );

  return (
    <div
      lang={activeLocale}
      className={toneCn("grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8", className)}
    >
      {railPosition === "right" ? (
        <>
          {canvasNode}
          {railNode}
        </>
      ) : (
        <>
          {railNode}
          {canvasNode}
        </>
      )}
    </div>
  );
}

/* --- 5. ToneDirectoryHeader --- */

export interface ToneDirectoryStat {
  id: string;
  label: React.ReactNode;
  /** Numeric value (formatted via `formatToneNumber`) or preformatted string */
  value: number | string;
  compact?: boolean;
  suffix?: string;
  delta?: string;
}

export interface ToneDirectoryHeaderProps {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Stacked community/maintainer avatars rendered via `ToneAvatarGroup` */
  avatars?: ReadonlyArray<{
    name: string;
    src?: string;
    seed?: string;
    showInitials?: boolean;
  }>;
  avatarLabel?: React.ReactNode;
  avatarMax?: number;
  /** Large sans tabular-nums portal metrics */
  stats?: ReadonlyArray<ToneDirectoryStat>;
  actions?: React.ReactNode;
  bordered?: boolean;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneDirectoryHeader({
  eyebrow,
  title,
  description,
  avatars,
  avatarLabel,
  avatarMax = 5,
  stats,
  actions,
  bordered = true,
  locale,
  className = "",
}: ToneDirectoryHeaderProps) {
  const activeLocale = useToneLocale(locale);

  return (
    <div
      lang={activeLocale}
      className={toneCn(
        "flex flex-col gap-6 pb-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10",
        bordered && "border-b border-[var(--tone-border)]",
        className
      )}
    >
      <div className="max-w-2xl min-w-0 space-y-3">
        {eyebrow && (
          <div className="tone-eyebrow" lang={activeLocale}>
            {eyebrow}
          </div>
        )}

        <h2
          lang={activeLocale}
          style={{ fontSize: "var(--tone-text-display-sm)" }}
          className="tone-display-title"
        >
          {title}
        </h2>

        {description && (
          <p
            style={{
              fontSize: "var(--tone-text-base)",
              lineHeight: "var(--tone-leading-relaxed)",
            }}
            className="tone-wrap-phrase text-[var(--tone-ink-secondary)]"
          >
            {description}
          </p>
        )}

        {(avatars?.length || actions) && (
          <div className="flex flex-wrap items-center gap-4 pt-1">
            {avatars && avatars.length > 0 && (
              <div className="inline-flex items-center gap-2.5">
                <ToneAvatarGroup items={avatars} max={avatarMax} size="sm" />
                {avatarLabel && (
                  <span
                    style={{ fontSize: "var(--tone-text-sm)" }}
                    className="tone-tabular font-medium text-[var(--tone-ink-muted)]"
                  >
                    {avatarLabel}
                  </span>
                )}
              </div>
            )}
            {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
          </div>
        )}
      </div>

      {stats && stats.length > 0 && (
        <dl className="grid shrink-0 grid-cols-2 gap-x-6 gap-y-4 sm:flex sm:flex-wrap sm:items-end sm:gap-0 sm:divide-x sm:divide-[var(--tone-border)]">
          {stats.map((stat, idx) => {
            const formatted =
              typeof stat.value === "number"
                ? formatToneNumber(stat.value, {
                    locale: activeLocale,
                    compact: stat.compact,
                  })
                : stat.value;
            return (
              <div
                key={stat.id}
                className={toneCn(
                  "min-w-0",
                  idx > 0 ? "sm:pl-6" : "",
                  idx < stats.length - 1 ? "sm:pr-6" : ""
                )}
              >
                <dt
                  style={{ fontSize: "var(--tone-text-sm)" }}
                  className="font-medium text-[var(--tone-ink-muted)]"
                >
                  {stat.label}
                </dt>
                <dd className="mt-1 flex items-baseline gap-1.5">
                  <span
                    style={{
                      fontFamily: "var(--tone-font-sans)",
                      fontSize: "var(--tone-text-2xl)",
                    }}
                    className="tone-tabular leading-none font-semibold tracking-[-0.03em] text-[var(--tone-ink)]"
                  >
                    {formatted}
                    {stat.suffix ?? ""}
                  </span>
                  {stat.delta && (
                    <span
                      style={{ fontSize: "var(--tone-text-sm)" }}
                      className="tone-tabular font-medium text-[var(--tone-success-ink)]"
                    >
                      {stat.delta}
                    </span>
                  )}
                </dd>
              </div>
            );
          })}
        </dl>
      )}
    </div>
  );
}

/* --- 6. ToneDirectoryBar --- */

export interface ToneDirectoryChip {
  value: string;
  label: React.ReactNode;
  count?: number;
}

export interface ToneDirectoryBarProps {
  chips: ReadonlyArray<ToneDirectoryChip>;
  value: string;
  onValueChange: (value: string) => void;
  query?: string;
  onQueryChange?: (query: string) => void;
  searchPlaceholder?: string;
  /** Optional live count of matching entries shown beside trailing actions */
  resultCount?: number;
  trailing?: React.ReactNode;
  ariaLabel?: string;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneDirectoryBar({
  chips,
  value,
  onValueChange,
  query,
  onQueryChange,
  searchPlaceholder,
  resultCount,
  trailing,
  ariaLabel,
  locale,
  className = "",
}: ToneDirectoryBarProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh";
  const motionMode = useToneMotionMode();
  const dirBarId = React.useId();
  const showSearch = onQueryChange !== undefined;

  return (
    <div
      lang={activeLocale}
      className={toneCn(
        "flex flex-col gap-2.5 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-2 sm:flex-row sm:items-center sm:justify-between",
        className
      )}
    >
      <LayoutGroup id={dirBarId}>
        <div
          role="group"
          aria-label={ariaLabel ?? (isZh ? "分类筛选" : "Category filters")}
          className="tone-no-scrollbar flex min-w-0 items-center gap-1.5 overflow-x-auto py-0.5"
        >
          {chips.map((chip) => {
            const active = chip.value === value;
            return (
              <button
                key={chip.value}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  triggerToneHaptic("selection");
                  triggerToneSound("tick");
                  onValueChange(chip.value);
                }}
                style={{ fontSize: "var(--tone-text-sm)" }}
                className={toneCn(
                  "tone-focus tone-tap-highlight-none relative inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] border px-3 font-medium transition-colors",
                  active
                    ? "border-transparent text-[var(--tone-ink-on-primary)]"
                    : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
                )}
              >
                {active && (
                  <motion.span
                    layoutId={`${dirBarId}-active-chip`}
                    transition={resolveToneTransition(TONE_SPRING_SNAPPY, motionMode)}
                    style={{ borderRadius: 8 }}
                    className="pointer-events-none absolute -inset-px border border-[var(--tone-primary)] bg-[var(--tone-primary)]"
                  />
                )}
                <span className="relative z-10">{chip.label}</span>
                {chip.count !== undefined && (
                  <span
                    className={toneCn(
                      "tone-tabular relative z-10",
                      active
                        ? "text-[var(--tone-ink-on-primary)] opacity-75"
                        : "text-[var(--tone-ink-faint)]"
                    )}
                  >
                    {formatToneNumber(chip.count, { locale: activeLocale })}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </LayoutGroup>

      {(showSearch || resultCount !== undefined || trailing) && (
        <div className="flex min-w-0 flex-wrap items-center gap-2 sm:shrink-0 sm:flex-nowrap">
          {showSearch && (
            <div className="relative flex min-w-0 flex-1 items-center sm:w-56 sm:flex-none">
              <ToneIcon
                icon={Search}
                size="sm"
                className="pointer-events-none absolute left-3 text-[var(--tone-ink-faint)]"
              />
              <input
                type="search"
                value={query ?? ""}
                onChange={(e) => onQueryChange?.(e.target.value)}
                onKeyDown={(e) => {
                  if (e.nativeEvent.isComposing || e.keyCode === 229) return;
                  if (e.key === "Escape" && query) {
                    onQueryChange?.("");
                  }
                }}
                placeholder={searchPlaceholder ?? (isZh ? "筛选条目..." : "Filter entries...")}
                aria-label={searchPlaceholder ?? (isZh ? "筛选条目" : "Filter entries")}
                className="tone-focus h-9 w-full rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-input)] pr-8 pl-8 text-[16px] text-[var(--tone-ink)] transition-colors placeholder:text-[var(--tone-ink-faint)] hover:border-[var(--tone-border-hover)] sm:h-8 sm:text-[length:var(--tone-text-caption)]"
              />
              {query && query.length > 0 && (
                <button
                  type="button"
                  aria-label={isZh ? "清空搜索" : "Clear search"}
                  onClick={() => onQueryChange?.("")}
                  className="tone-focus tone-touch-target absolute right-2 inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-faint)] transition-colors hover:text-[var(--tone-ink)]"
                >
                  <ToneIcon icon={X} size="xs" />
                </button>
              )}
            </div>
          )}

          {resultCount !== undefined && (
            <span
              style={{ fontSize: "var(--tone-text-sm)" }}
              className="tone-tabular inline-flex shrink-0 items-baseline px-1 text-[var(--tone-ink-faint)]"
            >
              <ToneRollingNumber
                value={resultCount}
                decimals={0}
                locale={activeLocale}
                suffix={isZh ? " 项" : " items"}
              />
            </span>
          )}

          {trailing && <div className="shrink-0">{trailing}</div>}
        </div>
      )}
    </div>
  );
}

/* --- 7. ToneShowcaseCard --- */

export interface ToneShowcaseCardProps {
  /** Optional ordinal stamp (e.g. `"01"`) */
  index?: string;
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Optional framed media or visual preview placed at the top of the card */
  media?: React.ReactNode;
  /** Optional trailing badge rendered in the card meta row */
  badge?: React.ReactNode;
  /** Optional bottom metadata line (timestamp, author, count) */
  meta?: React.ReactNode;
  footer?: React.ReactNode;
  href?: string;
  onClick?: () => void;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneShowcaseCard({
  index,
  eyebrow,
  title,
  description,
  media,
  badge,
  meta,
  footer,
  href,
  onClick,
  locale,
  className = "",
}: ToneShowcaseCardProps) {
  const activeLocale = useToneLocale(locale);
  const interactive = Boolean(href || onClick);

  const inner = (
    <>
      {media && (
        <div className="overflow-hidden border-b border-[var(--tone-border)] bg-[var(--tone-bg-recessed)]">
          {media}
        </div>
      )}

      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div className="space-y-2.5">
          {(index || eyebrow || badge) && (
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                {index && <span className="tone-index-no">{index}</span>}
                {eyebrow && (
                  <span className="tone-eyebrow truncate" lang={activeLocale}>
                    {eyebrow}
                  </span>
                )}
              </div>
              {badge && <div className="shrink-0">{badge}</div>}
            </div>
          )}

          <h3
            lang={activeLocale}
            style={{ fontSize: "var(--tone-text-lg)" }}
            className="tone-display-heading text-[var(--tone-ink)]"
          >
            {title}
          </h3>

          {description && (
            <p
              style={{
                fontSize: "var(--tone-text-caption)",
                lineHeight: "var(--tone-leading-relaxed)",
              }}
              className="tone-wrap-phrase text-[var(--tone-ink-muted)]"
            >
              {description}
            </p>
          )}
        </div>

        {(meta || footer || interactive) && (
          <div className="flex items-center justify-between gap-3 border-t border-[var(--tone-border-subtle)] pt-3">
            <div
              style={{ fontSize: "var(--tone-text-sm)" }}
              className="tone-tabular min-w-0 truncate text-[var(--tone-ink-faint)]"
            >
              {footer ?? meta}
            </div>
            {interactive && (
              <ToneIcon
                icon={ArrowUpRight}
                size="sm"
                className="shrink-0 text-[var(--tone-ink-faint)] transition-[color,transform] duration-[var(--tone-dur-micro)] group-hover:text-[var(--tone-ink)] motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
              />
            )}
          </div>
        )}
      </div>
    </>
  );

  const cardClass = toneCn(
    "group tone-card flex h-full flex-col overflow-hidden text-left",
    interactive && "tone-hover-card tone-focus tone-tap-highlight-none cursor-pointer",
    className
  );

  const safeHref = sanitizeEditorialSafeHref(href);

  if (safeHref && !onClick) {
    return (
      <a lang={activeLocale} href={safeHref} className={cardClass}>
        {inner}
      </a>
    );
  }

  if (onClick) {
    return (
      <button
        lang={activeLocale}
        type="button"
        onClick={() => {
          triggerToneHaptic("selection");
          triggerToneSound("tick");
          onClick();
        }}
        className={cardClass}
      >
        {inner}
      </button>
    );
  }

  return (
    <article lang={activeLocale} className={cardClass}>
      {inner}
    </article>
  );
}

/* --- 8. ToneActionTile --- */

export type ToneActionTileTone = "primary" | "surface" | "subtle";

export interface ToneActionTileProps {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  meta?: React.ReactNode;
  /** High-contrast monochrome `"primary"` (`--tone-primary`) or opaque `"surface"` / `"subtle"` */
  tone?: ToneActionTileTone;
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneActionTile({
  eyebrow,
  title,
  description,
  icon,
  meta,
  tone = "surface",
  href,
  onClick,
  disabled = false,
  locale,
  className = "",
}: ToneActionTileProps) {
  const activeLocale = useToneLocale(locale);
  const isPrimary = tone === "primary";
  const safeHref = sanitizeEditorialSafeHref(href);
  const interactive = !disabled && Boolean(safeHref || onClick);

  const surfaceClass = isPrimary
    ? "tone-tactile-bevel border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)]"
    : tone === "subtle"
      ? "tone-hover-card border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]"
      : "tone-card tone-hover-card text-[var(--tone-ink)]";

  const content = (
    <div className="flex h-full w-full flex-col justify-between gap-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-2">
          {eyebrow && (
            <div
              lang={activeLocale}
              className={toneCn(
                "tone-eyebrow",
                isPrimary && "text-[var(--tone-ink-on-primary)] opacity-75"
              )}
            >
              {eyebrow}
            </div>
          )}
          <div
            lang={activeLocale}
            style={{ fontSize: "var(--tone-text-lg)" }}
            className={toneCn(
              "tone-display-heading",
              isPrimary ? "text-[var(--tone-ink-on-primary)]" : "text-[var(--tone-ink)]"
            )}
          >
            {title}
          </div>
          {description && (
            <p
              style={{
                fontSize: "var(--tone-text-caption)",
                lineHeight: "var(--tone-leading-normal)",
              }}
              className={toneCn(
                "tone-wrap-phrase",
                isPrimary
                  ? "text-[var(--tone-ink-on-primary)] opacity-80"
                  : "text-[var(--tone-ink-muted)]"
              )}
            >
              {description}
            </p>
          )}
        </div>

        {icon && (
          <span
            style={
              isPrimary
                ? {
                    borderColor: "color-mix(in srgb, var(--tone-ink-on-primary) 20%, transparent)",
                    backgroundColor:
                      "color-mix(in srgb, var(--tone-ink-on-primary) 10%, transparent)",
                  }
                : undefined
            }
            className={toneCn(
              "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--tone-radius-md)] border",
              isPrimary
                ? "text-[var(--tone-ink-on-primary)]"
                : "border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)]"
            )}
          >
            {icon}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between gap-3">
        <span
          style={{ fontSize: "var(--tone-text-sm)" }}
          className={toneCn(
            "tone-tabular truncate",
            isPrimary
              ? "text-[var(--tone-ink-on-primary)] opacity-75"
              : "text-[var(--tone-ink-faint)]"
          )}
        >
          {meta}
        </span>
        {interactive && (
          <ToneIcon
            icon={ArrowUpRight}
            size="sm"
            className={toneCn(
              "shrink-0 transition-[color,transform] duration-[var(--tone-dur-micro)] motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5",
              isPrimary
                ? "text-[var(--tone-ink-on-primary)]"
                : "text-[var(--tone-ink-faint)] group-hover:text-[var(--tone-ink)]"
            )}
          />
        )}
      </div>
    </div>
  );

  const sharedClass = toneCn(
    "group flex min-h-[124px] w-full rounded-[var(--tone-radius-xl)] border p-5 text-left transition-colors",
    surfaceClass,
    interactive && "tone-focus tone-pressable tone-tap-highlight-none cursor-pointer",
    disabled && "cursor-not-allowed opacity-[var(--tone-opacity-disabled)]",
    className
  );

  if (safeHref && !onClick && !disabled) {
    return (
      <a lang={activeLocale} href={safeHref} className={sharedClass}>
        {content}
      </a>
    );
  }

  if (onClick) {
    return (
      <button
        lang={activeLocale}
        type="button"
        disabled={disabled}
        onClick={() => {
          triggerToneHaptic("selection");
          triggerToneSound("tick");
          onClick();
        }}
        className={sharedClass}
      >
        {content}
      </button>
    );
  }

  return (
    <div lang={activeLocale} className={sharedClass}>
      {content}
    </div>
  );
}

/* --- 9. ToneMarquee --- */

export interface ToneMarqueeItem {
  id: string;
  content: React.ReactNode;
}

export interface ToneMarqueeProps {
  items: ReadonlyArray<ToneMarqueeItem>;
  /** Full loop duration in seconds (default `34`) */
  durationSec?: number;
  /** Pause rail motion on pointer hover or keyboard focus (default `true`) */
  pauseOnHover?: boolean;
  /** Travel in reverse horizontal direction (default `false`) */
  reverse?: boolean;
  /** Feather left/right overflow edges via CSS alpha mask (default `true`) */
  fadeEdges?: boolean;
  /** Force static wrapped grid even when motion is enabled (default `false`) */
  staticFallback?: boolean;
  ariaLabel?: string;
  className?: string;
}

export function ToneMarquee({
  items,
  durationSec = 34,
  pauseOnHover = true,
  reverse = false,
  fadeEdges = true,
  staticFallback = false,
  ariaLabel,
  className = "",
}: ToneMarqueeProps) {
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";

  if (items.length === 0) return null;

  if (reduced || staticFallback) {
    return (
      <div
        role="region"
        aria-label={ariaLabel}
        className={toneCn("flex flex-wrap items-center gap-2.5", className)}
      >
        {items.map((item) => (
          <div key={item.id} className="flex shrink-0 items-center">
            {item.content}
          </div>
        ))}
      </div>
    );
  }

  const trackStyle = {
    "--tone-marquee-duration": `${Math.max(8, durationSec)}s`,
    animationDirection: reverse ? "reverse" : "normal",
  } as React.CSSProperties;

  return (
    <div
      role="region"
      aria-label={ariaLabel}
      data-pause-on-hover={pauseOnHover ? "true" : "false"}
      className={toneCn("tone-marquee", fadeEdges && "tone-marquee-fade", className)}
    >
      <div style={trackStyle} className="tone-marquee-track">
        <div className="flex shrink-0 items-center gap-3 pr-3">
          {items.map((item) => (
            <div key={item.id} className="flex shrink-0 items-center">
              {item.content}
            </div>
          ))}
        </div>
        <div
          aria-hidden="true"
          inert={true}
          data-tone-marquee-clone="true"
          className="flex shrink-0 items-center gap-3 pr-3"
        >
          {items.map((item) => (
            <div key={`${item.id}-clone`} className="flex shrink-0 items-center">
              {item.content}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
 * Tone UI — Content Reading, Knowledge Base & Light Editing L3 Suite
 *   ToneSlashMenu, ToneAnnotationThread, ToneDocumentHeader, ToneBookmarkCard
 * ========================================================================== */

/* --- 10. ToneSlashMenu (Block-Level Overlay Glass Slash Command Palette) --- */

export interface ToneSlashCommandItem {
  id: string;
  label: string;
  description?: string;
  group?: string;
  keywords?: ReadonlyArray<string>;
  icon?: React.ReactNode;
  shortcut?: string;
  badge?: string;
  disabled?: boolean;
  onSelect?: () => void;
}

export interface ToneSlashMenuProps {
  items: ReadonlyArray<ToneSlashCommandItem>;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Controlled search query (when omitted, renders built-in slash search bar) */
  query?: string;
  onQueryChange?: (query: string) => void;
  onSelect?: (item: ToneSlashCommandItem) => void;
  /** Render inside elevated overlay glass chrome (default `"glass"`) or solid card */
  surface?: "glass" | "solid";
  /** Show built-in `/ ...` filter header (default `true`) */
  showSearch?: boolean;
  /** Optional preview pane beside command list on desktop */
  showPreview?: boolean;
  placeholder?: string;
  emptyLabel?: string;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneSlashMenu({
  items,
  open = true,
  onOpenChange,
  query: controlledQuery,
  onQueryChange,
  onSelect,
  surface = "glass",
  showSearch = true,
  showPreview = false,
  placeholder,
  emptyLabel,
  locale,
  className = "",
}: ToneSlashMenuProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh";
  const menuId = React.useId();
  const listboxId = `${menuId}-listbox`;
  const [internalQuery, setInternalQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);

  const query = controlledQuery !== undefined ? controlledQuery : internalQuery;
  const setQuery = (next: string) => {
    if (controlledQuery === undefined) setInternalQuery(next);
    onQueryChange?.(next);
  };

  const filtered = React.useMemo(() => {
    const q = query.trim().replace(/^\/+/, "").toLowerCase();
    if (!q) return items;
    return items.filter((item) => {
      const hay =
        `${item.label} ${item.description ?? ""} ${item.group ?? ""} ${(item.keywords ?? []).join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }, [items, query]);

  React.useEffect(() => {
    setActiveIndex(0);
  }, [query, filtered.length]);

  const grouped = React.useMemo(() => {
    const map = new Map<string, ToneSlashCommandItem[]>();
    for (const item of filtered) {
      const grp = item.group ?? (isZh ? "基础块" : "Basic Blocks");
      const list = map.get(grp) ?? [];
      list.push(item);
      map.set(grp, list);
    }
    return [...map.entries()];
  }, [filtered, isZh]);

  const flatSelectable = React.useMemo(() => grouped.flatMap(([, list]) => list), [grouped]);
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";

  const clampedActiveIndex =
    flatSelectable.length > 0 ? Math.min(activeIndex, flatSelectable.length - 1) : -1;
  const activeItem = clampedActiveIndex >= 0 ? (flatSelectable[clampedActiveIndex] ?? null) : null;
  const activeOptionId = activeItem ? `${menuId}-opt-${clampedActiveIndex}` : undefined;

  const triggerSelect = (item: ToneSlashCommandItem) => {
    if (item.disabled) return;
    triggerToneHaptic("selection");
    triggerToneSound("tick");
    item.onSelect?.();
    onSelect?.(item);
    onOpenChange?.(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (isImeComposing(e)) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (flatSelectable.length > 0) {
        setActiveIndex((prev) => (prev + 1) % flatSelectable.length);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (flatSelectable.length > 0) {
        setActiveIndex((prev) => (prev - 1 + flatSelectable.length) % flatSelectable.length);
      }
    } else if (e.key === "Home") {
      if (flatSelectable.length > 0 && !showSearch) {
        e.preventDefault();
        setActiveIndex(0);
      }
    } else if (e.key === "End") {
      if (flatSelectable.length > 0 && !showSearch) {
        e.preventDefault();
        setActiveIndex(flatSelectable.length - 1);
      }
    } else if (e.key === "Enter") {
      if (activeItem) {
        e.preventDefault();
        triggerSelect(activeItem);
      }
    } else if (e.key === "Escape") {
      e.preventDefault();
      onOpenChange?.(false);
    }
  };

  const body = (
    <div onKeyDown={handleKeyDown} className="flex flex-col">
      {showSearch && (
        <div className="flex items-center gap-2 border-b border-[var(--tone-border-subtle)] px-3 py-2">
          <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)]">
            <Slash size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          </span>
          <input
            type="text"
            role="combobox"
            aria-expanded={open}
            aria-controls={listboxId}
            aria-autocomplete="list"
            aria-activedescendant={activeOptionId}
            aria-label={isZh ? "筛选斜杠指令" : "Filter slash commands"}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              placeholder ?? (isZh ? "筛选块类型或 AI 指令…" : "Filter blocks or AI actions…")
            }
            className="min-w-0 flex-1 bg-transparent text-[16px] text-[var(--tone-ink)] outline-none placeholder:text-[var(--tone-ink-faint)] sm:text-[length:var(--tone-text-caption)]"
          />
          {query && (
            <button
              type="button"
              aria-label={isZh ? "清空" : "Clear"}
              onClick={() => setQuery("")}
              className="tone-focus inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-faint)] hover:text-[var(--tone-ink)]"
            >
              <X size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            </button>
          )}
          <ToneKbd>↵</ToneKbd>
        </div>
      )}

      <div
        className={toneCn(
          "grid",
          showPreview && activeItem
            ? "grid-cols-1 sm:grid-cols-[minmax(0,1fr)_180px]"
            : "grid-cols-1"
        )}
      >
        <div
          id={listboxId}
          role="listbox"
          aria-label={isZh ? "斜杠块级指令" : "Slash block commands"}
          tabIndex={showSearch ? undefined : 0}
          aria-activedescendant={showSearch ? undefined : activeOptionId}
          className="tone-scrollbar max-h-[280px] space-y-2 overflow-y-auto p-1.5 outline-none"
        >
          {flatSelectable.length === 0 ? (
            <div
              style={{ fontSize: "var(--tone-text-sm)" }}
              className="py-6 text-center text-[var(--tone-ink-muted)]"
            >
              {emptyLabel ?? (isZh ? "未找到匹配的块指令" : "No matching commands")}
            </div>
          ) : (
            grouped.map(([group, groupItems], groupIdx) => {
              const groupLabelId = `${menuId}-grp-${groupIdx}`;
              return (
                <div
                  key={group}
                  role="group"
                  aria-labelledby={groupLabelId}
                  className="space-y-0.5"
                >
                  <div
                    id={groupLabelId}
                    style={{ fontSize: "var(--tone-text-sm)" }}
                    className="px-2 pt-1 pb-0.5 font-semibold text-[var(--tone-ink-faint)]"
                  >
                    {group}
                  </div>
                  {groupItems.map((item) => {
                    const flatIdx = flatSelectable.indexOf(item);
                    const isActive = flatIdx === clampedActiveIndex;
                    return (
                      <button
                        key={item.id}
                        id={`${menuId}-opt-${flatIdx}`}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        aria-disabled={item.disabled || undefined}
                        disabled={item.disabled}
                        tabIndex={showSearch ? -1 : isActive ? 0 : -1}
                        data-tone-glass-item=""
                        onMouseEnter={() => setActiveIndex(flatIdx)}
                        onClick={() => triggerSelect(item)}
                        className={toneCn(
                          "tone-focus flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-[var(--tone-radius-md)] px-2 py-1.5 text-left transition-colors",
                          isActive
                            ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                            : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                          item.disabled && "cursor-not-allowed opacity-45"
                        )}
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          {item.icon && (
                            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)]">
                              {item.icon}
                            </span>
                          )}
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span
                                style={{ fontSize: "var(--tone-text-caption)" }}
                                className="truncate font-medium text-[var(--tone-ink)]"
                              >
                                {item.label}
                              </span>
                              {item.badge && <ToneBadge tone="secondary">{item.badge}</ToneBadge>}
                            </div>
                            {item.description && !showPreview && (
                              <div
                                style={{ fontSize: "var(--tone-text-caption)" }}
                                className="truncate text-[var(--tone-ink-muted)]"
                              >
                                {item.description}
                              </div>
                            )}
                          </div>
                        </div>
                        {item.shortcut && <ToneKbd>{item.shortcut}</ToneKbd>}
                      </button>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>

        {showPreview && activeItem && (
          <div className="hidden flex-col justify-between border-l border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] p-3 sm:flex">
            <div className="space-y-1.5">
              <div
                style={{ fontSize: "var(--tone-text-sm)" }}
                className="font-semibold text-[var(--tone-ink-faint)]"
              >
                {activeItem.group ?? (isZh ? "指令说明" : "Block")}
              </div>
              <div
                style={{ fontSize: "var(--tone-text-caption)" }}
                className="font-semibold text-[var(--tone-ink)]"
              >
                {activeItem.label}
              </div>
              {activeItem.description && (
                <p
                  style={{ fontSize: "var(--tone-text-caption)" }}
                  className="leading-relaxed text-[var(--tone-ink-muted)]"
                >
                  {activeItem.description}
                </p>
              )}
            </div>
            <div
              style={{ fontSize: "var(--tone-text-sm)" }}
              className="flex items-center justify-between border-t border-[var(--tone-border-subtle)] pt-2 text-[var(--tone-ink-faint)]"
            >
              <span>{isZh ? "回车插入" : "Enter to insert"}</span>
              <ToneKbd>↵</ToneKbd>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const surfaceNode =
    surface === "glass" ? (
      <ToneGlass
        preset="dialog"
        data-tone-glass-skip=""
        className={toneCn("w-full max-w-[380px] rounded-[var(--tone-radius-lg)]", className)}
      >
        <div className="overflow-hidden rounded-[var(--tone-radius-lg)]">{body}</div>
      </ToneGlass>
    ) : (
      <div
        data-tone-surface="solid"
        className={toneCn(
          "tone-card w-full max-w-[380px] overflow-hidden rounded-[var(--tone-radius-xl)] shadow-[var(--tone-shadow-lg)]",
          className
        )}
      >
        {body}
      </div>
    );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="slash-menu"
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={
            reduced
              ? {
                  opacity: 0,
                  transition: resolveToneTransition(TONE_REDUCED_TRANSITION, motionMode),
                }
              : {
                  opacity: 0,
                  y: 2,
                  scale: 0.985,
                  transition: { duration: TONE_DURATIONS.micro, ease: TONE_EASE_OUT },
                }
          }
          transition={resolveToneTransition(
            { duration: TONE_DURATIONS.control, ease: TONE_EASE_OUT },
            motionMode
          )}
          className="w-full max-w-[380px]"
        >
          {surfaceNode}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* --- 11. ToneAnnotationThread (Highlight Comment & Suggestion Review Sidebar) --- */

export interface ToneAnnotationComment {
  id: string;
  author: string;
  body: string;
  timestamp: string;
  isAi?: boolean;
}

export interface ToneAnnotationThreadItem {
  id: string;
  /** Highlighted document excerpt anchored to this thread */
  quote: string;
  status: "open" | "resolved";
  /** Optional proposed replacement text (pairs with ToneInlineReview / AI edits) */
  suggestion?: string;
  comments: ReadonlyArray<ToneAnnotationComment>;
}

export interface ToneAnnotationThreadProps {
  threads: ReadonlyArray<ToneAnnotationThreadItem>;
  activeThreadId?: string | null;
  onSelectThread?: (id: string) => void;
  onReply?: (threadId: string, text: string) => void;
  onToggleResolve?: (threadId: string, nextStatus: "open" | "resolved") => void;
  onApplySuggestion?: (threadId: string, suggestion: string) => void;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneAnnotationThread({
  threads,
  activeThreadId,
  onSelectThread,
  onReply,
  onToggleResolve,
  onApplySuggestion,
  locale,
  className = "",
}: ToneAnnotationThreadProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh";
  const motionMode = useToneMotionMode();
  const filterGroupId = React.useId();
  const [filter, setFilter] = React.useState<"open" | "resolved">("open");
  const [replyDrafts, setReplyDrafts] = React.useState<Record<string, string>>({});

  const visibleThreads = React.useMemo(
    () => threads.filter((t) => t.status === filter),
    [threads, filter]
  );

  const openCount = threads.filter((t) => t.status === "open").length;
  const resolvedCount = threads.length - openCount;

  const submitReply = (threadId: string) => {
    const text = (replyDrafts[threadId] ?? "").trim();
    if (!text || !onReply) return;
    onReply(threadId, text);
    setReplyDrafts((prev) => ({ ...prev, [threadId]: "" }));
    triggerToneHaptic("selection");
    triggerToneSound("tick");
  };

  return (
    <div
      className={toneCn(
        "flex flex-col overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]",
        className
      )}
    >
      {/* Header + Open/Resolved Switch */}
      <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5">
        <div className="flex items-center gap-1.5">
          <MessageSquare
            size={13}
            strokeWidth={TONE_ICON_STROKE}
            absoluteStrokeWidth
            className="text-[var(--tone-ink-muted)]"
          />
          <span
            style={{ fontSize: "var(--tone-text-caption)" }}
            className="font-semibold text-[var(--tone-ink)]"
          >
            {isZh ? "批注" : "Annotations"}
          </span>
        </div>

        <LayoutGroup id={filterGroupId}>
          <div className="inline-flex items-center gap-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-0.5">
            {(
              [
                { id: "open", label: isZh ? "待处理" : "Open", count: openCount },
                { id: "resolved", label: isZh ? "已解决" : "Resolved", count: resolvedCount },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  style={{ fontSize: "var(--tone-text-sm)" }}
                  className={toneCn(
                    "tone-focus tone-tabular relative cursor-pointer rounded-[var(--tone-radius-sm)] px-2 py-0.5 font-medium transition-colors",
                    active
                      ? "text-[var(--tone-ink-on-primary)]"
                      : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId={`${filterGroupId}-tab`}
                      transition={resolveToneTransition(TONE_SPRING_SNAPPY, motionMode)}
                      style={{ borderRadius: 6 }}
                      className="pointer-events-none absolute inset-0 bg-[var(--tone-primary)]"
                    />
                  )}
                  <span className="relative z-10">
                    {tab.label} {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
      </div>

      {/* Thread List */}
      <div className="tone-scrollbar flex-1 divide-y divide-[var(--tone-border)] overflow-y-auto">
        {visibleThreads.length === 0 ? (
          <div
            style={{ fontSize: "var(--tone-text-caption)" }}
            className="py-10 text-center text-[var(--tone-ink-muted)]"
          >
            {filter === "open"
              ? isZh
                ? "暂无待处理批注 · 划选正文即可添加"
                : "No open annotations · select text to comment"
              : isZh
                ? "暂无已解决批注"
                : "No resolved threads"}
          </div>
        ) : (
          visibleThreads.map((thread) => {
            const isActive = activeThreadId === thread.id;
            const draft = replyDrafts[thread.id] ?? "";
            return (
              <div
                key={thread.id}
                onClick={() => onSelectThread?.(thread.id)}
                className={toneCn(
                  "space-y-3 p-3.5 transition-colors",
                  onSelectThread && "cursor-pointer",
                  isActive ? "bg-[var(--tone-bg-selected)]" : "hover:bg-[var(--tone-bg-subtle)]"
                )}
              >
                {/* Quoted Anchor + Resolve Control */}
                <div className="flex items-start justify-between gap-2">
                  <blockquote
                    style={{ fontSize: "var(--tone-text-caption)" }}
                    className="line-clamp-2 min-w-0 flex-1 border-l-2 border-[var(--tone-accent)] pl-2.5 text-[var(--tone-ink-secondary)]"
                  >
                    {thread.quote}
                  </blockquote>
                  {onToggleResolve && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleResolve(thread.id, thread.status === "open" ? "resolved" : "open");
                        triggerToneHaptic("success");
                      }}
                      title={
                        thread.status === "open"
                          ? isZh
                            ? "标记已解决"
                            : "Resolve thread"
                          : isZh
                            ? "重新打开"
                            : "Reopen thread"
                      }
                      className="tone-focus inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
                    >
                      {thread.status === "open" ? (
                        <CheckCircle2
                          size={12}
                          strokeWidth={TONE_ICON_STROKE}
                          absoluteStrokeWidth
                        />
                      ) : (
                        <RotateCcw size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                      )}
                    </button>
                  )}
                </div>

                {/* Optional Inline Suggestion Block */}
                {thread.suggestion && (
                  <div className="space-y-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-success-border)] bg-[var(--tone-success-soft)] p-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        style={{ fontSize: "var(--tone-text-sm)" }}
                        className="inline-flex items-center gap-1 font-semibold text-[var(--tone-success-ink)]"
                      >
                        <Sparkles size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                        <span>{isZh ? "建议替换为" : "Suggested replacement"}</span>
                      </span>
                      {onApplySuggestion && thread.status === "open" && (
                        <ToneButton
                          variant="primary"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            onApplySuggestion(thread.id, thread.suggestion!);
                          }}
                        >
                          <Check size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                          <span>{isZh ? "采纳" : "Apply"}</span>
                        </ToneButton>
                      )}
                    </div>
                    <p
                      style={{ fontSize: "var(--tone-text-caption)" }}
                      className="text-[var(--tone-ink)]"
                    >
                      {thread.suggestion}
                    </p>
                  </div>
                )}

                {/* Comment Entries */}
                <div className="space-y-2.5">
                  {thread.comments.map((c) => (
                    <div key={c.id} className="flex items-start gap-2">
                      <ToneAvatar name={c.author} size="xs" />
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div className="flex items-baseline justify-between gap-2">
                          <span
                            style={{ fontSize: "var(--tone-text-sm)" }}
                            className="inline-flex items-center gap-1.5 font-semibold text-[var(--tone-ink)]"
                          >
                            <span>{c.author}</span>
                            {c.isAi && <ToneBadge tone="ai">AI</ToneBadge>}
                          </span>
                          <span
                            style={{ fontSize: "var(--tone-text-sm)" }}
                            className="tone-tabular shrink-0 text-[var(--tone-ink-faint)]"
                          >
                            {c.timestamp}
                          </span>
                        </div>
                        <p
                          style={{ fontSize: "var(--tone-text-caption)" }}
                          className="leading-relaxed text-[var(--tone-ink-secondary)]"
                        >
                          {c.body}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Inline Reply Composer */}
                {onReply && thread.status === "open" && (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1.5 pt-1"
                  >
                    <ToneInput
                      value={draft}
                      onChange={(e) =>
                        setReplyDrafts((prev) => ({ ...prev, [thread.id]: e.target.value }))
                      }
                      placeholder={isZh ? "回复此批注…" : "Reply to thread…"}
                      onKeyDown={(e) => {
                        if (isImeComposing(e)) return;
                        if (e.key === "Enter") {
                          e.preventDefault();
                          submitReply(thread.id);
                        }
                      }}
                    />
                    <ToneButton
                      variant="outline"
                      size="icon"
                      disabled={!draft.trim()}
                      aria-label={isZh ? "发送回复" : "Send reply"}
                      onClick={() => submitReply(thread.id)}
                    >
                      <Send size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    </ToneButton>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

/* --- 12. ToneDocumentHeader (Knowledge Base Header with Inline Title Edit & Collaborators) --- */

export type ToneDocumentStatus = "draft" | "review" | "published" | "verified";

export interface ToneDocumentHeaderProps {
  title: string;
  onTitleChange?: (nextTitle: string) => void;
  subtitle?: string;
  eyebrow?: React.ReactNode;
  icon?: React.ReactNode;
  /** Optional subtle architectural cover banner rendered above the header */
  cover?: React.ReactNode;
  status?: ToneDocumentStatus;
  collaborators?: ReadonlyArray<{ name: string; src?: string }>;
  updatedAt?: string;
  readingMinutes?: number;
  tags?: ReadonlyArray<string>;
  actions?: React.ReactNode;
  locale?: "zh" | "en";
  className?: string;
}

const DOC_STATUS_META: Record<
  ToneDocumentStatus,
  { zh: string; en: string; tone: "neutral" | "warning" | "info" | "success" }
> = {
  draft: { zh: "草稿", en: "Draft", tone: "neutral" },
  review: { zh: "审校中", en: "In Review", tone: "warning" },
  published: { zh: "已发布", en: "Published", tone: "info" },
  verified: { zh: "已核验", en: "Verified", tone: "success" },
};

export function ToneDocumentHeader({
  title,
  onTitleChange,
  subtitle,
  eyebrow,
  icon,
  cover,
  status,
  collaborators,
  updatedAt,
  readingMinutes,
  tags,
  actions,
  locale,
  className = "",
}: ToneDocumentHeaderProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh";
  const [editing, setEditing] = React.useState(false);
  const [draft, setDraft] = React.useState(title);

  React.useEffect(() => {
    setDraft(title);
  }, [title]);

  const commitTitle = () => {
    const trimmed = draft.trim();
    if (trimmed && trimmed !== title) {
      onTitleChange?.(trimmed);
    } else {
      setDraft(title);
    }
    setEditing(false);
  };

  const statusMeta = status ? DOC_STATUS_META[status] : null;

  return (
    <header
      lang={activeLocale}
      className={toneCn("space-y-4 border-b border-[var(--tone-border)] pb-6", className)}
    >
      {cover && (
        <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)]">
          {cover}
        </div>
      )}

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 flex-1 space-y-2.5">
          {(eyebrow || statusMeta) && (
            <div className="flex flex-wrap items-center gap-2">
              {eyebrow && (
                <span className="tone-eyebrow" lang={activeLocale}>
                  {eyebrow}
                </span>
              )}
              {statusMeta && (
                <ToneBadge variant="plain" tone={statusMeta.tone} dot>
                  {isZh ? statusMeta.zh : statusMeta.en}
                </ToneBadge>
              )}
            </div>
          )}

          <div className="flex items-start gap-3">
            {icon && (
              <span className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]">
                {icon}
              </span>
            )}
            <div className="min-w-0 flex-1">
              {onTitleChange && editing ? (
                <input
                  autoFocus
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onBlur={commitTitle}
                  onKeyDown={(e) => {
                    if (isImeComposing(e)) return;
                    if (e.key === "Enter") {
                      e.preventDefault();
                      commitTitle();
                    } else if (e.key === "Escape") {
                      setDraft(title);
                      setEditing(false);
                    }
                  }}
                  style={{ fontSize: "var(--tone-text-2xl)" }}
                  className="tone-display-heading tone-focus w-full rounded-[var(--tone-radius-md)] border border-[var(--tone-accent)] bg-[var(--tone-bg-input)] px-2 py-0.5 text-[var(--tone-ink)] outline-none"
                />
              ) : onTitleChange ? (
                <button
                  type="button"
                  onClick={() => setEditing(true)}
                  className="group tone-focus inline-flex max-w-full cursor-pointer items-center gap-2 rounded-[var(--tone-radius-md)] text-left"
                >
                  <h1
                    lang={activeLocale}
                    style={{ fontSize: "var(--tone-text-2xl)" }}
                    className="tone-display-heading text-[var(--tone-ink)]"
                  >
                    {title}
                  </h1>
                  <Pencil
                    size={13}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    className="tone-hover-reveal shrink-0 text-[var(--tone-ink-faint)]"
                  />
                </button>
              ) : (
                <h1
                  lang={activeLocale}
                  style={{ fontSize: "var(--tone-text-2xl)" }}
                  className="tone-display-heading text-[var(--tone-ink)]"
                >
                  {title}
                </h1>
              )}

              {subtitle && (
                <p
                  style={{ fontSize: "var(--tone-text-base)" }}
                  className="tone-wrap-phrase mt-1.5 text-[var(--tone-ink-muted)]"
                >
                  {subtitle}
                </p>
              )}
            </div>
          </div>
        </div>

        {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
      </div>

      {/* Metadata Strip */}
      {(collaborators?.length || updatedAt || readingMinutes !== undefined || tags?.length) && (
        <div
          style={{ fontSize: "var(--tone-text-sm)" }}
          className="flex flex-wrap items-center justify-between gap-3 pt-1 text-[var(--tone-ink-muted)]"
        >
          <div className="flex flex-wrap items-center gap-3">
            {collaborators && collaborators.length > 0 && (
              <div className="inline-flex items-center gap-2">
                <ToneAvatarGroup items={collaborators} size="xs" max={4} />
                <span>
                  {collaborators[0]?.name}
                  {collaborators.length > 1
                    ? isZh
                      ? ` 等 ${collaborators.length} 人`
                      : ` +${collaborators.length - 1}`
                    : ""}
                </span>
              </div>
            )}
            {updatedAt && (
              <span className="tone-tabular text-[var(--tone-ink-faint)]">
                {isZh ? `更新于 ${updatedAt}` : `Updated ${updatedAt}`}
              </span>
            )}
            {readingMinutes !== undefined && (
              <span className="tone-tabular inline-flex items-center gap-1 text-[var(--tone-ink-faint)]">
                <Clock size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                <span>
                  {isZh
                    ? `约 ${formatToneNumber(readingMinutes, { locale: "zh" })} 分钟阅读`
                    : `${formatToneNumber(readingMinutes, { locale: "en" })} min read`}
                </span>
              </span>
            )}
          </div>

          {tags && tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              {tags.map((tag) => (
                <ToneBadge key={tag} tone="secondary">
                  {tag}
                </ToneBadge>
              ))}
            </div>
          )}
        </div>
      )}
    </header>
  );
}

/* --- 13. ToneBookmarkCard (Rich Editorial URL Bookmark Card) --- */

export interface ToneBookmarkCardProps {
  title: string;
  url: string;
  description?: string;
  domain?: string;
  meta?: React.ReactNode;
  thumbnail?: React.ReactNode;
  thumbnailSrc?: string;
  compact?: boolean;
  onClick?: () => void;
  className?: string;
}

function extractHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function ToneBookmarkCard({
  title,
  url,
  description,
  domain,
  meta,
  thumbnail,
  thumbnailSrc,
  compact = false,
  onClick,
  className = "",
}: ToneBookmarkCardProps) {
  const host = domain ?? extractHostname(url);
  const hasMedia = Boolean(thumbnail || thumbnailSrc);

  const inner = (
    <div className="flex min-w-0 flex-1 items-stretch justify-between gap-4">
      <div
        className={toneCn(
          "flex min-w-0 flex-1 flex-col justify-between gap-2",
          compact ? "px-3.5 py-2.5" : "px-4 py-3.5"
        )}
      >
        <div className="space-y-1">
          <div className="flex items-center gap-1.5">
            <span
              style={{ fontSize: "var(--tone-text-caption)" }}
              className="truncate font-semibold text-[var(--tone-ink)] group-hover:underline"
            >
              {title}
            </span>
            <ArrowUpRight
              size={13}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              className="shrink-0 text-[var(--tone-ink-faint)] transition-[color,transform] duration-[var(--tone-dur-micro)] group-hover:text-[var(--tone-ink)] motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            />
          </div>
          {description && (
            <p
              style={{ fontSize: "var(--tone-text-caption)" }}
              className={toneCn(
                "leading-relaxed text-[var(--tone-ink-muted)]",
                compact ? "line-clamp-1" : "line-clamp-2"
              )}
            >
              {description}
            </p>
          )}
        </div>

        <div
          style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
          className="flex items-center gap-2 text-[var(--tone-ink-faint)]"
        >
          <Globe
            size={11}
            strokeWidth={TONE_ICON_STROKE}
            absoluteStrokeWidth
            className="shrink-0"
          />
          <span className="truncate">{host}</span>
          {meta && (
            <>
              <span>·</span>
              <span className="truncate">{meta}</span>
            </>
          )}
        </div>
      </div>

      {hasMedia && (
        <div
          className={toneCn(
            "hidden shrink-0 overflow-hidden border-l border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] sm:flex sm:items-center sm:justify-center",
            compact ? "w-28" : "w-40"
          )}
        >
          {thumbnail ?? (
            <img
              src={thumbnailSrc}
              alt={title}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          )}
        </div>
      )}
    </div>
  );

  const sharedClass = toneCn(
    "group tone-card tone-hover-card tone-focus flex w-full overflow-hidden rounded-[var(--tone-radius-xl)] text-left transition-colors",
    className
  );

  const safeUrl = sanitizeEditorialSafeHref(url);

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={toneCn(sharedClass, "cursor-pointer")}>
        {inner}
      </button>
    );
  }

  if (!safeUrl) {
    return (
      <div
        className={toneCn(
          "group tone-card flex w-full overflow-hidden rounded-[var(--tone-radius-xl)] text-left",
          className
        )}
      >
        {inner}
      </div>
    );
  }

  return (
    <a href={safeUrl} target="_blank" rel="noreferrer noopener" className={sharedClass}>
      {inner}
    </a>
  );
}
