"use client";

import * as React from "react";
import { toneCn } from "../cn";
import type { ToneLocale } from "../format";
import { triggerToneHaptic, useToneLocale } from "../portal";
import { ToneButton } from "./button";

export interface ToneStickyActionIcon {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: number | string | boolean;
  active?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

export interface ToneStickyActionButton {
  label: string;
  onClick?: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: "primary" | "secondary" | "accent" | "outline" | "destructive";
}

export interface ToneStickyActionBarProps {
  /** Compact icon actions on the leading side (e.g. Favorite, Support, Cart). */
  icons?: ReadonlyArray<ToneStickyActionIcon>;
  /** Optional leading price / summary block (alternative or complement to icon actions). */
  summary?: React.ReactNode;
  /** Primary right-aligned CTA button. */
  primaryAction: ToneStickyActionButton;
  /** Optional secondary right-aligned CTA button paired beside primaryAction. */
  secondaryAction?: ToneStickyActionButton;
  /** `"bar"` anchors flush across the bottom edge; `"floating"` renders a detached glass capsule. */
  variant?: "bar" | "floating";
  /** Positioning mode (default `"fixed"`). Use `"static"` or `"sticky"` inside embedded previews. */
  position?: "fixed" | "sticky" | "static";
  haptic?: boolean;
  locale?: ToneLocale;
  className?: string;
}

/**
 * Mobile bottom sticky action bar (`ToneStickyActionBar`) for commerce, booking, and detail pages:
 * pairs 44px touch icon actions / price summary with width-locked CTA buttons and full safe-area insets.
 */
export const ToneStickyActionBar = React.forwardRef<HTMLDivElement, ToneStickyActionBarProps>(
  function ToneStickyActionBar(
    {
      icons = [],
      summary,
      primaryAction,
      secondaryAction,
      variant = "bar",
      position = "fixed",
      haptic = true,
      locale: localeProp,
      className = "",
    },
    ref
  ) {
    const locale = useToneLocale(localeProp);
    const isZh = locale === "zh";

    const positionCls =
      position === "fixed"
        ? "fixed inset-x-0 bottom-0 z-[var(--tone-z-dock)]"
        : position === "sticky"
          ? "sticky bottom-0 z-[var(--tone-z-dock)]"
          : "relative";

    const barContent = (
      <div className="flex w-full min-w-0 items-center justify-between gap-2.5">
        {(icons.length > 0 || summary) && (
          <div className="flex min-w-0 shrink-0 items-center gap-1">
            {icons.map((item) => (
              <button
                key={item.id}
                type="button"
                disabled={item.disabled}
                aria-label={item.label}
                aria-pressed={item.active}
                onClick={() => {
                  if (item.disabled) return;
                  if (haptic) triggerToneHaptic("selection");
                  item.onClick?.();
                }}
                className={toneCn(
                  "tone-focus tone-tap-highlight-none tone-pressable relative flex min-h-[44px] min-w-[44px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-[var(--tone-radius-md)] px-1.5 transition-colors hover:bg-[var(--tone-bg-hover)]",
                  item.active
                    ? "text-[var(--tone-accent-ink)]"
                    : "text-[var(--tone-ink-secondary)]",
                  item.disabled && "cursor-not-allowed opacity-45"
                )}
              >
                <span className="relative inline-flex items-center justify-center">
                  {item.icon}
                  {item.badge !== undefined && item.badge !== false && (
                    <span
                      className={toneCn(
                        "tone-tabular absolute -top-1.5 -right-2 inline-flex items-center justify-center rounded-full bg-[var(--tone-accent-solid)] font-mono text-[length:var(--tone-text-xs)] leading-none font-semibold text-[var(--tone-ink-on-accent)]",
                        item.badge === true ? "h-2 w-2" : "min-h-[16px] min-w-[16px] px-1"
                      )}
                    >
                      {item.badge === true
                        ? null
                        : typeof item.badge === "number" && item.badge > 99
                          ? "99+"
                          : item.badge}
                    </span>
                  )}
                </span>
                <span className="max-w-[64px] truncate text-[length:var(--tone-text-sm)] leading-none font-medium">
                  {item.label}
                </span>
              </button>
            ))}

            {summary && <div className="min-w-0 px-1.5">{summary}</div>}
          </div>
        )}

        <div className="flex min-w-0 flex-1 items-center justify-end gap-2">
          {secondaryAction && (
            <ToneButton
              variant={secondaryAction.variant ?? "secondary"}
              size="md"
              loading={secondaryAction.loading}
              disabled={secondaryAction.disabled}
              onClick={() => {
                if (haptic) triggerToneHaptic("selection");
                secondaryAction.onClick?.();
              }}
              className="min-w-0 flex-1 rounded-[var(--tone-radius-pill)]"
            >
              <span className="truncate">{secondaryAction.label}</span>
            </ToneButton>
          )}
          <ToneButton
            variant={primaryAction.variant ?? "primary"}
            size="md"
            loading={primaryAction.loading}
            disabled={primaryAction.disabled}
            onClick={() => {
              if (haptic) triggerToneHaptic("impact-light");
              primaryAction.onClick?.();
            }}
            className="min-w-0 flex-1 rounded-[var(--tone-radius-pill)]"
          >
            <span className="truncate">{primaryAction.label}</span>
          </ToneButton>
        </div>
      </div>
    );

    if (variant === "floating") {
      return (
        <div
          ref={ref}
          role="region"
          aria-label={isZh ? "底部操作栏" : "Sticky action bar"}
          data-tone-sticky-action-bar="floating"
          style={{ fontFamily: "var(--tone-font-sans)" }}
          className={toneCn(
            positionCls,
            "pointer-events-none w-full pt-2 pl-[max(12px,var(--tone-safe-left))] pr-[max(12px,var(--tone-safe-right))] pb-[max(10px,var(--tone-safe-bottom))]",
            className
          )}
        >
          <div
            data-tone-glass-surface="true"
            className="tone-glass-floating pointer-events-auto mx-auto w-full max-w-xl rounded-[var(--tone-radius-xl)] border px-3 py-2"
          >
            <div className="relative z-10">{barContent}</div>
          </div>
        </div>
      );
    }

    return (
      <div
        ref={ref}
        role="region"
        aria-label={isZh ? "底部操作栏" : "Sticky action bar"}
        data-tone-sticky-action-bar="bar"
        data-tone-glass-surface="true"
        style={{ fontFamily: "var(--tone-font-sans)" }}
        className={toneCn(
          positionCls,
          "w-full border-t border-[var(--tone-rail)] bg-[var(--tone-glass-bar-bg)] pt-2 pl-[max(14px,var(--tone-safe-left))] pr-[max(14px,var(--tone-safe-right))] pb-[max(10px,var(--tone-safe-bottom))] backdrop-blur-[var(--tone-glass-bar-blur)]",
          className
        )}
      >
        <div className="mx-auto w-full max-w-2xl">{barContent}</div>
      </div>
    );
  }
);

ToneStickyActionBar.displayName = "ToneStickyActionBar";

export const StickyActionBar = ToneStickyActionBar;
