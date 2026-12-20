"use client";

import { Menu as BaseMenu } from "@base-ui/react/menu";
import { Menubar as BaseMenubar } from "@base-ui/react/menubar";
import { LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import type { ToneLocale } from "../format";
import { TONE_SPRING_SNAPPY } from "../motion-tokens";
import { toneMenuPopupConcentricStyle, useModalStack, useToneBasePortal } from "../portal";
import { ToneGlassSurfaceProvider, useToneLocale, useToneMotionTransition } from "../runtime";
import { renderToneBaseMenuItems, type ToneDropdownMenuItem } from "./dropdown-menu";

export interface ToneMenubarMenu {
  id: string;
  label: string;
  disabled?: boolean;
  items: ReadonlyArray<ToneDropdownMenuItem>;
}

export interface ToneMenubarProps {
  menus: ReadonlyArray<ToneMenubarMenu>;
  disabled?: boolean;
  loopFocus?: boolean;
  ariaLabel?: string;
  "aria-label"?: string;
  locale?: ToneLocale;
  className?: string;
}

/**
 * Desktop application menubar powered by `@base-ui/react/menubar` and `@base-ui/react/menu`.
 */
export const ToneMenubar = React.forwardRef<HTMLDivElement, ToneMenubarProps>(function ToneMenubar(
  {
    menus,
    disabled = false,
    loopFocus = true,
    ariaLabel,
    "aria-label": ariaLabelAttr,
    locale: localeProp,
    className = "",
  },
  ref
) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh" || locale === "zh-tw";
  const resolvedAriaLabel = ariaLabelAttr ?? ariaLabel ?? (isZh ? "菜单栏" : "Menubar");
  const menubarId = React.useId();
  const springTx = useToneMotionTransition(TONE_SPRING_SNAPPY);
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);
  const [openMenuId, setOpenMenuId] = React.useState<string | null>(null);
  const portal = useToneBasePortal();
  const { zIndex: popupZIndex } = useModalStack(openMenuId !== null, undefined, "floating");

  React.useEffect(() => {
    if (disabled) {
      setHoveredId(null);
      setOpenMenuId(null);
    }
  }, [disabled]);

  return (
    <LayoutGroup id={menubarId}>
      <div ref={ref} className={toneCn("inline-flex max-w-full min-w-0", className)}>
        <span ref={portal.probeRef} style={{ display: "none" }} aria-hidden="true" />
        <BaseMenubar
          disabled={disabled}
          loopFocus={loopFocus}
          aria-label={resolvedAriaLabel}
          onMouseLeave={() => setHoveredId(null)}
          style={{ fontFamily: "var(--tone-font-sans)" }}
          className="tone-no-scrollbar inline-flex max-w-full items-center gap-0.5 overflow-x-auto bg-transparent py-0.5"
        >
          {menus.map((menu) => {
            const isItemDisabled = Boolean(disabled || menu.disabled);
            const isHovered = hoveredId === menu.id && !isItemDisabled;
            return (
              <BaseMenu.Root
                key={menu.id}
                disabled={isItemDisabled}
                onOpenChange={(nextOpen) => {
                  setOpenMenuId((prev) => (nextOpen ? menu.id : prev === menu.id ? null : prev));
                }}
              >
                <BaseMenu.Trigger
                  disabled={isItemDisabled}
                  onMouseEnter={() => {
                    if (!isItemDisabled) setHoveredId(menu.id);
                  }}
                  className={toneCn(
                    "tone-pressable tone-focus tone-touch-target relative inline-flex h-[var(--tone-control-h-sm)] shrink-0 items-center rounded-[var(--tone-radius-md)] px-3 text-[length:var(--tone-text-caption)] font-medium whitespace-nowrap text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)] data-[popup-open]:bg-[var(--tone-bg-selected)] data-[popup-open]:text-[var(--tone-ink)] select-none",
                    isItemDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
                  )}
                >
                  {isHovered && (
                    <motion.span
                      layoutId={`${menubarId}-hover`}
                      layoutDependency={hoveredId}
                      transition={springTx}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-hover)]"
                    />
                  )}
                  <span className="relative z-10">{menu.label}</span>
                </BaseMenu.Trigger>
                <BaseMenu.Portal container={portal.container}>
                  <div
                    data-tone-portal-layer="true"
                    {...portal.attrs}
                    className={portal.className || undefined}
                    style={{
                      display: "contents",
                      ...(portal.inlineVars as React.CSSProperties),
                    }}
                  >
                    <BaseMenu.Positioner
                      side="bottom"
                      align="start"
                      sideOffset={6}
                      collisionPadding={8}
                      style={{ zIndex: popupZIndex }}
                    >
                      <BaseMenu.Popup
                        data-tone-floating-popup="true"
                        data-tone-glass-host=""
                        data-tone-glass-surface="true"
                        style={toneMenuPopupConcentricStyle}
                        className="tone-glass-floating tone-popup-motion relative max-w-[calc(100vw-16px)] min-w-[192px] overflow-visible rounded-[var(--tone-radius-lg)] border p-1.5 outline-none focus-visible:shadow-[var(--tone-shadow-focus)]"
                      >
                        <div className="tone-scrollbar relative z-10 max-h-[min(360px,calc(100dvh-96px))] overflow-y-auto overscroll-contain">
                          <ToneGlassSurfaceProvider tier="floating">
                            {renderToneBaseMenuItems(menu.items, portal, popupZIndex)}
                          </ToneGlassSurfaceProvider>
                        </div>
                      </BaseMenu.Popup>
                    </BaseMenu.Positioner>
                  </div>
                </BaseMenu.Portal>
              </BaseMenu.Root>
            );
          })}
        </BaseMenubar>
      </div>
    </LayoutGroup>
  );
});

ToneMenubar.displayName = "ToneMenubar";

export const Menubar = ToneMenubar;
export type MenubarMenu = ToneMenubarMenu;
export type MenubarProps = ToneMenubarProps;
