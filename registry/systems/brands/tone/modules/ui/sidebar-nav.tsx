"use client";

import { ChevronRight } from "lucide-react";
import { LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import type { ToneLocale } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import { resolveToneTransition, TONE_SPRING_SNAPPY } from "../motion-tokens";
import { useToneLocale, useToneMotionMode } from "../runtime";
import { TonePopover } from "./popover";
import { ToneCollapse } from "./presence";
import { ToneTooltip, ToneTooltipProvider } from "./tooltip";

export interface ToneSidebarNavItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
  children?: ReadonlyArray<{ id: string; label: string; badge?: string | number }>;
}

export interface ToneSidebarNavGroup {
  label?: string;
  items: ReadonlyArray<ToneSidebarNavItem>;
}

export type ToneSidebarNavVariant = "default" | "compact" | "inset";

export function ToneSidebarNav({
  groups,
  activeId,
  onSelect,
  collapsed = false,
  variant = "default",
  ariaLabel,
  locale: localeProp,
  className = "",
}: {
  groups: ReadonlyArray<ToneSidebarNavGroup>;
  activeId: string;
  onSelect: (id: string) => void;
  collapsed?: boolean;
  /** Visual density and surface framing: `default`, denser `compact`, or recessed `inset`. */
  variant?: ToneSidebarNavVariant;
  ariaLabel?: string;
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh" || locale === "zh-tw";
  const isCompact = variant === "compact";
  const isInset = variant === "inset";
  const [expanded, setExpanded] = React.useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const grp of groups) {
      for (const item of grp.items) {
        if (item.children?.some((child) => child.id === activeId)) {
          initial[item.id] = true;
        }
      }
    }
    return initial;
  });
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);
  const [flyoutId, setFlyoutId] = React.useState<string | null>(null);
  const motionMode = useToneMotionMode();
  const isNormalMotion = motionMode === "normal";
  const springTx = resolveToneTransition(TONE_SPRING_SNAPPY, motionMode);
  const navId = React.useId();

  React.useEffect(() => {
    for (const grp of groups) {
      for (const item of grp.items) {
        if (item.children?.some((child) => child.id === activeId)) {
          setExpanded((prev) => (prev[item.id] ? prev : { ...prev, [item.id]: true }));
        }
      }
    }
  }, [activeId, groups]);

  const navBody = (
    <LayoutGroup id={navId}>
      <nav
        aria-label={ariaLabel ?? (isZh ? "侧边栏导航" : "Sidebar navigation")}
        data-variant={variant}
        onMouseLeave={() => setHoveredId(null)}
        className={toneCn(
          isCompact ? "space-y-2.5" : "space-y-4",
          isInset && "rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] p-2",
          className
        )}
      >
        {groups.map((grp, gIdx) => (
          <div key={grp.label ?? gIdx} className={isCompact ? "space-y-0.5" : "space-y-1"}>
            {grp.label && !collapsed && (
              <div
                className={toneCn(
                  "pb-1 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]",
                  isCompact ? "px-2" : "px-2.5"
                )}
              >
                {grp.label}
              </div>
            )}
            <div className="space-y-0.5">
              {grp.items.map((item) => {
                const hasChildren = Boolean(item.children && item.children.length > 0);
                const isOpen = expanded[item.id] ?? false;
                const isActive =
                  item.id === activeId ||
                  Boolean(item.children?.some((child) => child.id === activeId));
                const isHovered = hoveredId === item.id;

                const subGroupId = `${navId}-sub-${item.id}`;
                const buttonEl = (
                  <button
                    type="button"
                    aria-label={collapsed ? item.label : undefined}
                    aria-current={item.id === activeId && !hasChildren ? "page" : undefined}
                    aria-expanded={hasChildren && !collapsed ? isOpen : undefined}
                    aria-controls={hasChildren && !collapsed ? subGroupId : undefined}
                    onMouseEnter={() => setHoveredId(item.id)}
                    onClick={() => {
                      if (hasChildren && !collapsed) {
                        setExpanded((prev) => ({ ...prev, [item.id]: !prev[item.id] }));
                      } else if (!hasChildren || !collapsed) {
                        onSelect(item.id);
                      }
                    }}
                    className={toneCn(
                      "tone-pressable tone-press-card tone-chevron-host tone-focus relative flex w-full cursor-pointer items-center rounded-[var(--tone-radius-md)] font-medium",
                      isCompact
                        ? "text-[length:var(--tone-text-sm)]"
                        : "text-[length:var(--tone-text-caption)]",
                      collapsed
                        ? "tone-touch-target h-[calc(var(--tone-control-h)-4px)] justify-center px-0"
                        : isCompact
                          ? "justify-between gap-2 px-2 py-[calc(var(--tone-row-py)*0.45)]"
                          : "justify-between gap-2 px-2.5 py-[calc(var(--tone-row-py)*0.65)]",
                      isActive
                        ? "text-[var(--tone-ink)]"
                        : "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={isNormalMotion ? `${navId}-active` : undefined}
                        transition={springTx}
                        className={toneCn(
                          "tone-nav-item-active pointer-events-none absolute inset-0",
                          isInset &&
                            "border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]"
                        )}
                      />
                    )}
                    {isHovered && !isActive && (
                      <motion.span
                        layoutId={isNormalMotion ? `${navId}-hover` : undefined}
                        transition={springTx}
                        className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-hover)]"
                      />
                    )}
                    <span className="relative z-10 flex min-w-0 items-center gap-2">
                      {item.icon && (
                        <span
                          className={`shrink-0 ${isActive ? "text-[var(--tone-ink)]" : "text-[var(--tone-ink-muted)]"}`}
                        >
                          {item.icon}
                        </span>
                      )}
                      {!collapsed && <span className="truncate">{item.label}</span>}
                    </span>
                    {!collapsed && (
                      <span className="relative z-10 flex shrink-0 items-center gap-1.5">
                        {item.badge !== undefined && (
                          <span className="tone-tabular inline-flex items-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-secondary)]">
                            {item.badge}
                          </span>
                        )}
                        {hasChildren && (
                          <span
                            data-tone-chevron="quarter"
                            className="tone-chevron inline-flex text-[var(--tone-ink-faint)]"
                          >
                            <ChevronRight
                              size={13}
                              strokeWidth={TONE_ICON_STROKE}
                              absoluteStrokeWidth
                              className="tone-rtl-flip"
                            />
                          </span>
                        )}
                      </span>
                    )}
                  </button>
                );

                return (
                  <div key={item.id}>
                    {collapsed ? (
                      hasChildren ? (
                        <TonePopover
                          open={flyoutId === item.id}
                          onOpenChange={(nextOpen) => setFlyoutId(nextOpen ? item.id : null)}
                          side="right"
                          align="start"
                          sideOffset={10}
                          className="w-48 p-1.5"
                          trigger={buttonEl}
                        >
                          <div className="space-y-0.5">
                            <div className="px-2 py-1 text-[length:var(--tone-text-sm)] font-semibold text-[var(--tone-ink-muted)]">
                              {item.label}
                            </div>
                            {item.children!.map((sub) => {
                              const subActive = sub.id === activeId;
                              return (
                                <button
                                  key={sub.id}
                                  type="button"
                                  data-slot="sidebar-nav-item"
                                  aria-current={subActive ? "page" : undefined}
                                  onClick={() => {
                                    onSelect(sub.id);
                                    setFlyoutId(null);
                                  }}
                                  className={toneCn(
                                    "tone-pressable tone-press-card tone-focus tone-touch-target flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-md)] px-2 py-1.5 text-start text-[length:var(--tone-text-sm)]",
                                    subActive
                                      ? "tone-nav-item-active"
                                      : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                                  )}
                                >
                                  <span className="truncate">{sub.label}</span>
                                  {sub.badge !== undefined && (
                                    <span className="tone-tabular text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                                      {sub.badge}
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </TonePopover>
                      ) : (
                        <ToneTooltip content={item.label} side="right">
                          {buttonEl}
                        </ToneTooltip>
                      )
                    ) : (
                      buttonEl
                    )}

                    {hasChildren && !collapsed && (
                      <ToneCollapse open={isOpen} unmountOnExit id={subGroupId}>
                        <div className="ms-4 mt-0.5 space-y-0.5 border-s border-[var(--tone-border)] ps-2.5">
                          {item.children!.map((sub) => {
                            const subActive = sub.id === activeId;
                            return (
                              <button
                                key={sub.id}
                                type="button"
                                data-slot="sidebar-nav-item"
                                aria-current={subActive ? "page" : undefined}
                                onClick={() => onSelect(sub.id)}
                                className={toneCn(
                                  "tone-pressable tone-press-card tone-focus tone-touch-target flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-md)] px-2 py-[calc(var(--tone-row-py)*0.45)] text-start text-[length:var(--tone-text-sm)]",
                                  subActive
                                    ? isInset
                                      ? "tone-nav-item-active border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]"
                                      : "tone-nav-item-active"
                                    : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                                )}
                              >
                                <span className="truncate">{sub.label}</span>
                                {sub.badge !== undefined && (
                                  <span className="tone-tabular text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                                    {sub.badge}
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </ToneCollapse>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    </LayoutGroup>
  );

  return collapsed ? <ToneTooltipProvider>{navBody}</ToneTooltipProvider> : navBody;
}

export const SidebarNav = ToneSidebarNav;
export type SidebarNavVariant = ToneSidebarNavVariant;
