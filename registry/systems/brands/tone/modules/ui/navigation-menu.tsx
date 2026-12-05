"use client";

import { NavigationMenu as BaseNavigationMenu } from "@base-ui/react/navigation-menu";
import { ChevronDown } from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import { ToneGlassSurfaceContext } from "../glass";
import { TONE_ICON_STROKE } from "../icons";
import { useToneBasePortal } from "../portal";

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
  className?: string;
}

/**
 * Rich desktop navigation menu powered by `@base-ui/react/navigation-menu` with Liquid Glass dropdown panels.
 */
export function ToneNavigationMenu({
  items,
  ariaLabel = "Main navigation",
  className = "",
}: ToneNavigationMenuProps) {
  const insideGlass = React.useContext(ToneGlassSurfaceContext);
  const portal = useToneBasePortal();

  return (
    <div className={toneCn("relative inline-flex", className)}>
      <span ref={portal.probeRef} style={{ display: "none" }} aria-hidden="true" />
      <BaseNavigationMenu.Root
        aria-label={ariaLabel}
        style={{ fontFamily: "var(--tone-font-sans)" }}
      >
        <BaseNavigationMenu.List className="m-0 flex list-none items-center gap-1 p-0">
          {items.map((item) => {
            const hasPanel = Boolean((item.links && item.links.length > 0) || item.content);
            if (!hasPanel) {
              return (
                <BaseNavigationMenu.Item key={item.id}>
                  <BaseNavigationMenu.Link
                    href={item.href ?? "#"}
                    onClick={(e) => {
                      if (item.onSelect) {
                        if (!item.href || item.href === "#") e.preventDefault();
                        item.onSelect();
                      }
                    }}
                    className="tone-pressable tone-focus inline-flex h-[var(--tone-control-h-sm)] items-center rounded-[var(--tone-radius-md)] px-3 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-secondary)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                  >
                    {item.label}
                  </BaseNavigationMenu.Link>
                </BaseNavigationMenu.Item>
              );
            }

            return (
              <BaseNavigationMenu.Item key={item.id} value={item.id}>
                <BaseNavigationMenu.Trigger className="tone-pressable tone-focus group inline-flex h-[var(--tone-control-h-sm)] cursor-pointer items-center gap-1 rounded-[var(--tone-radius-md)] px-3 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-secondary)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] data-[popup-open]:bg-[var(--tone-bg-hover)] data-[popup-open]:text-[var(--tone-ink)]">
                  <span>{item.label}</span>
                  <BaseNavigationMenu.Icon className="inline-flex text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-control)] group-data-[popup-open]:rotate-180">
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
                                  <span className="rounded-[var(--tone-radius-xs)] bg-[var(--tone-bg-muted)] px-1.5 py-0.5 text-[length:var(--tone-text-2xs)] font-medium text-[var(--tone-ink-muted)]">
                                    {link.badge}
                                  </span>
                                )}
                              </span>
                              {link.description && (
                                <span className="block text-[length:var(--tone-text-xs)] leading-relaxed text-[var(--tone-ink-muted)]">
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
              style={{ zIndex: "var(--tone-z-popover, 60)" }}
            >
              <BaseNavigationMenu.Popup
                data-tone-surface={insideGlass ? "solid" : undefined}
                data-tone-glass-surface={!insideGlass ? "true" : undefined}
                style={{ fontFamily: "var(--tone-font-sans)" }}
                className="tone-chrome-glass tone-popup-motion tone-nav-popup relative overflow-visible rounded-[var(--tone-radius-xl)] border text-[var(--tone-ink)] outline-none"
              >
                <BaseNavigationMenu.Arrow className="flex transition-[left,transform] duration-200 ease-[var(--tone-ease-out)] data-[side=bottom]:top-[-7px] data-[side=top]:bottom-[-7px] data-[side=top]:rotate-180">
                  <svg width="16" height="8" viewBox="0 0 16 8" fill="none" aria-hidden="true">
                    <path
                      d="M1 8L7.29 1.71C7.68 1.32 8.32 1.32 8.71 1.71L15 8"
                      fill="var(--tone-bg-popover)"
                      stroke="var(--tone-border)"
                      strokeWidth="1"
                    />
                  </svg>
                </BaseNavigationMenu.Arrow>
                <ToneGlassSurfaceContext.Provider value={true}>
                  <BaseNavigationMenu.Viewport className="relative overflow-hidden rounded-[inherit]" />
                </ToneGlassSurfaceContext.Provider>
              </BaseNavigationMenu.Popup>
            </BaseNavigationMenu.Positioner>
          </div>
        </BaseNavigationMenu.Portal>
      </BaseNavigationMenu.Root>
    </div>
  );
}

export const NavigationMenu = ToneNavigationMenu;
export type NavigationMenuItem = ToneNavigationMenuItem;
export type NavigationLinkItem = ToneNavigationLinkItem;
export type NavigationMenuProps = ToneNavigationMenuProps;
