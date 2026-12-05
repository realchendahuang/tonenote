"use client";

import { ArrowUpRight, Search, X } from "lucide-react";
import * as React from "react";
import {
  ToneAvatarGroup,
  ToneIcon,
  ToneTransitionPanel,
  formatToneNumber,
  toneCn,
  triggerToneHaptic,
  triggerToneSound,
  useReducedMotion,
  useToneLocale,
} from "../primitives";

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
              className={toneCn(
                "tone-display-title",
                isCentered ? "max-w-4xl" : "max-w-4xl"
              )}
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
                style={{ fontSize: "var(--tone-text-xs)" }}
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
            <div className={toneCn("min-w-0", isSplit ? "lg:col-span-5" : "w-full")}>
              {media}
            </div>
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
    const formattedIndex =
      typeof index === "number" ? formatOrdinal(index) : index;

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
          style={
            maxWidth === "full"
              ? undefined
              : { maxWidth: EDITORIAL_CONTAINER_VARS[maxWidth] }
          }
          className={toneCn(
            "mx-auto w-full",
            maxWidth !== "full" && "px-5 sm:px-8"
          )}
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
                    {formattedIndex && (
                      <span className="tone-index-no">{formattedIndex}</span>
                    )}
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
                  <div className="min-w-0 max-w-2xl space-y-2">
                    {(formattedIndex || eyebrow) && (
                      <div className="flex items-center gap-2.5">
                        {formattedIndex && (
                          <span className="tone-index-no">{formattedIndex}</span>
                        )}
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
                    className="font-medium tracking-[-0.015em] text-[var(--tone-ink)]"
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
                    style={{ fontSize: "var(--tone-text-xs)" }}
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
                      className="text-[var(--tone-ink-faint)] transition-colors group-hover:text-[var(--tone-ink)]"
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

        if (item.href && !item.onClick && !onSelect && !hasDedicatedAction && !item.disabled) {
          return (
            <li key={item.id}>
              <a
                href={item.href}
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
            {/* 2px Monochrome Active Bar */}
            <span
              aria-hidden="true"
              className={toneCn(
                "pointer-events-none absolute top-0 bottom-0 left-0 w-[2px] transition-colors",
                isActive ? "bg-[var(--tone-primary)]" : "bg-transparent"
              )}
            />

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
                    "tone-wrap-phrase leading-[var(--tone-leading-snug)] tracking-[-0.015em]",
                    isActive
                      ? "font-semibold text-[var(--tone-ink)]"
                      : "font-medium text-[var(--tone-ink-secondary)]"
                  )}
                >
                  {item.label}
                </span>
                {item.meta && (
                  <span
                    style={{ fontSize: "var(--tone-text-xs)" }}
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
                    isActive
                      ? "text-[var(--tone-ink-secondary)]"
                      : "text-[var(--tone-ink-muted)]"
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
          <span
            aria-hidden="true"
            className="h-3 w-px bg-[var(--tone-border-strong)]"
          />
          <span
            style={{ fontSize: "var(--tone-text-caption)" }}
            className="truncate font-medium text-[var(--tone-ink)]"
          >
            {canvasTitle ?? activeItem.label}
          </span>
        </div>
        <span
          style={{ fontSize: "var(--tone-text-xs)" }}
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
      className={toneCn(
        "grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8",
        className
      )}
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
      <div className="min-w-0 max-w-2xl space-y-3">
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
                    style={{ fontSize: "var(--tone-text-xs)" }}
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
                  style={{ fontSize: "var(--tone-text-xs)" }}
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
                      style={{ fontSize: "var(--tone-text-xs)" }}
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
  const showSearch = onQueryChange !== undefined;

  return (
    <div
      lang={activeLocale}
      className={toneCn(
        "flex flex-col gap-2.5 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-2 sm:flex-row sm:items-center sm:justify-between",
        className
      )}
    >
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
              style={{ fontSize: "var(--tone-text-xs)" }}
              className={toneCn(
                "tone-focus tone-tap-highlight-none inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-pill)] border px-3 font-medium transition-colors",
                active
                  ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                  : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
              )}
            >
              <span>{chip.label}</span>
              {chip.count !== undefined && (
                <span
                  className={toneCn(
                    "tone-tabular",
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
                placeholder={
                  searchPlaceholder ?? (isZh ? "筛选条目..." : "Filter entries...")
                }
                aria-label={
                  searchPlaceholder ?? (isZh ? "筛选条目" : "Filter entries")
                }
                className="tone-focus h-9 w-full rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-input)] pr-8 pl-8 text-[16px] text-[var(--tone-ink)] placeholder:text-[var(--tone-ink-faint)] transition-colors hover:border-[var(--tone-border-hover)] sm:h-8 sm:text-[length:var(--tone-text-caption)]"
              />
              {query && query.length > 0 && (
                <button
                  type="button"
                  aria-label={isZh ? "清空搜索" : "Clear search"}
                  onClick={() => onQueryChange?.("")}
                  className="tone-focus tone-touch-target absolute right-2 inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full text-[var(--tone-ink-faint)] transition-colors hover:text-[var(--tone-ink)]"
                >
                  <ToneIcon icon={X} size="xs" />
                </button>
              )}
            </div>
          )}

          {resultCount !== undefined && (
            <span
              style={{ fontSize: "var(--tone-text-xs)" }}
              className="tone-tabular shrink-0 px-1 text-[var(--tone-ink-faint)]"
            >
              {isZh
                ? `${formatToneNumber(resultCount, { locale: activeLocale })} 项`
                : `${formatToneNumber(resultCount, { locale: activeLocale })} items`}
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
              style={{ fontSize: "var(--tone-text-xs)" }}
              className="tone-tabular min-w-0 truncate text-[var(--tone-ink-faint)]"
            >
              {footer ?? meta}
            </div>
            {interactive && (
              <ToneIcon
                icon={ArrowUpRight}
                size="sm"
                className="shrink-0 text-[var(--tone-ink-faint)] transition-colors group-hover:text-[var(--tone-ink)]"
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

  if (href && !onClick) {
    return (
      <a lang={activeLocale} href={href} className={cardClass}>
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
  const interactive = !disabled && Boolean(href || onClick);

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
          style={{ fontSize: "var(--tone-text-xs)" }}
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
              "shrink-0 transition-colors",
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

  if (href && !onClick && !disabled) {
    return (
      <a lang={activeLocale} href={href} className={sharedClass}>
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
  const reduced = useReducedMotion();

  if (items.length === 0) return null;

  if (reduced || staticFallback) {
    return (
      <div
        role="region"
        aria-label={ariaLabel}
        className={toneCn("flex flex-wrap items-center gap-2.5", className)}
      >
        {items.map((item) => (
          <div key={item.id} className="shrink-0">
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
            <div key={item.id} className="shrink-0">
              {item.content}
            </div>
          ))}
        </div>
        <div
          aria-hidden="true"
          data-tone-marquee-clone="true"
          className="flex shrink-0 items-center gap-3 pr-3"
        >
          {items.map((item) => (
            <div key={`${item.id}-clone`} className="shrink-0">
              {item.content}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
