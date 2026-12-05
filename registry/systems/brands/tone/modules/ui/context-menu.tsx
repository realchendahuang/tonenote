"use client";

import { ContextMenu as BaseContextMenu } from "@base-ui/react/context-menu";
import * as React from "react";
import { toneCn } from "../cn";
import { ToneGlassSurfaceContext } from "../glass";
import { useToneBasePortal } from "../portal";
import { renderToneBaseMenuItems, type ToneDropdownMenuItem } from "./dropdown-menu";

/**
 * 10. ToneContextMenu — Right-click cursor-anchored menu backed by `@base-ui/react/context-menu`,
 * with safe-triangle submenus, keyboard typeahead, roving tabindex, and viewport clamping.
 */
export function ToneContextMenu({
  items,
  children,
  className = "",
}: {
  items: ReadonlyArray<ToneDropdownMenuItem>;
  children: React.ReactNode;
  className?: string;
}) {
  const insideGlass = React.useContext(ToneGlassSurfaceContext);
  const portal = useToneBasePortal();

  return (
    <BaseContextMenu.Root>
      <span ref={portal.probeRef} style={{ display: "none" }} aria-hidden="true" />
      <BaseContextMenu.Trigger className={toneCn("relative", className)}>
        {children}
      </BaseContextMenu.Trigger>
      <BaseContextMenu.Portal container={portal.container}>
        <div
          data-tone-portal-layer="true"
          {...portal.attrs}
              className={portal.className || undefined}
              style={{
            display: "contents",
            ...(portal.inlineVars as React.CSSProperties),
          }}
        >
          <BaseContextMenu.Positioner
            collisionPadding={8}
            style={{ zIndex: "var(--tone-z-popover, 60)" }}
          >
            <BaseContextMenu.Popup
              data-tone-surface={insideGlass ? "solid" : undefined}
              data-tone-glass-surface={!insideGlass ? "true" : undefined}
              style={{ fontFamily: "var(--tone-font-sans)" }}
              className="tone-chrome-glass tone-popup-motion min-w-[184px] rounded-[var(--tone-radius-lg)] border p-1 outline-none"
            >
              <ToneGlassSurfaceContext.Provider value={true}>
                {renderToneBaseMenuItems(items, portal, insideGlass)}
              </ToneGlassSurfaceContext.Provider>
            </BaseContextMenu.Popup>
          </BaseContextMenu.Positioner>
        </div>
      </BaseContextMenu.Portal>
    </BaseContextMenu.Root>
  );
}

export const ContextMenu = ToneContextMenu;
