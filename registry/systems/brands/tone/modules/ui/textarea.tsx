"use client";

import { AlertCircle } from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import { isImeComposing } from "../runtime";
import {
  type ToneInputSurface,
  toneFieldSurfaceClass,
  useToneFieldContext,
  useToneFormError,
} from "./field";
import { ToneCollapse } from "./presence";

export interface ToneTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  size?: "sm" | "md" | "lg";
  surface?: ToneInputSurface;
  showCount?: boolean;
  autoResize?: boolean;
  error?: string | boolean | null;
}

export const ToneTextarea = React.forwardRef<HTMLTextAreaElement, ToneTextareaProps>(
  function ToneTextarea(
    {
      size = "md",
      surface = "default",
      showCount = false,
      autoResize = true,
      error,
      maxLength,
      value,
      defaultValue,
      onChange,
      onKeyDown,
      style,
      className = "",
      "aria-invalid": ariaInvalidProp,
      "aria-describedby": ariaDescribedbyProp,
      ...rest
    },
    ref
  ) {
    const fieldCtx = useToneFieldContext();
    const resolvedName = rest.name ?? fieldCtx?.name;
    const formError = useToneFormError(resolvedName);
    const [uncontrolledLen, setUncontrolledLen] = React.useState(
      defaultValue !== undefined ? String(defaultValue).length : 0
    );
    const errorId = React.useId();
    const isAriaInvalid = ariaInvalidProp === true || ariaInvalidProp === "true";
    const effectiveDisabled = Boolean(rest.disabled ?? fieldCtx?.disabled);
    const effectiveRequired = Boolean(rest.required ?? fieldCtx?.required);
    const effectiveId = rest.id ?? fieldCtx?.controlId;
    const inheritedError = fieldCtx ? null : formError;
    const hasError =
      Boolean(error) || isAriaInvalid || Boolean(fieldCtx?.invalid) || Boolean(inheritedError);
    const errorMessage =
      typeof error === "string" && error.length > 0
        ? error
        : error === false
          ? null
          : inheritedError;
    const showInlineError = Boolean(errorMessage && !fieldCtx?.errorMessage);
    const lastErrorRef = React.useRef<string | null>(errorMessage);
    if (errorMessage) lastErrorRef.current = errorMessage;
    const length = value !== undefined ? String(value).length : uncontrolledLen;
    const isAtLimit = Boolean(maxLength && length >= maxLength);
    const isNearLimit = Boolean(maxLength && !isAtLimit && length >= Math.floor(maxLength * 0.9));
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
      <div className="w-full min-w-0">
        <textarea
          {...rest}
          ref={ref}
          id={effectiveId}
          name={resolvedName}
          disabled={effectiveDisabled}
          required={effectiveRequired}
          value={value}
          defaultValue={defaultValue}
          maxLength={maxLength}
          data-invalid={hasError ? "true" : undefined}
          data-disabled={effectiveDisabled ? "true" : undefined}
          aria-invalid={hasError ? true : ariaInvalidProp}
          aria-describedby={describedBy}
          onChange={(e) => {
            if (value === undefined) setUncontrolledLen(e.target.value.length);
            onChange?.(e);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && isImeComposing(e)) {
              e.preventDefault();
              return;
            }
            onKeyDown?.(e);
          }}
          style={{ fontFamily: "var(--tone-font-sans)", ...style }}
          className={toneCn(
            "tone-input-focus w-full min-w-0 text-[16px] leading-relaxed text-[var(--tone-ink)] outline-none",
            autoResize ? "tone-field-autosize resize-none" : "resize-y",
            "placeholder:text-[var(--tone-ink-faint)] disabled:cursor-not-allowed",
            size === "sm"
              ? "min-h-[68px] rounded-[calc(var(--tone-radius-md)*0.8)] px-2.5 py-1.5 sm:text-[length:var(--tone-text-sm)]"
              : size === "lg"
                ? "min-h-[108px] rounded-[calc(var(--tone-radius-md)*1.2)] px-3.5 py-2.5 sm:text-[length:var(--tone-text-base)]"
                : "min-h-[84px] rounded-[var(--tone-radius-md)] px-3 py-2 sm:text-[length:var(--tone-text-caption)]",
            toneFieldSurfaceClass(surface, hasError),
            surface === "underline" && "px-1",
            className
          )}
        />
        {showCount ? (
          <div className="flex items-start justify-end gap-2 pt-1 text-[length:var(--tone-text-sm)]">
            <ToneCollapse open={showInlineError} unmountOnExit className="min-w-0 flex-1">
              <span
                id={errorId}
                role="alert"
                className="flex items-center gap-1.5 font-medium text-[var(--tone-danger-ink)]"
              >
                <AlertCircle size={12} strokeWidth={1.5} absoluteStrokeWidth className="shrink-0" />
                <span>{errorMessage ?? lastErrorRef.current}</span>
              </span>
            </ToneCollapse>
            <span
              className={toneCn(
                "tone-tabular ms-auto shrink-0 text-[length:var(--tone-text-sm)]",
                isAtLimit
                  ? "font-medium text-[var(--tone-danger-ink)]"
                  : isNearLimit
                    ? "text-[var(--tone-warning-ink)]"
                    : "text-[var(--tone-ink-muted)]"
              )}
            >
              {length}
              {maxLength ? ` / ${maxLength}` : ""}
            </span>
          </div>
        ) : (
          <ToneCollapse open={showInlineError} unmountOnExit>
            <span
              id={errorId}
              role="alert"
              className="flex items-center gap-1.5 pt-1 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-danger-ink)]"
            >
              <AlertCircle size={12} strokeWidth={1.5} absoluteStrokeWidth className="shrink-0" />
              <span>{errorMessage ?? lastErrorRef.current}</span>
            </span>
          </ToneCollapse>
        )}
      </div>
    );
  }
);

export const Textarea = ToneTextarea;
export type TextareaProps = ToneTextareaProps;
