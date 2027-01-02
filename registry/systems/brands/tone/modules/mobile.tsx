"use client";
import { ChevronLeft, Minus, RefreshCw, Search, Square, X } from "lucide-react";
import {
  animate,
  AnimatePresence,
  LayoutGroup,
  motion,
  useMotionValue,
  useTransform,
} from "motion/react";
import * as React from "react";
import { toneCn } from "./cn";
import { resolveToneLocaleDirection, type ToneLocale } from "./format";
import { TONE_ICON_STROKE } from "./icons";
import {
  resolveToneTransition,
  TONE_EXIT_TRANSITION,
  TONE_SPRING_GENTLE,
  TONE_SPRING_SNAPPY,
} from "./motion-tokens";
import {
  isImeComposing,
  ToneGlassSurfaceProvider,
  triggerToneHaptic,
  useToneGlassContext,
  useToneLocale,
  useToneMotionMode,
  useTonePillScrub,
} from "./runtime";
import { ToneKbd } from "./ui/kbd";
import { ToneSheet } from "./ui/sheet";
import { ToneSpinner } from "./ui/spinner";
import { ToneTooltip, ToneTooltipProvider } from "./ui/tooltip";

/* ==========================================================================
 * 5. Mobile, Desktop & Overlay Glass Shell Suite (v1.0)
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
  /** Makes the header title interactive (e.g. room/workspace switcher) */
  onTitleClick?: () => void;
  backLabel?: string;
  align?: "center" | "left";
  sticky?: boolean;
  bordered?: boolean;
  safeTop?: boolean;
  /** Anchor this header during View Transitions via `.tone-vt-persist-header` */
  persistViewTransition?: boolean;
  locale?: ToneLocale;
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
  sticky = true,
  bordered = true,
  safeTop = false,
  persistViewTransition = false,
  locale,
  className = "",
}: ToneMobileHeaderProps) {
  const contextLocale = useToneLocale();
  const isZh = (locale ?? contextLocale) === "zh" || (locale ?? contextLocale) === "zh-tw";
  const resolvedBackLabel = backLabel ?? (isZh ? "返回" : "Back");
  const { insideGlass } = useToneGlassContext();
  const vtHeaderClass = persistViewTransition ? "tone-vt-persist-header" : "";

  const leftNode =
    left ??
    (onBack ? (
      <button
        type="button"
        onClick={onBack}
        aria-label={resolvedBackLabel}
        className="group tone-focus tone-tap-highlight-none tone-pressable tone-press-icon inline-flex h-11 min-w-[44px] cursor-pointer items-center justify-start gap-0.5 rounded-[var(--tone-radius-md)] px-1 text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
      >
        <ChevronLeft
          size={18}
          strokeWidth={TONE_ICON_STROKE}
          absoluteStrokeWidth
          className="tone-rtl-flip transition-[translate] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-spring-snappy)] group-hover:-translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 rtl:group-hover:translate-x-0.5"
        />
      </button>
    ) : null);

  const effectiveAlign = align ?? (leftNode ? "center" : "left");

  const renderTitleBlock = (centered: boolean) => {
    const body = (
      <>
        <div
          style={{ fontSize: "var(--tone-text-base)" }}
          className="truncate font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]"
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
            centered ? "mx-auto items-center text-center" : "items-start text-start",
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

  return (
    <header
      data-tone-surface={insideGlass ? "solid" : undefined}
      data-tone-glass-surface={!insideGlass ? "true" : undefined}
      data-tone-glass-edge="bar"
      style={{
        minHeight: "var(--tone-mobile-header-h)",
        color: "var(--tone-ink)",
      }}
      className={toneCn(
        "isolate z-[var(--tone-z-header)] flex w-full items-center gap-2 pl-[max(12px,var(--tone-safe-left))] pr-[max(12px,var(--tone-safe-right))]",
        insideGlass ? "bg-[var(--tone-bg-surface)]" : "tone-glass-bar",
        sticky ? "sticky top-0" : "relative",
        bordered && "border-b border-[var(--tone-rail)]",
        safeTop && "tone-pt-safe",
        vtHeaderClass,
        className
      )}
    >
      {!insideGlass && <ToneEdgeBlurLayer edge="top" />}
      <ToneGlassSurfaceProvider tier="bar">{headerContent}</ToneGlassSurfaceProvider>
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
  /** Bar framing: `"floating"` capsule (alias `"default"`) or edge-to-edge `"docked"` bar. */
  variant?: "default" | "floating" | "docked";
  position?: "fixed" | "sticky" | "static";
  /** Anchor bottom navigation bar during View Transitions */
  persistViewTransition?: boolean;
  ariaLabel?: string;
  locale?: ToneLocale;
  className?: string;
}

export function ToneBottomTabBar({
  items,
  activeId,
  onChange,
  variant = "floating",
  position = "sticky",
  persistViewTransition = false,
  ariaLabel,
  locale,
  className = "",
}: ToneBottomTabBarProps) {
  const isDocked = variant === "docked";
  const barId = React.useId();
  const contextLocale = useToneLocale();
  const isZh = (locale ?? contextLocale) === "zh" || (locale ?? contextLocale) === "zh-tw";
  const resolvedAriaLabel = ariaLabel ?? (isZh ? "主导航" : "Main navigation");
  const motionMode = useToneMotionMode();
  const pillSpringTx = resolveToneTransition(TONE_SPRING_SNAPPY, motionMode);
  const { insideGlass } = useToneGlassContext();
  const vtTabBarClass = persistViewTransition ? "tone-vt-persist-sidebar" : "";
  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  const selectTab = React.useCallback(
    (id: string) => {
      if (id !== activeId) triggerToneHaptic("selection");
      onChange(id);
    },
    [activeId, onChange]
  );

  const activeLocale = locale ?? contextLocale;
  const isRtl = resolveToneLocaleDirection(activeLocale) === "rtl";

  const handleTabListKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const enabledIndices = items
      .map((item, idx) => (item.disabled ? -1 : idx))
      .filter((idx) => idx >= 0);
    if (enabledIndices.length === 0) return;

    const currentIdx = items.findIndex((item) => item.id === activeId);
    const currentPos = Math.max(0, enabledIndices.indexOf(currentIdx));
    let targetIdx: number | null = null;
    const forwardKey = isRtl ? "ArrowLeft" : "ArrowRight";
    const backwardKey = isRtl ? "ArrowRight" : "ArrowLeft";

    if (e.key === forwardKey) {
      targetIdx = enabledIndices[(currentPos + 1) % enabledIndices.length];
    } else if (e.key === backwardKey) {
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

  return (
    <LayoutGroup id={barId}>
      <div
        className={toneCn(
          positionClass,
          vtTabBarClass,
          isDocked
            ? "isolate flex w-full justify-center"
            : "pointer-events-none isolate flex w-full justify-center pt-1.5 pl-[max(12px,var(--tone-safe-left))] pr-[max(12px,var(--tone-safe-right))] pb-[max(10px,var(--tone-safe-bottom))]",
          className
        )}
      >
        {position !== "static" && !insideGlass && <ToneEdgeBlurLayer edge="bottom" />}
        <nav
          data-tone-glass-host={isDocked ? undefined : ""}
          data-tone-glass-surface="true"
          data-tone-glass-edge={isDocked ? "bar" : undefined}
          data-variant={isDocked ? "docked" : "floating"}
          aria-label={resolvedAriaLabel}
          style={{
            minHeight: "var(--tone-mobile-tabbar-h)",
            color: "var(--tone-ink)",
          }}
          className={
            isDocked
              ? "tone-glass-bar relative w-full border-t border-[var(--tone-rail)] px-[max(12px,var(--tone-safe-left))] pt-1.5 pb-[max(8px,var(--tone-safe-bottom))]"
              : "tone-glass-floating pointer-events-auto relative w-full max-w-[380px] overflow-visible rounded-[var(--tone-radius-pill)] border p-1.5"
          }
        >
          <ToneGlassSurfaceProvider tier={isDocked ? "bar" : "floating"}>
            <div
              role="tablist"
              onKeyDown={handleTabListKeyDown}
              style={{
                gridTemplateColumns: `repeat(${Math.max(1, items.length)}, minmax(0, 1fr))`,
              }}
              className={toneCn(
                "relative z-10 grid items-stretch gap-1",
                isDocked && "mx-auto max-w-[440px]"
              )}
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
                    onClick={() => selectTab(item.id)}
                    className="tone-focus tone-pressable tone-press-icon tone-tap-highlight-none relative flex min-h-[44px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-[var(--tone-radius-pill)] px-1 py-1 disabled:cursor-not-allowed disabled:opacity-40"
                    style={{
                      color: active ? "var(--tone-ink)" : "var(--tone-ink-secondary)",
                    }}
                  >
                    {active && (
                      <motion.span
                        layoutId={`${barId}-pill`}
                        transition={pillSpringTx}
                        className="tone-glass-pill-active pointer-events-none absolute inset-0 rounded-[var(--tone-radius-pill)]"
                      />
                    )}
                    <span className="relative z-10 flex h-5 w-5 items-center justify-center">
                      {item.icon}
                      {item.badge === true && (
                        <span
                          className="tone-pop-in absolute -end-1 -top-0.5 h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: "var(--tone-accent)" }}
                          aria-hidden="true"
                        />
                      )}
                      {typeof item.badge === "number" && item.badge > 0 && (
                        <span
                          style={{
                            backgroundColor: "var(--tone-accent-solid)",
                            color: "var(--tone-ink-on-accent)",
                            fontSize: "var(--tone-text-xs)",
                          }}
                          className="tone-tabular tone-pop-in absolute -end-2.5 -top-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-[var(--tone-radius-pill)] px-1 leading-none font-semibold"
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
          </ToneGlassSurfaceProvider>
        </nav>
      </div>
    </LayoutGroup>
  );
}

/* --- 5.3 ToneActionSheet --- */

export interface ToneActionSheetItem {
  id: string;
  label: string;
  description?: string;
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
  locale?: ToneLocale;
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
  const isZh = (locale ?? contextLocale) === "zh" || (locale ?? contextLocale) === "zh-tw";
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
      <div className="space-y-2.5">
        <div className="divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-subtle)] bg-transparent">
          {actions.map((action) => (
            <button
              key={action.id}
              type="button"
              disabled={action.disabled}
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
              className="tone-focus tone-pressable tone-press-card tone-tap-highlight-none flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 px-4 py-3 font-medium hover:bg-[var(--tone-bg-hover)] active:bg-[var(--tone-bg-active)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {action.icon && <span className="shrink-0">{action.icon}</span>}
              <span className="min-w-0">
                <span className="block truncate">{action.label}</span>
                {action.description && (
                  <span
                    style={{ fontSize: "var(--tone-text-sm)" }}
                    className="block truncate font-normal text-[var(--tone-ink-muted)]"
                  >
                    {action.description}
                  </span>
                )}
              </span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onClose}
          style={{ fontSize: "var(--tone-text-base)" }}
          className="tone-focus tone-pressable tone-press-card tone-tap-highlight-none inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-subtle)] bg-transparent px-4 py-2.5 font-semibold text-[var(--tone-ink)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] active:bg-[var(--tone-bg-active)]"
        >
          {resolvedCancel}
        </button>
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
  /** Optional controlled opened drawer side (`"left" | "right" | null`). */
  openedSide?: "left" | "right" | null;
  /** Called when the opened drawer side changes via drag, keyboard, or tap-outside. */
  onOpenedSideChange?: (side: "left" | "right" | null) => void;
  actionWidth?: number;
  disabled?: boolean;
  className?: string;
}

export function ToneSwipeRow({
  children,
  actions = [],
  leadingActions = [],
  openedSide: controlledOpenedSide,
  onOpenedSideChange,
  actionWidth = 72,
  disabled = false,
  className = "",
}: ToneSwipeRowProps) {
  const rowId = React.useId();
  const swipeLocale = useToneLocale();
  const isRtl = resolveToneLocaleDirection(swipeLocale) === "rtl";
  const dirSign = isRtl ? -1 : 1;
  const motionMode = useToneMotionMode();
  const swipeSpringTx = React.useMemo(
    () => resolveToneTransition(TONE_SPRING_SNAPPY, motionMode),
    [motionMode]
  );
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const rowRef = React.useRef<HTMLDivElement | null>(null);
  const thresholdHapticRef = React.useRef(false);
  const [uncontrolledOpenedSide, setUncontrolledOpenedSide] = React.useState<
    "left" | "right" | null
  >(null);
  const openedSide =
    controlledOpenedSide !== undefined ? controlledOpenedSide : uncontrolledOpenedSide;
  const setOpenedSide = React.useCallback(
    (next: "left" | "right" | null) => {
      if (controlledOpenedSide === undefined) {
        setUncontrolledOpenedSide(next);
      }
      onOpenedSideChange?.(next);
    },
    [controlledOpenedSide, onOpenedSideChange]
  );
  const [isDragging, setIsDragging] = React.useState(false);
  const x = useMotionValue(0);
  const trailingOpacity = useTransform(x, (v) => {
    const logical = v * dirSign;
    if (logical >= -1) return 0;
    if (logical <= -12) return 1;
    return (-logical - 1) / 11;
  });
  const leadingOpacity = useTransform(x, (v) => {
    const logical = v * dirSign;
    if (logical <= 1) return 0;
    if (logical >= 12) return 1;
    return (logical - 1) / 11;
  });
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
    [disabled, rightWidth, leftWidth, rowId, setOpenedSide]
  );

  const openedSideRef = React.useRef(openedSide);
  openedSideRef.current = openedSide;

  React.useEffect(() => {
    const onSiblingOpen: ToneSwipeRowListener = (openedRowId) => {
      if (openedRowId !== rowId && openedSideRef.current !== null) {
        setOpenedSide(null);
      }
    };
    toneSwipeRowBus.add(onSiblingOpen);
    return () => {
      toneSwipeRowBus.delete(onSiblingOpen);
    };
  }, [rowId, setOpenedSide]);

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
  }, [opened, setOpenedSide]);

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
    const openTrailingKey = isRtl ? "ArrowRight" : "ArrowLeft";
    const openLeadingKey = isRtl ? "ArrowLeft" : "ArrowRight";
    if (e.key === openTrailingKey) {
      if (openedSide === "left") {
        e.preventDefault();
        setRowOpenedSide(null);
        rowRef.current?.focus();
      } else if (openedSide === null && rightWidth > 0) {
        e.preventDefault();
        setRowOpenedSide("right");
      }
    } else if (e.key === openLeadingKey) {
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

  const targetX =
    (openedSide === "right" ? -rightWidth : openedSide === "left" ? leftWidth : 0) * dirSign;

  React.useEffect(() => {
    const controls = animate(x, targetX, swipeSpringTx);
    return () => {
      controls.stop();
    };
  }, [x, targetX, swipeSpringTx]);

  const snapToSide = React.useCallback(
    (next: "left" | "right" | null) => {
      const resolvedNext =
        next === "right" && (disabled || rightWidth === 0)
          ? null
          : next === "left" && (disabled || leftWidth === 0)
            ? null
            : next;
      const nextX =
        (resolvedNext === "right" ? -rightWidth : resolvedNext === "left" ? leftWidth : 0) *
        dirSign;
      setRowOpenedSide(resolvedNext);
      void animate(x, nextX, swipeSpringTx);
    },
    [dirSign, disabled, leftWidth, rightWidth, setRowOpenedSide, swipeSpringTx, x]
  );

  return (
    <div
      ref={containerRef}
      onKeyDown={handleRowKeyDown}
      className={toneCn(
        "relative overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]",
        className
      )}
    >
      {/* Draggable Foreground Row (First in DOM so keyboard Tab flows cleanly into revealed actions) */}
      <motion.div
        ref={rowRef}
        role={hasAnyActions ? "group" : undefined}
        aria-roledescription={hasAnyActions ? "swipeable row" : undefined}
        tabIndex={disabled || !hasAnyActions ? undefined : 0}
        drag={disabled || !hasAnyActions ? false : "x"}
        dragDirectionLock
        dragConstraints={
          isRtl ? { left: -leftWidth, right: rightWidth } : { left: -rightWidth, right: leftWidth }
        }
        dragElastic={0.1}
        style={{ x, backgroundColor: "var(--tone-bg-surface)" }}
        onDragStart={() => {
          thresholdHapticRef.current = false;
          setIsDragging(true);
        }}
        onDrag={(_, info) => {
          if (!hasAnyActions) return;
          const logicalOffset = info.offset.x * dirSign;
          const crossed =
            openedSide === null
              ? (rightWidth > 0 && logicalOffset <= -rightWidth * 0.42) ||
                (leftWidth > 0 && logicalOffset >= leftWidth * 0.42)
              : openedSide === "right"
                ? logicalOffset >= rightWidth * 0.25
                : logicalOffset <= -leftWidth * 0.25;
          if (crossed && !thresholdHapticRef.current) {
            thresholdHapticRef.current = true;
            triggerToneHaptic("impact-medium");
          } else if (!crossed && thresholdHapticRef.current) {
            thresholdHapticRef.current = false;
          }
        }}
        onDragEnd={(_, info) => {
          setIsDragging(false);
          const logicalOffset = info.offset.x * dirSign;
          const logicalVelocity = info.velocity.x * dirSign;
          const projected = logicalOffset + logicalVelocity * 0.12;
          if (openedSide === null) {
            if (rightWidth > 0 && (projected < -rightWidth * 0.42 || logicalVelocity < -280)) {
              if (!thresholdHapticRef.current) triggerToneHaptic("impact-medium");
              snapToSide("right");
            } else if (leftWidth > 0 && (projected > leftWidth * 0.42 || logicalVelocity > 280)) {
              if (!thresholdHapticRef.current) triggerToneHaptic("impact-medium");
              snapToSide("left");
            } else {
              snapToSide(null);
            }
          } else if (openedSide === "right") {
            if (projected > rightWidth * 0.25 || logicalVelocity > 240) {
              if (!thresholdHapticRef.current) triggerToneHaptic("impact-medium");
              snapToSide(
                leftWidth > 0 && -rightWidth + projected > leftWidth * 0.42 ? "left" : null
              );
            } else {
              snapToSide("right");
            }
          } else {
            if (projected < -leftWidth * 0.25 || logicalVelocity < -240) {
              if (!thresholdHapticRef.current) triggerToneHaptic("impact-medium");
              snapToSide(
                rightWidth > 0 && leftWidth + projected < -rightWidth * 0.42 ? "right" : null
              );
            } else {
              snapToSide("left");
            }
          }
          thresholdHapticRef.current = false;
        }}
        onClick={() => {
          if (opened) snapToSide(null);
        }}
        className={toneCn(
          "tone-focus tone-tap-highlight-none relative z-10 w-full touch-pan-y",
          isDragging && "select-none"
        )}
      >
        {children}
      </motion.div>

      {/* Revealed Leading (Left) Actions */}
      {leftWidth > 0 && (
        <motion.div
          aria-hidden={openedSide !== "left"}
          style={{ width: leftWidth, opacity: openedSide === "left" ? 1 : leadingOpacity }}
          className={`absolute inset-y-px start-px z-0 flex items-stretch overflow-hidden rounded-s-[calc(var(--tone-radius-xl)-1px)] ${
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
                className="tone-focus tone-pressable tone-press-icon tone-tap-highlight-none flex min-h-[44px] shrink-0 cursor-pointer flex-col items-center justify-center gap-1 px-2 font-medium hover:opacity-95"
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
          className={`absolute inset-y-px end-px z-0 flex items-stretch overflow-hidden rounded-e-[calc(var(--tone-radius-xl)-1px)] ${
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
                className="tone-focus tone-pressable tone-press-icon tone-tap-highlight-none flex min-h-[44px] shrink-0 cursor-pointer flex-col items-center justify-center gap-1 px-2 font-medium hover:opacity-95"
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
  /** Render a permanently visible refresh button in addition to keyboard focus-revealed fallback. */
  showRefreshButton?: boolean;
  pullingLabel?: string;
  releaseLabel?: string;
  refreshingLabel?: string;
  refreshButtonLabel?: string;
  locale?: ToneLocale;
  className?: string;
  children: React.ReactNode;
}

export function TonePullRefresh({
  onRefresh,
  threshold = 64,
  maxPull = 104,
  disabled = false,
  allowMouse = false,
  showRefreshButton = false,
  pullingLabel,
  releaseLabel,
  refreshingLabel,
  refreshButtonLabel,
  locale,
  className = "",
  children,
}: TonePullRefreshProps) {
  const contextLocale = useToneLocale();
  const isZh = (locale ?? contextLocale) === "zh" || (locale ?? contextLocale) === "zh-tw";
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
  const mountedRef = React.useRef(true);
  const onRefreshRef = React.useRef(onRefresh);
  onRefreshRef.current = onRefresh;

  const pullYMotion = useMotionValue(0);
  const indicatorY = useTransform(pullYMotion, (v) => v - 48);
  const indicatorOpacity = useTransform(pullYMotion, (v) =>
    Math.min(1, (v / Math.max(1, Math.min(threshold, 48))) * 1.25)
  );
  const iconRotate = useTransform(pullYMotion, (v) =>
    reduced ? 0 : Math.round(Math.min(1, v / Math.max(1, threshold)) * 180)
  );

  const [dragging, setDragging] = React.useState(false);
  const [readyToRelease, setReadyToRelease] = React.useState(false);
  const [refreshing, setRefreshing] = React.useState(false);

  React.useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const labelPull = pullingLabel ?? (isZh ? "下拉刷新" : "Pull to refresh");
  const labelRelease = releaseLabel ?? (isZh ? "松手刷新" : "Release to refresh");
  const labelLoading = refreshingLabel ?? (isZh ? "刷新中" : "Refreshing");
  const labelRefreshBtn = refreshButtonLabel ?? (isZh ? "刷新内容" : "Refresh content");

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
    setReadyToRelease(false);
  }, [releaseCapture]);

  const triggerRefresh = React.useCallback(async () => {
    if (disabled || refreshing) return;
    setRefreshing(true);
    pullYRef.current = 48;
    void animate(pullYMotion, 48, pullSpringTx);
    try {
      await onRefreshRef.current();
    } finally {
      if (mountedRef.current) {
        setRefreshing(false);
        pullYRef.current = 0;
        void animate(pullYMotion, 0, pullSpringTx);
      }
    }
  }, [disabled, pullSpringTx, pullYMotion, refreshing]);

  const finishPull = React.useCallback(
    async (pointerId: number) => {
      if (activePointerRef.current !== pointerId) return;
      const wasDragging = draggingRef.current;
      const reached = wasDragging && pullYRef.current >= threshold;
      const alreadyHapticed = thresholdHapticRef.current;
      resetTracking();

      if (!reached) {
        pullYRef.current = 0;
        void animate(pullYMotion, 0, pullSpringTx);
        return;
      }

      if (!alreadyHapticed) triggerToneHaptic("impact-light");
      await triggerRefresh();
    },
    [pullSpringTx, pullYMotion, resetTracking, threshold, triggerRefresh]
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
        pullYMotion.set(0);
        setReadyToRelease(false);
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
      setReadyToRelease(true);
      triggerToneHaptic("impact-light");
    } else if (damped < threshold && thresholdHapticRef.current) {
      thresholdHapticRef.current = false;
      setReadyToRelease(false);
    }
    pullYRef.current = damped;
    pullYMotion.set(damped);
  };

  const statusText = refreshing ? labelLoading : readyToRelease ? labelRelease : labelPull;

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
      className={toneCn(
        "tone-overscroll-contain tone-scrollbar relative overflow-y-auto",
        dragging && "select-none",
        className
      )}
    >
      {/* Keyboard / screen-reader accessible alternative trigger (WCAG 2.5.1 & 2.5.7) */}
      <button
        type="button"
        disabled={disabled || refreshing}
        onClick={() => void triggerRefresh()}
        data-tone-glass-surface="true"
        data-tone-glass-radius="pill"
        className={toneCn(
          "tone-glass-floating tone-corner-capsule tone-focus tone-pressable tone-touch-target inline-flex items-center gap-1.5 rounded-[var(--tone-radius-pill)] border px-3 py-1.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]",
          showRefreshButton
            ? "mx-auto my-2 flex cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
            : "sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-1/2 focus:z-20 focus:-translate-x-1/2"
        )}
      >
        <RefreshCw
          size={13}
          strokeWidth={TONE_ICON_STROKE}
          absoluteStrokeWidth
          aria-hidden="true"
        />
        <span>{refreshing ? labelLoading : labelRefreshBtn}</span>
      </button>

      {/* Pull Indicator (MotionValue-driven GPU translateY; zero React re-renders during drag) */}
      <motion.div
        aria-live="polite"
        style={{ y: indicatorY }}
        className="pointer-events-none absolute inset-x-0 top-0 z-10 flex h-12 w-full items-center justify-center"
      >
        <motion.div
          data-tone-glass-surface="true"
          data-tone-glass-radius="pill"
          style={{
            opacity: refreshing ? 1 : indicatorOpacity,
            fontSize: "var(--tone-text-sm)",
          }}
          className="tone-glass-floating tone-corner-capsule inline-flex items-center gap-2 rounded-[var(--tone-radius-pill)] border px-3 py-1.5 text-[var(--tone-ink)]"
        >
          <span
            key={refreshing ? "loading" : "idle"}
            className="tone-swap-in inline-flex items-center justify-center"
          >
            {refreshing ? (
              <ToneSpinner size="sm" className="text-[var(--tone-ink)]" />
            ) : (
              <motion.span
                style={{ rotate: iconRotate }}
                className="inline-flex items-center justify-center"
              >
                <RefreshCw
                  size={14}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  className="text-[var(--tone-ink-secondary)]"
                />
              </motion.span>
            )}
          </span>
          <span className="font-medium">{statusText}</span>
        </motion.div>
      </motion.div>

      <motion.div style={{ y: pullYMotion }} className="min-w-0">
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
  locale?: ToneLocale;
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
  const isZh = (locale ?? contextLocale) === "zh" || (locale ?? contextLocale) === "zh-tw";
  const { insideGlass } = useToneGlassContext();

  return (
    <div
      data-window-focused={focused ? "true" : "false"}
      data-tauri-drag-region=""
      data-tone-surface={insideGlass ? "solid" : undefined}
      data-tone-glass-surface={!insideGlass ? "true" : undefined}
      data-tone-glass-edge="bar"
      style={{
        height: "var(--tone-titlebar-h)",
        color: "var(--tone-ink)",
        ...DESKTOP_DRAG_REGION_STYLE,
      }}
      className={toneCn(
        "tone-glass-bar flex w-full select-none items-center justify-between gap-3 border-b px-3",
        focused ? "opacity-100" : "opacity-75",
        className
      )}
    >
      <ToneGlassSurfaceProvider tier="bar">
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
                className="flex shrink-0 items-center gap-2 ps-1"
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
                  className="hidden truncate text-[var(--tone-ink-muted)] sm:inline"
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
              <ToneKbd variant="plain" className="hidden shrink-0 sm:inline-flex">
                {searchShortcut}
              </ToneKbd>
            )}
          </button>
        )}

        {/* Right: Tools + Optional Windows Controls */}
        <div style={DESKTOP_NO_DRAG_STYLE} className="flex shrink-0 items-center gap-1.5">
          {right}
          {platform === "windows" && (
            <div className="ms-1 flex items-center border-s border-[var(--tone-border-subtle)] ps-1.5 text-[var(--tone-ink-muted)]">
              <button
                type="button"
                onClick={onMinimize}
                aria-label={isZh ? "最小化" : "Minimize"}
                className="tone-focus tone-pressable tone-press-icon flex h-6 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <Minus size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
              <button
                type="button"
                onClick={onMaximize}
                aria-label={isZh ? "最大化" : "Maximize"}
                className="tone-focus tone-pressable tone-press-icon flex h-6 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <Square size={10} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label={isZh ? "关闭" : "Close"}
                className="tone-focus tone-pressable tone-press-icon flex h-6 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] hover:bg-[var(--tone-danger-solid)] hover:text-[var(--tone-ink-on-danger)]"
              >
                <X size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
            </div>
          )}
        </div>
      </ToneGlassSurfaceProvider>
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
  /** Optional controlled open state for the morphing search capsule. */
  searchOpen?: boolean;
  /** Called when the user opens or closes the search capsule. */
  onSearchOpenChange?: (open: boolean) => void;
  searchValue?: string;
  onSearchChange?: (val: string) => void;
  searchPlaceholder?: string;
  showLabels?: boolean;
  trailingAction?: React.ReactNode;
  ariaLabel?: string;
  locale?: ToneLocale;
  className?: string;
}

export function ToneFloatingDock({
  items,
  activeId,
  onChange,
  searchable = false,
  searchOpen: controlledSearchOpen,
  onSearchOpenChange,
  searchValue,
  onSearchChange,
  searchPlaceholder,
  showLabels = true,
  trailingAction,
  ariaLabel,
  locale,
  className = "",
}: ToneFloatingDockProps) {
  const dockId = React.useId();
  const contextLocale = useToneLocale();
  const isZh = (locale ?? contextLocale) === "zh" || (locale ?? contextLocale) === "zh-tw";
  const resolvedSearchPlaceholder = searchPlaceholder ?? (isZh ? "搜索..." : "Search...");
  const resolvedAriaLabel = ariaLabel ?? (isZh ? "悬浮导航栏" : "Floating navigation dock");
  const resolvedCloseSearchLabel = isZh ? "关闭搜索" : "Close search";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const dockSpringTx = resolveToneTransition(TONE_SPRING_SNAPPY, motionMode);
  const dockGentleTx = resolveToneTransition(TONE_SPRING_GENTLE, motionMode);
  const dockFadeTx = resolveToneTransition(TONE_EXIT_TRANSITION, motionMode);
  const [uncontrolledSearchOpen, setUncontrolledSearchOpen] = React.useState(false);
  const searchOpen =
    controlledSearchOpen !== undefined ? controlledSearchOpen : uncontrolledSearchOpen;
  const focusSearchOnOpenRef = React.useRef(false);
  const setSearchOpen = React.useCallback(
    (next: boolean, shouldFocus = false) => {
      focusSearchOnOpenRef.current = next && shouldFocus;
      if (controlledSearchOpen === undefined) {
        setUncontrolledSearchOpen(next);
      }
      onSearchOpenChange?.(next);
    },
    [controlledSearchOpen, onSearchOpenChange]
  );
  const [internalQuery, setInternalQuery] = React.useState("");
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);
  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const listRef = React.useRef<HTMLDivElement | null>(null);
  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const triggerBloomRef = React.useRef<() => void>(() => {});

  const query = searchValue ?? internalQuery;
  const setQuery = (next: string) => {
    if (searchValue === undefined) setInternalQuery(next);
    onSearchChange?.(next);
  };

  React.useEffect(() => {
    if (searchOpen && focusSearchOnOpenRef.current) {
      focusSearchOnOpenRef.current = false;
      const id = window.requestAnimationFrame(() => inputRef.current?.focus());
      return () => window.cancelAnimationFrame(id);
    }
  }, [searchOpen]);

  const selectItem = React.useCallback(
    (id: string, withBloom = true) => {
      if (id === activeId) return;
      triggerToneHaptic("selection");
      if (withBloom) triggerBloomRef.current();
      onChange(id);
    },
    [activeId, onChange]
  );

  const scrubItems = React.useMemo(
    () => items.map((item) => ({ value: item.id, disabled: item.disabled })),
    [items]
  );

  const scrub = useTonePillScrub<string>({
    items: scrubItems,
    activeValue: activeId,
    enabled: !reduced,
    hostRef: listRef,
    itemRefs: tabRefs,
    onSelect: (nextId) => selectItem(nextId, false),
    glintSelector: ".tone-glass-pill-active",
    thresholdPx: 5,
    glideBloomMs: 260,
    glideReleaseMs: 180,
    scaleMode: "velocity",
  });
  triggerBloomRef.current = scrub.triggerGlideBloom;

  const activeLocale = locale ?? contextLocale;
  const isRtl = resolveToneLocaleDirection(activeLocale) === "rtl";

  const handleTabListKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const enabledIndices = items
      .map((item, idx) => (item.disabled ? -1 : idx))
      .filter((idx) => idx >= 0);
    if (enabledIndices.length === 0) return;

    const currentIdx = items.findIndex((item) => item.id === activeId);
    const currentPos = Math.max(0, enabledIndices.indexOf(currentIdx));
    let targetIdx: number | null = null;
    const forwardKey = isRtl ? "ArrowLeft" : "ArrowRight";
    const backwardKey = isRtl ? "ArrowRight" : "ArrowLeft";

    if (e.key === forwardKey) {
      targetIdx = enabledIndices[(currentPos + 1) % enabledIndices.length];
    } else if (e.key === backwardKey) {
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
        className={toneCn(
          "relative z-[var(--tone-z-dock)] inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 sm:gap-2",
          className
        )}
      >
        <nav
          data-tone-glass-host=""
          data-tone-glass-surface="true"
          data-tone-glass-gliding={!reduced && scrub.gliding ? "true" : undefined}
          aria-label={resolvedAriaLabel}
          className="tone-glass-floating relative inline-flex max-w-full items-center gap-1 overflow-visible rounded-[var(--tone-radius-pill)] border p-1.5 select-none"
        >
          <ToneGlassSurfaceProvider tier="floating">
            <div
              ref={listRef}
              role="tablist"
              onKeyDown={handleTabListKeyDown}
              onPointerMove={(e) => {
                if (e.pointerType === "mouse") scrub.updateGlint(e.clientX, e.clientY, "0.85");
              }}
              onPointerLeave={() => {
                setHoveredId(null);
                scrub.clearGlint();
              }}
              className="relative z-10 flex touch-pan-y items-center gap-0.5"
            >
              {scrub.isScrubbing && (
                <span
                  ref={scrub.scrubPillRef}
                  data-gliding="true"
                  aria-hidden="true"
                  style={scrub.initialScrubStyle}
                  className="tone-glass-pill-active pointer-events-none absolute inset-y-0 left-0 z-30 rounded-[var(--tone-radius-pill)]"
                />
              )}
              {items.map((item, idx) => {
                const active = item.id === activeId;
                const hovered =
                  hoveredId === item.id && !active && !item.disabled && !scrub.isScrubbing;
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
                    onMouseEnter={() => {
                      if (!item.disabled) setHoveredId(item.id);
                    }}
                    onPointerDown={(e) => {
                      if (item.disabled || reduced) return;
                      scrub.startScrub(e, e.currentTarget);
                    }}
                    onClick={() => {
                      if (scrub.shouldSuppressClick()) return;
                      selectItem(item.id);
                    }}
                    className={`tone-focus tone-pressable tone-press-icon tone-touch-target tone-tap-highlight-none relative inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-[var(--tone-radius-pill)] py-1.5 disabled:cursor-not-allowed disabled:opacity-40 ${
                      showLabels
                        ? "min-w-[44px] px-3"
                        : "min-w-[38px] px-1.5 sm:min-w-[44px] sm:px-3"
                    }`}
                    style={{
                      color: active ? "var(--tone-ink)" : "var(--tone-ink-secondary)",
                      fontSize: "var(--tone-text-sm)",
                    }}
                  >
                    {hovered && (
                      <motion.span
                        layoutId={`${dockId}-hover`}
                        layoutDependency={hoveredId}
                        transition={dockSpringTx}
                        className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-hover)]"
                      />
                    )}
                    {active && !scrub.isScrubbing && (
                      <motion.span
                        layoutId={`${dockId}-lens`}
                        layoutDependency={activeId}
                        animate={
                          !reduced && scrub.gliding
                            ? { scaleX: 1.09, scaleY: 1.15 }
                            : { scaleX: 1, scaleY: 1 }
                        }
                        transition={dockSpringTx}
                        data-gliding={!reduced && scrub.gliding ? "true" : undefined}
                        aria-hidden="true"
                        className="tone-glass-pill-active pointer-events-none absolute inset-0 rounded-[var(--tone-radius-pill)]"
                      />
                    )}
                    <span className="relative z-20 flex shrink-0 items-center justify-center">
                      {item.icon}
                      {item.badge === true && (
                        <span
                          className="absolute -end-1 -top-0.5 h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: "var(--tone-accent)" }}
                          aria-hidden="true"
                        />
                      )}
                      {typeof item.badge === "number" && item.badge > 0 && (
                        <span
                          style={{
                            backgroundColor: "var(--tone-accent-solid)",
                            color: "var(--tone-ink-on-accent)",
                            fontSize: "var(--tone-text-xs)",
                          }}
                          className="tone-tabular absolute -end-2 -top-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-[var(--tone-radius-pill)] px-1 leading-none font-semibold"
                        >
                          {item.badge > 99 ? "99+" : item.badge}
                        </span>
                      )}
                    </span>
                    {showLabels && (
                      <span
                        className={`relative z-20 whitespace-nowrap ${active ? "font-semibold" : "font-medium"}`}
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
          </ToneGlassSurfaceProvider>
        </nav>

        {/* Separate Morphing Search Capsule (Compositor-Safe Expansion + Sibling Glide) */}
        {searchable && (
          <div
            data-tone-glass-host=""
            data-tone-glass-surface="true"
            data-tone-glass-radius={searchOpen ? "pill" : undefined}
            className={toneCn(
              "tone-glass-floating relative inline-flex max-w-full items-center overflow-visible border p-1.5",
              searchOpen
                ? "min-h-[56px] rounded-[var(--tone-radius-pill)]"
                : "h-14 w-14 justify-center rounded-full"
            )}
          >
            <ToneGlassSurfaceProvider tier="floating">
              <div
                className={toneCn(
                  "relative z-10 flex max-w-full items-center overflow-hidden",
                  searchOpen
                    ? "h-11 w-[220px] rounded-[var(--tone-radius-pill)]"
                    : "h-11 w-11 rounded-full"
                )}
              >
                <button
                  type="button"
                  aria-label={resolvedSearchPlaceholder}
                  aria-expanded={searchOpen}
                  onClick={() => {
                    if (!searchOpen) {
                      setSearchOpen(true, true);
                    } else {
                      inputRef.current?.focus();
                    }
                  }}
                  className={toneCn(
                    "tone-focus tone-pressable tone-press-icon inline-flex shrink-0 cursor-pointer items-center justify-center text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]",
                    searchOpen
                      ? "h-11 w-[34px] rounded-[var(--tone-radius-pill)]"
                      : "h-11 w-11 rounded-full"
                  )}
                >
                  <Search
                    size={16}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    className={
                      searchOpen
                        ? "text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)]"
                        : "text-[var(--tone-ink)] transition-colors duration-[var(--tone-dur-micro)]"
                    }
                  />
                </button>

                <AnimatePresence initial={false}>
                  {searchOpen && (
                    <motion.div
                      key="dock-search-fields"
                      initial={reduced ? { opacity: 0 } : { opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={
                        reduced
                          ? { opacity: 0, transition: dockFadeTx }
                          : { opacity: 0, x: -6, transition: dockFadeTx }
                      }
                      transition={dockGentleTx}
                      className="flex min-w-[186px] flex-1 items-center gap-1 pe-0.5"
                    >
                      <input
                        ref={inputRef}
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={(e) => {
                          if (isImeComposing(e)) return;
                          if (e.key === "Escape") {
                            setQuery("");
                            setSearchOpen(false);
                          }
                        }}
                        placeholder={resolvedSearchPlaceholder}
                        className="tone-input-focus w-full min-w-0 bg-transparent text-[16px] text-[var(--tone-ink)] outline-none placeholder:text-[var(--tone-ink-faint)] sm:text-[length:var(--tone-text-caption)]"
                      />
                      <button
                        type="button"
                        aria-label={resolvedCloseSearchLabel}
                        onClick={() => {
                          setQuery("");
                          setSearchOpen(false);
                        }}
                        className="tone-focus tone-pressable tone-press-icon inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                      >
                        <X size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </ToneGlassSurfaceProvider>
          </div>
        )}

        {trailingAction}
      </div>
    </LayoutGroup>
  );

  return !showLabels ? <ToneTooltipProvider>{dockContent}</ToneTooltipProvider> : dockContent;
}
