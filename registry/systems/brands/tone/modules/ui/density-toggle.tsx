"use client";

import * as React from "react";
import type { ToneLocale } from "../format";
import { useToneLocale } from "../runtime";
import { ToneSegmentedControl } from "./segmented-control";

export type ToneDensity = "compact" | "default" | "spacious";

export type ToneDensityValue = ToneDensity | "comfortable";

export function ToneDensityToggle<T extends ToneDensityValue = ToneDensity>({
  density,
  onChange,
  showSpacious,
  size = "sm",
  variant = "floating",
  fullWidth = false,
  disabled = false,
  ariaLabel,
  locale: localeProp,
  className = "",
}: {
  density: T;
  onChange: (d: T) => void;
  showSpacious?: boolean;
  size?: "sm" | "md";
  variant?: "floating" | "track";
  fullWidth?: boolean;
  disabled?: boolean;
  ariaLabel?: string;
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh" || locale === "zh-tw";
  const legacyModeRef = React.useRef(density === "comfortable");
  if (density === "comfortable") legacyModeRef.current = true;
  const isLegacyComfortable = legacyModeRef.current;
  const includeSpacious = showSpacious ?? !isLegacyComfortable;
  const normalizedValue = density === "comfortable" ? "default" : density;

  const options = includeSpacious
    ? [
        { value: "compact", label: isZh ? "紧凑" : "Compact" },
        { value: "default", label: isZh ? "标准" : "Default" },
        { value: "spacious", label: isZh ? "舒展" : "Spacious" },
      ]
    : [
        { value: "default", label: isZh ? "标准" : "Default" },
        { value: "compact", label: isZh ? "紧凑" : "Compact" },
      ];

  return (
    <ToneSegmentedControl
      ariaLabel={ariaLabel ?? (isZh ? "界面密度" : "Interface density")}
      size={size}
      variant={variant}
      fullWidth={fullWidth}
      disabled={disabled}
      locale={locale}
      value={normalizedValue}
      onChange={(v) => {
        const next = isLegacyComfortable && v === "default" ? "comfortable" : v;
        onChange(next as T);
      }}
      className={className}
      options={options}
    />
  );
}

export const DensityToggle = ToneDensityToggle;
