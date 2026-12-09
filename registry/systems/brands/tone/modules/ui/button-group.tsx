"use client";

import { LayoutGroup } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import { ToneButtonGroupContext } from "./button";

export interface ToneButtonGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
  attached?: boolean;
  /** Glass body material when `attached={true}` (`"clear"` refracts backdrop; `"tinted"` renders luminous solid pill). */
  variant?: "clear" | "tinted";
  /** Opt-in SDF liquid bridge cohesion between adjacent buttons (works on both unified bar and detached buttons). */
  cohesion?: boolean;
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
  return (
    variant === "primary" ||
    variant === "seal" ||
    variant === "accent" ||
    variant === "soft" ||
    variant === "soft-accent" ||
    variant === "soft-danger"
  );
}

/**
 * Related actions sharing ONE continuous WebGL2 Liquid Glass body (`attached={true}`) with crisp
 * hairline dividers so pointing at any item swells the whole lens — or a cohesive spaced row
 * (`attached={false}`) supporting optional SDF liquid bridge fusion (`cohesion`).
 */
export const ToneButtonGroup = React.forwardRef<HTMLDivElement, ToneButtonGroupProps>(
  function ToneButtonGroup(
    {
      orientation = "horizontal",
      attached = true,
      variant = "clear",
      cohesion = false,
      className = "",
      children,
      ...rest
    },
    ref
  ) {
    const groupId = React.useId();
    const [hoveredId, setHoveredId] = React.useState<string | null>(null);
    const isVertical = orientation === "vertical";
    const ctxValue = React.useMemo(
      () => ({
        attached,
        orientation,
        cohesion,
        variant,
        groupId,
        hoveredId,
        setHoveredId,
      }),
      [attached, orientation, cohesion, variant, groupId, hoveredId]
    );

    if (!attached) {
      return (
        <ToneButtonGroupContext.Provider value={ctxValue}>
          <div
            ref={ref}
            role="group"
            data-orientation={orientation}
            className={toneCn(
              "inline-flex gap-1.5 overflow-visible",
              isVertical ? "flex-col items-stretch" : "flex-row items-center",
              className
            )}
            {...rest}
          >
            {children}
          </div>
        </ToneButtonGroupContext.Provider>
      );
    }

    const items = React.Children.toArray(children);

    return (
      <LayoutGroup id={groupId}>
        <ToneButtonGroupContext.Provider value={ctxValue}>
          <div
            ref={ref}
            role="group"
            data-orientation={orientation}
            data-tone-button-group="attached"
            data-tone-glass-host=""
            data-tone-glass-tier="lens"
            onMouseLeave={(e) => {
              setHoveredId(null);
              rest.onMouseLeave?.(e);
            }}
            className={toneCn(
              "relative inline-flex overflow-visible rounded-[var(--tone-radius-md)] border p-1",
              isVertical ? "flex-col items-stretch" : "flex-row items-center",
              variant === "tinted"
                ? "border-[var(--tone-border)] bg-[var(--tone-control-track)] text-[var(--tone-ink)]"
                : "tone-glass-lens text-[var(--tone-ink)]",
              className
            )}
            {...rest}
          >
            {items.map((child, idx) => {
              const hideDivider =
                idx > 0 && (isActiveGroupItem(items[idx - 1]) || isActiveGroupItem(child));
              return (
                <React.Fragment key={React.isValidElement(child) && child.key != null ? child.key : idx}>
                  {idx > 0 && (
                    <span
                      aria-hidden="true"
                      className={toneCn(
                        "pointer-events-none shrink-0 bg-current transition-opacity duration-[var(--tone-dur-micro)]",
                        hideDivider ? "opacity-0" : "opacity-20",
                        isVertical ? "mx-2 my-0.5 h-px" : "mx-0.5 h-4 w-px"
                      )}
                    />
                  )}
                  {child}
                </React.Fragment>
              );
            })}
          </div>
        </ToneButtonGroupContext.Provider>
      </LayoutGroup>
    );
  }
);

ToneButtonGroup.displayName = "ToneButtonGroup";

export const ButtonGroup = ToneButtonGroup;
export type ButtonGroupProps = ToneButtonGroupProps;
