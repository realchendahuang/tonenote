"use client";

import { AlertCircle, AlertTriangle, CheckCircle2, Info, Sparkles, X } from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import { useToneLocale } from "../runtime";
import { ToneCollapse } from "./presence";

export type ToneAlertTone =
  | "neutral"
  | "info"
  | "success"
  | "warning"
  | "danger"
  | "destructive"
  | "ai";

export interface ToneAlertProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: ToneAlertTone;
  title?: string;
  children?: React.ReactNode;
  action?: React.ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
  locale?: "zh" | "en";
}

export const ToneAlert = React.forwardRef<HTMLDivElement, ToneAlertProps>(function ToneAlert(
  {
    tone = "neutral",
    title,
    children,
    action,
    dismissible = false,
    onDismiss,
    locale: localeProp,
    className = "",
    style,
    ...rest
  },
  ref
) {
  const isZh = useToneLocale(localeProp) === "zh";
  const [dismissed, setDismissed] = React.useState(false);

  const resolvedTone = tone === "danger" ? "destructive" : tone;
  const hasMultiBlock = Boolean(title && children);
  const toneMap = {
    neutral: {
      surfaceClass: "border-[var(--tone-border)] bg-[var(--tone-bg-surface)]",
      titleInk: "var(--tone-ink)",
      icon: (
        <Info
          size={15}
          strokeWidth={1.5}
          absoluteStrokeWidth
          className="tone-control-row-leading shrink-0 text-[var(--tone-ink-muted)]"
        />
      ),
    },
    info: {
      surfaceClass: "border-[var(--tone-info-border)] bg-[var(--tone-info-soft)]",
      titleInk: "var(--tone-info-ink)",
      icon: (
        <Info
          size={15}
          strokeWidth={1.5}
          absoluteStrokeWidth
          className="tone-control-row-leading shrink-0 text-[var(--tone-info)]"
        />
      ),
    },
    success: {
      surfaceClass: "border-[var(--tone-success-border)] bg-[var(--tone-success-soft)]",
      titleInk: "var(--tone-success-ink)",
      icon: (
        <CheckCircle2
          size={15}
          strokeWidth={1.5}
          absoluteStrokeWidth
          className="tone-control-row-leading shrink-0 text-[var(--tone-success)]"
        />
      ),
    },
    warning: {
      surfaceClass: "border-[var(--tone-warning-border)] bg-[var(--tone-warning-soft)]",
      titleInk: "var(--tone-warning-ink)",
      icon: (
        <AlertTriangle
          size={15}
          strokeWidth={1.5}
          absoluteStrokeWidth
          className="tone-control-row-leading shrink-0 text-[var(--tone-warning)]"
        />
      ),
    },
    destructive: {
      surfaceClass: "border-[var(--tone-danger-border)] bg-[var(--tone-danger-soft)]",
      titleInk: "var(--tone-danger-ink)",
      icon: (
        <AlertCircle
          size={15}
          strokeWidth={1.5}
          absoluteStrokeWidth
          className="tone-control-row-leading shrink-0 text-[var(--tone-danger)]"
        />
      ),
    },
    ai: {
      surfaceClass: "border-[var(--tone-ai-border)] bg-[var(--tone-ai-soft)]",
      titleInk: "var(--tone-ai-ink)",
      icon: (
        <Sparkles
          size={15}
          strokeWidth={1.5}
          absoluteStrokeWidth
          className="tone-control-row-leading shrink-0 text-[var(--tone-ai)]"
        />
      ),
    },
  }[resolvedTone];

  const handleDismiss = () => {
    setDismissed(true);
    onDismiss?.();
  };

  const alertNode = (
    <div
      ref={ref}
      role={resolvedTone === "destructive" ? "alert" : "status"}
      data-variant={resolvedTone}
      style={{ fontFamily: "var(--tone-font-sans)", ...style }}
      className={toneCn(
        "flex justify-between gap-3 rounded-[var(--tone-radius-lg)] border px-3.5 py-2.5 text-[length:var(--tone-text-caption)] text-[var(--tone-ink-secondary)]",
        hasMultiBlock ? "items-start" : "items-center",
        toneMap.surfaceClass,
        className
      )}
      {...rest}
    >
      <div
        data-multiline={hasMultiBlock ? "true" : undefined}
        style={{ "--tone-control-size": "15px" } as React.CSSProperties}
        className="tone-control-row min-w-0 flex-1"
      >
        {toneMap.icon}
        <div className="tone-control-row-body min-w-0 space-y-0.5">
          {title && (
            <div style={{ color: toneMap.titleInk }} className="font-semibold">
              {title}
            </div>
          )}
          {children && <div className="leading-relaxed">{children}</div>}
        </div>
      </div>
      {(action || dismissible) && (
        <div className="flex shrink-0 items-center gap-1.5">
          {action}
          {dismissible && (
            <button
              type="button"
              onClick={handleDismiss}
              aria-label={isZh ? "关闭提示" : "Dismiss"}
              className="tone-focus tone-touch-target cursor-pointer rounded p-0.5 text-[var(--tone-ink-secondary)] transition-colors hover:text-[var(--tone-ink)]"
            >
              <X size={14} strokeWidth={1.5} absoluteStrokeWidth />
            </button>
          )}
        </div>
      )}
    </div>
  );

  if (!dismissible) return alertNode;

  return (
    <ToneCollapse open={!dismissed} unmountOnExit>
      {alertNode}
    </ToneCollapse>
  );
});

ToneAlert.displayName = "ToneAlert";

export const Alert = ToneAlert;
export type AlertTone = ToneAlertTone;
export type AlertProps = ToneAlertProps;
