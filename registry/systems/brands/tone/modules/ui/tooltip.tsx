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
  align = "center",
  delay,
  closeDelay,
  disabled = false,
  children,
}: {
  content: React.ReactNode;
  shortcut?: string;
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  delay?: number;
  closeDelay?: number;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  const portal = useToneBasePortal();
  const triggerEl = React.isValidElement(children) ? children : null;

  if (disabled || content === null || content === undefined || content === "") {
    return <>{children}</>;
  }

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
              align={align}
              sideOffset={6}
              collisionPadding={8}
              style={{ zIndex: "var(--tone-z-tooltip, 80)" }}
            >
              <BaseTooltip.Popup
                data-tone-glass-surface="true"
                style={{ fontFamily: "var(--tone-font-sans)" }}
                className="tone-glass-floating tone-popup-motion inline-flex w-max max-w-[min(280px,calc(100vw-24px))] items-center gap-1.5 rounded-full border px-3 py-1 text-[length:var(--tone-text-xs)] leading-snug font-medium text-[var(--tone-ink)] outline-none"
              >
                <span className="min-w-0 break-words">{content}</span>
                {shortcut && (
                  <kbd
                    style={{ fontFamily: "var(--tone-font-kbd, var(--tone-font-mono))" }}
                    className="shrink-0 rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-1.5 text-[length:var(--tone-text-2xs)] text-[var(--tone-ink-secondary)]"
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
