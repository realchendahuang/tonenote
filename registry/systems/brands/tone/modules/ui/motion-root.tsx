"use client";

import { MotionConfig } from "motion/react";
import * as React from "react";
import { useToneInstantMotion } from "../portal";

/* ==========================================================================
 * 0.1 Brand Marks, Motion Physics Engine & Silky Presence Primitives
 * ========================================================================== */

export function ToneMotionRoot({ children }: { children: React.ReactNode }) {
  const instant = useToneInstantMotion();
  return <MotionConfig reducedMotion={instant ? "always" : "user"}>{children}</MotionConfig>;
}
