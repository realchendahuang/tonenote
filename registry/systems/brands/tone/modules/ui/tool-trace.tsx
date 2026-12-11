"use client";

import { AlertCircle, ChevronRight, FileCode2, Terminal } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import type { ToneLocale } from "../format";
import { TONE_ICON_STROKE, ToneIconCheck } from "../icons";
import {
  TONE_EASE_DRAWER,
  TONE_EASE_OUT,
  TONE_REDUCED_TRANSITION,
  TONE_SPRING_GENTLE,
  TONE_SPRING_SNAPPY,
} from "../motion-tokens";
import { useReducedMotion, useToneLocale } from "../portal";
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
  const reduced = useReducedMotion();
  const runningStep = steps.find((s) => s.status === "running");

  return (
    <div className={toneCn("text-[length:var(--tone-text-caption)]", className)}>
      <button
        type="button"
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
          {runningStep ? (
            <ToneThinkingShimmer text={runningStep.label} />
          ) : (
            <span className="truncate font-medium text-[var(--tone-ink-secondary)]">
              {title ?? (isZh ? `${steps.length} 个步骤` : `${steps.length} steps`)}
            </span>
          )}
        </span>
        <motion.span
          animate={{ rotate: open ? 90 : 0 }}
          transition={reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_SNAPPY}
          className="inline-flex shrink-0 text-[var(--tone-ink-faint)] opacity-70 group-hover:opacity-100"
        >
          <ChevronRight size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="trace-body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{
              height: 0,
              opacity: 0,
              transition: reduced
                ? TONE_REDUCED_TRANSITION
                : { duration: 0.16, ease: TONE_EASE_OUT },
            }}
            transition={
              reduced ? TONE_REDUCED_TRANSITION : { duration: 0.28, ease: TONE_EASE_DRAWER }
            }
            className="overflow-hidden"
          >
            <div className="mt-1 ml-2 space-y-2 border-l border-[var(--tone-border)] pl-4">
              {steps.map((step, sIdx) => (
                <motion.div
                  key={step.id}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={
                    reduced
                      ? TONE_REDUCED_TRANSITION
                      : { ...TONE_SPRING_GENTLE, delay: sIdx * 0.06 }
                  }
                  className="space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="relative inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center">
                        {step.status === "running" ? (
                          <FileCode2
                            size={13}
                            strokeWidth={TONE_ICON_STROKE}
                            absoluteStrokeWidth
                            className="text-[var(--tone-ink-muted)]"
                          />
                        ) : step.status === "error" ? (
                          <AlertCircle
                            size={13}
                            strokeWidth={TONE_ICON_STROKE}
                            absoluteStrokeWidth
                            className="text-[var(--tone-danger-ink)]"
                          />
                        ) : (
                          <ToneIconCheck
                            size={13}
                            strokeWidth={2.2}
                            active
                            className="text-[var(--tone-success-ink)]"
                          />
                        )}
                      </span>
                      <span
                        style={{ fontFamily: "var(--tone-font-mono)" }}
                        className="shrink-0 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]"
                      >
                        {step.tool}
                      </span>
                      {step.status === "running" ? (
                        <ToneThinkingShimmer
                          text={step.label}
                          className="truncate text-[length:var(--tone-text-sm)]"
                        />
                      ) : (
                        <span className="truncate text-[length:var(--tone-text-sm)] text-[var(--tone-ink-secondary)]">
                          {step.label}
                        </span>
                      )}
                    </span>
                    {step.durationMs !== undefined && (
                      <span className="tone-tabular shrink-0 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]">
                        {step.durationMs}ms
                      </span>
                    )}
                  </div>

                  {step.diff && step.diff.length > 0 && (
                    <pre
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="tone-scrollbar overflow-x-auto rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-2 text-[length:var(--tone-text-sm)] leading-5"
                    >
                      {step.diff.map((d, idx) => (
                        <div
                          key={idx}
                          className={
                            d.kind === "add"
                              ? "bg-[var(--tone-success-soft)] px-1.5 text-[var(--tone-success-ink)]"
                              : d.kind === "del"
                                ? "bg-[var(--tone-danger-soft)] px-1.5 text-[var(--tone-danger-ink)]"
                                : "px-1.5 text-[var(--tone-ink-muted)]"
                          }
                        >
                          {d.kind === "add" ? "+ " : d.kind === "del" ? "- " : "  "}
                          {d.line}
                        </div>
                      ))}
                    </pre>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
