"use client";

import { motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import { TONE_EASE_OUT, TONE_REDUCED_TRANSITION } from "../motion-tokens";
import { useReducedMotion } from "../portal";
import { ToneCopyButton } from "./copy-button";

export function ToneChatMessage({
  role,
  content,
  timestamp,
  streaming = false,
  actions,
  copyText,
  className = "",
}: {
  role: "user" | "assistant";
  content: React.ReactNode;
  timestamp?: string;
  streaming?: boolean;
  actions?: React.ReactNode;
  copyText?: string;
  className?: string;
}) {
  const reduced = useReducedMotion();

  if (role === "user") {
    return (
      <motion.div
        initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={reduced ? TONE_REDUCED_TRANSITION : { duration: 0.22, ease: TONE_EASE_OUT }}
        className={toneCn("flex justify-end", className)}
      >
        <div className="tone-wrap-phrase max-w-xl rounded-[var(--tone-radius-lg)] rounded-tr-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-4 py-2.5 text-[length:var(--tone-text-base)] leading-relaxed text-[var(--tone-ink)]">
          {content}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduced ? TONE_REDUCED_TRANSITION : { duration: 0.22, ease: TONE_EASE_OUT }}
      className={toneCn("space-y-2", className)}
    >
      <div className="tone-wrap-phrase text-[length:var(--tone-text-base)] leading-[1.7] text-[var(--tone-ink)]">
        {content}
        {streaming && <span aria-hidden="true" className="tone-stream-caret ml-1" />}
      </div>
      {(copyText || actions || timestamp) && (
        <div className="flex flex-wrap items-center gap-2 pt-0.5 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]">
          {copyText && <ToneCopyButton value={copyText} variant="ghost" size="sm" />}
          {actions}
          {timestamp && (
            <span className="tone-tabular ml-auto text-[length:var(--tone-text-xs)]">
              {timestamp}
            </span>
          )}
        </div>
      )}
    </motion.div>
  );
}
