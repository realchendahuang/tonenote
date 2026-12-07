"use client";

import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import * as React from "react";
import { toneCn } from "../cn";
import { ToneGlassSurfaceContext } from "../glass";
import { ToneLiquidLayer } from "../glass-liquid";
import { useToneBasePortal } from "../portal";

/**
 * 9. ToneHoverCard — Rich hover preview card backed by `@base-ui/react/preview-card`.
 */
export function ToneHoverCard({
  trigger,
  children,
  side = "bottom",
  align = "start",
  sideOffset = 8,
  delay = 160,
  closeDelay = 140,
  open,
  onOpenChange,
  className = "",
}: {
  trigger: React.ReactNode;
  children: React.ReactNode;
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  sideOffset?: number;
  delay?: number;
  closeDelay?: number;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}) {
  const portal = useToneBasePortal();
  const triggerEl = React.isValidElement(trigger) ? trigger : null;

  return (
    <span className="inline-flex">
      <span ref={portal.probeRef} style={{ display: "none" }} aria-hidden="true" />
      <BasePreviewCard.Root open={open} onOpenChange={(next) => onOpenChange?.(next)}>
        {triggerEl ? (
          <BasePreviewCard.Trigger delay={delay} closeDelay={closeDelay} render={triggerEl} />
        ) : (
          <BasePreviewCard.Trigger
            delay={delay}
            closeDelay={closeDelay}
            render={<span className="inline-flex" />}
          >
            {trigger}
          </BasePreviewCard.Trigger>
        )}
        <BasePreviewCard.Portal container={portal.container}>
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
            <BasePreviewCard.Positioner
              side={side}
              align={align}
              sideOffset={sideOffset}
              collisionPadding={8}
              data-tone-glass-skip=""
              style={{ zIndex: "var(--tone-z-popover, 60)" }}
            >
              <BasePreviewCard.Popup
                data-tone-glass-skip=""
                data-tone-glass-host=""
                data-tone-glass-shadow="css"
                data-tone-glass-preset="dialog"
                data-tone-glass-surface="true"
                style={{ fontFamily: "var(--tone-font-sans)" }}
                className={toneCn(
                  "tone-glass-floating tone-popup-motion relative w-64 overflow-visible rounded-[24px] border p-4 text-[var(--tone-ink)] outline-none",
                  className
                )}
              >
                <ToneLiquidLayer preset="dialog" />
                <div className="relative z-10">
                  <ToneGlassSurfaceContext.Provider value={true}>
                    {children}
                  </ToneGlassSurfaceContext.Provider>
                </div>
              </BasePreviewCard.Popup>
            </BasePreviewCard.Positioner>
          </div>
        </BasePreviewCard.Portal>
      </BasePreviewCard.Root>
    </span>
  );
}

export const HoverCard = ToneHoverCard;
