"use client";

import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import type { ToneLocale } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import { TONE_EASE_OUT, TONE_REDUCED_TRANSITION, TONE_SPRING_SNAPPY } from "../motion-tokens";
import { isImeComposing, useReducedMotion, useToneLocale } from "../portal";

/* ==========================================================================
 * 5.5 Rich Product & Motion Components (10 New High-Craft Exports)
 * ========================================================================== */

/**
 * 1. ToneTagInput — Origin UI / Linear style tag chip input with popLayout spring reflow.
 */
export function ToneTagInput({
  value,
  onChange,
  placeholder,
  maxTags = 12,
  locale: localeProp,
  className = "",
}: {
  value: ReadonlyArray<string>;
  onChange: (next: string[]) => void;
  placeholder?: string;
  maxTags?: number;
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const reduced = useReducedMotion();
  const [draft, setDraft] = React.useState("");
  const [armLast, setArmLast] = React.useState(false);

  const commit = (raw: string) => {
    const clean = raw.trim().replace(/^#/, "");
    if (!clean || value.length >= maxTags || value.includes(clean)) {
      setDraft("");
      return;
    }
    onChange([...value, clean]);
    setDraft("");
    setArmLast(false);
  };

  return (
    <div
      style={{ fontFamily: "var(--tone-font-sans)" }}
      className={toneCn(
        "flex min-h-[var(--tone-control-h)] flex-wrap items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-input)] px-2.5 py-1.5 transition-colors focus-within:border-[var(--tone-border-hover)]",
        className
      )}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        {value.map((tag, idx) => {
          const isArmed = armLast && idx === value.length - 1;
          return (
            <motion.span
              key={tag}
              layout={!reduced}
              initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.86, filter: "blur(3px)" }}
              animate={
                reduced
                  ? { opacity: 1 }
                  : {
                      opacity: 1,
                      scale: 1,
                      filter: "blur(0px)",
                      transitionEnd: { filter: "none" },
                    }
              }
              exit={
                reduced
                  ? { opacity: 0, transition: TONE_REDUCED_TRANSITION }
                  : {
                      opacity: 0,
                      scale: 0.85,
                      filter: "blur(3px)",
                      transition: { duration: 0.13, ease: TONE_EASE_OUT },
                    }
              }
              transition={reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_SNAPPY}
              className={[
                "inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] border px-2 py-0.5 text-[length:var(--tone-text-sm)] font-medium transition-colors",
                isArmed
                  ? "border-[var(--tone-danger)] bg-[var(--tone-danger-soft)] text-[var(--tone-danger-ink)]"
                  : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)]",
              ].join(" ")}
            >
              <span>{tag}</span>
              <button
                type="button"
                aria-label={isZh ? `移除 ${tag}` : `Remove ${tag}`}
                onClick={() => onChange(value.filter((t) => t !== tag))}
                className="tone-focus tone-touch-target inline-flex cursor-pointer items-center justify-center rounded-xs opacity-60 transition-opacity hover:opacity-100"
              >
                <X size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
            </motion.span>
          );
        })}
      </AnimatePresence>
      <input
        type="text"
        value={draft}
        onChange={(e) => {
          setDraft(e.target.value);
          setArmLast(false);
        }}
        onKeyDown={(e) => {
          if (isImeComposing(e)) return;
          if (e.key === "Enter" || e.key === ",") {
            e.preventDefault();
            commit(draft);
          } else if (e.key === "Backspace" && !draft && value.length > 0) {
            if (armLast) {
              onChange(value.slice(0, -1));
              setArmLast(false);
            } else {
              setArmLast(true);
            }
          }
        }}
        placeholder={
          value.length === 0
            ? (placeholder ?? (isZh ? "输入标签后回车..." : "Type tag and press Enter..."))
            : value.length >= maxTags
              ? ""
              : (isZh ? "添加..." : "Add...")
        }
        className="min-w-[88px] flex-1 bg-transparent text-[16px] sm:text-[length:var(--tone-text-caption)] text-[var(--tone-ink)] outline-none placeholder:text-[var(--tone-ink-faint)]"
      />
    </div>
  );
}

export const TagInput = ToneTagInput;
