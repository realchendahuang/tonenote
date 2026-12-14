"use client";

import * as React from "react";
import type { ToneLocale } from "../format";
import { ToneSheet } from "./sheet";

export interface ToneDrawerProps {
  open: boolean;
  onClose?: () => void;
  onOpenChange?: (open: boolean) => void;
  title?: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  snapPoints?: ReadonlyArray<number>;
  defaultSnapPoint?: number;
  activeSnapPoint?: number;
  onSnapPointChange?: (snap: number) => void;
  scaleBackground?: boolean;
  contained?: boolean;
  role?: "dialog" | "alertdialog";
  closeOnBackdropClick?: boolean;
  closeOnEscape?: boolean;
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
  snapPoints,
  defaultSnapPoint,
  activeSnapPoint,
  onSnapPointChange,
  scaleBackground = false,
  contained = false,
  role = "dialog",
  closeOnBackdropClick = true,
  closeOnEscape = true,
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
      snapPoints={snapPoints}
      defaultSnapPoint={defaultSnapPoint}
      activeSnapPoint={activeSnapPoint}
      onSnapPointChange={onSnapPointChange}
      scaleBackground={scaleBackground}
      contained={contained}
      role={role}
      closeOnBackdropClick={closeOnBackdropClick}
      closeOnEscape={closeOnEscape}
      locale={locale}
      className={className}
    >
      {children}
    </ToneSheet>
  );
}

export const Drawer = ToneDrawer;
export type DrawerProps = ToneDrawerProps;
