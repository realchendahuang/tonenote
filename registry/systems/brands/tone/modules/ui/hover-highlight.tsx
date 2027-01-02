"use client";

import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import { resolveToneLocaleDirection } from "../format";
import { resolveToneTransition, TONE_EXIT_TRANSITION, TONE_SPRING_SNAPPY } from "../motion-tokens";
import { isImeComposing, useToneLocale, useToneMotionMode } from "../runtime";

export type ToneHoverHighlightVariant = "soft" | "pill";
export type ToneHoverHighlightSize = "sm" | "md";

export interface ToneHoverHighlightItem {
  id: string;
  label: React.ReactNode;
  meta?: React.ReactNode;
  icon?: React.ReactNode;
  disabled?: boolean;
}

export interface ToneHoverHighlightProps {
  items: ReadonlyArray<ToneHoverHighlightItem>;
  activeId?: string;
  onSelect?: (id: string) => void;
  orientation?: "vertical" | "horizontal";
  /** Highlight surface geometry: `"soft"` (`--tone-radius-md` list/nav highlight, default) or `"pill"` (capsule active pill with hairline border). */
  variant?: ToneHoverHighlightVariant;
  /** Compact (`"sm"`) or standard (`"md"`, default) padding density. */
  size?: ToneHoverHighlightSize;
  /** Optional ARIA role (`"listbox"` switches items to `role="option"` with `aria-selected`). */
  role?: "listbox" | "menu" | "group";
  ariaLabel?: string;
  className?: string;
}

/**
 * Linear / Vercel style shared layoutId gliding hover background across lists, menus & navs.
 */
export function ToneHoverHighlight({
  items,
  activeId,
  onSelect,
  orientation = "vertical",
  variant = "soft",
  size = "md",
  role,
  ariaLabel,
  className = "",
}: ToneHoverHighlightProps) {
  const groupId = React.useId();
  const locale = useToneLocale();
  const isRtl = resolveToneLocaleDirection(locale) === "rtl";
  const mode = useToneMotionMode();
  const reduced = mode !== "normal";
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);
  const itemRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  const glideTransition = resolveToneTransition(TONE_SPRING_SNAPPY, mode);
  const fadeExitTransition = resolveToneTransition(TONE_EXIT_TRANSITION, mode);
  const validHoveredId =
    hoveredId !== null && items.some((it) => it.id === hoveredId && !it.disabled)
      ? hoveredId
      : null;
  const highlightId = validHoveredId ?? activeId ?? null;
  const isListbox = role === "listbox";
  const isPill = variant === "pill";

  React.useEffect(() => {
    if (hoveredId === null || typeof window === "undefined") return;
    const clearHover = () => setHoveredId(null);
    window.addEventListener("blur", clearHover);
    return () => window.removeEventListener("blur", clearHover);
  }, [hoveredId]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (isImeComposing(e) || items.length === 0) return;
    const nextKey =
      orientation === "horizontal" ? (isRtl ? "ArrowLeft" : "ArrowRight") : "ArrowDown";
    const prevKey = orientation === "horizontal" ? (isRtl ? "ArrowRight" : "ArrowLeft") : "ArrowUp";
    const findEnabled = (start: number, step: 1 | -1): number | null => {
      for (let offset = 0; offset < items.length; offset++) {
        const candidate = (start + offset * step + items.length) % items.length;
        if (!items[candidate]?.disabled) return candidate;
      }
      return null;
    };
    let nextIdx: number | null = null;
    if (e.key === nextKey) nextIdx = findEnabled((idx + 1) % items.length, 1);
    else if (e.key === prevKey) nextIdx = findEnabled((idx - 1 + items.length) % items.length, -1);
    else if (e.key === "Home") nextIdx = findEnabled(0, 1);
    else if (e.key === "End") nextIdx = findEnabled(items.length - 1, -1);
    if (nextIdx !== null) {
      e.preventDefault();
      itemRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <LayoutGroup id={groupId}>
      <div
        data-slot="hover-highlight"
        data-variant={variant}
        data-size={size}
        role={role}
        aria-label={ariaLabel}
        aria-orientation={orientation}
        onPointerLeave={() => setHoveredId(null)}
        onPointerCancel={() => setHoveredId(null)}
        className={toneCn(
          orientation === "horizontal"
            ? "inline-flex items-center gap-0.5"
            : "flex flex-col gap-0.5",
          className
        )}
      >
        {items.map((item, idx) => {
          const isActive = activeId === item.id;
          const isDisabled = Boolean(item.disabled);
          const showHighlight = !isDisabled && highlightId === item.id;
          return (
            <button
              key={item.id}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              type="button"
              disabled={isDisabled}
              role={isListbox ? "option" : undefined}
              aria-selected={isListbox ? isActive : undefined}
              aria-current={!isListbox && isActive ? "true" : undefined}
              onPointerEnter={(e) => {
                if (!isDisabled && e.pointerType !== "touch") setHoveredId(item.id);
              }}
              onFocus={() => {
                if (!isDisabled) setHoveredId(item.id);
              }}
              onBlur={() => setHoveredId((curr) => (curr === item.id ? null : curr))}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              onClick={() => {
                if (!isDisabled) onSelect?.(item.id);
              }}
              className={toneCn(
                "tone-focus tone-touch-target tone-pressable tone-press-card relative flex items-center justify-between gap-2.5 text-start text-[length:var(--tone-text-caption)]",
                isPill ? "rounded-[var(--tone-radius-pill)]" : "rounded-[var(--tone-radius-md)]",
                size === "sm" ? "px-2 py-1" : "px-2.5 py-1.5",
                isDisabled
                  ? "cursor-not-allowed text-[var(--tone-ink-disabled)]"
                  : isActive
                    ? "cursor-pointer font-medium text-[var(--tone-ink)]"
                    : "cursor-pointer text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
              )}
            >
              <AnimatePresence initial={false}>
                {showHighlight && (
                  <motion.span
                    key="shared-highlight-bg"
                    layoutId={reduced ? undefined : `${groupId}-highlight`}
                    initial={mode === "instant" ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: fadeExitTransition }}
                    transition={glideTransition}
                    className={toneCn(
                      "pointer-events-none absolute inset-0",
                      isPill
                        ? isActive
                          ? "tone-glass-pill-active"
                          : "rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-hover)]"
                        : isActive
                          ? "rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-selected,var(--tone-bg-hover))]"
                          : "rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-hover)]"
                    )}
                  />
                )}
              </AnimatePresence>
              <span className="relative z-10 flex min-w-0 items-center gap-2">
                {item.icon && (
                  <span
                    className={toneCn(
                      "shrink-0",
                      isDisabled
                        ? "text-[var(--tone-ink-disabled)]"
                        : isActive || showHighlight
                          ? "text-[var(--tone-ink)]"
                          : "text-[var(--tone-ink-muted)]"
                    )}
                  >
                    {item.icon}
                  </span>
                )}
                <span className="truncate">{item.label}</span>
              </span>
              {item.meta && (
                <span className="relative z-10 shrink-0 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                  {item.meta}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </LayoutGroup>
  );
}
