"use client";

import { AlertTriangle } from "lucide-react";
import * as React from "react";
import type { ToneLocale } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import { useToneLocale } from "../runtime";
import { ToneDialog, ToneDialogAction } from "./dialog";

/* ==========================================================================
 * 3. Feedback & Overlay Components (11 Exports)
 * ========================================================================== */

export type ToneConfirmDialogTone = "default" | "destructive" | "warning";

export function ToneConfirmDialog({
  open,
  onClose,
  onOpenChange,
  onConfirm,
  title,
  message,
  confirmLabel,
  cancelLabel,
  tone,
  destructive = false,
  loading = false,
  size = "md",
  locale: localeProp,
  className = "",
}: {
  open: boolean;
  onClose?: () => void;
  onOpenChange?: (open: boolean) => void;
  onConfirm: () => void;
  title: string;
  message?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  /** Semantic emphasis tone (`"default"` | `"warning"` | `"destructive"`). Overrides `destructive` when provided. */
  tone?: ToneConfirmDialogTone;
  destructive?: boolean;
  loading?: boolean;
  size?: "sm" | "md";
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh" || locale === "zh-tw";
  const messageId = React.useId();
  const resolvedTone: ToneConfirmDialogTone = tone ?? (destructive ? "destructive" : "default");
  const isDestructive = resolvedTone === "destructive";
  const isWarning = resolvedTone === "warning";
  const handleClose = React.useCallback(() => {
    onClose?.();
    onOpenChange?.(false);
  }, [onClose, onOpenChange]);

  return (
    <ToneDialog
      open={open}
      onClose={handleClose}
      title={title}
      role="alertdialog"
      ariaDescribedby={message || isWarning ? messageId : undefined}
      closeOnBackdropClick={!loading}
      closeOnEscape={!loading}
      closeDisabled={loading}
      locale={locale}
      maxWidth="sm"
      className={className}
      footer={
        <>
          <ToneDialogAction
            variant="secondary"
            size={size}
            disabled={loading}
            onClick={handleClose}
          >
            {cancelLabel ?? (isZh ? "取消" : "Cancel")}
          </ToneDialogAction>
          <ToneDialogAction
            variant={isDestructive ? "destructive" : "primary"}
            size={size}
            loading={loading}
            onClick={onConfirm}
          >
            {confirmLabel ?? (isZh ? "确认" : "Confirm")}
          </ToneDialogAction>
        </>
      }
    >
      {isWarning ? (
        <div
          data-tone="warning"
          className="flex items-start gap-2.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-warning-border)] bg-[var(--tone-warning-soft)] px-3 py-2.5"
        >
          <span
            data-checked=""
            aria-hidden="true"
            className="tone-mark-pop mt-0.5 inline-flex shrink-0 text-[var(--tone-warning)]"
          >
            <AlertTriangle size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          </span>
          <p
            id={messageId}
            className="text-[length:var(--tone-text-caption)] leading-relaxed text-[var(--tone-ink-secondary)]"
          >
            {message ??
              (isZh
                ? "请确认该操作的影响后再继续。"
                : "Review the impact of this action before continuing.")}
          </p>
        </div>
      ) : message ? (
        <p
          id={messageId}
          data-tone={resolvedTone}
          className="text-[length:var(--tone-text-caption)] leading-relaxed text-[var(--tone-ink-secondary)]"
        >
          {message}
        </p>
      ) : null}
    </ToneDialog>
  );
}

export const ConfirmDialog = ToneConfirmDialog;
export type ConfirmDialogTone = ToneConfirmDialogTone;
