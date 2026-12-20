"use client";

import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type * as React from "react";
import { toneCn } from "../cn";
import type { ToneLocale } from "../format";
import { TONE_ICON_STROKE, ToneIconCheck } from "../icons";
import {
  resolveToneTransition,
  TONE_DURATIONS,
  TONE_EASE_OUT,
  TONE_ENTER_TRANSITION,
  TONE_ERROR_SHAKE,
  TONE_EXIT_TRANSITION,
  TONE_PRESS,
  TONE_SPRING_SNAPPY,
} from "../motion-tokens";
import { useToneGlassContext, useToneLocale, useToneMotionMode } from "../runtime";
import { getToneButtonVariantClass, type ToneButtonVariant } from "./button";
import { ToneTextMorph } from "./presence";
import { ToneSpinner } from "./spinner";

export type ToneStatefulButtonStatus = "idle" | "loading" | "success" | "error";
export type ToneStatefulButtonVariant = Extract<
  ToneButtonVariant,
  "primary" | "secondary" | "accent" | "destructive"
>;

/**
 * Width-locked stateful button (idle -> loading -> success stroke draw -> idle)
 * with zero horizontal layout jitter across state transitions.
 */
export function ToneStatefulButton({
  ref,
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
  disabled,
  style,
  ...rest
}: Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "children" | "onClick" | "onAnimationStart" | "onDrag" | "onDragStart" | "onDragEnd"
> & {
  ref?: React.Ref<HTMLButtonElement>;
  status?: ToneStatefulButtonStatus;
  idleLabel: string;
  loadingLabel?: string;
  successLabel?: string;
  errorLabel?: string;
  onClick?: (e?: React.MouseEvent<HTMLButtonElement>) => void;
  variant?: ToneStatefulButtonVariant;
  size?: "sm" | "md" | "lg";
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const springTx = resolveToneTransition(TONE_SPRING_SNAPPY, motionMode);
  const enterTx = resolveToneTransition(TONE_ENTER_TRANSITION, motionMode);
  const exitTx = resolveToneTransition(TONE_EXIT_TRANSITION, motionMode);
  const shakeTx = resolveToneTransition(TONE_ERROR_SHAKE.transition, motionMode);
  const resolvedLoadingLabel = loadingLabel ?? idleLabel;
  const resolvedSuccessLabel = successLabel ?? (isZh ? "已完成" : "Done");
  const resolvedErrorLabel = errorLabel ?? (isZh ? "重试" : "Retry");
  const label =
    status === "loading"
      ? resolvedLoadingLabel
      : status === "success"
        ? resolvedSuccessLabel
        : status === "error"
          ? resolvedErrorLabel
          : idleLabel;

  const glassCtx = useToneGlassContext();
  const effectiveVariant: ToneStatefulButtonVariant =
    status === "error" && (variant === "primary" || variant === "accent") ? "destructive" : variant;
  const variantCls = getToneButtonVariantClass(effectiveVariant, {
    insideFloating: glassCtx.isInsideFloating,
  });

  const sizeCls =
    size === "sm"
      ? "h-[var(--tone-control-h-sm)] px-3 text-[length:var(--tone-text-sm)]"
      : size === "lg"
        ? "h-[var(--tone-control-h-lg)] px-5 text-[length:var(--tone-text-base)]"
        : "h-[var(--tone-control-h-md)] px-4 text-[length:var(--tone-text-caption)]";

  const iconMotion =
    motionMode === "instant"
      ? {
          initial: false as const,
          animate: { opacity: 1 },
          exit: undefined,
          transition: enterTx,
        }
      : reduced
        ? {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0, transition: exitTx },
            transition: enterTx,
          }
        : {
            initial: { opacity: 0, scale: 0.65 },
            animate: { opacity: 1, scale: 1 },
            exit: { opacity: 0, scale: 0.65, transition: exitTx },
            transition: enterTx,
          };

  return (
    <motion.button
      ref={ref}
      type="button"
      data-status={status}
      data-variant={effectiveVariant}
      data-size={size}
      aria-busy={status === "loading" || undefined}
      animate={!reduced && status === "error" ? { x: TONE_ERROR_SHAKE.x } : { x: 0 }}
      whileTap={
        !reduced && status !== "loading" && !disabled
          ? {
              scale: TONE_PRESS.control,
              transition: { duration: TONE_DURATIONS.instant, ease: TONE_EASE_OUT },
            }
          : undefined
      }
      transition={{
        x: shakeTx,
        scale: springTx,
      }}
      disabled={Boolean(disabled) || status === "loading"}
      onClick={(e) => onClick?.(e)}
      style={{ fontFamily: "var(--tone-font-sans)", ...style }}
      className={toneCn(
        "tone-focus tone-touch-target relative inline-flex cursor-pointer items-center justify-center overflow-visible rounded-[var(--tone-radius-md)] border font-medium whitespace-nowrap select-none transition-[background-color,border-color,color,box-shadow,opacity] duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] disabled:cursor-wait",
        variantCls,
        sizeCls,
        className
      )}
      {...rest}
    >
      <span className="relative inline-grid items-center justify-items-center">
        <span
          aria-hidden="true"
          className="pointer-events-none invisible col-start-1 row-start-1 inline-flex items-center justify-center gap-2 whitespace-nowrap select-none"
        >
          <span>{idleLabel}</span>
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none invisible col-start-1 row-start-1 inline-flex items-center justify-center gap-2 whitespace-nowrap select-none"
        >
          <span className="inline-block h-3.5 w-3.5 shrink-0" />
          <span>{resolvedLoadingLabel}</span>
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none invisible col-start-1 row-start-1 inline-flex items-center justify-center gap-2 whitespace-nowrap select-none"
        >
          <span className="inline-block h-3.5 w-3.5 shrink-0" />
          <span>{resolvedSuccessLabel}</span>
        </span>
        {(errorLabel !== undefined || status === "error") && (
          <span
            aria-hidden="true"
            className="pointer-events-none invisible col-start-1 row-start-1 inline-flex items-center justify-center gap-2 whitespace-nowrap select-none"
          >
            <span className="inline-block h-3.5 w-3.5 shrink-0" />
            <span>{resolvedErrorLabel}</span>
          </span>
        )}
        <span className="col-start-1 row-start-1 inline-flex items-center justify-center gap-2 whitespace-nowrap">
          <AnimatePresence mode="popLayout" initial={false}>
            {status === "loading" && (
              <motion.span
                key="spin"
                {...iconMotion}
                className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center"
              >
                <ToneSpinner
                  size="sm"
                  role="presentation"
                  aria-hidden="true"
                  className="text-current"
                />
              </motion.span>
            )}
            {status === "success" && (
              <motion.span
                key="ok"
                {...iconMotion}
                className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center"
              >
                <ToneIconCheck size={14} active />
              </motion.span>
            )}
            {status === "error" && (
              <motion.span
                key="err"
                {...iconMotion}
                className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center"
              >
                <X size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </motion.span>
            )}
          </AnimatePresence>
          <span className="inline-flex items-center">
            <ToneTextMorph text={label} />
          </span>
        </span>
      </span>
    </motion.button>
  );
}

ToneStatefulButton.displayName = "ToneStatefulButton";
