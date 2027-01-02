"use client";

import { ChevronDown, Delete } from "lucide-react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import { isToneZhLocale, type ToneLocale, triggerToneSound } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import {
  resolveToneTransition,
  TONE_DURATIONS,
  TONE_EASE_DRAWER,
  TONE_SPRING_FLUID,
} from "../motion-tokens";
import { TonePortal, useModalStack } from "../portal";
import {
  ToneGlassSurfaceProvider,
  triggerToneHaptic,
  useToneLocale,
  useToneMotionMode,
} from "../runtime";
import { ToneCollapse } from "./presence";

export type ToneNumberKeyboardMode = "default" | "sidebar";

export interface ToneNumberKeyboardProps {
  /** Controls visibility when rendered as a bottom sheet overlay (default `true`). */
  open?: boolean;
  onClose?: () => void;
  /** Fired whenever a digit or extra key is pressed. */
  onInput: (key: string) => void;
  /** Fired on backspace tap or repeated long-press hold. */
  onDelete?: () => void;
  /** Fired on confirm/submit key press (primarily in `mode="sidebar"`). */
  onConfirm?: () => void;
  /** `"default"` renders a 3-column pad; `"sidebar"` adds a right-hand Delete + Confirm column. */
  mode?: ToneNumberKeyboardMode;
  /** Optional bottom-left extra key (e.g. `"."` for currency or `"X"` for ID). Pass `null` to hide. */
  extraKey?: string | null;
  /** Randomize 0–9 key positions when mounted/opened (useful for payment PINs). */
  shuffle?: boolean;
  /** Optional header title bar (with dismiss chevron). */
  title?: string;
  confirmLabel?: string;
  confirmDisabled?: boolean;
  /** Render inline inside a card/container instead of fixed to the bottom viewport edge. */
  inline?: boolean;
  disabled?: boolean;
  haptic?: boolean;
  sound?: boolean;
  locale?: ToneLocale;
  className?: string;
}

const NUM_KBD_BASE_DIGITS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"] as const;

function shuffleNumDigits(): string[] {
  const arr = [...NUM_KBD_BASE_DIGITS];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = arr[i]!;
    arr[i] = arr[j]!;
    arr[j] = tmp;
  }
  return arr;
}

/**
 * Native-grade custom mobile numeric keypad (`ToneNumberKeyboard`) eliminating native keyboard
 * viewport jump for PINs, currency amounts, and verification codes. Supports long-press delete,
 * optional key shuffling, sidebar Confirm CTA, haptics, and four-way safe areas.
 */
export const ToneNumberKeyboard = React.forwardRef<HTMLDivElement, ToneNumberKeyboardProps>(
  function ToneNumberKeyboard(
    {
      open = true,
      onClose,
      onInput,
      onDelete,
      onConfirm,
      mode = "default",
      extraKey = ".",
      shuffle = false,
      title,
      confirmLabel,
      confirmDisabled = false,
      inline = false,
      disabled = false,
      haptic = true,
      sound = false,
      locale: localeProp,
      className = "",
    },
    ref
  ) {
    const locale = useToneLocale(localeProp);
    const isZh = isToneZhLocale(locale);
    const motionMode = useToneMotionMode();
    const reduced = motionMode !== "normal";
    const { zIndex } = useModalStack(!inline && open, onClose, "floating");
    const drawerEnterTx = resolveToneTransition(
      { duration: TONE_DURATIONS.surface, ease: TONE_EASE_DRAWER },
      motionMode
    );
    const drawerExitTx = resolveToneTransition(
      { duration: TONE_DURATIONS.control, ease: TONE_EASE_DRAWER },
      motionMode
    );
    const keyShuffleTx = resolveToneTransition(TONE_SPRING_FLUID, motionMode);
    const keypadGroupId = React.useId();

    const [digits, setDigits] = React.useState<string[]>(() => [...NUM_KBD_BASE_DIGITS]);
    const holdTimeoutRef = React.useRef<number | null>(null);
    const holdIntervalRef = React.useRef<number | null>(null);
    const longPressFiredRef = React.useRef(false);

    React.useEffect(() => {
      if (open) {
        setDigits(shuffle ? shuffleNumDigits() : [...NUM_KBD_BASE_DIGITS]);
      }
    }, [open, shuffle]);

    const clearHoldTimers = React.useCallback(() => {
      if (holdTimeoutRef.current !== null) {
        window.clearTimeout(holdTimeoutRef.current);
        holdTimeoutRef.current = null;
      }
      if (holdIntervalRef.current !== null) {
        window.clearInterval(holdIntervalRef.current);
        holdIntervalRef.current = null;
      }
    }, []);

    React.useEffect(() => clearHoldTimers, [clearHoldTimers]);

    const fireFeedback = React.useCallback(
      (kind: "selection" | "impact-light" = "selection") => {
        if (haptic) triggerToneHaptic(kind);
        if (sound) triggerToneSound("tick");
      },
      [haptic, sound]
    );

    const onDeleteRef = React.useRef(onDelete);
    onDeleteRef.current = onDelete;
    const fireFeedbackRef = React.useRef(fireFeedback);
    fireFeedbackRef.current = fireFeedback;

    const handleKeyPress = (key: string) => {
      if (disabled) return;
      fireFeedback("selection");
      onInput(key);
    };

    const handleDeleteStart = (e: React.PointerEvent<HTMLButtonElement>) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if (!onDeleteRef.current) return;
      longPressFiredRef.current = false;
      clearHoldTimers();
      holdTimeoutRef.current = window.setTimeout(() => {
        longPressFiredRef.current = true;
        fireFeedbackRef.current("selection");
        onDeleteRef.current?.();
        holdIntervalRef.current = window.setInterval(() => {
          if (!onDeleteRef.current) {
            clearHoldTimers();
            return;
          }
          fireFeedbackRef.current("selection");
          onDeleteRef.current();
        }, 75);
      }, 420);
    };

    const handleDeleteCancel = () => {
      clearHoldTimers();
      longPressFiredRef.current = false;
    };

    const handleDeleteClick = () => {
      clearHoldTimers();
      if (longPressFiredRef.current) {
        longPressFiredRef.current = false;
        return;
      }
      if (!onDeleteRef.current) return;
      fireFeedbackRef.current("selection");
      onDeleteRef.current();
    };

    const keyRadiusCls = inline
      ? "rounded-[var(--tone-radius-concentric)]"
      : "rounded-[var(--tone-radius-md)]";
    const keyCls = toneCn(
      "tone-focus tone-tap-highlight-none tone-pressable tone-tabular flex h-12 cursor-pointer items-center justify-center bg-[var(--tone-bg-surface)] text-[length:var(--tone-text-xl)] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)] select-none hover:bg-[var(--tone-bg-hover)] active:bg-[var(--tone-bg-active)]",
      keyRadiusCls
    );

    const resolvedConfirm = confirmLabel ?? (isZh ? "完成" : "Done");
    const firstNine = digits.slice(0, 9);
    const lastDigit = digits[9] ?? "0";

    const keypadBody = (
      <div
        ref={ref}
        role="group"
        aria-disabled={disabled || undefined}
        aria-label={title ?? (isZh ? "数字键盘" : "Number keyboard")}
        data-tone-number-keyboard="true"
        data-disabled={disabled ? "true" : undefined}
        data-tone-glass-host={!inline ? "" : undefined}
        data-tone-glass-surface={!inline ? "true" : undefined}
        data-tone-glass-edge={!inline ? "bar" : undefined}
        style={
          {
            fontFamily: "var(--tone-font-sans)",
            ...(inline
              ? {
                  "--tone-parent-radius": "var(--tone-radius-xl)",
                  "--tone-parent-pad": "8px",
                }
              : {}),
          } as React.CSSProperties
        }
        className={toneCn(
          "w-full border-t pt-2 select-none",
          inline
            ? "rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2 pb-2"
            : "tone-glass-floating pl-[max(8px,var(--tone-safe-left))] pr-[max(8px,var(--tone-safe-right))] pb-[max(10px,var(--tone-safe-bottom))]",
          disabled && "pointer-events-none opacity-[var(--tone-opacity-disabled,0.45)]",
          className
        )}
      >
        {(title || onClose) && (
          <div className="mb-1.5 flex items-center justify-between px-1.5 pb-1">
            <span className="text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]">
              {title ?? ""}
            </span>
            {onClose && (
              <button
                type="button"
                onClick={() => {
                  fireFeedback("selection");
                  onClose();
                }}
                aria-label={isZh ? "收起键盘" : "Hide keyboard"}
                className="tone-focus tone-pressable tone-press-icon tone-touch-target tone-tap-highlight-none inline-flex h-7 w-9 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <ChevronDown size={16} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
            )}
          </div>
        )}

        {mode === "sidebar" ? (
          <LayoutGroup id={keypadGroupId}>
            <div className="grid grid-cols-4 gap-1.5">
              <div className="col-span-3 grid grid-cols-3 gap-1.5">
                {firstNine.map((d) => (
                  <motion.button
                    key={d}
                    layout={!reduced ? "position" : false}
                    transition={keyShuffleTx}
                    type="button"
                    onClick={() => handleKeyPress(d)}
                    className={keyCls}
                  >
                    {d}
                  </motion.button>
                ))}
                {extraKey ? (
                  <>
                    <motion.button
                      key={lastDigit}
                      layout={!reduced ? "position" : false}
                      transition={keyShuffleTx}
                      type="button"
                      onClick={() => handleKeyPress(lastDigit)}
                      className={toneCn(keyCls, "col-span-2")}
                    >
                      {lastDigit}
                    </motion.button>
                    <button
                      type="button"
                      onClick={() => handleKeyPress(extraKey)}
                      className={keyCls}
                    >
                      {extraKey}
                    </button>
                  </>
                ) : (
                  <motion.button
                    key={lastDigit}
                    layout={!reduced ? "position" : false}
                    transition={keyShuffleTx}
                    type="button"
                    onClick={() => handleKeyPress(lastDigit)}
                    className={toneCn(keyCls, "col-span-3")}
                  >
                    {lastDigit}
                  </motion.button>
                )}
              </div>

              <div className="col-span-1 flex flex-col gap-1.5">
                <button
                  type="button"
                  aria-label={isZh ? "删除" : "Delete"}
                  onClick={handleDeleteClick}
                  onPointerDown={handleDeleteStart}
                  onPointerUp={clearHoldTimers}
                  onPointerLeave={handleDeleteCancel}
                  onPointerCancel={handleDeleteCancel}
                  onBlur={handleDeleteCancel}
                  className={toneCn(
                    keyCls,
                    "h-12 bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)]"
                  )}
                >
                  <Delete size={19} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                </button>
                <button
                  type="button"
                  disabled={confirmDisabled}
                  onClick={() => {
                    if (confirmDisabled) return;
                    fireFeedback("impact-light");
                    onConfirm?.();
                  }}
                  className={toneCn(
                    "tone-focus tone-tap-highlight-none tone-pressable tone-bevel-cta flex flex-1 cursor-pointer items-center justify-center border border-transparent bg-[var(--tone-primary)] px-2 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-on-primary)] shadow-[var(--tone-bevel-primary)] hover:bg-[var(--tone-primary-hover)] active:bg-[var(--tone-primary-active)] active:shadow-[var(--tone-bevel-pressed)]",
                    keyRadiusCls,
                    confirmDisabled &&
                      "cursor-not-allowed opacity-[var(--tone-opacity-disabled,0.45)]"
                  )}
                >
                  {resolvedConfirm}
                </button>
              </div>
            </div>
          </LayoutGroup>
        ) : (
          <LayoutGroup id={keypadGroupId}>
            <div className="grid grid-cols-3 gap-1.5">
              {firstNine.map((d) => (
                <motion.button
                  key={d}
                  layout={!reduced ? "position" : false}
                  transition={keyShuffleTx}
                  type="button"
                  onClick={() => handleKeyPress(d)}
                  className={keyCls}
                >
                  {d}
                </motion.button>
              ))}
              {extraKey ? (
                <button
                  type="button"
                  onClick={() => handleKeyPress(extraKey)}
                  className={toneCn(
                    keyCls,
                    "bg-transparent shadow-none hover:bg-[var(--tone-bg-hover)]"
                  )}
                >
                  {extraKey}
                </button>
              ) : onClose ? (
                <button
                  type="button"
                  aria-label={isZh ? "收起键盘" : "Hide keyboard"}
                  onClick={() => {
                    fireFeedback("selection");
                    onClose();
                  }}
                  className={toneCn(
                    keyCls,
                    "bg-transparent text-[var(--tone-ink-secondary)] shadow-none hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                  )}
                >
                  <ChevronDown size={19} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                </button>
              ) : (
                <span aria-hidden="true" className="h-12" />
              )}
              <motion.button
                key={lastDigit}
                layout={!reduced ? "position" : false}
                transition={keyShuffleTx}
                type="button"
                onClick={() => handleKeyPress(lastDigit)}
                className={keyCls}
              >
                {lastDigit}
              </motion.button>
              <button
                type="button"
                aria-label={isZh ? "删除" : "Delete"}
                onClick={handleDeleteClick}
                onPointerDown={handleDeleteStart}
                onPointerUp={clearHoldTimers}
                onPointerLeave={handleDeleteCancel}
                onPointerCancel={handleDeleteCancel}
                onBlur={handleDeleteCancel}
                className={toneCn(
                  keyCls,
                  "bg-transparent text-[var(--tone-ink-secondary)] shadow-none hover:bg-[var(--tone-bg-hover)]"
                )}
              >
                <Delete size={19} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
            </div>
          </LayoutGroup>
        )}
      </div>
    );

    if (inline) {
      return (
        <ToneCollapse open={open} unmountOnExit>
          {keypadBody}
        </ToneCollapse>
      );
    }

    return (
      <TonePortal>
        <AnimatePresence>
          {open && (
            <motion.div
              key="tone-num-kbd"
              initial={reduced ? { opacity: 0 } : { y: "100%" }}
              animate={reduced ? { opacity: 1 } : { y: 0 }}
              exit={
                reduced
                  ? { opacity: 0, transition: drawerExitTx }
                  : { y: "100%", transition: drawerExitTx }
              }
              transition={drawerEnterTx}
              style={{ zIndex: Math.max(zIndex, 60) }}
              className="fixed inset-x-0 bottom-0"
            >
              <ToneGlassSurfaceProvider tier="floating">{keypadBody}</ToneGlassSurfaceProvider>
            </motion.div>
          )}
        </AnimatePresence>
      </TonePortal>
    );
  }
);

ToneNumberKeyboard.displayName = "ToneNumberKeyboard";

export const NumberKeyboard = ToneNumberKeyboard;
