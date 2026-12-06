"use client";

import {
  AlertOctagon,
  AlertTriangle,
  ChevronDown,
  Info,
  Lightbulb,
  Quote,
  Sparkles,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import type { ToneLocale } from "../format";
import { TONE_ICON_STROKE, ToneIcon } from "../icons";
import { TONE_EASE_DRAWER, TONE_EASE_OUT, TONE_REDUCED_TRANSITION } from "../motion-tokens";
import { triggerToneHaptic, useReducedMotion, useToneLocale } from "../portal";

export type ToneCalloutVariant =
  | "note"
  | "tip"
  | "important"
  | "warning"
  | "caution"
  | "quote";

export interface ToneCalloutProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Semantic knowledge-base variant (default `"note"`). */
  variant?: ToneCalloutVariant;
  /** Optional heading; defaults to localized variant label. Pass `null` to hide heading row. */
  title?: React.ReactNode | null;
  /** Custom leading icon (defaults to optical 1.5px `ToneIcon` per semantic variant). */
  icon?: React.ReactNode;
  /** Optional trailing action slot on the header row. */
  action?: React.ReactNode;
  /** Optional citation attribution rendered beneath `"quote"` content. */
  cite?: React.ReactNode;
  /** Enable collapsible disclosure behavior (default `false`). */
  collapsible?: boolean;
  /** Controlled open state when `collapsible` is `true`. */
  open?: boolean;
  /** Uncontrolled initial open state when `collapsible` is `true` (default `true`). */
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  locale?: ToneLocale;
  children?: React.ReactNode;
}

interface CalloutVariantMeta {
  icon: React.ComponentType<any>;
  surfaceClass: string;
  accentBarClass: string;
  iconClass: string;
  titleClass: string;
  zhLabel: string;
  enLabel: string;
}

const CALLOUT_VARIANT_MAP: Record<ToneCalloutVariant, CalloutVariantMeta> = {
  note: {
    icon: Info,
    surfaceClass: "border-[var(--tone-info-border)] bg-[var(--tone-info-soft)]",
    accentBarClass: "border-l-[var(--tone-info)]",
    iconClass: "text-[var(--tone-info)]",
    titleClass: "text-[var(--tone-info-ink)]",
    zhLabel: "备注",
    enLabel: "Note",
  },
  tip: {
    icon: Lightbulb,
    surfaceClass: "border-[var(--tone-success-border)] bg-[var(--tone-success-soft)]",
    accentBarClass: "border-l-[var(--tone-success)]",
    iconClass: "text-[var(--tone-success)]",
    titleClass: "text-[var(--tone-success-ink)]",
    zhLabel: "提示",
    enLabel: "Tip",
  },
  important: {
    icon: Sparkles,
    surfaceClass: "border-[var(--tone-ai-border)] bg-[var(--tone-ai-soft)]",
    accentBarClass: "border-l-[var(--tone-ai)]",
    iconClass: "text-[var(--tone-ai)]",
    titleClass: "text-[var(--tone-ai-ink)]",
    zhLabel: "重要",
    enLabel: "Important",
  },
  warning: {
    icon: AlertTriangle,
    surfaceClass: "border-[var(--tone-warning-border)] bg-[var(--tone-warning-soft)]",
    accentBarClass: "border-l-[var(--tone-warning)]",
    iconClass: "text-[var(--tone-warning)]",
    titleClass: "text-[var(--tone-warning-ink)]",
    zhLabel: "警告",
    enLabel: "Warning",
  },
  caution: {
    icon: AlertOctagon,
    surfaceClass: "border-[var(--tone-danger-border)] bg-[var(--tone-danger-soft)]",
    accentBarClass: "border-l-[var(--tone-danger)]",
    iconClass: "text-[var(--tone-danger)]",
    titleClass: "text-[var(--tone-danger-ink)]",
    zhLabel: "注意",
    enLabel: "Caution",
  },
  quote: {
    icon: Quote,
    surfaceClass: "border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]",
    accentBarClass: "border-l-[var(--tone-border-strong)]",
    iconClass: "text-[var(--tone-ink-muted)]",
    titleClass: "text-[var(--tone-ink)]",
    zhLabel: "引用",
    enLabel: "Quote",
  },
};

/**
 * Six-variant editorial & knowledge-base callout block (`note`, `tip`, `important`, `warning`,
 * `caution`, `quote`) crafted with restrained paper surfaces, 1.5px `ToneIcon`, and optional
 * smooth collapsible disclosure.
 */
export const ToneCallout = React.forwardRef<HTMLDivElement, ToneCalloutProps>(
  function ToneCallout(
    {
      variant = "note",
      title,
      icon,
      action,
      cite,
      collapsible = false,
      open: controlledOpen,
      defaultOpen = true,
      onOpenChange,
      locale: localeProp,
      className = "",
      style,
      children,
      ...rest
    },
    ref
  ) {
    const isZh = useToneLocale(localeProp) === "zh";
    const reduced = useReducedMotion();
    const contentId = React.useId();

    const isControlled = controlledOpen !== undefined;
    const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen);
    const isOpen = collapsible ? (isControlled ? controlledOpen : uncontrolledOpen) : true;

    const meta = CALLOUT_VARIANT_MAP[variant] ?? CALLOUT_VARIANT_MAP.note;
    const resolvedTitle =
      title === null ? null : title !== undefined ? title : isZh ? meta.zhLabel : meta.enLabel;

    const toggleOpen = () => {
      if (!collapsible) return;
      const next = !isOpen;
      triggerToneHaptic("selection");
      if (!isControlled) setUncontrolledOpen(next);
      onOpenChange?.(next);
    };

    const leadingIcon =
      icon !== undefined ? (
        <span className={toneCn("mt-0.5 shrink-0", meta.iconClass)} aria-hidden="true">
          {icon}
        </span>
      ) : (
        <ToneIcon
          icon={meta.icon}
          size={15}
          strokeWidth={TONE_ICON_STROKE}
          className={toneCn("mt-0.5 shrink-0", meta.iconClass)}
        />
      );

    const bodyNode = (
      <div
        className={toneCn(
          "text-[length:var(--tone-text-caption)] leading-[var(--tone-leading-relaxed)] text-[var(--tone-ink-secondary)]",
          variant === "quote" && "italic"
        )}
      >
        {children}
        {cite && (
          <footer className="mt-2 text-[length:var(--tone-text-xs)] not-italic font-medium text-[var(--tone-ink-faint)]">
            — {cite}
          </footer>
        )}
      </div>
    );

    return (
      <div
        ref={ref}
        role={variant === "caution" || variant === "warning" ? "note" : undefined}
        data-tone-callout-variant={variant}
        style={{ fontFamily: "var(--tone-font-sans)", ...style }}
        className={toneCn(
          "rounded-[var(--tone-radius-lg)] border border-l-2 px-4 py-3 text-[var(--tone-ink)]",
          meta.surfaceClass,
          meta.accentBarClass,
          className
        )}
        {...rest}
      >
        {resolvedTitle !== null ? (
          <div className="flex items-start justify-between gap-2">
            {collapsible ? (
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={contentId}
                onClick={toggleOpen}
                className="tone-focus -mx-1 -my-0.5 flex min-w-0 flex-1 cursor-pointer items-center gap-2 rounded-[var(--tone-radius-sm)] px-1 py-0.5 text-left"
              >
                {leadingIcon}
                <span
                  className={toneCn(
                    "min-w-0 flex-1 text-[length:var(--tone-text-caption)] font-semibold tracking-[-0.01em]",
                    meta.titleClass
                  )}
                >
                  {resolvedTitle}
                </span>
                <ChevronDown
                  size={14}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  className={toneCn(
                    "shrink-0 text-[var(--tone-ink-muted)] transition-transform duration-[var(--tone-dur-control)]",
                    isOpen && "rotate-180"
                  )}
                />
              </button>
            ) : (
              <div className="flex min-w-0 flex-1 items-start gap-2">
                {leadingIcon}
                <div
                  className={toneCn(
                    "min-w-0 flex-1 text-[length:var(--tone-text-caption)] font-semibold tracking-[-0.01em]",
                    meta.titleClass
                  )}
                >
                  {resolvedTitle}
                </div>
              </div>
            )}
            {action && <div className="shrink-0">{action}</div>}
          </div>
        ) : (
          <div className="flex items-start gap-2.5">
            {leadingIcon}
            <div className="min-w-0 flex-1">{bodyNode}</div>
            {action && <div className="shrink-0">{action}</div>}
          </div>
        )}

        {resolvedTitle !== null && children !== undefined && children !== null && (
          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.div
                key="callout-body"
                id={contentId}
                initial={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={
                  reduced
                    ? { opacity: 0, transition: TONE_REDUCED_TRANSITION }
                    : {
                        height: 0,
                        opacity: 0,
                        transition: { duration: 0.14, ease: TONE_EASE_OUT },
                      }
                }
                transition={
                  reduced
                    ? TONE_REDUCED_TRANSITION
                    : { duration: 0.22, ease: TONE_EASE_DRAWER }
                }
                className="overflow-hidden"
              >
                <div className="pt-1.5 pl-[23px]">{bodyNode}</div>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    );
  }
);

ToneCallout.displayName = "ToneCallout";

export const Callout = ToneCallout;
export type CalloutVariant = ToneCalloutVariant;
export type CalloutProps = ToneCalloutProps;
