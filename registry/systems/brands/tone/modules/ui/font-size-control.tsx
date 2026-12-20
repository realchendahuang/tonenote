"use client";

import type { ToneLocale } from "../format";
import { useToneLocale } from "../runtime";
import { ToneSegmentedControl } from "./segmented-control";

export type ToneFontSizeStep = 13 | 14 | 15 | 16;

export function ToneFontSizeControl({
  size,
  onChange,
  locale: localeProp,
  className = "",
}: {
  size: ToneFontSizeStep;
  onChange: (size: ToneFontSizeStep) => void;
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  return (
    <ToneSegmentedControl
      ariaLabel={isZh ? "界面字号" : "UI font size"}
      size="sm"
      locale={locale}
      value={String(size)}
      onChange={(v) => onChange(Number(v) as ToneFontSizeStep)}
      className={className}
      options={([13, 14, 15, 16] as const).map((n) => ({
        value: String(n),
        label: <span className="tone-tabular">{n}px</span>,
      }))}
    />
  );
}
