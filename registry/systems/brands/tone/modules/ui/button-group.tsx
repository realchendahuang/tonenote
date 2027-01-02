"use client";

import { LayoutGroup } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import { ToneGlassSurfaceProvider } from "../runtime";
import { ToneButtonGroupContext, type ToneButtonSize } from "./button";

export interface ToneButtonGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
  attached?: boolean;
  /** Surface material: opaque paper host (`"solid"`, default) or floating Liquid Glass capsule (`"glass"`). */
  surface?: "solid" | "glass";
  size?: ToneButtonSize;
  disabled?: boolean;
}

function isActiveGroupItem(node: React.ReactNode): boolean {
  if (!React.isValidElement(node)) return false;
  const props = node.props as Record<string, unknown>;
  const ariaPressed = props["aria-pressed"];
  const ariaSelected = props["aria-selected"];
  const dataActive = props["data-active"];
  const dataPressed = props["data-pressed"];
  if (
    ariaPressed === true ||
    ariaPressed === "true" ||
    ariaSelected === true ||
    ariaSelected === "true" ||
    dataActive === "" ||
    dataActive === true ||
    dataActive === "true" ||
    dataPressed === "" ||
    dataPressed === true ||
    dataPressed === "true"
  ) {
    return true;
  }
  const variant = props.variant;
  return variant === "primary" || variant === "accent";
}

/**
 * Related actions sharing ONE clean opaque paper host (`surface="solid"`, default) or a floating
 * Liquid Glass capsule (`surface="glass"`) with hairline dividers and liquid active pills.
 */
export const ToneButtonGroup = React.forwardRef<HTMLDivElement, ToneButtonGroupProps>(
  function ToneButtonGroup(
    {
      orientation = "horizontal",
      attached = true,
      surface = "solid",
      size,
      disabled,
      className = "",
      children,
      ...rest
    },
    ref
  ) {
    const groupId = React.useId();
    const [hoveredId, setHoveredId] = React.useState<string | null>(null);
    const isVertical = orientation === "vertical";
    const isGlass = surface === "glass";
    const ctxValue = React.useMemo(
      () => ({
        attached,
        orientation,
        size,
        disabled,
        groupId,
        hoveredId,
        setHoveredId,
      }),
      [attached, orientation, size, disabled, groupId, hoveredId]
    );

    if (!attached) {
      return (
        <ToneButtonGroupContext.Provider value={ctxValue}>
          <div
            ref={ref}
            role="group"
            data-orientation={orientation}
            data-tone-glass-host={isGlass ? "" : undefined}
            data-tone-glass-surface={isGlass ? "true" : undefined}
            data-tone-glass-radius={isGlass ? (isVertical ? "xl" : "md") : undefined}
            className={toneCn(
              "inline-flex gap-1.5 overflow-visible [&>*:focus-visible]:relative [&>*:focus-visible]:z-10 [&>*:has(:focus-visible)]:relative [&>*:has(:focus-visible)]:z-10",
              isGlass &&
                toneCn(
                  "tone-glass-floating border p-1",
                  isVertical ? "rounded-[var(--tone-radius-xl)]" : "rounded-[var(--tone-radius-md)]"
                ),
              isVertical ? "flex-col items-stretch" : "flex-row items-center",
              className
            )}
            {...rest}
          >
            {isGlass ? (
              <ToneGlassSurfaceProvider tier="floating">{children}</ToneGlassSurfaceProvider>
            ) : (
              children
            )}
          </div>
        </ToneButtonGroupContext.Provider>
      );
    }

    const items = React.Children.toArray(children);

    const groupItems = items.map((child, idx) => {
      const hideDivider =
        idx > 0 && (isActiveGroupItem(items[idx - 1]) || isActiveGroupItem(child));
      return (
        <React.Fragment key={React.isValidElement(child) && child.key != null ? child.key : idx}>
          {idx > 0 && (
            <span
              aria-hidden="true"
              className={toneCn(
                "pointer-events-none shrink-0 bg-[var(--tone-border-strong)] transition-opacity duration-[var(--tone-dur-micro)]",
                hideDivider ? "opacity-0" : "opacity-100",
                isVertical ? "mx-2 my-0.5 h-px" : "mx-0.5 h-4 w-px"
              )}
            />
          )}
          {child}
        </React.Fragment>
      );
    });

    return (
      <LayoutGroup id={groupId}>
        <ToneButtonGroupContext.Provider value={ctxValue}>
          <div
            ref={ref}
            role="group"
            data-orientation={orientation}
            data-tone-button-group="attached"
            data-tone-glass-host={isGlass ? "" : undefined}
            data-tone-glass-surface={isGlass ? "true" : undefined}
            onMouseLeave={(e) => {
              setHoveredId(null);
              rest.onMouseLeave?.(e);
            }}
            className={toneCn(
              "relative isolate inline-flex overflow-visible border p-1 text-[var(--tone-ink)] [&>*:focus-visible]:relative [&>*:focus-visible]:z-10 [&>*:has(:focus-visible)]:relative [&>*:has(:focus-visible)]:z-10",
              isGlass
                ? "tone-glass-floating"
                : "border-[var(--tone-border)] bg-[var(--tone-bg-card)] shadow-[var(--tone-shadow-xs)]",
              size === "lg" || size === "icon-lg"
                ? "rounded-[calc(var(--tone-radius-md)*1.2)]"
                : size === "sm" || size === "icon-sm" || size === "xs" || size === "icon-xs"
                  ? "rounded-[calc(var(--tone-radius-md)*0.8)]"
                  : "rounded-[var(--tone-radius-md)]",
              isVertical ? "flex-col items-stretch" : "flex-row items-center",
              className
            )}
            {...rest}
          >
            {isGlass ? (
              <ToneGlassSurfaceProvider tier="floating">{groupItems}</ToneGlassSurfaceProvider>
            ) : (
              groupItems
            )}
          </div>
        </ToneButtonGroupContext.Provider>
      </LayoutGroup>
    );
  }
);

ToneButtonGroup.displayName = "ToneButtonGroup";

export const ButtonGroup = ToneButtonGroup;
export type ButtonGroupProps = ToneButtonGroupProps;
