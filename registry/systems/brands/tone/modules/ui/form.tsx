"use client";

import { Fieldset as BaseFieldset } from "@base-ui/react/fieldset";
import { Form as BaseForm } from "@base-ui/react/form";
import { useField, useForm, useStore } from "@tanstack/react-form";
import { AlertCircle } from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import { TONE_ICON_STROKE } from "../icons";
import { isImeComposing } from "../runtime";
import {
  ToneField,
  ToneFormErrorsContext,
  type ToneFieldProps,
  type ToneFormErrorsMap,
} from "./field";
import { ToneCollapse } from "./presence";

export type ToneFormDensity = "compact" | "default" | "spacious";

export interface ToneFormProps extends Omit<React.FormHTMLAttributes<HTMLFormElement>, "onSubmit"> {
  errors?: ToneFormErrorsMap;
  /** Optional top-level form submission error rendered with smooth `.tone-rise-in` + `ToneCollapse` reveal. */
  formError?: string | null;
  /** Vertical rhythm density across form rows (`"compact"` | `"default"` | `"spacious"`). */
  density?: ToneFormDensity;
  validationMode?: "onSubmit" | "onBlur" | "onChange";
  onFormSubmit?: (formValues: Record<string, unknown>) => void;
  onSubmit?: React.FormEventHandler<HTMLFormElement>;
}

const FORM_GAP_CLASS: Record<ToneFormDensity, string> = {
  compact: "gap-3",
  default: "gap-4",
  spacious: "gap-6",
};

/**
 * Accessible form container powered by `@base-ui/react/form` with consolidated server/client validation errors.
 * Pairs seamlessly with `@tanstack/react-form` (`useToneForm` + `ToneFormField`).
 */
export const ToneForm = React.forwardRef<HTMLFormElement, ToneFormProps>(function ToneForm(
  {
    errors,
    formError,
    density = "default",
    validationMode = "onSubmit",
    onFormSubmit,
    onSubmit,
    onKeyDown,
    className = "",
    style,
    children,
    ...rest
  },
  ref
) {
  const baseErrors = React.useMemo(() => {
    if (!errors) return undefined;
    const out: Record<string, string | string[]> = {};
    for (const [k, v] of Object.entries(errors)) {
      if (v !== undefined) out[k] = v;
    }
    return out;
  }, [errors]);
  const lastFormErrorRef = React.useRef<string | null>(formError ?? null);
  if (formError) lastFormErrorRef.current = formError;

  return (
    <ToneFormErrorsContext.Provider value={errors}>
      <BaseForm
        ref={ref}
        errors={baseErrors}
        validationMode={validationMode}
        onFormSubmit={onFormSubmit ? (values) => onFormSubmit(values) : undefined}
        onSubmit={onSubmit}
        onKeyDown={(e) => {
          if (e.key === "Enter" && isImeComposing(e)) {
            e.preventDefault();
            return;
          }
          onKeyDown?.(e);
        }}
        style={{ fontFamily: "var(--tone-font-sans)", ...style }}
        className={toneCn("flex w-full min-w-0 flex-col", FORM_GAP_CLASS[density], className)}
        {...rest}
      >
        <ToneCollapse open={Boolean(formError)} unmountOnExit>
          <div
            role="alert"
            className="tone-rise-in flex items-start gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-danger-border)] bg-[var(--tone-bg-surface)] px-3 py-2 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-danger-ink)]"
          >
            <AlertCircle
              size={14}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              aria-hidden="true"
              className="mt-0.5 shrink-0"
            />
            <span className="min-w-0 flex-1 leading-snug">
              {formError ?? lastFormErrorRef.current}
            </span>
          </div>
        </ToneCollapse>
        {children}
      </BaseForm>
    </ToneFormErrorsContext.Provider>
  );
});

ToneForm.displayName = "ToneForm";

export interface ToneFieldsetProps extends React.FieldsetHTMLAttributes<HTMLFieldSetElement> {
  legend?: React.ReactNode;
  description?: React.ReactNode;
  variant?: "plain" | "card" | "subtle";
  density?: ToneFormDensity;
}

const FIELDSET_GAP_CLASS: Record<ToneFormDensity, string> = {
  compact: "gap-2",
  default: "gap-3",
  spacious: "gap-4",
};

const FIELDSET_PAD_CLASS: Record<ToneFormDensity, string> = {
  compact: "p-3",
  default: "p-4",
  spacious: "p-5",
};

/**
 * Accessible grouped fieldset backed by `@base-ui/react/fieldset` with crisp legend and optional card/subtle surface.
 */
export const ToneFieldset = React.forwardRef<HTMLFieldSetElement, ToneFieldsetProps>(
  function ToneFieldset(
    {
      legend,
      description,
      variant = "plain",
      density = "default",
      disabled = false,
      className = "",
      style,
      children,
      ...rest
    },
    ref
  ) {
    return (
      <BaseFieldset.Root
        ref={ref}
        disabled={disabled}
        style={{ fontFamily: "var(--tone-font-sans)", ...style }}
        className={toneCn(
          "m-0 flex min-w-0 flex-col border-0 p-0",
          FIELDSET_GAP_CLASS[density],
          variant === "card" &&
            toneCn(
              "rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]",
              FIELDSET_PAD_CLASS[density]
            ),
          variant === "subtle" &&
            toneCn(
              "rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]",
              FIELDSET_PAD_CLASS[density]
            ),
          disabled && "opacity-[var(--tone-opacity-disabled,0.45)]",
          className
        )}
        {...rest}
      >
        {legend && (
          <BaseFieldset.Legend className="mb-0.5 text-[length:var(--tone-text-base)] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
            {legend}
          </BaseFieldset.Legend>
        )}
        {description && (
          <p className="-mt-1.5 text-[length:var(--tone-text-sm)] leading-relaxed text-[var(--tone-ink-muted)]">
            {description}
          </p>
        )}
        <div className={toneCn("flex min-w-0 flex-col", FIELDSET_GAP_CLASS[density])}>
          {children}
        </div>
      </BaseFieldset.Root>
    );
  }
);

ToneFieldset.displayName = "ToneFieldset";

/**
 * Extracts a human-readable validation message from TanStack Form / Standard Schema
 * (`zod`, `valibot`, `arktype`) or string error arrays.
 */
export function extractToneFieldError(
  errors: ReadonlyArray<unknown> | undefined
): string | undefined {
  if (!errors || errors.length === 0) return undefined;
  for (const item of errors) {
    if (typeof item === "string" && item.trim().length > 0) return item;
    if (
      item &&
      typeof item === "object" &&
      "message" in item &&
      typeof (item as { message?: unknown }).message === "string"
    ) {
      const msg = (item as { message: string }).message;
      if (msg.trim().length > 0) return msg;
    }
  }
  return undefined;
}

export interface ToneTanStackFieldLike {
  name: string;
  state: {
    meta: {
      isTouched: boolean;
      errors: ReadonlyArray<unknown>;
    };
  };
}

export interface ToneFormFieldProps extends Omit<ToneFieldProps, "name" | "error"> {
  /** Field API object passed by `<form.Field>` from `@tanstack/react-form` (`useToneForm`). */
  field: ToneTanStackFieldLike;
  /** Show validation error even before the field has been blurred/touched (default `false`). */
  showUntouchedError?: boolean;
}

/**
 * Adapter component bridging a `@tanstack/react-form` (`useToneForm`) field directly into `ToneField`,
 * supporting Standard Schema (`zod` / `valibot` / `arktype`) validation issues out of the box.
 */
export function ToneFormField({
  field,
  showUntouchedError = false,
  ...fieldProps
}: ToneFormFieldProps) {
  const errorMsg =
    showUntouchedError || field.state.meta.isTouched
      ? extractToneFieldError(field.state.meta.errors)
      : undefined;
  return <ToneField name={field.name} error={errorMsg} {...fieldProps} />;
}

/** Canonical `@tanstack/react-form` hooks re-exported for Tone UI forms (Standard Schema ready). */
export const useToneForm = useForm;
export const useToneFormField = useField;
export const useToneFormStore = useStore;

export const Form = ToneForm;
export const Fieldset = ToneFieldset;
export type FormProps = ToneFormProps;
export type FieldsetProps = ToneFieldsetProps;
