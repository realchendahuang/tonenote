"use client";

import { Fieldset as BaseFieldset } from "@base-ui/react/fieldset";
import { Form as BaseForm } from "@base-ui/react/form";
import * as React from "react";
import { toneCn } from "../cn";
import { ToneFormErrorsContext } from "./field";

export interface ToneFormProps extends Omit<React.FormHTMLAttributes<HTMLFormElement>, "onSubmit"> {
  errors?: Record<string, string | string[]>;
  validationMode?: "onSubmit" | "onBlur" | "onChange";
  onFormSubmit?: (formValues: Record<string, unknown>) => void;
  onSubmit?: React.FormEventHandler<HTMLFormElement>;
}

/**
 * Accessible form container powered by `@base-ui/react/form` with consolidated server/client validation errors.
 */
export const ToneForm = React.forwardRef<HTMLFormElement, ToneFormProps>(function ToneForm(
  {
    errors,
    validationMode = "onSubmit",
    onFormSubmit,
    onSubmit,
    className = "",
    style,
    children,
    ...rest
  },
  ref
) {
  return (
    <ToneFormErrorsContext.Provider value={errors}>
      <BaseForm
        ref={ref}
        errors={errors}
        validationMode={validationMode}
        onFormSubmit={onFormSubmit ? (values) => onFormSubmit(values) : undefined}
        onSubmit={onSubmit}
        style={{ fontFamily: "var(--tone-font-sans)", ...style }}
        className={toneCn("flex w-full min-w-0 flex-col gap-4", className)}
        {...rest}
      >
        {children}
      </BaseForm>
    </ToneFormErrorsContext.Provider>
  );
});

ToneForm.displayName = "ToneForm";

export interface ToneFieldsetProps extends React.FieldsetHTMLAttributes<HTMLFieldSetElement> {
  legend?: React.ReactNode;
  description?: React.ReactNode;
  variant?: "plain" | "card";
}

/**
 * Accessible grouped fieldset backed by `@base-ui/react/fieldset` with crisp legend and optional card surface.
 */
export const ToneFieldset = React.forwardRef<HTMLFieldSetElement, ToneFieldsetProps>(
  function ToneFieldset(
    {
      legend,
      description,
      variant = "plain",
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
          "m-0 flex min-w-0 flex-col gap-3 border-0 p-0",
          variant === "card" &&
            "rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] p-4 shadow-[var(--tone-shadow-xs)]",
          disabled && "opacity-60",
          className
        )}
        {...rest}
      >
        {(legend || description) && (
          <div className="space-y-0.5">
            {legend && (
              <BaseFieldset.Legend className="text-[length:var(--tone-text-base)] font-semibold tracking-[-0.015em] text-[var(--tone-ink)]">
                {legend}
              </BaseFieldset.Legend>
            )}
            {description && (
              <p className="text-[length:var(--tone-text-sm)] leading-relaxed text-[var(--tone-ink-muted)]">
                {description}
              </p>
            )}
          </div>
        )}
        <div className="flex min-w-0 flex-col gap-3">{children}</div>
      </BaseFieldset.Root>
    );
  }
);

ToneFieldset.displayName = "ToneFieldset";

export const Form = ToneForm;
export const Fieldset = ToneFieldset;
export type FormProps = ToneFormProps;
export type FieldsetProps = ToneFieldsetProps;
