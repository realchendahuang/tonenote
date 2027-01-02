"use client";

import * as React from "react";
import { toneCn } from "../cn";
import type { ToneLocale } from "../format";
import { ToneSheet } from "./sheet";

export type ToneDrawerVariant = "default" | "inset";

export interface ToneDrawerProps {
  open: boolean;
  onClose?: () => void;
  onOpenChange?: (open: boolean) => void;
  title?: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: "sm" | "md" | "lg" | "full";
  /** `default` edge-docked bottom drawer · `inset` floating rounded drawer with margin from viewport edges. */
  variant?: ToneDrawerVariant;
  showCloseButton?: boolean;
  snapPoints?: ReadonlyArray<number>;
  defaultSnapPoint?: number;
  activeSnapPoint?: number;
  onSnapPointChange?: (snap: number) => void;
  scaleBackground?: boolean;
  contained?: boolean;
  role?: "dialog" | "alertdialog";
  closeOnBackdropClick?: boolean;
  closeOnEscape?: boolean;
  closeDisabled?: boolean;
  ariaLabel?: string;
  "aria-label"?: string;
  ariaDescribedby?: string;
  "aria-describedby"?: string;
  locale?: ToneLocale;
  className?: string;
}

/**
 * Bottom drag-to-dismiss drawer unified on top of `ToneSheet` (`side="bottom"`),
 * inheriting multi-snap physics, scroll-to-drag handoff, haptics, and micro-acoustics.
 */
export function ToneDrawer({
  open,
  onClose,
  onOpenChange,
  title,
  description,
  children,
  footer,
  size,
  variant = "default",
  showCloseButton,
  snapPoints,
  defaultSnapPoint,
  activeSnapPoint,
  onSnapPointChange,
  scaleBackground = false,
  contained = false,
  role = "dialog",
  closeOnBackdropClick = true,
  closeOnEscape = true,
  closeDisabled = false,
  ariaLabel,
  "aria-label": ariaLabelKebab,
  ariaDescribedby,
  "aria-describedby": ariaDescribedbyKebab,
  locale,
  className = "",
}: ToneDrawerProps) {
  return (
    <ToneSheet
      side="bottom"
      open={open}
      onClose={onClose}
      onOpenChange={onOpenChange}
      title={title}
      subtitle={description}
      footer={footer}
      size={size}
      showCloseButton={showCloseButton}
      snapPoints={snapPoints}
      defaultSnapPoint={defaultSnapPoint}
      activeSnapPoint={activeSnapPoint}
      onSnapPointChange={onSnapPointChange}
      scaleBackground={scaleBackground}
      contained={contained}
      role={role}
      closeOnBackdropClick={closeOnBackdropClick}
      closeOnEscape={closeOnEscape}
      closeDisabled={closeDisabled}
      ariaLabel={ariaLabelKebab ?? ariaLabel}
      ariaDescribedby={ariaDescribedbyKebab ?? ariaDescribedby}
      locale={locale}
      className={toneCn(
        variant === "inset" &&
          "mx-3 mb-[max(0.75rem,var(--tone-safe-bottom))] w-[calc(100%-1.5rem)] rounded-[var(--tone-radius-xl)] border shadow-[var(--tone-shadow-popover)]",
        className
      )}
    >
      {children}
    </ToneSheet>
  );
}

export const Drawer = ToneDrawer;
export type DrawerProps = ToneDrawerProps;
export type DrawerVariant = ToneDrawerVariant;
