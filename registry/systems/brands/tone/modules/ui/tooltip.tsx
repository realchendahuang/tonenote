"use client";

import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import * as React from "react";
import { useToneBasePortal } from "../portal";

export function ToneTooltipProvider({
  delay = 280,
  closeDelay = 80,
  timeout = 400,
  children,
}: {
  delay?: number;
  closeDelay?: number;
  timeout?: number;
  children: React.ReactNode;
}) {
  return (
    <BaseTooltip.Provider delay={delay} closeDelay={closeDelay} timeout={timeout}>
      {children}
    </BaseTooltip.Provider>
  );
}

export function ToneTooltip({
  content,
  shortcut,
  side = "top",
  delay,
  closeDelay,
  children,
}: {
  content: React.ReactNode;
  shortcut?: string;
  side?: "top" | "bottom" | "left" | "right";
  delay?: number;
  closeDelay?: number;
  children: React.ReactNode;
}) {
  const portal = useToneBasePortal();
  const triggerEl = React.isValidElement(children) ? children : null;

  return (
    <span className="inline-flex">
      <span ref={portal.probeRef} style={{ display: "none" }} aria-hidden="true" />
      <BaseTooltip.Root>
        {triggerEl ? (
          <BaseTooltip.Trigger delay={delay} closeDelay={closeDelay} render={triggerEl} />
        ) : (
          <BaseTooltip.Trigger
            delay={delay}
            closeDelay={closeDelay}
            render={<span className="inline-flex" />}
          >
            {children}
          </BaseTooltip.Trigger>
        )}
        <BaseTooltip.Portal container={portal.container}>
          <div
            data-tone-portal-layer="true"
            {...portal.attrs}
            className={portal.className || undefined}
            style={{
              display: "contents",
              ...(portal.inlineVars as React.CSSProperties),
            }}
          >
            <BaseTooltip.Positioner
              side={side}
              sideOffset={6}
              collisionPadding={8}
              style={{ zIndex: "var(--tone-z-tooltip, 80)" }}
            >
              <BaseTooltip.Popup
                style={{ fontFamily: "var(--tone-font-sans)" }}
                className="tone-popup-motion inline-flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] px-2 py-1 text-[length:var(--tone-text-xs)] font-medium whitespace-nowrap text-[var(--tone-ink-on-primary)] shadow-[var(--tone-shadow-sm)] outline-none"
              >
                <span>{content}</span>
                {shortcut && (
                  <kbd
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="rounded-[3px] border border-current/25 px-1 text-[length:var(--tone-text-2xs)] opacity-85"
                  >
                    {shortcut}
                  </kbd>
                )}
              </BaseTooltip.Popup>
            </BaseTooltip.Positioner>
          </div>
        </BaseTooltip.Portal>
      </BaseTooltip.Root>
    </span>
  );
}

export const TooltipProvider = ToneTooltipProvider;
export const Tooltip = ToneTooltip;
