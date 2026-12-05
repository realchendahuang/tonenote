"use client";

import { AlertDialog } from "@base-ui/react/alert-dialog";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import { ToneGlassSurfaceContext } from "../glass";
import { TONE_Z_MODAL_BASE, TonePortal, useToneBasePortal, useToneLocale } from "../portal";
import { ToneButton } from "./button";

export function ToneDialog({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  maxWidth = "md",
  role = "dialog",
  closeOnBackdropClick: closeOnBackdropClickProp,
  closeOnEscape = true,
  closeDisabled = false,
  ariaDescribedby,
  locale: localeProp,
  className = "",
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  maxWidth?: "sm" | "md" | "lg";
  role?: "dialog" | "alertdialog";
  closeOnBackdropClick?: boolean;
  closeOnEscape?: boolean;
  closeDisabled?: boolean;
  ariaDescribedby?: string;
  locale?: "zh" | "en";
  className?: string;
}) {
  const closeOnBackdropClick = closeOnBackdropClickProp ?? role !== "alertdialog";
  const hasBody =
    children !== null &&
    children !== undefined &&
    children !== false &&
    (!Array.isArray(children) || children.some((c) => c !== null && c !== undefined && c !== false));
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const panelRef = React.useRef<HTMLDivElement | null>(null);
  const portal = useToneBasePortal();
  const dialogId = React.useId();
  const titleId = `${dialogId}-title`;
  const descriptionId = description ? `${dialogId}-desc` : undefined;
  const resolvedDescribedBy =
    [ariaDescribedby, descriptionId].filter(Boolean).join(" ") || undefined;

  const widthClass = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
  }[maxWidth];

  const handleOpenChange = React.useCallback(
    (
      nextOpen: boolean,
      details: { reason: string; cancel: () => void }
    ) => {
      if (nextOpen) return;
      if (closeDisabled) {
        details.cancel();
        return;
      }
      if (details.reason === "escape-key" && !closeOnEscape) {
        details.cancel();
        return;
      }
      if (details.reason === "outside-press" && !closeOnBackdropClick) {
        details.cancel();
        return;
      }
      onClose();
    },
    [closeDisabled, closeOnEscape, closeOnBackdropClick, onClose]
  );

  const panelBody = (
    <ToneGlassSurfaceContext.Provider value={true}>
      <div className="flex items-start justify-between gap-3 border-b border-[var(--tone-border)] px-5 py-4">
        <div className="min-w-0 space-y-1">
          {portal.isInline ? (
            <h2
              id={titleId}
              className="truncate text-[length:var(--tone-text-base)] font-semibold tracking-[-0.015em]"
            >
              {title}
            </h2>
          ) : role === "alertdialog" ? (
            <AlertDialog.Title
              id={titleId}
              className="truncate text-[length:var(--tone-text-base)] font-semibold tracking-[-0.015em]"
            >
              {title}
            </AlertDialog.Title>
          ) : (
            <BaseDialog.Title
              id={titleId}
              className="truncate text-[length:var(--tone-text-base)] font-semibold tracking-[-0.015em]"
            >
              {title}
            </BaseDialog.Title>
          )}
          {description &&
            (portal.isInline ? (
              <p
                id={descriptionId}
                className="text-[length:var(--tone-text-sm)] leading-relaxed text-[var(--tone-ink-muted)]"
              >
                {description}
              </p>
            ) : role === "alertdialog" ? (
              <AlertDialog.Description
                id={descriptionId}
                className="text-[length:var(--tone-text-sm)] leading-relaxed text-[var(--tone-ink-muted)]"
              >
                {description}
              </AlertDialog.Description>
            ) : (
              <BaseDialog.Description
                id={descriptionId}
                className="text-[length:var(--tone-text-sm)] leading-relaxed text-[var(--tone-ink-muted)]"
              >
                {description}
              </BaseDialog.Description>
            ))}
        </div>
        {portal.isInline ? (
          <ToneButton
            variant="ghost"
            size="icon-sm"
            disabled={closeDisabled}
            onClick={onClose}
            aria-label={isZh ? "关闭对话框" : "Close dialog"}
          >
            <X size={15} strokeWidth={1.5} absoluteStrokeWidth />
          </ToneButton>
        ) : role === "alertdialog" ? (
          <AlertDialog.Close
            disabled={closeDisabled}
            render={
              <ToneButton
                variant="ghost"
                size="icon-sm"
                disabled={closeDisabled}
                aria-label={isZh ? "关闭对话框" : "Close dialog"}
              />
            }
          >
            <X size={15} strokeWidth={1.5} absoluteStrokeWidth />
          </AlertDialog.Close>
        ) : (
          <BaseDialog.Close
            disabled={closeDisabled}
            render={
              <ToneButton
                variant="ghost"
                size="icon-sm"
                disabled={closeDisabled}
                aria-label={isZh ? "关闭对话框" : "Close dialog"}
              />
            }
          >
            <X size={15} strokeWidth={1.5} absoluteStrokeWidth />
          </BaseDialog.Close>
        )}
      </div>
      {hasBody && (
        <div className="tone-scrollbar max-h-[min(75vh,640px)] overflow-y-auto px-5 py-4">
          {children}
        </div>
      )}
      {footer && (
        <div className="tone-chrome-glass-footer flex flex-wrap items-center justify-end gap-2 border-t px-5 py-3">
          {footer}
        </div>
      )}
    </ToneGlassSurfaceContext.Provider>
  );

  // SSR / inline test mode fallback: preserves semantic dialog markup when Portal cannot mount.
  if (portal.isInline) {
    return (
      <TonePortal>
        {open && (
          <div
            role={role}
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={resolvedDescribedBy}
            onClick={closeOnBackdropClick && !closeDisabled ? onClose : undefined}
            style={{
              backgroundColor: "var(--tone-scrim)",
              fontFamily: "var(--tone-font-sans)",
              zIndex: TONE_Z_MODAL_BASE,
            }}
            className="tone-modal-scrim fixed inset-0 flex items-center justify-center p-4 antialiased"
          >
            <div
              ref={panelRef}
              tabIndex={-1}
              data-tone-glass-surface="true"
              onClick={(e) => e.stopPropagation()}
              className={toneCn(
                "tone-chrome-glass-elevated w-full overflow-hidden rounded-[var(--tone-radius-2xl)] border text-[var(--tone-ink)] outline-none",
                widthClass,
                className
              )}
            >
              {panelBody}
            </div>
          </div>
        )}
      </TonePortal>
    );
  }

  if (role === "alertdialog") {
    return (
      <>
        <span ref={portal.probeRef} style={{ display: "none" }} aria-hidden="true" />
        <AlertDialog.Root open={open} onOpenChange={handleOpenChange}>
          <AlertDialog.Portal container={portal.container}>
            <div
              data-tone-portal-layer="true"
              {...portal.attrs}
              className={portal.className || undefined}
              style={{
                display: "contents",
                ...(portal.inlineVars as React.CSSProperties),
              }}
            >
              <AlertDialog.Backdrop
                onClick={closeOnBackdropClick && !closeDisabled ? onClose : undefined}
                style={{
                  backgroundColor: "var(--tone-scrim)",
                  zIndex: "var(--tone-z-modal, 50)",
                }}
                className="tone-modal-scrim tone-popup-motion fixed inset-0"
              />
              <AlertDialog.Viewport
                style={{
                  fontFamily: "var(--tone-font-sans)",
                  zIndex: "var(--tone-z-modal, 50)",
                }}
                className="pointer-events-none fixed inset-0 flex items-center justify-center p-4 antialiased"
              >
                <AlertDialog.Popup
                  ref={panelRef}
                  aria-labelledby={titleId}
                  aria-describedby={resolvedDescribedBy}
                  data-tone-glass-surface="true"
                  className={toneCn(
                    "tone-chrome-glass-elevated tone-popup-motion pointer-events-auto w-full overflow-hidden rounded-[var(--tone-radius-2xl)] border text-[var(--tone-ink)] outline-none",
                    widthClass,
                    className
                  )}
                >
                  {panelBody}
                </AlertDialog.Popup>
              </AlertDialog.Viewport>
            </div>
          </AlertDialog.Portal>
        </AlertDialog.Root>
      </>
    );
  }

  return (
    <>
      <span ref={portal.probeRef} style={{ display: "none" }} aria-hidden="true" />
      <BaseDialog.Root
        open={open}
        modal={true}
        disablePointerDismissal={!closeOnBackdropClick || closeDisabled}
        onOpenChange={handleOpenChange}
      >
        <BaseDialog.Portal container={portal.container}>
          <div
            data-tone-portal-layer="true"
            {...portal.attrs}
            className={portal.className || undefined}
            style={{
              display: "contents",
              ...(portal.inlineVars as React.CSSProperties),
            }}
          >
            <BaseDialog.Backdrop
              style={{
                backgroundColor: "var(--tone-scrim)",
                zIndex: "var(--tone-z-modal, 50)",
              }}
              className="tone-modal-scrim tone-popup-motion fixed inset-0"
            />
            <BaseDialog.Viewport
              style={{
                fontFamily: "var(--tone-font-sans)",
                zIndex: "var(--tone-z-modal, 50)",
              }}
              className="pointer-events-none fixed inset-0 flex items-center justify-center p-4 antialiased"
            >
              <BaseDialog.Popup
                ref={panelRef}
                aria-labelledby={titleId}
                aria-describedby={resolvedDescribedBy}
                data-tone-glass-surface="true"
                className={toneCn(
                  "tone-chrome-glass-elevated tone-popup-motion pointer-events-auto w-full overflow-hidden rounded-[var(--tone-radius-2xl)] border text-[var(--tone-ink)] outline-none",
                  widthClass,
                  className
                )}
              >
                {panelBody}
              </BaseDialog.Popup>
            </BaseDialog.Viewport>
          </div>
        </BaseDialog.Portal>
      </BaseDialog.Root>
    </>
  );
}

export const Dialog = ToneDialog;
