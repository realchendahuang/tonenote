"use client";

import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import { resolveToneTransition, TONE_EXIT_TRANSITION, TONE_SPRING_SNAPPY } from "../motion-tokens";
import { useToneMotionMode } from "../runtime";

/**
 * Linear / Vercel style shared layoutId gliding hover background across lists, menus & navs.
 */
export function ToneHoverHighlight({
  items,
  activeId,
  onSelect,
  orientation = "vertical",
  className = "",
}: {
  items: ReadonlyArray<{
    id: string;
    label: React.ReactNode;
    meta?: React.ReactNode;
    icon?: React.ReactNode;
  }>;
  activeId?: string;
  onSelect?: (id: string) => void;
  orientation?: "vertical" | "horizontal";
  className?: string;
}) {
  const groupId = React.useId();
  const mode = useToneMotionMode();
  const reduced = mode !== "normal";
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);

  const glideTransition = resolveToneTransition(TONE_SPRING_SNAPPY, mode);
  const fadeExitTransition = resolveToneTransition(TONE_EXIT_TRANSITION, mode);

  return (
    <LayoutGroup id={groupId}>
      <div
        onMouseLeave={() => setHoveredId(null)}
        className={toneCn(
          orientation === "horizontal"
            ? "inline-flex items-center gap-0.5"
            : "flex flex-col gap-0.5",
          className
        )}
      >
        {items.map((item) => {
          const isHovered = hoveredId === item.id;
          const isActive = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onMouseEnter={() => setHoveredId(item.id)}
              onFocus={() => setHoveredId(item.id)}
              onBlur={() => setHoveredId((curr) => (curr === item.id ? null : curr))}
              onClick={() => onSelect?.(item.id)}
              className={toneCn(
                "tone-focus tone-touch-target relative flex cursor-pointer items-center justify-between gap-2.5 rounded-[var(--tone-radius-md)] px-2.5 py-1.5 text-start text-[length:var(--tone-text-caption)] transition-colors duration-[var(--tone-dur-micro)]",
                isActive
                  ? "font-medium text-[var(--tone-ink)]"
                  : "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
              )}
            >
              <AnimatePresence initial={false}>
                {isActive && (
                  <motion.span
                    key="active-bg"
                    layoutId={reduced ? undefined : `${groupId}-active`}
                    initial={mode === "instant" ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: fadeExitTransition }}
                    transition={glideTransition}
                    className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-hover)]"
                  />
                )}
              </AnimatePresence>
              <AnimatePresence initial={false}>
                {isHovered && !isActive && (
                  <motion.span
                    key="hover-bg"
                    layoutId={reduced ? undefined : `${groupId}-hover`}
                    initial={mode === "instant" ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: fadeExitTransition }}
                    transition={glideTransition}
                    className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-hover)]"
                  />
                )}
              </AnimatePresence>
              <span className="relative z-10 flex min-w-0 items-center gap-2">
                {item.icon && <span className="shrink-0 opacity-75">{item.icon}</span>}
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
