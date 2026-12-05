"use client";

import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import { useToneLocale } from "../portal";

export type ToneAlertTone = "neutral" | "info" | "success" | "warning" | "destructive";

export function ToneAlert({
  tone = "neutral",
  title,
  children,
  action,
  dismissible = false,
  onDismiss,
  locale: localeProp,
  className = "",
}: {
  tone?: ToneAlertTone;
  title?: string;
  children?: React.ReactNode;
  action?: React.ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
  locale?: "zh" | "en";
  className?: string;
}) {
  const isZh = useToneLocale(localeProp) === "zh";
  const toneMap = {
    neutral: {
      titleInk: "var(--tone-ink)",
      icon: <Info size={15} strokeWidth={1.5} absoluteStrokeWidth className="mt-0.5 shrink-0 text-[var(--tone-ink-muted)]" />,
    },
    info: {
      titleInk: "var(--tone-ink)",
      icon: <Info size={15} strokeWidth={1.5} absoluteStrokeWidth className="mt-0.5 shrink-0 text-[var(--tone-info)]" />,
    },
    success: {
      titleInk: "var(--tone-ink)",
      icon: <CheckCircle2 size={15} strokeWidth={1.5} absoluteStrokeWidth className="mt-0.5 shrink-0 text-[var(--tone-success)]" />,
    },
    warning: {
      titleInk: "var(--tone-ink)",
      icon: <AlertTriangle size={15} strokeWidth={1.5} absoluteStrokeWidth className="mt-0.5 shrink-0 text-[var(--tone-warning)]" />,
    },
    destructive: {
      titleInk: "var(--tone-danger-ink)",
      icon: <AlertCircle size={15} strokeWidth={1.5} absoluteStrokeWidth className="mt-0.5 shrink-0 text-[var(--tone-danger)]" />,
    },
  }[tone];

  return (
    <div
      role={tone === "destructive" ? "alert" : "status"}
      className={toneCn(
        "flex items-start justify-between gap-3 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 py-2.5 text-[length:var(--tone-text-caption)] text-[var(--tone-ink-muted)]",
        className
      )}
    >
      <div className="flex min-w-0 items-start gap-2.5">
        {toneMap.icon}
        <div className="min-w-0 space-y-0.5">
          {title && (
            <div style={{ color: toneMap.titleInk }} className="font-semibold">
              {title}
            </div>
          )}
          {children && <div className="leading-relaxed">{children}</div>}
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-1.5">
        {action}
        {dismissible && onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            aria-label={isZh ? "关闭提示" : "Dismiss"}
            className="tone-focus tone-touch-target cursor-pointer rounded p-0.5 opacity-70 transition-opacity hover:opacity-100"
          >
            <X size={14} strokeWidth={1.5} absoluteStrokeWidth />
          </button>
        )}
      </div>
    </div>
  );
}

export const Alert = ToneAlert;
export type AlertTone = ToneAlertTone;
