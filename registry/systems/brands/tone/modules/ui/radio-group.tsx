"use client";

import { Radio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import * as React from "react";
import { toneCn } from "../cn";

export interface ToneRadioOption<T extends string> {
  value: T;
  label: string;
  meta?: string;
  icon?: React.ReactNode;
  disabled?: boolean;
}

export function ToneRadioGroup<T extends string>({
  value,
  onValueChange,
  options,
  variant = "list",
  orientation = "vertical",
  ariaLabel = "Radio group",
  className = "",
}: {
  value: T;
  onValueChange: (val: T) => void;
  options: ReadonlyArray<ToneRadioOption<T>>;
  variant?: "list" | "cards";
  orientation?: "vertical" | "horizontal";
  ariaLabel?: string;
  className?: string;
}) {
  return (
    <BaseRadioGroup
      value={value}
      onValueChange={(next) => {
        if (typeof next === "string") onValueChange(next as T);
      }}
      aria-label={ariaLabel}
      className={toneCn(
        variant === "cards"
          ? orientation === "horizontal"
            ? "grid grid-cols-1 gap-2 sm:grid-cols-3"
            : "space-y-2"
          : orientation === "horizontal"
            ? "flex flex-wrap items-center gap-4"
            : "space-y-2",
        className
      )}
    >
      {options.map((opt) => {
        const checked = opt.value === value;
        if (variant === "cards") {
          return (
            <Radio.Root
              key={opt.value}
              value={opt.value}
              disabled={opt.disabled}
              render={<button type="button" />}
              nativeButton={true}
              className={toneCn(
                "tone-pressable tone-focus flex w-full items-center justify-between gap-3 rounded-[var(--tone-radius-lg)] border px-3 py-[var(--tone-row-py)] text-left transition-colors",
                checked
                  ? "border-[var(--tone-primary)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]"
                  : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] hover:border-[var(--tone-border-hover)]",
                opt.disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
              )}
            >
              <span className="flex min-w-0 items-center gap-2">
                {opt.icon && (
                  <span className="shrink-0 text-[var(--tone-ink-muted)]">{opt.icon}</span>
                )}
                <span className="truncate text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]">
                  {opt.label}
                </span>
              </span>
              <span className="flex shrink-0 items-center gap-2">
                {opt.meta && (
                  <span className="tone-tabular text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]">
                    {opt.meta}
                  </span>
                )}
                <span
                  className={[
                    "inline-flex h-4 w-4 items-center justify-center rounded-full border transition-colors",
                    checked
                      ? "border-[var(--tone-primary)] bg-[var(--tone-primary)]"
                      : "border-[var(--tone-border-strong)]",
                  ].join(" ")}
                >
                  <Radio.Indicator
                    keepMounted
                    className={`h-1.5 w-1.5 rounded-full bg-[var(--tone-ink-on-primary)] transition-transform duration-[var(--tone-dur-micro)] ${
                      checked ? "scale-100" : "scale-0"
                    }`}
                  />
                </span>
              </span>
            </Radio.Root>
          );
        }

        return (
          <Radio.Root
            key={opt.value}
            value={opt.value}
            disabled={opt.disabled}
            render={<button type="button" />}
            nativeButton={true}
            className={toneCn(
              "tone-focus inline-flex items-center gap-2 rounded-[var(--tone-radius-sm)] text-[length:var(--tone-text-caption)] font-medium",
              opt.disabled
                ? "cursor-not-allowed text-[var(--tone-ink-faint)] opacity-50"
                : "cursor-pointer text-[var(--tone-ink)]"
            )}
          >
            <span
              className={[
                "inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors",
                checked
                  ? "border-[var(--tone-primary)] bg-[var(--tone-primary)]"
                  : "border-[var(--tone-border-strong)] bg-[var(--tone-bg-input)]",
              ].join(" ")}
            >
              <Radio.Indicator
                keepMounted
                className={`h-1.5 w-1.5 rounded-full bg-[var(--tone-ink-on-primary)] transition-transform duration-[var(--tone-dur-micro)] ${
                  checked ? "scale-100" : "scale-0"
                }`}
              />
            </span>
            <span>{opt.label}</span>
          </Radio.Root>
        );
      })}
    </BaseRadioGroup>
  );
}

export const RadioGroup = ToneRadioGroup;
export type RadioOption<T extends string> = ToneRadioOption<T>;
