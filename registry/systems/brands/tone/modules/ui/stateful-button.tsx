"use client";

import { Loader2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { toneCn } from "../cn";
import type { ToneLocale } from "../format";
import { useToneGlassContext } from "../glass";
import { TONE_ICON_STROKE, ToneIconCheck } from "../icons";
import { TONE_EASE_OUT, TONE_REDUCED_TRANSITION, TONE_SPRING_SNAPPY } from "../motion-tokens";
import { useReducedMotion, useToneLocale } from "../portal";
import { ToneTextMorph } from "./presence";

export type ToneStatefulButtonStatus = "idle" | "loading" | "success" | "error";

/**
 * Width-morphing stateful button (idle -> loading -> success stroke draw -> idle).
 */
export function ToneStatefulButton({
  status = "idle",
  idleLabel,
  loadingLabel,
  successLabel,
  errorLabel,
  onClick,
  variant = "primary",
  size = "md",
  locale: localeProp,
  className = "",
}: {
  status?: ToneStatefulButtonStatus;
  idleLabel: string;
  loadingLabel?: string;
  successLabel?: string;
  errorLabel?: string;
  onClick?: () => void;
  variant?: "primary" | "outline" | "secondary";
  size?: "sm" | "md";
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const reduced = useReducedMotion();
  const label =
    status === "loading"
      ? (loadingLabel ?? idleLabel)
      : status === "success"
        ? (successLabel ?? (isZh ? "已完成" : "Done"))
        : status === "error"
          ? (errorLabel ?? (isZh ? "重试" : "Retry"))
          : idleLabel;

  const glassCtx = useToneGlassContext();
  const isFloatingSecondary =
    glassCtx.isInsideFloating && (variant === "outline" || variant === "secondary");

  const variantCls = {
    primary:
      status === "error"
        ? "tone-pressable tone-bevel-cta border-transparent bg-[var(--tone-danger-solid)] text-[var(--tone-ink-on-danger)] shadow-[var(--tone-bevel-primary)] hover:bg-[var(--tone-danger-solid-hover)] active:shadow-[var(--tone-bevel-pressed)]"
        : "tone-pressable tone-bevel-cta border-transparent bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)] shadow-[var(--tone-bevel-primary)] hover:bg-[var(--tone-primary-hover)] active:bg-[var(--tone-primary-active)] active:shadow-[var(--tone-bevel-pressed)]",
    outline: isFloatingSecondary
      ? "tone-pressable border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
      : "tone-pressable border-[var(--tone-border-control)] bg-transparent text-[var(--tone-ink)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]",
    secondary: isFloatingSecondary
      ? "tone-pressable border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
      : "tone-pressable border-[var(--tone-border-control)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-subtle)] active:shadow-[var(--tone-input-trough)]",
  }[variant];

  const sizeCls =
    size === "sm"
      ? "h-[var(--tone-control-h-sm)] px-3.5 text-[length:var(--tone-text-sm)]"
      : "h-[var(--tone-control-h-md)] px-4 text-[length:var(--tone-text-caption)]";

  const iconMotion = reduced
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1, width: 14 },
        exit: { opacity: 0 },
        transition: TONE_REDUCED_TRANSITION,
      }
    : {
        initial: { opacity: 0, scale: 0.6, width: 0 },
        animate: { opacity: 1, scale: 1, width: 14 },
        exit: { opacity: 0, scale: 0.6, width: 0 },
        transition: { duration: 0.16, ease: TONE_EASE_OUT },
      };

  return (
    <motion.button
      type="button"
      layout={!reduced}
      animate={!reduced && status === "error" ? { x: [0, -4, 4, -3, 3, 0] } : { x: 0 }}
      transition={reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_SNAPPY}
      disabled={status === "loading"}
      onClick={onClick}
      style={{ fontFamily: "var(--tone-font-sans)" }}
      className={toneCn(
        "tone-focus relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-visible rounded-[var(--tone-radius-md)] border font-medium transition-colors disabled:cursor-wait",
        variantCls,
        sizeCls,
        className
      )}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        {status === "loading" && (
          <motion.span
            key="spin"
            {...iconMotion}
            className="inline-flex shrink-0 items-center justify-center"
          >
            <Loader2
              size={14}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              className="tone-spinner"
            />
          </motion.span>
        )}
        {status === "success" && (
          <motion.span
            key="ok"
            {...iconMotion}
            className="inline-flex shrink-0 items-center justify-center"
          >
            <ToneIconCheck size={14} active />
          </motion.span>
        )}
        {status === "error" && (
          <motion.span
            key="err"
            {...iconMotion}
            className="inline-flex shrink-0 items-center justify-center"
          >
            <X size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          </motion.span>
        )}
      </AnimatePresence>
      <ToneTextMorph text={label} />
    </motion.button>
  );
}
