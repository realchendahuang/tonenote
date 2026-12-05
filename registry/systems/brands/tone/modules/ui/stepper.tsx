"use client";

import { motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import { ToneIconCheck } from "../icons";
import { TONE_EASE_DRAWER, TONE_SPRING_SNAPPY } from "../motion-tokens";
import { useReducedMotion } from "../portal";

/**
 * 3. ToneStepper — Animated progress rail + stroke-draw checkmark steps.
 */
export interface ToneStepperStep {
  id: string;
  label: string;
  meta?: string;
}

export function ToneStepper({
  steps,
  currentIndex,
  onStepClick,
  className = "",
}: {
  steps: ReadonlyArray<ToneStepperStep>;
  currentIndex: number;
  onStepClick?: (index: number) => void;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <div className={toneCn("flex items-center", className)}>
      {steps.map((step, idx) => {
        const done = idx < currentIndex;
        const active = idx === currentIndex;
        const clickable = Boolean(onStepClick);
        return (
          <React.Fragment key={step.id}>
            <button
              type="button"
              disabled={!clickable}
              aria-current={active ? "step" : undefined}
              onClick={() => onStepClick?.(idx)}
              className={`tone-focus group flex items-center gap-2 rounded-[var(--tone-radius-md)] text-left ${
                clickable ? "cursor-pointer" : "cursor-default"
              }`}
            >
              <motion.span
                layout={!reduced}
                animate={reduced ? undefined : { scale: active ? 1.04 : 1 }}
                transition={TONE_SPRING_SNAPPY}
                className={[
                  "tone-tabular flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold transition-colors",
                  done || active
                    ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                    : "border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)]",
                ].join(" ")}
              >
                {done ? <ToneIconCheck size={12} strokeWidth={2.4} active /> : idx + 1}
              </motion.span>
              <span className="min-w-0">
                <span
                  className={`block truncate text-[length:var(--tone-text-sm)] font-medium ${
                    active || done ? "text-[var(--tone-ink)]" : "text-[var(--tone-ink-muted)]"
                  }`}
                >
                  {step.label}
                </span>
                {step.meta && (
                  <span className="block truncate text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]">
                    {step.meta}
                  </span>
                )}
              </span>
            </button>
            {idx < steps.length - 1 && (
              <div className="mx-2.5 h-[1.5px] min-w-[20px] flex-1 overflow-hidden rounded-full bg-[var(--tone-border)]">
                <motion.div
                  initial={false}
                  animate={{ scaleX: idx < currentIndex ? 1 : 0 }}
                  transition={reduced ? { duration: 0 } : { duration: 0.32, ease: TONE_EASE_DRAWER }}
                  style={{ originX: 0 }}
                  className="h-full w-full bg-[var(--tone-primary)]"
                />
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

export const Stepper = ToneStepper;
export type StepperStep = ToneStepperStep;
