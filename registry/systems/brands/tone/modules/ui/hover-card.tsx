"use client";

import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import * as React from "react";
import { toneCn } from "../cn";
import { useModalStack, useToneBasePortal } from "../portal";
import { ToneGlassSurfaceProvider } from "../runtime";

/**
 * 9. ToneHoverCard — Rich hover preview card backed by `@base-ui/react/preview-card`.
 */
export function ToneHoverCard({
  trigger,
  children,
  side = "bottom",
  align = "start",
  sideOffset = 6,
  alignOffset = 0,
  arrow = false,
  delay = 160,
  closeDelay = 140,
  open,
  defaultOpen = false,
  onOpenChange,
  className = "",
}: {
  trigger: React.ReactNode;
  children: React.ReactNode;
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  sideOffset?: number;
  alignOffset?: number;
  arrow?: boolean;
  delay?: number;
  closeDelay?: number;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}) {
  const portal = useToneBasePortal();
  const triggerEl = React.isValidElement(trigger) ? trigger : null;
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen);
  const isControlled = open !== undefined;
  const resolvedOpen = isControlled ? open : uncontrolledOpen;
  const { zIndex } = useModalStack(resolvedOpen, undefined, "floating");

  return (
    <span className="contents">
      <span ref={portal.probeRef} style={{ display: "none" }} aria-hidden="true" />
      <BasePreviewCard.Root
        open={isControlled ? open : undefined}
        defaultOpen={defaultOpen}
        onOpenChange={(next) => {
          if (!isControlled) setUncontrolledOpen(next);
          onOpenChange?.(next);
        }}
      >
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
              alignOffset={alignOffset}
              collisionPadding={8}
              style={{ zIndex }}
            >
              <BasePreviewCard.Popup
                data-slot="hover-card"
                data-tone-floating-popup="true"
                data-tone-glass-host=""
                data-tone-glass-surface="true"
                style={
                  {
                    fontFamily: "var(--tone-font-sans)",
                    "--tone-parent-radius": "var(--tone-radius-lg)",
                    "--tone-parent-pad": "6px",
                    "--tone-radius-concentric":
                      "min(var(--tone-radius-lg), max(calc(var(--tone-radius-lg) - 6px * var(--tone-g2-scale, 1)), var(--tone-radius-sm)))",
                  } as React.CSSProperties
                }
                className={toneCn(
                  "tone-glass-floating tone-popup-motion relative w-64 max-w-[calc(100vw-16px)] overflow-visible rounded-[var(--tone-radius-lg)] border p-4 text-[var(--tone-ink)] outline-none focus-visible:shadow-[var(--tone-shadow-focus)]",
                  className
                )}
              >
                <div className="tone-scrollbar relative z-10 max-h-[min(360px,calc(100dvh-96px))] overflow-y-auto overscroll-contain">
                  <ToneGlassSurfaceProvider tier="floating">{children}</ToneGlassSurfaceProvider>
                </div>
                {arrow && (
                  <BasePreviewCard.Arrow
                    aria-hidden="true"
                    className="h-2 w-2 rotate-45 border-[var(--tone-border)] bg-[var(--tone-bg-popover)] data-[side=bottom]:top-[-5px] data-[side=bottom]:border-s data-[side=bottom]:border-t data-[side=left]:right-[-5px] data-[side=left]:border-e data-[side=left]:border-t data-[side=right]:left-[-5px] data-[side=right]:border-s data-[side=right]:border-b data-[side=top]:bottom-[-5px] data-[side=top]:border-e data-[side=top]:border-b"
                  />
                )}
              </BasePreviewCard.Popup>
            </BasePreviewCard.Positioner>
          </div>
        </BasePreviewCard.Portal>
      </BasePreviewCard.Root>
    </span>
  );
}

export const HoverCard = ToneHoverCard;
