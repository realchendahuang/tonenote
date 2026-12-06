"use client";

import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import * as React from "react";
import { toneCn } from "../cn";
import { ToneGlassSurfaceContext } from "../glass";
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
  const insideGlass = React.useContext(ToneGlassSurfaceContext);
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
              style={{ zIndex: "var(--tone-z-popover, 60)" }}
            >
              <BasePreviewCard.Popup
                data-tone-surface={insideGlass ? "solid" : undefined}
                data-tone-glass-surface={!insideGlass ? "true" : undefined}
                style={{ fontFamily: "var(--tone-font-sans)" }}
                className={toneCn(
                  "tone-chrome-glass tone-popup-motion w-64 rounded-[var(--tone-radius-xl)] border p-3.5 text-[var(--tone-ink)] outline-none",
                  className
                )}
              >
                <ToneGlassSurfaceContext.Provider value={true}>
                  {children}
                </ToneGlassSurfaceContext.Provider>
              </BasePreviewCard.Popup>
            </BasePreviewCard.Positioner>
          </div>
        </BasePreviewCard.Portal>
      </BasePreviewCard.Root>
    </span>
  );
}

export const HoverCard = ToneHoverCard;
