"use client";

import { AlertCircle, ChevronDown, FileCode2, Terminal } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import type { ToneLocale } from "../format";
import { TONE_ICON_STROKE, ToneIconCheck } from "../icons";
import {
  resolveToneTransition,
  TONE_DURATIONS,
  TONE_EASE_OUT,
  TONE_INSTANT_TRANSITION,
  TONE_SPRING_GENTLE,
  TONE_SPRING_SNAPPY,
  TONE_STAGGER,
  toneStaggerDelay,
} from "../motion-tokens";
import { useToneLocale, useToneMotionMode } from "../runtime";
import { ToneCodeBlock } from "./code-block";
import { ToneCollapse } from "./presence";
import { ToneThinkingShimmer } from "./thinking-shimmer";

export interface ToneToolTraceStep {
  id: string;
  tool: string;
  label: string;
  status: "running" | "done" | "error";
  durationMs?: number;
  diff?: ReadonlyArray<{ kind: "add" | "del" | "ctx"; line: string }>;
}

export function ToneToolTrace({
  steps,
  title,
  defaultOpen = true,
  locale: localeProp,
  className = "",
}: {
  steps: ReadonlyArray<ToneToolTraceStep>;
  title?: string;
  defaultOpen?: boolean;
  locale?: ToneLocale;
  className?: string;
}) {
  const isZh = useToneLocale(localeProp) === "zh";
  const [open, setOpen] = React.useState(defaultOpen);
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const runningStep = steps.find((s) => s.status === "running");

  const statusSwapTransition = resolveToneTransition(
    { duration: TONE_DURATIONS.micro, ease: TONE_EASE_OUT },
    motionMode
  );

  return (
    <div className={toneCn("text-[length:var(--tone-text-caption)]", className)}>
      <button
        type="button"
        data-slot="tool-trace-trigger"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="group tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-md)] px-1.5 py-1 text-left transition-colors hover:bg-[var(--tone-bg-hover)]"
      >
        <span className="flex min-w-0 items-center gap-2">
          <Terminal
            size={13}
            strokeWidth={TONE_ICON_STROKE}
            absoluteStrokeWidth
            className="shrink-0 text-[var(--tone-ink-muted)]"
          />
          <AnimatePresence mode="wait" initial={false}>
            {runningStep ? (
              <motion.span
                key={`running-${runningStep.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={statusSwapTransition}
                className="min-w-0 truncate"
              >
                <ToneThinkingShimmer text={runningStep.label} />
              </motion.span>
            ) : (
              <motion.span
                key="summary"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={statusSwapTransition}
                className="truncate font-medium text-[var(--tone-ink-secondary)]"
              >
                {title ?? (isZh ? `${steps.length} 个步骤` : `${steps.length} steps`)}
              </motion.span>
            )}
          </AnimatePresence>
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={resolveToneTransition(
            TONE_SPRING_SNAPPY,
            motionMode,
            TONE_INSTANT_TRANSITION
          )}
          className="inline-flex shrink-0 text-[var(--tone-ink-muted)] transition-colors group-hover:text-[var(--tone-ink)]"
        >
          <ChevronDown size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
        </motion.span>
      </button>

      <ToneCollapse open={open} unmountOnExit>
        <div className="mt-1 ml-2 space-y-2 border-l border-[var(--tone-border)] pl-4">
          {steps.map((step, sIdx) => (
            <motion.div
              key={step.id}
              initial={reduced ? { opacity: 0 } : { opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={resolveToneTransition(
                {
                  ...TONE_SPRING_GENTLE,
                  delay: toneStaggerDelay(sIdx, TONE_STAGGER.base, TONE_STAGGER.maxTotal),
                },
                motionMode
              )}
              className="space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex min-w-0 items-center gap-2">
                  <span className="relative inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center">
                    <AnimatePresence mode="wait" initial={false}>
                      {step.status === "running" ? (
                        <motion.span
                          key="running"
                          initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.85 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.85 }}
                          transition={statusSwapTransition}
                          className="inline-flex items-center justify-center"
                        >
                          <FileCode2
                            size={13}
                            strokeWidth={TONE_ICON_STROKE}
                            absoluteStrokeWidth
                            className={toneCn(
                              "text-[var(--tone-ink-muted)]",
                              !reduced && "animate-pulse"
                            )}
                          />
                        </motion.span>
                      ) : step.status === "error" ? (
                        <motion.span
                          key="error"
                          initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.85 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.85 }}
                          transition={statusSwapTransition}
                          className="inline-flex items-center justify-center"
                        >
                          <AlertCircle
                            size={13}
                            strokeWidth={TONE_ICON_STROKE}
                            absoluteStrokeWidth
                            className="text-[var(--tone-danger-ink)]"
                          />
                        </motion.span>
                      ) : (
                        <motion.span
                          key="done"
                          initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.85 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.85 }}
                          transition={statusSwapTransition}
                          className="inline-flex items-center justify-center"
                        >
                          <ToneIconCheck
                            size={13}
                            strokeWidth={TONE_ICON_STROKE}
                            active
                            className="text-[var(--tone-success-ink)]"
                          />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </span>
                  <span
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="shrink-0 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]"
                  >
                    {step.tool}
                  </span>
                  <AnimatePresence mode="wait" initial={false}>
                    {step.status === "running" ? (
                      <motion.span
                        key="label-running"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={statusSwapTransition}
                        className="min-w-0 truncate"
                      >
                        <ToneThinkingShimmer
                          text={step.label}
                          className="truncate text-[length:var(--tone-text-sm)]"
                        />
                      </motion.span>
                    ) : (
                      <motion.span
                        key="label-settled"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={statusSwapTransition}
                        className="truncate text-[length:var(--tone-text-sm)] text-[var(--tone-ink-secondary)]"
                      >
                        {step.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>
                {step.durationMs !== undefined && (
                  <span className="tone-tabular shrink-0 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                    {step.durationMs}ms
                  </span>
                )}
              </div>

              {step.diff &&
                step.diff.length > 0 &&
                (() => {
                  const diffCode = step.diff.map((d) => d.line).join("\n");
                  const addedLines: number[] = [];
                  const removedLines: number[] = [];
                  step.diff.forEach((d, idx) => {
                    if (d.kind === "add") addedLines.push(idx + 1);
                    else if (d.kind === "del") removedLines.push(idx + 1);
                  });
                  return (
                    <ToneCodeBlock
                      title={step.tool}
                      code={diffCode}
                      language="text"
                      addedLines={addedLines}
                      removedLines={removedLines}
                      showLineNumbers={false}
                      showWrapToggle={false}
                      highlight={false}
                      locale={localeProp}
                    />
                  );
                })()}
            </motion.div>
          ))}
        </div>
      </ToneCollapse>
    </div>
  );
}
