"use client";

import { NavigationMenu as BaseNavigationMenu } from "@base-ui/react/navigation-menu";
import { ChevronDown } from "lucide-react";
import { LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import type { ToneLocale } from "../format";
import { ToneGlassSurfaceContext } from "../glass";
import { TONE_ICON_STROKE } from "../icons";
import { TONE_REDUCED_TRANSITION, TONE_SPRING_SNAPPY } from "../motion-tokens";
import { useReducedMotion, useToneBasePortal, useToneLocale } from "../portal";

export interface ToneNavigationLinkItem {
  title: string;
  href?: string;
  description?: string;
  icon?: React.ReactNode;
  badge?: string;
  onSelect?: () => void;
}

export interface ToneNavigationMenuItem {
  id: string;
  label: string;
  href?: string;
  onSelect?: () => void;
  links?: ReadonlyArray<ToneNavigationLinkItem>;
  content?: React.ReactNode;
  columns?: 1 | 2;
}

export interface ToneNavigationMenuProps {
  items: ReadonlyArray<ToneNavigationMenuItem>;
  ariaLabel?: string;
  "aria-label"?: string;
  locale?: ToneLocale;
  className?: string;
}

/**
 * Rich desktop navigation menu powered by `@base-ui/react/navigation-menu` with overlay glass dropdown panels.
 */
export const ToneNavigationMenu = React.forwardRef<HTMLDivElement, ToneNavigationMenuProps>(
  function ToneNavigationMenu(
    { items, ariaLabel, "aria-label": ariaLabelAttr, locale: localeProp, className = "" },
    ref
  ) {
    const locale = useToneLocale(localeProp);
    const isZh = locale === "zh";
    const resolvedAriaLabel = ariaLabelAttr ?? ariaLabel ?? (isZh ? "主导航" : "Main navigation");
    const navId = React.useId();
    const reduced = useReducedMotion();
    const springTx = reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_SNAPPY;
    const [hoveredId, setHoveredId] = React.useState<string | null>(null);
    const portal = useToneBasePortal();

    return (
      <LayoutGroup id={navId}>
        <div ref={ref} className={toneCn("relative inline-flex", className)}>
          <span ref={portal.probeRef} style={{ display: "none" }} aria-hidden="true" />
          <BaseNavigationMenu.Root
            aria-label={resolvedAriaLabel}
            style={{ fontFamily: "var(--tone-font-sans)" }}
          >
            <BaseNavigationMenu.List
              onMouseLeave={() => setHoveredId(null)}
              className="m-0 flex list-none items-center gap-1 p-0"
            >
              {items.map((item) => {
                const hasPanel = Boolean((item.links && item.links.length > 0) || item.content);
                const isHovered = hoveredId === item.id;
                if (!hasPanel) {
                  return (
                    <BaseNavigationMenu.Item key={item.id}>
                      <BaseNavigationMenu.Link
                        href={item.href ?? "#"}
                        onMouseEnter={() => setHoveredId(item.id)}
                        onClick={(e) => {
                          if (item.onSelect) {
                            if (!item.href || item.href === "#") e.preventDefault();
                            item.onSelect();
                          }
                        }}
                        className="tone-pressable tone-focus relative inline-flex h-[var(--tone-control-h-sm)] items-center rounded-[var(--tone-radius-md)] px-3 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-secondary)] transition-colors hover:text-[var(--tone-ink)]"
                      >
                        {isHovered && (
                          <motion.span
                            layoutId={`${navId}-hover`}
                            layoutDependency={hoveredId}
                            transition={springTx}
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-hover)]"
                          />
                        )}
                        <span className="relative z-10">{item.label}</span>
                      </BaseNavigationMenu.Link>
                    </BaseNavigationMenu.Item>
                  );
                }

                return (
                  <BaseNavigationMenu.Item key={item.id} value={item.id}>
                    <BaseNavigationMenu.Trigger
                      onMouseEnter={() => setHoveredId(item.id)}
                      className="tone-pressable tone-focus group relative inline-flex h-[var(--tone-control-h-sm)] cursor-pointer items-center gap-1 rounded-[var(--tone-radius-md)] px-3 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-secondary)] transition-colors hover:text-[var(--tone-ink)] data-[popup-open]:bg-[var(--tone-bg-hover)] data-[popup-open]:text-[var(--tone-ink)]"
                    >
                      {isHovered && (
                        <motion.span
                          layoutId={`${navId}-hover`}
                          layoutDependency={hoveredId}
                          transition={springTx}
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-hover)]"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                      <BaseNavigationMenu.Icon className="relative z-10 inline-flex text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-control)] group-data-[popup-open]:rotate-180">
                        <ChevronDown size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                      </BaseNavigationMenu.Icon>
                    </BaseNavigationMenu.Trigger>
                    <BaseNavigationMenu.Content className="tone-nav-content p-2">
                      {item.content ?? (
                        <ul
                          className={toneCn(
                            "m-0 grid list-none gap-1 p-0",
                            item.columns === 2 || (item.links && item.links.length > 3)
                              ? "w-[min(460px,calc(100vw-32px))] grid-cols-1 sm:grid-cols-2"
                              : "w-[min(280px,calc(100vw-32px))] grid-cols-1"
                          )}
                        >
                          {item.links?.map((link) => (
                            <li key={link.title}>
                              <BaseNavigationMenu.Link
                                href={link.href ?? "#"}
                                onClick={(e) => {
                                  if (link.onSelect) {
                                    if (!link.href || link.href === "#") e.preventDefault();
                                    link.onSelect();
                                  }
                                }}
                                className="tone-focus flex items-start gap-2.5 rounded-[var(--tone-radius-md)] p-2.5 text-left transition-colors hover:bg-[var(--tone-bg-hover)]"
                              >
                                {link.icon && (
                                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)]">
                                    {link.icon}
                                  </span>
                                )}
                                <span className="min-w-0 flex-1 space-y-0.5">
                                  <span className="flex items-center gap-1.5 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]">
                                    <span className="truncate">{link.title}</span>
                                    {link.badge && (
                                      <span className="inline-flex items-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-muted)]">
                                        {link.badge}
                                      </span>
                                    )}
                                  </span>
                                  {link.description && (
                                    <span className="block text-[length:var(--tone-text-caption)] leading-relaxed text-[var(--tone-ink-muted)]">
                                      {link.description}
                                    </span>
                                  )}
                                </span>
                              </BaseNavigationMenu.Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </BaseNavigationMenu.Content>
                  </BaseNavigationMenu.Item>
                );
              })}
            </BaseNavigationMenu.List>

            <BaseNavigationMenu.Portal container={portal.container}>
              <div
                data-tone-portal-layer="true"
                data-tone-glass-skip=""
                {...portal.attrs}
                className={portal.className || undefined}
                style={{
                  display: "contents",
                  ...(portal.inlineVars as React.CSSProperties),
                }}
              >
                <BaseNavigationMenu.Positioner
                  side="bottom"
                  align="start"
                  sideOffset={10}
                  collisionPadding={12}
                  data-tone-glass-skip=""
                  style={{ zIndex: "var(--tone-z-popover, 60)" }}
                >
                  <BaseNavigationMenu.Popup
                    data-tone-glass-skip=""
                    data-tone-glass-host=""
                    data-tone-glass-shadow="css"
                    data-tone-glass-preset="dialog"
                    data-tone-glass-surface="true"
                    style={{ fontFamily: "var(--tone-font-sans)" }}
                    className="tone-glass-floating tone-popup-motion tone-nav-popup relative overflow-visible rounded-[var(--tone-radius-lg)] border text-[var(--tone-ink)] outline-none"
                  >
                    <BaseNavigationMenu.Arrow className="relative z-10 flex transition-[left,transform] duration-200 ease-[var(--tone-ease-out)] data-[side=bottom]:top-[-5px] data-[side=top]:bottom-[-5px] data-[side=top]:rotate-180">
                      <span
                        aria-hidden="true"
                        className="block h-2.5 w-2.5 rotate-45 rounded-[1.5px] border-t border-l border-[var(--tone-border)] bg-[var(--tone-bg-surface)]"
                      />
                    </BaseNavigationMenu.Arrow>
                    <ToneGlassSurfaceContext.Provider value={true}>
                      <BaseNavigationMenu.Viewport className="relative z-10 overflow-hidden rounded-[inherit]" />
                    </ToneGlassSurfaceContext.Provider>
                  </BaseNavigationMenu.Popup>
                </BaseNavigationMenu.Positioner>
              </div>
            </BaseNavigationMenu.Portal>
          </BaseNavigationMenu.Root>
        </div>
      </LayoutGroup>
    );
  }
);

ToneNavigationMenu.displayName = "ToneNavigationMenu";

export const NavigationMenu = ToneNavigationMenu;
export type NavigationMenuItem = ToneNavigationMenuItem;
export type NavigationLinkItem = ToneNavigationLinkItem;
export type NavigationMenuProps = ToneNavigationMenuProps;
