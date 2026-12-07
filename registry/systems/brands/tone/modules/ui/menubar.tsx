"use client";

import { Menu as BaseMenu } from "@base-ui/react/menu";
import { Menubar as BaseMenubar } from "@base-ui/react/menubar";
import * as React from "react";
import { toneCn } from "../cn";
import { ToneGlassSurfaceContext } from "../glass";
import { ToneLiquidLayer } from "../glass-liquid";
import { useToneBasePortal } from "../portal";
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
  className?: string;
}

/**
 * Desktop application menubar powered by `@base-ui/react/menubar` and `@base-ui/react/menu`.
 */
export function ToneMenubar({
  menus,
  disabled = false,
  loopFocus = true,
  ariaLabel = "Menubar",
  className = "",
}: ToneMenubarProps) {
  const portal = useToneBasePortal();

  return (
    <div className={toneCn("inline-flex", className)}>
      <span ref={portal.probeRef} style={{ display: "none" }} aria-hidden="true" />
      <BaseMenubar
        disabled={disabled}
        loopFocus={loopFocus}
        aria-label={ariaLabel}
        style={{ fontFamily: "var(--tone-font-sans)" }}
        className="inline-flex items-center gap-0.5 rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-[3px]"
      >
        {menus.map((menu) => (
          <BaseMenu.Root key={menu.id} disabled={Boolean(disabled || menu.disabled)}>
            <BaseMenu.Trigger
              disabled={Boolean(disabled || menu.disabled)}
              className={toneCn(
                "tone-pressable tone-focus inline-flex h-[calc(var(--tone-control-h-md)-8px)] items-center rounded-[var(--tone-radius-sm)] px-2.5 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-secondary)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] data-[popup-open]:bg-[var(--tone-bg-selected)] data-[popup-open]:text-[var(--tone-ink)] select-none",
                disabled || menu.disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
              )}
            >
              {menu.label}
            </BaseMenu.Trigger>
            <BaseMenu.Portal container={portal.container}>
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
                <BaseMenu.Positioner
                  side="bottom"
                  align="start"
                  sideOffset={6}
                  collisionPadding={8}
                  data-tone-glass-skip=""
                  style={{ zIndex: "var(--tone-z-popover, 60)" }}
                >
                  <BaseMenu.Popup
                    data-tone-glass-skip=""
                    data-tone-glass-host=""
                    data-tone-glass-shadow="css"
                    data-tone-glass-preset="dialog"
                    data-tone-glass-surface="true"
                    style={{ fontFamily: "var(--tone-font-sans)" }}
                    className="tone-glass-floating tone-popup-motion relative min-w-[192px] overflow-visible rounded-[22px] border p-1.5 outline-none"
                  >
                    <ToneLiquidLayer preset="dialog" />
                    <div className="relative z-10">
                      <ToneGlassSurfaceContext.Provider value={true}>
                        {renderToneBaseMenuItems(menu.items, portal)}
                      </ToneGlassSurfaceContext.Provider>
                    </div>
                  </BaseMenu.Popup>
                </BaseMenu.Positioner>
              </div>
            </BaseMenu.Portal>
          </BaseMenu.Root>
        ))}
      </BaseMenubar>
    </div>
  );
}

export const Menubar = ToneMenubar;
export type MenubarMenu = ToneMenubarMenu;
export type MenubarProps = ToneMenubarProps;
