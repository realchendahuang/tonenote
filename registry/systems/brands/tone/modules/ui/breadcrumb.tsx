"use client";

import { ChevronRight } from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import { TONE_ICON_STROKE } from "../icons";

/* ==========================================================================
 * 2. Navigation & Switching Components (8 Exports)
 * ========================================================================== */


export function ToneBreadcrumb({
  items,
  className = "",
}: {
  items: ReadonlyArray<{ label: string; href?: string; onClick?: () => void }>;
  className?: string;
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={toneCn("flex flex-wrap items-center gap-1 text-[length:var(--tone-text-sm)]", className)}
    >
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={`${item.label}-${idx}`}>
            {idx > 0 && (
              <ChevronRight
                size={13}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                className="shrink-0 text-[var(--tone-ink-faint)]"
              />
            )}
            {isLast ? (
              <span aria-current="page" className="font-medium text-[var(--tone-ink)]">
                {item.label}
              </span>
            ) : item.href ? (
              <a
                href={item.href}
                onClick={item.onClick}
                className="tone-focus cursor-pointer rounded-[var(--tone-radius-xs)] px-1 py-0.5 text-[var(--tone-ink-muted)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                {item.label}
              </a>
            ) : item.onClick ? (
              <button
                type="button"
                onClick={item.onClick}
                className="tone-focus cursor-pointer rounded-[var(--tone-radius-xs)] px-1 py-0.5 text-[var(--tone-ink-muted)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                {item.label}
              </button>
            ) : (
              <span className="text-[var(--tone-ink-muted)]">{item.label}</span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}

export const Breadcrumb = ToneBreadcrumb;
