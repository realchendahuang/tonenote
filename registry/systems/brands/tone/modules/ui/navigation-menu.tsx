"use client";

import { NavigationMenu as BaseNavigationMenu } from "@base-ui/react/navigation-menu";
import { ChevronDown } from "lucide-react";
import { LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import { sanitizeToneSafeHref, type ToneLocale } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import { TONE_SPRING_SNAPPY } from "../motion-tokens";
import { useModalStack, useToneBasePortal } from "../portal";
import { ToneGlassSurfaceProvider, useToneLocale, useToneMotionTransition } from "../runtime";

export interface ToneNavigationLinkItem {
  id?: string;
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
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  sideOffset?: number;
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
    {
      items,
      side = "bottom",
      align = "start",
      sideOffset = 8,
      ariaLabel,
      "aria-label": ariaLabelAttr,
      locale: localeProp,
      className = "",
    },
    ref
  ) {
    const locale = useToneLocale(localeProp);
    const isZh = locale === "zh" || locale === "zh-tw";
    const resolvedAriaLabel = ariaLabelAttr ?? ariaLabel ?? (isZh ? "主导航" : "Main navigation");
    const navId = React.useId();
    const springTx = useToneMotionTransition(TONE_SPRING_SNAPPY);
    const [hoveredId, setHoveredId] = React.useState<string | null>(null);
    const [activeValue, setActiveValue] = React.useState<string | null>(null);
    const portal = useToneBasePortal();
    const { zIndex: popupZIndex } = useModalStack(activeValue !== null, undefined, "floating");

    return (
      <LayoutGroup id={navId}>
        <div ref={ref} className={toneCn("relative inline-flex max-w-full min-w-0", className)}>
          <span ref={portal.probeRef} style={{ display: "none" }} aria-hidden="true" />
          <BaseNavigationMenu.Root
            value={activeValue}
            onValueChange={(next) => setActiveValue(typeof next === "string" ? next : null)}
            aria-label={resolvedAriaLabel}
            style={{ fontFamily: "var(--tone-font-sans)" }}
            className="max-w-full min-w-0"
          >
            <BaseNavigationMenu.List
              onMouseLeave={() => setHoveredId(null)}
              className="tone-no-scrollbar m-0 flex max-w-full list-none items-center gap-1 overflow-x-auto p-0"
            >
              {items.map((item) => {
                const hasPanel = Boolean((item.links && item.links.length > 0) || item.content);
                const isHovered = hoveredId === item.id;
                if (!hasPanel) {
                  const safeItemHref = sanitizeToneSafeHref(item.href);
                  const isRealLink = Boolean(safeItemHref && safeItemHref !== "#");
                  return (
                    <BaseNavigationMenu.Item key={item.id}>
                      {isRealLink ? (
                        <BaseNavigationMenu.Link
                          href={safeItemHref}
                          onMouseEnter={() => setHoveredId(item.id)}
                          onClick={() => item.onSelect?.()}
                          className="tone-pressable tone-focus tone-touch-target relative inline-flex h-[var(--tone-control-h-sm)] shrink-0 items-center rounded-[var(--tone-radius-md)] px-3 text-[length:var(--tone-text-caption)] font-medium whitespace-nowrap text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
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
                      ) : (
                        <button
                          type="button"
                          onMouseEnter={() => setHoveredId(item.id)}
                          onClick={() => item.onSelect?.()}
                          className="tone-pressable tone-focus tone-touch-target relative inline-flex h-[var(--tone-control-h-sm)] shrink-0 cursor-pointer items-center rounded-[var(--tone-radius-md)] px-3 text-[length:var(--tone-text-caption)] font-medium whitespace-nowrap text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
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
                        </button>
                      )}
                    </BaseNavigationMenu.Item>
                  );
                }

                return (
                  <BaseNavigationMenu.Item key={item.id} value={item.id}>
                    <BaseNavigationMenu.Trigger
                      onMouseEnter={() => setHoveredId(item.id)}
                      className="tone-pressable tone-focus tone-touch-target group relative inline-flex h-[var(--tone-control-h-sm)] shrink-0 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-md)] px-3 text-[length:var(--tone-text-caption)] font-medium whitespace-nowrap text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)] data-[popup-open]:bg-[var(--tone-bg-selected)] data-[popup-open]:text-[var(--tone-ink)]"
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
                          {item.links?.map((link, linkIdx) => {
                            const safeLinkHref = sanitizeToneSafeHref(link.href);
                            const isRealLink = Boolean(safeLinkHref && safeLinkHref !== "#");
                            const innerLink = (
                              <>
                                {link.icon && (
                                  <span className="mt-0.5 inline-flex shrink-0 text-[var(--tone-ink-muted)]">
                                    {link.icon}
                                  </span>
                                )}
                                <span className="min-w-0 flex-1 space-y-0.5">
                                  <span className="flex items-center gap-1.5 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]">
                                    <span className="truncate">{link.title}</span>
                                    {link.badge && (
                                      <span className="inline-flex shrink-0 items-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-muted)]">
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
                              </>
                            );
                            return (
                              <li key={link.id ?? link.href ?? `${link.title}-${linkIdx}`}>
                                {isRealLink ? (
                                  <BaseNavigationMenu.Link
                                    href={safeLinkHref}
                                    onClick={() => link.onSelect?.()}
                                    className="tone-focus flex w-full items-start gap-2.5 rounded-[var(--tone-radius-concentric)] p-2.5 text-start transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-hover)]"
                                  >
                                    {innerLink}
                                  </BaseNavigationMenu.Link>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => link.onSelect?.()}
                                    className="tone-focus flex w-full cursor-pointer items-start gap-2.5 rounded-[var(--tone-radius-concentric)] p-2.5 text-start transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-hover)]"
                                  >
                                    {innerLink}
                                  </button>
                                )}
                              </li>
                            );
                          })}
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
                {...portal.attrs}
                className={portal.className || undefined}
                style={{
                  display: "contents",
                  ...(portal.inlineVars as React.CSSProperties),
                }}
              >
                <BaseNavigationMenu.Positioner
                  side={side}
                  align={align}
                  sideOffset={sideOffset}
                  collisionPadding={12}
                  style={{ zIndex: popupZIndex }}
                >
                  <BaseNavigationMenu.Popup
                    data-tone-floating-popup="true"
                    data-tone-glass-host=""
                    data-tone-glass-surface="true"
                    style={
                      {
                        fontFamily: "var(--tone-font-sans)",
                        "--tone-parent-radius": "var(--tone-radius-lg)",
                        "--tone-parent-pad": "8px",
                        "--tone-radius-concentric":
                          "min(var(--tone-radius-lg), max(calc(var(--tone-radius-lg) - 8px), var(--tone-radius-sm)))",
                      } as React.CSSProperties
                    }
                    className="tone-glass-floating tone-popup-motion tone-nav-popup relative max-w-[calc(100vw-16px)] overflow-visible rounded-[var(--tone-radius-lg)] border text-[var(--tone-ink)] outline-none focus-visible:shadow-[var(--tone-shadow-focus)]"
                  >
                    <ToneGlassSurfaceProvider tier="floating">
                      <BaseNavigationMenu.Viewport className="tone-scrollbar relative z-10 max-h-[min(360px,calc(100dvh-96px))] overflow-y-auto overscroll-contain rounded-[inherit]" />
                    </ToneGlassSurfaceProvider>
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
