"use client";

import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import type { ToneLocale } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import { resolveToneTransition, TONE_EXIT_TRANSITION, TONE_SPRING_SNAPPY } from "../motion-tokens";
import { isImeComposing, useToneLocale, useToneMotionMode } from "../runtime";
import { useToneFieldContext, useToneFormError } from "./field";
import { ToneCollapse } from "./presence";

/* ==========================================================================
 * 5.5 Rich Product & Motion Components (10 New High-Craft Exports)
 * ========================================================================== */

/**
 * 1. ToneTagInput — Origin UI / Linear style tag chip input with popLayout spring reflow.
 */
export interface ToneTagInputProps {
  value: ReadonlyArray<string>;
  onChange: (next: string[]) => void;
  placeholder?: string;
  size?: "sm" | "md" | "lg";
  maxTags?: number;
  disabled?: boolean;
  error?: string | boolean | null;
  id?: string;
  name?: string;
  "aria-label"?: string;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
  "aria-describedby"?: string;
  locale?: ToneLocale;
  className?: string;
}

export const ToneTagInput = React.forwardRef<HTMLInputElement, ToneTagInputProps>(
  function ToneTagInput(
    {
      value,
      onChange,
      placeholder,
      size = "md",
      maxTags = 12,
      disabled: disabledProp,
      error,
      id: idProp,
      name,
      "aria-label": ariaLabelProp,
      "aria-invalid": ariaInvalidProp,
      "aria-describedby": ariaDescribedbyProp,
      locale: localeProp,
      className = "",
    },
    forwardedRef
  ) {
    const locale = useToneLocale(localeProp);
    const isZh = locale === "zh";
    const motionMode = useToneMotionMode();
    const reduced = motionMode !== "normal";
    const chipEnterTx = resolveToneTransition(TONE_SPRING_SNAPPY, motionMode);
    const chipExitTx = resolveToneTransition(TONE_EXIT_TRANSITION, motionMode);
    const fieldCtx = useToneFieldContext();
    const resolvedName = name ?? fieldCtx?.name;
    const formError = useToneFormError(resolvedName);
    const effectiveDisabled = Boolean(disabledProp ?? fieldCtx?.disabled);
    const effectiveId = idProp ?? fieldCtx?.controlId;
    const inheritedError = fieldCtx ? null : formError;
    const [draft, setDraft] = React.useState("");
    const [armLast, setArmLast] = React.useState(false);
    const inputRef = React.useRef<HTMLInputElement | null>(null);
    const isAriaInvalid = ariaInvalidProp === true || ariaInvalidProp === "true";
    const hasError =
      Boolean(error) || isAriaInvalid || Boolean(fieldCtx?.invalid) || Boolean(inheritedError);
    const errorMessage =
      typeof error === "string" && error.length > 0
        ? error
        : error === false
          ? undefined
          : (inheritedError ?? undefined);
    const showInlineError = Boolean(errorMessage && !fieldCtx?.errorMessage);
    const lastErrorRef = React.useRef<string | undefined>(errorMessage);
    if (errorMessage) lastErrorRef.current = errorMessage;
    const autoId = React.useId();
    const errorId = `${effectiveId ?? autoId}-err`;

    const setRefs = React.useCallback(
      (node: HTMLInputElement | null) => {
        inputRef.current = node;
        if (typeof forwardedRef === "function") forwardedRef(node);
        else if (forwardedRef) forwardedRef.current = node;
      },
      [forwardedRef]
    );

    const commitMany = (rawItems: string[]) => {
      if (effectiveDisabled) return;
      const next = [...value];
      for (const raw of rawItems) {
        if (next.length >= maxTags) break;
        const clean = raw.trim().replace(/^#/, "");
        if (clean && !next.includes(clean)) {
          next.push(clean);
        }
      }
      if (next.length !== value.length) {
        onChange(next);
      }
      setDraft("");
      setArmLast(false);
      if (typeof window !== "undefined") {
        window.requestAnimationFrame(() => {
          inputRef.current?.scrollIntoView?.({ block: "nearest", inline: "nearest" });
        });
      }
    };

    const commit = (raw: string) => commitMany([raw]);

    const describedBy =
      [
        ariaDescribedbyProp,
        fieldCtx?.descriptionId,
        fieldCtx?.errorId,
        errorMessage ? errorId : undefined,
      ]
        .filter(Boolean)
        .join(" ") || undefined;

    return (
      <div className="min-w-0">
        {resolvedName &&
          value.map((tag) => (
            <input
              key={tag}
              type="hidden"
              name={resolvedName}
              value={tag}
              disabled={effectiveDisabled}
            />
          ))}
        <div
          data-invalid={hasError ? "true" : undefined}
          data-disabled={effectiveDisabled ? "true" : undefined}
          style={
            {
              fontFamily: "var(--tone-font-sans)",
              "--tone-parent-radius": "var(--tone-radius-md)",
              "--tone-parent-pad": "4px",
            } as React.CSSProperties
          }
          onClick={() => {
            if (!effectiveDisabled) inputRef.current?.focus();
          }}
          className={toneCn(
            "tone-field-surface flex flex-wrap items-center gap-1.5 rounded-[var(--tone-radius-md)] px-3 py-1",
            size === "sm"
              ? "min-h-[var(--tone-control-h-sm)]"
              : size === "lg"
                ? "min-h-[var(--tone-control-h-lg)]"
                : "min-h-[var(--tone-control-h-md)]",
            effectiveDisabled ? "cursor-not-allowed" : "cursor-text",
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
                  initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    reduced
                      ? { opacity: 0, transition: chipExitTx }
                      : { opacity: 0, scale: 0.9, transition: chipExitTx }
                  }
                  transition={chipEnterTx}
                  className={toneCn(
                    "inline-flex items-center gap-1 rounded-[var(--tone-radius-concentric)] border px-2 py-0.5 text-[length:var(--tone-text-sm)] font-medium transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)]",
                    isArmed
                      ? "border-[var(--tone-danger)] bg-[var(--tone-danger-soft)] text-[var(--tone-danger-ink)]"
                      : "border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]"
                  )}
                >
                  <span>{tag}</span>
                  <button
                    type="button"
                    disabled={effectiveDisabled}
                    aria-label={isZh ? `移除 ${tag}` : `Remove ${tag}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (!effectiveDisabled) onChange(value.filter((t) => t !== tag));
                    }}
                    className="tone-focus tone-touch-target inline-flex h-4 w-4 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] opacity-60 transition-opacity hover:opacity-100 disabled:cursor-not-allowed [@media(hover:none),(pointer:coarse)]:-my-1 [@media(hover:none),(pointer:coarse)]:-me-1 [@media(hover:none),(pointer:coarse)]:h-6 [@media(hover:none),(pointer:coarse)]:w-6"
                  >
                    <X size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  </button>
                </motion.span>
              );
            })}
          </AnimatePresence>
          <input
            ref={setRefs}
            id={effectiveId}
            type="text"
            disabled={effectiveDisabled}
            aria-label={ariaLabelProp}
            aria-invalid={hasError ? true : ariaInvalidProp}
            aria-describedby={describedBy}
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
              setArmLast(false);
            }}
            onBlur={() => setArmLast(false)}
            onPaste={(e) => {
              if (effectiveDisabled) return;
              const pasted = e.clipboardData.getData("text");
              if (pasted && /[,;\n]/.test(pasted)) {
                e.preventDefault();
                commitMany(pasted.split(/[,;\n]+/));
              }
            }}
            onKeyDown={(e) => {
              if (effectiveDisabled) return;
              if (isImeComposing(e)) {
                if (e.key === "Enter") e.preventDefault();
                return;
              }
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
                  : isZh
                    ? "添加..."
                    : "Add..."
            }
            className="tone-input-focus min-w-[88px] flex-1 bg-transparent text-[16px] text-[var(--tone-ink)] outline-none placeholder:text-[var(--tone-ink-faint)] disabled:cursor-not-allowed sm:text-[length:var(--tone-text-caption)]"
          />
        </div>
        <ToneCollapse open={showInlineError} unmountOnExit>
          <p
            id={errorId}
            role="alert"
            className="pt-1.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-danger-ink)]"
          >
            {errorMessage ?? lastErrorRef.current}
          </p>
        </ToneCollapse>
      </div>
    );
  }
);

ToneTagInput.displayName = "ToneTagInput";

export const TagInput = ToneTagInput;
export type TagInputProps = ToneTagInputProps;
