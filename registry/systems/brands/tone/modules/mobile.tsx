"use client";

import { ChevronLeft, Loader2, Minus, RefreshCw, Search, Square, X } from "lucide-react";
import { AnimatePresence, LayoutGroup, motion, useMotionValue, useTransform } from "motion/react";
import * as React from "react";
import { resolveToneGlassOptics, ToneGlass } from "./glass";
import { TONE_ICON_STROKE } from "./icons";
import {
  resolveToneTransition,
  TONE_EXIT_TRANSITION,
  TONE_SPRING_GENTLE,
  TONE_SPRING_SNAPPY,
  TONE_SPRING_TACTILE,
} from "./motion-tokens";
import {
  triggerToneHaptic,
  useToneLocale,
  useToneMotionMode,
  ToneGlassSurfaceContext,
} from "./runtime";
import { ToneButton } from "./ui/button";
import { ToneKbd } from "./ui/kbd";
import { ToneSheet } from "./ui/sheet";
import { ToneTooltip, ToneTooltipProvider } from "./ui/tooltip";

/* ==========================================================================
 * 5. Mobile, Desktop & Overlay Glass Shell Suite (v12.0)
 *    ToneMobileHeader, ToneBottomTabBar, ToneActionSheet,
 *    ToneSwipeRow, TonePullRefresh, ToneDesktopTitlebar, ToneFloatingDock
 * ========================================================================== */

/** Independent 4-slice progressive edge blur layer (`z-index: -1`) that feathers
 *  scrolling text behind floating chrome without setting `backdrop-filter` on
 *  sticky/fixed ancestors (preventing fixed-descendant containing-block traps). */
function ToneEdgeBlurLayer({ edge }: { edge: "top" | "bottom" }) {
  return (
    <div
      aria-hidden="true"
      data-tone-glass-skip=""
      className={edge === "top" ? "tone-edge-blur-top" : "tone-edge-blur-bottom"}
    >
      <span className="tone-edge-blur-slice" />
      <span className="tone-edge-blur-slice" />
      <span className="tone-edge-blur-slice" />
      <span className="tone-edge-blur-slice" />
    </div>
  );
}

/* --- 5.1 ToneMobileHeader --- */

export interface ToneMobileHeaderProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  left?: React.ReactNode;
  right?: React.ReactNode;
  /** Renders a touch-friendly back button when `left` is omitted */
  onBack?: () => void;
  /** Makes the header title interactive (e.g. room/workspace switcher in pill or bar headers) */
  onTitleClick?: () => void;
  backLabel?: string;
  align?: "center" | "left";
  /** Chrome layout: full-width architectural header bar (default) or detached floating glass pills */
  variant?: "bar" | "pills";
  sticky?: boolean;
  bordered?: boolean;
  safeTop?: boolean;
  glass?: boolean;
  frost?: number;
  glassTone?: "auto" | "light" | "dark";
  /** Anchor this header during View Transitions via `.tone-vt-persist-header` */
  persistViewTransition?: boolean;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneMobileHeader({
  title,
  subtitle,
  left,
  right,
  onBack,
  onTitleClick,
  backLabel,
  align,
  variant = "bar",
  sticky = true,
  bordered = true,
  safeTop = false,
  glass = false,
  frost,
  glassTone = "auto",
  persistViewTransition = false,
  locale,
  className = "",
}: ToneMobileHeaderProps) {
  const contextLocale = useToneLocale();
  const isZh = (locale ?? contextLocale) === "zh";
  const resolvedBackLabel = backLabel ?? (isZh ? "返回" : "Back");
  const insideGlass = React.useContext(ToneGlassSurfaceContext);
  const vtHeaderClass = persistViewTransition ? "tone-vt-persist-header" : "";

  if (variant === "pills") {
    const pillLeftNode =
      left ??
      (onBack ? (
        <button
          type="button"
          onClick={onBack}
          aria-label={resolvedBackLabel}
          data-tone-glass-host=""
          data-tone-glass-tier="floating"
          data-tone-glass-preset="pill"
          data-tone-glass-surface="true"
          data-tone-glass-skip=""
          className="tone-focus tone-tap-highlight-none tone-pressable relative inline-flex h-11 min-w-[44px] shrink-0 cursor-pointer items-center justify-center overflow-visible rounded-[var(--tone-radius-md)] text-[var(--tone-ink)]"
        >
          <span className="relative z-10 inline-flex items-center justify-center">
            <ChevronLeft size={16} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          </span>
        </button>
      ) : null);

    const pillAlign = align ?? (pillLeftNode ? "center" : "left");

    const titlePillInner = (
      <>
        <span className="relative z-10 flex min-w-0 items-center gap-1.5">
          <span
            style={{ fontSize: "var(--tone-text-sm)" }}
            className="truncate font-medium tracking-[-0.01em] text-[var(--tone-ink)]"
          >
            {title}
          </span>
          {subtitle && (
            <span
              style={{ fontSize: "var(--tone-text-sm)" }}
              className="truncate text-[var(--tone-ink-muted)]"
            >
              {subtitle}
            </span>
          )}
        </span>
      </>
    );

    const titlePillClass = [
      "relative inline-flex min-w-0 max-w-full items-center overflow-visible rounded-[var(--tone-radius-md)] px-3 text-[var(--tone-ink)]",
      onTitleClick
        ? "tone-focus tone-tap-highlight-none tone-pressable min-h-[44px] cursor-pointer"
        : "h-9",
    ]
      .filter(Boolean)
      .join(" ");

    const titlePill = onTitleClick ? (
      <button
        type="button"
        onClick={onTitleClick}
        data-tone-glass-host=""
        data-tone-glass-tier="floating"
        data-tone-glass-preset="pill"
        data-tone-glass-surface="true"
        data-tone-glass-skip=""
        className={titlePillClass}
      >
        {titlePillInner}
      </button>
    ) : (
      <div
        data-tone-glass-host=""
        data-tone-glass-tier="floating"
        data-tone-glass-preset="pill"
        data-tone-glass-surface="true"
        data-tone-glass-skip=""
        className={titlePillClass}
      >
        {titlePillInner}
      </div>
    );

    return (
      <header
        data-tone-mobile-header-variant="pills"
        data-tone-glass-skip=""
        style={{
          minHeight: "var(--tone-mobile-header-h)",
          color: "var(--tone-ink)",
        }}
        className={[
          "isolate z-[var(--tone-z-header)] flex w-full items-center justify-between gap-2 py-2 pl-[max(12px,var(--tone-safe-left))] pr-[max(12px,var(--tone-safe-right))]",
          sticky ? "sticky top-0" : "relative",
          safeTop ? "tone-pt-safe" : "",
          vtHeaderClass,
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {sticky && !insideGlass && <ToneEdgeBlurLayer edge="top" />}
        {pillAlign === "center" ? (
          <>
            <div className="flex min-w-[44px] shrink-0 items-center justify-start">
              {pillLeftNode}
            </div>
            <div className="flex min-w-0 flex-1 items-center justify-center">{titlePill}</div>
            <div className="flex min-w-[44px] shrink-0 items-center justify-end gap-1.5">
              {right}
            </div>
          </>
        ) : (
          <>
            <div className="flex min-w-0 flex-1 items-center gap-1.5">
              {pillLeftNode}
              {titlePill}
            </div>
            {right && <div className="flex shrink-0 items-center justify-end gap-1.5">{right}</div>}
          </>
        )}
      </header>
    );
  }

  const leftNode =
    left ??
    (onBack ? (
      <button
        type="button"
        onClick={onBack}
        aria-label={resolvedBackLabel}
        className="tone-focus tone-tap-highlight-none tone-pressable inline-flex h-11 min-w-[44px] cursor-pointer items-center justify-start gap-0.5 rounded-[var(--tone-radius-md)] px-1 text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
      >
        <ChevronLeft size={18} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
      </button>
    ) : null);

  const effectiveAlign = align ?? (leftNode ? "center" : "left");

  const renderTitleBlock = (centered: boolean) => {
    const body = (
      <>
        <div
          style={{ fontSize: "var(--tone-text-base)" }}
          className={[
            "truncate font-semibold text-[var(--tone-ink)]",
            centered ? "tracking-[-0.01em]" : "tracking-[-0.015em]",
          ].join(" ")}
        >
          {title}
        </div>
        {subtitle && (
          <div
            style={{ fontSize: "var(--tone-text-sm)" }}
            className="truncate text-[var(--tone-ink-muted)]"
          >
            {subtitle}
          </div>
        )}
      </>
    );

    if (onTitleClick) {
      return (
        <button
          type="button"
          onClick={onTitleClick}
          className={[
            "tone-focus tone-tap-highlight-none tone-pressable inline-flex min-h-[44px] max-w-full cursor-pointer flex-col justify-center rounded-[var(--tone-radius-md)] px-1.5 py-0.5 hover:bg-[var(--tone-bg-hover)]",
            centered ? "mx-auto items-center text-center" : "items-start text-left",
          ].join(" ")}
        >
          {body}
        </button>
      );
    }

    return body;
  };

  const headerContent =
    effectiveAlign === "center" ? (
      <>
        <div className="flex min-w-[44px] shrink-0 items-center justify-start">{leftNode}</div>
        <div className="min-w-0 flex-1 text-center">{renderTitleBlock(true)}</div>
        <div className="flex min-w-[44px] shrink-0 items-center justify-end gap-1">{right}</div>
      </>
    ) : (
      <>
        {leftNode && <div className="flex shrink-0 items-center">{leftNode}</div>}
        <div className="min-w-0 flex-1">{renderTitleBlock(false)}</div>
        {right && <div className="flex shrink-0 items-center justify-end gap-1">{right}</div>}
      </>
    );

  if (glass || frost !== undefined || glassTone !== "auto") {
    return (
      <ToneGlass
        as="header"
        preset="pill"
        variant="elevated"
        rounded="md"
        frost={frost}
        tone={glassTone}
        data-tone-glass-edge="bar"
        data-tone-glass-skip=""
        style={{
          minHeight: "var(--tone-mobile-header-h)",
          color: "var(--tone-ink)",
          borderRadius: 0,
        }}
        className={[
          "z-[var(--tone-z-header)] flex w-full items-center gap-2 border-x-0 border-t-0 pl-[max(12px,var(--tone-safe-left))] pr-[max(12px,var(--tone-safe-right))]",
          sticky ? "sticky top-0" : "relative",
          bordered ? "border-b" : "border-b-0",
          safeTop ? "tone-pt-safe" : "",
          vtHeaderClass,
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {headerContent}
      </ToneGlass>
    );
  }

  return (
    <header
      data-tone-surface={insideGlass ? "solid" : undefined}
      data-tone-glass-surface={!insideGlass ? "true" : undefined}
      data-tone-glass-edge="bar"
      data-tone-glass-skip=""
      style={{
        minHeight: "var(--tone-mobile-header-h)",
        color: "var(--tone-ink)",
      }}
      className={[
        "isolate z-[var(--tone-z-header)] flex w-full items-center gap-2 pl-[max(12px,var(--tone-safe-left))] pr-[max(12px,var(--tone-safe-right))]",
        insideGlass ? "bg-[var(--tone-bg-surface)]" : "",
        sticky ? "sticky top-0" : "relative",
        bordered ? "border-b border-[var(--tone-rail)]" : "",
        safeTop ? "tone-pt-safe" : "",
        vtHeaderClass,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {!insideGlass && <ToneEdgeBlurLayer edge="top" />}
      <ToneGlassSurfaceContext.Provider value={true}>
        {headerContent}
      </ToneGlassSurfaceContext.Provider>
    </header>
  );
}

/* --- 5.2 ToneBottomTabBar --- */

export interface ToneBottomTabItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: number | boolean;
  disabled?: boolean;
}

export interface ToneBottomTabBarProps {
  items: ReadonlyArray<ToneBottomTabItem>;
  activeId: string;
  onChange: (id: string) => void;
  position?: "fixed" | "sticky" | "static";
  variant?: "bar" | "floating";
  frost?: number;
  glassTone?: "auto" | "light" | "dark";
  /** Anchor bottom navigation bar during View Transitions */
  persistViewTransition?: boolean;
  ariaLabel?: string;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneBottomTabBar({
  items,
  activeId,
  onChange,
  position = "sticky",
  variant = "bar",
  frost,
  glassTone = "auto",
  persistViewTransition = false,
  ariaLabel,
  locale,
  className = "",
}: ToneBottomTabBarProps) {
  const barId = React.useId();
  const contextLocale = useToneLocale();
  const isZh = (locale ?? contextLocale) === "zh";
  const resolvedAriaLabel = ariaLabel ?? (isZh ? "主导航" : "Main navigation");
  const motionMode = useToneMotionMode();
  const pillSpringTx = resolveToneTransition(TONE_SPRING_SNAPPY, motionMode);
  const insideGlass = React.useContext(ToneGlassSurfaceContext);
  const isFloating = variant === "floating";
  const hasCustomOptics = frost !== undefined || glassTone !== "auto";
  const floatingOptics = React.useMemo(
    () => (hasCustomOptics ? resolveToneGlassOptics(frost ?? 36) : null),
    [hasCustomOptics, frost]
  );
  const floatingOpticsStyle: React.CSSProperties | undefined = floatingOptics
    ? ({
        "--tone-glass-blur-local": `${floatingOptics.blurPx}px`,
        "--tone-glass-saturate-local": String(floatingOptics.saturate),
        "--tone-glass-tint-local": `${floatingOptics.tintPercent}%`,
        "--tone-glass-tint-dark-local": `${floatingOptics.darkTintPercent}%`,
        "--tone-glass-rim-local": String(floatingOptics.rimOpacity),
      } as React.CSSProperties)
    : undefined;
  const vtTabBarClass = persistViewTransition ? "tone-vt-persist-sidebar" : "";
  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  const selectTab = React.useCallback(
    (id: string) => {
      if (id !== activeId) triggerToneHaptic("selection");
      onChange(id);
    },
    [activeId, onChange]
  );

  const handleTabListKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const enabledIndices = items
      .map((item, idx) => (item.disabled ? -1 : idx))
      .filter((idx) => idx >= 0);
    if (enabledIndices.length === 0) return;

    const currentIdx = items.findIndex((item) => item.id === activeId);
    const currentPos = Math.max(0, enabledIndices.indexOf(currentIdx));
    let targetIdx: number | null = null;

    if (e.key === "ArrowRight") {
      targetIdx = enabledIndices[(currentPos + 1) % enabledIndices.length];
    } else if (e.key === "ArrowLeft") {
      targetIdx = enabledIndices[(currentPos - 1 + enabledIndices.length) % enabledIndices.length];
    } else if (e.key === "Home") {
      targetIdx = enabledIndices[0];
    } else if (e.key === "End") {
      targetIdx = enabledIndices[enabledIndices.length - 1];
    }

    if (targetIdx !== null) {
      e.preventDefault();
      selectTab(items[targetIdx].id);
      tabRefs.current[targetIdx]?.focus();
    }
  };

  const firstEnabledIdx = items.findIndex((item) => !item.disabled);
  const hasActiveTab = items.some((item) => item.id === activeId && !item.disabled);

  const positionClass =
    position === "fixed"
      ? "fixed inset-x-0 bottom-0 z-[var(--tone-z-dock)]"
      : position === "sticky"
        ? "sticky bottom-0 z-[var(--tone-z-dock)]"
        : "relative";

  if (isFloating) {
    return (
      <LayoutGroup id={barId}>
        <div
          data-tone-glass-skip=""
          className={[
            positionClass,
            vtTabBarClass,
            "pointer-events-none isolate flex w-full justify-center pt-1.5 pl-[max(12px,var(--tone-safe-left))] pr-[max(12px,var(--tone-safe-right))] pb-[max(10px,var(--tone-safe-bottom))]",
            className,
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {position !== "static" && !insideGlass && <ToneEdgeBlurLayer edge="bottom" />}
          <nav
            data-tone-glass-host=""
            data-tone-glass-tier="floating"
            data-tone-glass-preset="pill"
            data-tone-glass-surface="true"
            data-tone-glass-optics={hasCustomOptics ? "true" : undefined}
            data-tone-glass-tone={glassTone !== "auto" ? glassTone : undefined}
            data-tone-glass-skip=""
            aria-label={resolvedAriaLabel}
            style={{
              ...floatingOpticsStyle,
              minHeight: "var(--tone-mobile-tabbar-h)",
              color: "var(--tone-ink)",
            }}
            className="tone-glass-floating pointer-events-auto relative w-full max-w-[380px] overflow-visible rounded-[var(--tone-radius-lg)] border p-1.5"
          >
            <ToneGlassSurfaceContext.Provider value={true}>
              <div
                role="tablist"
                onKeyDown={handleTabListKeyDown}
                style={{
                  gridTemplateColumns: `repeat(${Math.max(1, items.length)}, minmax(0, 1fr))`,
                }}
                className="relative z-10 grid items-stretch gap-1"
              >
                {items.map((item, idx) => {
                  const active = item.id === activeId;
                  const isFocusable = active || (!hasActiveTab && idx === firstEnabledIdx);
                  return (
                    <button
                      key={item.id}
                      ref={(el) => {
                        tabRefs.current[idx] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      tabIndex={item.disabled ? -1 : isFocusable ? 0 : -1}
                      disabled={item.disabled}
                      data-tone-glass-item=""
                      onClick={() => selectTab(item.id)}
                      className="tone-focus tone-tap-highlight-none relative flex min-h-[44px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-[var(--tone-radius-md)] px-1 py-1 transition-colors disabled:cursor-not-allowed disabled:opacity-40"
                      style={{
                        color: active ? "var(--tone-ink)" : "var(--tone-ink-muted)",
                      }}
                    >
                      {active && (
                        <motion.span
                          layoutId={`${barId}-pill`}
                          transition={pillSpringTx}
                          className="tone-glass-pill-active pointer-events-none absolute inset-0 rounded-[var(--tone-radius-md)]"
                        />
                      )}
                      <span className="relative z-10 flex h-5 w-5 items-center justify-center">
                        {item.icon}
                        {item.badge === true && (
                          <span
                            className="absolute -top-0.5 -right-1 h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: "var(--tone-accent)" }}
                            aria-hidden="true"
                          />
                        )}
                        {typeof item.badge === "number" && item.badge > 0 && (
                          <span
                            style={{
                              backgroundColor: "var(--tone-primary)",
                              color: "var(--tone-ink-on-primary)",
                              fontSize: "var(--tone-text-xs)",
                            }}
                            className="tone-tabular absolute -top-1.5 -right-2.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1 leading-none font-semibold"
                          >
                            {item.badge > 99 ? "99+" : item.badge}
                          </span>
                        )}
                      </span>
                      <span
                        style={{ fontSize: "var(--tone-text-sm)" }}
                        className={`relative z-10 max-w-full truncate leading-tight ${
                          active ? "font-semibold" : "font-medium"
                        }`}
                      >
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </ToneGlassSurfaceContext.Provider>
          </nav>
        </div>
      </LayoutGroup>
    );
  }

  const barTabList = (
    <div
      role="tablist"
      onKeyDown={handleTabListKeyDown}
      style={{ gridTemplateColumns: `repeat(${Math.max(1, items.length)}, minmax(0, 1fr))` }}
      className="grid items-stretch gap-1"
    >
      {items.map((item, idx) => {
        const active = item.id === activeId;
        const isFocusable = active || (!hasActiveTab && idx === firstEnabledIdx);
        return (
          <button
            key={item.id}
            ref={(el) => {
              tabRefs.current[idx] = el;
            }}
            type="button"
            role="tab"
            aria-selected={active}
            tabIndex={item.disabled ? -1 : isFocusable ? 0 : -1}
            disabled={item.disabled}
            data-tone-glass-item=""
            onClick={() => selectTab(item.id)}
            className="tone-focus tone-tap-highlight-none relative flex min-h-[44px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-[var(--tone-radius-lg)] px-1 py-1 transition-colors disabled:cursor-not-allowed disabled:opacity-40"
            style={{
              color: active ? "var(--tone-ink)" : "var(--tone-ink-muted)",
            }}
          >
            {active && (
              <motion.span
                layoutId={`${barId}-pill`}
                transition={pillSpringTx}
                className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-selected)]"
              />
            )}
            <span className="relative z-10 flex h-5 w-5 items-center justify-center">
              {item.icon}
              {item.badge === true && (
                <span
                  className="absolute -top-0.5 -right-1 h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: "var(--tone-accent)" }}
                  aria-hidden="true"
                />
              )}
              {typeof item.badge === "number" && item.badge > 0 && (
                <span
                  style={{
                    backgroundColor: "var(--tone-primary)",
                    color: "var(--tone-ink-on-primary)",
                    fontSize: "var(--tone-text-xs)",
                  }}
                  className="tone-tabular absolute -top-1.5 -right-2.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1 leading-none font-semibold"
                >
                  {item.badge > 99 ? "99+" : item.badge}
                </span>
              )}
            </span>
            <span
              style={{ fontSize: "var(--tone-text-sm)" }}
              className={`relative z-10 max-w-full truncate leading-tight ${
                active ? "font-semibold" : "font-medium"
              }`}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );

  if (frost !== undefined || glassTone !== "auto") {
    return (
      <LayoutGroup id={barId}>
        <ToneGlass
          as="nav"
          preset="pill"
          variant="elevated"
          rounded="md"
          frost={frost}
          tone={glassTone}
          data-tone-glass-edge="bar"
          data-tone-glass-skip=""
          aria-label={resolvedAriaLabel}
          style={{
            minHeight: "var(--tone-mobile-tabbar-h)",
            color: "var(--tone-ink)",
            borderRadius: 0,
          }}
          className={[
            positionClass,
            vtTabBarClass,
            "w-full border-x-0 border-t border-b-0 pt-1.5 pl-[max(6px,var(--tone-safe-left))] pr-[max(6px,var(--tone-safe-right))] pb-[max(6px,var(--tone-safe-bottom))]",
            className,
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {barTabList}
        </ToneGlass>
      </LayoutGroup>
    );
  }

  return (
    <LayoutGroup id={barId}>
      <nav
        aria-label={resolvedAriaLabel}
        data-tone-surface={insideGlass ? "solid" : undefined}
        data-tone-glass-surface={!insideGlass ? "true" : undefined}
        data-tone-glass-edge="bar"
        data-tone-glass-skip=""
        style={{
          minHeight: "var(--tone-mobile-tabbar-h)",
          color: "var(--tone-ink)",
        }}
        className={[
          positionClass,
          vtTabBarClass,
          insideGlass ? "bg-[var(--tone-bg-surface)]" : "",
          "isolate w-full border-t border-[var(--tone-rail)] pt-1.5 pl-[max(6px,var(--tone-safe-left))] pr-[max(6px,var(--tone-safe-right))] pb-[max(6px,var(--tone-safe-bottom))]",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {!insideGlass && <ToneEdgeBlurLayer edge="bottom" />}
        <ToneGlassSurfaceContext.Provider value={true}>
          {barTabList}
        </ToneGlassSurfaceContext.Provider>
      </nav>
    </LayoutGroup>
  );
}

/* --- 5.3 ToneActionSheet --- */

export interface ToneActionSheetItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  destructive?: boolean;
  disabled?: boolean;
  onSelect: () => void;
}

export interface ToneActionSheetProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  actions: ReadonlyArray<ToneActionSheetItem>;
  cancelLabel?: string;
  /** Render inside the nearest `relative` ancestor instead of portaling to `document.body`. */
  contained?: boolean;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneActionSheet({
  open,
  onClose,
  title,
  description,
  actions,
  cancelLabel,
  contained = false,
  locale,
  className = "",
}: ToneActionSheetProps) {
  const contextLocale = useToneLocale();
  const isZh = (locale ?? contextLocale) === "zh";
  const resolvedCancel = cancelLabel ?? (isZh ? "取消" : "Cancel");

  return (
    <ToneSheet
      side="bottom"
      open={open}
      onClose={onClose}
      title={title}
      subtitle={description}
      contained={contained}
      className={className}
    >
      <div data-tone-glass-skip="" className="space-y-2.5">
        <div className="divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
          {actions.map((action) => (
            <button
              key={action.id}
              type="button"
              disabled={action.disabled}
              data-tone-glass-item=""
              onClick={() => {
                if (action.disabled) return;
                if (action.destructive) triggerToneHaptic("warning");
                onClose();
                action.onSelect();
              }}
              style={{
                fontSize: "var(--tone-text-base)",
                color: action.destructive ? "var(--tone-danger-ink)" : "var(--tone-ink)",
              }}
              className="tone-focus tone-tap-highlight-none flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 px-4 py-3 font-medium transition-colors hover:bg-[var(--tone-bg-hover)] active:bg-[var(--tone-bg-active)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {action.icon && <span className="shrink-0">{action.icon}</span>}
              <span className="truncate">{action.label}</span>
            </button>
          ))}
        </div>

        <ToneButton
          variant="outline"
          size="lg"
          onClick={onClose}
          className="tone-tap-highlight-none min-h-[46px] w-full justify-center font-semibold"
        >
          {resolvedCancel}
        </ToneButton>
      </div>
    </ToneSheet>
  );
}

/* --- 5.4 ToneSwipeRow --- */

type ToneSwipeRowListener = (openedRowId: string) => void;
const toneSwipeRowBus = new Set<ToneSwipeRowListener>();

function notifyToneSwipeRowOpen(openedRowId: string) {
  for (const listener of toneSwipeRowBus) {
    listener(openedRowId);
  }
}

export interface ToneSwipeAction {
  id: string;
  label: string;
  icon?: React.ReactNode;
  tone?: "neutral" | "accent" | "destructive";
  onClick: () => void;
}

export interface ToneSwipeRowProps {
  children: React.ReactNode;
  /** Trailing (right-side) actions revealed when swiping left. */
  actions?: ReadonlyArray<ToneSwipeAction>;
  /** Optional leading (left-side) actions revealed when swiping right (e.g. pin / mark read). */
  leadingActions?: ReadonlyArray<ToneSwipeAction>;
  actionWidth?: number;
  disabled?: boolean;
  className?: string;
}

export function ToneSwipeRow({
  children,
  actions = [],
  leadingActions = [],
  actionWidth = 72,
  disabled = false,
  className = "",
}: ToneSwipeRowProps) {
  const rowId = React.useId();
  const motionMode = useToneMotionMode();
  const swipeSpringTx = resolveToneTransition(TONE_SPRING_SNAPPY, motionMode);
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const rowRef = React.useRef<HTMLDivElement | null>(null);
  const thresholdHapticRef = React.useRef(false);
  const [openedSide, setOpenedSide] = React.useState<"left" | "right" | null>(null);
  const [isDragging, setIsDragging] = React.useState(false);
  const x = useMotionValue(0);
  const trailingOpacity = useTransform(x, [-12, -1], [1, 0]);
  const leadingOpacity = useTransform(x, [1, 12], [0, 1]);
  const rightWidth = Math.max(0, actions.length * actionWidth);
  const leftWidth = Math.max(0, leadingActions.length * actionWidth);
  const hasAnyActions = rightWidth > 0 || leftWidth > 0;
  const opened = openedSide !== null;

  const setRowOpenedSide = React.useCallback(
    (next: "left" | "right" | null) => {
      if (next === "right" && (disabled || rightWidth === 0)) return;
      if (next === "left" && (disabled || leftWidth === 0)) return;
      setOpenedSide(next);
      if (next !== null) notifyToneSwipeRowOpen(rowId);
    },
    [disabled, rightWidth, leftWidth, rowId]
  );

  React.useEffect(() => {
    const onSiblingOpen: ToneSwipeRowListener = (openedRowId) => {
      if (openedRowId !== rowId) setOpenedSide(null);
    };
    toneSwipeRowBus.add(onSiblingOpen);
    return () => {
      toneSwipeRowBus.delete(onSiblingOpen);
    };
  }, [rowId]);

  React.useEffect(() => {
    if (!opened) return;
    const handleOutsidePointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpenedSide(null);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenedSide(null);
      }
    };
    document.addEventListener("pointerdown", handleOutsidePointerDown);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", handleOutsidePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [opened]);

  const handleRowKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled || !hasAnyActions) return;
    const target = e.target as HTMLElement | null;
    if (
      target &&
      (target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT" ||
        target.isContentEditable)
    ) {
      return;
    }
    if (e.key === "ArrowLeft") {
      if (openedSide === "left") {
        e.preventDefault();
        setRowOpenedSide(null);
        rowRef.current?.focus();
      } else if (openedSide === null && rightWidth > 0) {
        e.preventDefault();
        setRowOpenedSide("right");
      }
    } else if (e.key === "ArrowRight") {
      if (openedSide === "right") {
        e.preventDefault();
        setRowOpenedSide(null);
        rowRef.current?.focus();
      } else if (openedSide === null && leftWidth > 0) {
        e.preventDefault();
        setRowOpenedSide("left");
      }
    } else if (e.key === "Escape" && opened) {
      e.preventDefault();
      setRowOpenedSide(null);
      rowRef.current?.focus();
    }
  };

  const actionColors: Record<NonNullable<ToneSwipeAction["tone"]>, { bg: string; fg: string }> = {
    neutral: { bg: "var(--tone-bg-muted)", fg: "var(--tone-ink)" },
    accent: { bg: "var(--tone-primary)", fg: "var(--tone-ink-on-primary)" },
    destructive: { bg: "var(--tone-danger-solid)", fg: "var(--tone-ink-on-danger)" },
  };

  const targetX = openedSide === "right" ? -rightWidth : openedSide === "left" ? leftWidth : 0;

  return (
    <div
      ref={containerRef}
      onKeyDown={handleRowKeyDown}
      className={`relative overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] ${className}`}
    >
      {/* Draggable Foreground Row (First in DOM so keyboard Tab flows cleanly into revealed actions) */}
      <motion.div
        ref={rowRef}
        tabIndex={disabled || !hasAnyActions ? undefined : 0}
        aria-expanded={hasAnyActions ? opened : undefined}
        drag={disabled || !hasAnyActions ? false : "x"}
        dragDirectionLock
        dragConstraints={{ left: -rightWidth, right: leftWidth }}
        dragElastic={0.1}
        style={{ x, backgroundColor: "var(--tone-bg-surface)" }}
        animate={{ x: targetX }}
        transition={swipeSpringTx}
        onDragStart={() => {
          thresholdHapticRef.current = false;
          setIsDragging(true);
        }}
        onDrag={(_, info) => {
          if (!hasAnyActions) return;
          const crossed =
            openedSide === null
              ? (rightWidth > 0 && info.offset.x <= -rightWidth * 0.42) ||
                (leftWidth > 0 && info.offset.x >= leftWidth * 0.42)
              : openedSide === "right"
                ? info.offset.x >= rightWidth * 0.25
                : info.offset.x <= -leftWidth * 0.25;
          if (crossed && !thresholdHapticRef.current) {
            thresholdHapticRef.current = true;
            triggerToneHaptic("impact-medium");
          } else if (!crossed && thresholdHapticRef.current) {
            thresholdHapticRef.current = false;
          }
        }}
        onDragEnd={(_, info) => {
          setIsDragging(false);
          const projected = info.offset.x + info.velocity.x * 0.12;
          if (openedSide === null) {
            if (rightWidth > 0 && (projected < -rightWidth * 0.42 || info.velocity.x < -280)) {
              if (!thresholdHapticRef.current) triggerToneHaptic("impact-medium");
              setRowOpenedSide("right");
            } else if (leftWidth > 0 && (projected > leftWidth * 0.42 || info.velocity.x > 280)) {
              if (!thresholdHapticRef.current) triggerToneHaptic("impact-medium");
              setRowOpenedSide("left");
            } else {
              setRowOpenedSide(null);
            }
          } else if (openedSide === "right") {
            if (projected > rightWidth * 0.25 || info.velocity.x > 240) {
              if (!thresholdHapticRef.current) triggerToneHaptic("impact-medium");
              setRowOpenedSide(
                leftWidth > 0 && -rightWidth + projected > leftWidth * 0.42 ? "left" : null
              );
            } else {
              setRowOpenedSide("right");
            }
          } else {
            if (projected < -leftWidth * 0.25 || info.velocity.x < -240) {
              if (!thresholdHapticRef.current) triggerToneHaptic("impact-medium");
              setRowOpenedSide(
                rightWidth > 0 && leftWidth + projected < -rightWidth * 0.42 ? "right" : null
              );
            } else {
              setRowOpenedSide("left");
            }
          }
          thresholdHapticRef.current = false;
        }}
        onClick={() => {
          if (opened) setRowOpenedSide(null);
        }}
        className={`tone-focus tone-tap-highlight-none relative z-10 w-full touch-pan-y ${
          isDragging ? "select-none" : ""
        }`}
      >
        {children}
      </motion.div>

      {/* Revealed Leading (Left) Actions */}
      {leftWidth > 0 && (
        <motion.div
          aria-hidden={openedSide !== "left"}
          style={{ width: leftWidth, opacity: openedSide === "left" ? 1 : leadingOpacity }}
          className={`absolute inset-y-px left-px z-0 flex items-stretch overflow-hidden rounded-l-[calc(var(--tone-radius-xl)-1px)] ${
            openedSide === "left" ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          {leadingActions.map((action) => {
            const tone = actionColors[action.tone ?? "accent"];
            return (
              <button
                key={action.id}
                type="button"
                tabIndex={openedSide === "left" ? 0 : -1}
                onClick={() => {
                  setRowOpenedSide(null);
                  action.onClick();
                }}
                style={{
                  width: actionWidth,
                  backgroundColor: tone.bg,
                  color: tone.fg,
                  fontSize: "var(--tone-text-sm)",
                }}
                className="tone-focus tone-tap-highlight-none flex min-h-[44px] shrink-0 cursor-pointer flex-col items-center justify-center gap-1 px-2 font-medium transition-opacity hover:opacity-90"
              >
                {action.icon && <span className="shrink-0">{action.icon}</span>}
                <span className="truncate">{action.label}</span>
              </button>
            );
          })}
        </motion.div>
      )}

      {/* Revealed Trailing (Right) Actions */}
      {rightWidth > 0 && (
        <motion.div
          aria-hidden={openedSide !== "right"}
          style={{ width: rightWidth, opacity: openedSide === "right" ? 1 : trailingOpacity }}
          className={`absolute inset-y-px right-px z-0 flex items-stretch overflow-hidden rounded-r-[calc(var(--tone-radius-xl)-1px)] ${
            openedSide === "right" ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          {actions.map((action) => {
            const tone = actionColors[action.tone ?? "neutral"];
            return (
              <button
                key={action.id}
                type="button"
                tabIndex={openedSide === "right" ? 0 : -1}
                onClick={() => {
                  setRowOpenedSide(null);
                  action.onClick();
                }}
                style={{
                  width: actionWidth,
                  backgroundColor: tone.bg,
                  color: tone.fg,
                  fontSize: "var(--tone-text-sm)",
                }}
                className="tone-focus tone-tap-highlight-none flex min-h-[44px] shrink-0 cursor-pointer flex-col items-center justify-center gap-1 px-2 font-medium transition-opacity hover:opacity-90"
              >
                {action.icon && <span className="shrink-0">{action.icon}</span>}
                <span className="truncate">{action.label}</span>
              </button>
            );
          })}
        </motion.div>
      )}
    </div>
  );
}

/* --- 5.5 TonePullRefresh --- */

const PULL_REFRESH_DEADZONE = 6;

export interface TonePullRefreshProps {
  onRefresh: () => Promise<void> | void;
  threshold?: number;
  maxPull?: number;
  disabled?: boolean;
  /** Also respond to desktop mouse drag (default `false` so mouse text selection is never hijacked) */
  allowMouse?: boolean;
  pullingLabel?: string;
  releaseLabel?: string;
  refreshingLabel?: string;
  locale?: "zh" | "en";
  className?: string;
  children: React.ReactNode;
}

export function TonePullRefresh({
  onRefresh,
  threshold = 64,
  maxPull = 104,
  disabled = false,
  allowMouse = false,
  pullingLabel,
  releaseLabel,
  refreshingLabel,
  locale,
  className = "",
  children,
}: TonePullRefreshProps) {
  const contextLocale = useToneLocale();
  const isZh = (locale ?? contextLocale) === "zh";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const pullSpringTx = resolveToneTransition(TONE_SPRING_GENTLE, motionMode);
  const scrollRef = React.useRef<HTMLDivElement | null>(null);
  const startYRef = React.useRef<number | null>(null);
  const activePointerRef = React.useRef<number | null>(null);
  const capturedRef = React.useRef(false);
  const draggingRef = React.useRef(false);
  const thresholdHapticRef = React.useRef(false);
  const pullYRef = React.useRef(0);
  const onRefreshRef = React.useRef(onRefresh);
  onRefreshRef.current = onRefresh;

  const [pullY, setPullY] = React.useState(0);
  const [dragging, setDragging] = React.useState(false);
  const [refreshing, setRefreshing] = React.useState(false);

  const labelPull = pullingLabel ?? (isZh ? "下拉刷新" : "Pull to refresh");
  const labelRelease = releaseLabel ?? (isZh ? "松手刷新" : "Release to refresh");
  const labelLoading = refreshingLabel ?? (isZh ? "刷新中" : "Refreshing");

  const releaseCapture = React.useCallback((pointerId: number | null) => {
    if (!capturedRef.current || pointerId === null) return;
    capturedRef.current = false;
    try {
      const el = scrollRef.current;
      if (el && el.hasPointerCapture?.(pointerId)) {
        el.releasePointerCapture(pointerId);
      }
    } catch {
      // Ignore synthetic or detached pointer capture errors
    }
  }, []);

  const resetTracking = React.useCallback(() => {
    releaseCapture(activePointerRef.current);
    startYRef.current = null;
    activePointerRef.current = null;
    draggingRef.current = false;
    thresholdHapticRef.current = false;
    setDragging(false);
  }, [releaseCapture]);

  const finishPull = React.useCallback(
    async (pointerId: number) => {
      if (activePointerRef.current !== pointerId) return;
      const wasDragging = draggingRef.current;
      const reached = wasDragging && pullYRef.current >= threshold;
      const alreadyHapticed = thresholdHapticRef.current;
      resetTracking();

      if (!reached) {
        pullYRef.current = 0;
        setPullY(0);
        return;
      }

      if (!alreadyHapticed) triggerToneHaptic("impact-light");
      setRefreshing(true);
      pullYRef.current = 48;
      setPullY(48);
      try {
        await onRefreshRef.current();
      } finally {
        setRefreshing(false);
        pullYRef.current = 0;
        setPullY(0);
      }
    },
    [resetTracking, threshold]
  );

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const handleWindowEnd = (e: PointerEvent) => {
      if (activePointerRef.current === e.pointerId) {
        void finishPull(e.pointerId);
      }
    };
    const handleWindowBlur = () => {
      if (activePointerRef.current !== null) {
        void finishPull(activePointerRef.current);
      }
    };
    window.addEventListener("pointerup", handleWindowEnd);
    window.addEventListener("pointercancel", handleWindowEnd);
    window.addEventListener("blur", handleWindowBlur);
    return () => {
      window.removeEventListener("pointerup", handleWindowEnd);
      window.removeEventListener("pointercancel", handleWindowEnd);
      window.removeEventListener("blur", handleWindowBlur);
    };
  }, [finishPull]);

  const startPull = (clientY: number, pointerId: number) => {
    if (disabled || refreshing) return;
    const scroller = scrollRef.current;
    if (scroller && scroller.scrollTop > 0) return;
    startYRef.current = clientY;
    activePointerRef.current = pointerId;
    capturedRef.current = false;
  };

  const movePull = (clientY: number, pointerId: number) => {
    if (activePointerRef.current !== pointerId || startYRef.current === null) return;
    const scroller = scrollRef.current;
    if (scroller && scroller.scrollTop > 0 && !draggingRef.current) {
      resetTracking();
      return;
    }

    const rawDelta = clientY - startYRef.current;
    if (rawDelta <= PULL_REFRESH_DEADZONE) {
      if (draggingRef.current) {
        pullYRef.current = 0;
        setPullY(0);
      }
      return;
    }

    if (!draggingRef.current) {
      draggingRef.current = true;
      setDragging(true);
      try {
        scroller?.setPointerCapture(pointerId);
        capturedRef.current = true;
      } catch {
        // Fallback to window pointerup/pointercancel listeners
      }
    }

    const effectiveDelta = rawDelta - PULL_REFRESH_DEADZONE;
    const damped = maxPull * (1 - Math.exp(-effectiveDelta / (maxPull * 1.35)));
    if (damped >= threshold && !thresholdHapticRef.current) {
      thresholdHapticRef.current = true;
      triggerToneHaptic("impact-light");
    } else if (damped < threshold && thresholdHapticRef.current) {
      thresholdHapticRef.current = false;
    }
    pullYRef.current = damped;
    setPullY(damped);
  };

  const progress = Math.min(1, pullY / threshold);
  const statusText = refreshing ? labelLoading : pullY >= threshold ? labelRelease : labelPull;
  const preventSelection = dragging && pullY > PULL_REFRESH_DEADZONE;

  return (
    <div
      ref={scrollRef}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        if (!allowMouse && e.pointerType !== "touch" && e.pointerType !== "pen") return;
        startPull(e.clientY, e.pointerId);
      }}
      onPointerMove={(e) => movePull(e.clientY, e.pointerId)}
      onPointerUp={(e) => {
        void finishPull(e.pointerId);
      }}
      onPointerCancel={(e) => {
        void finishPull(e.pointerId);
      }}
      className={`tone-overscroll-contain tone-scrollbar relative overflow-y-auto ${
        preventSelection ? "select-none" : ""
      } ${className}`}
    >
      {/* Pull Indicator (GPU-composited translateY; zero layout reflow during drag) */}
      <motion.div
        aria-live="polite"
        animate={{ y: pullY - 48 }}
        transition={dragging ? { duration: 0 } : pullSpringTx}
        className="pointer-events-none absolute inset-x-0 top-0 z-10 flex h-12 w-full items-center justify-center"
      >
        <div
          style={{
            opacity: refreshing ? 1 : Math.min(1, progress * 1.25),
            fontSize: "var(--tone-text-sm)",
          }}
          className="inline-flex items-center gap-2 text-[var(--tone-ink-muted)]"
        >
          {refreshing ? (
            <Loader2
              size={14}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              className="tone-spinner text-[var(--tone-ink)]"
            />
          ) : (
            <RefreshCw
              size={14}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              style={{
                transform: reduced ? undefined : `rotate(${Math.round(progress * 180)}deg)`,
                transition:
                  dragging || reduced
                    ? "none"
                    : "transform var(--tone-dur-control) var(--tone-ease-out)",
              }}
              className="text-[var(--tone-ink-secondary)]"
            />
          )}
          <span className="font-medium">{statusText}</span>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: pullY }}
        transition={dragging ? { duration: 0 } : pullSpringTx}
        className="min-w-0"
      >
        {children}
      </motion.div>
    </div>
  );
}

/* --- 5.6 ToneDesktopTitlebar --- */

const DESKTOP_DRAG_REGION_STYLE = {
  WebkitAppRegion: "drag",
} as React.CSSProperties;

const DESKTOP_NO_DRAG_STYLE = {
  WebkitAppRegion: "no-drag",
} as React.CSSProperties;

export interface ToneDesktopTitlebarProps {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  left?: React.ReactNode;
  searchPlaceholder?: string;
  searchShortcut?: string;
  onSearchClick?: () => void;
  right?: React.ReactNode;
  platform?: "macos" | "windows" | "none";
  /** On macOS, reserve a clean native spacer (true, default) for Electron/Tauri traffic lights instead of painting simulated dots (false). */
  nativeTrafficLights?: boolean;
  onMinimize?: () => void;
  onMaximize?: () => void;
  onClose?: () => void;
  focused?: boolean;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneDesktopTitlebar({
  title,
  subtitle,
  left,
  searchPlaceholder,
  searchShortcut = "⌘K",
  onSearchClick,
  right,
  platform = "macos",
  nativeTrafficLights = true,
  onMinimize,
  onMaximize,
  onClose,
  focused = true,
  locale,
  className = "",
}: ToneDesktopTitlebarProps) {
  const contextLocale = useToneLocale();
  const isZh = (locale ?? contextLocale) === "zh";
  const insideGlass = React.useContext(ToneGlassSurfaceContext);

  return (
    <div
      data-window-focused={focused ? "true" : "false"}
      data-tauri-drag-region=""
      data-tone-surface={insideGlass ? "solid" : undefined}
      data-tone-glass-surface={!insideGlass ? "true" : undefined}
      style={{
        height: "var(--tone-titlebar-h)",
        color: "var(--tone-ink)",
        ...DESKTOP_DRAG_REGION_STYLE,
      }}
      className={[
        "tone-chrome-glass-bar flex w-full select-none items-center justify-between gap-3 border-b px-3",
        focused ? "opacity-100" : "opacity-75",
        className,
      ].join(" ")}
    >
      <ToneGlassSurfaceContext.Provider value={true}>
        {/* Left: Traffic Lights Spacer (or Simulated Dots) + Optional Nav + Title */}
        <div className="flex min-w-0 items-center gap-2">
          {platform === "macos" &&
            (nativeTrafficLights ? (
              <div
                style={{ width: "var(--tone-traffic-lights-w)", ...DESKTOP_NO_DRAG_STYLE }}
                className="h-full shrink-0"
                data-native-traffic-lights="true"
                aria-hidden="true"
              />
            ) : (
              <div
                style={{ width: "var(--tone-traffic-lights-w)", ...DESKTOP_NO_DRAG_STYLE }}
                className="flex shrink-0 items-center gap-2 pl-1"
                data-simulated-traffic-lights="true"
                aria-hidden="true"
              >
                <span
                  className="h-3 w-3 rounded-full border border-[var(--tone-border)]"
                  style={{
                    backgroundColor: focused ? "var(--tone-danger)" : "var(--tone-bg-muted)",
                  }}
                />
                <span
                  className="h-3 w-3 rounded-full border border-[var(--tone-border)]"
                  style={{
                    backgroundColor: focused ? "var(--tone-warning)" : "var(--tone-bg-muted)",
                  }}
                />
                <span
                  className="h-3 w-3 rounded-full border border-[var(--tone-border)]"
                  style={{
                    backgroundColor: focused ? "var(--tone-success)" : "var(--tone-bg-muted)",
                  }}
                />
              </div>
            ))}
          {left && (
            <div style={DESKTOP_NO_DRAG_STYLE} className="flex shrink-0 items-center gap-1">
              {left}
            </div>
          )}
          {title && (
            <div className="flex min-w-0 items-baseline gap-2">
              <span
                style={{ fontSize: "var(--tone-text-sm)" }}
                className="truncate font-semibold text-[var(--tone-ink)]"
              >
                {title}
              </span>
              {subtitle && (
                <span
                  style={{ fontSize: "var(--tone-text-sm)" }}
                  className="hidden truncate text-[var(--tone-ink-faint)] sm:inline"
                >
                  {subtitle}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Center: Command Search Trigger */}
        {searchPlaceholder && (
          <button
            type="button"
            onClick={onSearchClick}
            style={{ fontSize: "var(--tone-text-sm)", ...DESKTOP_NO_DRAG_STYLE }}
            className="tone-focus tone-pressable flex h-[26px] w-full max-w-[300px] min-w-[120px] flex-1 cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3 text-[var(--tone-ink-muted)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
          >
            <span className="inline-flex min-w-0 items-center gap-1.5">
              <Search
                size={12}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                className="shrink-0 text-[var(--tone-ink-faint)]"
              />
              <span className="truncate">{searchPlaceholder}</span>
            </span>
            {searchShortcut && (
              <ToneKbd className="hidden sm:inline-flex">{searchShortcut}</ToneKbd>
            )}
          </button>
        )}

        {/* Right: Tools + Optional Windows Controls */}
        <div style={DESKTOP_NO_DRAG_STYLE} className="flex shrink-0 items-center gap-1.5">
          {right}
          {platform === "windows" && (
            <div className="ml-1 flex items-center border-l border-[var(--tone-border-subtle)] pl-1.5 text-[var(--tone-ink-muted)]">
              <button
                type="button"
                onClick={onMinimize}
                aria-label={isZh ? "最小化" : "Minimize"}
                className="tone-focus flex h-6 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <Minus size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
              <button
                type="button"
                onClick={onMaximize}
                aria-label={isZh ? "最大化" : "Maximize"}
                className="tone-focus flex h-6 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <Square size={10} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label={isZh ? "关闭" : "Close"}
                className="tone-focus flex h-6 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] transition-colors hover:bg-[var(--tone-danger-solid)] hover:text-[var(--tone-ink-on-danger)]"
              >
                <X size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
            </div>
          )}
        </div>
      </ToneGlassSurfaceContext.Provider>
    </div>
  );
}

/* --- 5.7 ToneFloatingDock (Floating Overlay Glass Capsule Dock) --- */

export interface ToneFloatingDockItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: number | boolean;
  disabled?: boolean;
}

export interface ToneFloatingDockProps {
  items: ReadonlyArray<ToneFloatingDockItem>;
  activeId: string;
  onChange: (id: string) => void;
  searchable?: boolean;
  searchValue?: string;
  onSearchChange?: (val: string) => void;
  searchPlaceholder?: string;
  variant?: "regular" | "clear";
  frost?: number;
  glassTone?: "auto" | "light" | "dark";
  showLabels?: boolean;
  trailingAction?: React.ReactNode;
  ariaLabel?: string;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneFloatingDock({
  items,
  activeId,
  onChange,
  searchable = false,
  searchValue,
  onSearchChange,
  searchPlaceholder,
  variant = "regular",
  frost,
  glassTone = "auto",
  showLabels = true,
  trailingAction,
  ariaLabel,
  locale,
  className = "",
}: ToneFloatingDockProps) {
  const hasCustomOptics = frost !== undefined || variant === "clear" || glassTone !== "auto";
  const resolvedDockFrost = frost ?? (variant === "clear" ? 16 : 36);
  const dockOptics = React.useMemo(
    () => (hasCustomOptics ? resolveToneGlassOptics(resolvedDockFrost) : null),
    [hasCustomOptics, resolvedDockFrost]
  );
  const dockOpticsStyle: React.CSSProperties | undefined = dockOptics
    ? ({
        "--tone-glass-blur-local": `${dockOptics.blurPx}px`,
        "--tone-glass-saturate-local": String(dockOptics.saturate),
        "--tone-glass-tint-local": `${dockOptics.tintPercent}%`,
        "--tone-glass-tint-dark-local": `${dockOptics.darkTintPercent}%`,
        "--tone-glass-rim-local": String(dockOptics.rimOpacity),
      } as React.CSSProperties)
    : undefined;

  const dockId = React.useId();
  const contextLocale = useToneLocale();
  const isZh = (locale ?? contextLocale) === "zh";
  const resolvedSearchPlaceholder = searchPlaceholder ?? (isZh ? "搜索..." : "Search...");
  const resolvedAriaLabel = ariaLabel ?? (isZh ? "悬浮导航栏" : "Floating navigation dock");
  const resolvedCloseSearchLabel = isZh ? "关闭搜索" : "Close search";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const dockSpringTx = resolveToneTransition(TONE_SPRING_SNAPPY, motionMode);
  const dockTactileTx = resolveToneTransition(TONE_SPRING_TACTILE, motionMode);
  const dockFadeTx = resolveToneTransition(TONE_EXIT_TRANSITION, motionMode);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [internalQuery, setInternalQuery] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  const query = searchValue ?? internalQuery;
  const setQuery = (next: string) => {
    if (searchValue === undefined) setInternalQuery(next);
    onSearchChange?.(next);
  };

  React.useEffect(() => {
    if (searchOpen) {
      const id = window.requestAnimationFrame(() => inputRef.current?.focus());
      return () => window.cancelAnimationFrame(id);
    }
  }, [searchOpen]);

  const selectItem = React.useCallback(
    (id: string) => {
      if (id !== activeId) triggerToneHaptic("selection");
      onChange(id);
    },
    [activeId, onChange]
  );

  const handleTabListKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const enabledIndices = items
      .map((item, idx) => (item.disabled ? -1 : idx))
      .filter((idx) => idx >= 0);
    if (enabledIndices.length === 0) return;

    const currentIdx = items.findIndex((item) => item.id === activeId);
    const currentPos = Math.max(0, enabledIndices.indexOf(currentIdx));
    let targetIdx: number | null = null;

    if (e.key === "ArrowRight") {
      targetIdx = enabledIndices[(currentPos + 1) % enabledIndices.length];
    } else if (e.key === "ArrowLeft") {
      targetIdx = enabledIndices[(currentPos - 1 + enabledIndices.length) % enabledIndices.length];
    } else if (e.key === "Home") {
      targetIdx = enabledIndices[0];
    } else if (e.key === "End") {
      targetIdx = enabledIndices[enabledIndices.length - 1];
    }

    if (targetIdx !== null) {
      e.preventDefault();
      selectItem(items[targetIdx].id);
      tabRefs.current[targetIdx]?.focus();
    }
  };

  const firstEnabledIdx = items.findIndex((item) => !item.disabled);
  const hasActiveTab = items.some((item) => item.id === activeId && !item.disabled);

  const dockContent = (
    <LayoutGroup id={dockId}>
      <div
        data-tone-glass-skip=""
        className={`relative z-[var(--tone-z-dock)] inline-flex max-w-full flex-wrap items-center gap-2 ${className}`}
      >
        <nav
          data-tone-glass-host=""
          data-tone-glass-tier="floating"
          data-tone-glass-preset={variant === "clear" ? "clear" : "pill"}
          data-tone-glass-surface="true"
          data-tone-glass-optics={hasCustomOptics ? "true" : undefined}
          data-tone-glass-tone={glassTone !== "auto" ? glassTone : undefined}
          data-tone-glass-skip=""
          style={dockOpticsStyle}
          aria-label={resolvedAriaLabel}
          className="tone-glass-floating relative inline-flex max-w-full items-center gap-1 overflow-visible rounded-[var(--tone-radius-lg)] border p-1.5"
        >
          <ToneGlassSurfaceContext.Provider value={true}>
            <div
              role="tablist"
              onKeyDown={handleTabListKeyDown}
              className="relative z-10 flex items-center gap-0.5"
            >
              {items.map((item, idx) => {
                const active = item.id === activeId;
                const isFocusable = active || (!hasActiveTab && idx === firstEnabledIdx);
                const tabButton = (
                  <button
                    key={showLabels ? item.id : undefined}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={!showLabels ? item.label : undefined}
                    tabIndex={item.disabled ? -1 : isFocusable ? 0 : -1}
                    disabled={item.disabled}
                    data-tone-glass-item=""
                    onClick={() => selectItem(item.id)}
                    className="tone-focus tone-tap-highlight-none relative inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-[var(--tone-radius-md)] px-3 py-1.5 transition-colors disabled:cursor-not-allowed disabled:opacity-40"
                    style={{
                      color: active ? "var(--tone-ink)" : "var(--tone-ink-muted)",
                      fontSize: "var(--tone-text-sm)",
                    }}
                  >
                    {active && (
                      <motion.span
                        layoutId={`${dockId}-lens`}
                        transition={dockSpringTx}
                        className="tone-glass-pill-active pointer-events-none absolute inset-0 rounded-[var(--tone-radius-md)]"
                      />
                    )}
                    <span className="relative z-10 flex shrink-0 items-center justify-center">
                      {item.icon}
                      {item.badge === true && (
                        <span
                          className="absolute -top-0.5 -right-1 h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: "var(--tone-accent)" }}
                          aria-hidden="true"
                        />
                      )}
                      {typeof item.badge === "number" && item.badge > 0 && (
                        <span
                          style={{
                            backgroundColor: "var(--tone-primary)",
                            color: "var(--tone-ink-on-primary)",
                            fontSize: "var(--tone-text-xs)",
                          }}
                          className="tone-tabular absolute -top-1.5 -right-2 flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1 leading-none font-semibold"
                        >
                          {item.badge > 99 ? "99+" : item.badge}
                        </span>
                      )}
                    </span>
                    {showLabels && (
                      <span
                        className={`relative z-10 whitespace-nowrap ${active ? "font-semibold" : "font-medium"}`}
                      >
                        {item.label}
                      </span>
                    )}
                  </button>
                );

                if (!showLabels) {
                  return (
                    <ToneTooltip key={item.id} content={item.label} side="top">
                      {tabButton}
                    </ToneTooltip>
                  );
                }
                return tabButton;
              })}
            </div>
          </ToneGlassSurfaceContext.Provider>
        </nav>

        {/* Separate Morphing Search Capsule (iOS 26 Detached Liquid Pill Pattern) */}
        {searchable && (
          <motion.div layout={!reduced} transition={dockTactileTx} className="inline-flex">
            <div
              data-tone-glass-host=""
              data-tone-glass-tier="floating"
              data-tone-glass-preset={variant === "clear" ? "clear" : "pill"}
              data-tone-glass-surface="true"
              data-tone-glass-optics={hasCustomOptics ? "true" : undefined}
              data-tone-glass-tone={glassTone !== "auto" ? glassTone : undefined}
              data-tone-glass-skip=""
              style={dockOpticsStyle}
              className="tone-glass-floating relative inline-flex min-h-[56px] items-center overflow-visible rounded-[var(--tone-radius-lg)] border p-1.5"
            >
              <ToneGlassSurfaceContext.Provider value={true}>
                <div className="relative z-10 flex items-center">
                  <AnimatePresence mode="popLayout" initial={false}>
                    {searchOpen ? (
                      <motion.div
                        key="dock-search-open"
                        initial={reduced ? { opacity: 0 } : { opacity: 0, width: 38 }}
                        animate={reduced ? { opacity: 1 } : { opacity: 1, width: 196 }}
                        exit={reduced ? { opacity: 0 } : { opacity: 0, width: 38 }}
                        transition={dockSpringTx}
                        className="flex items-center gap-1.5 overflow-hidden px-2"
                      >
                        <Search
                          size={14}
                          strokeWidth={TONE_ICON_STROKE}
                          absoluteStrokeWidth
                          className="shrink-0 text-[var(--tone-ink-muted)]"
                        />
                        <input
                          ref={inputRef}
                          type="text"
                          value={query}
                          onChange={(e) => setQuery(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.nativeEvent.isComposing || e.keyCode === 229) return;
                            if (e.key === "Escape") {
                              setQuery("");
                              setSearchOpen(false);
                            }
                          }}
                          placeholder={resolvedSearchPlaceholder}
                          className="w-full min-w-0 bg-transparent text-[16px] text-[var(--tone-ink)] outline-none placeholder:text-[var(--tone-ink-faint)] sm:text-[length:var(--tone-text-caption)]"
                        />
                        <button
                          type="button"
                          data-tone-glass-item=""
                          aria-label={resolvedCloseSearchLabel}
                          onClick={() => {
                            setQuery("");
                            setSearchOpen(false);
                          }}
                          className="tone-focus tone-pressable tone-press-icon -mr-1.5 inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                        >
                          <X size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                        </button>
                      </motion.div>
                    ) : (
                      <motion.button
                        key="dock-search-btn"
                        type="button"
                        data-tone-glass-item=""
                        aria-label={resolvedSearchPlaceholder}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={dockFadeTx}
                        onClick={() => setSearchOpen(true)}
                        className="tone-focus tone-pressable tone-press-icon inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
                      >
                        <Search size={16} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                      </motion.button>
                    )}
                  </AnimatePresence>
                </div>
              </ToneGlassSurfaceContext.Provider>
            </div>
          </motion.div>
        )}

        {trailingAction}
      </div>
    </LayoutGroup>
  );

  return !showLabels ? <ToneTooltipProvider>{dockContent}</ToneTooltipProvider> : dockContent;
}
