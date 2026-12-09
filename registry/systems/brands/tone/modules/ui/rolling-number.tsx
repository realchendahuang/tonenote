"use client";

import NumberFlow, { type Format as NumberFlowFormat } from "@number-flow/react";
import * as React from "react";
import { toneCn } from "../cn";
import { formatToneNumber, type ToneLocale } from "../format";
import { useReducedMotion, useToneLocale } from "../portal";

export interface ToneRollingNumberProps {
  value: number | string;
  prefix?: string;
  suffix?: string;
  prefixClassName?: string;
  suffixClassName?: string;
  decimals?: number;
  asciiMinus?: boolean;
  locale?: ToneLocale;
  compact?: boolean;
  currency?: string;
  percent?: boolean;
  signDisplay?: "auto" | "always" | "exceptZero" | "never";
  /** Direction of digit enter/exit motion: "auto" derives from value delta, or force 1 (up) / -1 (down) / 0 (neutral). */
  trend?: "auto" | 1 | -1 | 0;
  /** Subtle per-column wave stagger for mechanical odometer rhythm (default true). */
  stagger?: boolean;
  fallback?: string;
  className?: string;
}

/**
 * Animated rolling number powered by `@number-flow/react` with unified `formatToneNumber`
 * locale/compact/currency/percent support, typographic minus `−` (`\u2212`), reduced-motion
 * parity, and tabular-nums alignment.
 */
export function ToneRollingNumber({
  value,
  prefix = "",
  suffix = "",
  prefixClassName = "",
  suffixClassName = "",
  decimals,
  asciiMinus = false,
  locale: localeProp,
  compact = false,
  currency,
  percent = false,
  signDisplay = "auto",
  trend = "auto",
  fallback = "—",
  className = "",
}: ToneRollingNumberProps) {
  const reduced = useReducedMotion();
  const locale = useToneLocale(localeProp);

  const formatted = React.useMemo(() => {
    const rawNumeric =
      typeof value === "string"
        ? value
        : formatToneNumber(value, {
            locale,
            compact,
            decimals,
            currency,
            percent,
            asciiMinus,
            signDisplay,
            fallback,
          });
    if (rawNumeric.startsWith("-") || rawNumeric.startsWith("\u2212")) {
      const sign = asciiMinus ? "-" : "\u2212";
      return `${sign}${prefix}${rawNumeric.slice(1)}${suffix}`;
    }
    if (rawNumeric.startsWith("+")) {
      return `+${prefix}${rawNumeric.slice(1)}${suffix}`;
    }
    return `${prefix}${rawNumeric}${suffix}`;
  }, [
    value,
    prefix,
    suffix,
    decimals,
    asciiMinus,
    locale,
    compact,
    currency,
    percent,
    signDisplay,
    fallback,
  ]);

  const canUseNumberFlow = typeof value === "number" && Number.isFinite(value);

  const flowConfig = React.useMemo(() => {
    if (!canUseNumberFlow) return null;
    const numericVal = value as number;
    const isNegative = numericVal < 0;
    const isPositive = numericVal > 0;
    const signStr =
      signDisplay === "never"
        ? ""
        : isNegative
          ? asciiMinus
            ? "-"
            : "\u2212"
          : signDisplay === "always" || (signDisplay === "exceptZero" && isPositive)
            ? "+"
            : "";

    const fmt: NumberFlowFormat = {};
    if (currency) {
      fmt.style = "currency";
      fmt.currency = currency;
    } else if (percent) {
      fmt.style = "percent";
    }
    if (compact) {
      fmt.notation = "compact";
      fmt.compactDisplay = "short";
    }
    if (decimals !== undefined) {
      fmt.minimumFractionDigits = decimals;
      fmt.maximumFractionDigits = decimals;
    }

    return {
      absValue: Math.abs(numericVal),
      signStr,
      format: fmt,
      locales: locale === "zh" ? "zh-CN" : "en-US",
    };
  }, [
    canUseNumberFlow,
    value,
    signDisplay,
    asciiMinus,
    currency,
    percent,
    compact,
    decimals,
    locale,
  ]);

  if (!flowConfig) {
    return (
      <span
        className={toneCn("tone-tabular inline-flex items-baseline", className)}
        aria-label={formatted}
      >
        {formatted}
      </span>
    );
  }

  return (
    <span
      className={toneCn("tone-tabular inline-flex items-baseline", className)}
      aria-label={formatted}
    >
      {flowConfig.signStr && (
        <span aria-hidden="true" className="inline-block">
          {flowConfig.signStr}
        </span>
      )}
      {prefix && (
        <span aria-hidden="true" className={toneCn("inline-block", prefixClassName)}>
          {prefix}
        </span>
      )}
      <NumberFlow
        value={flowConfig.absValue}
        locales={flowConfig.locales}
        format={flowConfig.format}
        trend={trend === "auto" ? undefined : trend}
        animated={!reduced}
        respectMotionPreference
        aria-hidden="true"
      />
      {suffix && (
        <span aria-hidden="true" className={toneCn("inline-block", suffixClassName)}>
          {suffix}
        </span>
      )}
    </span>
  );
}

export const RollingNumber = ToneRollingNumber;
