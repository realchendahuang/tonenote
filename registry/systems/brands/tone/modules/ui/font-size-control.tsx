"use client";

import { toneCn } from "../cn";
import type { ToneLocale } from "../format";
import { useToneLocale } from "../runtime";
import { ToneButton } from "./button";
import { ToneSegmentedControl } from "./segmented-control";

export type ToneFontSizeStep = 13 | 14 | 15 | 16;

const DEFAULT_STEPS: readonly ToneFontSizeStep[] = [13, 14, 15, 16];

export function ToneFontSizeControl<T extends number = ToneFontSizeStep>({
  size,
  onChange,
  steps = DEFAULT_STEPS as readonly T[],
  controlSize = "sm",
  variant = "segmented",
  disabled = false,
  ariaLabel,
  locale: localeProp,
  className = "",
}: {
  size: T;
  onChange: (size: T) => void;
  steps?: ReadonlyArray<T>;
  controlSize?: "sm" | "md";
  variant?: "segmented" | "stepper";
  disabled?: boolean;
  ariaLabel?: string;
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh" || locale === "zh-tw";
  const resolvedAriaLabel = ariaLabel ?? (isZh ? "界面字号" : "UI font size");

  if (variant === "stepper") {
    const idx = Math.max(0, steps.indexOf(size));
    const canDec = !disabled && idx > 0;
    const canInc = !disabled && idx < steps.length - 1;
    return (
      <div
        role="group"
        aria-label={resolvedAriaLabel}
        className={toneCn(
          "inline-flex items-center gap-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5",
          className
        )}
      >
        <ToneButton
          variant="ghost"
          size="icon-sm"
          disabled={!canDec}
          aria-label={isZh ? "减小字号" : "Decrease font size"}
          onClick={() => {
            if (idx > 0) onChange(steps[idx - 1]!);
          }}
          className="h-7 w-7 text-[length:var(--tone-text-xs)] font-semibold"
        >
          A-
        </ToneButton>
        <span className="tone-tabular min-w-[40px] text-center text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)] select-none">
          {size}px
        </span>
        <ToneButton
          variant="ghost"
          size="icon-sm"
          disabled={!canInc}
          aria-label={isZh ? "增大字号" : "Increase font size"}
          onClick={() => {
            if (idx < steps.length - 1) onChange(steps[idx + 1]!);
          }}
          className="h-7 w-7 text-[length:var(--tone-text-xs)] font-semibold"
        >
          A+
        </ToneButton>
      </div>
    );
  }

  return (
    <ToneSegmentedControl
      ariaLabel={resolvedAriaLabel}
      size={controlSize}
      disabled={disabled}
      locale={locale}
      value={String(size)}
      onChange={(v) => onChange(Number(v) as T)}
      className={className}
      options={steps.map((n) => ({
        value: String(n),
        label: <span className="tone-tabular">{n}px</span>,
      }))}
    />
  );
}

export const FontSizeControl = ToneFontSizeControl;
