"use client";

import { ContextMenu as BaseContextMenu } from "@base-ui/react/context-menu";
import * as React from "react";
import { toneCn } from "../cn";
import { ToneGlassSurfaceContext } from "../glass";
import { ToneLiquidPopup } from "../glass-liquid";
import { triggerToneHaptic, useToneBasePortal, useToneIsMobile, useToneLocale } from "../portal";
import {
  renderToneBaseMenuItems,
  renderToneMobileMenuSheetItems,
  type ToneDropdownMenuItem,
} from "./dropdown-menu";
import { ToneSheet } from "./sheet";

/**
 * 10. ToneContextMenu — Right-click cursor-anchored menu backed by `@base-ui/react/context-menu`,
 * with safe-triangle submenus, keyboard typeahead, roving tabindex, viewport clamping,
 * and automatic mobile long-press / contextmenu bottom `ToneSheet` action sheet fallback.
 */
export function ToneContextMenu({
  items,
  children,
  mobileSheet = true,
  mobileTitle,
  forceMobileSheet = false,
  locale: localeProp,
  className = "",
}: {
  items: ReadonlyArray<ToneDropdownMenuItem>;
  children: React.ReactNode;
  mobileSheet?: boolean;
  mobileTitle?: string;
  forceMobileSheet?: boolean;
  locale?: "zh" | "en";
  className?: string;
}) {
  const portal = useToneBasePortal();
  const isMobile = useToneIsMobile();
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const useSheet = Boolean(forceMobileSheet || (mobileSheet && isMobile));
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const longPressTimerRef = React.useRef<number | null>(null);

  const clearLongPress = React.useCallback(() => {
    if (longPressTimerRef.current !== null && typeof window !== "undefined") {
      window.clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
  }, []);

  React.useEffect(() => clearLongPress, [clearLongPress]);

  if (useSheet) {
    return (
      <>
        <div
          onContextMenu={(e) => {
            e.preventDefault();
            triggerToneHaptic("impact-light");
            setSheetOpen(true);
          }}
          onTouchStart={() => {
            clearLongPress();
            if (typeof window !== "undefined") {
              longPressTimerRef.current = window.setTimeout(() => {
                triggerToneHaptic("impact-medium");
                setSheetOpen(true);
              }, 420);
            }
          }}
          onTouchMove={clearLongPress}
          onTouchEnd={clearLongPress}
          onTouchCancel={clearLongPress}
          className={toneCn("relative", className)}
        >
          {children}
        </div>
        <ToneSheet
          side="bottom"
          open={sheetOpen}
          onClose={() => setSheetOpen(false)}
          title={mobileTitle}
          locale={locale}
        >
          {renderToneMobileMenuSheetItems(items, () => setSheetOpen(false), isZh)}
        </ToneSheet>
      </>
    );
  }

  return (
    <BaseContextMenu.Root>
      <span ref={portal.probeRef} style={{ display: "none" }} aria-hidden="true" />
      <BaseContextMenu.Trigger className={toneCn("relative", className)}>
        {children}
      </BaseContextMenu.Trigger>
      <BaseContextMenu.Portal container={portal.container}>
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
          <BaseContextMenu.Positioner
            collisionPadding={8}
            data-tone-glass-skip=""
            style={{ zIndex: "var(--tone-z-popover, 60)" }}
          >
            <BaseContextMenu.Popup
              data-tone-glass-skip=""
              data-tone-glass-host=""
              data-tone-glass-shadow="css"
              data-tone-glass-preset="dialog"
              data-tone-glass-surface="true"
              style={{ fontFamily: "var(--tone-font-sans)" }}
              className="tone-glass-floating tone-popup-motion relative min-w-[192px] overflow-visible rounded-[22px] border p-1.5 outline-none"
            >
              <ToneLiquidPopup mode="stretch" />
              <div className="relative z-10">
                <ToneGlassSurfaceContext.Provider value={true}>
                  {renderToneBaseMenuItems(items, portal)}
                </ToneGlassSurfaceContext.Provider>
              </div>
            </BaseContextMenu.Popup>
          </BaseContextMenu.Positioner>
        </div>
      </BaseContextMenu.Portal>
    </BaseContextMenu.Root>
  );
}

export const ContextMenu = ToneContextMenu;
