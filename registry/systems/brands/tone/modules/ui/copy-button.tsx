"use client";

import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { type ToneLocale, triggerToneSound } from "../format";
import { ToneIconCopy } from "../icons";
import { TONE_EASE_OUT, TONE_REDUCED_TRANSITION } from "../motion-tokens";
import { triggerToneHaptic, useReducedMotion, useToneLocale } from "../portal";
import { ToneButton, type ToneButtonSize, type ToneButtonVariant } from "./button";

export function ToneCopyButton({
  value,
  label,
  copiedLabel,
  variant = "outline",
  size = "sm",
  sound = true,
  onCopied,
  locale: localeProp,
  className = "",
}: {
  value: string;
  label?: string;
  copiedLabel?: string;
  variant?: ToneButtonVariant;
  size?: ToneButtonSize;
  sound?: boolean;
  onCopied?: () => void;
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const reduced = useReducedMotion();
  const [copied, setCopied] = React.useState(false);
  const [hovered, setHovered] = React.useState(false);
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(value).catch(() => {});
    }
    triggerToneHaptic("selection");
    if (sound) triggerToneSound("confirm");
    setCopied(true);
    onCopied?.();
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 1600);
  };

  const displayLabel = copied ? (copiedLabel ?? label ?? "") : (label ?? "");

  return (
    <ToneButton
      variant={variant}
      size={size}
      onClick={handleCopy}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={
        copied
          ? (copiedLabel ?? (isZh ? "已复制" : "Copied"))
          : (label ?? (isZh ? "复制" : "Copy"))
      }
      className={className}
    >
      <ToneIconCopy size={14} active={copied} hovered={hovered} />
      {(label || copiedLabel) && (
        <span className="relative inline-grid items-center justify-items-center overflow-hidden">
          {label && (
            <span
              aria-hidden="true"
              className="pointer-events-none invisible col-start-1 row-start-1 whitespace-nowrap select-none"
            >
              {label}
            </span>
          )}
          {copiedLabel && (
            <span
              aria-hidden="true"
              className="pointer-events-none invisible col-start-1 row-start-1 whitespace-nowrap select-none"
            >
              {copiedLabel}
            </span>
          )}
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={displayLabel}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={
                reduced ? TONE_REDUCED_TRANSITION : { duration: 0.16, ease: TONE_EASE_OUT }
              }
              className="col-start-1 row-start-1 inline-block whitespace-nowrap"
            >
              {displayLabel}
            </motion.span>
          </AnimatePresence>
        </span>
      )}
    </ToneButton>
  );
}

export const CopyButton = ToneCopyButton;
